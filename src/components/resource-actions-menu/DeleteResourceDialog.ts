import { customElement, DialogComponent } from '@/lib/components'
import { html } from 'lit'
import { property, state } from 'lit/decorators.js'

import '@/components/button'
import '@/components/dialog'
import '@/components/dialog-content'
import '@/components/dialog-footer'
import '@/components/dialog-header'
import '@/components/error-state'
import '@/components/spinner'
import '~icons/lucide/x'
import styles from './DeleteResourceDialog.styles.css'

@customElement('solid-ui-resource-delete-dialog')
export default class DeleteResourceDialog extends DialogComponent<boolean> {
  static styles = styles

  @property({ type: String })
  accessor resourceName = 'this resource'

  @property({ type: Boolean })
  accessor isContainer = false

  @property({ attribute: false })
  accessor onConfirm: (() => Promise<void>) | undefined

  @state()
  accessor isPending = false

  @state()
  accessor errorMessage = ''

  private closing = false
  private restoreFocus = false
  private readonly opener: HTMLElement | null

  constructor () {
    super()
    this.addEventListener('focusin', this.handleFocusIn)
    let activeElement = this.ownerDocument.activeElement
    while (activeElement?.shadowRoot?.activeElement) {
      activeElement = activeElement.shadowRoot.activeElement
    }
    this.opener = activeElement instanceof HTMLElement && activeElement !== this.ownerDocument.body ? activeElement : null
  }

  private handleFocusIn = (event: FocusEvent) => {
    if (event.composedPath().includes(this)) this.restoreFocus = true
  }

  private closeDialog (result: boolean) {
    if (this.closing || this.isPending) return
    this.markFocusForRestoration()
    this.closing = true
    this.close(result)
    const dialog = this.shadowRoot?.querySelector('solid-ui-dialog')?.shadowRoot?.querySelector('dialog')
    if (dialog?.open && typeof dialog.close === 'function') dialog.close()
  }

  private markFocusForRestoration () {
    let activeElement = this.ownerDocument.activeElement
    let focusInsideDialog = this.shadowRoot?.contains(activeElement) === true
    while (activeElement?.shadowRoot?.activeElement) {
      activeElement = activeElement.shadowRoot.activeElement
      focusInsideDialog ||= this.shadowRoot?.contains(activeElement) === true
    }
    this.restoreFocus ||= focusInsideDialog
  }

  private cancel = () => this.closeDialog(false)

  private confirm = async () => {
    if (this.isPending) return
    if (!this.onConfirm) {
      this.closeDialog(true)
      return
    }

    this.isPending = true
    this.errorMessage = ''
    try {
      await this.onConfirm()
      this.isPending = false
      this.closeDialog(true)
    } catch (error) {
      this.errorMessage = error instanceof Error && error.message.trim()
        ? error.message
        : 'The resource could not be deleted.'
    } finally {
      this.isPending = false
    }
  }

  private clearError = () => {
    this.errorMessage = ''
  }

  private get message () {
    const contents = this.isContainer ? ' and all its contents' : ''
    return `Are you sure you want to delete "${this.resourceName}"${contents}?\nThis can't be undone.`
  }

  protected async firstUpdated () {
    super.firstUpdated()
    const dialog = this.shadowRoot?.querySelector<HTMLElement & { updateComplete: Promise<boolean> }>('solid-ui-dialog')
    await dialog?.updateComplete
    const nativeDialog = dialog?.shadowRoot?.querySelector('dialog')
    if (!nativeDialog) throw new Error('Delete resource dialog did not render a native dialog')
    nativeDialog.setAttribute('aria-label', 'Delete resource')
    nativeDialog.setAttribute('aria-description', this.message)
    nativeDialog.addEventListener('cancel', event => {
      event.preventDefault()
      this.closeDialog(false)
    })
    nativeDialog.addEventListener('close', event => {
      event.stopImmediatePropagation()
      if (this.isConnected) this.closeDialog(false)
    }, { capture: true })
    const initialAction = this.shadowRoot?.querySelector<HTMLElement & { updateComplete: Promise<boolean> }>('solid-ui-dialog-footer solid-ui-button')
    await initialAction?.updateComplete
    this.restoreFocus = true
    initialAction?.shadowRoot?.querySelector('button')?.focus()
  }

  disconnectedCallback () {
    if (!this.closing) {
      this.markFocusForRestoration()
      this.closeDialog(false)
    }
    super.disconnectedCallback()
    queueMicrotask(() => {
      const doc = this.ownerDocument
      if (this.isConnected || !this.restoreFocus || (doc.activeElement && doc.activeElement !== doc.body)) return
      if (this.opener?.isConnected) {
        this.opener.focus()
      }
      if (!doc.activeElement || doc.activeElement === doc.body) {
        const main = doc.querySelector('main')
        if (main) {
          const previousTabIndex = main.getAttribute('tabindex')
          main.tabIndex = -1
          main.focus()
          if (previousTabIndex === null) main.removeAttribute('tabindex')
          else main.setAttribute('tabindex', previousTabIndex)
        }
      }
    })
    this.removeEventListener('focusin', this.handleFocusIn)
  }

  private handleKeyDown (event: KeyboardEvent) {
    if (event.key !== 'Tab') return
    const buttons = Array.from(this.shadowRoot?.querySelectorAll('solid-ui-button') ?? [])
      .map(component => component.shadowRoot?.querySelector('button'))
      .filter((button): button is HTMLButtonElement => !!button && !button.disabled)
    if (buttons.length === 0) return
    const focusedIndex = buttons.findIndex(button => {
      const shadowRoot = button.getRootNode()
      return shadowRoot instanceof ShadowRoot && shadowRoot.activeElement === button
    })
    if (event.shiftKey && focusedIndex === 0) {
      event.preventDefault()
      buttons[buttons.length - 1]?.focus()
    } else if (!event.shiftKey && focusedIndex === buttons.length - 1) {
      event.preventDefault()
      buttons[0]?.focus()
    }
  }

  protected render () {
    const [mainMessage, warning] = this.message.split('\n')
    return html`
      <solid-ui-dialog @keydown=${this.handleKeyDown}>
        <solid-ui-dialog-header slot="header">
          <h2>Delete resource</h2>
          <solid-ui-button variant="ghost" @click=${this.cancel}>
            <span class="sr-only">Close dialog</span>
            <icon-lucide-x slot="icon" aria-hidden="true"></icon-lucide-x>
          </solid-ui-button>
        </solid-ui-dialog-header>
        <solid-ui-dialog-content>
          <p>
            ${mainMessage}
            <span class="resource-delete-dialog-warning">${warning}</span>
          </p>
          ${this.errorMessage
            ? html`
                <solid-ui-error-state
                  title="Unable to delete resource"
                  message=${this.errorMessage}
                  @close=${this.clearError}
                ></solid-ui-error-state>
              `
            : ''}
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer slot="footer">
          <solid-ui-button variant="secondary" ?disabled=${this.isPending} @click=${this.cancel}>
            Cancel
          </solid-ui-button>
          <solid-ui-button ?disabled=${this.isPending} @click=${this.confirm}>
            ${this.isPending ? 'Deleting...' : this.errorMessage ? 'Retry' : 'Delete'}
          </solid-ui-button>
        </solid-ui-dialog-footer>
        <div
          class="dialog-overlay"
          role="status"
          aria-label="Deleting resource"
          ?hidden=${!this.isPending}
        >
          <solid-ui-spinner label="Deleting..."></solid-ui-spinner>
        </div>
      </solid-ui-dialog>
    `
  }
}
