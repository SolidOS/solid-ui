import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { store } from 'solid-logic'
import { silenceDebugMessages } from './helpers/debugger'
import { JSDOM } from 'jsdom'
import * as RdfLib from 'rdflib'
import { lightColorHash, notepad } from '../../src/lib/pad'
import { log } from '../../src/lib/debug'
import ns from '../../src/lib/ns'
import { restoreUpdater, stubUpdater } from '../stubs/updater'

silenceDebugMessages()
const window = new JSDOM('<!DOCTYPE html><p>Hello world</p>').window
const dom = window.document

describe('lightColorHash', () => {
  it('to be exposed by the Public API', () => {
    expect(lightColorHash).toBe(lightColorHash)
  })
  it('returns #ffffff when an author is not provided', () => {
    // #ffffff is specifically stated in the code to be returned
    // when there is no author
    expect(lightColorHash()).toBe('#ffffff')
  })
  it('returns a value when given an author', () => {
    // #dac2dc is the hash of 'https://sharonstrats.inrupt.net/profile/card#me'
    const author = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')
    expect(lightColorHash(author)).toBe('#dac2dc')
  })
})

describe('notepad', () => {
  const PAD = RdfLib.Namespace('http://www.w3.org/ns/pim/pad#')

  function setupExistingPadFixture (includeSecondLine = false) {
    const id = Date.now().toString() + Math.random().toString().slice(2)
    const padDoc = new RdfLib.NamedNode(`https://pad.example/${id}.ttl`)
    const subject = new RdfLib.NamedNode(`https://pad.example/${id}.ttl#pad`)
    const chunk = new RdfLib.NamedNode(`https://pad.example/${id}.ttl#line1`)
    const me = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')

    store.add(subject, PAD('next'), chunk, padDoc)
    store.add(chunk, PAD('next'), subject, padDoc)
    store.add(chunk, ns.sioc('content'), 'initial', padDoc)
    store.add(chunk, ns.dc('author'), me, padDoc)
    const secondChunk = includeSecondLine
      ? new RdfLib.NamedNode(`${padDoc.uri}#line2`)
      : undefined
    if (secondChunk) {
      store.removeMatches(chunk, PAD('next'), null, padDoc)
      store.add(chunk, PAD('next'), secondChunk, padDoc)
      store.add(secondChunk, PAD('next'), subject, padDoc)
      store.add(secondChunk, ns.sioc('content'), '', padDoc)
      store.add(secondChunk, ns.dc('author'), me, padDoc)
    }

    const table = notepad(dom, padDoc, subject, me, { exists: true })
    const part = table.querySelector('input') as any
    if (!part) {
      throw new Error('Expected notepad to render an input part')
    }
    return { padDoc, subject, chunk, secondChunk, me, part, table }
  }

  function setRemoteContent (chunk: RdfLib.NamedNode, padDoc: RdfLib.NamedNode, text: string) {
    store.removeMatches(chunk, ns.sioc('content'), null, padDoc)
    store.add(chunk, ns.sioc('content'), text, padDoc)
  }

  function cleanupFixture ({ padDoc, subject, chunk, secondChunk }: { padDoc: RdfLib.NamedNode, subject: RdfLib.NamedNode, chunk: RdfLib.NamedNode, secondChunk?: RdfLib.NamedNode }) {
    store.removeMatches(subject, null, null, padDoc)
    store.removeMatches(chunk, null, null, padDoc)
    if (secondChunk) store.removeMatches(secondChunk, null, null, padDoc)
    store.removeMatches(null, null, chunk, padDoc)
    if (secondChunk) store.removeMatches(null, null, secondChunk, padDoc)
  }

  beforeEach(() => stubUpdater((_del, _ins, cb) => cb?.(null, true, '', { status: 200 } as Response)))
  afterEach(() => {
    restoreUpdater()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('to be exposed by the Public API', () => {
    expect(notepad).toBe(notepad)
  })

  it('runs', () => {
    const padDoc = new RdfLib.NamedNode('https://document#')
    const subject = new RdfLib.NamedNode('https://subject#')
    const me = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')
    const options = {}
    expect(notepad(dom, padDoc, subject, me, options))
      .toMatchSnapshot()
  })
  // Below isn't correct just getting rid of the error for a moment shouldn't provide a me...
  it.skip('should log error that you need to be logged in for pad to be edited', () => {
    const padDoc = new RdfLib.NamedNode('https://document#')
    const subject = new RdfLib.NamedNode('https://subject#')
    const me = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')
    const options = {}

      // use this instead vi.spyOn(window.console, 'log') Arne's PR Comments
      ; (window as any).console = { log: vi.fn() }
    expect(notepad(dom, padDoc, subject, me, options))
      .toMatchSnapshot()
    expect(log).toBeCalledWith(
      'Warning: must be logged in for pad to be edited'
    )
  })

  it('status area ...', () => {
    const padDoc = new RdfLib.NamedNode('https://document#')
    const subject = new RdfLib.NamedNode('https://subject#')
    const me = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')
    const options = { statusArea: dom.createElement('div') }

    expect(notepad(dom, padDoc, subject, me, options)
    ).toMatchSnapshot()
  })

  // @@ TODO the code itself seems to error where it says 'new'
  // need to research further

  it.skip('should throw an error when me is provided but no uri', () => {
    const padDoc = new RdfLib.NamedNode('https://document#')
    const subject = new RdfLib.NamedNode('https://subject#')
    const me = new RdfLib.NamedNode('https://sharonstrats.inrupt.net/profile/card#me')
    const options = {}

    expect(notepad(dom, padDoc, subject, me, options)
    ).resolves.toBe({})
  })

  it('debounces rapid input and sends one update after pause', () => {
    vi.useFakeTimers()

    const update = stubUpdater((_del, _ins, cb) => cb?.(null, true, '', { status: 200 } as Response))

    const { padDoc, subject, chunk, part } = setupExistingPadFixture()

    expect(() => {
      part.value = 'a'
      part.dispatchEvent(new window.Event('input', { bubbles: true }))
      part.value = 'ab'
      part.dispatchEvent(new window.Event('input', { bubbles: true }))
      part.value = 'abc'
      part.dispatchEvent(new window.Event('input', { bubbles: true }))
    }).not.toThrow()

    expect(update).toHaveBeenCalledTimes(0)
    vi.advanceTimersByTime(399)
    expect(update).toHaveBeenCalledTimes(0)
    vi.advanceTimersByTime(1)
    expect(update).toHaveBeenCalledTimes(1)

    // Cleanup this test fixture's statements.
    store.removeMatches(subject, null, null, padDoc)
    store.removeMatches(chunk, null, null, padDoc)
    store.removeMatches(null, null, chunk, padDoc)
  })

  it('retries on transient 503 and keeps state/lastSent coherent', () => {
    vi.useFakeTimers()

    let callCount = 0
    const update = stubUpdater((_del, _ins, cb) => {
      callCount += 1
      if (callCount === 1) {
        cb?.(null, false, 'transient', { status: 503 } as Response)
      } else {
        cb?.(null, true, '', { status: 200 } as Response)
      }
    })

    const { padDoc, subject, chunk, part } = setupExistingPadFixture()
    part.value = 'queued text'

    expect(() => {
      part.dispatchEvent(new window.Event('input', { bubbles: true }))
      vi.advanceTimersByTime(400) // debounce fires first PATCH
    }).not.toThrow()

    expect(update).toHaveBeenCalledTimes(1)
    expect(part.state).toBe(0)
    expect(part.lastSent).toBeUndefined()

    vi.advanceTimersByTime(1999)
    expect(update).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1)

    expect(update).toHaveBeenCalledTimes(2)
    expect(part.state).toBe(0)
    expect(part.lastSent).toBe('queued text')

    // Cleanup this test fixture's statements.
    store.removeMatches(subject, null, null, padDoc)
    store.removeMatches(chunk, null, null, padDoc)
    store.removeMatches(null, null, chunk, padDoc)
  })

  it('deletes all current content values when saving a line', () => {
    vi.useFakeTimers()
    const update = stubUpdater((_del, _ins, cb) => cb?.(null, true, '', { status: 200 } as Response))
    const { padDoc, subject, chunk, part } = setupExistingPadFixture()
    store.add(chunk, ns.sioc('content'), 'stale value', padDoc)

    part.value = 'replacement'
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    vi.advanceTimersByTime(400)

    const deletes = update.mock.calls[0][0]
    expect(deletes).toHaveLength(2)
    expect(deletes.every(statement => statement.predicate.sameTerm(ns.sioc('content')))).toBe(true)

    store.removeMatches(subject, null, null, padDoc)
    store.removeMatches(chunk, null, null, padDoc)
    store.removeMatches(null, null, chunk, padDoc)
  })

  it('keeps an empty content value when a line is cleared', () => {
    vi.useFakeTimers()
    const update = stubUpdater((_del, _ins, cb) => cb?.(null, true, '', { status: 200 } as Response))
    const { padDoc, subject, chunk, part } = setupExistingPadFixture()

    part.value = ''
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    vi.advanceTimersByTime(400)

    const insertions = update.mock.calls[0][1]
    expect(insertions).toHaveLength(1)
    expect(insertions[0].predicate.sameTerm(ns.sioc('content'))).toBe(true)
    expect(insertions[0].object.value).toBe('')

    store.removeMatches(subject, null, null, padDoc)
    store.removeMatches(chunk, null, null, padDoc)
    store.removeMatches(null, null, chunk, padDoc)
  })

  it('replaces the server-matched content when saving a Pad line over RDF PATCH', async () => {
    vi.useFakeTimers()
    const fixture = setupExistingPadFixture(true)
    const { padDoc, chunk, secondChunk, part } = fixture
    vi.spyOn(store.updater, 'editable').mockReturnValue('SPARQL')
    vi.spyOn(store.fetcher, 'getHeader').mockReturnValue(['text/n3, application/sparql-update'])
    const patch = vi.spyOn(store.fetcher, 'webOperation').mockResolvedValue(new Response(null, { status: 204 }))

    part.value = 'replacement "quoted"'
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    await vi.advanceTimersByTimeAsync(400)

    const match = `${chunk.toNT()} ${ns.sioc('content').toNT()} ?previous .`
    expect(patch).toHaveBeenCalledOnce()
    expect(patch).toHaveBeenCalledWith('PATCH', padDoc, {
      contentType: 'text/n3',
      data: expect.stringContaining(`solid:where { ${match} };\n  solid:deletes { ${match} };`)
    })
    expect(store.each(chunk, ns.sioc('content'), null, padDoc).map(term => term.value)).toEqual([part.value])
    expect(store.anyValue(secondChunk!, ns.sioc('content'), null, padDoc)).toBe('')
    cleanupFixture(fixture)
  })

  it('retains a rejected edit when refreshing does not reveal a different saved value', async () => {
    vi.useFakeTimers()
    const fixture = setupExistingPadFixture()
    const { part, table } = fixture
    vi.spyOn(store.updater, 'editable').mockReturnValue('N3PATCH')
    vi.spyOn(store.fetcher, 'webOperation').mockRejectedValue(
      Object.assign(new Error('conflict'), { response: new Response(null, { status: 409 }) })
    )
    const { solidLogicSingleton } = await import('solid-logic')
    const refresh = vi.spyOn(solidLogicSingleton.resource, 'refreshResource')
      .mockResolvedValue({ added: [], removed: [], deleted: false })

    part.value = 'unsaved draft'
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    await vi.advanceTimersByTimeAsync(400)
    expect(refresh).toHaveBeenCalledWith(fixture.padDoc.uri)
    expect(part.value).toBe('unsaved draft')

    setRemoteContent(fixture.chunk, fixture.padDoc, 'saved remotely')
    table.syncFromStore()
    expect(part.value).toBe('saved remotely')
    cleanupFixture(fixture)
  })

  it('gives Pad rows inserted in the same millisecond different subjects', () => {
    vi.useFakeTimers()
    const update = stubUpdater(() => {})
    const fixture = setupExistingPadFixture(true)

    for (const input of fixture.table.querySelectorAll('input')) {
      input.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', keyCode: 13 }))
    }

    const insertedSubjects = update.mock.calls.map(([, inserts]) =>
      inserts.find(statement => statement.predicate.sameTerm(ns.dc('author')))?.subject.value
    )
    expect(insertedSubjects).toHaveLength(2)
    expect(insertedSubjects).not.toContain(undefined)
    expect(new Set(insertedSubjects).size).toBe(2)
    cleanupFixture(fixture)
  })

  it('does not overwrite a line with unsaved typing when a remote refresh syncs', () => {
    vi.useFakeTimers()
    const fixture = setupExistingPadFixture()
    const { part, table, chunk, padDoc } = fixture

    part.value = 'my unsaved typing'
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    setRemoteContent(chunk, padDoc, 'remote text')
    table.syncFromStore()

    expect(part.value).toBe('my unsaved typing')
    cleanupFixture(fixture)
  })

  it('does not overwrite a line whose PATCH is still in flight', () => {
    vi.useFakeTimers()
    stubUpdater(() => { /* PATCH never completes */ })
    const fixture = setupExistingPadFixture()
    const { part, table, chunk, padDoc } = fixture

    part.value = 'sending'
    part.dispatchEvent(new window.Event('input', { bubbles: true }))
    vi.advanceTimersByTime(400)
    expect(part.state).toBe(1)

    setRemoteContent(chunk, padDoc, 'remote text')
    table.syncFromStore()

    expect(part.value).toBe('sending')
    expect(part.state).toBe(1)
    cleanupFixture(fixture)
  })

  it('applies remote changes to lines without local edits', () => {
    const fixture = setupExistingPadFixture()
    const { part, table, chunk, padDoc } = fixture

    setRemoteContent(chunk, padDoc, 'remote text')
    table.syncFromStore()

    expect(part.value).toBe('remote text')
    cleanupFixture(fixture)
  })

  it('reloads through the shared coalesced resource refresh', async () => {
    const fixture = setupExistingPadFixture()
    const { table, padDoc } = fixture
    const { solidLogicSingleton } = await import('solid-logic')
    const refresh = vi.spyOn(solidLogicSingleton.resource, 'refreshResource')
      .mockResolvedValue({ added: [], removed: [], deleted: false })

    table.reloadAndSync()
    await Promise.resolve()

    expect(refresh).toHaveBeenCalledWith(padDoc.uri)
    refresh.mockRestore()
    cleanupFixture(fixture)
  })

  it('drains a reload queued while deleting a line', async () => {
    let completeDelete: ((uri: any, ok: boolean, message: string, response?: Response) => void) | undefined
    stubUpdater((_del, _ins, cb) => {
      completeDelete = cb
    })
    const fixture = setupExistingPadFixture(true)
    const { table, padDoc } = fixture
    const part = table.querySelectorAll('input')[1] as any
    const { solidLogicSingleton } = await import('solid-logic')
    const refresh = vi.spyOn(solidLogicSingleton.resource, 'refreshResource')
      .mockResolvedValue({ added: [], removed: [], deleted: false })

    part.value = ''
    const deleteEvent = new window.Event('keydown')
    Object.defineProperty(deleteEvent, 'keyCode', { value: 8 })
    part.dispatchEvent(deleteEvent)
    table.reloadAndSync()
    expect(refresh).not.toHaveBeenCalled()

    completeDelete?.(null, true, '', { status: 200 } as Response)
    await Promise.resolve()
    expect(refresh).toHaveBeenCalledWith(padDoc.uri)

    refresh.mockRestore()
    cleanupFixture(fixture)
  })

  it('drains a reload queued before a terminal deletion failure', async () => {
    let completeDelete: ((uri: any, ok: boolean, message: string, response?: Response) => void) | undefined
    stubUpdater((_del, _ins, cb) => {
      completeDelete = cb
    })
    const fixture = setupExistingPadFixture(true)
    const { table, padDoc } = fixture
    const part = table.querySelectorAll('input')[1] as any
    const { solidLogicSingleton } = await import('solid-logic')
    const refresh = vi.spyOn(solidLogicSingleton.resource, 'refreshResource')
      .mockResolvedValue({ added: [], removed: [], deleted: false })

    part.value = ''
    const deleteEvent = new window.Event('keydown')
    Object.defineProperty(deleteEvent, 'keyCode', { value: 8 })
    part.dispatchEvent(deleteEvent)
    table.reloadAndSync()
    completeDelete?.(null, false, 'permanent failure', { status: 400 } as Response)
    await Promise.resolve()

    expect(refresh).toHaveBeenCalledWith(padDoc.uri)
    refresh.mockRestore()
    cleanupFixture(fixture)
  })
})
