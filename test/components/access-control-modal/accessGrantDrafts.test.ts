import { describe, expect, it } from 'vitest'
import { Authenticated, Public, type AccessMode } from 'solid-logic'
import type { AccessAuthorization } from '../../../src/components/access-control-modal/types'
import {
  getAccessGrantId,
  getAccessGrantIds,
  getChangedAccessGrants,
  getMixedPermissionsMessage,
  getSharedAuthorization,
  getAuthenticatedAccessRole,
  getGeneralAccessEntries,
  getPublicAccessRole,
  createAccessGrantDrafts,
  stagePendingAccessGrant,
  validateAccessGrantScopes
} from '../../../src/components/access-control-modal/accessGrantDrafts'

describe('access-control grant drafts', () => {
  it('explains mixed permissions accurately based on whether conditions are present', () => {
    expect(getMixedPermissionsMessage()).toBe(
      'This access has different permission rules that cannot be changed here.'
    )
    expect(getMixedPermissionsMessage([{
      agent: [],
      agentClass: [],
      agentGroup: [],
      origin: [],
      mode: ['Read'],
      condition: [{ id: 'condition', blankNode: false, properties: {} }]
    }])).toBe('This access has conditional permissions. Please update it in the app that created them.')
  })

  it('displays equivalent unconditional folder and contents grants together without merging conditions', () => {
    const folder = 'https://example.com/folder/'
    const grant: AccessAuthorization = {
      agent: [],
      agentClass: [Public.iri],
      agentGroup: [],
      origin: [],
      mode: ['Read'],
      accessTo: [folder],
      default: []
    }
    const contents = { ...grant, accessTo: [], default: [folder] }
    expect(getGeneralAccessEntries([grant, contents], Public.iri, folder)).toEqual([
      expect.objectContaining({
        id: `${Public.iri}:folder+contents`,
        scope: 'folder+contents',
        role: 'Viewer',
        authorizations: [grant, contents]
      })
    ])
    expect(getGeneralAccessEntries([
      grant,
      { ...contents, condition: [{ id: 'condition', blankNode: false, properties: {} }] }
    ], Public.iri, folder)).toEqual([
      expect.objectContaining({ id: `${Public.iri}:folder`, scope: 'folder', role: 'Viewer' }),
      expect.objectContaining({ id: `${Public.iri}:contents`, scope: 'contents', role: 'Mixed permissions' })
    ])
  })

  it('groups matching recipients without exposing their distinct conditions or unioning modes', () => {
    const source = (id: string, mode: AccessMode[], agents: string[]) => ({
      id,
      mode,
      agent: agents,
      agentClass: [],
      agentGroup: [],
      origin: [],
      condition: [{ id: `${id}-condition`, blankNode: false, properties: {} }]
    })
    const alice = 'https://alice.example/profile#me'
    const bob = 'https://bob.example/profile#me'
    const rules = [source('first', ['Read'], [alice, bob]), source('second', ['Read', 'Write'], [alice])]
    const drafts = createAccessGrantDrafts(rules)
    expect(drafts).toHaveLength(2)
    expect(drafts.find(draft => draft.subjects.some(subject => subject.iri === alice))?.role).toBe('Mixed permissions')
    expect(drafts.find(draft => draft.subjects.some(subject => subject.iri === bob))?.role).toBe('Viewer')
    expect(getChangedAccessGrants(drafts)).toEqual([])
    expect(rules[0].agent).toEqual([alice, bob])
  })

  it('keeps independently governed folder and contents roles separate without duplicate condition rows', () => {
    const folder = 'https://example.com/folder/'
    const alice = 'https://alice.example/profile#me'
    const source = (id: string, modes: AccessMode[], contents: boolean): AccessAuthorization => ({
      id,
      agent: [alice],
      agentClass: [],
      agentGroup: [],
      origin: [],
      mode: modes,
      accessTo: [folder],
      default: contents ? [folder] : []
    })
    const drafts = createAccessGrantDrafts([
      source('both', ['Read'], true), source('folder-extra', ['Read', 'Write'], false)
    ], { resource: folder })
    expect(drafts.map(draft => [draft.scope, draft.role])).toEqual([
      ['folder', 'Mixed permissions'], ['contents', 'Viewer']
    ])
    expect(validateAccessGrantScopes(drafts.map(draft => ({ ...draft, role: 'Appender' })))).toBeUndefined()
    expect(getChangedAccessGrants(drafts)).toEqual([])
  })

  it('stages complementary scopes without mutating grouped subjects and rejects a third row', () => {
    const alice = 'https://alice.example/profile#me'
    const bob = 'https://bob.example/profile#me'
    const drafts = createAccessGrantDrafts([{
      agent: [alice, bob],
      agentClass: [],
      agentGroup: [],
      origin: [],
      mode: ['Read'],
      accessTo: ['https://example.com/folder/'],
      default: ['https://example.com/folder/']
    }], { resource: 'https://example.com/folder/' })
    const addition = { subjectType: 'agent' as const, subjectValue: alice, label: 'Alice', role: 'Viewer' as const }
    const result = stagePendingAccessGrant(drafts, [], addition, true, 'split')
    if ('error' in result) throw new Error(result.error.message)
    expect(drafts[0].subjects).toHaveLength(2)
    expect(result.drafts.map(draft => [draft.subjects.map(subject => subject.iri), draft.scope])).toEqual([
      [[bob], 'folder+contents'], [[alice], 'folder']
    ])
    expect(result.pending[0].scope).toBe('contents')
    expect(stagePendingAccessGrant(result.drafts, result.pending, addition, true, 'third')).toMatchObject({
      error: { message: 'Alice already has access.' }
    })
  })

  it.each([
    ['conditional', {
      role: 'Viewer' as const,
      authorizations: [{
        agent: ['https://alice.example/profile#me'],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read'] as AccessMode[],
        condition: [{ id: 'condition', blankNode: false, properties: {} }]
      }]
    }],
    ['mixed-permission', {
      role: 'Mixed permissions' as const,
      authorizations: [{
        agent: ['https://alice.example/profile#me'],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read'] as AccessMode[]
      }, {
        agent: ['https://alice.example/profile#me'],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read', 'Write'] as AccessMode[]
      }]
    }]
  ])('rejects re-adding a recipient with a %s combined draft', (_kind, details) => {
    const alice = 'https://alice.example/profile#me'
    const draft = {
      id: 'existing',
      authorization: {
        agent: [alice],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read'] as AccessMode[]
      },
      subjects: [{ type: 'agent' as const, iri: alice }],
      subjectLabel: 'Alice',
      initialRole: details.role,
      initialScope: 'folder+contents' as const,
      scope: 'folder+contents' as const,
      ...details
    }
    const pending = [{
      subjectType: 'agent' as const,
      subjectValue: 'https://bob.example/profile#me',
      role: 'Viewer' as const,
      label: 'Bob'
    }]
    const addition = {
      subjectType: 'agent' as const,
      subjectValue: alice,
      role: 'Editor' as const,
      label: 'Alice'
    }

    const result = stagePendingAccessGrant([draft], pending, addition, true, 'split')

    expect(result).toEqual({
      error: {
        action: 'input',
        targetUri: alice,
        label: 'Alice',
        message: details.role === 'Mixed permissions'
          ? 'This access has different permission rules that cannot be changed here.'
          : 'This access has conditional permissions. Please update it in the app that created them.'
      }
    })
    expect([draft]).toEqual([expect.objectContaining({
      scope: 'folder+contents',
      subjects: [{ type: 'agent', iri: alice }]
    })])
    expect(pending).toHaveLength(1)
  })

  it.each([
    ['conditional', 'folder'],
    ['conditional', 'contents'],
    ['mixed-permission', 'folder'],
    ['mixed-permission', 'contents']
  ] as const)('stages complementary access beside a %s %s draft without changing its rules', (kind, scope) => {
    const folder = 'https://example.com/folder/'
    const alice = 'https://alice.example/profile#me'
    const authorization: AccessAuthorization = {
      id: 'existing',
      agent: [alice],
      agentClass: [],
      agentGroup: [],
      origin: [],
      mode: ['Read'],
      accessTo: scope === 'folder' ? [folder] : [],
      default: scope === 'contents' ? [folder] : [],
      ...(kind === 'conditional'
        ? { condition: [{ id: 'condition', blankNode: false, properties: {} }] }
        : {})
    }
    const drafts = createAccessGrantDrafts(kind === 'conditional'
      ? [authorization]
      : [authorization, { ...authorization, id: 'other', mode: ['Append'] }],
    { resource: folder })
    const before = structuredClone(drafts)
    const addition = { subjectType: 'agent' as const, subjectValue: alice, role: 'Editor' as const, label: 'Alice' }
    const result = stagePendingAccessGrant(drafts, [], addition, true, 'split')

    expect(result).toEqual({
      drafts: before,
      pending: [{ ...addition, scope: scope === 'contents' ? 'folder' : 'contents' }]
    })
    expect(drafts).toEqual(before)
    expect(addition).not.toHaveProperty('scope')
    if ('error' in result) throw new Error(result.error.message)
    expect(stagePendingAccessGrant(result.drafts, result.pending, addition, true, 'third')).toHaveProperty('error')
  })

  it('rejects a basic-mode re-add for an overlapping conditional draft', () => {
    const alice = 'https://alice.example/profile#me'
    const draft = {
      id: 'existing',
      authorization: {
        agent: [alice],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read'] as AccessMode[]
      },
      authorizations: [{
        agent: [alice],
        agentClass: [],
        agentGroup: [],
        origin: [],
        mode: ['Read'] as AccessMode[],
        condition: [{ id: 'condition', blankNode: false, properties: {} }]
      }],
      subjects: [{ type: 'agent' as const, iri: alice }],
      role: 'Viewer' as const,
      initialRole: 'Viewer' as const,
      subjectLabel: 'Alice',
      scope: 'folder+contents' as const,
      initialScope: 'folder+contents' as const
    }

    expect(stagePendingAccessGrant([draft], [], {
      subjectType: 'agent',
      subjectValue: alice,
      role: 'Viewer',
      label: 'Alice'
    }, false, 'split')).toMatchObject({
      error: {
        message: 'This access has conditional permissions. Please update it in the app that created them.'
      }
    })
  })

  it('preserves complementary pending grants when adding or replacing a basic-mode recipient', () => {
    const alice = { subjectType: 'agent' as const, subjectValue: 'https://alice.example/profile#me', label: 'Alice', role: 'Viewer' as const }
    const bob = { ...alice, subjectValue: 'https://bob.example/profile#me', label: 'Bob' }
    const pending = [{ ...alice, scope: 'folder' as const }, { ...alice, scope: 'contents' as const }]
    const result = stagePendingAccessGrant([], pending, bob, false, 'unused')
    if ('error' in result) throw new Error(result.error.message)
    expect(result.pending).toEqual([...pending, bob])
    const replacement = stagePendingAccessGrant([], result.pending, { ...alice, role: 'Editor', scope: 'folder' }, false, 'unused')
    if ('error' in replacement) throw new Error(replacement.error.message)
    expect(replacement.pending).toEqual([{ ...pending[0], role: 'Editor' }, pending[1], bob])
  })

  it('removes general access classes without mutating the authorization', () => {
    const authorization: AccessAuthorization = {
      agent: ['https://alice.example/profile#me'],
      agentGroup: [],
      agentClass: [Authenticated.iri, 'https://example/team', Public.iri],
      origin: [],
      mode: ['Read'] as const
    }

    expect(getSharedAuthorization(authorization)).toEqual({
      ...authorization,
      agentClass: ['https://example/team']
    })
    expect(authorization.agentClass).toEqual([Authenticated.iri, 'https://example/team', Public.iri])
  })

  it('creates the same stable grant id regardless of subject ordering', () => {
    const first: AccessAuthorization = {
      agent: ['https://alice.example/profile#me', 'https://bob.example/profile#me'],
      agentGroup: ['https://example/group', 'https://example/other-group'],
      agentClass: [],
      origin: ['https://example.test', 'https://other.example.test'],
      mode: ['Read'] as AccessMode[]
    }
    const second = {
      ...first,
      agent: [...first.agent].reverse(),
      agentGroup: [...first.agentGroup].reverse(),
      origin: [...first.origin].reverse()
    }

    expect(getAccessGrantId(first)).toBe(getAccessGrantId(second))
  })

  it('gives duplicate shared authorizations distinct ids', () => {
    const authorization: AccessAuthorization = {
      agent: ['https://alice.example/profile#me'],
      agentGroup: [],
      agentClass: [Authenticated.iri, Public.iri],
      origin: [],
      mode: ['Read'] as AccessMode[]
    }

    expect(getAccessGrantIds([authorization, { ...authorization, mode: ['Write'] }])).toEqual([
      'agent:https://alice.example/profile#me',
      'agent:https://alice.example/profile#me#1'
    ])
  })

  it('uses authorization ids instead of subject order for draft identity', () => {
    const first: AccessAuthorization = {
      id: 'https://example.com/.acl#authorization-1',
      agent: ['https://alice.example/profile#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read'] as AccessMode[]
    }
    const second = { ...first, id: 'https://example.com/.acl#authorization-2', mode: ['Write'] as AccessMode[] }

    expect(getAccessGrantIds([second, first])).toEqual([second.id, first.id])
  })

  it('aggregates modes from all matching general-access authorizations', () => {
    const authorizations: AccessAuthorization[] = [
      {
        id: 'auth-read',
        agent: [],
        agentGroup: [],
        agentClass: [Authenticated.iri],
        origin: [],
        mode: ['Read'] as AccessMode[]
      },
      {
        id: 'auth-write',
        agent: [],
        agentGroup: [],
        agentClass: [Authenticated.iri],
        origin: [],
        mode: ['Write'] as AccessMode[]
      },
      {
        id: 'public-read',
        agent: [],
        agentGroup: [],
        agentClass: [Public.iri],
        origin: [],
        mode: ['Read'] as AccessMode[]
      }
    ]

    expect(getAuthenticatedAccessRole(authorizations)).toBe('Editor')
    expect(getPublicAccessRole(authorizations)).toBe('Viewer')
  })

  it('returns only changed drafts with real shared subjects', () => {
    const changed = {
      id: 'agent:https://alice.example/profile#me',
      authorization: {
        agent: ['https://alice.example/profile#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read'] as AccessMode[]
      },
      role: 'Editor' as const,
      initialRole: 'Viewer' as const,
      subjectLabel: 'Alice',
      subjects: [{ type: 'agent' as const, iri: 'https://alice.example/profile#me' }]
    }
    const unchanged = { ...changed, id: 'unchanged', role: 'Viewer' as const }
    const generalOnly = { ...changed, id: 'general', subjects: [], role: 'Owner' as const }

    expect(getChangedAccessGrants([unchanged, generalOnly, changed])).toEqual([{
      authorization: changed.authorization,
      subjects: changed.subjects,
      role: 'Editor'
    }])
  })

  it('ignores a staged grant returned to No Access', () => {
    const stagedGrant = {
      id: 'agent:https://alice.example/profile#me',
      authorization: {
        agent: ['https://alice.example/profile#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: [] as AccessMode[]
      },
      role: 'No Access' as const,
      initialRole: 'No Access' as const,
      initialScope: undefined,
      scope: 'folder' as const,
      subjectLabel: 'Alice',
      subjects: [{ type: 'agent' as const, iri: 'https://alice.example/profile#me' }]
    }

    expect(getChangedAccessGrants([stagedGrant])).toEqual([])
  })
})
