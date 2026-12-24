import { customElement, DialogComponent } from '@/lib/components'
import { showDialog } from '@/lib/dialogs'
import { html, nothing } from 'lit'
import type { PropertyValues } from 'lit'
import { property, state } from 'lit/decorators.js'
import { label } from '@/utils/label'
import * as debug from '@/lib/debug'
import { Authenticated, Public, solidLogicSingleton, type ACLContext, type AccessRole, type Authorization, type ContainerAccessScope } from 'solid-logic'
import { sym } from 'rdflib'

import '~icons/lucide/circle-x'
import '~icons/lucide/folder'
import '~icons/lucide/folder-open'
import '~icons/lucide/lock-keyhole'
import '@/components/dialog'
import '@/components/dialog-content'
import '@/components/dialog-footer'
import '@/components/button'
import '@/components/combobox'
import '@/components/combobox-option'
import type AccessControlAddAccess from './AccessControlAddAccess'
import './AccessControlAddAccess'
import './AccessControlSharedAccess'
import './AccessControlGeneralAccess'
import './AccessControlErrors'
import AdvancedSharingExitConfirmation, { type AdvancedExitChoice } from './AdvancedSharingExitConfirmation'

import styles from './AccessControlModal.styles.css'
import type { AccessChange, AccessControlError, AccessGrantDraft, AccessGrantRoleChangedEvent, AccessGrantScopeChangedEvent, AccessGrantViewModel, AccessSaveError, AccessSaveScope, AdvancedSharingChangedEvent, GeneralAccessEntry, GeneralAccessRoleChangedEvent, GeneralAccessScopeChangedEvent, InputAccessControlError, PendingAccessGrant, PendingGrantRemovedEvent, RoleChangedEvent, TargetInputEvent, TargetSelectedEvent } from './types'
import { createAccessGrantDrafts, getAccessGrantViewModels, getAuthenticatedAccessRole, getAuthorizationRole, getAuthorizationSubjectLabel, getChangedAccessGrants, getGeneralAccessEntries, getGeneralAccessScope, getPublicAccessRole, stagePendingAccessGrant, validateAccessGrantScopes } from './accessGrantDrafts'
import { ACCESS_DIRECTORY_SOURCES, resolveAccessTarget } from './accessTargetResolver'
import { applyAccessChanges } from './applyAccessChanges'
import { buildAccessChanges } from './buildAccessChanges'
import { accessScopesOverlap } from './accessGrantDrafts'

function isOwnerOrAdmin (role: AccessGrantViewModel['role']): boolean {
  return role === 'Owner' || role === 'Admin'
}

function isReliableControlAuthorization (authorization: Parameters<typeof getAuthorizationRole>[0]): boolean {
  return !authorization.condition?.length && isOwnerOrAdmin(getAuthorizationRole(authorization))
}

type PendingAccessGrantCreationResult =
  | { grant: PendingAccessGrant }
  | { error: InputAccessControlError }

@customElement('solid-ui-access-control-modal')
export default class AccessControlModal extends DialogComponent<void> {
  static styles = styles

  @property({ attribute: false })
  accessor subjectUri: string | undefined = undefined

  @property({ attribute: false })
  accessor accessGrants: Authorization[] | undefined = undefined

  @property({ reflect: true })
  accessor layout: 'desktop' | 'mobile' = 'desktop'

  @state()
  private accessor principalInputValue: string = ''

  @state()
  private accessor addAccessRoleValue: AccessRole = 'No Access'

  @state()
  private accessor authenticatedAccessRoleValue: AccessRole = 'No Access'

  @state()
  private accessor publicAccessRoleValue: AccessRole = 'No Access'

  @state()
  private accessor submitting: boolean = false

  @state()
  private accessor pendingAccessGrants: PendingAccessGrant[] = []

  @state()
  private accessor accessGrantDrafts: AccessGrantDraft[] = []

  @state()
  private accessor errors: AccessControlError[] = []

  @state()
  private accessor successfulChangesRefreshed = true

  @state()
  private accessor accessContext: ACLContext | undefined

  @state()
  private accessor accessContextLoading = false

  @state()
  private accessor accessContextError = ''

  @state()
  private accessor containerScope: ContainerAccessScope = 'folder+contents'

  @state()
  private accessor advancedSharingOpen = false

  @state()
  private accessor authenticatedAccessScope: ContainerAccessScope = 'folder+contents'

  @state()
  private accessor publicAccessScope: ContainerAccessScope = 'folder+contents'

  @state()
  private accessor authenticatedAccessEntries: GeneralAccessEntry[] = []

  @state()
  private accessor publicAccessEntries: GeneralAccessEntry[] = []

  private authenticatedAccessEntriesInitial: GeneralAccessEntry[] = []
  private publicAccessEntriesInitial: GeneralAccessEntry[] = []

  private confirmingAdvancedExit = false
  private advancedExitConfirmation?: AdvancedSharingExitConfirmation
  private accessControlLifecycleVersion = 0

  @state()
  private accessor protectedTarget = false

  private accessGrantLabelRequestVersion = 0
  private accessContextRequestVersion = 0
  private accessContextSubjectUri: string | undefined
  private stagedGrantSequence = 0
  private pendingPrincipalVersion = 0

  protected override close () {
    this.pendingPrincipalVersion++
    this.invalidateAdvancedExitConfirmation()
    super.close()
  }

  disconnectedCallback (): void {
    this.pendingPrincipalVersion++
    this.invalidateAdvancedExitConfirmation()
    this.accessGrantLabelRequestVersion++
    this.accessContextRequestVersion++
    this.errors = []
    super.disconnectedCallback()
  }

  private get inputError (): string {
    return this.errors.find(error => error.action === 'input')?.message ?? ''
  }

  private get saveErrors (): AccessSaveError[] {
    return this.errors.filter((error): error is AccessSaveError => error.action !== 'input')
  }

  private get hasSaveFailure (): boolean {
    return this.saveErrors.some(error => error.action !== 'validation')
  }

