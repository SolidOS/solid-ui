import { customElement, WebComponent } from '@/lib/components'
import { consume } from '@lit/context'
import { html } from 'lit'
import type { AuthContext } from '@/lib/auth'
import { DEFAULT_PROVIDER_CONTEXT, providerContext, type ProviderContext } from '@/lib/provider/context'

import '~icons/lucide/circle-user'

import styles from './Avatar.styles.css'

@customElement('solid-ui-avatar')
export default class Avatar extends WebComponent {
  static styles = styles
  static states = {
    fallback: (component: Avatar) => !component.auth.account?.avatarUrl,
  }

  @consume({ context: providerContext, subscribe: true })
  private accessor providerContext: ProviderContext = DEFAULT_PROVIDER_CONTEXT

  private get auth (): AuthContext {
    return this.providerContext.auth
  }

  private unsubscribeSessionUpdated?: () => void

  connectedCallback () {
    super.connectedCallback()

    this.auth.loadProfile?.()

    this.unsubscribeSessionUpdated = this.auth.onSessionUpdated(() => {
      this.auth.loadProfile?.()
      this.requestUpdate()
    })
  }

  disconnectedCallback () {
    super.disconnectedCallback()

    this.unsubscribeSessionUpdated?.()
  }

  protected render () {
    if (!this.auth.account?.avatarUrl) {
      return html`
          <icon-lucide-circle-user></icon-lucide-circle-user>
      `
    }

    return html`
        <img src="${this.auth.account?.avatarUrl}" alt="" />
    `
  }
}
