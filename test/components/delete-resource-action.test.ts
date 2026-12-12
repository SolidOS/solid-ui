import { afterEach, describe, expect, it, vi } from 'vitest'
import { sym } from 'rdflib'
import { solidLogicSingleton } from 'solid-logic'
import { requestResourceDeletion } from '@/components/resource-actions-menu/deleteResource'
import type Dialog from '@/lib/dialogs/Dialog'
import * as debug from '@/lib/debug'

afterEach(() => {
  document.body.replaceChildren()
  vi.restoreAllMocks()
})

function setup () {
  const dialogs: Dialog[] = []
  const listener = (event: Event) => {
    dialogs.push((event as Event & { dialog: Dialog }).dialog)
  }
  document.addEventListener('solid-ui:show-dialog', listener)
  const subject = sym('https://example.test/folder/')
  const recursiveDelete = vi.fn().mockResolvedValue(undefined)
  const logic = { ...solidLogicSingleton.resource, recursiveDelete }
  const eventTarget = document.createElement('div')
  document.body.append(eventTarget)
  const onPendingChange = vi.fn()
  const onSuccess = vi.fn()
  const onError = vi.fn()
  const options = { logic, subject, resourceName: 'folder', isContainer: true, eventTarget, onPendingChange, onSuccess, onError }
  return {
    dialogs,
    recursiveDelete,
    options,
    dispose: () => document.removeEventListener('solid-ui:show-dialog', listener)
  }
}

describe('resource deletion action', () => {
  it('prevents duplicate confirmations, and allows retry after cancellation', () => {
    const { dialogs, recursiveDelete, options, dispose } = setup()
    try {
      requestResourceDeletion(options)
      requestResourceDeletion({ ...options, eventTarget: document.createElement('div') })
      expect(dialogs).toHaveLength(1)
      dialogs[0].closed(false)
      expect(recursiveDelete).not.toHaveBeenCalled()
      requestResourceDeletion(options)
      expect(dialogs).toHaveLength(2)
    } finally {
      dispose()
    }
  })

  it('deletes once, emits a bubbling event and releases the pending state', async () => {
    const { dialogs, recursiveDelete, options, dispose } = setup()
    try {
      let finishDelete: () => void = () => {}
      recursiveDelete.mockReturnValueOnce(new Promise<void>(resolve => { finishDelete = resolve }))
      const deleted = vi.fn()
      document.addEventListener('solid-resource-deleted', deleted, { once: true })
      requestResourceDeletion(options)
      const dialog = dialogs[0].element as HTMLElement & {
        confirm: () => Promise<void>
        isPending: boolean
      }
      const deletion = dialog.confirm()
      requestResourceDeletion(options)
      await vi.waitFor(() => expect(recursiveDelete).toHaveBeenCalledOnce())
      expect(recursiveDelete).toHaveBeenCalledWith(options.subject)
      expect(dialogs).toHaveLength(1)
      expect(options.onPendingChange).toHaveBeenCalledWith(true)
      expect(dialog.isPending).toBe(true)
      document.body.append(dialog)
      await vi.waitFor(() => {
        const spinner = dialog.shadowRoot?.querySelector('solid-ui-spinner')
        expect(spinner).toBeTruthy()
        expect(spinner?.parentElement?.hasAttribute('hidden')).toBe(false)
      })
      finishDelete()
      await deletion
      await vi.waitFor(() => expect(options.onPendingChange).toHaveBeenLastCalledWith(false))
      dialogs[0].closed(true)
      expect(options.onSuccess).toHaveBeenCalledOnce()
      expect(deleted).toHaveBeenCalledOnce()
      expect(deleted.mock.calls[0][0]).toMatchObject({
        detail: { resource: options.subject },
        bubbles: true,
        composed: true
      })
      expect(dialogs).toHaveLength(1)
      requestResourceDeletion(options)
      expect(dialogs).toHaveLength(2)
    } finally {
      dispose()
    }
  })

  it('reports a deletion failure without emitting success and allows retry', async () => {
    const { dialogs, recursiveDelete, options, dispose } = setup()
    try {
      const failure = new Error('delete failed')
      recursiveDelete.mockRejectedValueOnce(failure)
      const logError = vi.spyOn(debug, 'error').mockImplementation(() => {})
      const deleted = vi.fn()
      options.eventTarget.addEventListener('solid-resource-deleted', deleted)
      requestResourceDeletion(options)
      const dialog = dialogs[0].element as HTMLElement & {
        errorMessage: string
        confirm: () => Promise<void>
      }
      await dialog.confirm()
      await vi.waitFor(() => expect(options.onPendingChange).toHaveBeenLastCalledWith(false))
      expect(logError).toHaveBeenCalledWith('Failed to delete folder', failure)
      expect(options.onError).toHaveBeenCalledWith(failure)
      expect(options.onSuccess).not.toHaveBeenCalled()
      expect(deleted).not.toHaveBeenCalled()
      expect(dialog.errorMessage).toBe('delete failed')
      requestResourceDeletion(options)
      expect(dialogs).toHaveLength(2)
    } finally {
      dispose()
    }
  })

  it('emits success when the dialogs root unmounts during deletion', async () => {
    const { dialogs, recursiveDelete, options, dispose } = setup()
    const root = document.createElement('solid-ui-dialogs-root')
    document.body.append(root)
    try {
      let finishDelete: () => void = () => {}
      recursiveDelete.mockReturnValueOnce(new Promise<void>(resolve => { finishDelete = resolve }))
      const deleted = vi.fn()
      options.eventTarget.addEventListener('solid-resource-deleted', deleted)
      requestResourceDeletion(options)
      await vi.waitFor(() => expect(dialogs).toHaveLength(1))
      const dialog = dialogs[0].element as HTMLElement & { confirm: () => Promise<void> }
      const deletion = dialog.confirm()
      root.remove()
      finishDelete()
      await deletion

      expect(options.onSuccess).toHaveBeenCalledOnce()
      expect(deleted).toHaveBeenCalledOnce()
      expect(dialogs).toHaveLength(1)
    } finally {
      dispose()
    }
  })
})
