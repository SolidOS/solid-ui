// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import * as paneRegistry from 'pane-registry'
import type { DataBrowserContext, PaneDefinition } from 'pane-registry'
import { solidLogicSingleton } from 'solid-logic'
import { sym } from 'rdflib'
import '../../src/components/file-explorer-provider'
import '../../src/components/file-explorer-header'
import type FileExplorerHeaderControls from '../../src/components/file-explorer-header/FileExplorerHeaderControls'
import { isExplorerEvent } from '../../src/lib/file-explorer/events'
import { composeExplorer } from '../../src/lib/file-explorer/compose-explorer'
import { ContextProvider } from '@lit/context'
import { providerContext } from '../../src/lib/provider/context'
import { DEFAULT_AUTH_CONTEXT } from '../../src/lib/auth'

const context: DataBrowserContext = {
  dom: document,
  getOutliner: () => undefined,
  session: { paneRegistry, store: solidLogicSingleton.store, logic: solidLogicSingleton }
}
const pane: PaneDefinition = {
  name: 'test',
  icon: '',
  label: () => 'Test',
  render: () => document.createElement('div')
}
const composition = {
  context,
  subjectUri: 'https://example.test/resource',
  pane,
  relevantPanes: [pane],
  header: { paneIcon: '', menuItems: [] }
}

// Explorers read the store from the page's solid-ui-provider, as in the data browser
function mountExplorer (provider: HTMLElement) {
  const host = document.createElement('div')
  const contextProvider = new ContextProvider(host, { context: providerContext, initialValue: { auth: DEFAULT_AUTH_CONTEXT, store: solidLogicSingleton.store } })
  host.append(provider)
  document.body.appendChild(host)
  return contextProvider
}

afterEach(() => {
  document.body.replaceChildren()
  vi.restoreAllMocks()
})

