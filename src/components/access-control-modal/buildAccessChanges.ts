import { accessScopesOverlap, getAccessSubjectLabel } from './accessGrantDrafts'
import type { AccessChange, ChangedAccessGrant, PendingAccessGrant } from './types'
import type { AccessDisplayRole } from './types'

export type AccessChangeDrafts = {
  pendingAccessGrants: PendingAccessGrant[]
  generalAccessChanges: AccessChange[]
  changedAccessGrants: ChangedAccessGrant[]
}

export function buildAccessChanges ({
  pendingAccessGrants,
  generalAccessChanges,
  changedAccessGrants
}: AccessChangeDrafts): AccessChange[] {
  type PlannedAccessChange = AccessChange & { initialRole?: AccessDisplayRole }
  let changed: PlannedAccessChange[] = changedAccessGrants.flatMap(({ authorizations, subjects, role, scope, initialScope, initialRole }) =>
    subjects.map(subject => ({
      subject,
      role,
      label: getAccessSubjectLabel(subject),
      scope,
      previousScope: initialScope,
      ...(initialRole ? { initialRole } : {}),
      authorizationIds: subjects.length === 1
        ? authorizations?.map(authorization => authorization.id).filter((id): id is string => Boolean(id))
        : undefined
    }) as PlannedAccessChange)
  )
  const staged = changed.filter(change => change.initialRole === 'No Access' && change.role !== 'No Access')
  for (const stagedChange of staged) {
    const overlapping = changed.filter(change =>
      change !== stagedChange &&
      change.initialRole !== 'No Access' &&
      change.subject.type === stagedChange.subject.type &&
      change.subject.iri === stagedChange.subject.iri &&
      accessScopesOverlap(change.scope, stagedChange.scope)
    )
    if (!overlapping.length) continue
    changed = changed.filter(change => !overlapping.includes(change))
    const previousScopes = overlapping.map(change => change.previousScope).filter(Boolean)
    const authorizationIds = overlapping.flatMap(change => change.authorizationIds ?? [])
    Object.assign(stagedChange, {
      previousScope: previousScopes.includes('folder+contents')
        ? 'folder+contents'
        : previousScopes[0],
      ...(authorizationIds.length ? { authorizationIds: [...new Set(authorizationIds)] } : {})
    })
  }
  const pending = pendingAccessGrants.map(grant => ({
    subject: { type: grant.subjectType, iri: grant.subjectValue },
    role: grant.role,
    label: grant.label,
    scope: grant.scope
  }))
  const reconciledPending: AccessChange[] = []
  for (const pendingChange of pending) {
    const overlapping = changed.filter(change =>
      change.subject.type === pendingChange.subject.type &&
      change.subject.iri === pendingChange.subject.iri &&
      accessScopesOverlap(change.scope, pendingChange.scope)
    )
    changed = changed.filter(change => !overlapping.includes(change))
    if (overlapping.length) {
      const previousScopes = overlapping.map(change => change.previousScope).filter(Boolean)
      const authorizationIds = overlapping.flatMap(change => change.authorizationIds ?? [])
      reconciledPending.push({
        ...pendingChange,
        previousScope: previousScopes.includes('folder+contents')
          ? 'folder+contents'
          : previousScopes[0],
        ...(authorizationIds.length ? { authorizationIds: [...new Set(authorizationIds)] } : {})
      })
    } else {
      reconciledPending.push(pendingChange)
    }
  }
  const changes = [
    ...generalAccessChanges,
    ...changed,
    ...reconciledPending
  ].sort((left, right) => Number(left.role !== 'No Access') - Number(right.role !== 'No Access'))
  return changes.map(change => {
    const publicChange = { ...change } as PlannedAccessChange
    delete publicChange.initialRole
    return publicChange
  })
}
