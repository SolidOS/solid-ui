import { label } from '@/utils/label'
import { Authenticated, Public, classifyAuthorizationScope, solidLogicSingleton, type AccessRole, type AccessSubject, type ContainerAccessScope } from 'solid-logic'
import { sym } from 'rdflib'
import type { AccessAuthorization, AccessGrantDraft, AccessGrantViewModel, AuthorizationSubjectSet, ChangedAccessGrant, GeneralAccessEntry, InputAccessControlError, PendingAccessGrant } from './types'

export function getSharedAuthorization (authorization: AccessAuthorization): AccessAuthorization {
  return {
    ...authorization,
    agentClass: authorization.agentClass.filter(iri => iri !== Authenticated.iri && iri !== Public.iri)
  }
}

export function getAuthorizationSubjectEntries (authorization: AccessAuthorization): AccessSubject[] {
  const subjectSets: AuthorizationSubjectSet[] = [
    { type: 'agent', iris: authorization.agent },
    { type: 'agentGroup', iris: authorization.agentGroup },
    { type: 'agentClass', iris: authorization.agentClass },
    { type: 'origin', iris: authorization.origin }
  ]

  return subjectSets.flatMap(({ type, iris }) => iris.map(iri => ({ type, iri })))
}

export function getAccessGrantId (authorization: AccessAuthorization): string {
  if (authorization.id) {
    return authorization.id
  }

  return getAuthorizationSubjectEntries(authorization)
    .map(subject => `${subject.type}:${subject.iri}`)
    .sort()
    .join('|')
}

export function getAccessGrantIds (authorizations: AccessAuthorization[]): string[] {
  const occurrences = new Map<string, number>()

  return authorizations.map(authorization => {
    const sharedAuthorization = getSharedAuthorization(authorization)
    const baseId = getAccessGrantId(sharedAuthorization)
    const occurrence = occurrences.get(baseId) ?? 0
    occurrences.set(baseId, occurrence + 1)
    return occurrence === 0 ? baseId : `${baseId}#${occurrence}`
  })
}

export function getAuthorizationSubjectLabel (authorization: AccessAuthorization): string {
  const subjects = [
    ...authorization.agent,
    ...authorization.agentGroup,
    ...authorization.agentClass,
    ...authorization.origin
  ]
  return subjects.length ? subjects.map(subject => label(sym(subject))).join(', ') : 'Unknown access holder'
}

export function getAuthorizationRole (authorization: AccessAuthorization): AccessRole {
  return solidLogicSingleton.acl.roleFromModes(authorization.mode)
}

export function getMixedPermissionsMessage (authorizations: AccessAuthorization[] = []): string {
  return authorizations.some(authorization => authorization.condition?.length)
    ? 'This access has conditional permissions. Please update it in the app that created them.'
    : 'This access has different permission rules that cannot be changed here.'
}

export function accessScopesOverlap (
  left: ContainerAccessScope | undefined,
  right: ContainerAccessScope | undefined
): boolean {
  const first = left ?? 'folder+contents'
  const second = right ?? 'folder+contents'
  return first === 'folder+contents' || second === 'folder+contents' || first === second
}

export function createAccessGrantDraft (authorization: AccessAuthorization): AccessGrantDraft {
  const sharedAuthorization = getSharedAuthorization(authorization)
  return {
    id: getAccessGrantId(sharedAuthorization),
    authorization: sharedAuthorization,
    role: getAuthorizationRole(sharedAuthorization),
    initialRole: getAuthorizationRole(authorization),
    subjectLabel: getAuthorizationSubjectLabel(sharedAuthorization),
    subjects: getAuthorizationSubjectEntries(sharedAuthorization)
  }
}

export function authorizationForSubjects (authorization: AccessAuthorization, subjects: AccessSubject[]): AccessAuthorization {
  return {
    ...authorization,
    agent: subjects.filter(subject => subject.type === 'agent').map(subject => subject.iri),
    agentClass: subjects.filter(subject => subject.type === 'agentClass').map(subject => subject.iri),
    agentGroup: subjects.filter(subject => subject.type === 'agentGroup').map(subject => subject.iri),
    origin: subjects.filter(subject => subject.type === 'origin').map(subject => subject.iri)
  }
}

