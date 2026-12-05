// @vitest-environment jsdom

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sym } from 'rdflib'
import type { AccessMode, AccessRole } from 'solid-logic'
import { isAbsoluteHttpUri, isOriginUrl } from '../../src/components/access-control-modal/helpers'
import type AccessControlModal from '../../src/components/access-control-modal/AccessControlModal'
import type AccessControlSharedAccess from '../../src/components/access-control-modal/AccessControlSharedAccess'
import type AccessControlAddAccess from '../../src/components/access-control-modal/AccessControlAddAccess'
import type AccessControlGeneralAccess from '../../src/components/access-control-modal/AccessControlGeneralAccess'
import '../../src/components/dialogs-root'

const planGrant = vi.fn()
const planGrantContainer = vi.fn()
const planGrantContainerContents = vi.fn()
const planGrantContainerAndContents = vi.fn()
const planChangeContainerAccess = vi.fn()
const planSwapContainerAccess = vi.fn()
const planRevoke = vi.fn()
const planRevokeContainer = vi.fn()
const planRevokeContainerContents = vi.fn()
const planPublicRead = vi.fn()
const applyPlan = vi.fn()
const classifyAccessControlSubject = vi.fn()
const findAccessGrants = vi.fn()
const findEffectiveAcl = vi.fn()
const resetToDefault = vi.fn()
const isProtectedResource = vi.fn()
const isStorageRoot = vi.fn()
const currentUser = vi.fn()
const findStorage = vi.fn()
const load = vi.fn()
let getGeneralAccessEntries: typeof import('../../src/components/access-control-modal/accessGrantDrafts').getGeneralAccessEntries
let buildAccessChanges: typeof import('../../src/components/access-control-modal/buildAccessChanges').buildAccessChanges

