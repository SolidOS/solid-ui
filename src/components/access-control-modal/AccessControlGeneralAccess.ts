import { customElement, WebComponent } from '@/lib/components'
import { html, nothing } from 'lit'
import { property, query, state } from 'lit/decorators.js'
import { ACCESS_ROLES, PUBLIC_ACCESS_ROLES, type AccessRole, type ContainerAccessScope } from 'solid-logic'
import * as debug from '@/lib/debug'
import type { ComboboxChangeEvent } from '@/components/combobox'

import '~icons/lucide/link'
import '~icons/lucide/globe'
import '~icons/lucide/globe-lock'
import '~icons/lucide/info'
import '~icons/lucide/x'
import '@/components/button'
import '@/components/combobox'
import '@/components/combobox-option'

import styles from './AccessControlGeneralAccess.styles.css'
import type { AccessDisplayRole, GeneralAccessEntry, GeneralAccessRoleChangedDetail, GeneralAccessScopeChangedDetail, GeneralAccessVariant, RoleChangedDetail } from './types'
import { getAuthorizationRole, getMixedPermissionsMessage } from './accessGrantDrafts'

function getAccessScopeLabel (scope: string): string {
  if (scope === 'folder') return 'Folder Only'
  if (scope === 'contents') return 'Contents Only'
  return 'Folder and Contents'
}

@customElement('solid-ui-access-control-general-access')
export default class AccessControlGeneralAccess extends WebComponent {
  static styles = styles

  @property({ attribute: false })
  accessor subjectUri: string | undefined = undefined

  @property({ attribute: false })
  accessor authenticatedAccessRoleValue: AccessRole = 'No Access'

  @property({ attribute: false })
  accessor publicAccessRoleValue: AccessRole = 'No Access'

  @property({ type: Boolean })
  accessor disabled = false

  @property({ type: Boolean })
  accessor showContainerScope = false

  @property({ type: Boolean })
  accessor advancedSharingOpen = false

  @property({ reflect: true })
  accessor layout: 'desktop' | 'mobile' = 'desktop'

  @property({ attribute: false })
  accessor authenticatedAccessScope: ContainerAccessScope = 'folder+contents'

  @property({ attribute: false })
  accessor publicAccessScope: ContainerAccessScope = 'folder+contents'

  @property({ attribute: false })
  accessor authenticatedAccessEntries: GeneralAccessEntry[] = []

  @property({ attribute: false })
  accessor publicAccessEntries: GeneralAccessEntry[] = []

  @state()
  private accessor informationMessage = ''

  @state()
  private accessor informationTriggerId = 'general-access-info-authenticated'

  private informationAnchor: HTMLElement | undefined

  @query('.access-grants-general-info-dialog')
  private accessor informationDialog: HTMLDialogElement | null = null

  private onAuthenticatedRoleChange (index: number, event: ComboboxChangeEvent) {
    this.dispatchGeneralRoleChange('authenticated-role-changed', 'authenticated', index, event, ACCESS_ROLES)
  }

  private onPublicRoleChange (index: number, event: ComboboxChangeEvent) {
    this.dispatchGeneralRoleChange('public-role-changed', 'public', index, event, PUBLIC_ACCESS_ROLES)
  }

  private dispatchGeneralRoleChange (
    eventName: 'authenticated-role-changed' | 'public-role-changed',
    variant: GeneralAccessVariant,
    index: number,
    event: ComboboxChangeEvent,
    roles: readonly string[]
  ) {
    const value = event.detail.option.value
    const originalElevatedRole = variant === 'authenticated' &&
      this.authenticatedAccessEntries[index]?.authorizations?.some(authorization =>
        getAuthorizationRole(authorization) === value)
    if (typeof value !== 'string' || !roles.includes(value) ||
        ((value === 'Owner' || value === 'Admin') && !originalElevatedRole)) return
    if (index === 0) this.dispatchRoleChange(eventName, event, roles)
    const detail: GeneralAccessRoleChangedDetail = { variant, index, role: value as AccessRole }
    this.dispatchEvent(new CustomEvent<GeneralAccessRoleChangedDetail>('general-access-role-changed', {
      detail,
      bubbles: true,
      composed: true
    }))
  }

  private dispatchRoleChange (
    eventName: 'authenticated-role-changed' | 'public-role-changed',
    event: ComboboxChangeEvent,
    roles: readonly string[]
  ) {
    const value = event.detail.option.value
    if (typeof value !== 'string' || !roles.includes(value)) {
      return
    }

    const detail: RoleChangedDetail = { role: value as AccessRole }
    this.dispatchEvent(new CustomEvent<RoleChangedDetail>(eventName, {
      detail,
      bubbles: true,
      composed: true
    }))
  }