  private get hasOwnerAccess (): boolean {
    const draftReplacesDraft = (draft: AccessGrantDraft) =>
      draft.initialRole !== 'No Access' &&
      draft.subjects.every(subject =>
        this.accessGrantDrafts.some(candidate =>
          candidate !== draft &&
          candidate.initialRole === 'No Access' &&
          candidate.role !== 'No Access' &&
          candidate.subjects.some(candidateSubject =>
            candidateSubject.type === subject.type &&
            candidateSubject.iri === subject.iri) &&
          accessScopesOverlap(candidate.scope, draft.scope)) ||
        this.pendingAccessGrants.some(grant =>
          grant.subjectType === subject.type &&
          grant.subjectValue === subject.iri &&
          accessScopesOverlap(draft.scope, grant.scope)))
    const pendingReplacesDraft = (draft: AccessGrantDraft) =>
      draft.subjects.every(subject => this.pendingAccessGrants.some(grant =>
        grant.subjectType === subject.type &&
        grant.subjectValue === subject.iri &&
        accessScopesOverlap(draft.scope, grant.scope)))
    const unchangedAuthenticatedEntryHasOwnerAccess = (entry: GeneralAccessEntry) => {
      const initial = this.authenticatedAccessEntriesInitial.find(candidate => candidate.id === entry.id)
      return initial?.scope === entry.scope &&
        initial.role === entry.role &&
        entry.authorizations?.some(isReliableControlAuthorization) === true
    }
    const hasOwnerDraft = (draft: AccessGrantDraft) =>
      draft.subjects.length > 0 && !pendingReplacesDraft(draft) && !draftReplacesDraft(draft) && (
        draft.role === draft.initialRole && draft.authorizations?.length
          ? draft.authorizations.some(isReliableControlAuthorization)
          : isOwnerOrAdmin(draft.role)
      )

    if (!this.isContainer()) {
      return this.accessGrantDrafts.some(hasOwnerDraft) ||
        this.pendingAccessGrants.some(({ role }) => isOwnerOrAdmin(role)) ||
        (this.authenticatedAccessEntries.length
          ? this.authenticatedAccessEntries.some(entry =>
            unchangedAuthenticatedEntryHasOwnerAccess(entry) ||
          isOwnerOrAdmin(entry.role))
          : isOwnerOrAdmin(this.authenticatedAccessRoleValue))
    }

    const coverage = { folder: false, contents: false }
    const addCoverage = (role: AccessGrantViewModel['role'], scope: ContainerAccessScope = 'folder+contents', hasSubject = true) => {
      if (!hasSubject || !isOwnerOrAdmin(role)) return
      if (scope === 'folder' || scope === 'folder+contents') coverage.folder = true
      if (scope === 'contents' || scope === 'folder+contents') coverage.contents = true
    }

    for (const draft of this.accessGrantDrafts) {
      if (pendingReplacesDraft(draft) || draftReplacesDraft(draft)) continue
      const authorizations = draft.authorizations ?? []
      if (authorizations.length && draft.role === draft.initialRole) {
        for (const authorization of authorizations) {
          if (isReliableControlAuthorization(authorization)) {
            addCoverage(getAuthorizationRole(authorization), draft.scope, draft.subjects.length > 0)
          }
        }
      } else {
        addCoverage(draft.role, draft.scope, draft.subjects.length > 0)
      }
    }
    for (const grant of this.pendingAccessGrants) {
      addCoverage(grant.role, grant.scope)
    }
    if (this.authenticatedAccessEntries.length) {
      for (const entry of this.authenticatedAccessEntries) {
        if (unchangedAuthenticatedEntryHasOwnerAccess(entry)) {
          for (const authorization of entry.authorizations ?? []) {
            if (isReliableControlAuthorization(authorization)) {
              addCoverage(getAuthorizationRole(authorization), entry.scope)
            }
          }
        } else {
          addCoverage(entry.role, entry.scope)
        }
      }
    } else {
      addCoverage(this.authenticatedAccessRoleValue, this.authenticatedAccessScope)
    }

    return coverage.folder && coverage.contents
  }

  private clearOwnerValidationError () {
    if (this.errors.some(error => error.action === 'validation')) {
      this.errors = this.errors.filter(error => error.action !== 'validation')
    }
  }

  private setOwnerValidationError () {
    this.errors = [
      ...this.errors.filter(error => error.action !== 'validation'),
      {
        action: 'validation',
        targetUri: this.subjectUri ?? '',
        label: 'Owner',
        message: 'An owner or admin is required. Add or select one before saving.'
      }
    ]
  }

  private setInputError (error: InputAccessControlError) {
    this.errors = [
      ...this.errors.filter(item => item.action !== 'input'),
      error
    ]
  }

  private clearInputError () {
    this.errors = this.errors.filter(error => error.action !== 'input')
  }

  protected willUpdate (changedProperties: PropertyValues<this>) {
    super.willUpdate(changedProperties)

    if (changedProperties.has('subjectUri')) this.pendingPrincipalVersion++
    if (changedProperties.has('accessGrants')) {
      this.refreshScopedAccessGrantDrafts()
    }
  }

  protected updated (changedProperties: PropertyValues<this>) {
    super.updated(changedProperties)

    if (changedProperties.has('subjectUri')) {
      this.invalidateAdvancedExitConfirmation()
      this.advancedSharingOpen = false
      this.loadAccessContext().catch(error => {
        debug.error('Failed to load access control context', error)
      })
    }

    if (changedProperties.has('accessGrants')) {
      this.refreshAccessGrantLabels().catch((error: unknown) => {
        debug.error('Failed to refresh access grant labels', error)
      })
    }

    if (changedProperties.has('accessContext' as keyof AccessControlModal) && !changedProperties.has('subjectUri')) {
      this.refreshContainerScopeState()
    }
  }

  private refreshContainerScopeState () {
    if (this.isContainer() && this.accessContext) {
      this.containerScope = 'folder+contents'
      this.refreshScopedAccessGrantDrafts()
    }
  }

