import { getAccessSubjectLabel } from './accessGrantDrafts'
import type { AccessChange, ChangedAccessGrant, PendingAccessGrant } from './types'
import type { ContainerAccessScope } from 'solid-logic'

export type AccessChangeDrafts = {
  pendingAccessGrants: PendingAccessGrant[]
  generalAccessChanges: AccessChange[]
  changedAccessGrants: ChangedAccessGrant[]
}

export function accessScopesOverlap (
  left: ContainerAccessScope | undefined,
  right: ContainerAccessScope | undefined
): boolean {
  const first = left ?? 'folder+contents'
  const second = right ?? 'folder+contents'
  return first === 'folder+contents' || second === 'folder+contents' || first === second
}

export function buildAccessChanges ({
  pendingAccessGrants,
  generalAccessChanges,
  changedAccessGrants
}: AccessChangeDrafts): AccessChange[] {
  let changed = changedAccessGrants.flatMap(({ authorizations, subjects, role, scope, initialScope }) =>
    subjects.map(subject => ({
      subject,
      role,
      label: getAccessSubjectLabel(subject),
      scope,
      previousScope: initialScope,
      authorizationIds: subjects.length === 1
        ? authorizations?.map(authorization => authorization.id).filter((id): id is string => Boolean(id))
        : undefined
    }))
  )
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
  return [
    ...generalAccessChanges,
    ...changed,
    ...reconciledPending
  ].sort((left, right) => Number(left.role !== 'No Access') - Number(right.role !== 'No Access'))
}
