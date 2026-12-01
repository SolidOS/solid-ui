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

  for (const { subject, label, role, scope: changeScope, previousScope } of accessChanges) {
    const selectedScope = isContainer ? (changeScope ?? scope) : 'file'
    const saveScope = toAccessSaveScope(selectedScope)
    try {
      const modes = role === 'No Access' || role === 'Mixed permissions' ? undefined : getModes(subject, role)
      const plan = isContainer && previousScope
        ? await acl.planChangeContainerAccess(subjectUri, subject, {
          previousScope,
          scope: saveScope === 'container' ? 'folder' : saveScope === 'file' ? previousScope : saveScope,
          modes,
          revoke: role === 'No Access'
        })
        : role === 'No Access'
          ? await revokePlanners[saveScope](subjectUri, subject)
          : await grantPlanners[saveScope](subjectUri, subject, requireModes(modes))

      await acl.applyPlan(plan)
    } catch (error) {
      errors.push({
        action: role === 'No Access' ? 'revoke' : 'grant',
        targetUri: subject.iri,
        label,
        role,
        scope: saveScope,
        message: error instanceof Error
          ? error.message
          : 'Unable to apply access change.'
      })
    }
  }

  return errors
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