  private async refreshAccessGrantLabels () {
    const requestVersion = ++this.accessGrantLabelRequestVersion
    const sourceAccessGrants = this.accessGrants
    const subjectUri = this.subjectUri
    const grants = this.getScopedAccessGrants()
    if (!grants.length) {
      this.accessGrantDrafts = []
      return
    }

    await Promise.all(grants.map(async authorization => {
      await Promise.all(authorization.agentGroup.map(async groupUri => {
        try {
          await solidLogicSingleton.store.fetcher.load(sym(groupUri).doc())
        } catch {
          // Keep the fallback label if the group document cannot be loaded.
        }
      }))
    }))

    if (
      requestVersion === this.accessGrantLabelRequestVersion &&
      this.accessGrants === sourceAccessGrants &&
      this.subjectUri === subjectUri &&
      this.getScopedAccessGrants() === grants
    ) {
      this.accessGrantDrafts = this.accessGrantDrafts.map(draft => ({
        ...draft,
        subjectLabel: draft.initialRole === 'No Access' ? draft.subjectLabel : getAuthorizationSubjectLabel(draft.authorization)
      }))
    }
  }

  private getDialogTitle (): string {
    const subject = this.subjectUri ? sym(this.subjectUri) : undefined
    const subjectLabel = subject ? label(subject).trim() : ''

    if (!subjectLabel || subjectLabel === 'this resource') {
      return 'Manage Access of "this resource"'
    }
    return `Manage Access of "${subjectLabel}"`
  }

  private isContainer (): boolean {
    return Boolean(this.subjectUri && new URL(this.subjectUri).pathname.endsWith('/'))
  }

  private async loadAccessContext (): Promise<void> {
    const requestVersion = ++this.accessContextRequestVersion
    const subjectUri = this.subjectUri
    this.accessContext = undefined
    this.accessContextSubjectUri = undefined
    this.accessContextError = ''
    this.accessContextLoading = Boolean(subjectUri)

    if (!subjectUri) {
      this.accessContextLoading = false
      return
    }

    try {
      const accessContext = await solidLogicSingleton.acl.findEffectiveAcl(subjectUri)
      if (requestVersion !== this.accessContextRequestVersion || this.subjectUri !== subjectUri) {
        return
      }

      this.accessContext = accessContext
      this.accessContextSubjectUri = subjectUri
      if (!(this.accessGrants?.length)) {
        // Use effective authorizations when the caller did not provide a grant list.
        // This covers both inherited permissions and direct ACLs.
        this.accessGrants = this.accessContext.authorizations
      }
      this.refreshContainerScopeState()
      this.protectedTarget = solidLogicSingleton.acl.isProtectedResource(subjectUri)
      if (this.protectedTarget) {
        this.refreshScopedAccessGrantDrafts()
      }
    } catch (error) {
      if (requestVersion !== this.accessContextRequestVersion || this.subjectUri !== subjectUri) {
        return
      }

      this.accessContextError = error instanceof Error && error.message.trim()
        ? error.message
        : 'Unable to load access settings for this resource.'
      debug.error('Failed to load access control context', error)
    } finally {
      if (requestVersion === this.accessContextRequestVersion && this.subjectUri === subjectUri) {
        this.accessContextLoading = false
      }
    }
  }

  private async ensureAccessContext (): Promise<boolean> {
    if (!this.subjectUri) {
      return false
    }

    // Direct method calls are used by consumers and unit tests before the
    // element is connected; the rendered controls are always guarded below.
    if (!this.isConnected) {
      return true
    }

    if (this.accessContextSubjectUri === this.subjectUri && this.accessContext && !this.accessContextError) {
      return true
    }

    await this.loadAccessContext()
    return this.accessContextSubjectUri === this.subjectUri && Boolean(this.accessContext) && !this.accessContextError
  }

  private canMutate (): boolean {
    if (!this.isConnected) {
      return true
    }

    if (!this.subjectUri) {
      return true
    }

    return Boolean(
      this.subjectUri &&
      this.accessContextSubjectUri === this.subjectUri &&
      this.accessContext &&
      !this.accessContextLoading &&
      !this.accessContextError &&
      !this.submitting
    )
  }

  private async retryAccessContext () {
    await this.loadAccessContext()
  }

  private getInheritedContainerDisplayName (containerUri: string): string {
    const container = sym(containerUri)
    const isStorageRoot = solidLogicSingleton.resource.isStorageRoot(container)
    const currentUser = solidLogicSingleton.authn.currentUser()
    const profileStorage = currentUser
      ? solidLogicSingleton.profile.findStorage(currentUser)
      : null
    const isProfileStorageRoot = profileStorage?.toString() === container.toString()

    if (isStorageRoot || isProfileStorageRoot) {
      return 'your main storage'
    }

    return label(container)
  }

  private renderSharingInformation () {
    if (!this.accessContext) {
      return nothing
    }

    const inheritedContainer = this.accessContext.effectiveContainer
    const defaultContainer = inheritedContainer
      ? this.getInheritedContainerDisplayName(inheritedContainer)
      : 'the parent container.'

    return html`
      <div class="access-control-sharing-state-panel">
        <icon-lucide-lock-keyhole class="access-control-sharing-state-icon" aria-hidden="true"></icon-lucide-lock-keyhole>
        <div class="access-control-sharing-state-message">
          ${this.accessContext.inherited
            ? inheritedContainer
              ? html`<p>Permissions on this resource come from <span class="access-control-sharing-state-emphasis">${defaultContainer}</span>.</p>`
              : html`<p>Permissions on this resource come from a parent folder, but no sharing rules are in place.</p>`
            : html`
              <div class="access-control-sharing-state-custom-row">
                <p>This resource has explicitly defined sharing permissions.</p>
                ${!this.protectedTarget
                  ? html`
                    <solid-ui-button
                      type="button"
                      variant="tertiary"
                      aria-label="Reset sharing"
                      @click=${this.onResetToDefault}
                    >
                      Reset
                    </solid-ui-button>
                  `
                  : nothing}
              </div>
            `}
          ${this.protectedTarget
            ? html`<p class="access-control-sharing-state-protected-message">This is a protected storage resource. Its primary access-control settings cannot be changed here.</p>`
            : nothing}
        </div>
      </div>
    `
  }

  private getSelectedContainerScope (): ContainerAccessScope {
    return this.containerScope
  }

