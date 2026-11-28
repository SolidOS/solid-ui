import { customElement, WebComponent } from '@/lib/components'
import { html } from 'lit'
import { property } from 'lit/decorators.js'
import { solidLogicSingleton, type DirectoryEntry, type DirectorySource } from 'solid-logic'
import type { AsyncComboboxOptionsProvider, ComboboxChangeEvent, ComboboxOptionData } from '@/components/combobox'
import * as debug from '@/lib/debug'

import '@/components/combobox'
import '~icons/lucide/book-user'
import '~icons/lucide/user-round'
import '~icons/lucide/users'

import styles from './PeoplePicker.styles.css'

type PeoplePickerOptionData = ComboboxOptionData & {
  metadata?: PeoplePickerSelectionMetadata
}

export type PeoplePickerSelectionMetadata = Pick<DirectoryEntry, 'relationshipLabel' | 'sources' | 'subjectType'>
export type PeoplePickerInputEvent = CustomEvent<{ value: string }>
export type PeoplePickerSelectedEvent = CustomEvent<ComboboxChangeEvent['detail'] & {
  metadata?: PeoplePickerSelectionMetadata
}>
export type PeoplePickerSelectionAction = 'none' | 'open-profile'
export type PeoplePickerOptionsProvider = (
  query: string,
  options?: { maxFriendDistance: number }
) => Promise<ComboboxOptionData[]>

@customElement('solid-ui-people-picker')
export default class PeoplePicker extends WebComponent {
  static styles = styles

  @property({ attribute: false })
  accessor value = ''

  @property({ attribute: false })
  accessor directorySources: DirectorySource[] = []

  @property({ type: Number, attribute: 'max-friend-distance' })
  accessor maxFriendDistance = 3

  @property({ type: Boolean })
  accessor disabled = false

  @property({ type: String })
  accessor label = 'Search for people'

  @property({ type: String })
  accessor placeholder = 'Search people'

  /** Opt in to opening the selected HTTP(S) URL in a new tab; the selection event is always emitted. */
  @property({ type: String, attribute: 'selection-action' })
  accessor selectionAction: PeoplePickerSelectionAction = 'none'

  @property({ attribute: false })
  accessor optionsProvider: PeoplePickerOptionsProvider | null = null

  private readonly comboboxOptionsProvider: AsyncComboboxOptionsProvider = (query) => this.getOptions(query)
  private latestInputValue = ''

  private async getOptions (query: string): Promise<ComboboxOptionData[]> {
    if (this.optionsProvider) {
      return this.optionsProvider(query, { maxFriendDistance: this.maxFriendDistance })
    }

    const options: ComboboxOptionData[] = []
    const inputQuery = this.latestInputValue &&
      this.latestInputValue.toLowerCase() === query.toLowerCase()
      ? this.latestInputValue
      : query
    const trimmedQuery = inputQuery.trim()

    const typedUrl = this.getTypedHttpUrl(trimmedQuery)
    if (typedUrl) {
      options.push({
        label: typedUrl,
        value: typedUrl
      })
    }

    if (trimmedQuery.length < 2 || this.directorySources.length === 0) {
      return options
    }

    let entries: DirectoryEntry[]
    try {
      entries = await solidLogicSingleton.directory.search({
        query: trimmedQuery,
        sources: this.directorySources,
        maxFoafDistance: this.maxFriendDistance
      })
    } catch (error) {
      if (options.length > 0) {
        return options
      }
      throw error
    }

    return [
      ...options,
      ...entries.map(entry => this.directoryEntryToOption(entry))
    ]
  }

  private getTypedHttpUrl (value: string): string | undefined {
    if (!value) {
      return undefined
    }

    try {
      const url = new URL(value)
      return url.protocol === 'http:' || url.protocol === 'https:'
        ? value
        : undefined
    } catch {
      try {
        const url = new URL(`https://${value}`)
        const isOrigin = url.pathname === '/' &&
          !url.search &&
          !url.hash &&
          !url.username &&
          !url.password &&
          (url.hostname.includes('.') || url.hostname.includes(':'))
        return isOrigin ? url.origin : undefined
      } catch {
        return undefined
      }
    }
  }

  private directoryEntryToOption (entry: DirectoryEntry): PeoplePickerOptionData {
    return {
      label: entry.label,
      value: entry.uri,
      icon: this.directoryEntryOptionIcon(entry),
      metadata: {
        relationshipLabel: entry.relationshipLabel,
        sources: entry.sources,
        subjectType: entry.subjectType
      }
    }
  }

  private directoryEntryOptionIcon (entry: DirectoryEntry) {
    if (entry.sources.includes('contacts') || entry.sources.includes('groups')) {
      return html`<icon-lucide-book-user></icon-lucide-book-user>`
    }

    if (entry.sources.includes('friends')) {
      return html`<icon-lucide-users></icon-lucide-users>`
    }

    if (entry.sources.includes('catalog')) {
      return html`<icon-lucide-user-round></icon-lucide-user-round>`
    }

    return undefined
  }

  private onInput (event: Event) {
    const target = event.currentTarget as { value?: string | null } | null
    const value = typeof target?.value === 'string' ? target.value : ''
    this.latestInputValue = value
    this.dispatchEvent(new CustomEvent<PeoplePickerInputEvent['detail']>('people-input', {
      detail: { value },
      bubbles: true,
      composed: true
    }))
  }

  private onSelect (event: ComboboxChangeEvent) {
    const option = event.detail.option as PeoplePickerOptionData
    this.dispatchEvent(new CustomEvent<PeoplePickerSelectedEvent['detail']>('person-selected', {
      detail: {
        ...event.detail,
        metadata: option.metadata
      },
      bubbles: true,
      composed: true
    }))

    if (this.selectionAction === 'open-profile') {
      const value = option.value
      let url: URL
      try {
        url = new URL(typeof value === 'string' ? value : '')
      } catch {
        debug.error(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(value)}`)
        return
      }
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        debug.error(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(value)}`)
        return
      }
      window.open(url.href, '_blank', 'noopener,noreferrer')
    }
  }

  protected render () {
    return html`
      <solid-ui-combobox
        class="people-picker__input"
        .disabled=${this.disabled}
        label=${this.label}
        .srOnlyLabel=${true}
        .value=${this.value}
        placeholder=${this.placeholder}
        .asyncOptionsProvider=${this.comboboxOptionsProvider}
        @input=${this.onInput}
        @change=${this.onSelect}
      ></solid-ui-combobox>
    `
  }
}
