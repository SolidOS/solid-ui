import { sym } from 'rdflib'
import type { SolidLogic } from 'solid-logic'
import { customElement, WebComponent } from '@/lib/components'
import { DEFAULT_FILE_EXPLORER_CONTEXT, fileExplorerContext } from '@/lib/file-explorer/context'
import { DEFAULT_PROVIDER_CONTEXT, providerContext, type ProviderContext } from '@/lib/provider/context'
import { FILE_EXPLORER_BACK_EVENT } from '@/lib/file-explorer/events'
import { property, state } from 'lit/decorators.js'
import { consume } from '@lit/context'
import { html } from 'lit'
import '~icons/lucide/share-2'
import '~icons/lucide/pencil'
import '~icons/lucide/ellipsis-vertical'
import styles from './FileExplorerHeader.styles.css'
import './FileExplorerHeaderSummary'
import './FileExplorerHeaderControls'
import { PaneIcon } from './types'
import { type FileExplorerResourceMetadata } from './types'
import { warn } from '@/lib/debug'

@customElement('solid-ui-file-explorer-header')
export default class FileExplorerHeader extends WebComponent {
  static styles = styles

  private _loadedMetadataForUri: string | undefined
  private _loadedMetadataLogic: SolidLogic | undefined
  private _loadedMetadataStore: SolidLogic['store'] | undefined
  private _metadataGeneration = 0
  private _authSession: SolidLogic['authn']['authSession'] | undefined

  @consume({ context: fileExplorerContext, subscribe: true })
  accessor fileExplorerContext = DEFAULT_FILE_EXPLORER_CONTEXT

  @consume({ context: providerContext, subscribe: true })
  accessor providerContext: ProviderContext = DEFAULT_PROVIDER_CONTEXT

  @property({ attribute: false })
  accessor menuItems: Array<{ label: string, action: (event: Event) => void }> = []

  @property({ attribute: false })
  accessor paneIcon: PaneIcon = undefined as unknown as PaneIcon

  @property({ attribute: false })
  accessor logic: SolidLogic | undefined

  @property({ type: Boolean })
  accessor showBack = true

  @state()
  accessor responseMetadata: Pick<FileExplorerResourceMetadata, 'modified' | 'isPublic' | 'canEdit' | 'canManageAccess' | 'aclUri'> & { canDelete: boolean } = {
    modified: undefined,
    isPublic: false,
    canEdit: false,
    canManageAccess: false,
    aclUri: undefined,
    canDelete: false
  }

  private handleBack = () => {
    this.dispatchEvent(new CustomEvent(FILE_EXPLORER_BACK_EVENT, {
      bubbles: true,
      composed: true,
      detail: {
        subjectUri: this.fileExplorerContext.subjectUri
      }
    }))
  }

  private getDefaultResponseMetadata (): Pick<FileExplorerResourceMetadata, 'modified' | 'isPublic' | 'canEdit' | 'canManageAccess' | 'aclUri'> & { canDelete: boolean } {
    return {
      modified: undefined,
      isPublic: false,
      canEdit: false,
      canManageAccess: false,
      aclUri: undefined,
      canDelete: false
    }
  }

  private handleAuthChange = () => {
    this._metadataGeneration++
    this._loadedMetadataForUri = undefined
    this.responseMetadata = this.getDefaultResponseMetadata()
    this.requestUpdate()
  }

  private setAuthSession (session: SolidLogic['authn']['authSession'] | undefined) {
    if (this._authSession === session) return
    const events = ['login', 'logout', 'sessionChange', 'sessionRestore'] as const
    for (const event of events) {
      this._authSession?.events.off(event, this.handleAuthChange)
      session?.events.on(event, this.handleAuthChange)
    }
    this._authSession = session
  }

  connectedCallback () {
    super.connectedCallback()
    this.requestUpdate()
  }

  disconnectedCallback () {
    this.setAuthSession(undefined)
    this._metadataGeneration++
    this._loadedMetadataForUri = undefined
    super.disconnectedCallback()
  }

  protected willUpdate () {
    const subjectUri = this.fileExplorerContext?.subjectUri
    const logic = this.logic
    const store = this.providerContext.store
    this.setAuthSession(this.isConnected ? logic?.authn.authSession : undefined)
    if (!this.isConnected) return
    if (subjectUri !== this._loadedMetadataForUri || logic !== this._loadedMetadataLogic || store !== this._loadedMetadataStore) {
      this._loadedMetadataForUri = subjectUri
      this._loadedMetadataLogic = logic
      this._loadedMetadataStore = store
      const generation = ++this._metadataGeneration
      this.responseMetadata = this.getDefaultResponseMetadata()
      if (store && subjectUri && logic) {
        this.loadResponseMetadata(subjectUri, logic, store, generation)
      }
    }
  }

  private async loadResponseMetadata (subjectUri: string, logic: SolidLogic, store: SolidLogic['store'], generation: number) {
    try {
      const metadata = await logic.resource.fetchMetadataWithDelete(sym(subjectUri))
      if (generation === this._metadataGeneration && this.fileExplorerContext.subjectUri === subjectUri &&
        this.logic === logic && this.providerContext.store === store) {
        this.responseMetadata = {
          modified: metadata.modified,
          isPublic: metadata.access.isPublic,
          canEdit: metadata.access.canEdit,
          canManageAccess: metadata.access.canManageAccess,
          canDelete: metadata.access.canDelete,
          aclUri: metadata.aclUri
        }
      }
    } catch (err) {
      if (generation === this._metadataGeneration && this.fileExplorerContext.subjectUri === subjectUri &&
        this.logic === logic && this.providerContext.store === store) {
        this.responseMetadata = this.getDefaultResponseMetadata()
        warn('Failed to load response metadata', err)
      }
    }
  }

  render () {
    return html`
      <header>
        <solid-ui-file-explorer-header-summary
          .paneIcon=${this.paneIcon}
          .showBack=${this.showBack}
          .onBackClick=${this.handleBack}
          .responseMetadata=${this.responseMetadata}
        ></solid-ui-file-explorer-header-summary>
        <solid-ui-file-explorer-header-controls
          .menuItems=${this.menuItems}
          .canEdit=${this.responseMetadata.canEdit}
          .canManageAccess=${this.responseMetadata.canManageAccess}
          .canDelete=${this.responseMetadata.canDelete}
          .logic=${this.logic}
        ></solid-ui-file-explorer-header-controls>
      </header>
    `
  }
}
