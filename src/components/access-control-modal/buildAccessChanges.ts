import { getAccessSubjectLabel } from './accessGrantDrafts'
import type { AccessChange, ChangedAccessGrant, PendingAccessGrant } from './types'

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
  const changed = changedAccessGrants.flatMap(({ authorizations, subjects, role, scope, initialScope }) =>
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
  return [
    ...generalAccessChanges,
    ...changed,
    ...pendingAccessGrants.map(grant => ({
      subject: { type: grant.subjectType, iri: grant.subjectValue },
      role: grant.role,
      label: grant.label,
      scope: grant.scope
    }))
  ].sort((left, right) => Number(left.role !== 'No Access') - Number(right.role !== 'No Access'))
}