  private async onCopyLinkClick (event: Event) {
    event.preventDefault()

    if (!this.subjectUri) {
      return
    }

    try {
      await navigator.clipboard.writeText(this.subjectUri)
    } catch (error) {
      debug.error('Failed to copy resource link', error)
    }
  }

  private renderAuthenticatedRoleOptions (authorizations: GeneralAccessEntry['authorizations'] = []) {
    const originalElevatedRoles = new Set(
      authorizations
        .map(authorization => getAuthorizationRole(authorization))
        .filter(role => role === 'Owner' || role === 'Admin')
    )
    return ACCESS_ROLES
      .filter(role => (role !== 'Owner' && role !== 'Admin') || originalElevatedRoles.has(role))
      .map(role => html`
      <solid-ui-combobox-option value=${role}>${role}</solid-ui-combobox-option>
    `)
  }

  private renderPublicRoleOptions () {
    return PUBLIC_ACCESS_ROLES.map(role => html`
      <solid-ui-combobox-option value=${role}>${role}</solid-ui-combobox-option>
    `)
  }

  private renderAuthenticatedModeSelector (index: number, role: AccessDisplayRole, scope: ContainerAccessScope, authorizations: GeneralAccessEntry['authorizations'] = []) {
    if (role === 'Mixed permissions') {
      const message = getMixedPermissionsMessage(authorizations)
      return html`
        <span
          class="access-role-readonly"
          role="status"
          title=${message}
        >
          Mixed permissions
          <span class="sr-only">${message}</span>
        </span>
      `
    }
    return html`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--authenticated"
        label=${`Access role for logged-in users (${getAccessScopeLabel(scope)})`}
        .srOnlyLabel=${true}
        .disabled=${this.disabled}
        .value=${role}
        @change=${(event: ComboboxChangeEvent) => this.onAuthenticatedRoleChange(index, event)}
      >
        ${this.renderAuthenticatedRoleOptions(authorizations)}
      </solid-ui-combobox>
    `
  }

  private renderPublicModeSelector (index: number, role: AccessDisplayRole, scope: ContainerAccessScope, authorizations: GeneralAccessEntry['authorizations'] = []) {
    if (role === 'Mixed permissions') {
      const message = getMixedPermissionsMessage(authorizations)
      return html`
        <span
          class="access-role-readonly"
          role="status"
          title=${message}
        >
          Mixed permissions
          <span class="sr-only">${message}</span>
        </span>
      `
    }
    return html`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--public"
        label=${`Access role for anyone with the link (${getAccessScopeLabel(scope)})`}
        .srOnlyLabel=${true}
        .disabled=${this.disabled}
        .value=${role}
        @change=${(event: ComboboxChangeEvent) => this.onPublicRoleChange(index, event)}
      >
        ${this.renderPublicRoleOptions()}
      </solid-ui-combobox>
    `
  }

  private renderGeneralAccessIcon (variant: GeneralAccessVariant) {
    return html`
      <div class="access-grants-general-share-icon">
        <div class="access-grants-general-share-icon-inner">
          ${variant === 'authenticated'
            ? html`<icon-lucide-globe-lock class="access-grants-general-share-icon-image"></icon-lucide-globe-lock>`
            : html`<icon-lucide-globe class="access-grants-general-share-icon-image"></icon-lucide-globe>`}
        </div>
      </div>
    `
  }

  private onScopeChange (variant: GeneralAccessVariant, index: number, event: ComboboxChangeEvent) {
    const value = event.detail.option.value
    if (value !== 'folder+contents' && value !== 'folder' && value !== 'contents') {
      return
    }

    const detail: GeneralAccessScopeChangedDetail = {
      variant,
      index,
      scope: value
    }
    this.dispatchEvent(new CustomEvent<GeneralAccessScopeChangedDetail>('general-access-scope-changed', {
      detail,
      bubbles: true,
      composed: true
    }))
  }

  private renderScopeSelector (variant: GeneralAccessVariant, index: number, value: ContainerAccessScope) {
    return this.showContainerScope
      ? html`
        <solid-ui-combobox
          class="access-scope-select access-scope-select--compact"
          label=${`Access scope for ${variant === 'authenticated' ? 'logged-in users' : 'anyone with the link'} (${getAccessScopeLabel(value)})`}
          .srOnlyLabel=${true}
          .disabled=${this.disabled || (variant === 'authenticated' ? this.authenticatedAccessEntries : this.publicAccessEntries).some(entry => entry.role === 'Mixed permissions')}
          .value=${value}
          @change=${(event: ComboboxChangeEvent) => this.onScopeChange(variant, index, event)}
        >
          <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
          <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
          <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
        </solid-ui-combobox>
      `
      : nothing
  }

