import { html } from 'lit'
import { showDialog } from '@/lib/dialogs'
import type { ACLContext, Authorization } from 'solid-logic'

import AccessControlModal from './AccessControlModal'

const resourceAccessGrants = [
  {
    id: 'alice',
    blankNode: false,
    condition: [],
    agent: ['https://example.com/alice#me'],
    agentGroup: [],
    agentClass: [],
    origin: [],
    mode: ['Read', 'Write'],
    accessTo: [],
    default: []
  },
  {
    id: 'authenticated',
    blankNode: false,
    condition: [],
    agent: [],
    agentGroup: [],
    agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
    origin: [],
    mode: ['Read'],
    accessTo: [],
    default: []
  },
  {
    id: 'agent',
    blankNode: false,
    condition: [],
    agent: [],
    agentGroup: [],
    agentClass: ['http://www.w3.org/ns/auth/acl#Agent'],
    origin: [],
    mode: [],
    accessTo: [],
    default: []
  }
] as Authorization[]

const meta = {
  title: 'Solid/Access Control Modal',
  args: {
    layout: 'desktop'
  },
  argTypes: {
    layout: {
      control: 'inline-radio',
      options: ['desktop', 'mobile']
    }
  },
  render ({ layout }: { layout: 'desktop' | 'mobile' }) {
    return html`
      <solid-ui-button
        @click=${() => {
          const modal = showDialog(AccessControlModal, {
            props: {
              accessGrants: resourceAccessGrants,
              layout
            }
          })
          const previewState = modal as unknown as {
            accessContext: ACLContext
            accessContextLoading: boolean
            accessContextSubjectUri: undefined
          }
          previewState.accessContext = {
            resource: 'https://example.com/resource.ttl',
            defaultACLResource: 'https://example.com/resource.ttl',
            effectiveACLResource: 'https://example.com/resource.ttl',
            inherited: false,
            authorizations: resourceAccessGrants,
            conditions: [],
            dataset: {}
          } as unknown as ACLContext
          previewState.accessContextLoading = false
          previewState.accessContextSubjectUri = undefined
          modal.requestUpdate()
        }}
      >
        Open Access Control
      </solid-ui-button>
    `
  }
} as const

export const Primary = {}

export default meta
