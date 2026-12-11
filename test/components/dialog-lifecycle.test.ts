import { afterEach, describe, expect, it, vi } from 'vitest'
import DialogsRoot from '@/components/dialogs-root/DialogsRoot'
import DeleteResourceDialog from '@/components/resource-actions-menu/DeleteResourceDialog'
import { showDialog } from '@/lib/dialogs'

afterEach(() => {
  document.body.replaceChildren()
})

async function openDeleteDialog () {
  const trigger = document.createElement('button')
  document.body.append(trigger)
  trigger.focus()
  const root = new DialogsRoot()
  document.body.append(root)
  const onClose = vi.fn()
  const dialog = showDialog(DeleteResourceDialog, { onClose })
  await root.updateComplete
  await dialog.updateComplete
  const wrapper = dialog.shadowRoot!.querySelector('solid-ui-dialog')!
  await (wrapper as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete
  const nativeDialog = wrapper.shadowRoot!.querySelector('dialog')!
  nativeDialog.close = () => {
    nativeDialog.removeAttribute('open')
    nativeDialog.dispatchEvent(new Event('close'))
  }
  return { root, dialog, nativeDialog, trigger, onClose }
}

describe('dialog lifecycle', () => {
  it('returns true once when deletion is confirmed', async () => {
    const { root, dialog, onClose } = await openDeleteDialog()
    const buttons = dialog.shadowRoot!.querySelectorAll('solid-ui-button')
    buttons[buttons.length - 1].shadowRoot!.querySelector('button')!.click()
    await root.updateComplete

    expect(onClose).toHaveBeenCalledExactlyOnceWith(true)
  })

  it('returns false once when the native dialog closes and restores focus', async () => {
    const { root, nativeDialog, trigger, onClose } = await openDeleteDialog()
    nativeDialog.dispatchEvent(new Event('close'))
    await root.updateComplete

    expect(onClose).toHaveBeenCalledExactlyOnceWith(false)
    expect(document.activeElement).toBe(trigger)
  })

  it('returns false once if the dialog is removed externally', async () => {
    const { root, dialog, onClose, trigger } = await openDeleteDialog()
    dialog.remove()
    await root.updateComplete

    expect(onClose).toHaveBeenCalledExactlyOnceWith(false)
    expect(document.activeElement).toBe(trigger)
  })

  it('does not steal focus when the close callback moves it elsewhere', async () => {
    const trigger = document.createElement('button')
    const destination = document.createElement('button')
    const root = new DialogsRoot()
    document.body.append(trigger, destination, root)
    trigger.focus()
    const dialog = showDialog(DeleteResourceDialog, {
      onClose: () => destination.focus()
    })
    await root.updateComplete
    await dialog.updateComplete
    dialog.remove()
    await root.updateComplete

    expect(document.activeElement).toBe(destination)
  })

  it('focuses main when the opener is removed', async () => {
    const { root, nativeDialog, trigger } = await openDeleteDialog()
    const main = document.createElement('main')
    document.body.append(main)
    trigger.remove()
    nativeDialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await root.updateComplete

    expect(document.activeElement).toBe(main)
    expect(main.hasAttribute('tabindex')).toBe(false)
  })

  it('focuses main when the opener can no longer be focused', async () => {
    const { root, nativeDialog, trigger } = await openDeleteDialog()
    const main = document.createElement('main')
    document.body.append(main)
    trigger.disabled = true
    nativeDialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await root.updateComplete

    expect(document.activeElement).toBe(main)
  })
})
