import { html } from 'lit'
import { showDialog } from '@/lib/dialogs'
import { solidLogicSingleton, type ACLContext, type Authorization } from 'solid-logic'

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
    agentClass: ['http://xmlns.com/foaf/0.1/Agent'],
    origin: [],
    mode: [],
    accessTo: [],
    default: []
  }
] as Authorization[]

const previewSubjectUri = 'https://example.com/resource.ttl'
const previewAccessContext = {
  resource: previewSubjectUri,
  defaultACLResource: previewSubjectUri,
  effectiveACLResource: previewSubjectUri,
  inherited: false,
  authorizations: resourceAccessGrants,
  conditions: [],
  dataset: {}
} as unknown as ACLContext

const previewPlan = {
  target: `${previewSubjectUri}.acl`,
  deletes: [],
  inserts: []
} as Parameters<typeof solidLogicSingleton.acl.applyPlan>[0]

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
          solidLogicSingleton.acl.findEffectiveAcl = async () => previewAccessContext
          solidLogicSingleton.acl.findAccessGrants = async () => resourceAccessGrants
          solidLogicSingleton.acl.isProtectedResource = () => false
          solidLogicSingleton.acl.planGrant = async () => previewPlan
          solidLogicSingleton.acl.planRevoke = async () => previewPlan
          solidLogicSingleton.acl.applyPlan = async () => new Response(null, { status: 200 })

          showDialog(AccessControlModal, {
            props: {
              accessGrants: resourceAccessGrants,
              subjectUri: previewSubjectUri,
              layout
            }
          })
        }}
      >
        Open Access Control
      </solid-ui-button>
    `
  }
} as const

export const Primary = {}

export default meta
