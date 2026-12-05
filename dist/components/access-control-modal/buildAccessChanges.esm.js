import { accessScopesOverlap as e, getAccessSubjectLabel as t } from "./accessGrantDrafts.esm.js";
// src/components/access-control-modal/buildAccessChanges.ts
function n({ pendingAccessGrants: n, generalAccessChanges: r, changedAccessGrants: i }) {
	let a = i.flatMap(({ authorizations: e, subjects: n, role: r, scope: i, initialScope: a, initialRole: o }) => n.map((s) => ({
		subject: s,
		role: r,
		label: t(s),
		scope: i,
		previousScope: a,
		...o ? { initialRole: o } : {},
		authorizationIds: n.length === 1 ? e?.map((e) => e.id).filter((e) => !!e) : void 0
	}))), o = a.filter((e) => e.initialRole === "No Access" && e.role !== "No Access");
	for (let t of o) {
		let n = a.filter((n) => n !== t && n.initialRole !== "No Access" && n.subject.type === t.subject.type && n.subject.iri === t.subject.iri && e(n.scope, t.scope));
		if (!n.length) continue;
		a = a.filter((e) => !n.includes(e));
		let r = n.map((e) => e.previousScope).filter(Boolean), i = n.flatMap((e) => e.authorizationIds ?? []);
		Object.assign(t, {
			previousScope: r.includes("folder+contents") ? "folder+contents" : r[0],
			...i.length ? { authorizationIds: [...new Set(i)] } : {}
		});
	}
	let s = n.map((e) => ({
		subject: {
			type: e.subjectType,
			iri: e.subjectValue
		},
		role: e.role,
		label: e.label,
		scope: e.scope
	})), c = [];
	for (let t of s) {
		let n = a.filter((n) => n.subject.type === t.subject.type && n.subject.iri === t.subject.iri && e(n.scope, t.scope));
		if (a = a.filter((e) => !n.includes(e)), n.length) {
			let e = n.map((e) => e.previousScope).filter(Boolean), r = n.flatMap((e) => e.authorizationIds ?? []);
			c.push({
				...t,
				previousScope: e.includes("folder+contents") ? "folder+contents" : e[0],
				...r.length ? { authorizationIds: [...new Set(r)] } : {}
			});
		} else c.push(t);
	}
	return [
		...r,
		...a,
		...c
	].sort((e, t) => Number(e.role !== "No Access") - Number(t.role !== "No Access")).map((e) => {
		let t = { ...e };
		return delete t.initialRole, t;
	});
}
export { n as buildAccessChanges };

//# sourceMappingURL=buildAccessChanges.esm.js.map