  private shouldShowContainerScope (): boolean {
    const hasSpecificScope = this.getSharedAccessViewModels()
      .some(entry => entry.scope !== undefined && entry.scope !== 'folder+contents')
    const hasSpecificGeneralScope = [
      ...this.authenticatedAccessEntries,
      ...this.publicAccessEntries
    ].some(entry => entry.scope !== 'folder+contents')
    return this.isContainer() && !this.protectedTarget && (hasSpecificScope || hasSpecificGeneralScope || this.advancedSharingOpen)
  }

  private renderAccessContextState () {
    if (this.accessContextLoading) {
      return html`<p role="status">Loading access settings...</p>`
    }

    if (this.accessContextError) {
      return html`
        <solid-ui-error-state
          title="Could not load access settings"
          message=${this.accessContextError}
        >
          <solid-ui-button type="button" variant="secondary" @click=${this.retryAccessContext}>
            Retry
          </solid-ui-button>
        </solid-ui-error-state>
      `
    }

    if (!this.accessContext) {
      return html`<p role="status">Access settings are not ready yet.</p>`
    }

    return nothing
  }

  private getScopedAccessGrants (): Authorization[] {
    const grants = this.accessGrants ?? []
    return grants
  }

  private refreshScopedAccessGrantDrafts () {
    const accessGrants = this.getScopedAccessGrants()
    this.accessGrantDrafts = createAccessGrantDrafts(accessGrants, {
      resource: this.subjectUri, inherited: this.accessContext?.inherited
    })
    if (
      this.isContainer() &&
      this.accessContext &&
      this.accessGrantDrafts.some(draft => draft.scope !== undefined && draft.scope !== 'folder+contents')
    ) {
      this.advancedSharingOpen = true
    }
    this.authenticatedAccessRoleValue = getAuthenticatedAccessRole(accessGrants)
    this.publicAccessRoleValue = getPublicAccessRole(accessGrants)
    this.authenticatedAccessScope = getGeneralAccessScope(
      accessGrants,
      Authenticated.iri,
      this.subjectUri,
      this.accessContext?.inherited
    )
    this.publicAccessScope = getGeneralAccessScope(
      accessGrants,
      Public.iri,
      this.subjectUri,
      this.accessContext?.inherited
    )
    this.authenticatedAccessEntries = getGeneralAccessEntries(accessGrants, Authenticated.iri, this.isContainer() ? this.subjectUri : undefined, this.accessContext?.inherited)
    this.publicAccessEntries = getGeneralAccessEntries(accessGrants, Public.iri, this.isContainer() ? this.subjectUri : undefined, this.accessContext?.inherited)
    this.authenticatedAccessEntriesInitial = this.authenticatedAccessEntries.map(entry => ({ ...entry }))
    this.publicAccessEntriesInitial = this.publicAccessEntries.map(entry => ({ ...entry }))
  }

  private getSharedAccessViewModels (): AccessGrantViewModel[] {
    const pendingViewModels: AccessGrantViewModel[] = this.pendingAccessGrants
      .map((grant, index) => ({ grant, index }))
      .filter(({ grant }) => grant.role !== 'No Access')
      .map(({ grant, index }) => ({
        id: `pending:${index}`,
        authorization: {
          agent: grant.subjectType === 'agent' ? [grant.subjectValue] : [],
          agentGroup: grant.subjectType === 'agentGroup' ? [grant.subjectValue] : [],
          agentClass: [],
          origin: grant.subjectType === 'origin' ? [grant.subjectValue] : [],
          mode: []
        },
        role: grant.role,
        initialRole: grant.role,
        initialScope: undefined,
        scope: grant.scope ?? 'folder+contents',
        subjectLabel: grant.label,
        subjects: [{
          type: grant.subjectType,
          iri: grant.subjectValue
        }]
      }))

    return [...getAccessGrantViewModels(this.accessGrantDrafts), ...pendingViewModels]
  }

  protected render () {
    const dialogTitle = this.getDialogTitle()

    return html`
      <solid-ui-dialog title=${dialogTitle}>
        <form @submit=${this.onSubmit}>
          <solid-ui-dialog-content>
            ${this.renderAccessContextState()}
            <solid-ui-access-control-add-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .principalInputValue=${this.principalInputValue}
              .addAccessRoleValue=${this.addAccessRoleValue}
              .pendingAccessGrants=${this.pendingAccessGrants}
              .showAdvancedToggle=${this.isContainer() && !this.protectedTarget}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .inputError=${this.inputError}
              .directorySources=${ACCESS_DIRECTORY_SOURCES}
              @target-input=${this.onPrincipalInput}
              @target-selected=${this.onPrincipalSelect}
              @role-changed=${this.onAddAccessRoleInput}
              @pending-grant-removed=${this.onPendingGrantRemoved}
              @advanced-sharing-changed=${this.onAdvancedSharingChanged}
            ></solid-ui-access-control-add-access>
            <solid-ui-access-control-shared-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .accessGrantViewModels=${this.getSharedAccessViewModels()}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              @access-grant-role-changed=${this.onAccessGrantRoleInput}
              @access-grant-scope-changed=${this.onAccessGrantScopeInput}
            ></solid-ui-access-control-shared-access>
            <solid-ui-access-control-general-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .subjectUri=${this.subjectUri}
              .authenticatedAccessRoleValue=${this.authenticatedAccessRoleValue}
              .publicAccessRoleValue=${this.publicAccessRoleValue}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .authenticatedAccessScope=${this.authenticatedAccessScope}
              .publicAccessScope=${this.publicAccessScope}
              .authenticatedAccessEntries=${this.authenticatedAccessEntries}
              .publicAccessEntries=${this.publicAccessEntries}
              @authenticated-role-changed=${this.onAuthenticatedAccessRoleInput}
              @public-role-changed=${this.onPublicAccessRoleInput}
              @general-access-scope-changed=${this.onGeneralAccessScopeInput}
              @general-access-role-changed=${this.onGeneralAccessRoleInput}
            ></solid-ui-access-control-general-access>
            ${this.renderSharingInformation()}
            <solid-ui-access-control-errors
              .layout=${this.layout}
              .errors=${this.saveErrors}
              .successfulChangesRefreshed=${this.successfulChangesRefreshed}
              @close=${this.onErrorsClose}
            ></solid-ui-access-control-errors>
          </solid-ui-dialog-content>

          <solid-ui-dialog-footer>
            <div class="access-control-footer-actions">
              <solid-ui-button
                variant="secondary"
                @click=${this.onCancelClick}
              >
                Cancel
              </solid-ui-button>
              <solid-ui-button
                ?disabled=${!this.canMutate() || !this.hasUnsavedChanges() || this.submitting || this.hasSaveFailure}
                ?loading=${this.submitting}
                type="button"
                @click=${this.onSaveClick}
              >
                Save Changes
              </solid-ui-button>
            </div>
          </solid-ui-dialog-footer>
        </form>
      </solid-ui-dialog>
    `
  }

