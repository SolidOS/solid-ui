import { afterEach, describe, expect, it } from 'vitest'
import { showDialog } from '@/lib/dialogs'
import '../../src/components/dialogs-root'
import MessageDialog from '../../src/components/message-dialog/MessageDialog'

afterEach(() => {
  document.body.replaceChildren()
})

async function openDialog () {
  const trigger = document.createElement('button')
  document.body.appendChild(trigger)
  trigger.focus()
  const root = document.createElement('solid-ui-dialogs-root') as HTMLElement & { updateComplete: Promise<boolean> }
  document.body.appendChild(root)
  let resolveResult: (value: boolean | undefined) => void = () => {}
  const result = new Promise<boolean | undefined>(resolve => { resolveResult = resolve })
  const dialog = showDialog(MessageDialog, {
    props: { title: 'Resource deleted', message: 'Test resource message' },
    onClose: resolveResult
  })
  await root.updateComplete
  await dialog.updateComplete
  const wrapper = dialog.shadowRoot!.querySelector('solid-ui-dialog')!
  await (wrapper as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete
  const action = dialog.shadowRoot!.querySelector('[data-initial-action]')!
  await (action as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete
  const nativeDialog = wrapper.shadowRoot!.querySelector('dialog')!
  nativeDialog.close = () => {
    nativeDialog.removeAttribute('open')
    nativeDialog.dispatchEvent(new Event('close'))
  }
  return { dialog, result, trigger, nativeDialog, root }
}

describe('message dialog', () => {
  it('names the dialog, focuses OK, and resolves native cancellation', async () => {
    const { dialog, result, trigger, nativeDialog, root } = await openDialog()
    expect(nativeDialog.getAttribute('aria-label')).toBe('Resource deleted')
    expect(nativeDialog.getAttribute('aria-description')).toBe('Test resource message')
    const action = dialog.shadowRoot!.querySelector('[data-initial-action]')!
    expect(action.textContent?.trim()).toBe('OK')
    expect(action.shadowRoot!.activeElement).toBe(action.shadowRoot!.querySelector('button'))

    nativeDialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await expect(result).resolves.toBe(false)
    await root.updateComplete
    expect(dialog.isConnected).toBe(false)
    expect(document.activeElement).toBe(trigger)
  })

  it('resolves when removed externally', async () => {
    const { dialog, result, trigger, root } = await openDialog()
    const action = dialog.shadowRoot!.querySelector('[data-initial-action]')!
    expect(action.textContent?.trim()).toBe('OK')
    expect(action.shadowRoot!.activeElement).toBe(action.shadowRoot!.querySelector('button'))
    dialog.remove()
    await expect(result).resolves.toBe(false)
    await root.updateComplete
    expect(document.activeElement).toBe(trigger)
  })

})
