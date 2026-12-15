import { html } from 'lit'
import { showDialog } from '@/lib/dialogs'

import AdvancedSharingExitConfirmation from './AdvancedSharingExitConfirmation'

const meta = {
  title: 'Advanced/Advanced Sharing Exit Confirmation',
  render: () => html`
    <solid-ui-button
      @click=${() => showDialog(AdvancedSharingExitConfirmation)}
    >
      Open Confirmation
    </solid-ui-button>
  `
} as const

export const Primary = {}

export default meta
