import { customElement, WebComponent } from '@/lib/components'
import { consume } from '@lit/context'
import { html } from 'lit'
import type { AuthContext } from '@/lib/auth'
import { DEFAULT_PROVIDER_CONTEXT, providerContext, type ProviderContext } from '@/lib/provider/context'

import '@/components/button'

@customElement('solid-ui-signup-button')
export default class SignupButton extends WebComponent {
  @consume({ context: providerContext, subscribe: true })
  private accessor providerContext: ProviderContext = DEFAULT_PROVIDER_CONTEXT

  private get auth (): AuthContext {
    return this.providerContext.auth
  }

  protected render () {
    return html`
      <slot name="trigger" @click=${this.onClick}>
        <solid-ui-button>
            <slot>
                Sign Up
            </slot>
        </solid-ui-button>
      </slot>
    `
  }

  click () {
    this.auth.signup()
  }

  private onClick (e: MouseEvent) {
    e.preventDefault()

    this.click()
  }
}
