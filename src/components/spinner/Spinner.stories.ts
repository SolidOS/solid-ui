import { html } from 'lit'

import './Spinner'

const meta = {
  title: 'Basic UI/Spinner',
  args: {
    label: 'Loading'
  },
  argTypes: {
    label: { control: 'text' }
  },
  render ({ label }: { label: string }) {
    return html`<solid-ui-spinner label=${label}></solid-ui-spinner>`
  }
} as const

export const Primary = {}

export default meta
