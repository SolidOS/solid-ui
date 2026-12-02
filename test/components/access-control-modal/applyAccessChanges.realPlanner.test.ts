import { beforeEach, describe, expect, it, vi } from 'vitest'
import { solidLogicSingleton } from 'solid-logic'
import { applyAccessChanges } from '../../../src/components/access-control-modal/applyAccessChanges'

const container = 'https://example.com/container/'
const aclUrl = `${container}.acl`
const alice = 'https://example.com/alice#me'
const bob = 'https://example.com/bob#me'

const conditionalAcl = `@prefix acl: <http://www.w3.org/ns/auth/acl#>.
  <#alice> a acl:Authorization;
    acl:accessTo <${container}>;
    acl:default <${container}>;
    acl:agent <${alice}>;
    acl:mode acl:Read;
    acl:condition [ acl:description "restricted" ].
  <#bob> a acl:Authorization;
    acl:accessTo <${container}>;
    acl:default <${container}>;
    acl:agent <${bob}>;
    acl:mode acl:Read, acl:Write.`

const mixedAcl = `@prefix acl: <http://www.w3.org/ns/auth/acl#>.
  <#alice-folder> a acl:Authorization;
    acl:accessTo <${container}>;
    acl:agent <${alice}>;
    acl:mode acl:Read.
  <#alice-contents> a acl:Authorization;
    acl:default <${container}>;
    acl:agent <${alice}>;
    acl:mode acl:Read, acl:Write.`

describe('applyAccessChanges with the real ACL planner', () => {
  let appliedPlan: any
  let aclSource = conditionalAcl

  beforeEach(() => {
    appliedPlan = undefined
    aclSource = conditionalAcl
    const fetcher = solidLogicSingleton.store.fetcher as any
    fetcher._fetch = vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'HEAD') {
        return new Response(null, { headers: { Link: `<${aclUrl}>; rel="acl"` } })
      }
      if (url === aclUrl) {
        return new Response(aclSource, { headers: { 'Content-Type': 'text/turtle' } })
      }
      return new Response(null, { status: 404 })
    })
    vi.spyOn(solidLogicSingleton.acl, 'applyPlan').mockImplementation(async plan => {
      appliedPlan = plan
      return new Response(null, { status: 204 })
    })
  })

  it('preserves conditions and unrelated recipients during a real scope transition', async () => {
    const errors = await applyAccessChanges(container, [{
      subject: { type: 'agent', iri: alice },
      label: 'Alice',
      role: 'Viewer',
      previousScope: 'folder+contents',
      scope: 'contents'
    }])

    expect(errors).toEqual([])
    expect(appliedPlan).toBeDefined()
    expect(appliedPlan.where).toEqual(expect.arrayContaining([
      expect.objectContaining({ object: expect.objectContaining({ value: 'restricted' }) })
    ]))
    expect(appliedPlan.deletes.some(statement => statement.object?.value === bob)).toBe(false)
    expect(appliedPlan.inserts).toEqual(expect.arrayContaining([
      expect.objectContaining({
        predicate: expect.objectContaining({ value: 'http://www.w3.org/ns/auth/acl#default' }),
        object: expect.objectContaining({ value: container })
      }),
      expect.objectContaining({
        predicate: expect.objectContaining({ value: 'http://www.w3.org/ns/auth/acl#condition' }),
        object: expect.objectContaining({ termType: 'Variable', value: 'condition_1_1' })
      })
    ]))
  })

  it('uses the real planner for a scope-only Mixed permissions change', async () => {
    aclSource = mixedAcl
    const errors = await applyAccessChanges(container, [{
      subject: { type: 'agent', iri: alice },
      label: 'Alice',
      role: 'Mixed permissions',
      previousScope: 'folder',
      scope: 'folder+contents'
    }])

    expect(errors).toEqual([])
    expect(appliedPlan).toBeDefined()
    expect(appliedPlan.deletes.length).toBeGreaterThan(0)
    expect(appliedPlan.inserts.length).toBeGreaterThan(0)
    expect(appliedPlan.deletes.concat(appliedPlan.inserts).some(statement =>
      statement.predicate.value === 'http://www.w3.org/ns/auth/acl#accessTo' &&
      statement.object.value === container)).toBe(true)
    expect(appliedPlan.deletes.concat(appliedPlan.inserts).some(statement =>
      statement.predicate.value === 'http://www.w3.org/ns/auth/acl#default' &&
      statement.object.value === container)).toBe(true)
  })
})