  private async onSubmit (e: Event) {
    e.preventDefault()

    if (this.submitting) {
      return
    }

    if (this.isConnected && !await this.ensureAccessContext()) {
      return
    }

    await this.commitPrincipalFromInputSafely()
  }

  private async onSaveClick (closeDialog = true): Promise<boolean> {
    if (this.submitting) {
      return false
    }

    if (this.isConnected && !await this.ensureAccessContext()) {
      return false
    }

    if (this.principalInputValue.trim()) {
      const committed = await this.commitPrincipalFromInputSafely()

      if (!committed) {
        return false
      }
    }

    const scope = this.isContainer() && !this.protectedTarget
      ? this.getSelectedContainerScope()
      : 'file'
    return this.saveAccessChanges(scope === 'folder' ? 'container' : scope, closeDialog)
  }

  private onCancelClick () {
    this.close()
  }

  private onErrorsClose () {
    if (this.hasSaveFailure) {
      this.close()
    } else {
      this.clearOwnerValidationError()
    }
  }

  private async onResetToDefault () {
    if (!this.subjectUri || !this.canMutate() || !this.accessContext || this.accessContext.inherited || this.submitting) return

    this.submitting = true
    this.errors = this.errors.filter(error => error.action === 'input')
    try {
      await solidLogicSingleton.acl.resetToDefault(this.subjectUri)
      await this.loadAccessContext()
      const directAccessGrants = await solidLogicSingleton.acl.findAccessGrants(this.subjectUri)
      this.accessGrants = this.accessContext?.inherited
        ? this.accessContext.authorizations
        : directAccessGrants
    } catch (error) {
      this.errors = [...this.errors, {
        action: 'reset',
        targetUri: this.subjectUri,
        label: 'Custom sharing',
        message: error instanceof Error ? error.message : 'Unable to reset sharing.'
      }]
      debug.error('Failed to reset access control', error)
    } finally {
      this.submitting = false
    }
  }

  private onAdvancedSharingChanged (event: AdvancedSharingChangedEvent) {
    if (!this.canMutate() || this.submitting || this.confirmingAdvancedExit) return
    if (!event.detail.open && this.advancedSharingOpen && this.hasUnsavedChanges()) {
      this.confirmingAdvancedExit = true
      const lifecycleVersion = this.accessControlLifecycleVersion
      const originatingSubjectUri = this.subjectUri
      const confirmation = showDialog(AdvancedSharingExitConfirmation, {
        onClose: (choice?: AdvancedExitChoice) => {
          if (
            this.advancedExitConfirmation !== confirmation ||
            lifecycleVersion !== this.accessControlLifecycleVersion ||
            originatingSubjectUri !== this.subjectUri ||
            !this.isConnected
          ) {
            return
          }
          this.advancedExitConfirmation = undefined
          this.confirmingAdvancedExit = false
          if (choice === 'discard') {
            this.finishAdvancedExit(choice)
          } else if (choice === 'save') {
            if (this.hasSaveFailure) {
              this.restoreAdvancedToggleFocus()
              return
            }
            this.saveAndExitAdvanced().then(() => this.restoreAdvancedToggleFocus())
            return
          }
          this.restoreAdvancedToggleFocus()
        }
      })
      this.advancedExitConfirmation = confirmation
      return
    }
    this.advancedSharingOpen = event.detail.open
  }

  private finishAdvancedExit (choice: AdvancedExitChoice) {
    this.confirmingAdvancedExit = false
    if (choice === 'save') {
      this.advancedSharingOpen = false
      return
    }
    if (choice === 'discard') {
      this.pendingPrincipalVersion++
      this.pendingAccessGrants = []
      this.principalInputValue = ''
      this.addAccessRoleValue = 'No Access'
      this.clearInputError()
      this.clearOwnerValidationError()
      this.refreshScopedAccessGrantDrafts()
    }
    this.advancedSharingOpen = false
  }

  private async saveAndExitAdvanced () {
    if (this.hasSaveFailure) return
    const saved = await this.onSaveClick(false)
    if (saved) {
      this.advancedSharingOpen = false
    }
  }

  private restoreAdvancedToggleFocus () {
    setTimeout(async () => {
      await this.updateComplete
      const addAccess = this.renderRoot.querySelector<AccessControlAddAccess>('solid-ui-access-control-add-access')
      if (this.isConnected && addAccess) {
        await addAccess.updateComplete
        addAccess.focusAdvancedToggle()
      }
    })
  }

  private invalidateAdvancedExitConfirmation () {
    this.accessControlLifecycleVersion++
    const confirmation = this.advancedExitConfirmation
    this.advancedExitConfirmation = undefined
    this.confirmingAdvancedExit = false
    if (confirmation) {
      confirmation.updateComplete.then(() => confirmation.dismiss())
    }
  }

  private onAccessGrantScopeInput (event: AccessGrantScopeChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.clearInputError()
    if (event.detail.id.startsWith('pending:')) {
      const index = Number(event.detail.id.slice('pending:'.length))
      this.pendingAccessGrants = this.pendingAccessGrants.map((grant, grantIndex) =>
        grantIndex === index ? { ...grant, scope: event.detail.scope } : grant)
      return
    }

    this.accessGrantDrafts = this.accessGrantDrafts.map(draft =>
      draft.id === event.detail.id
        ? { ...draft, scope: event.detail.scope }
        : draft
    )
  }