export function getAuthorizationContainerScope (
  container: string,
  authorization: AccessAuthorization,
  inherited = false
): ContainerAccessScope {
  return classifyAuthorizationScope(container, {
    ...authorization,
    id: authorization.id ?? getAccessGrantId(authorization),
    blankNode: false,
    mode: [...authorization.mode],
    accessTo: authorization.accessTo ?? [],
    default: authorization.default ?? [],
    condition: authorization.condition ?? []
  }, inherited) ?? 'folder+contents'
}

export function getGeneralAccessScope (
  accessGrants: AccessAuthorization[],
  subjectIri: string,
  container: string | undefined,
  inherited = false
): ContainerAccessScope {
  if (!container) {
    return 'folder+contents'
  }

  const scopes = accessGrants
    .filter(authorization => authorization.agentClass.includes(subjectIri))
    .map(authorization => getAuthorizationContainerScope(container, authorization, inherited))

  if (scopes.includes('folder+contents') ||
      (scopes.includes('folder') && scopes.includes('contents'))) {
    return 'folder+contents'
  }

  return scopes[0] ?? 'folder+contents'
}

export function getGeneralAccessEntries (
  accessGrants: AccessAuthorization[],
  subjectIri: string,
  container: string | undefined,
  inherited = false
): GeneralAccessEntry[] {
  const matching = accessGrants.filter(authorization => authorization.agentClass.includes(subjectIri))
  const aggregate = (scope: ContainerAccessScope, authorizations: AccessAuthorization[]): GeneralAccessEntry => {
    const roles = new Set(authorizations.map(getAuthorizationRole))
    return {
      id: `${subjectIri}:${scope}`,
      scope,
      role: authorizations.some(authorization => authorization.condition?.length) || roles.size !== 1
        ? 'Mixed permissions'
        : [...roles][0],
      authorizations
    }
  }
  if (!container) {
    return matching.length
      ? [aggregate('folder+contents', matching)]
      : [{ id: `${subjectIri}:folder+contents`, scope: 'folder+contents', role: 'No Access' }]
  }
  const authorizationsByScope = new Map<ContainerAccessScope, AccessAuthorization[]>()
  for (const authorization of matching) {
    const scope = getAuthorizationContainerScope(container, authorization, inherited)
    authorizationsByScope.set(scope, [...(authorizationsByScope.get(scope) ?? []), authorization])
  }
  const entries: GeneralAccessEntry[] = [...authorizationsByScope.entries()]
    .map(([scope, authorizations]) => aggregate(scope, authorizations))
  if (entries.some(entry => entry.scope === 'folder+contents')) return entries

  const folder = entries.filter(entry => entry.scope === 'folder')
  const contents = entries.filter(entry => entry.scope === 'contents')
  if (!folder.length && !contents.length) return [{ id: `${subjectIri}:folder+contents`, scope: 'folder+contents', role: 'No Access' }]
  if (folder.length === 1 && contents.length === 1 && matching.length === 2 &&
      matching.every(authorization => !authorization.condition?.length) &&
      folder[0].role === contents[0].role &&
      [...new Set(matching[0].mode)].sort().join('|') === [...new Set(matching[1].mode)].sort().join('|')) {
    return [{ id: `${subjectIri}:folder+contents`, scope: 'folder+contents', role: folder[0].role, authorizations: matching }]
  }
  const folderEntries: GeneralAccessEntry[] = folder.length
    ? folder
    : [{ id: `${subjectIri}:folder`, scope: 'folder', role: 'No Access' }]
  const contentsEntries: GeneralAccessEntry[] = contents.length
    ? contents
    : [{ id: `${subjectIri}:contents`, scope: 'contents', role: 'No Access' }]
  return [...folderEntries, ...contentsEntries]
}

