import { customElement, WebComponent } from '@/lib/components'
import { provide } from '@lit/context'
import { html, type PropertyValues } from 'lit'
import { property } from 'lit/decorators.js'
import StorybookAuth from '../auth/StorybookAuth'
import { Account } from '@/lib/auth'
import type { LiveStore } from 'rdflib'

import '@/components/dialogs-root'
import { providerContext, type ProviderContext } from '@/lib/provider/context'
import StorybookStore from '../store/StorybookStore'

@customElement('storybook-provider')
export class StorybookProvider extends WebComponent {
  @property({ type: String, reflect: true })
  accessor webId: string | undefined

  @property({ type: String, reflect: true })
  accessor avatarUrl: string | undefined

  @property({ type: Boolean, reflect: true })
  accessor initialized = true

  // Stories can supply their own mock store through the `createStore` parameter
  @property({ attribute: false })
  accessor store: LiveStore | undefined

  private readonly auth = new StorybookAuth()
  private readonly defaultStore = new StorybookStore().store

  @provide({ context: providerContext })
  accessor provider: ProviderContext = {
    auth: this.auth,
    store: this.defaultStore
  }

  willUpdate (changedProperties: PropertyValues<this>) {
    super.willUpdate(changedProperties)

    if (changedProperties.has('store')) {
      this.provider = { auth: this.auth, store: this.store ?? this.defaultStore }
    }

    this.auth.initialized = this.initialized

    if (!this.webId) {
      this.auth.account = null

      return
    }

    this.auth.account = new Account(this.webId, this.avatarUrl)
  }

  protected render () {
    return html`
      <slot></slot>
      <solid-ui-dialogs-root></solid-ui-dialogs-root>
    `
  }
}
