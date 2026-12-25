import type { LiveStore } from 'rdflib'

export default class NoopStore {
  get store (): LiveStore {
    throw new Error('Can\'t use the store, missing solid-ui-provider')
  }
}
