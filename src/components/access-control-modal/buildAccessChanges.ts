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
  const changed = changedAccessGrants.flatMap(({ subjects, role, scope, initialScope }) =>
    subjects.map(subject => ({
      subject,
      role,
      label: getAccessSubjectLabel(subject),
      scope,
      previousScope: initialScope
    }))
  )
  changed.sort((left, right) => {
    if (left.subject.type !== right.subject.type || left.subject.iri !== right.subject.iri) return 0
    return Number(left.role !== 'No Access') - Number(right.role !== 'No Access')
  })
  return [
    ...generalAccessChanges,
    ...changed,
    ...pendingAccessGrants.map(grant => ({
      subject: { type: grant.subjectType, iri: grant.subjectValue },
      role: grant.role,
      label: grant.label,
      scope: grant.scope
    }))
  ]
}