function addExistingOwner (element: any) {
  const iri = 'https://example.com/owner#me'
  element.accessGrantDrafts = [...element.accessGrantDrafts, {
    id: `agent:${iri}`,
    authorization: { agent: [iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read', 'Write', 'Control'] },
    role: 'Owner',
    initialRole: 'Owner',
    subjectLabel: 'Owner',
    subjects: [{ type: 'agent', iri }]
  }]
}

vi.mock('@/components/combobox', () => ({
  defineAsyncComboboxOptionsProvider: <T>(provider: T) => provider
}))

vi.mock('@/components/combobox-option', () => ({}))

vi.mock('solid-logic', async (importOriginal) => {
  const actual = await importOriginal<typeof import('solid-logic')>()

  return {
    ...actual,
    solidLogicSingleton: {
      ...actual.solidLogicSingleton,
      acl: {
        ...actual.solidLogicSingleton.acl,
        classifyAccessControlSubject,
        planGrant,
        planGrantContainer,
        planGrantContainerContents,
        planGrantContainerAndContents,
        planChangeContainerAccess,
        planSwapContainerAccess,
        planPublicRead,
        planRevoke,
        planRevokeContainer,
        planRevokeContainerContents,
        applyPlan,
        findAccessGrants,
        findEffectiveAcl,
        resetToDefault,
        isProtectedResource
      },
      store: {
        ...actual.solidLogicSingleton.store,
        fetcher: {
          ...actual.solidLogicSingleton.store.fetcher,
          load
        }
      },
      resource: {
        ...actual.solidLogicSingleton.resource,
        isWebId: vi.fn(() => true),
        isStorageRoot
      },
      authn: {
        ...actual.solidLogicSingleton.authn,
        currentUser
      },
      profile: {
        ...actual.solidLogicSingleton.profile,
        findStorage
      }
    }
  }
})

describe('AccessControlModal submit', () => {
  beforeEach(async () => {
    planGrant.mockReset()
    planGrantContainer.mockReset()
    planGrantContainerContents.mockReset()
    planGrantContainerAndContents.mockReset()
    planChangeContainerAccess.mockReset()
    planSwapContainerAccess.mockReset()
    planRevoke.mockReset()
    planRevokeContainer.mockReset()
    planRevokeContainerContents.mockReset()
    planPublicRead.mockReset()
    applyPlan.mockReset()
    classifyAccessControlSubject.mockReset()
    findAccessGrants.mockReset()
    findEffectiveAcl.mockReset()
    resetToDefault.mockReset()
    isProtectedResource.mockReset()
    isStorageRoot.mockReset()
    currentUser.mockReset()
    findStorage.mockReset()
    load.mockReset()
    classifyAccessControlSubject.mockImplementation(async (principal: string) => ({
      kind: 'agent' as const,
      subjectValue: principal
    }))
    planGrant.mockResolvedValue({ target: 'https://example.com/resource.ttl.acl', deletes: [], inserts: [] })
    planGrantContainer.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planGrantContainerContents.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planGrantContainerAndContents.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planChangeContainerAccess.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planSwapContainerAccess.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planRevokeContainerContents.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planRevokeContainer.mockResolvedValue({ target: 'https://example.com/container/.acl', deletes: [], inserts: [] })
    planPublicRead.mockResolvedValue({ target: 'https://example.com/resource.ttl.acl', deletes: [], inserts: [] })
    applyPlan.mockResolvedValue(new Response('ok', { status: 200 }))
    findAccessGrants.mockResolvedValue([])
    findEffectiveAcl.mockResolvedValue({
      inherited: true,
      authorizations: [{
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read', 'Write', 'Control']
      }]
    })

    resetToDefault.mockResolvedValue(new Response(null, { status: 204 }))
    isProtectedResource.mockReturnValue(false)
    load.mockResolvedValue(undefined)
    await import('../../src/components/access-control-modal/AccessControlModal')
    await import('../../src/components/access-control-modal/AccessControlErrors')
    getGeneralAccessEntries = (await import('../../src/components/access-control-modal/accessGrantDrafts')).getGeneralAccessEntries
    buildAccessChanges = (await import('../../src/components/access-control-modal/buildAccessChanges')).buildAccessChanges
  })

  describe('general access entries', () => {
    const resource = 'https://example.com/container/'
    const publicIri = 'http://xmlns.com/foaf/0.1/Agent'

    it('preserves a combined grant and additional folder grant', () => {
      const entries = getGeneralAccessEntries([
        {
          agent: [],
          agentGroup: [],
          agentClass: [publicIri],
          origin: [],
          mode: ['Read'],
          accessTo: [resource],
          default: [resource],
          condition: []
        },
        {
          agent: [],
          agentGroup: [],
          agentClass: [publicIri],
          origin: [],
          mode: ['Read', 'Write'],
          accessTo: [resource],
          default: [],
          condition: []
        }
      ], publicIri, resource)

      expect(entries).toEqual([
        expect.objectContaining({ scope: 'folder+contents', role: 'Viewer' }),
        expect.objectContaining({ scope: 'folder', role: 'Editor' })
      ])
    })

    it('aggregates authorizations in the same scope when conditions or roles differ', () => {
      const entries = getGeneralAccessEntries([
        {
          agent: [],
          agentGroup: [],
          agentClass: [publicIri],
          origin: [],
          mode: ['Read'],
          accessTo: [resource],
          default: [],
          condition: [{
            id: 'condition-1',
            blankNode: false,
            properties: {}
          }]
        },
        {
          agent: [],
          agentGroup: [],
          agentClass: [publicIri],
          origin: [],
          mode: ['Read', 'Write'],
          accessTo: [resource],
          default: [],
          condition: []
        }
      ], publicIri, resource)

      expect(entries).toEqual([
        expect.objectContaining({ scope: 'folder', role: 'Mixed permissions' }),
        expect.objectContaining({ scope: 'contents', role: 'No Access' })
      ])
    })

    it('shows scopes for individually scoped general-access grants', async () => {
      const element = document.createElement('solid-ui-access-control-modal') as any
      element.subjectUri = resource
      element.accessGrants = [
        {
          agent: [],
          agentGroup: [],
          agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
          origin: [],
          mode: ['Read'],
          accessTo: [resource],
          default: []
        },
        {
          agent: [],
          agentGroup: [],
          agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
          origin: [],
          mode: ['Read', 'Write'],
          accessTo: [],
          default: [resource]
        }
      ]
      element.accessContext = { inherited: false }

      element.refreshScopedAccessGrantDrafts()

      expect(element.authenticatedAccessScope).toBe('folder+contents')
      expect(element.authenticatedAccessEntries).toEqual([
        expect.objectContaining({ scope: 'folder', role: 'Viewer' }),
        expect.objectContaining({ scope: 'contents', role: 'Editor' })
      ])
      expect(element.shouldShowContainerScope()).toBe(true)
    })

    it('does not treat unchanged duplicate or combined general-access rows as changes', async () => {
      const element = document.createElement('solid-ui-access-control-modal') as any
      element.subjectUri = resource
      element.authenticatedAccessEntriesInitial = [
        { id: 'viewer', scope: 'folder', role: 'Viewer' },
        { id: 'editor', scope: 'folder', role: 'Editor' }
      ]
      element.authenticatedAccessEntries = element.authenticatedAccessEntriesInitial.map((entry: object) => ({ ...entry }))
      element.publicAccessEntriesInitial = [
        { id: 'combined', scope: 'folder+contents', role: 'Viewer' },
        { id: 'narrow', scope: 'folder', role: 'Editor' }
      ]
      element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))

      expect(element.hasUnsavedChanges()).toBe(false)
      expect(element.getGeneralAccessChanges()).toEqual([])
    })

    it('does not revoke a narrower row when an unchanged broader row preserves its scope', () => {
      const element = document.createElement('solid-ui-access-control-modal') as any
      element.subjectUri = resource
      element.publicAccessEntriesInitial = [
        { id: 'combined', scope: 'folder+contents', role: 'Editor' },
        {
          id: 'narrow',
          scope: 'folder',
          role: 'Viewer',
          authorizations: [{
            id: 'narrow-authorization',
            agent: [],
            agentGroup: [],
            agentClass: ['http://xmlns.com/foaf/0.1/Agent'],
            origin: [],
            mode: ['Read'],
            accessTo: [resource],
            default: []
          }]
        }
      ]
      element.publicAccessEntries = [
        { id: 'combined', scope: 'folder+contents', role: 'Editor' },
        {
          ...element.publicAccessEntriesInitial[1],
          role: 'No Access'
        }
      ]

      expect(element.getGeneralAccessChanges()).toEqual([{
        subject: { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
        role: 'No Access',
        label: 'Public',
        scope: 'folder',
        previousScope: 'folder',
        authorizationIds: ['narrow-authorization']
      }])
    })

    it('revokes an initial scope removed by merging and narrowing a row before saving', () => {
      const element = document.createElement('solid-ui-access-control-modal') as any
      element.subjectUri = 'https://example.com/container/'
      element.publicAccessEntriesInitial = [
        {
          id: 'public:folder',
          scope: 'folder',
          role: 'Viewer',
          authorizations: [{ id: 'folder-auth' }]
        },
        {
          id: 'public:contents',
          scope: 'contents',
          role: 'Editor',
          authorizations: [{ id: 'contents-auth' }]
        }
      ]
      element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))

      element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
        detail: { variant: 'public', index: 0, scope: 'folder+contents' }
      }))
      element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
        detail: { variant: 'public', index: 0, scope: 'folder' }
      }))

      expect(element.getGeneralAccessChanges()).toEqual([{
        subject: { type: 'agentClass', iri: publicIri },
        role: 'No Access',
        label: 'Public',
        scope: 'contents',
        previousScope: 'contents',
        authorizationIds: ['contents-auth']
      }])
    })

    it('targets the original authorization when changing a General Access role', async () => {
      const element = document.createElement('solid-ui-access-control-modal') as any
      element.subjectUri = resource
      const initial = {
        id: 'public:folder',
        scope: 'folder',
        role: 'Viewer',
        authorizations: [{ id: 'folder-authorization' }]
      }
      element.publicAccessEntriesInitial = [initial]
      element.publicAccessEntries = [{ ...initial, role: 'Editor' }]
      addExistingOwner(element)

      await element.onSaveClick()

      expect(element.getGeneralAccessChanges()).toEqual([{
        subject: { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
        role: 'Editor',
        label: 'Public',
        scope: 'folder',
        previousScope: 'folder',
        authorizationIds: ['folder-authorization']
      }])
      expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(element.subjectUri, {
        type: 'agentClass',
        iri: 'http://xmlns.com/foaf/0.1/Agent'
      }, {
        previousScope: 'folder',
        scope: 'folder',
        modes: ['Read', 'Write'],
        revoke: false,
        authorizationIds: ['folder-authorization']
      })
    })
  })

  it('carries single-subject authorization identity into planner changes', () => {
    const subject = { type: 'agent' as const, iri: 'https://alice.example/profile#me' }
    const changes = buildAccessChanges({
      pendingAccessGrants: [],
      generalAccessChanges: [],
      changedAccessGrants: [{
        authorization: { agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] },
        authorizations: [{ id: 'folder-auth', agent: [subject.iri], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] }],
        subjects: [subject],
        role: 'Editor',
        scope: 'folder',
        initialScope: 'folder'
      }]
    })

    expect(changes).toEqual([expect.objectContaining({
      subject,
      role: 'Editor',
      scope: 'folder',
      previousScope: 'folder',
      authorizationIds: ['folder-auth']
    })])
  })

  it('renders mixed shared permissions as read-only and disables scope editing', async () => {
    const element = document.createElement('solid-ui-access-control-shared-access') as any
    const alice = 'https://alice.example/profile#me'
    const authorization = {
      id: 'alice-read',
      agent: [alice],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read'],
      condition: [{ id: 'condition', blankNode: false, properties: {} }]
    }
    element.showContainerScope = true
    element.accessGrantViewModels = [{
      id: 'alice-mixed',
      authorization,
      authorizations: [authorization, { ...authorization, id: 'alice-write', mode: ['Write'] }],
      role: 'Mixed permissions',
      initialRole: 'Mixed permissions',
      subjects: [{ type: 'agent', iri: alice }],
      scope: 'folder',
      initialScope: 'folder',
      subjectLabel: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete

    expect(element.shadowRoot.querySelector('.access-role-readonly')?.getAttribute('title'))
      .toBe('This access has conditional permissions. Please update it in the app that created them.')
    expect(element.shadowRoot.querySelector('.access-role-readonly .sr-only')?.textContent?.trim())
      .toBe('This access has conditional permissions. Please update it in the app that created them.')
    expect(element.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')).toBeNull()
    expect(element.shadowRoot.querySelector('solid-ui-combobox.access-scope-select').disabled).toBe(true)

    document.body.removeChild(element)
  })

  it('renders a conditional shared grant as read-only even with one role', async () => {
    const element = document.createElement('solid-ui-access-control-shared-access') as any
    const alice = 'https://alice.example/profile#me'
    const authorization = {
      id: 'alice-conditional-read',
      agent: [alice],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read'],
      condition: [{ id: 'condition', blankNode: false, properties: {} }]
    }
    element.showContainerScope = true
    element.accessGrantViewModels = [{
      id: 'alice-conditional',
      authorization,
      authorizations: [authorization],
      role: 'Viewer',
      initialRole: 'Viewer',
      subjects: [{ type: 'agent', iri: alice }],
      scope: 'folder',
      initialScope: 'folder',
      subjectLabel: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete

    expect(element.shadowRoot.querySelector('.access-role-readonly')?.getAttribute('title'))
      .toBe('This access has conditional permissions. Please update it in the app that created them.')
    expect(element.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')).toBeNull()
    expect(element.shadowRoot.querySelector('solid-ui-combobox.access-scope-select').disabled).toBe(true)

    document.body.removeChild(element)
  })

  it.each([
    { resource: 'https://example.com/resource.ttl', scope: undefined },
    { resource: 'https://example.com/folder/', scope: 'folder+contents' }
  ])('recognizes owner access in mixed-role drafts for $resource', async ({ resource, scope }) => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = resource
    element.accessContext = { inherited: false, authorizations: [] }
    element.accessGrantDrafts = [{
      id: 'mixed-owner',
      authorization: {
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read']
      },
      authorizations: [
        {
          agent: ['https://example.com/owner#me'],
          agentGroup: [],
          agentClass: [],
          origin: [],
          mode: ['Read', 'Write', 'Control'],
          accessTo: scope ? [resource] : undefined,
          default: scope ? [resource] : undefined
        },
        {
          agent: ['https://example.com/owner#me'],
          agentGroup: [],
          agentClass: [],
          origin: [],
          mode: ['Read'],
          accessTo: scope ? [resource] : undefined,
          default: scope ? [resource] : undefined
        }
      ],
      role: 'Mixed permissions',
      initialRole: 'Mixed permissions',
      subjectLabel: 'Owner',
      subjects: [{ type: 'agent', iri: 'https://example.com/owner#me' }],
      scope,
      initialScope: scope
    }]
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/new#me',
      role: 'Viewer',
      label: 'New user',
      scope
    }]

    await element.onSaveClick()

    expect(element.saveErrors).not.toContainEqual(expect.objectContaining({ action: 'validation' }))
    expect(applyPlan).toHaveBeenCalled()
  })

  it('recognizes unchanged authenticated mixed general-access entries from their owner grants', () => {
    const resource = 'https://example.com/folder/'
    const ownerAuthorization = {
      agent: [],
      agentGroup: [],
      agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
      origin: [],
      mode: ['Read', 'Write', 'Control'] as const,
      accessTo: [resource],
      default: [resource]
    }
    const viewerAuthorization = {
      ...ownerAuthorization,
      mode: ['Read'] as const
    }
    const entries = [
      {
        id: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent:folder',
        scope: 'folder' as const,
        role: 'Mixed permissions' as const,
        authorizations: [{ ...ownerAuthorization, default: [] }, { ...viewerAuthorization, default: [] }]
      },
      {
        id: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent:contents',
        scope: 'contents' as const,
        role: 'Mixed permissions' as const,
        authorizations: [{ ...ownerAuthorization, accessTo: [] }, { ...viewerAuthorization, accessTo: [] }]
      }
    ]
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = resource
    element.authenticatedAccessEntries = entries
    element.authenticatedAccessEntriesInitial = entries.map(entry => ({ ...entry }))
    element.accessGrantDrafts = []
    element.pendingAccessGrants = []

    expect(element.hasOwnerAccess).toBe(true)
  })

  describe('access-control URL predicates', () => {
    it.each([
      'http://example.com',
      'https://example.com/path',
      'https://example.com:8443/resource'
    ])('accepts an absolute HTTP URI: %s', value => {
      expect(isAbsoluteHttpUri(value)).toBe(true)
    })

    it.each([
      'example.com',
      '/relative/path',
      'mailto:alice@example.com',
      'not a URL'
    ])('rejects a non-absolute HTTP URI: %s', value => {
      expect(isAbsoluteHttpUri(value)).toBe(false)
    })

    it.each([
      'http://example.com',
      'https://example.com/',
      'https://example.com:8443'
    ])('recognizes an origin URL: %s', value => {
      expect(isOriginUrl(value)).toBe(true)
    })

    it.each([
      'https://example.com/path',
      'https://example.com?query=value',
      'https://user:password@example.com'
    ])('rejects a URL with non-origin components: %s', value => {
      expect(isOriginUrl(value)).toBe(false)
    })
  })

  it('forwards the error-state close event only once', async () => {
    const element = document.createElement('solid-ui-access-control-errors') as any
    element.errors = [{
      action: 'grant',
      targetUri: 'https://example.com/alice#me',
      label: 'Alice',
      role: 'Editor',
      message: 'Grant failed'
    }]
    const close = vi.fn()
    element.addEventListener('close', close)
    document.body.appendChild(element)
    await element.updateComplete

    const errorState = element.shadowRoot.querySelector('solid-ui-error-state')
    await errorState.updateComplete
    const closeButton = errorState.shadowRoot.querySelector('solid-ui-button.close-button')
    const innerButton = closeButton.shadowRoot.querySelector('button')
    innerButton.click()

    expect(close).toHaveBeenCalledTimes(1)
    document.body.removeChild(element)
  })

  it('queues a grant on submit without saving it', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = 'Editor'

    await element.onSubmit(new Event('submit'))

    expect(planGrant).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.pendingAccessGrants).toHaveLength(1)
    expect(element.principalInputValue).toBe('')
  })

  it('rejects an HTTP URL that cannot be classified', async () => {
    classifyAccessControlSubject.mockResolvedValueOnce(undefined)

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://unknown.example/resource'

    await element.onSubmit(new Event('submit'))

    expect(element.pendingAccessGrants).toEqual([])
    expect(element.inputError).toContain('Could not verify this access target')
  })

  it.each([
    ['app.example', 'https://app.example'],
    ['www.sharonstratsianis.com', 'https://www.sharonstratsianis.com']
  ])('queues a bare origin as %s', async (input, origin) => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = input

    await element.onSubmit(new Event('submit'))

    expect(classifyAccessControlSubject).not.toHaveBeenCalled()
    expect(element.pendingAccessGrants).toEqual([
      expect.objectContaining({
        subjectType: 'origin',
        subjectValue: origin
      })
    ])
  })

  it('keeps newer input when an async lookup resolves later', async () => {
    let resolveClassification!: (value: { kind: 'agent', subjectValue: string }) => void
    classifyAccessControlSubject.mockImplementationOnce(() => new Promise(resolve => {
      resolveClassification = resolve
    }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = 'Editor'

    const submitPromise = element.onSubmit(new Event('submit'))
    element.principalInputValue = 'https://bob.example.com/profile/card.ttl#me'
    resolveClassification({ kind: 'agent', subjectValue: 'https://alice.example.com/profile/card.ttl#me' })
    await submitPromise

    expect(element.principalInputValue).toBe('https://bob.example.com/profile/card.ttl#me')
    expect(element.pendingAccessGrants).toHaveLength(1)
  })

  it('does not show a stale validation error after newer input', async () => {
    let resolveClassification!: (value: undefined) => void
    classifyAccessControlSubject.mockImplementationOnce(() => new Promise(resolve => {
      resolveClassification = resolve
    }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://old.example.com/profile/card#me'

    const submitPromise = element.onSubmit(new Event('submit'))
    element.principalInputValue = 'https://new.example.com/profile/card#me'
    resolveClassification(undefined)
    await submitPromise

    expect(element.principalInputValue).toBe('https://new.example.com/profile/card#me')
    expect(element.inputError).toBe('')
  })

  it('does not clear a current validation error when an older lookup succeeds', async () => {
    let resolveOldLookup!: (value: { kind: 'agent', subjectValue: string }) => void
    classifyAccessControlSubject
      .mockImplementationOnce(() => new Promise(resolve => {
        resolveOldLookup = resolve
      }))
      .mockResolvedValueOnce(undefined)

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://old.example.com/profile/card#me'
    const oldSubmitPromise = element.onSubmit(new Event('submit'))

    element.principalInputValue = 'not-a-principal'
    await element.onSubmit(new Event('submit'))
    expect(element.inputError).toContain('Could not verify this access target')

    resolveOldLookup({
      kind: 'agent',
      subjectValue: 'https://old.example.com/profile/card#me'
    })
    await oldSubmitPromise

    expect(element.inputError).toContain('Could not verify this access target')
  })

  it('uses the fallback message when a related lookup throws without a message', async () => {
    load.mockRejectedValueOnce(new Error(''))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'

    await element.onSubmit(new Event('submit'))

    expect(element.inputError).toBe('Could not verify this access target')
  })

  it('shows a related lookup failure when adding an access target directly', async () => {
    load.mockRejectedValueOnce(new Error('related document failed'))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'

    await element.onSubmit(new Event('submit'))

    expect(element.inputError).toBe('related document failed')
  })

  it('keeps the selected role for a queued grant even if the mode changes later', async () => {
    let resolveClassification!: (value: { kind: 'agent', subjectValue: string }) => void
    classifyAccessControlSubject.mockImplementationOnce(() => new Promise(resolve => {
      resolveClassification = resolve
    }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = 'Editor'

    const submitPromise = element.onSubmit(new Event('submit'))
    element.addAccessRoleValue = 'Viewer'
    resolveClassification({ kind: 'agent', subjectValue: 'https://alice.example.com/profile/card.ttl#me' })
    await submitPromise

    expect(element.pendingAccessGrants).toEqual([
      expect.objectContaining({
        role: 'Editor'
      })
    ])
  })

  it('applies a grant plan and clears the loading state after save', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = 'Editor'

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenCalledTimes(1)
    expect(planGrant).toHaveBeenCalledWith(
      'https://example.com/resource.ttl',
      {
        type: 'agent',
        iri: 'https://alice.example.com/profile/card.ttl#me'
      },
      ['Read', 'Write']
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
    expect(element.submitting).toBe(false)
    expect(element.pendingAccessGrants).toEqual([])
  })

  it('shows an owner validation error and does not save when no owner is listed', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContext = { inherited: false, authorizations: [] }
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://alice.example.com/profile/card.ttl#me',
      role: 'Editor',
      label: 'Alice'
    }]

    await element.onSaveClick()

    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.saveErrors).toEqual([expect.objectContaining({
      action: 'validation',
      label: 'Owner',
      message: 'An owner or admin is required. Add or select one before saving.'
    })])
  })

  it.each(['Owner', 'Admin'])('allows saving when %s is listed', async role => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContext = { inherited: false, authorizations: [] }
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://alice.example.com/profile/card.ttl#me',
      role,
      label: 'Alice'
    }]

    await element.onSaveClick()

    expect(applyPlan).toHaveBeenCalledTimes(1)
    expect(element.saveErrors).toEqual([])
  })

  it('validates ownership after a pending overlapping replacement', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    addExistingOwner(element)
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/owner#me',
      role: 'Viewer',
      label: 'Owner'
    }]

    await element.onSaveClick()

    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.saveErrors).toEqual([expect.objectContaining({ action: 'validation' })])
  })

  it('reconciles an overlapping owner replacement before planning the save', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    addExistingOwner(element)
    element.accessGrantDrafts[0] = { ...element.accessGrantDrafts[0], role: 'No Access' }
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/owner#me',
      role: 'Owner',
      label: 'Owner'
    }]

    await element.onSaveClick()

    expect(planRevoke).not.toHaveBeenCalled()
    expect(planGrant).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/owner#me' },
      ['Read', 'Write', 'Control']
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it.each(['No Access', 'Viewer', 'Editor'])('blocks saving when the last owner is changed to %s', async role => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    addExistingOwner(element)
    element.accessContext = {
      inherited: false,
      authorizations: [element.accessGrantDrafts[0].authorization]
    }
    element.onAccessGrantRoleInput(new CustomEvent('access-grant-role-changed', {
      detail: { id: element.accessGrantDrafts[0].id, role }
    }))

    await element.onSaveClick()

    expect(planGrant).not.toHaveBeenCalled()
    expect(planRevoke).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.saveErrors).toEqual([expect.objectContaining({ action: 'validation' })])

    element.onAccessGrantRoleInput(new CustomEvent('access-grant-role-changed', {
      detail: { id: element.accessGrantDrafts[0].id, role: 'Admin' }
    }))
    expect(element.saveErrors).toEqual([])
    await element.onSaveClick()
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('ignores advanced edits while a save is submitting', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContextSubjectUri = element.subjectUri
    element.accessContext = { inherited: false, authorizations: [] }
    element.accessGrantDrafts = [{
      id: 'alice',
      authorization: { agent: ['https://example.com/alice#me'], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] },
      role: 'Viewer',
      initialRole: 'Viewer',
      subjectLabel: 'Alice',
      subjects: [{ type: 'agent', iri: 'https://example.com/alice#me' }]
    }]
    document.body.appendChild(element)
    try {
      await element.updateComplete
      element.submitting = true
      element.onAccessGrantRoleInput(new CustomEvent('access-grant-role-changed', {
        detail: { id: 'alice', role: 'Editor' }
      }))
      expect(element.accessGrantDrafts[0].role).toBe('Viewer')
    } finally {
      element.remove()
    }
  })

  it.each(['folder', 'contents'] as const)('blocks saving when the sole container owner is scoped to %s', async scope => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    addExistingOwner(element)
    element.accessContext = {
      inherited: false,
      authorizations: [element.accessGrantDrafts[0].authorization]
    }
    element.accessGrantDrafts[0] = {
      ...element.accessGrantDrafts[0],
      scope,
      initialScope: 'folder+contents'
    }

    await element.onSaveClick()

    expect(planGrant).not.toHaveBeenCalled()
    expect(planRevoke).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.saveErrors).toEqual([expect.objectContaining({ action: 'validation' })])
  })

  it('shows a dismissible validation error without closing the dialog', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    document.body.appendChild(element)
    try {
      element.setOwnerValidationError()
      await element.updateComplete
      const errors = element.shadowRoot.querySelector('solid-ui-access-control-errors')!
      await errors.updateComplete
      const errorState = errors.shadowRoot.querySelector('solid-ui-error-state')!
      expect(errorState.shadowRoot?.querySelector('[role="alert"]')).not.toBeNull()
      expect(errorState.getAttribute('message')).toBe('Update the access settings and try again.')
      expect(errorState.textContent).not.toContain('Owner')
      expect(errorState.textContent).not.toContain('Could not save changes')
      expect(errorState.textContent).toContain('An owner or admin is required')
      errors.dispatchEvent(new CustomEvent('close'))
      await element.updateComplete
      expect(element.isConnected).toBe(true)
      expect(element.saveErrors).toEqual([])
      expect(applyPlan).not.toHaveBeenCalled()
    } finally {
      element.remove()
    }
  })

  it.each(['Owner', 'Admin'])('accepts %s authenticated access as an owner', async role => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.authenticatedAccessRoleValue = role
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/viewer#me',
      role: 'Viewer',
      label: 'Viewer'
    }]
    await element.onSaveClick()
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('does not apply changes while the effective ACL context is loading', async () => {
    let resolveContext!: (context: { inherited: boolean, authorizations: unknown[] }) => void
    findEffectiveAcl.mockImplementationOnce(() => new Promise(resolve => {
      resolveContext = resolve
    }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://alice.example.com/profile/card.ttl#me',
      role: 'Editor',
      label: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete

    const saveButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Save Changes')) as HTMLElement
    expect(saveButton.hasAttribute('disabled')).toBe(true)

    const savePromise = element.onSaveClick()
    await Promise.resolve()
    expect(applyPlan).not.toHaveBeenCalled()

    resolveContext({
      inherited: true,
      authorizations: [{
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read', 'Write', 'Control']
      }]
    })
    await savePromise

    expect(applyPlan).toHaveBeenCalledTimes(1)
    document.body.removeChild(element)
  })

  it('shows a retry action when the effective ACL context fails to load', async () => {
    findEffectiveAcl.mockRejectedValueOnce(new Error('ACL service unavailable'))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://alice.example.com/profile/card.ttl#me',
      role: 'Editor',
      label: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete
    await vi.waitFor(() => {
      expect(element.accessContextError).toBe('ACL service unavailable')
    })

    const errorState = element.shadowRoot.querySelector('solid-ui-error-state') as any
    expect(errorState.message).toBe('ACL service unavailable')
    const retryButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Retry')) as HTMLElement
    expect(retryButton).not.toBeUndefined()
    expect(applyPlan).not.toHaveBeenCalled()

    findEffectiveAcl.mockResolvedValueOnce({ inherited: true, authorizations: [] })
    retryButton.click()
    await vi.waitFor(() => {
      expect(element.accessContext).toBeDefined()
    })

    expect(element.accessContextError).toBe('')
    expect(element.accessContext).toBeDefined()
    document.body.removeChild(element)
  })

  it('passes a queued origin grant to planGrant on save', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'www.sharonstratsianis.com'
    element.addAccessRoleValue = 'Editor'

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenCalledWith(
      'https://example.com/resource.ttl',
      {
        type: 'origin',
        iri: 'https://www.sharonstratsianis.com'
      },
      ['Read', 'Write']
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
    expect(element.pendingAccessGrants).toEqual([])
  })

  it.each([
    { role: 'Owner', modes: ['Read', 'Write', 'Control'] },
    { role: 'Admin', modes: ['Read', 'Control'] },
    { role: 'Editor', modes: ['Read', 'Write'] },
    { role: 'Viewer', modes: ['Read'] },
    { role: 'Commenter', modes: ['Append', 'Read'] },
    { role: 'Appender', modes: ['Append'] }
  ])('saves $role using the modes supplied by solid-logic', async ({ role, modes }) => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = role

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' },
      modes
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
    expect(element.saveErrors).toEqual([])
  })

  it('revokes an existing grant instead of granting empty modes', async () => {
    planRevoke.mockResolvedValue({ target: 'https://example.com/resource.ttl.acl', deletes: [], inserts: [] })
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessGrantDrafts = [{
      id: 'agent:https://alice.example.com/profile/card.ttl#me',
      authorization: {
        agent: ['https://alice.example.com/profile/card.ttl#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read']
      },
      role: 'No Access',
      initialRole: 'Viewer',
      subjectLabel: 'Alice',
      subjects: [{ type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' }]
    }]

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).not.toHaveBeenCalled()
    expect(planRevoke).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' }
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('describes revoke failures as removing access', async () => {
    planRevoke.mockRejectedValue(new Error('revoke failed'))
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContext = {
      inherited: false,
      resource: element.subjectUri,
      effectiveContainer: undefined,
      authorizations: []
    }
    element.accessContextSubjectUri = element.subjectUri
    element.accessContext.authorizations = [{
      agent: ['https://example.com/owner#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read', 'Write', 'Control']
    }]
    element.accessGrantDrafts = [{
      id: 'agent:https://alice.example.com/profile/card.ttl#me',
      authorization: {
        agent: ['https://alice.example.com/profile/card.ttl#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read']
      },
      role: 'No Access',
      initialRole: 'Viewer',
      subjectLabel: 'Alice',
      subjects: [{ type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' }]
    }]

    addExistingOwner(element)
    await element.saveAccessChanges('file')

    expect(planRevoke).toHaveBeenCalled()
    expect(element.saveErrors[0]).toMatchObject({
      action: 'revoke',
      message: 'revoke failed'
    })
  })

  it('attempts every queued change and reports only the failed changes', async () => {
    const failedDuringPlanning = new Set([2, 7])
    const failedDuringApply = new Set([4, 10])
    const grants = Array.from({ length: 12 }, (_, index) => ({
      subjectType: 'agent',
      subjectValue: `https://example.com/agent-${index}`,
      role: 'Editor',
      label: `Agent ${index}`
    }))

    planGrant.mockImplementation(async (subjectUri: string, subject: { iri: string }) => {
      const index = Number(subject.iri.match(/agent-(\d+)$/)?.[1])
      if (failedDuringPlanning.has(index)) {
        throw new Error(`planning failed for ${index}`)
      }

      return { target: `${subject.iri}.acl`, deletes: [], inserts: [] }
    })
    applyPlan.mockImplementation(async (plan: { target: string }) => {
      const index = Number(plan.target.match(/agent-(\d+)\.acl$/)?.[1])
      if (failedDuringApply.has(index)) {
        throw new Error(`apply failed for ${index}`)
      }

      return new Response('ok', { status: 200 })
    })

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = grants
    document.body.appendChild(element)
    await element.updateComplete

    await element.onSaveClick()
    await element.updateComplete

    expect(planGrant).toHaveBeenCalledTimes(grants.length)
    expect(applyPlan).toHaveBeenCalledTimes(grants.length - failedDuringPlanning.size)

    const errors = element.shadowRoot.querySelector('solid-ui-access-control-errors')
    await errors.updateComplete
    const saveErrorState = errors.shadowRoot.querySelector('solid-ui-error-state')
    expect(saveErrorState).not.toBeNull()
    const errorItems = [...saveErrorState.querySelectorAll('li')].map((item: Element) => item.textContent)
    const errorText = errorItems.join(' ')
    expect(errorText).toContain('Agent 2: Could not grant Editor')
    expect(errorText).toContain('Agent 7: Could not grant Editor')
    expect(errorText).toContain('Agent 4: Could not grant Editor')
    expect(errorText).toContain('Agent 10: Could not grant Editor')

    const saveButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Save Changes')) as HTMLElement
    expect(saveButton.hasAttribute('disabled')).toBe(true)

    document.body.removeChild(element)
  })

  it('keeps the dialog open with partial failures and shows the successful ACL change', async () => {
    const successfulGrant = {
      subjectType: 'agent',
      subjectValue: 'https://example.com/successful-agent',
      role: 'Editor',
      label: 'Successful agent'
    }
    const failedGrant = {
      subjectType: 'agent',
      subjectValue: 'https://example.com/failed-agent',
      role: 'Editor',
      label: 'Failed agent'
    }
    planGrant.mockImplementation(async (_subjectUri: string, subject: { iri: string }) => {
      if (subject.iri === failedGrant.subjectValue) {
        throw new Error('grant failed')
      }
      return { target: `${subject.iri}.acl`, deletes: [], inserts: [] }
    })
    findAccessGrants.mockResolvedValue([{
      agent: [successfulGrant.subjectValue],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read', 'Write']
    }])

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = [successfulGrant, failedGrant]
    document.body.appendChild(element)
    await element.updateComplete
    const close = vi.fn()
    window.addEventListener('solid-ui:close-dialog', close)

    await element.onSaveClick()
    await element.updateComplete

    expect(planGrant).toHaveBeenCalledTimes(2)
    expect(applyPlan).toHaveBeenCalledTimes(1)
    expect(applyPlan).toHaveBeenCalledWith(expect.objectContaining({
      target: `${successfulGrant.subjectValue}.acl`
    }))
    expect(findAccessGrants).toHaveBeenCalledWith(element.subjectUri)
    expect(element.pendingAccessGrants).toEqual([failedGrant])
    expect(element.accessGrants).toEqual([{
      agent: [successfulGrant.subjectValue],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read', 'Write']
    }])
    expect(close).not.toHaveBeenCalled()
    const errors = element.shadowRoot.querySelector('solid-ui-access-control-errors')
    await errors.updateComplete
    const saveErrorState = errors.shadowRoot.querySelector('solid-ui-error-state')
    expect(saveErrorState).not.toBeNull()
    expect(saveErrorState.shadowRoot?.querySelector('[role="alert"]')).not.toBeNull()
    expect(errors.shadowRoot.querySelector('solid-ui-error-state').textContent)
      .toContain('Failed agent: Could not grant Editor')
    expect(errors.shadowRoot.querySelector('solid-ui-error-state').getAttribute('message'))
      .toContain('Close this dialog and reopen it if you want to try again.')
    const saveButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Save Changes')) as HTMLElement
    expect(saveButton.hasAttribute('disabled')).toBe(true)

    document.body.removeChild(element)
  })

  it('keeps the dialog open and reports every failure when all changes fail', async () => {
    const grants = [0, 1, 2].map(index => ({
      subjectType: 'agent',
      subjectValue: `https://example.com/failed-agent-${index}`,
      role: 'Editor',
      label: `Failed agent ${index}`
    }))
    planGrant.mockRejectedValue(new Error('all changes failed'))
    findAccessGrants.mockResolvedValue([{
      agent: ['https://example.com/current-agent'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read'] as AccessMode[]
    }])

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = grants
    document.body.appendChild(element)
    await element.updateComplete
    const close = vi.fn()
    window.addEventListener('solid-ui:close-dialog', close)

    await element.onSaveClick()
    await element.updateComplete

    expect(planGrant).toHaveBeenCalledTimes(grants.length)
    expect(applyPlan).not.toHaveBeenCalled()
    expect(findAccessGrants).toHaveBeenCalledWith(element.subjectUri)
    expect(element.accessGrants).toEqual([{
      agent: ['https://example.com/current-agent'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read'] as AccessMode[]
    }])
    expect(close).not.toHaveBeenCalled()
    const errors = element.shadowRoot.querySelector('solid-ui-access-control-errors')
    await errors.updateComplete
    expect(errors.shadowRoot.querySelector('solid-ui-error-state').textContent)
      .toContain('Failed agent 0: Could not grant Editor')

    document.body.removeChild(element)
  })

  it('clears staged changes and explains when partial-save reconciliation fails', async () => {
    const successfulGrant = {
      subjectType: 'agent',
      subjectValue: 'https://example.com/successful-agent',
      role: 'Editor',
      label: 'Successful agent'
    }
    const failedGrant = {
      subjectType: 'agent',
      subjectValue: 'https://example.com/failed-agent',
      role: 'Editor',
      label: 'Failed agent'
    }
    planGrant.mockImplementation(async (_subjectUri: string, subject: { iri: string }) => {
      if (subject.iri === failedGrant.subjectValue) {
        throw new Error('grant failed')
      }
      return { target: `${subject.iri}.acl`, deletes: [], inserts: [] }
    })
    findAccessGrants.mockRejectedValue(new Error('ACL refresh failed'))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = [successfulGrant, failedGrant]
    document.body.appendChild(element)
    await element.updateComplete

    await element.onSaveClick()
    await element.updateComplete

    expect(findAccessGrants).toHaveBeenCalledWith(element.subjectUri)
    expect(element.pendingAccessGrants).toEqual([failedGrant])
    expect(element.successfulChangesRefreshed).toBe(false)
    const errors = element.shadowRoot.querySelector('solid-ui-access-control-errors')
    await errors.updateComplete
    expect(errors.shadowRoot.querySelector('solid-ui-error-state').getAttribute('message'))
      .toContain('Some changes may have been saved, but we could not refresh the Shared with list.')
    const saveButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Save Changes')) as HTMLElement
    expect(saveButton.hasAttribute('disabled')).toBe(true)

    document.body.removeChild(element)
  })

  it('closes the dialog when all changes succeed', async () => {
    const grants = [0, 1].map(index => ({
      subjectType: 'agent',
      subjectValue: `https://example.com/successful-agent-${index}`,
      role: 'Editor',
      label: `Successful agent ${index}`
    }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.pendingAccessGrants = grants
    document.body.appendChild(element)
    await element.updateComplete
    const close = vi.fn()
    window.addEventListener('solid-ui:close-dialog', close)

    await element.onSaveClick()

    expect(applyPlan).toHaveBeenCalledTimes(grants.length)
    expect(close).toHaveBeenCalledTimes(1)
    expect(element.pendingAccessGrants).toEqual([])

    document.body.removeChild(element)
  })

  it('persists authenticated and public access changes on save', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessGrants = []
    element.authenticatedAccessRoleValue = 'Editor'
    element.publicAccessRoleValue = 'Viewer'
    element.authenticatedAccessEntries = [{ scope: 'folder+contents', role: 'Editor' }]
    element.publicAccessEntries = [{ scope: 'folder+contents', role: 'Viewer' }]
    element.authenticatedAccessEntriesInitial = [{ scope: 'folder+contents', role: 'No Access' }]
    element.publicAccessEntriesInitial = [{ scope: 'folder+contents', role: 'No Access' }]

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenNthCalledWith(
      1,
      'https://example.com/resource.ttl',
      { type: 'agentClass', iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' },
      ['Read', 'Write']
    )
    expect(planGrant).toHaveBeenNthCalledWith(
      2,
      'https://example.com/resource.ttl',
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      ['Read']
    )
    expect(applyPlan).toHaveBeenCalledTimes(2)
  })

  it('uses grant planners when adding general access to a container without existing grants', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.accessGrants = []
    element.authenticatedAccessEntries = [{ scope: 'folder+contents', role: 'Editor' }]
    element.publicAccessEntries = [{ scope: 'folder+contents', role: 'Viewer' }]
    element.authenticatedAccessEntriesInitial = [{ scope: 'folder+contents', role: 'No Access' }]
    element.publicAccessEntriesInitial = [{ scope: 'folder+contents', role: 'No Access' }]
    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrantContainerAndContents).toHaveBeenNthCalledWith(
      1,
      'https://example.com/container/',
      { type: 'agentClass', iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' },
      ['Read', 'Write']
    )
    expect(planGrantContainerAndContents).toHaveBeenNthCalledWith(
      2,
      'https://example.com/container/',
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      ['Read']
    )
    expect(planChangeContainerAccess).not.toHaveBeenCalled()
  })

  it('updates and revokes split General Access against the original combined grant', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.authenticatedAccessEntriesInitial = [{ scope: 'folder+contents', role: 'Editor' }]
    element.authenticatedAccessEntries = [
      { scope: 'folder', role: 'No Access' },
      { scope: 'contents', role: 'Viewer' }
    ]
    addExistingOwner(element)

    await element.onSaveClick()

    const authenticated = { type: 'agentClass', iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' }
    expect(planRevokeContainer).toHaveBeenCalledExactlyOnceWith(element.subjectUri, authenticated)
    expect(planGrantContainerContents).toHaveBeenCalledExactlyOnceWith(element.subjectUri, authenticated, ['Read'])
    expect(planChangeContainerAccess).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(2)
  })

  it('narrows a General Access grant by transitioning only its original authorization', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    const entry = {
      id: 'authenticated:folder+contents',
      scope: 'folder+contents',
      role: 'Viewer',
      authorizations: [{ id: 'combined-authorization' }]
    }
    element.authenticatedAccessEntriesInitial = [entry]
    element.authenticatedAccessEntries = [{ ...entry }]
    addExistingOwner(element)
    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'authenticated', index: 0, scope: 'folder' }
    }))

    await element.onSaveClick()

    const authenticated = { type: 'agentClass', iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' }
    expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(element.subjectUri, authenticated, {
      previousScope: 'folder+contents',
      scope: 'folder',
      modes: ['Read'],
      revoke: false,
      authorizationIds: ['combined-authorization']
    })
    expect(planRevokeContainerContents).not.toHaveBeenCalled()
    expect(planGrantContainer).not.toHaveBeenCalled()
    expect(planRevokeContainer).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('merges split General Access using the selected row role', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.publicAccessEntriesInitial = [
      { scope: 'folder', role: 'Viewer' },
      { scope: 'contents', role: 'Editor' }
    ]
    element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))
    addExistingOwner(element)

    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'public', index: 1, scope: 'folder+contents' }
    }))
    expect(element.publicAccessEntries).toEqual([{ scope: 'folder+contents', role: 'Editor' }])
    await element.onSaveClick()

    expect(planGrantContainerAndContents).toHaveBeenCalledExactlyOnceWith(
      element.subjectUri,
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      ['Read', 'Write']
    )
  })

  it('includes both original authorizations when merging split General Access', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.publicAccessEntriesInitial = [
      { id: 'public:folder', scope: 'folder', role: 'Viewer', authorizations: [{ id: 'folder-auth' }] },
      { id: 'public:contents', scope: 'contents', role: 'Editor', authorizations: [{ id: 'contents-auth' }] }
    ]
    element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))
    addExistingOwner(element)

    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'public', index: 0, scope: 'folder+contents' }
    }))
    await element.onSaveClick()

    expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(
      element.subjectUri,
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      {
        previousScope: 'folder',
        scope: 'folder+contents',
        modes: ['Read'],
        revoke: false,
        authorizationIds: ['folder-auth', 'contents-auth']
      }
    )
  })

  it('revokes the other original authorization when merging a No Access row', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.publicAccessEntriesInitial = [
      { id: 'public:folder', scope: 'folder', role: 'No Access' },
      { id: 'public:contents', scope: 'contents', role: 'Editor', authorizations: [{ id: 'contents-auth' }] }
    ]
    element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))
    addExistingOwner(element)

    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'public', index: 0, scope: 'folder+contents' }
    }))
    await element.onSaveClick()

    expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(
      element.subjectUri,
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      {
        previousScope: 'folder+contents',
        scope: 'folder+contents',
        modes: undefined,
        revoke: true,
        authorizationIds: ['contents-auth']
      }
    )
  })

  it('updates the other original authorization when granting a merged No Access row', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.publicAccessEntriesInitial = [
      { id: 'public:folder', scope: 'folder', role: 'No Access' },
      { id: 'public:contents', scope: 'contents', role: 'Editor', authorizations: [{ id: 'contents-auth' }] }
    ]
    element.publicAccessEntries = element.publicAccessEntriesInitial.map((entry: object) => ({ ...entry }))
    addExistingOwner(element)

    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'public', index: 0, scope: 'folder+contents' }
    }))
    element.onGeneralAccessRoleInput(new CustomEvent('general-access-role-changed', {
      detail: { variant: 'public', index: 0, role: 'Viewer' }
    }))
    await element.onSaveClick()

    expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(
      element.subjectUri,
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      {
        previousScope: 'contents',
        scope: 'folder+contents',
        modes: ['Read'],
        revoke: false,
        authorizationIds: ['contents-auth']
      }
    )
  })

  it('swaps General Access scopes without overlapping or revoking the other row', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/container/'
    element.authenticatedAccessEntriesInitial = [
      { scope: 'folder', role: 'Viewer' },
      { scope: 'contents', role: 'Editor' }
    ]
    element.authenticatedAccessEntries = element.authenticatedAccessEntriesInitial.map((entry: object) => ({ ...entry }))
    addExistingOwner(element)

    element.onGeneralAccessScopeInput(new CustomEvent('general-access-scope-changed', {
      detail: { variant: 'authenticated', index: 0, scope: 'contents' }
    }))
    expect(element.authenticatedAccessEntries).toEqual([
      { scope: 'contents', role: 'Viewer' },
      { scope: 'folder', role: 'Editor' }
    ])
    await element.onSaveClick()

    const authenticated = { type: 'agentClass', iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' }
    expect(planGrantContainerContents).toHaveBeenCalledExactlyOnceWith(element.subjectUri, authenticated, ['Read'])
    expect(planGrantContainer).toHaveBeenCalledExactlyOnceWith(element.subjectUri, authenticated, ['Read', 'Write'])
    expect(planRevokeContainer).not.toHaveBeenCalled()
    expect(planRevokeContainerContents).not.toHaveBeenCalled()
  })

  it.each<{ role: AccessRole, modes: AccessMode[] }>([
    { role: 'Editor', modes: ['Read', 'Write'] },
    { role: 'Commenter', modes: ['Append', 'Read'] },
    { role: 'Appender', modes: ['Append'] }
  ])('saves public $role access with the requested modes', async ({ role, modes }) => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const errors = await applyAccessChanges('https://example.com/resource.ttl', [{
      subject: { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      label: 'Anyone with the Link',
      role
    }])

    expect(errors).toEqual([])
    expect(planGrant).toHaveBeenCalledExactlyOnceWith(
      'https://example.com/resource.ttl',
      { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      modes
    )
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('uses the correct container planners for combined and split General Access scopes', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const subjectUri = 'https://example.com/folder/'
    const authenticated = { type: 'agentClass' as const, iri: 'http://www.w3.org/ns/auth/acl#AuthenticatedAgent' }
    const publicAgent = { type: 'agentClass' as const, iri: 'http://xmlns.com/foaf/0.1/Agent' }

    await applyAccessChanges(subjectUri, [
      { subject: authenticated, label: 'Authenticated users', role: 'Editor', scope: 'folder+contents' },
      { subject: publicAgent, label: 'Public', role: 'Viewer', scope: 'folder+contents' }
    ], { containerScope: 'folder+contents' })
    expect(planGrantContainerAndContents).toHaveBeenCalledTimes(2)
    expect(planGrantContainer).not.toHaveBeenCalled()
    expect(planGrantContainerContents).not.toHaveBeenCalled()

    planGrantContainerAndContents.mockClear()
    await applyAccessChanges(subjectUri, [
      { subject: authenticated, label: 'Authenticated users', role: 'Viewer', scope: 'folder' },
      { subject: publicAgent, label: 'Public', role: 'Editor', scope: 'contents' }
    ], { containerScope: 'folder+contents' })
    expect(planGrantContainer).toHaveBeenCalledWith(subjectUri, authenticated, ['Read'])
    expect(planGrantContainerContents).toHaveBeenCalledWith(subjectUri, publicAgent, ['Read', 'Write'])

    planGrantContainer.mockClear()
    planGrantContainerContents.mockClear()
    await applyAccessChanges(subjectUri, [
      { subject: authenticated, label: 'Authenticated users', role: 'No Access', scope: 'folder' },
      { subject: publicAgent, label: 'Public', role: 'No Access', scope: 'contents' }
    ], { containerScope: 'folder+contents' })
    expect(planRevokeContainer).toHaveBeenCalledWith(subjectUri, authenticated)
    expect(planRevokeContainerContents).toHaveBeenCalledWith(subjectUri, publicAgent)
  })

  it.each(['Owner', 'Admin'] as const)('rejects programmatic public %s access without applying a plan', async role => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const errors = await applyAccessChanges('https://example.com/resource.ttl', [{
      subject: { type: 'agentClass', iri: 'http://xmlns.com/foaf/0.1/Agent' },
      label: 'Anyone with the Link',
      role
    }])

    expect(errors).toEqual([expect.objectContaining({
      role,
      message: `Public access does not support the ${role} role.`
    })])
    expect(planGrant).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
  })

  it.each(['planning', 'patch'] as const)('reports a scope-transition %s failure without a preliminary revoke', async failure => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    if (failure === 'planning') planChangeContainerAccess.mockRejectedValueOnce(new Error('Transition planning failed'))
    else applyPlan.mockRejectedValueOnce(new Error('Transition PATCH rejected'))
    const errors = await applyAccessChanges('https://example.com/folder/', [{
      subject: { type: 'agent', iri: 'https://example.com/alice#me' },
      label: 'Alice',
      role: 'Viewer',
      previousScope: 'folder+contents',
      scope: 'contents'
    }])
    expect(errors).toEqual([expect.objectContaining({
      message: failure === 'planning' ? 'Transition planning failed' : 'Transition PATCH rejected'
    })])
    expect(planRevoke).not.toHaveBeenCalled()
    expect(planRevokeContainer).not.toHaveBeenCalled()
    expect(planRevokeContainerContents).not.toHaveBeenCalled()
    expect(planGrantContainerContents).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(failure === 'planning' ? 0 : 1)
  })

  it.each(['planning', 'patch'] as const)('does not remove existing Control when the replacement %s fails', async failure => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    if (failure === 'planning') planGrant.mockRejectedValueOnce(new Error('Replacement grant failed'))
    else applyPlan.mockRejectedValueOnce(new Error('Replacement grant failed'))

    const errors = await applyAccessChanges('https://example.com/resource.ttl', [
      { subject: { type: 'agent', iri: 'https://example.com/owner#me' }, label: 'Owner', role: 'No Access' },
      { subject: { type: 'agent', iri: 'https://example.com/replacement#me' }, label: 'Replacement', role: 'Owner' }
    ])

    expect(planRevoke).not.toHaveBeenCalled()
    expect(errors).toEqual([
      expect.objectContaining({ label: 'Replacement', message: 'Replacement grant failed' }),
      expect.objectContaining({ label: 'Owner', message: expect.stringContaining('not applied') })
    ])
    expect(applyPlan).toHaveBeenCalledTimes(failure === 'planning' ? 0 : 1)
  })

  it('applies a complementary Owner grant before narrowing an existing Owner scope', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const subject = { type: 'agent' as const, iri: 'https://example.com/owner#me' }
    planGrantContainerContents.mockRejectedValueOnce(new Error('Contents Owner grant failed'))

    const errors = await applyAccessChanges('https://example.com/container/', [
      {
        subject,
        label: 'Owner',
        role: 'Owner',
        previousScope: 'folder+contents',
        scope: 'folder',
        authorizationIds: ['existing-owner']
      },
      {
        subject,
        label: 'Owner',
        role: 'Owner',
        scope: 'contents'
      }
    ])

    expect(planGrantContainerContents).toHaveBeenCalledOnce()
    expect(planChangeContainerAccess).not.toHaveBeenCalled()
    expect(errors).toEqual([
      expect.objectContaining({ scope: 'contents', message: 'Contents Owner grant failed' }),
      expect.objectContaining({ scope: 'container', message: expect.stringContaining('replacement Control grant failed') })
    ])
  })

  it('protects a narrowing Owner scope when a pending replacement fails', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const subject = { type: 'agent' as const, iri: 'https://example.com/owner#me' }
    planChangeContainerAccess.mockRejectedValueOnce(new Error('Pending Owner replacement failed'))

    const errors = await applyAccessChanges('https://example.com/container/', [
      {
        subject,
        label: 'Owner',
        role: 'Owner',
        previousScope: 'folder+contents'
      },
      {
        subject,
        label: 'Owner',
        role: 'Owner',
        previousScope: 'folder+contents',
        scope: 'folder',
        authorizationIds: ['existing-owner']
      }
    ])

    expect(planChangeContainerAccess).toHaveBeenCalledOnce()
    expect(errors).toEqual([
      expect.objectContaining({ scope: 'folder+contents', message: 'Pending Owner replacement failed' }),
      expect.objectContaining({ scope: 'container', message: expect.stringContaining('replacement Control grant failed') })
    ])
  })

  it('grants replacement Control before removing existing Control', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    planRevoke.mockResolvedValueOnce({ target: 'https://example.com/resource.ttl.acl', deletes: [], inserts: [] })

    const errors = await applyAccessChanges('https://example.com/resource.ttl', [
      { subject: { type: 'agent', iri: 'https://example.com/owner#me' }, label: 'Owner', role: 'No Access' },
      { subject: { type: 'agent', iri: 'https://example.com/replacement#me' }, label: 'Replacement', role: 'Owner' }
    ])

    expect(errors).toEqual([])
    expect(planGrant.mock.invocationCallOrder[0]).toBeLessThan(planRevoke.mock.invocationCallOrder[0])
    expect(applyPlan.mock.invocationCallOrder[0]).toBeLessThan(planRevoke.mock.invocationCallOrder[0])
    expect(applyPlan).toHaveBeenCalledTimes(2)
  })

  it('plans reciprocal scope changes together and applies one patch', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    const subject = { type: 'agent' as const, iri: 'https://example.com/alice#me' }
    const errors = await applyAccessChanges('https://example.com/container/', [
      { subject, label: 'Alice', role: 'Viewer', previousScope: 'folder', scope: 'contents' },
      { subject, label: 'Alice', role: 'Editor', previousScope: 'contents', scope: 'folder' }
    ])

    expect(errors).toEqual([])
    expect(planSwapContainerAccess).toHaveBeenCalledExactlyOnceWith('https://example.com/container/', subject, [
      { previousScope: 'folder', scope: 'contents', modes: ['Read'] },
      { previousScope: 'contents', scope: 'folder', modes: ['Read', 'Write'] }
    ])
    expect(planChangeContainerAccess).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('reports both scope changes when their combined plan fails', async () => {
    const { applyAccessChanges } = await import('../../src/components/access-control-modal/applyAccessChanges')
    planSwapContainerAccess.mockRejectedValueOnce(new Error('Cannot safely swap scopes'))
    const subject = { type: 'agent' as const, iri: 'https://example.com/alice#me' }
    const errors = await applyAccessChanges('https://example.com/container/', [
      { subject, label: 'Alice', role: 'Viewer', previousScope: 'folder', scope: 'contents' },
      { subject, label: 'Alice', role: 'Editor', previousScope: 'contents', scope: 'folder' }
    ])

    expect(errors).toHaveLength(2)
    expect(errors.every(error => error.message === 'Cannot safely swap scopes')).toBe(true)
    expect(applyPlan).not.toHaveBeenCalled()
  })

  it('reads the selected role from the rendered combobox change event', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    document.body.appendChild(element)
    await element.updateComplete

    const addAccess = element.shadowRoot.querySelector('solid-ui-access-control-add-access')
    await addAccess.updateComplete
    addAccess.dispatchEvent(new CustomEvent('role-changed', {
      bubbles: true,
      composed: true,
      detail: {
        role: 'Editor'
      }
    }))

    expect(element.addAccessRoleValue).toBe('Editor')
    expect(element.authenticatedAccessRoleValue).toBe('No Access')
    expect(element.publicAccessRoleValue).toBe('No Access')

    document.body.removeChild(element)
  })

  it('moves pending access entries into Shared with and resets the add controls after a role is selected', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://alice.example.com/profile/card.ttl#me',
      role: 'No Access',
      label: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access') as any
    expect(sharedAccess.accessGrantViewModels).toEqual([])

    element.onAddAccessRoleInput(new CustomEvent('role-changed', {
      detail: { role: 'Viewer' }
    }))
    await element.updateComplete
    expect(element.getSharedAccessViewModels()).toEqual(expect.arrayContaining([
      expect.objectContaining({
        subjectLabel: 'Alice',
        role: 'Viewer'
      })
    ]))
    expect(element.pendingAccessGrants).toEqual([])
    expect(element.addAccessRoleValue).toBe('No Access')
    expect(element.principalInputValue).toBe('')

    document.body.removeChild(element)
  })

  it('keeps the general access selector independent from the top selector', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'https://alice.example.com/profile/card.ttl#me'
    element.addAccessRoleValue = 'Viewer'
    element.authenticatedAccessRoleValue = 'No Access'
    element.publicAccessRoleValue = 'No Access'

    await element.onSubmit(new Event('submit'))

    document.body.appendChild(element)
    await element.updateComplete

    const generalAccess = element.shadowRoot.querySelector('solid-ui-access-control-general-access')
    await generalAccess.updateComplete
    const sharedRoleSelect = generalAccess.shadowRoot.querySelector('solid-ui-combobox.access-role-select--authenticated')
    sharedRoleSelect.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: {
        option: {
          value: 'Editor',
          label: 'Editor'
        }
      }
    }))

    expect(element.addAccessRoleValue).toBe('Viewer')
    expect(element.authenticatedAccessRoleValue).toBe('Editor')
    expect(element.publicAccessRoleValue).toBe('No Access')
    expect(element.pendingAccessGrants).toEqual([
      expect.objectContaining({
        role: 'Viewer'
      })
    ])

    document.body.removeChild(element)
  })

  it('shows general access scope controls and on-demand information for containers', async () => {
    const folder = 'https://example.com/folder/'
    const grants = [{
      agent: [],
      agentGroup: [],
      agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
      origin: [],
      mode: ['Read'] as AccessMode[],
      accessTo: [folder],
      default: []
    }]
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = folder
    element.accessContext = {
      inherited: false,
      resource: folder,
      effectiveContainer: folder,
      authorizations: grants
    }
    element.accessGrants = grants
    document.body.appendChild(element)
    await element.updateComplete

    const generalAccess = element.shadowRoot.querySelector('solid-ui-access-control-general-access') as any
    await generalAccess.updateComplete
    expect(generalAccess.showContainerScope).toBe(true)
    expect(generalAccess.shadowRoot.querySelectorAll('.access-scope-select')).toHaveLength(3)
    expect(generalAccess.shadowRoot.querySelector('.access-scope-select')?.textContent)
      .toContain('Folder Only')

    const infoButton = generalAccess.shadowRoot.querySelector('.access-grants-general-info-button') as HTMLButtonElement
    const infoDialog = generalAccess.shadowRoot.querySelector('.access-grants-general-info-dialog') as HTMLDialogElement
    expect(infoDialog.getAttribute('aria-labelledby')).toBe('general-access-info-authenticated')
    expect(infoDialog.getAttribute('aria-describedby')).toBe('general-access-info-message')
    expect(infoButton.getAttribute('aria-controls')).toBe('general-access-info-dialog')
    infoDialog.showModal = vi.fn()
    const parentDialog = generalAccess.closest('solid-ui-dialog')
    await parentDialog.updateComplete
    vi.spyOn(parentDialog.shadowRoot.querySelector('dialog'), 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(20, 20, 320, 500))
    vi.spyOn(infoButton, 'getBoundingClientRect').mockReturnValue(new DOMRect(245, 100, 42, 42))
    vi.spyOn(infoDialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 296, 80))
    expect(generalAccess.shadowRoot.querySelectorAll('.access-grants-general-info-button')).toHaveLength(2)
    expect(generalAccess.shadowRoot.textContent).not.toContain('Users must sign in to SolidOS')
    infoButton.click()
    await generalAccess.updateComplete
    expect(generalAccess.shadowRoot.textContent).toContain('Users must sign in to SolidOS')
    expect(infoDialog.getAttribute('aria-labelledby')).toBe('general-access-info-authenticated')
    expect(infoDialog.style.maxWidth).toBe('296px')
    expect(infoDialog.style.left).toBe('32px')
    const publicInfoButton = generalAccess.shadowRoot.querySelectorAll('.access-grants-general-info-button')[1] as HTMLButtonElement
    publicInfoButton.click()
    await generalAccess.updateComplete
    expect(infoDialog.getAttribute('aria-labelledby')).toBe('general-access-info-public')

    for (const selector of generalAccess.shadowRoot.querySelectorAll('.access-role-select--general')) {
      expect(selector.textContent).not.toContain('Owner')
      expect(selector.textContent).not.toContain('Admin')
    }

    document.body.removeChild(element)
  })

  it('enables save when a shared access grant is changed', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.accessGrants = [{
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete

    const saveButton = [...element.shadowRoot.querySelectorAll('solid-ui-button')]
      .find((button: Element) => button.textContent?.includes('Save Changes')) as HTMLElement
    expect(saveButton.hasAttribute('disabled')).toBe(true)

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const grantRoleSelect = sharedAccess.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')
    grantRoleSelect.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { option: { value: 'Editor', label: 'Editor' } }
    }))

    await element.updateComplete
    expect(saveButton.hasAttribute('disabled')).toBe(false)

    document.body.removeChild(element)
  })

  it('uses the default share title when no subject uri is present', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any

    expect(element.getDialogTitle()).toBe('Manage Access of "this resource"')
  })

  it('excludes Owner and Admin from General Access roles', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    document.body.appendChild(element)
    await element.updateComplete

    const addAccess = element.shadowRoot.querySelector('solid-ui-access-control-add-access')
    const generalAccess = element.shadowRoot.querySelector('solid-ui-access-control-general-access')
    await generalAccess.updateComplete
    const authenticatedRoleSelect = generalAccess.shadowRoot.querySelector('solid-ui-combobox.access-role-select--authenticated')
    const publicRoleSelect = generalAccess.shadowRoot.querySelector('solid-ui-combobox.access-role-select--public')
    await addAccess.updateComplete
    const addRoleSelect = addAccess.shadowRoot.querySelector('solid-ui-combobox.access-role-select--top')

    expect(addRoleSelect.getAttribute('label')).toBe('Access role for added people')
    expect(authenticatedRoleSelect.getAttribute('label')).toBe('Access role for logged-in users (Folder and Contents)')
    expect(publicRoleSelect.getAttribute('label')).toBe('Access role for anyone with the link (Folder and Contents)')
    const addOptions = [...addRoleSelect.querySelectorAll('solid-ui-combobox-option')].map((option: Element) => option.textContent?.trim())
    const authenticatedOptions = [...authenticatedRoleSelect.querySelectorAll('solid-ui-combobox-option')].map((option: Element) => option.textContent?.trim())
    const publicOptions = [...publicRoleSelect.querySelectorAll('solid-ui-combobox-option')].map((option: Element) => option.textContent?.trim())

    expect(addOptions).toContain('No Access')
    expect(addOptions).toContain('Viewer')
    expect(authenticatedOptions).toContain('No Access')
    expect(authenticatedOptions).toContain('Editor')
    expect(publicOptions).toEqual(['No Access', 'Viewer', 'Commenter', 'Appender', 'Editor'])
    expect(authenticatedOptions).not.toEqual(expect.arrayContaining(['Owner']))
    expect(authenticatedOptions).not.toEqual(expect.arrayContaining(['Admin']))

    document.body.removeChild(element)
  })

  it('shows no access for revoking a grant in shared access rows', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.accessGrants = [{
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const grantRoleSelect = sharedAccess.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')
    const grantOptions = [...grantRoleSelect.querySelectorAll('solid-ui-combobox-option')].map((option: Element) => option.textContent?.trim())

    expect(grantOptions).toContain('No Access')
    expect(grantOptions).not.toContain('Remove')

    document.body.removeChild(element)
  })

  it('keeps authenticated and public grants out of the shared-access list', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.accessGrants = [
      {
        agent: ['https://alice.example.com/profile/card.ttl#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read']
      },
      {
        agent: [],
        agentGroup: [],
        agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
        origin: [],
        mode: ['Read', 'Write']
      },
      {
        agent: [],
        agentGroup: [],
        agentClass: ['http://xmlns.com/foaf/0.1/Agent'],
        origin: [],
        mode: ['Read']
      }
    ]

    document.body.appendChild(element)
    await element.updateComplete

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const sharedAccessLabels = [...sharedAccess.shadowRoot.querySelectorAll('.access-grants-list h3')].map((label: Element) => label.textContent?.trim())
    expect(sharedAccessLabels).toEqual(['card.ttl'])

    const searchOptions = [...sharedAccess.shadowRoot.querySelectorAll('solid-ui-combobox.access-grants-search-input solid-ui-combobox-option')]
      .map((option: Element) => option.textContent?.trim())
    expect(searchOptions).toEqual(['card.ttl'])

    document.body.removeChild(element)
  })

  it.each([
    'http://www.w3.org/ns/auth/acl#AuthenticatedAgent',
    'http://xmlns.com/foaf/0.1/Agent'
  ])('retains non-general subjects from an authorization containing %s', async (generalClass) => {
    const { getAccessGrantViewModels, getAuthorizationSubjectLabel } = await import('../../src/components/access-control-modal/accessGrantDrafts')
    const element = document.createElement('solid-ui-access-control-modal') as any
    const agent = 'https://alice.example.com/profile/card.ttl#me'
    const group = 'https://example.com/group'
    const agentClass = 'https://example.com/team'
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContext = {
      inherited: true,
      authorizations: [{
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read', 'Write', 'Control']
      }]
    }
    element.accessGrants = [{
      agent: [agent],
      agentGroup: [group],
      agentClass: [generalClass, agentClass],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete
    await element.refreshAccessGrantLabels()
    await element.updateComplete

    const expectedLabel = getAuthorizationSubjectLabel({
      agent: [agent],
      agentGroup: [group],
      agentClass: [agentClass],
      origin: [],
      mode: ['Read']
    })
    const entries = getAccessGrantViewModels(element.accessGrantDrafts).filter(({ subjects }) => subjects.length > 0)
    expect(entries).toHaveLength(1)
    expect(entries[0].authorization.agentClass).toEqual([agentClass])
    expect(entries[0].subjectLabel).toBe(expectedLabel)
    expect(element.accessGrants[0].agentClass).toEqual([generalClass, agentClass])
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    expect(sharedAccess.shadowRoot.querySelector('.access-grants-list h3').textContent.trim()).toBe(expectedLabel)
    const searchOptions = [...sharedAccess.shadowRoot.querySelectorAll('solid-ui-combobox.access-grants-search-input solid-ui-combobox-option')]
      .map((option: Element) => option.textContent?.trim())
    expect(searchOptions).toEqual([expectedLabel])

    sharedAccess.searchValue = 'card.ttl'
    await sharedAccess.updateComplete
    expect(sharedAccess.shadowRoot.querySelector('.access-grants-list h3').textContent.trim()).toBe(expectedLabel)

    const roleSelect = sharedAccess.shadowRoot.querySelector('.access-grants-list solid-ui-combobox')
    roleSelect.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { option: { value: 'Editor', label: 'Editor' } }
    }))
    await element.updateComplete
    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant.mock.calls.map(([, subject]) => subject)).toEqual([
      { type: 'agent', iri: agent },
      { type: 'agentGroup', iri: group },
      { type: 'agentClass', iri: agentClass }
    ])
    document.body.removeChild(element)
  })

  it('displays the selected access holder in the Shared with search field', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.accessGrants = [{
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const search = sharedAccess.shadowRoot.querySelector('.access-grants-search-input') as any

    search.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: {
        option: {
          value: 'https://alice.example.com/profile/card.ttl#me',
          label: 'Alice'
        }
      }
    }))
    await sharedAccess.updateComplete

    expect(sharedAccess.searchValue).toBe('Alice')
    expect(search.value).toBe('Alice')
    document.body.removeChild(element)
  })

  it('loads every group document before refreshing grant labels', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.accessGrants = [{
      agent: [],
      agentGroup: [
        'https://example.com/groups/first',
        'https://example.com/groups/second#members'
      ],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete
    load.mockClear()

    await element.refreshAccessGrantLabels()

    expect(load).toHaveBeenCalledWith(sym('https://example.com/groups/first').doc())
    expect(load).toHaveBeenCalledWith(sym('https://example.com/groups/second#members').doc())

    document.body.removeChild(element)
  })

  it('refreshes labels for a filtered container grant', async () => {
    const folder = 'https://example.com/folder/'
    const authorization = {
      id: `${folder}.acl#group`,
      agent: [],
      agentGroup: ['https://example.com/groups/team'],
      agentClass: [],
      origin: [],
      mode: ['Read'],
      accessTo: [folder],
      default: [folder]
    }
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = folder
    element.accessContext = { resource: folder, inherited: false, authorizations: [authorization] }
    element.accessGrants = [authorization]
    document.body.appendChild(element)
    await element.updateComplete
    element.accessGrantDrafts = [{
      id: authorization.id,
      authorization,
      role: 'Viewer',
      initialRole: 'Viewer',
      subjectLabel: 'stale label',
      subjects: [{
        type: 'agentGroup',
        iri: authorization.agentGroup[0]
      }]
    }]

    await element.refreshAccessGrantLabels()

    expect(element.accessGrantDrafts[0].subjectLabel).not.toBe('stale label')
    document.body.removeChild(element)
  })

  it('refreshes current split subjects without overwriting staged labels', async () => {
    const { getAuthorizationSubjectLabel } = await import('../../src/components/access-control-modal/accessGrantDrafts')
    const folder = 'https://example.com/folder/'
    const alice = 'https://example.com/alice#me'
    const bob = 'https://example.com/bob#me'
    const group = 'https://example.com/team#group'
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = folder
    element.accessGrants = [{
      id: `${folder}.acl#shared`,
      agent: [alice, bob],
      agentGroup: [group],
      agentClass: [],
      origin: [],
      mode: ['Read'],
      accessTo: [folder],
      default: [folder]
    }]
    element.refreshScopedAccessGrantDrafts()
    element.advancedSharingOpen = true
    let finish!: () => void
    load.mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve(undefined) }))
    const refreshing = element.refreshAccessGrantLabels()
    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    element.onAddAccessRoleInput(new CustomEvent('role-changed', { detail: { role: 'Editor' } }))
    expect(element.accessGrantDrafts[0].authorization.agent).toEqual([bob])
    element.accessGrantDrafts[0].subjectLabel = 'stale'
    finish()
    await refreshing
    expect(element.accessGrantDrafts[0].subjectLabel).toBe(getAuthorizationSubjectLabel(element.accessGrantDrafts[0].authorization))
    expect(element.accessGrantDrafts[0].subjectLabel).not.toContain('alice')
    expect(element.accessGrantDrafts.at(-1).subjectLabel).toBe('Alice')
  })

  it('ignores an access context that resolves after the resource changes', async () => {
    let resolveFirst!: (context: any) => void
    let resolveSecond!: (context: any) => void
    findEffectiveAcl
      .mockImplementationOnce(() => new Promise(resolve => { resolveFirst = resolve }))
      .mockImplementationOnce(() => new Promise(resolve => { resolveSecond = resolve }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/first.ttl'
    const firstLoad = element.loadAccessContext()
    element.subjectUri = 'https://example.com/second.ttl'
    const secondLoad = element.loadAccessContext()

    resolveSecond({ resource: 'https://example.com/second.ttl', inherited: true, authorizations: [] })
    await secondLoad
    resolveFirst({ resource: 'https://example.com/first.ttl', inherited: false, authorizations: [] })
    await firstLoad

    expect(element.accessContext.resource).toBe('https://example.com/second.ttl')
  })

  it('ignores access grants that refresh after a save resource change', async () => {
    let resolveRefresh!: (grants: any[]) => void
    findAccessGrants.mockImplementationOnce(() => new Promise(resolve => { resolveRefresh = resolve }))

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/first.ttl'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]
    addExistingOwner(element)
    document.body.appendChild(element)
    await element.updateComplete

    const saving = element.saveAccessChanges('file', false)
    await vi.waitFor(() => expect(findAccessGrants).toHaveBeenCalledWith('https://example.com/first.ttl'))

    element.subjectUri = 'https://example.com/second.ttl'
    await element.updateComplete
    const staleGrant = {
      agent: ['https://example.com/stale#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }
    resolveRefresh([staleGrant])
    await saving

    expect(element.subjectUri).toBe('https://example.com/second.ttl')
    expect(element.accessGrants).not.toEqual([staleGrant])
    expect(element.errors).toEqual([])
    element.remove()
  })

  it('replaces a duplicate pending principal with its latest role', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'

    await element.queuePendingPrincipal('https://alice.example.com/profile/card.ttl#me', 'Viewer')
    await element.queuePendingPrincipal('https://alice.example.com/profile/card.ttl#me', 'Editor')

    expect(element.pendingAccessGrants).toEqual([
      expect.objectContaining({
        subjectValue: 'https://alice.example.com/profile/card.ttl#me',
        role: 'Editor'
      })
    ])
  })

  it('splits a staged combined grant on a second selection and saves independent roles', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.advancedSharingOpen = true

    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    element.onAddAccessRoleInput(new CustomEvent('role-changed', { detail: { role: 'Viewer' } }))
    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    element.onAddAccessRoleInput(new CustomEvent('role-changed', { detail: { role: 'Editor' } }))

    const rows = element.getSharedAccessViewModels()
    expect(rows.map((row: any) => [row.scope, row.role])).toEqual([['folder', 'Viewer'], ['contents', 'Editor']])
    expect(rows[0].id).not.toBe(rows[1].id)
    await expect(element.queuePendingPrincipal(alice, 'No Access', 'Alice')).resolves.toBe(false)
    expect(element.inputError).toBe('Alice already has access.')

    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')
    expect(planGrantContainer).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, ['Read'])
    expect(planGrantContainerContents).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, ['Read', 'Write'])
  })

  it('keeps complementary pending grants distinct after switching to basic mode and adding another person', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    const bob = 'https://bob.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.accessGrants = []
    document.body.appendChild(element)
    await element.updateComplete
    await vi.waitFor(() => expect(element.accessContextLoading).toBe(false))
    element.accessGrants = []
    element.advancedSharingOpen = true
    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    element.finishAdvancedExit('keep')
    await element.queuePendingPrincipal(bob, 'No Access', 'Bob')
    expect(element.pendingAccessGrants.map((grant: any) => [grant.subjectValue, grant.scope])).toEqual([
      [alice, 'folder'], [alice, 'contents'], [bob, 'folder+contents']
    ])
    element.onAddAccessRoleInput(new CustomEvent('role-changed', { detail: { role: 'Viewer' } }))
    expect(element.accessGrantDrafts.map((draft: any) => [draft.subjects[0].iri, draft.scope])).toEqual([
      [alice, 'folder'], [alice, 'contents'], [bob, 'folder+contents']
    ])
    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')
    expect(planGrantContainer).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, ['Read'])
    expect(planGrantContainerContents).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, ['Read'])
    element.remove()
  })

  it.each(['No Access', 'Editor'] as const)('restores a split existing grant when the %s pending addition is removed', async role => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    const bob = 'https://bob.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.advancedSharingOpen = true
    element.accessGrantDrafts = [{
      id: 'existing',
      authorization: { agent: [alice, bob], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] },
      subjects: [{ type: 'agent', iri: alice }, { type: 'agent', iri: bob }],
      role: 'Viewer',
      initialRole: 'Viewer',
      scope: 'folder+contents',
      initialScope: 'folder+contents',
      subjectLabel: 'Alice, Bob'
    }]
    await element.queuePendingPrincipal(alice, role, 'Alice')
    element.onPendingGrantRemoved(new CustomEvent('pending-grant-removed', { detail: { index: 0 } }))
    expect(element.accessGrantDrafts.map((draft: any) => [draft.subjects[0].iri, draft.scope]))
      .toEqual([[bob, 'folder+contents'], [alice, 'folder+contents']])
    await element.saveAccessChanges('folder+contents')
    expect(planChangeContainerAccess).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
  })

  it('restores a split pending grant when its complementary addition is removed', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.advancedSharingOpen = true
    await element.queuePendingPrincipal(alice, 'Viewer', 'Alice')
    await element.queuePendingPrincipal(alice, 'No Access', 'Alice')
    element.onPendingGrantRemoved(new CustomEvent('pending-grant-removed', { detail: { index: 1 } }))
    expect(element.pendingAccessGrants).toEqual([expect.objectContaining({ subjectValue: alice, scope: 'folder+contents' })])
  })

  it.each([
    ['folder', 'contents'],
    ['contents', 'folder']
  ])('adds the opposite scope to an existing %s grant', async (firstScope, secondScope) => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.advancedSharingOpen = true
    element.pendingAccessGrants = [{ subjectType: 'agent', subjectValue: alice, role: 'Viewer', label: 'Alice', scope: firstScope }]

    await element.queuePendingPrincipal(alice, 'Editor', 'Alice')
    const rows = element.getSharedAccessViewModels()
    expect(rows.map((row: any) => row.scope)).toEqual([firstScope, secondScope])
    element.onAccessGrantRoleInput(new CustomEvent('access-grant-role-changed', {
      detail: { id: rows[1].id, role: 'Appender' }
    }))
    expect(element.pendingAccessGrants.map((grant: any) => grant.role)).toEqual(['Viewer', 'Appender'])
  })

  it('splits only the selected person from an existing shared combined grant', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    const bob = 'https://bob.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.advancedSharingOpen = true
    element.accessGrantDrafts = [{
      id: 'existing',
      authorization: { agent: [alice, bob], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] },
      subjects: [{ type: 'agent', iri: alice }, { type: 'agent', iri: bob }],
      role: 'Viewer',
      initialRole: 'Viewer',
      scope: 'folder+contents',
      initialScope: 'folder+contents',
      subjectLabel: 'Alice, Bob'
    }]

    await element.queuePendingPrincipal(alice, 'Editor', 'Alice')
    const rows = element.getSharedAccessViewModels()
    expect(rows.map((row: any) => [row.subjects.map((subject: any) => subject.iri), row.scope]))
      .toEqual([[[bob], 'folder+contents'], [[alice], 'folder'], [[alice], 'contents']])
    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')
    expect(planChangeContainerAccess).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, {
      previousScope: 'folder+contents', scope: 'folder', modes: ['Read'], revoke: false
    })
    expect(planGrantContainerContents).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, ['Read', 'Write'])
    expect(planChangeContainerAccess.mock.invocationCallOrder[0]).toBeLessThan(planGrantContainerContents.mock.invocationCallOrder[0])
  })

  it('prevents saving overlapping scopes for the same person', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.pendingAccessGrants = [
      { subjectType: 'agent', subjectValue: alice, role: 'Viewer', label: 'Alice', scope: 'folder' },
      { subjectType: 'agent', subjectValue: alice, role: 'Editor', label: 'Alice', scope: 'folder+contents' }
    ]
    await element.saveAccessChanges('folder+contents')
    expect(element.inputError).toContain('non-overlapping')
    expect(applyPlan).not.toHaveBeenCalled()
  })

  it('removes folder-only access without revoking contents access', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const alice = 'https://alice.example.com/profile/card.ttl#me'
    element.subjectUri = 'https://example.com/container/'
    element.accessGrantDrafts = [{
      id: 'folder',
      authorization: { agent: [alice], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] },
      subjects: [{ type: 'agent', iri: alice }],
      role: 'No Access',
      initialRole: 'Viewer',
      scope: 'folder',
      initialScope: 'folder',
      subjectLabel: 'Alice'
    }]
    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')
    expect(planChangeContainerAccess).toHaveBeenCalledWith(element.subjectUri, { type: 'agent', iri: alice }, {
      previousScope: 'folder', scope: 'folder', modes: undefined, revoke: true
    })
    expect(planRevoke).not.toHaveBeenCalled()
    expect(planRevokeContainerContents).not.toHaveBeenCalled()
  })

  it('persists a changed shared access grant on save', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessContext = {
      inherited: true,
      authorizations: [{
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read', 'Write', 'Control']
      }]
    }
    element.accessGrants = [{
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const grantRoleSelect = sharedAccess.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')
    grantRoleSelect.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { option: { value: 'Editor', label: 'Editor' } }
    }))

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' },
      ['Read', 'Write']
    )

    document.body.removeChild(element)
  })

  it('aborts saving when principal lookup fails', async () => {
    classifyAccessControlSubject.mockResolvedValueOnce(undefined)
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.principalInputValue = 'not-a-principal'
    element.publicAccessRoleValue = 'Viewer'

    document.body.appendChild(element)
    await element.updateComplete

    await element.onSaveClick()

    expect(planGrant).not.toHaveBeenCalled()
    expect(planRevoke).not.toHaveBeenCalled()
    expect(applyPlan).not.toHaveBeenCalled()
    expect(element.principalInputValue).toBe('not-a-principal')
    expect(element.inputError).toBe('Could not verify this access target')

    document.body.removeChild(element)
  })

  it('applies a shared row change to every subject represented by the authorization', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/resource.ttl'
    element.accessGrants = [{
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: ['https://example.com/group'],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }]

    document.body.appendChild(element)
    await element.updateComplete
    element.accessContext = {
      inherited: true,
      authorizations: [{
        agent: ['https://example.com/owner#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read', 'Write', 'Control']
      }]
    }

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    const grantRoleSelect = sharedAccess.shadowRoot.querySelector('solid-ui-combobox.access-grants-role--editable')
    grantRoleSelect.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      composed: true,
      detail: { option: { value: 'Editor', label: 'Editor' } }
    }))

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenNthCalledWith(
      1,
      element.subjectUri,
      { type: 'agent', iri: 'https://alice.example.com/profile/card.ttl#me' },
      ['Read', 'Write']
    )
    expect(planGrant).toHaveBeenNthCalledWith(
      2,
      element.subjectUri,
      { type: 'agentGroup', iri: 'https://example.com/group' },
      ['Read', 'Write']
    )
    expect(planRevoke).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(2)

    document.body.removeChild(element)
  })

  it('saves a file directly without an apply-to-contents prompt', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/alice#me' },
      ['Read']
    )
  })

  it('always saves non-container resources with file access scope', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/myfile.js'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Editor',
      label: 'Alice'
    }]

    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')

    expect(planGrant).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/alice#me' },
      ['Read', 'Write']
    )
    expect(planGrantContainer).not.toHaveBeenCalled()
    expect(planGrantContainerContents).not.toHaveBeenCalled()
    expect(planGrantContainerAndContents).not.toHaveBeenCalled()
  })

  it('uses the common container-and-contents scope by default', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]

    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrant).not.toHaveBeenCalled()
    expect(planGrantContainer).not.toHaveBeenCalled()
    expect(planGrantContainerContents).not.toHaveBeenCalled()
    expect(planGrantContainerAndContents).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/alice#me' },
      ['Read']
    )
  })

  it('uses the advanced folder-access scope when selected', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]

    element.advancedSharingOpen = true
    element.containerScope = 'folder'
    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrantContainer).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/alice#me' },
      ['Read']
    )
    expect(planGrantContainerContents).not.toHaveBeenCalled()
  })

  it('uses the advanced contents-defaults scope when selected', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]

    element.advancedSharingOpen = true
    element.containerScope = 'contents'
    addExistingOwner(element)
    await element.onSaveClick()

    expect(planGrantContainerContents).toHaveBeenCalledWith(
      element.subjectUri,
      { type: 'agent', iri: 'https://example.com/alice#me' },
      ['Read']
    )
    expect(planGrantContainer).not.toHaveBeenCalled()
  })

  it('revokes contents access when changing an existing grant to folder only', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const subjectUri = 'https://example.com/folder/'
    const subject = { type: 'agent', iri: 'https://example.com/alice#me' }
    element.subjectUri = subjectUri
    element.accessGrantDrafts = [{
      id: 'agent:https://example.com/alice#me',
      authorization: {
        agent: [subject.iri],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read']
      },
      role: 'Viewer',
      initialRole: 'Viewer',
      initialScope: 'folder+contents',
      scope: 'folder',
      subjectLabel: 'Alice',
      subjects: [subject]
    }]

    addExistingOwner(element)
    await element.saveAccessChanges('folder+contents')

    expect(planChangeContainerAccess).toHaveBeenCalledExactlyOnceWith(subjectUri, subject, {
      previousScope: 'folder+contents', scope: 'folder', modes: ['Read'], revoke: false
    })
    expect(planRevoke).not.toHaveBeenCalled()
    expect(planRevokeContainerContents).not.toHaveBeenCalled()
    expect(planGrantContainer).not.toHaveBeenCalled()
    expect(applyPlan).toHaveBeenCalledTimes(1)
  })

  it('defaults containers to folder-and-contents without a scope summary', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/'
    element.pendingAccessGrants = [{
      subjectType: 'agent',
      subjectValue: 'https://example.com/alice#me',
      role: 'Viewer',
      label: 'Alice'
    }]
    document.body.appendChild(element)
    await element.updateComplete

    expect(element.containerScope).toBe('folder+contents')
    expect(element.shadowRoot.querySelector('.access-control-scope-summary')).toBeNull()

    const addAccess = element.shadowRoot.querySelector('solid-ui-access-control-add-access') as any
    await addAccess.updateComplete
    const advancedToggle = addAccess.shadowRoot.querySelector('.access-control-advanced-toggle') as HTMLButtonElement
    expect(advancedToggle).not.toBeNull()
    expect(advancedToggle.getAttribute('aria-checked')).toBe('false')
    expect(addAccess.shadowRoot.querySelector('.access-scope-select')).toBeNull()

    advancedToggle.click()
    await element.updateComplete
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access') as any
    await sharedAccess.updateComplete
    expect(advancedToggle.getAttribute('aria-checked')).toBe('true')
    expect(sharedAccess.shadowRoot.querySelector('.access-scope-select')).not.toBeNull()

    document.body.removeChild(element)
  })

  describe('leaving Advanced with unsaved changes', () => {
    async function openFolder () {
      const dialogsRoot = document.createElement('solid-ui-dialogs-root') as HTMLElement & { updateComplete: Promise<unknown> }
      document.body.appendChild(dialogsRoot)
      const folder = 'https://example.com/folder/'
      const grants = [{
        id: `${folder}.acl#alice`,
        blankNode: false,
        condition: [],
        agent: ['https://example.com/alice#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read'] as AccessMode[],
        accessTo: [folder],
        default: [folder]
      }]
      findEffectiveAcl.mockResolvedValue({
        inherited: false,
        resource: folder,
        authorizations: [...grants, {
          agent: ['https://example.com/owner#me'],
          agentGroup: [],
          agentClass: [],
          origin: [],
          mode: ['Read', 'Write', 'Control']
        }]
      })
      const element = document.createElement('solid-ui-access-control-modal') as AccessControlModal
      element.subjectUri = folder
      element.accessGrants = grants
      document.body.appendChild(element)
      await element.updateComplete
      const addAccess = element.shadowRoot!.querySelector<AccessControlAddAccess>('solid-ui-access-control-add-access')!
      await vi.waitFor(() => expect(addAccess.disabled).toBe(false))
      const shared = element.shadowRoot!.querySelector<AccessControlSharedAccess>('solid-ui-access-control-shared-access')!
      const toggle = async (open: boolean) => {
        addAccess.dispatchEvent(new CustomEvent('advanced-sharing-changed', { detail: { open } }))
        await element.updateComplete
      }
      const changeScope = async () => {
        shared.dispatchEvent(new CustomEvent('access-grant-scope-changed', {
          detail: { id: shared.accessGrantViewModels[0].id, scope: 'contents' }
        }))
        await element.updateComplete
      }
      const choose = async (label: string) => {
        const confirmation = await vi.waitFor(() => {
          const element = dialogsRoot.shadowRoot!.querySelector('solid-ui-advanced-sharing-exit-confirmation')
          expect(element).not.toBeNull()
          return element as HTMLElement & { updateComplete: Promise<unknown> }
        })
        await confirmation.updateComplete
        const button = [...confirmation.shadowRoot!.querySelectorAll('solid-ui-button')]
          .find(button => button.textContent?.trim() === (label === 'Save' ? 'Save Changes' : label))!
        button.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        await element.updateComplete
      }
      const getConfirmation = () => dialogsRoot.shadowRoot!.querySelector('solid-ui-advanced-sharing-exit-confirmation')
      return { element, dialogsRoot, addAccess, shared, toggle, changeScope, choose, getConfirmation, grants }
    }

    it('switches freely without edits and does not save', async () => {
      const { element, dialogsRoot, addAccess, toggle, getConfirmation } = await openFolder()
      try {
        await toggle(true)
        await toggle(false)
        expect(addAccess.advancedSharingOpen).toBe(false)
        expect(getConfirmation()).toBeNull()
        expect(applyPlan).not.toHaveBeenCalled()
      } finally {
        element.remove()
        dialogsRoot.remove()
      }
    })

    it.each(['Escape', 'Save'])('preserves independent edits on %s without saving', async choice => {
      const { element, dialogsRoot, addAccess, shared, toggle, changeScope, choose, getConfirmation, grants } = await openFolder()
      try {
        await toggle(true)
        await changeScope()
        await toggle(false)
        await vi.waitFor(() => expect(getConfirmation()).not.toBeNull())
        const confirmation = getConfirmation() as HTMLElement & { updateComplete: Promise<unknown> }
        await confirmation.updateComplete
        const solidDialog = confirmation.shadowRoot!.querySelector('solid-ui-dialog') as HTMLElement & { updateComplete: Promise<unknown> }
        await solidDialog.updateComplete
        const nativeDialog = solidDialog.shadowRoot!.querySelector('dialog')!
        expect(nativeDialog.getAttribute('aria-label')).toBe('Leave Advanced mode?')
        expect(confirmation).not.toBeNull()
        expect(addAccess.advancedSharingOpen).toBe(true)
        if (choice === 'Escape') {
          nativeDialog.dispatchEvent(new Event('cancel', { cancelable: true }))
          nativeDialog.dispatchEvent(new Event('close'))
          await element.updateComplete
        } else {
          addExistingOwner(element)
          if (choice === 'Save') {
            const refreshedGrant = {
              agent: ['https://example.com/refreshed#me'],
              agentGroup: [],
              agentClass: [],
              origin: [],
              mode: ['Read'] as AccessMode[],
              accessTo: [grants[0].accessTo[0]],
              default: [grants[0].default[0]]
            }
            findAccessGrants.mockResolvedValueOnce([refreshedGrant])
          }
          await choose(choice)
        }
        expect(addAccess.advancedSharingOpen).toBe(true)
        expect(shared.accessGrantViewModels.find(entry =>
          entry.subjects.some(subject => subject.iri === 'https://example.com/alice#me'))?.scope).toBe('contents')
        await dialogsRoot.updateComplete
        expect(getConfirmation()).toBeNull()
        if (choice === 'Save') {
          await vi.waitFor(() => expect(applyPlan).toHaveBeenCalled())
          await vi.waitFor(() => expect(addAccess.advancedSharingOpen).toBe(false))
          await vi.waitFor(() => expect(element.accessGrants).toEqual([expect.objectContaining({
            agent: ['https://example.com/refreshed#me']
          })]))
          expect((element as any).accessGrantDrafts[0]).toMatchObject({
            initialRole: 'Viewer',
            role: 'Viewer',
            initialScope: 'folder+contents',
            scope: 'folder+contents'
          })

          expect(element.isConnected).toBe(true)
        } else {
          expect(applyPlan).not.toHaveBeenCalled()
        }
      } finally {
        element.remove()
        dialogsRoot.remove()
      }
    })

    it.each(['close', 'resource change'] as const)('invalidates a pending confirmation after %s', async action => {
      const { element, dialogsRoot, addAccess, toggle, changeScope, getConfirmation } = await openFolder()
      try {
        await toggle(true)
        await changeScope()
        await toggle(false)
        const confirmation = await vi.waitFor(() => {
          const current = getConfirmation()
          expect(current).not.toBeNull()
          return current as HTMLElement & { updateComplete: Promise<unknown> }
        })
        await confirmation.updateComplete

        if (action === 'close') {
          ;(element as any).close()
        } else {
          element.subjectUri = 'https://example.com/other/'
          await element.updateComplete
        }

        expect((element as any).advancedExitConfirmation).toBeUndefined()
        const saveButton = [...confirmation.shadowRoot!.querySelectorAll('solid-ui-button')]
          .find(button => button.textContent?.trim() === 'Save Changes')!
        saveButton.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        await element.updateComplete
        expect(applyPlan).not.toHaveBeenCalled()
        expect(addAccess.advancedSharingOpen).toBe(action === 'close')
      } finally {
        element.remove()
        dialogsRoot.remove()
      }
    })

    it.each(['Discard', 'resource change', 'close'] as const)('ignores a target lookup that finishes after %s', async action => {
      const { element, dialogsRoot, addAccess, shared, toggle, changeScope, choose } = await openFolder()
      try {
        await toggle(true)
        await changeScope()
        let finish!: (value: { kind: 'agent', subjectValue: string }) => void
        classifyAccessControlSubject.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
        addAccess.dispatchEvent(new CustomEvent('target-selected', {
          detail: { value: 'https://example.com/bob#me', label: 'Bob' }
        }))
        await vi.waitFor(() => expect(finish).toBeTypeOf('function'))
        if (action === 'Discard') {
          await toggle(false)
          await choose('Discard')
        } else if (action === 'resource change') {
          element.subjectUri = 'https://example.com/other/'
          await element.updateComplete
        } else {
          const cancel = [...element.shadowRoot!.querySelectorAll('solid-ui-button')]
            .find(button => button.textContent?.trim() === 'Cancel')!
          cancel.dispatchEvent(new MouseEvent('click'))
        }
        finish({ kind: 'agent', subjectValue: 'https://example.com/bob#me' })
        await vi.waitFor(() => expect(load).toHaveBeenCalled())
        await element.updateComplete
        expect(addAccess.pendingAccessGrants).toEqual([])
        expect(shared.accessGrantViewModels).toHaveLength(1)
        expect(applyPlan).not.toHaveBeenCalled()
      } finally {
        element.remove()
        dialogsRoot.remove()
      }
    })

    it('discards additions, typed targets, role/scope edits and general access edits without saving', async () => {
      const { element, dialogsRoot, addAccess, shared, toggle, changeScope, choose } = await openFolder()
      try {
        await toggle(true)
        await changeScope()
        shared.dispatchEvent(new CustomEvent('access-grant-role-changed', {
          detail: { id: shared.accessGrantViewModels[0].id, role: 'Editor' }
        }))
        addAccess.dispatchEvent(new CustomEvent('target-selected', {
          detail: { value: 'https://example.com/bob#me', label: 'Bob' }
        }))
        await vi.waitFor(() => expect(addAccess.pendingAccessGrants).toHaveLength(1))
        addAccess.dispatchEvent(new CustomEvent('target-input', { detail: { value: 'unfinished.example' } }))
        const general = element.shadowRoot!.querySelector<AccessControlGeneralAccess>('solid-ui-access-control-general-access')!
        general.dispatchEvent(new CustomEvent('public-role-changed', { detail: { role: 'Viewer' } }))
        general.dispatchEvent(new CustomEvent('authenticated-role-changed', { detail: { role: 'Editor' } }))
        await element.updateComplete
        await toggle(false)
        await choose('Discard')
        expect(addAccess.advancedSharingOpen).toBe(false)
        expect(addAccess.pendingAccessGrants).toEqual([])
        expect(addAccess.principalInputValue).toBe('')
        expect(shared.accessGrantViewModels).toHaveLength(1)
        expect(shared.accessGrantViewModels[0]).toMatchObject({ role: 'Viewer', scope: 'folder+contents' })
        expect(general.publicAccessRoleValue).toBe('No Access')
        expect(general.authenticatedAccessRoleValue).toBe('No Access')
        expect(applyPlan).not.toHaveBeenCalled()
      } finally {
        element.remove()
        dialogsRoot.remove()
      }
    })
  })

  it('shows per-agent Applies To selectors in Shared with', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/folder/'
    element.accessContext = {
      inherited: false,
      resource: element.subjectUri,
      effectiveContainer: element.subjectUri,
      authorizations: [{
        agent: ['https://example.com/alice#me'],
        agentGroup: [],
        agentClass: [],
        origin: [],
        mode: ['Read'],
        accessTo: [element.subjectUri],
        default: []
      }]
    }
    element.accessGrants = element.accessContext.authorizations
    document.body.appendChild(element)
    await element.updateComplete

    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access') as any
    await sharedAccess.updateComplete
    const addAccess = element.shadowRoot.querySelector('solid-ui-access-control-add-access') as any
    await addAccess.updateComplete
    expect(addAccess.shadowRoot.querySelector('.access-control-advanced-toggle')?.getAttribute('aria-checked'))
      .toBe('true')
    const scopeSelect = sharedAccess.shadowRoot.querySelector('.access-scope-select') as HTMLElement
    expect(scopeSelect).not.toBeNull()
    expect(scopeSelect.getAttribute('label')).toBe('Applies To')
    expect((scopeSelect as any).srOnlyLabel).toBe(true)
    expect(scopeSelect.textContent).toContain('Folder And Contents')
    expect(scopeSelect.textContent).toContain('Folder Only')
    expect(scopeSelect.textContent).toContain('Contents Only')

    sharedAccess.dispatchEvent(new CustomEvent('access-grant-scope-changed', {
      bubbles: true,
      composed: true,
      detail: { id: sharedAccess.accessGrantViewModels[0].id, scope: 'folder' }
    }))
    expect(element.accessGrantDrafts[0].scope).toBe('folder')

    document.body.removeChild(element)
  })

  it('shows all container authorizations in Shared with with their individual scopes', async () => {
    const folder = 'https://example.com/folder/'
    const grants = [
      { agent: ['https://example.com/folder#me'], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[], accessTo: [folder], default: [] },
      { agent: ['https://example.com/contents#me'], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[], accessTo: [], default: [folder] },
      { agent: ['https://example.com/both#me'], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] as AccessMode[], accessTo: [folder], default: [folder] }
    ]
    findEffectiveAcl.mockResolvedValue({
      resource: folder,
      inherited: false,
      effectiveContainer: folder,
      authorizations: grants
    })

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = folder
    element.accessGrants = grants
    document.body.appendChild(element)
    await element.updateComplete
    await Promise.resolve()
    await element.updateComplete
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access') as any
    await sharedAccess.updateComplete

    expect(sharedAccess.accessGrantViewModels.map((entry: any) => entry.authorization.agent[0]))
      .toEqual([
        'https://example.com/folder#me',
        'https://example.com/contents#me',
        'https://example.com/both#me'
      ])
    expect(sharedAccess.accessGrantViewModels.map((entry: any) => entry.scope))
      .toEqual(['folder', 'contents', 'folder+contents'])

    element.advancedSharingOpen = false
    await element.updateComplete
    await sharedAccess.updateComplete
    expect(sharedAccess.shadowRoot.querySelectorAll('.access-scope-select')).toHaveLength(3)
    expect(sharedAccess.shadowRoot.textContent).toContain('Folder And Contents')

    document.body.removeChild(element)
  })

  it.each([
    { subjectUri: 'https://example.com/file.ttl', inherited: false, protectedTarget: false },
    { subjectUri: 'https://example.com/file.ttl', inherited: true, protectedTarget: false },
    { subjectUri: 'https://example.com/folder/', inherited: false, protectedTarget: false },
    { subjectUri: 'https://example.com/folder/', inherited: true, protectedTarget: false },
    { subjectUri: 'https://example.com/protected/', inherited: false, protectedTarget: true },
    { subjectUri: 'https://example.com/protected/', inherited: true, protectedTarget: true }
  ])('shows Advanced only for unprotected containers and keeps reset unreleased for $subjectUri (inherited: $inherited)', async ({
    subjectUri, inherited, protectedTarget
  }) => {
    findEffectiveAcl.mockResolvedValueOnce({
      resource: subjectUri,
      inherited,
      effectiveContainer: 'https://example.com/',
      authorizations: []
    })
    isProtectedResource.mockReturnValue(protectedTarget)

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = subjectUri
    document.body.appendChild(element)

    try {
      await vi.waitFor(() => {
        expect(element.accessContext?.resource).toBe(subjectUri)
        expect(element.accessContextLoading).toBe(false)
      })
      await element.updateComplete

      expect(element.shadowRoot.querySelector('.access-control-sharing-state')).toBeNull()
      expect(element.shadowRoot.querySelector('.access-control-advanced-sharing')).toBeNull()
      expect(element.shadowRoot.querySelector('.access-control-same-access-toggle')).toBeNull()
      expect(element.shadowRoot.querySelector('[aria-label="Reset custom sharing to default"]')).toBeNull()
      const addAccess = element.shadowRoot.querySelector('solid-ui-access-control-add-access') as HTMLElement & { shadowRoot: ShadowRoot }
      const advancedOpener = addAccess?.shadowRoot?.querySelector('.access-control-advanced-toggle')
      if (subjectUri.endsWith('/') && !protectedTarget) {
        expect(advancedOpener).not.toBeNull()
      } else {
        expect(advancedOpener).toBeNull()
      }
      expect(element.shadowRoot.textContent).not.toMatch(/Folder Only|Contents Only|Reset to default/)
      expect(resetToDefault).not.toHaveBeenCalled()
    } finally {
      element.remove()
    }
  })

  it('hides Advanced for files and protected containers without offering reset controls', async () => {
    const file = document.createElement('solid-ui-access-control-modal') as any
    file.subjectUri = 'https://example.com/file.ttl'
    file.accessContext = { inherited: true, effectiveContainer: 'https://example.com/' }
    document.body.appendChild(file)
    await file.updateComplete
    expect(file.shadowRoot.querySelector('.access-control-sharing-state')).toBeNull()
    expect(file.shadowRoot.querySelector('solid-ui-button')?.textContent ?? '').not.toContain('Advanced')
    document.body.removeChild(file)

    const protectedContainer = document.createElement('solid-ui-access-control-modal') as any
    protectedContainer.subjectUri = 'https://example.com/protected/'
    protectedContainer.accessContext = { inherited: true, effectiveContainer: 'https://example.com/' }
    document.body.appendChild(protectedContainer)
    await protectedContainer.updateComplete
    protectedContainer.protectedTarget = true
    await protectedContainer.updateComplete
    expect(protectedContainer.shadowRoot.querySelector('.access-control-sharing-state')).toBeNull()
    expect(protectedContainer.shadowRoot.querySelector('solid-ui-button')?.textContent ?? '').not.toContain('Advanced')
    expect(protectedContainer.shadowRoot.querySelector('[aria-label="Reset custom sharing to default"]')).toBeNull()
    document.body.removeChild(protectedContainer)
  })

  it.each([
    ['https://example.com/sharon/', 'your main storage'],
    ['https://example.com/sharon/Documents/', 'Documents']
  ])('shows only the inherited container name for %s', async (effectiveContainer, expectedName) => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    isStorageRoot.mockReturnValue(effectiveContainer.endsWith('/sharon/'))
    element.subjectUri = 'https://example.com/sharon/file.ttl'
    element.accessContext = {
      inherited: true,
      effectiveContainer,
      authorizations: []
    }
    document.body.appendChild(element)
    await element.updateComplete

    const sharingState = element.shadowRoot.querySelector('.access-control-sharing-state-panel')
    expect(sharingState?.textContent).toContain(`Permissions on this resource come from ${expectedName}.`)
    expect(sharingState?.textContent).not.toContain(effectiveContainer)

    document.body.removeChild(element)
  })

  it('recognizes the authenticated profile storage when storage metadata is not loaded', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    const user = sym('https://example.com/profile/card#me')
    isStorageRoot.mockReturnValue(false)
    currentUser.mockReturnValue(user)
    findStorage.mockReturnValue(sym('https://example.com/sharon/'))
    element.subjectUri = 'https://example.com/sharon/file.ttl'
    element.accessContext = {
      inherited: true,
      effectiveContainer: 'https://example.com/sharon/',
      authorizations: []
    }
    document.body.appendChild(element)
    await element.updateComplete

    const sharingState = element.shadowRoot.querySelector('.access-control-sharing-state-panel')
    expect(sharingState?.textContent).toContain('Permissions on this resource come from your main storage.')
    expect(sharingState?.textContent).not.toContain('https://example.com/sharon/')

    document.body.removeChild(element)
  })

  it('resets custom sharing and refreshes context and grants', async () => {
    findEffectiveAcl
      .mockResolvedValueOnce({ inherited: true, authorizations: [{ agent: ['https://example.com/owner#me'], agentGroup: [], agentClass: [], origin: [], mode: ['Read'] }] })
    findAccessGrants.mockResolvedValueOnce([])
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    element.accessContext = { inherited: false, effectiveContainer: 'https://example.com/folder/', authorizations: [] }

    await element.onResetToDefault()

    expect(resetToDefault).toHaveBeenCalledWith(element.subjectUri)
    expect(findEffectiveAcl).toHaveBeenCalled()
    expect(findAccessGrants).toHaveBeenCalledWith(element.subjectUri)
    expect(element.accessContext.inherited).toBe(true)
    expect(element.accessGrants[0].agent).toEqual(['https://example.com/owner#me'])
  })

  it('shows inherited effective authorizations when the resource has no direct ACL', async () => {
    const inheritedAuthorization = {
      agent: ['https://example.com/owner#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }
    findEffectiveAcl.mockResolvedValueOnce({
      inherited: true,
      effectiveContainer: 'https://example.com/folder/',
      authorizations: [inheritedAuthorization]
    })

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    document.body.appendChild(element)
    await element.updateComplete
    await Promise.resolve()
    await element.updateComplete

    expect(element.accessGrants).toEqual([inheritedAuthorization])
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    expect(sharedAccess.shadowRoot.querySelectorAll('.access-grants-list h3')).toHaveLength(1)
    document.body.removeChild(element)
  })

  it('shows direct ACL authorizations when no grants are passed to the modal', async () => {
    const directAuthorization = {
      agent: ['https://alice.example.com/profile/card.ttl#me'],
      agentGroup: [],
      agentClass: [],
      origin: [],
      mode: ['Read']
    }
    const authenticatedAuthorization = {
      agent: [],
      agentGroup: [],
      agentClass: ['http://www.w3.org/ns/auth/acl#AuthenticatedAgent'],
      origin: [],
      mode: ['Read']
    }
    const publicAuthorization = {
      agent: [],
      agentGroup: [],
      agentClass: ['http://xmlns.com/foaf/0.1/Agent'],
      origin: [],
      mode: ['Read']
    }
    findEffectiveAcl.mockResolvedValueOnce({
      inherited: false,
      authorizations: [directAuthorization, authenticatedAuthorization, publicAuthorization]
    })

    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    document.body.appendChild(element)
    await vi.waitFor(() => {
      expect(element.accessGrants).toEqual([
        directAuthorization,
        authenticatedAuthorization,
        publicAuthorization
      ])
    })

    expect(element.authenticatedAccessRoleValue).not.toBe('No Access')
    expect(element.publicAccessRoleValue).not.toBe('No Access')
    const sharedAccess = element.shadowRoot.querySelector('solid-ui-access-control-shared-access')
    await sharedAccess.updateComplete
    expect(sharedAccess.shadowRoot.textContent).toContain('card.ttl')
    document.body.removeChild(element)
  })

  it('reports reset errors without changing the custom state', async () => {
    resetToDefault.mockRejectedValueOnce(new Error('reset failed'))
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    element.accessContext = { inherited: false, authorizations: [] }

    await element.onResetToDefault()

    expect(element.accessContext.inherited).toBe(false)
    expect(element.saveErrors[0]).toEqual(expect.objectContaining({ action: 'reset', message: 'reset failed' }))
  })

  it('does not offer reset for an inherited resource', async () => {
    const element = document.createElement('solid-ui-access-control-modal') as any
    element.subjectUri = 'https://example.com/file.ttl'
    element.accessContext = { inherited: true, effectiveContainer: 'https://example.com/folder/', authorizations: [] }
    document.body.appendChild(element)
    await element.updateComplete

    expect(element.shadowRoot.textContent).not.toContain('Reset to default')
    document.body.removeChild(element)
  })
})
