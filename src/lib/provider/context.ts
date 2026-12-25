import { createContext } from '@lit/context'
import type { LiveStore } from 'rdflib'
import { DEFAULT_AUTH_CONTEXT, type AuthContext } from '@/lib/auth/context'
import NoopStore from './NoopStore'

export interface ProviderContext {
  auth: AuthContext
  store: LiveStore
}

// Used when there is no <solid-ui-provider>: auth is a no-op and reading the store throws.
class NoopProviderContext extends NoopStore implements ProviderContext {
  readonly auth = DEFAULT_AUTH_CONTEXT
}

export const DEFAULT_PROVIDER_CONTEXT: ProviderContext = new NoopProviderContext()

// The single context published by <solid-ui-provider>. The provider defaults to the
// solid-logic singleton and can be given another store by its owning host.
export const providerContext = createContext<ProviderContext>(Symbol('solid-ui-provider'))