export function createAccessGrantDrafts (
  authorizations: AccessAuthorization[],
  options: { resource?: string, inherited?: boolean } = {}
): AccessGrantDraft[] {
  const ids = getAccessGrantIds(authorizations)
  const container = options.resource?.endsWith('/') ? options.resource : undefined
  type DraftScope = ContainerAccessScope | 'file'
  const subjects = new Map<string, { subject: AccessSubject, scopes: Map<DraftScope, number[]> }>()
  authorizations.forEach((authorization, index) => {
    const scope = container
      ? getAuthorizationContainerScope(container, {
        ...authorization,
        id: ids[index]
      }, options.inherited)
      : undefined
    for (const subject of getAuthorizationSubjectEntries(getSharedAuthorization(authorization))) {
      const key = `${subject.type}:${subject.iri}`
      const entry = subjects.get(key) ?? { subject, scopes: new Map<DraftScope, number[]>() }
      const selectedScopes: DraftScope[] = scope === 'folder+contents' ? ['folder', 'contents'] : [scope ?? 'file']
      for (const selected of selectedScopes) {
        entry.scopes.set(selected, [...(entry.scopes.get(selected) ?? []), index])
      }
      subjects.set(key, entry)
    }
  })

  const groups = new Map<string, { subjects: AccessSubject[], indices: number[], scope?: ContainerAccessScope }>()
  for (const { subject, scopes } of subjects.values()) {
    const folder = scopes.get('folder')
    if (folder && JSON.stringify(folder) === JSON.stringify(scopes.get('contents'))) {
      scopes.delete('folder')
      scopes.delete('contents')
      scopes.set('folder+contents', folder)
    }
    for (const [selected, indices] of scopes) {
      const scope = selected === 'file' ? undefined : selected
      const key = JSON.stringify([indices, scope])
      const group = groups.get(key) ?? { subjects: [], indices, scope }
      group.subjects.push(subject)
      groups.set(key, group)
    }
  }
  return [...groups.values()].map(({ subjects, indices, scope }) => {
    const first = authorizations[indices[0]]
    const authorization = authorizationForSubjects(first, subjects)
    const modeKey = (item: AccessAuthorization) => [...new Set(item.mode)].sort().join('|')
    const initialRole = indices.every(index => modeKey(authorizations[index]) === modeKey(first))
      ? getAuthorizationRole(first)
      : 'Mixed permissions'
    const role = initialRole === 'No Access' && first.mode.length ? 'Mixed permissions' : initialRole
    return {
      id: `${indices.map(index => ids[index]).join('|')}${scope ? `:${scope}` : ''}`,
      authorization,
      authorizations: indices.map(index => getSharedAuthorization(authorizations[index])),
      subjects,
      role,
      initialRole: role,
      scope,
      initialScope: scope,
      subjectLabel: getAuthorizationSubjectLabel(authorization)
    }
  })
}

export function getAccessGrantViewModels (drafts: AccessGrantDraft[]): AccessGrantViewModel[] {
  return [...drafts]
    .sort((left, right) => {
      const leftIsOwner = left.role === 'Owner'
      const rightIsOwner = right.role === 'Owner'

      if (leftIsOwner && !rightIsOwner) return -1
      if (!leftIsOwner && rightIsOwner) return 1
      return drafts.indexOf(left) - drafts.indexOf(right)
    })
}

export function getChangedAccessGrants (drafts: AccessGrantDraft[]): ChangedAccessGrant[] {
  return getAccessGrantViewModels(drafts)
    .filter(({ role, initialRole, scope, initialScope, subjects }) =>
      !(role === 'No Access' && initialRole === 'No Access') &&
      (role !== initialRole || scope !== initialScope) &&
      subjects.length > 0)
    .map(({ authorization, authorizations, subjects, role, scope, initialScope, initialRole }) => ({
      authorization,
      ...(authorizations ? { authorizations } : {}),
      subjects,
      role,
      scope,
      initialScope,
      ...(initialRole === 'No Access' ? { initialRole } : {})
    }))
}

export function getAuthenticatedAccessRole (accessGrants: AccessAuthorization[]): AccessRole {
  const modes = accessGrants
    .filter(item => item.agentClass.includes(Authenticated.iri))
    .flatMap(item => item.mode)
  return modes.length ? solidLogicSingleton.acl.roleFromModes(modes) : 'No Access'
}

export function getPublicAccessRole (accessGrants: AccessAuthorization[]): AccessRole {
  const modes = accessGrants
    .filter(item => item.agentClass.includes(Public.iri))
    .flatMap(item => item.mode)
  return modes.length ? solidLogicSingleton.acl.publicRoleFromModes(modes) : 'No Access'
}

export function getAccessSubjectLabel (subject: AccessSubject): string {
  if (subject.iri === Authenticated.iri) {
    return 'Authenticated users'
  }

  if (subject.iri === Public.iri) {
    return 'Public'
  }

  return label(sym(subject.iri)).trim() || subject.iri
}