  private showInformation (message: string, event: Event) {
    this.informationMessage = message
    this.informationAnchor = event.currentTarget instanceof HTMLElement
      ? event.currentTarget
      : undefined
    this.informationTriggerId = this.informationAnchor?.id ?? this.informationTriggerId
    this.updateComplete.then(() => {
      if (!this.informationDialog || !this.informationAnchor) return
      const anchor = this.informationAnchor.getBoundingClientRect()
      if (this.informationDialog.open) this.informationDialog.close()
      this.informationDialog.showModal()
      const horizontalMargin = 12
      const verticalMargin = 12
      const parentDialog = this.closest('solid-ui-dialog')?.shadowRoot?.querySelector('dialog')
      const parentBounds = parentDialog?.getBoundingClientRect()
      const leftEdge = Math.max(0, parentBounds?.left ?? 0)
      const rightEdge = Math.min(window.innerWidth, parentBounds?.right ?? window.innerWidth)
      const availableWidth = rightEdge - leftEdge - 2 * horizontalMargin
      this.informationDialog.style.maxWidth = availableWidth > 0 ? `${availableWidth}px` : ''
      const dialog = this.informationDialog.getBoundingClientRect()
      const left = Math.min(
        Math.max(leftEdge + horizontalMargin, anchor.left),
        Math.max(leftEdge + horizontalMargin, rightEdge - dialog.width - horizontalMargin)
      )
      const belowTop = anchor.bottom + 8
      const top = belowTop + dialog.height <= window.innerHeight - verticalMargin
        ? belowTop
        : Math.max(verticalMargin, anchor.top - dialog.height - 8)
      this.informationDialog.style.left = `${left}px`
      this.informationDialog.style.top = `${top}px`
    })
  }

  private closeInformation (event: Event) {
    event.stopPropagation()
    this.informationDialog?.close()
  }

  private renderGeneralShareRow (options: {
    title: string
    description: string
    variant: GeneralAccessVariant
    entries: GeneralAccessEntry[]
  }) {
    return html`
      <div class="access-grants-general-share">
        <div class="access-grants-general-share-content">
          ${this.renderGeneralAccessIcon(options.variant)}
          <div class="access-grants-general-share-text">
            <div class="access-grants-general-share-text-title">
              <span>${options.title}</span>
              <button
                class="access-grants-general-info-button"
                id="general-access-info-${options.variant}"
                type="button"
                aria-label="More information about ${options.title}"
                aria-controls="general-access-info-dialog"
                aria-haspopup="dialog"
                @click=${(event: Event) => this.showInformation(options.description, event)}
              >
                <icon-lucide-info aria-hidden="true"></icon-lucide-info>
              </button>
            </div>
          </div>
        </div>
        <div class="access-grants-general-share-entries">
          ${options.entries.map((entry, index) => html`
            <div class="access-grants-general-share-entry">
              ${this.renderScopeSelector(options.variant, index, entry.scope)}
              ${options.variant === 'authenticated'
                ? this.renderAuthenticatedModeSelector(index, entry.role, entry.scope, entry.authorizations)
                : this.renderPublicModeSelector(index, entry.role, entry.scope, entry.authorizations)}
            </div>
          `)}
        </div>
      </div>
    `
  }

  protected render () {
    return html`
      <section class="access-grants-general" aria-labelledby="general-access-heading">
        <div class="access-grants-general-header">
          <h2 id="general-access-heading">General Access</h2>
          <solid-ui-button
            class="access-grants-copy-link-button"
            variant="tertiary"
            @click=${this.onCopyLinkClick}
          >
            <icon-lucide-link slot="left-icon"></icon-lucide-link>
            <span class="access-grants-copy-link-button-label">Copy Link</span>
          </solid-ui-button>
        </div>
        ${this.renderGeneralShareRow({
          title: 'Anyone logged in',
          description: 'Users must sign in to SolidOS to access this shared item using the link.',
          variant: 'authenticated',
          entries: this.authenticatedAccessEntries.length
            ? this.authenticatedAccessEntries
            : [{ scope: this.authenticatedAccessScope, role: this.authenticatedAccessRoleValue }]
        })}
        ${this.renderGeneralShareRow({
          title: 'Anyone with the Link',
          description: 'The selected role applies to anyone on the internet with the link.',
          variant: 'public',
          entries: this.publicAccessEntries.length
            ? this.publicAccessEntries
            : [{ scope: this.publicAccessScope, role: this.publicAccessRoleValue }]
        })}
        <dialog
          class="access-grants-general-info-dialog"
          id="general-access-info-dialog"
          aria-labelledby=${this.informationTriggerId}
          aria-describedby="general-access-info-message"
          @click=${(event: MouseEvent) => {
          if (event.target === event.currentTarget) this.informationDialog?.close()
          }}
        >
          <p id="general-access-info-message">${this.informationMessage}</p>
          <button
            class="access-grants-general-info-dialog-close"
            type="button"
            aria-label="Close information"
            @click=${this.closeInformation}
          >
            <icon-lucide-x aria-hidden="true"></icon-lucide-x>
          </button>
        </dialog>
      </section>
    `
  }
}
