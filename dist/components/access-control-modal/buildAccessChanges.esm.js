import { getAccessSubjectLabel as e } from "./accessGrantDrafts.esm.js";
// src/components/access-control-modal/buildAccessChanges.ts
function t({ pendingAccessGrants: t, generalAccessChanges: n, changedAccessGrants: r }) {
	let i = r.flatMap(({ subjects: t, role: n, scope: r, initialScope: i }) => t.map((t) => ({
		subject: t,
		role: n,
		label: e(t),
		scope: r,
		previousScope: i
	})));
	return [
		...n,
		...i,
		...t.map((e) => ({
			subject: {
				type: e.subjectType,
				iri: e.subjectValue
			},
			role: e.role,
			label: e.label,
			scope: e.scope
		}))
	].sort((e, t) => Number(e.role !== "No Access") - Number(t.role !== "No Access"));
}
export { t as buildAccessChanges };

//# sourceMappingURL=buildAccessChanges.esm.js.map