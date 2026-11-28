// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { solidLogicSingleton, type DirectoryEntry, type DirectorySource } from 'solid-logic'
import PeoplePicker from '../../src/components/people-picker/PeoplePicker'
import type Combobox from '../../src/components/combobox/Combobox'
import * as debug from '../../src/lib/debug'

const sourceCases: Array<{
  source: DirectorySource
  icon: string
  label: string
}> = [
  { source: 'friends', icon: 'icon-lucide-users', label: 'Friend Person' },
  { source: 'contacts', icon: 'icon-lucide-book-user', label: 'Contact Person' },
  { source: 'groups', icon: 'icon-lucide-book-user', label: 'Shared Group' },
  { source: 'catalog', icon: 'icon-lucide-user-round', label: 'Catalog Person' }
]

function directoryEntry (source: DirectorySource, label: string): DirectoryEntry {
  return {
    kind: source === 'groups' ? 'group' : 'person',
    uri: `https://${source}.example/${encodeURIComponent(label)}`,
    label,
    subjectType: source === 'groups' ? 'agentGroup' : 'agent',
    relationshipLabel: source === 'friends' ? 'Friend' : source === 'contacts' ? 'Contact' : source === 'groups' ? 'Group' : 'People',
    sources: [source],
    searchableLabels: [label]
  }
}