describe('explorer composition', () => {
  it('places the header first and pane content after it, with provider context', () => {
    const provider = document.createElement('solid-ui-file-explorer-provider')
    const paneElement = document.createElement('div')
    composeExplorer(provider, { ...composition, paneElement })

    expect(provider.context).toBe(context)
    expect(provider.subjectUri).toBe(composition.subjectUri)
    expect(provider.pane).toBe(pane)
    expect(provider.relevantPanes).toBe(composition.relevantPanes)
    expect(provider.firstElementChild?.localName).toBe('solid-ui-file-explorer-header')
    expect(provider.lastElementChild).toBe(paneElement)
    expect(paneElement.classList.contains('paneDiv')).toBe(true)
  })

  it('reuses the header and preserves content during a menu-only update', () => {
    const provider = document.createElement('solid-ui-file-explorer-provider')
    const paneElement = document.createElement('div')
    composeExplorer(provider, { ...composition, paneElement })
    const header = provider.firstElementChild
    const menuItems = [{ label: 'Other pane', action: () => {} }]
    composeExplorer(provider, { ...composition, header: { paneIcon: '', menuItems } })

    expect(provider.firstElementChild).toBe(header)
    expect(provider.querySelector('solid-ui-file-explorer-header')?.menuItems).toBe(menuItems)
    expect(provider.lastElementChild).toBe(paneElement)
    expect(provider.children).toHaveLength(2)
  })

  it('hides the back control when the composition is a direct resource view', () => {
    const provider = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(provider, {
      ...composition,
      header: { paneIcon: '', menuItems: [], showBack: false }
    })

    expect(provider.querySelector('solid-ui-file-explorer-header')?.showBack).toBe(false)
  })

  it('hides and restores only the outer header without touching nested explorers', () => {
    const outer = document.createElement('solid-ui-file-explorer-provider')
    const inner = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(inner, { ...composition, paneElement: document.createElement('div') })
    const innerHeader = inner.firstElementChild
    const content = document.createElement('div')
    content.appendChild(inner)
    composeExplorer(outer, { ...composition, paneElement: content })

    composeExplorer(outer, { ...composition, header: undefined })
    expect(outer.firstElementChild).toBe(content)
    expect(inner.firstElementChild).toBe(innerHeader)

    composeExplorer(outer, composition)
    expect(outer.firstElementChild?.localName).toBe('solid-ui-file-explorer-header')
    expect(outer.lastElementChild).toBe(content)
    expect(inner.firstElementChild).toBe(innerHeader)
  })

  it('replaces only direct pane content even when the current pane is a provider', () => {
    const outer = document.createElement('solid-ui-file-explorer-provider')
    const inner = document.createElement('solid-ui-file-explorer-provider')
    const innerContent = document.createElement('div')
    composeExplorer(inner, { ...composition, paneElement: innerContent })
    composeExplorer(outer, { ...composition, paneElement: inner })

    const replacement = document.createElement('div')
    composeExplorer(outer, { ...composition, paneElement: replacement })
    expect(outer.lastElementChild).toBe(replacement)
    expect(inner.lastElementChild).toBe(innerContent)
    expect(outer.contains(inner)).toBe(false)
  })

  it('identifies the nearest provider for bubbling events', () => {
    const outer = document.createElement('solid-ui-file-explorer-provider')
    const inner = document.createElement('solid-ui-file-explorer-provider')
    const header = document.createElement('div')
    inner.appendChild(header)
    outer.appendChild(inner)
    const owners: boolean[] = []
    inner.addEventListener('test-explorer', event => owners.push(isExplorerEvent(event, inner)))
    outer.addEventListener('test-explorer', event => owners.push(isExplorerEvent(event, outer)))

    header.dispatchEvent(new CustomEvent('test-explorer', { bubbles: true, composed: true }))
    expect(owners).toEqual([true, false])
  })

  it('uses the supplied session logic for both deletion eligibility and deletion', async () => {
    const fetchMetadataWithDelete = vi.fn().mockResolvedValue({
      access: { canEdit: true, canManageAccess: true, isPublic: false, canDelete: true }
    })
    const recursiveDelete = vi.fn().mockResolvedValue(undefined)
    const logic = {
      ...solidLogicSingleton,
      resource: { ...solidLogicSingleton.resource, fetchMetadataWithDelete, recursiveDelete }
    }
    const provider = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(provider, {
      ...composition,
      context: { ...context, session: { ...context.session, logic } }
    })
    mountExplorer(provider)
    const header = provider.querySelector('solid-ui-file-explorer-header')!

    await vi.waitFor(() => expect(header.responseMetadata.canDelete).toBe(true))
    expect(fetchMetadataWithDelete).toHaveBeenCalledWith(sym(composition.subjectUri))
    await header.updateComplete
    const controls = header.shadowRoot!.querySelector<FileExplorerHeaderControls>('solid-ui-file-explorer-header-controls')!
    await controls.updateComplete
    const menu = controls.shadowRoot!.querySelector('solid-ui-resource-actions-menu')!
    const confirmDeletion = (event: Event) => {
      const dialog = (event as Event & { dialog: { element: HTMLElement & { confirm: () => Promise<void> } } }).dialog
      dialog.element.confirm().catch(() => {})
    }
    document.addEventListener('solid-ui:show-dialog', confirmDeletion)
    try {
      menu.handleDeleteClick!()
      await vi.waitFor(() => expect(recursiveDelete).toHaveBeenCalledWith(sym(composition.subjectUri)))
    } finally {
      document.removeEventListener('solid-ui:show-dialog', confirmDeletion)
    }

    const otherFetch = vi.fn().mockResolvedValue({
      access: { canEdit: false, canManageAccess: false, isPublic: false, canDelete: false }
    })
    const otherLogic = {
      ...logic,
      resource: { ...logic.resource, fetchMetadataWithDelete: otherFetch }
    }
    provider.context = { ...context, session: { ...context.session, logic: otherLogic } }
    await vi.waitFor(() => expect(otherFetch).toHaveBeenCalledWith(sym(composition.subjectUri)))
    await vi.waitFor(() => expect(header.responseMetadata.canDelete).toBe(false))
  })

  it('shows an accessible error when header deletion fails', async () => {
    const failure = new Error('Permission denied')
    const fetchMetadataWithDelete = vi.fn().mockResolvedValue({
      access: { canEdit: true, canManageAccess: true, isPublic: false, canDelete: true }
    })
    const logic = {
      ...solidLogicSingleton,
      resource: {
        ...solidLogicSingleton.resource,
        fetchMetadataWithDelete,
        recursiveDelete: vi.fn().mockRejectedValue(failure)
      }
    }
    const provider = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(provider, {
      ...composition,
      context: { ...context, session: { ...context.session, logic } }
    })
    mountExplorer(provider)
    const header = provider.querySelector('solid-ui-file-explorer-header')!
    await vi.waitFor(() => expect(header.responseMetadata.canDelete).toBe(true))
    await header.updateComplete
    const controls = header.shadowRoot!.querySelector<FileExplorerHeaderControls>('solid-ui-file-explorer-header-controls')!
    await controls.updateComplete
    const menu = controls.shadowRoot!.querySelector('solid-ui-resource-actions-menu')!
    const confirmDeletion = (event: Event) => {
      const dialog = (event as Event & { dialog: { element: HTMLElement & { confirm: () => Promise<void>, errorMessage: string } } }).dialog
      dialog.element.confirm().catch(() => {})
      errorDialog = dialog.element
    }
    let errorDialog: (HTMLElement & { errorMessage: string }) | undefined
    document.addEventListener('solid-ui:show-dialog', confirmDeletion)
    try {
      menu.handleDeleteClick!()
      await vi.waitFor(async () => {
        expect(errorDialog?.errorMessage).toContain('Permission denied')
      })
    } finally {
      document.removeEventListener('solid-ui:show-dialog', confirmDeletion)
    }
  })

  it('hides Delete while refreshed access is pending after logout', async () => {
    let resolveRefresh: (value: { access: { canEdit: boolean, canManageAccess: boolean, isPublic: boolean, canDelete: boolean } }) => void = () => {}
    const refresh = new Promise<{ access: { canEdit: boolean, canManageAccess: boolean, isPublic: boolean, canDelete: boolean } }>(resolve => {
      resolveRefresh = resolve
    })
    const fetchMetadataWithDelete = vi.fn()
      .mockResolvedValueOnce({ access: { canEdit: true, canManageAccess: true, isPublic: false, canDelete: true } })
      .mockReturnValueOnce(refresh)
    const logic = {
      ...solidLogicSingleton,
      resource: { ...solidLogicSingleton.resource, fetchMetadataWithDelete }
    }
    const provider = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(provider, {
      ...composition,
      context: { ...context, session: { ...context.session, logic } }
    })
    mountExplorer(provider)
    const header = provider.querySelector('solid-ui-file-explorer-header')!

    await vi.waitFor(() => expect(header.responseMetadata.canDelete).toBe(true))
    await header.updateComplete
    const controls = header.shadowRoot!.querySelector<FileExplorerHeaderControls>('solid-ui-file-explorer-header-controls')!
    await controls.updateComplete
    const menu = controls.shadowRoot!.querySelector('solid-ui-resource-actions-menu')!
    await menu.updateComplete
    expect(menu.shadowRoot!.textContent).toContain('Delete')

    logic.authn.authSession.events.emit('logout')
    expect(header.responseMetadata.canDelete).toBe(false)
    await header.updateComplete
    await controls.updateComplete
    await menu.updateComplete
    expect(menu.shadowRoot!.textContent).not.toContain('Delete')
    await vi.waitFor(() => expect(fetchMetadataWithDelete).toHaveBeenCalledTimes(2))
    resolveRefresh({ access: { canEdit: false, canManageAccess: false, isPublic: false, canDelete: false } })
    await refresh
    await header.updateComplete
    expect(header.responseMetadata.canDelete).toBe(false)
  })

  it('refreshes eligibility on identity change and ignores the previous identity response', async () => {
    let resolveOldRequest: (value: { access: { canEdit: boolean, canManageAccess: boolean, isPublic: boolean, canDelete: boolean } }) => void = () => {}
    const oldRequest = new Promise<{ access: { canEdit: boolean, canManageAccess: boolean, isPublic: boolean, canDelete: boolean } }>(resolve => {
      resolveOldRequest = resolve
    })
    const fetchMetadataWithDelete = vi.fn()
      .mockReturnValueOnce(oldRequest)
      .mockResolvedValue({ access: { canEdit: false, canManageAccess: false, isPublic: false, canDelete: false } })
    const logic = {
      ...solidLogicSingleton,
      resource: { ...solidLogicSingleton.resource, fetchMetadataWithDelete }
    }
    const provider = document.createElement('solid-ui-file-explorer-provider')
    composeExplorer(provider, {
      ...composition,
      context: { ...context, session: { ...context.session, logic } }
    })
    mountExplorer(provider)
    const header = provider.querySelector('solid-ui-file-explorer-header')!

    await vi.waitFor(() => expect(fetchMetadataWithDelete).toHaveBeenCalledTimes(1))
    logic.authn.authSession.events.emit('sessionChange')
    await vi.waitFor(() => expect(fetchMetadataWithDelete).toHaveBeenCalledTimes(2))
    resolveOldRequest({ access: { canEdit: true, canManageAccess: true, isPublic: false, canDelete: true } })
    await oldRequest
    await header.updateComplete
    expect(header.responseMetadata.canDelete).toBe(false)

    provider.remove()
    logic.authn.authSession.events.emit('sessionChange')
    expect(fetchMetadataWithDelete).toHaveBeenCalledTimes(2)
  })
})