  private async saveAccessChanges (scope: AccessSaveScope = 'file', closeDialog = true): Promise<boolean> {
    if (this.submitting || !this.canMutate()) {
      return false
    }

    const saveStartedConnected = this.isConnected
    const originatingSubjectUri = this.subjectUri
    const originatingLifecycleVersion = this.accessControlLifecycleVersion
    if (saveStartedConnected) {
      await this.updateComplete
      if (!this.isConnected || this.submitting || !this.canMutate() ||
          this.subjectUri !== originatingSubjectUri ||
          this.accessControlLifecycleVersion !== originatingLifecycleVersion) return false
    }

    const unassignedGrant = this.pendingAccessGrants.find(grant => grant.role === 'No Access')
    if (unassignedGrant) {
      this.setInputError({
        action: 'input',
        targetUri: unassignedGrant.subjectValue,
        label: unassignedGrant.label,
        message: 'Choose an access role for the pending additions before saving.'
      })
      return false
    }

    if (this.isContainer() && !this.protectedTarget) {
      const overlap = validateAccessGrantScopes(this.getSharedAccessViewModels())
      if (overlap) {
        this.setInputError(overlap)
        return false
      }
    }

    const changedAccessGrants = getChangedAccessGrants(this.accessGrantDrafts)
    const generalAccessChanges = this.getGeneralAccessChanges()

    if (!this.pendingAccessGrants.length && !changedAccessGrants.length && !generalAccessChanges.length) {
      return false
    }

    if (!this.subjectUri) {
      return false
    }

    const saveSubjectUri = this.subjectUri
    const saveLifecycleVersion = this.accessControlLifecycleVersion
    const isCurrentSave = () =>
      this.subjectUri === saveSubjectUri &&
      this.accessControlLifecycleVersion === saveLifecycleVersion &&
      (!saveStartedConnected || this.isConnected)

    if (!this.hasOwnerAccess) {
      this.setOwnerValidationError()
      return false
    }

    this.submitting = true
    this.errors = this.errors.filter(error => error.action === 'input')
    this.successfulChangesRefreshed = true

    try {
      const accessChanges = buildAccessChanges({
        pendingAccessGrants: this.pendingAccessGrants,
        generalAccessChanges,
        changedAccessGrants
      })

      const saveErrors = await applyAccessChanges(saveSubjectUri, accessChanges, {
        containerScope: scope
      })
      if (!isCurrentSave()) return false
      if (saveErrors.length) {
        this.errors = [...this.errors, ...saveErrors]
        this.principalInputValue = ''
        this.pendingAccessGrants = this.pendingAccessGrants.filter(grant => {
          const grantScope = this.isContainer()
            ? grant.scope === 'folder' ? 'container' : grant.scope ?? scope
            : 'file'
          return saveErrors.some(error =>
            error.action === 'grant' &&
            error.targetUri === grant.subjectValue &&
            error.scope === grantScope &&
            error.role === grant.role)
        })

        try {
          const refreshedGrants = await solidLogicSingleton.acl.findAccessGrants(saveSubjectUri)
          if (!isCurrentSave()) return false
          this.accessGrants = refreshedGrants
        } catch (error) {
          if (!isCurrentSave()) return false
          this.successfulChangesRefreshed = false
          this.errors = [
            ...this.errors,
            {
              action: 'save',
              targetUri: saveSubjectUri,
              label: 'Shared with list',
              message: error instanceof Error
                ? error.message
                : 'Unable to refresh the access list.'
            }
          ]
          debug.error('Failed to refresh access grants after save errors', error)
        }

        debug.error('Failed to save some access changes', saveErrors)
        return false
      }

      this.principalInputValue = ''
      this.pendingAccessGrants = []
      if (!closeDialog) {
        try {
          const refreshedGrants = await solidLogicSingleton.acl.findAccessGrants(saveSubjectUri)
          if (!isCurrentSave()) return false
          this.accessGrants = refreshedGrants
          if (this.accessContext) {
            const refreshedContext = await solidLogicSingleton.acl.findEffectiveAcl(saveSubjectUri)
            if (!isCurrentSave()) return false
            this.accessContext = refreshedContext
          }
          this.refreshScopedAccessGrantDrafts()
        } catch (error) {
          if (!isCurrentSave()) return false
          this.successfulChangesRefreshed = false
          this.errors = [
            ...this.errors,
            {
              action: 'save',
              targetUri: saveSubjectUri,
              label: 'Shared with list',
              message: error instanceof Error
                ? error.message
                : 'Unable to refresh the access list.'
            }
          ]
          debug.error('Failed to refresh access grants after saving without closing', error)
          return false
        }
      }
      if (closeDialog) this.close()
      return true
    } catch (error) {
      if (!isCurrentSave()) return false
      this.errors = [
        ...this.errors,
        {
          action: 'save',
          targetUri: saveSubjectUri,
          label: 'Access changes',
          message: error instanceof Error
            ? error.message
            : 'Unexpected error while saving access changes.'
        }
      ]
      return false
    } finally {
      this.submitting = false
    }
  }

  private onPrincipalInput (event: TargetInputEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.principalInputValue = event.detail.value
    this.clearInputError()
  }

  private onPrincipalSelect (event: TargetSelectedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.queuePendingPrincipal(
      event.detail.value,
      this.addAccessRoleValue,
      event.detail.label,
      undefined,
      event.detail.targetKind,
      event.detail.subjectType
    )
  }

