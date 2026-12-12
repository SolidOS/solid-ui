import { html } from 'lit'
import { property } from 'lit/decorators.js'
import { customElement, DialogComponent, WebComponent } from '@/lib/components'
import '@/components/button'
import '@/components/dialog'
import '@/components/dialog-content'
import '@/components/dialog-footer'
import '@/components/dialog-header'
import '~icons/lucide/x'
import styles from './MessageDialog.styles.css'

@customElement('solid-ui-message-dialog')
export default class MessageDialog extends DialogComponent<boolean> {
  static styles = styles

  @property({ type: String })
  accessor title = ''

  @property({ type: String })
  accessor message = ''

  private closing = false
  private restoreFocus = false
  private readonly opener: HTMLElement | null

  constructor () {
    super()
    this.addEventListener('focusin', this.handleFocusIn)
    let activeElement = this.ownerDocument.activeElement
    while (activeElement?.shadowRoot?.activeElement) activeElement = activeElement.shadowRoot.activeElement
    this.opener = activeElement instanceof HTMLElement && activeElement !== this.ownerDocument.body ? activeElement : null
  }

  private handleFocusIn = (event: FocusEvent) => {
    if (event.composedPath().includes(this)) this.restoreFocus = true
  }

  private closeDialog () {
    if (this.closing) return
    this.markFocusForRestoration()
    this.closing = true
    this.close(false)
    const nativeDialog = this.shadowRoot?.querySelector('solid-ui-dialog')?.shadowRoot?.querySelector('dialog')
    if (nativeDialog?.open && typeof nativeDialog.close === 'function') nativeDialog.close()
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

  disconnectedCallback () {
    if (!this.closing) {
      this.markFocusForRestoration()
      this.closeDialog()
    }
    super.disconnectedCallback()
    queueMicrotask(() => {
      const doc = this.ownerDocument
      if (this.isConnected || !this.restoreFocus || (doc.activeElement && doc.activeElement !== doc.body)) return
      if (this.opener?.isConnected) this.opener.focus()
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

  protected async firstUpdated () {
    super.firstUpdated()
    const dialog = this.shadowRoot?.querySelector<WebComponent>('solid-ui-dialog')
    await dialog?.updateComplete
    const nativeDialog = dialog?.shadowRoot?.querySelector('dialog')
    if (!nativeDialog) throw new Error('Message dialog did not render a native dialog')
    nativeDialog.setAttribute('aria-label', this.title)
    nativeDialog.setAttribute('aria-description', this.message)
    nativeDialog.addEventListener('cancel', event => {
      event.preventDefault()
      this.closeDialog()
    })
    nativeDialog.addEventListener('close', event => {
      event.stopImmediatePropagation()
      if (this.isConnected) this.closeDialog()
    }, { capture: true })
    const initialAction = this.shadowRoot?.querySelector<WebComponent>('[data-initial-action]')
    await initialAction?.updateComplete
    this.restoreFocus = true
    initialAction?.shadowRoot?.querySelector('button')?.focus()
  }

  private handleKeyDown (event: KeyboardEvent) {
    if (event.key !== 'Tab') return
    const buttons = Array.from(this.shadowRoot?.querySelectorAll('solid-ui-button') ?? [])
      .map(component => component.shadowRoot?.querySelector('button'))
      .filter((button): button is HTMLButtonElement => !!button && !button.disabled)
    if (buttons.length === 0) return
    const focusedIndex = buttons.findIndex(button => button.getRootNode() instanceof ShadowRoot &&
      (button.getRootNode() as ShadowRoot).activeElement === button)
    if (event.shiftKey && focusedIndex === 0) {
      event.preventDefault()
      buttons[buttons.length - 1]?.focus()
    } else if (!event.shiftKey && focusedIndex === buttons.length - 1) {
      event.preventDefault()
      buttons[0]?.focus()
    }
  }

  protected render () {
    const [mainMessage, ...additionalMessages] = this.message.split('\n')
    return html`
      <solid-ui-dialog @keydown=${this.handleKeyDown}>
        <solid-ui-dialog-header slot="header">
          <h2>${this.title}</h2>
          <solid-ui-button variant="ghost" @click=${this.closeDialog}>
            <span class="sr-only">Close dialog</span>
            <icon-lucide-x slot="icon" aria-hidden="true"></icon-lucide-x>
          </solid-ui-button>
        </solid-ui-dialog-header>
        <solid-ui-dialog-content>
          <p>
            ${mainMessage}
            ${additionalMessages.map(message => html`<span class="message-dialog-emphasis">${message}</span>`)}
          </p>
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer slot="footer">
          <solid-ui-button data-initial-action @click=${this.closeDialog}>
            OK
          </solid-ui-button>
        </solid-ui-dialog-footer>
      </solid-ui-dialog>
    `
  }
}
