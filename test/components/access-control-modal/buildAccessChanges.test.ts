import { describe, expect, it } from 'vitest'
import type { AccessMode } from 'solid-logic'
import { buildAccessChanges } from '../../../src/components/access-control-modal/buildAccessChanges'

describe('buildAccessChanges', () => {
  it('applies existing changes before potentially overlapping pending additions', () => {
    const pendingAccessGrant = {
      subjectType: 'agent' as const,
      subjectValue: 'https://alice.example/profile#me',
      role: 'Editor' as const,
      label: 'Alice'
    }
    const generalAccessChange = {
      subject: { type: 'agentClass' as const, iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' },
      role: 'Viewer' as const,
      label: 'Authenticated users'
    }
    const changedAccessGrant = {
      authorization: {
        agent: [],
        agentGroup: [],
        agentClass: [],
        origin: ['https://example.test'],
        mode: ['Read'] as AccessMode[]
      },
      subjects: [{ type: 'origin' as const, iri: 'https://example.test' }],
      role: 'No Access' as const
    }

    expect(buildAccessChanges({
      pendingAccessGrants: [pendingAccessGrant],
      generalAccessChanges: [generalAccessChange],
      changedAccessGrants: [changedAccessGrant]
    })).toEqual([
      generalAccessChange,
      {
        subject: { type: 'origin', iri: 'https://example.test' },
        role: 'No Access',
        label: 'example.test'
      },
      {
        subject: { type: 'agent', iri: 'https://alice.example/profile#me' },
        role: 'Editor',
        label: 'Alice'
      }
    ])
  })

  it('keeps separate changes for the same subject when their scopes differ', () => {
    const subject = { type: 'agent' as const, iri: 'https://alice.example/profile#me' }

    expect(buildAccessChanges({
      pendingAccessGrants: [],
      generalAccessChanges: [],
      changedAccessGrants: [
        {
          authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[] },
          subjects: [subject],
          role: 'Editor',
          scope: 'folder+contents',
          initialScope: 'contents'
        },
        {
          authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[] },
          subjects: [subject],
          role: 'No Access',
          scope: 'folder',
          initialScope: 'folder'
        }
      ]
    })).toEqual([
      {
        subject,
        role: 'No Access',
        label: 'profile',
        scope: 'folder',
        previousScope: 'folder'
      },
      {
        subject,
        role: 'Editor',
        label: 'profile',
        scope: 'folder+contents',
        previousScope: 'contents'
      }
    ])
  })
})