  private getGeneralAccessChanges (): AccessChange[] {
    if (!this.subjectUri) {
      return []
    }

    const buildChanges = (subject: typeof Authenticated, labelText: string, entries: GeneralAccessEntry[], initial: GeneralAccessEntry[]) => {
      const representedEntryIds = new Set(entries.map(entry => entry.id).filter((id): id is string => Boolean(id)))
      const representedAuthorizationIds = new Set(entries
        .flatMap(entry => entry.authorizations ?? [])
        .map(authorization => authorization.id)
        .filter((id): id is string => Boolean(id)))
      const getAuthorizationIds = (entry: GeneralAccessEntry) => [...new Set((entry.authorizations ?? [])
        .map(authorization => authorization.id)
        .filter((id): id is string => Boolean(id)))]
      const mergedEntryRepresentsAll = entries.length === 1 && entries[0].scope === 'folder+contents'
      const changes = entries.flatMap((entry, index) => {
        const previous = entry.id
          ? initial.find(candidate => candidate.id === entry.id)
          : initial[index]
        const merged = entry.id && entries.length === 1 && entry.scope === 'folder+contents'
          ? initial.filter(candidate => candidate.id !== entry.id && candidate.role !== 'No Access')
          : []
        const source = previous && previous.role !== 'No Access' ? previous : merged[0]
        const changed = !previous || previous.role !== entry.role || previous.scope !== entry.scope || merged.length > 0
        if (!changed || (entry.role === 'No Access' && !source)) return []
        const authorizations = [entry, ...merged].flatMap(candidate => candidate.authorizations ?? [])
        const authorizationIds = [...new Set(authorizations
          .map(authorization => authorization.id)
          .filter((id): id is string => Boolean(id)))]
        return [{
          subject,
          role: entry.role,
          label: labelText,
          scope: this.isContainer() ? entry.scope : undefined,
          previousScope: this.isContainer() && entry.id && source
            ? entry.role === 'No Access' && merged.length ? 'folder+contents' : source.scope
            : undefined,
          authorizationIds: authorizations.length ? authorizationIds : undefined
        }]
      })
      const missingRevocations = initial
        .filter(entry => entry.role !== 'No Access')
        .filter(entry => {
          const authorizationIds = getAuthorizationIds(entry)
          const representedByScope = !entry.id && entries.some(candidate =>
            candidate.role !== 'No Access' &&
            (candidate.scope === entry.scope || candidate.scope === 'folder+contents'))
          return !mergedEntryRepresentsAll &&
            Boolean(entry.id || authorizationIds.length) &&
            !representedEntryIds.has(entry.id ?? '') &&
            !representedByScope &&
            !authorizationIds.some(id => representedAuthorizationIds.has(id))
        })
        .map(entry => ({
          subject,
          role: 'No Access' as const,
          label: labelText,
          scope: this.isContainer() ? entry.scope : undefined,
          previousScope: this.isContainer() ? entry.scope : undefined,
          authorizationIds: getAuthorizationIds(entry).length ? getAuthorizationIds(entry) : undefined
        }))
      return [...changes, ...missingRevocations]
    }

    return [
      ...buildChanges(Authenticated, 'Authenticated users', this.authenticatedAccessEntries, this.authenticatedAccessEntriesInitial),
      ...buildChanges(Public, 'Public', this.publicAccessEntries, this.publicAccessEntriesInitial)
    ]
  }

  private onAddAccessRoleInput (event: RoleChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    const role = event.detail.role
    if (role === 'No Access' || !this.pendingAccessGrants.length) {
      this.addAccessRoleValue = role
      return
    }

    const newDrafts: AccessGrantDraft[] = this.pendingAccessGrants.map(grant => ({
      id: this.isContainer() && !this.protectedTarget && this.advancedSharingOpen
        ? `staged:${++this.stagedGrantSequence}`
        : `staged:${JSON.stringify([grant.subjectType, grant.subjectValue, grant.scope ?? 'folder+contents'])}`,
      authorization: {
        agent: grant.subjectType === 'agent' ? [grant.subjectValue] : [],
        agentGroup: grant.subjectType === 'agentGroup' ? [grant.subjectValue] : [],
        agentClass: [],
        origin: grant.subjectType === 'origin' ? [grant.subjectValue] : [],
        mode: []
      },
      role,
      initialRole: 'No Access',
      initialScope: undefined,
      scope: grant.scope ?? 'folder+contents',
      subjectLabel: grant.label,
      subjects: [{
        type: grant.subjectType,
        iri: grant.subjectValue
      }]
    }))

    const draftsById = new Map(this.accessGrantDrafts.map(draft => [draft.id, draft]))
    for (const draft of newDrafts) {
      const existing = draftsById.get(draft.id)
      draftsById.set(draft.id, existing ? { ...existing, role: draft.role } : draft)
    }
    this.accessGrantDrafts = [...draftsById.values()]
    this.pendingAccessGrants = []
    this.addAccessRoleValue = 'No Access'
  }

  private onAuthenticatedAccessRoleInput (event: RoleChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.authenticatedAccessRoleValue = event.detail.role
  }

  private onPublicAccessRoleInput (event: RoleChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.publicAccessRoleValue = event.detail.role
  }

