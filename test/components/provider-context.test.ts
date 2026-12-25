// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LitElement } from 'lit'
import { ContextConsumer, ContextProvider } from '@lit/context'
import { LiveStore } from 'rdflib'
import { authSession, solidLogicSingleton } from 'solid-logic'
import { DEFAULT_PROVIDER_CONTEXT, providerContext, type ProviderContext } from '../../src/lib/provider/context'
import { NoopAuth, SolidAuth } from '../../src/lib/auth'

const { fetchData } = vi.hoisted(() => ({
  fetchData: vi.fn(async (store: LiveStore, url: string) => {
    store.add(store.sym(`${url}#form`), store.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), store.sym('http://www.w3.org/ns/ui#Form'), store.sym(url))
  })
}))
vi.mock('../../src/lib/forms/rdfFormsHelper', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../src/lib/forms/rdfFormsHelper')>()),
  fetchData
}))

import '../../src/components/provider'
import '../../src/components/file-explorer-provider'
import '../../src/components/rdf-form'
import type Provider from '../../src/components/provider/Provider'
import type RDFForm from '../../src/components/rdf-form/RDFForm'

class ProviderProbe extends LitElement {
  consumer = new ContextConsumer(this, { context: providerContext, subscribe: true })
}
customElements.define('test-provider-probe', ProviderProbe)

const settle = async () => {
  for (let i = 0; i < 5; i++) await new Promise(resolve => setTimeout(resolve, 0))
}

beforeEach(() => {
  vi.spyOn(SolidAuth.prototype, 'initialize').mockResolvedValue()
})

afterEach(() => {
  document.body.replaceChildren()
  vi.restoreAllMocks()
  fetchData.mockClear()
})

describe('solid-ui-provider context', () => {
  it('provides auth and the solid-logic store by default, and the assigned store after the host sets it', async () => {
    const provider = document.createElement('solid-ui-provider') as Provider
    const probe = document.createElement('test-provider-probe') as ProviderProbe
    provider.append(probe)
    document.body.append(provider)
    await provider.updateComplete

    const initial = probe.consumer.value
    expect(initial?.store).toBe(solidLogicSingleton.store)
    expect(initial?.auth).toBeInstanceOf(SolidAuth)

    const hostStore = new LiveStore([])
    provider.store = hostStore
    await provider.updateComplete

    expect(probe.consumer.value?.store).toBe(hostStore)
    expect(probe.consumer.value?.auth).toBe(initial?.auth)
  })

  it('invalidates authorization metadata on the provider store after store replacement', async () => {
    vi.spyOn(authSession, 'login').mockImplementation(async () => undefined as never)
    const firstFlag = vi.fn()
    const secondFlag = vi.fn()
    const firstStore = { updater: { flagAuthorizationMetadata: firstFlag } } as unknown as LiveStore
    const secondStore = { updater: { flagAuthorizationMetadata: secondFlag } } as unknown as LiveStore
    const provider = document.createElement('solid-ui-provider') as Provider
    provider.store = firstStore
    document.body.append(provider)
    await provider.updateComplete

    await (provider.value.auth as SolidAuth).login('https://issuer.example')
    provider.store = secondStore
    await provider.updateComplete
    await (provider.value.auth as SolidAuth).login('https://issuer.example')

    expect(firstFlag).toHaveBeenCalledOnce()
    expect(secondFlag).toHaveBeenCalledOnce()
  })

  it('loads profiles into the provider store and reloads them after store replacement', async () => {
    vi.spyOn(authSession, 'webId', 'get').mockReturnValue('https://alice.example/profile/card#me')
    vi.spyOn(authSession, 'isActive', 'get').mockReturnValue(true)
    const firstLoad = vi.fn(async () => undefined)
    const secondLoad = vi.fn(async () => undefined)
    const createStore = (load: typeof firstLoad) => ({
      any: vi.fn(),
      fetcher: { load },
      sym: vi.fn(() => ({ doc: () => ({ uri: 'https://alice.example/profile/card' }) }))
    }) as unknown as LiveStore
    const firstStore = createStore(firstLoad)
    const secondStore = createStore(secondLoad)
    const auth = new SolidAuth('https://solidproject.org/get_a_pod', firstStore)

    await auth.loadProfile()
    auth.setStore(secondStore)
    await auth.loadProfile()

    expect(firstLoad).toHaveBeenCalledOnce()
    expect(secondLoad).toHaveBeenCalledOnce()
  })

  it('lets file-explorer descendants share the provider store instead of the pane context store', async () => {
    const hostStore = new LiveStore([])
    const provider = document.createElement('solid-ui-provider') as Provider
    provider.store = hostStore
    const explorer = document.createElement('solid-ui-file-explorer-provider')
    explorer.context = { session: { store: new LiveStore([]) } } as any
    const probe = document.createElement('test-provider-probe') as ProviderProbe
    explorer.append(probe)
    provider.append(explorer)
    document.body.append(provider)
    await provider.updateComplete
    await explorer.updateComplete

    expect(probe.consumer.value?.store).toBe(hostStore)
  })
})

describe('provider context consumers', () => {
  it('fails loudly when an RDF form is used without a solid-ui-provider', async () => {
    const form = document.createElement('solid-ui-rdf-form') as RDFForm
    form.formUrl = new URL('https://example.test/form.ttl')
    form.subjectUrl = new URL('https://example.test/data.ttl')
    document.body.append(form)
    await settle()

    expect(form.providerContext).toBe(DEFAULT_PROVIDER_CONTEXT)
    expect(() => form.providerContext.store).toThrow('missing solid-ui-provider')
    expect(fetchData).not.toHaveBeenCalled()
  })

  const mountWithContext = (child: HTMLElement, value: ProviderContext) => {
    const host = document.createElement('div')
    const contextProvider = new ContextProvider(host, { context: providerContext, initialValue: value })
    host.append(child)
    document.body.append(host)
    return contextProvider
  }

  it('reloads an RDF form when the provider store changes', async () => {
    const form = document.createElement('solid-ui-rdf-form') as RDFForm
    form.formUrl = new URL('https://example.test/form.ttl')
    form.subjectUrl = new URL('https://example.test/data.ttl')
    const firstStore = new LiveStore([])
    const contextProvider = mountWithContext(form, { auth: new NoopAuth(), store: firstStore })
    await settle()

    expect(fetchData).toHaveBeenCalledWith(firstStore, 'https://example.test/form.ttl')

    const secondStore = new LiveStore([])
    contextProvider.setValue({ auth: new NoopAuth(), store: secondStore })
    await settle()

    expect(fetchData).toHaveBeenCalledWith(secondStore, 'https://example.test/form.ttl')
    expect(fetchData).toHaveBeenCalledWith(secondStore, 'https://example.test/data.ttl')
  })
})
