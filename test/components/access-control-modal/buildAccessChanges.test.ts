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
      {
        subject: { type: 'origin', iri: 'https://example.test' },
        role: 'No Access',
        label: 'example.test'
      },
      generalAccessChange,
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

  it('reconciles an overlapping pending replacement with an existing change', () => {
    const subject = { type: 'agent' as const, iri: 'https://alice.example/profile#me' }
    expect(buildAccessChanges({
      pendingAccessGrants: [{ subjectType: 'agent', subjectValue: subject.iri, role: 'Viewer', label: 'Alice' }],
      generalAccessChanges: [],
      changedAccessGrants: [{
        authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read', 'Write', 'Control'] as AccessMode[] },
        subjects: [subject],
        role: 'No Access',
        scope: 'folder+contents',
        initialScope: 'folder+contents'
      }]
    })).toEqual([{
      subject,
      role: 'Viewer',
      label: 'Alice',
      scope: undefined,
      previousScope: 'folder+contents'
    }])
  })

  it('reconciles a pending owner replacement without retaining a revoke', () => {
    const subject = { type: 'agent' as const, iri: 'https://alice.example/profile#me' }
    expect(buildAccessChanges({
      pendingAccessGrants: [{ subjectType: 'agent', subjectValue: subject.iri, role: 'Owner', label: 'Alice' }],
      generalAccessChanges: [],
      changedAccessGrants: [{
        authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: [] as AccessMode[] },
        subjects: [subject],
        role: 'No Access',
        scope: 'folder+contents',
        initialScope: 'folder+contents'
      }]
    })).toEqual([{
      subject,
      role: 'Owner',
      label: 'Alice',
      scope: undefined,
      previousScope: 'folder+contents'
    }])
  })

  it('reconciles a staged owner replacement with the existing change', () => {
    const subject = { type: 'agent' as const, iri: 'https://alice.example/profile#me' }
    expect(buildAccessChanges({
      pendingAccessGrants: [],
      generalAccessChanges: [],
      changedAccessGrants: [{
        authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read', 'Write', 'Control'] as AccessMode[] },
        subjects: [subject],
        role: 'No Access',
        scope: 'folder+contents',
        initialScope: 'folder+contents'
      }, {
        authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: [] as AccessMode[] },
        subjects: [subject],
        role: 'Owner',
        scope: 'folder+contents',
        initialScope: undefined,
        initialRole: 'No Access'
      }]
    })).toEqual([{
      subject,
      role: 'Owner',
      label: 'profile',
      scope: 'folder+contents',
      previousScope: 'folder+contents',
      authorizationIds: undefined
    }])
  })

  it('orders all grouped revocations before scope expansions', () => {
    const subjects = ['alice', 'bob'].map(name => ({ type: 'agent' as const, iri: `https://${name}.example/profile#me` }))
    const authorization = { agent: subjects.map(subject => subject.iri), agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[] }
    const changes = buildAccessChanges({
      pendingAccessGrants: [],
      generalAccessChanges: [],
      changedAccessGrants: [
        { authorization, subjects, role: 'Editor', scope: 'folder+contents', initialScope: 'contents' },
        { authorization, subjects, role: 'No Access', scope: 'folder', initialScope: 'folder' }
      ]
    })
    expect(changes.map(change => [change.subject.iri, change.role])).toEqual([
      [subjects[0].iri, 'No Access'],
      [subjects[1].iri, 'No Access'],
      [subjects[0].iri, 'Editor'],
      [subjects[1].iri, 'Editor']
    ])
  })

  it('orders general and pending revocations before all grants', () => {
    const change = (iri: string, role: 'Viewer' | 'No Access') => ({
      subject: { type: 'agentClass' as const, iri },
      role,
      label: iri
    })
    const changes = buildAccessChanges({
      generalAccessChanges: [change('grant', 'Viewer'), change('revoke', 'No Access')],
      changedAccessGrants: [],
      pendingAccessGrants: [
        { subjectType: 'agent', subjectValue: 'pending', role: 'No Access', label: 'pending' }
      ]
    })
    expect(changes.map(item => item.subject.iri)).toEqual(['revoke', 'pending', 'grant'])
  })
})