  private onGeneralAccessScopeInput (event: GeneralAccessScopeChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    const entries = event.detail.variant === 'authenticated' ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries]
    const current = entries[event.detail.index]
    if (!current || current.scope === event.detail.scope) return
    entries[event.detail.index] = { ...current, scope: event.detail.scope }
    if (entries.length === 1 && event.detail.scope !== 'folder+contents') {
      entries.push({
        id: `${current.id ?? `${event.detail.variant}:${event.detail.index}`}:complement`,
        scope: event.detail.scope === 'folder' ? 'contents' : 'folder',
        role: 'No Access'
      })
    } else if (event.detail.scope === 'folder+contents') {
      entries.splice(0, entries.length, entries[event.detail.index])
    } else if (entries.length === 2) {
      const otherIndex = 1 - event.detail.index
      if (current.scope !== 'folder+contents' && entries[otherIndex].scope === event.detail.scope) {
        entries[otherIndex] = { ...entries[otherIndex], scope: current.scope }
      }
    }
    if (event.detail.variant === 'authenticated') {
      this.authenticatedAccessEntries = entries
      this.authenticatedAccessScope = event.detail.scope
    } else {
      this.publicAccessEntries = entries
      this.publicAccessScope = event.detail.scope
    }
  }

  private onGeneralAccessRoleInput (event: GeneralAccessRoleChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    const entries = event.detail.variant === 'authenticated' ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries]
    const current = entries[event.detail.index]
    if (!current) return
    entries[event.detail.index] = { ...current, role: event.detail.role }
    if (event.detail.variant === 'authenticated') {
      this.authenticatedAccessEntries = entries
      if (event.detail.index === 0) this.authenticatedAccessRoleValue = event.detail.role
    } else {
      this.publicAccessEntries = entries
      if (event.detail.index === 0) this.publicAccessRoleValue = event.detail.role
    }
  }

  private onAccessGrantRoleInput (event: AccessGrantRoleChangedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    this.clearInputError()
    if (event.detail.id.startsWith('pending:')) {
      const index = Number(event.detail.id.slice('pending:'.length))
      this.pendingAccessGrants = this.pendingAccessGrants.map((grant, grantIndex) =>
        grantIndex === index ? { ...grant, role: event.detail.role } : grant)
      this.addAccessRoleValue = event.detail.role
      return
    }
    this.accessGrantDrafts = this.accessGrantDrafts.map(draft =>
      draft.id === event.detail.id
        ? { ...draft, role: event.detail.role }
        : draft
    )
  }

  private onPendingGrantRemoved (event: PendingGrantRemovedEvent) {
    if (!this.canMutate()) return
    this.clearOwnerValidationError()
    const removed = this.pendingAccessGrants[event.detail.index]
    if (removed?.automaticSplit) {
      const { draftId, previousScope } = removed.automaticSplit
      if (draftId) {
        this.accessGrantDrafts = this.accessGrantDrafts.map(draft =>
          draft.id === draftId && draft.scope === 'folder' ? { ...draft, scope: previousScope } : draft)
      } else {
        this.pendingAccessGrants = this.pendingAccessGrants.map((grant, index) =>
          index !== event.detail.index && grant.subjectType === removed.subjectType &&
          grant.subjectValue === removed.subjectValue && grant.scope === 'folder'
            ? { ...grant, scope: previousScope }
            : grant)
      }
    }
    this.pendingAccessGrants = this.pendingAccessGrants.filter((_, pendingIndex) => pendingIndex !== event.detail.index)
  }

  private hasUnsavedChanges (): boolean {
    return Boolean(
      this.pendingAccessGrants.length ||
      this.principalInputValue.trim() ||
      getChangedAccessGrants(this.accessGrantDrafts).length ||
      this.getGeneralAccessChanges().length
    )
  }

  private async commitPrincipalFromInput (): Promise<boolean> {
    if (!this.canMutate()) {
      return false
    }

    const rawValue = this.principalInputValue.trim()
    if (!rawValue) {
      return false
    }

    return this.queuePendingPrincipal(rawValue, this.addAccessRoleValue, undefined, rawValue)
  }

  private async commitPrincipalFromInputSafely (): Promise<boolean> {
    const inputSnapshot = this.principalInputValue.trim()

    try {
      return await this.commitPrincipalFromInput()
    } catch (error) {
      if (this.principalInputValue.trim() !== inputSnapshot) {
        debug.error('Ignored stale access-target validation error', error)
        return false
      }

      this.setInputError({
        action: 'input',
        label: 'Access target',
        targetUri: this.principalInputValue.trim(),
        message: 'We could not verify this access target. Check the value and try again.'
      })
      debug.error('Failed to commit pending access grants', error)
      return false
    }
  }

  private async queuePendingPrincipal (
    principal: string,
    role: AccessRole = this.addAccessRoleValue,
    preferredLabel?: string,
    inputSnapshot?: string,
    targetKind?: 'origin' | 'trustedApp',
    subjectType?: PendingAccessGrant['subjectType']
  ): Promise<boolean> {
    const requestVersion = this.pendingPrincipalVersion
    const subjectUri = this.subjectUri
    const snapshot = inputSnapshot ?? this.principalInputValue.trim()
    const result = await this.createPendingAccessGrant(principal, role, preferredLabel, targetKind, subjectType)

    if (requestVersion !== this.pendingPrincipalVersion || subjectUri !== this.subjectUri) return false
    if ('error' in result) {
      if (this.principalInputValue.trim() === snapshot) {
        this.setInputError(result.error)
      }
      debug.error('Failed to add access grant:', result.error.message)
      return false
    }

    const staged = stagePendingAccessGrant(
      this.accessGrantDrafts, this.pendingAccessGrants, result.grant,
      this.isContainer() && !this.protectedTarget && this.advancedSharingOpen,
      `split:${++this.stagedGrantSequence}`
    )
    if ('error' in staged) {
      this.setInputError(staged.error)
      return false
    }
    this.accessGrantDrafts = staged.drafts
    this.pendingAccessGrants = staged.pending

    if (this.principalInputValue.trim() === snapshot) {
      this.clearInputError()
      this.principalInputValue = ''
    }

    return true
  }

  private async createPendingAccessGrant (
    principal: string,
    role: AccessRole = this.addAccessRoleValue,
    preferredLabel?: string,
    targetKind?: 'origin' | 'trustedApp',
    subjectType?: PendingAccessGrant['subjectType']
  ): Promise<PendingAccessGrantCreationResult> {
    try {
      const normalizedPrincipal = principal.trim()
      const resolvedTarget = subjectType
        ? {
            subjectType,
            subjectValue: normalizedPrincipal,
            label: preferredLabel?.trim() || normalizedPrincipal,
            targetKind: undefined
          }
        : await resolveAccessTarget(normalizedPrincipal, preferredLabel)
      if (!resolvedTarget) {
        return {
          error: {
            action: 'input',
            label: 'Access target',
            targetUri: normalizedPrincipal,
            message: 'Could not verify this access target'
          }
        }
      }

      return {
        grant: {
          subjectType: resolvedTarget.subjectType,
          subjectValue: resolvedTarget.subjectValue,
          role,
          label: resolvedTarget.label,
          scope: this.isContainer() && !this.protectedTarget ? this.containerScope : undefined,
          targetKind: targetKind ?? resolvedTarget.targetKind
        }
      }
    } catch (error) {
      return {
        error: {
          action: 'input',
          label: 'Access target',
          targetUri: principal,
          message: error instanceof Error && error.message.trim()
            ? error.message
            : 'Could not verify this access target'
        }
      }
    }
  }
}
