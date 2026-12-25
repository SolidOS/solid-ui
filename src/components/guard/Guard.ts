import { customElement, WebComponent } from '@/lib/components'
import { consume } from '@lit/context'
import { html } from 'lit'
import type { AuthContext } from '@/lib/auth'
import { DEFAULT_PROVIDER_CONTEXT, providerContext, type ProviderContext } from '@/lib/provider/context'

@customElement('solid-ui-guard')
export default class Guard extends WebComponent {
  static states = {
    initializing: (component: Guard) => !component.auth.initialized,
    loggedIn: (component: Guard) => !!component.auth.account,
  }

  @consume({ context: providerContext, subscribe: true })
  private accessor providerContext: ProviderContext = DEFAULT_PROVIDER_CONTEXT

  private get auth (): AuthContext {
    return this.providerContext.auth
  }

  private unsubscribeSessionUpdated?: () => void

  connectedCallback () {
    super.connectedCallback()

    this.unsubscribeSessionUpdated = this.auth.onSessionUpdated(() => this.requestUpdate())
  }

  disconnectedCallback () {
    super.disconnectedCallback()

    this.unsubscribeSessionUpdated?.()
  }

  protected render () {
    if (!this.auth.initialized) {
      return html`
        <slot name="initializing"></slot>
      `
    }

    if (!this.auth.account) {
      return html`
        <slot name="guest"></slot>
      `
    }

    return html`
      <slot></slot>
    `
  }
}
