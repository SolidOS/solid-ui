import { html } from 'lit'
import { showDialog } from '@/lib/dialogs'

import MessageDialog from './MessageDialog'

const meta = {
  title: 'Advanced/Message Dialog',
  args: {
    title: 'Changes saved',
    message: 'Your changes were saved successfully.'
  },
  argTypes: {
    title: { control: 'text' },
    message: { control: 'text' }
  },
  render ({ title, message }: { title: string, message: string }) {
    return html`
      <solid-ui-button
        @click=${() => showDialog(MessageDialog, { props: { title, message } })}
      >
        Open Message Dialog
      </solid-ui-button>
    `
  }
} as const

export const Primary = {}

export default meta