describe('PeoplePicker directory integration', () => {
  let picker: PeoplePicker
  let search: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    const attachInternals = HTMLElement.prototype.attachInternals
    vi.spyOn(HTMLElement.prototype, 'attachInternals').mockImplementation(function (this: HTMLElement) {
      return Object.assign(attachInternals.call(this), {
        setFormValue: vi.fn(),
        setValidity: vi.fn()
      })
    })
    search = vi.spyOn(solidLogicSingleton.directory, 'search')
  })

  afterEach(() => {
    picker?.remove()
    vi.restoreAllMocks()
  })

  async function renderPicker (sources: DirectorySource[], entries: DirectoryEntry[]) {
    search.mockResolvedValue(entries)
    picker = new PeoplePicker()
    picker.directorySources = sources
    document.body.append(picker)
    await picker.updateComplete

    const combobox = picker.shadowRoot?.querySelector('solid-ui-combobox') as Combobox
    const provider = combobox.asyncOptionsProvider
    const options = await provider?.('person')
    expect(options).toBeDefined()

    return { options: options ?? [], provider }
  }

  it.each(sourceCases)('searches and renders $source entries', async ({ source, icon, label }) => {
    const entry = directoryEntry(source, label)
    const { options } = await renderPicker([source], [entry])

    expect(search).toHaveBeenCalledWith({ query: 'person', sources: [source], maxFoafDistance: 3 })
    expect(options).toEqual(expect.arrayContaining([
      expect.objectContaining({
        label,
        value: entry.uri,
        metadata: {
          relationshipLabel: entry.relationshipLabel,
          sources: entry.sources,
          subjectType: entry.subjectType
        }
      })
    ]))
    const iconTemplate = options[0].icon as { strings?: readonly string[] } | undefined
    expect(iconTemplate?.strings?.join('')).toContain(icon)
  })

  it('passes mixed directory sources through and renders all results', async () => {
    const entries = [
      directoryEntry('friends', 'Friend Person'),
      directoryEntry('contacts', 'Contact Person'),
      directoryEntry('groups', 'Shared Group'),
      directoryEntry('catalog', 'Catalog Person')
    ]
    const { options } = await renderPicker(
      ['friends', 'contacts', 'groups', 'catalog'],
      entries
    )

    expect(search).toHaveBeenCalledWith({
      query: 'person',
      sources: ['friends', 'contacts', 'groups', 'catalog'],
      maxFoafDistance: 3
    })
    expect(options.map(option => option.label)).toEqual(entries.map(entry => entry.label))
  })

  it('passes the configured friend distance to directory search', async () => {
    search.mockResolvedValue([])
    picker = new PeoplePicker()
    picker.directorySources = ['friends']
    picker.maxFriendDistance = 1
    document.body.append(picker)
    await picker.updateComplete

    const combobox = picker.shadowRoot?.querySelector('solid-ui-combobox') as Combobox
    await combobox.asyncOptionsProvider?.('person')

    expect(search).toHaveBeenCalledWith({
      query: 'person',
      sources: ['friends'],
      maxFoafDistance: 1
    })
  })

  it('offers typed HTTP URLs without requiring a directory result', async () => {
    const { provider } = await renderPicker(['friends'], [])

    const urlOptions = await provider?.('https://groups.example/team')

    expect(urlOptions).toEqual([
      { label: 'https://groups.example/team', value: 'https://groups.example/team' }
    ])
  })

  it('normalizes a pasted website host to an HTTPS origin option', async () => {
    const { provider } = await renderPicker(['friends'], [])

    const urlOptions = await provider?.('www.google.com')

    expect(urlOptions).toEqual([
      { label: 'https://www.google.com', value: 'https://www.google.com' }
    ])
  })

  it('preserves mixed-case URL input through the combobox selection', async () => {
    const mixedCaseUrl = 'https://example.test/Profile/Card?token=AbC#Me'
    await renderPicker([], [])
    const combobox = picker.shadowRoot?.querySelector('solid-ui-combobox') as Combobox
    const input = combobox.shadowRoot?.querySelector<HTMLInputElement>('input')
    const listener = vi.fn()
    picker.addEventListener('person-selected', listener)

    if (!input) {
      throw new Error('PeoplePicker combobox input was not rendered.')
    }

    input.focus()
    input.value = mixedCaseUrl
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))

    await vi.waitFor(() => {
      expect(combobox.shadowRoot?.querySelector('[role="option"]')).not.toBeNull()
    }, { timeout: 5000 })
    combobox.shadowRoot?.querySelector<HTMLElement>('[role="option"]')?.dispatchEvent(
      new MouseEvent('mousedown', { bubbles: true })
    )

    expect(listener).toHaveBeenCalledOnce()
    expect(listener.mock.calls[0][0].detail.option.value).toBe(mixedCaseUrl)
  })

  it('keeps a typed URL option when directory search fails', async () => {
    search.mockRejectedValue(new Error('Directory unavailable'))
    const { provider } = await renderPicker(['friends'], [])

    await expect(provider?.('https://example.test/Profile/Card?token=AbC#Me')).resolves.toEqual([
      {
        label: 'https://example.test/Profile/Card?token=AbC#Me',
        value: 'https://example.test/Profile/Card?token=AbC#Me'
      }
    ])
  })

  it('emits the selection and metadata without opening a tab by default', async () => {
    const entry = directoryEntry('friends', 'Friend Person')
    const { options } = await renderPicker(['friends'], [entry])
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const listener = vi.fn()
    document.body.addEventListener('person-selected', listener, { once: true })

    picker.shadowRoot?.querySelector('solid-ui-combobox')?.dispatchEvent(
      new CustomEvent('change', { detail: { option: options[0] } })
    )

    expect(listener).toHaveBeenCalledOnce()
    const event = listener.mock.calls[0][0] as CustomEvent
    expect(event.detail.option).toEqual(options[0])
    expect(event.detail.metadata).toEqual({
      relationshipLabel: entry.relationshipLabel,
      sources: entry.sources,
      subjectType: entry.subjectType
    })
    expect(event.bubbles).toBe(true)
    expect(event.composed).toBe(true)
    expect(open).not.toHaveBeenCalled()
  })

  it.each([
    'https://example.test/profile/card#me',
    'https://example.test/groups/team.ttl#this',
    'https://example.test/'
  ])('opens the selected URL when opted in: %s', async (value) => {
    await renderPicker([], [])
    picker.setAttribute('selection-action', 'open-profile')
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const listener = vi.fn()
    picker.addEventListener('person-selected', listener)

    picker.shadowRoot?.querySelector('solid-ui-combobox')?.dispatchEvent(
      new CustomEvent('change', { detail: { option: { value, label: value } } })
    )

    expect(listener).toHaveBeenCalledOnce()
    expect(listener.mock.calls[0][0].detail.option.value).toBe(value)
    expect(open).toHaveBeenCalledWith(value, '_blank', 'noopener,noreferrer')
  })

  it('reports an invalid selected URL instead of opening it', async () => {
    await renderPicker([], [])
    picker.selectionAction = 'open-profile'
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const error = vi.spyOn(debug, 'error').mockImplementation(() => {})
    const listener = vi.fn()
    picker.addEventListener('person-selected', listener)

    picker.shadowRoot?.querySelector('solid-ui-combobox')?.dispatchEvent(
      new CustomEvent('change', { detail: { option: { value: 'javascript:alert(1)', label: 'Invalid' } } })
    )

    expect(listener).toHaveBeenCalledOnce()
    expect(open).not.toHaveBeenCalled()
    expect(error).toHaveBeenCalledWith(
      'PeoplePicker cannot open a selection that is not an HTTP(S) URL: javascript:alert(1)'
    )
  })
})
