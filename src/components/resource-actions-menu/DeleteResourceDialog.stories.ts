import { html } from 'lit'
import { showDialog } from '@/lib/dialogs'

import DeleteResourceDialog from './DeleteResourceDialog'

const meta = {
  title: 'Advanced/Delete Resource Dialog',
  args: {
    resourceName: 'Project notes',
    isContainer: false
  },
  argTypes: {
    resourceName: { control: 'text' },
    isContainer: { control: 'boolean' }
  },
  render ({ resourceName, isContainer }: { resourceName: string, isContainer: boolean }) {
    return html`
      <solid-ui-button
        @click=${() => showDialog(DeleteResourceDialog, {
          props: {
            resourceName,
            isContainer,
            onConfirm: async () => {}
          }
        })}
      >
        Open Delete Dialog
      </solid-ui-button>
    `
  }
} as const

export const Primary = {}

export const Container = {
  args: {
    resourceName: 'Project folder',
    isContainer: true
  }
}

export default meta