export function validateAccessGrantScopes (entries: AccessGrantViewModel[]): InputAccessControlError | undefined {
  const scopes = new Map<string, Array<{ scope: ContainerAccessScope, changed: boolean }>>()
  for (const entry of entries.filter(entry => entry.role !== 'No Access')) {
    for (const subject of entry.subjects) {
      const key = `${subject.type}:${subject.iri}`
      const existing = scopes.get(key) ?? []
      const selected = entry.scope ?? 'folder+contents'
      const changed = entry.id.startsWith('pending:') || entry.role !== entry.initialRole || entry.scope !== entry.initialScope
      if (existing.some(other => (changed || other.changed) &&
        (selected === 'folder+contents' || other.scope === 'folder+contents' || other.scope === selected))) {
        return {
          action: 'input',
          targetUri: subject.iri,
          label: entry.subjectLabel,
          message: `Choose non-overlapping folder and contents scopes for ${entry.subjectLabel}.`
        }
      }
      scopes.set(key, [...existing, { scope: selected, changed }])
    }
  }
}

export function stagePendingAccessGrant (
  drafts: AccessGrantDraft[],
  pending: PendingAccessGrant[],
  addition: PendingAccessGrant,
  advanced: boolean,
  splitId: string
): { drafts: AccessGrantDraft[], pending: PendingAccessGrant[] } | { error: InputAccessControlError } {
  const grant = { ...addition }
  const matches = (subject: AccessSubject) => subject.type === grant.subjectType && subject.iri === grant.subjectValue
  const pendingIndex = pending.findIndex(item => item.subjectType === grant.subjectType && item.subjectValue === grant.subjectValue)
  const existingDrafts = drafts.filter(draft => draft.role !== 'No Access' && draft.subjects.some(matches))
  const existing = pendingIndex >= 0 ? pending[pendingIndex] : existingDrafts[0]
  if (advanced && existing) {
    grant.scope = existing.scope === 'contents' ? 'folder' : 'contents'
  }
  const overlappingDraft = drafts.find(draft =>
    draft.role !== 'No Access' &&
    draft.subjects.some(matches) &&
    accessScopesOverlap(draft.scope, grant.scope) &&
    (draft.role === 'Mixed permissions' ||
      draft.authorizations?.some(authorization => authorization.condition?.length)))
  if (overlappingDraft) {
    return {
      error: {
        action: 'input',
        targetUri: grant.subjectValue,
        label: grant.label,
        message: getMixedPermissionsMessage(overlappingDraft.authorizations)
      }
    }
  }
  if (!advanced) {
    const deduped = new Map([...pending, grant].map(item => [JSON.stringify([item.subjectType, item.subjectValue, item.scope ?? 'folder+contents']), item]))
    return { drafts, pending: [...deduped.values()] }
  }
  const pendingCount = pending.filter(item => item.subjectType === grant.subjectType && item.subjectValue === grant.subjectValue).length
  if (pendingCount + existingDrafts.length >= 2) {
    return {
      error: {
        action: 'input',
        targetUri: grant.subjectValue,
        label: grant.label,
        message: `${grant.label} already has access.`
      }
    }
  }
  if (existing) {
    const scope = existing.scope ?? 'folder+contents'
    if (scope === 'folder+contents') {
      const existingDraft = pendingIndex < 0 ? existingDrafts[0] : undefined
      const hasConditionalPermissions = existingDraft?.authorizations?.some(authorization => authorization.condition?.length) ?? false
      if (existingDraft && (existingDraft.role === 'Mixed permissions' || hasConditionalPermissions)) {
        return {
          error: {
            action: 'input',
            targetUri: grant.subjectValue,
            label: grant.label,
            message: getMixedPermissionsMessage(existingDraft.authorizations)
          }
        }
      }
      if (pendingIndex >= 0) {
        grant.automaticSplit = { previousScope: pending[pendingIndex].scope }
        pending = pending.map((item, index) => index === pendingIndex ? { ...item, scope: 'folder' } : item)
      } else {
        const draft = existingDrafts[0]
        const selected = draft.subjects.filter(matches)
        const remaining = draft.subjects.filter(subject => !matches(subject))
        grant.automaticSplit = { draftId: remaining.length ? splitId : draft.id, previousScope: draft.scope }
        drafts = drafts.flatMap(item => {
          if (item !== draft) return [item]
          if (!remaining.length) return [{ ...draft, scope: 'folder' }]
          const authorization = authorizationForSubjects(draft.authorization, remaining)
          return [
            { ...draft, authorization, subjects: remaining, subjectLabel: getAuthorizationSubjectLabel(authorization) },
            {
              ...draft,
              id: splitId,
              authorization: authorizationForSubjects(draft.authorization, selected),
              subjects: selected,
              subjectLabel: getAccessSubjectLabel(selected[0]),
              scope: 'folder'
            }
          ]
        })
      }
    }
  }
  return { drafts, pending: [...pending, grant] }
}
