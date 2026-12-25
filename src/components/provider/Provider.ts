import { customElement, WebComponent } from '@/lib/components'
import { provide } from '@lit/context'
import { html, type PropertyValues } from 'lit'
import { property } from 'lit/decorators.js'
import { SolidAuth, DEFAULT_SIGNUP_URL } from '@/lib/auth'
import type { LiveStore } from 'rdflib'
import { solidLogicSingleton } from 'solid-logic'
import { providerContext, type ProviderContext } from '@/lib/provider/context'

import '@/components/dialogs-root'

@customElement('solid-ui-provider')
export default class Provider extends WebComponent {
  @property({ type: String, reflect: true })
  accessor signupUrl: string | undefined

  @property({ attribute: false })
  accessor store: LiveStore = solidLogicSingleton.store

  private readonly auth = new SolidAuth(DEFAULT_SIGNUP_URL, this.store)

  @provide({ context: providerContext })
  accessor value: ProviderContext = {
    auth: this.auth,
    store: this.store
  }

  async connectedCallback () {
    super.connectedCallback()

    await this.auth.initialize()
  }

  protected willUpdate (changedProperties: PropertyValues<this>) {
    super.willUpdate(changedProperties)

    if (changedProperties.has('store')) {
      this.auth.setStore(this.store)
      this.value = { auth: this.auth, store: this.store }
    }

    if (changedProperties.has('signupUrl')) {
      this.auth.signupUrl = this.signupUrl ?? DEFAULT_SIGNUP_URL
    }
  }

  protected render () {
    return html`
        <slot></slot>
        <solid-ui-dialogs-root></solid-ui-dialogs-root>
    `
  }
}
