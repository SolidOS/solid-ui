import { PUBLIC_ACCESS_ROLES, Public, solidLogicSingleton, type ContainerAccessScope } from 'solid-logic'
import type { AccessChange, AccessSaveError, AccessSaveScope } from './types'

export async function applyAccessChanges (
  subjectUri: string,
  accessChanges: AccessChange[],
  options: { containerScope?: AccessSaveScope } = {}
): Promise<AccessSaveError[]> {
  const errors: AccessSaveError[] = []
  const scope = options.containerScope ?? 'file'
  const isContainer = new URL(subjectUri).pathname.endsWith('/')
  const acl = solidLogicSingleton.acl
  const grantPlanners = {
    file: acl.planGrant,
    container: acl.planGrantContainer,
    contents: acl.planGrantContainerContents,
    'folder+contents': acl.planGrantContainerAndContents
  }
  const revokePlanners = {
    file: acl.planRevoke,
    container: acl.planRevokeContainer,
    contents: acl.planRevokeContainerContents,
    'folder+contents': acl.planRevoke
  }

  const orderedChanges = [...accessChanges].sort((left, right) =>
    Number(isControlGrant(right.role)) - Number(isControlGrant(left.role)) ||
    Number(isDestructiveControlChange(left)) - Number(isDestructiveControlChange(right)))
  let controlGrantFailed = false
  const handled = new Set<AccessChange>()

  for (const change of orderedChanges) {
    if (handled.has(change)) continue
    const { subject, role, scope: changeScope, previousScope } = change
    const selectedScope = isContainer ? (changeScope ?? scope) : 'file'
    const saveScope = toAccessSaveScope(selectedScope)
    const partner = isContainer ? findSwapPartner(change, orderedChanges, handled) : undefined
    if (partner) handled.add(partner)
    try {
      if (controlGrantFailed && (!isControlGrant(role) || isDestructiveControlChange(change))) {
        throw new Error('Access change was not applied because a replacement Control grant failed.')
      }
      const modes = role === 'No Access' || role === 'Mixed permissions' ? undefined : getModes(subject, role)
      const plan = partner && previousScope && changeScope && partner.previousScope && partner.scope
        ? await acl.planSwapContainerAccess(subjectUri, subject, [
          {
            previousScope,
            scope: changeScope,
            modes: requireModes(modes),
            authorizationIds: change.authorizationIds
          },
          {
            previousScope: partner.previousScope,
            scope: partner.scope,
            modes: requireModes(getModes(subject, partner.role)),
            authorizationIds: partner.authorizationIds
          }
        ])
        : isContainer && previousScope
          ? await acl.planChangeContainerAccess(subjectUri, subject, {
            previousScope,
            scope: saveScope === 'container' ? 'folder' : saveScope === 'file' ? previousScope : saveScope,
            modes,
            revoke: role === 'No Access',
            authorizationIds: change.authorizationIds
          })
          : role === 'No Access'
            ? await revokePlanners[saveScope](subjectUri, subject)
            : await grantPlanners[saveScope](subjectUri, subject, requireModes(modes))

      await acl.applyPlan(plan)
    } catch (error) {
      if (isControlGrant(role) || (partner && isControlGrant(partner.role))) controlGrantFailed = true
      for (const failed of partner ? [change, partner] : [change]) {
        errors.push({
          action: failed.role === 'No Access' ? 'revoke' : 'grant',
          targetUri: failed.subject.iri,
          label: failed.label,
          role: failed.role,
          scope: toAccessSaveScope(isContainer ? (failed.scope ?? scope) : 'file'),
          message: error instanceof Error
            ? error.message
            : 'Unable to apply access change.'
        })
      }
    }
  }

  function findSwapPartner (change: AccessChange, changes: AccessChange[], handled: Set<AccessChange>): AccessChange | undefined {
    if (change.role === 'No Access' || change.role === 'Mixed permissions' ||
        !((change.previousScope === 'folder' && change.scope === 'contents') ||
          (change.previousScope === 'contents' && change.scope === 'folder'))) return undefined

    return changes.find(candidate =>
      candidate !== change && !handled.has(candidate) &&
      candidate.subject.type === change.subject.type && candidate.subject.iri === change.subject.iri &&
      candidate.role !== 'No Access' && candidate.role !== 'Mixed permissions' &&
      candidate.previousScope === change.scope && candidate.scope === change.previousScope)
  }

  return errors
}

function isControlGrant (role: AccessChange['role']): boolean {
  return role === 'Owner' || role === 'Admin'
}

function isDestructiveControlChange (change: AccessChange): boolean {
  return isControlGrant(change.role) &&
    change.previousScope === 'folder+contents' &&
    (change.scope === 'folder' || change.scope === 'contents')
}

function toAccessSaveScope (scope: ContainerAccessScope | AccessSaveScope): AccessSaveScope {
  return scope === 'folder' ? 'container' : scope
}

function getModes (subject: AccessChange['subject'], role: AccessChange['role']) {
  if (role === 'Mixed permissions') throw new Error('Choose an access role before adding access.')
  if (subject.type === 'agentClass' && subject.iri === Public.iri) {
    const publicRole = PUBLIC_ACCESS_ROLES.find(candidate => candidate === role)
    if (!publicRole) {
      throw new Error(`Public access does not support the ${role} role.`)
    }

    return solidLogicSingleton.acl.modesFromPublicRole(publicRole)
  }

  return solidLogicSingleton.acl.modesFromRole(role)
}

function requireModes (modes: ReturnType<typeof getModes> | undefined) {
  if (!modes) throw new Error('Choose an access role before adding access.')
  return modes
}
