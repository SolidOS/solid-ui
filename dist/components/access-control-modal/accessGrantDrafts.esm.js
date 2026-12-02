import { label as e } from "../../utils/label.esm.js";
import { Authenticated as t, Public as n, classifyAuthorizationScope as r, solidLogicSingleton as i } from "solid-logic";
import { sym as a } from "rdflib";
// src/components/access-control-modal/accessGrantDrafts.ts
function o(e) {
	return {
		...e,
		agentClass: e.agentClass.filter((e) => e !== t.iri && e !== n.iri)
	};
}
function s(e) {
	return [
		{
			type: "agent",
			iris: e.agent
		},
		{
			type: "agentGroup",
			iris: e.agentGroup
		},
		{
			type: "agentClass",
			iris: e.agentClass
		},
		{
			type: "origin",
			iris: e.origin
		}
	].flatMap(({ type: e, iris: t }) => t.map((t) => ({
		type: e,
		iri: t
	})));
}
function c(e) {
	return e.id ? e.id : s(e).map((e) => `${e.type}:${e.iri}`).sort().join("|");
}
function l(e) {
	let t = /* @__PURE__ */ new Map();
	return e.map((e) => {
		let n = c(o(e)), r = t.get(n) ?? 0;
		return t.set(n, r + 1), r === 0 ? n : `${n}#${r}`;
	});
}
function u(t) {
	let n = [
		...t.agent,
		...t.agentGroup,
		...t.agentClass,
		...t.origin
	];
	return n.length ? n.map((t) => e(a(t))).join(", ") : "Unknown access holder";
}
function d(e) {
	return i.acl.roleFromModes(e.mode);
}
function f(e, t) {
	return {
		...e,
		agent: t.filter((e) => e.type === "agent").map((e) => e.iri),
		agentClass: t.filter((e) => e.type === "agentClass").map((e) => e.iri),
		agentGroup: t.filter((e) => e.type === "agentGroup").map((e) => e.iri),
		origin: t.filter((e) => e.type === "origin").map((e) => e.iri)
	};
}
function p(e, t = {}) {
	let n = l(e), i = t.resource?.endsWith("/") ? t.resource : void 0, a = /* @__PURE__ */ new Map();
	e.forEach((e, c) => {
		let l = i ? r(i, {
			...e,
			id: n[c],
			blankNode: !1,
			mode: [...e.mode],
			accessTo: e.accessTo ?? [],
			default: e.default ?? [],
			condition: e.condition ?? []
		}, t.inherited) ?? "folder+contents" : void 0;
		for (let t of s(o(e))) {
			let e = `${t.type}:${t.iri}`, n = a.get(e) ?? {
				subject: t,
				scopes: /* @__PURE__ */ new Map()
			}, r = l === "folder+contents" ? ["folder", "contents"] : [l ?? "file"];
			for (let e of r) n.scopes.set(e, [...n.scopes.get(e) ?? [], c]);
			a.set(e, n);
		}
	});
	let c = /* @__PURE__ */ new Map();
	for (let { subject: e, scopes: t } of a.values()) {
		let n = t.get("folder");
		n && JSON.stringify(n) === JSON.stringify(t.get("contents")) && (t.delete("folder"), t.delete("contents"), t.set("folder+contents", n));
		for (let [n, r] of t) {
			let t = n === "file" ? void 0 : n, i = JSON.stringify([r, t]), a = c.get(i) ?? {
				subjects: [],
				indices: r,
				scope: t
			};
			a.subjects.push(e), c.set(i, a);
		}
	}
	return [...c.values()].map(({ subjects: t, indices: r, scope: i }) => {
		let a = e[r[0]], o = f(a, t), s = (e) => [...new Set(e.mode)].sort().join("|"), c = r.every((t) => s(e[t]) === s(a)) ? d(a) : "Mixed permissions", l = c === "No Access" && a.mode.length ? "Mixed permissions" : c;
		return {
			id: `${r.map((e) => n[e]).join("|")}${i ? `:${i}` : ""}`,
			authorization: o,
			subjects: t,
			role: l,
			initialRole: l,
			scope: i,
			initialScope: i,
			subjectLabel: u(o)
		};
	});
}
function m(e) {
	return [...e].sort((t, n) => {
		let r = t.role === "Owner", i = n.role === "Owner";
		return r && !i ? -1 : !r && i ? 1 : e.indexOf(t) - e.indexOf(n);
	});
}
function h(e) {
	return m(e).filter(({ role: e, initialRole: t, scope: n, initialScope: r, subjects: i }) => (e !== "No Access" || t !== "No Access") && (e !== t || n !== r) && i.length > 0).map(({ authorization: e, subjects: t, role: n, scope: r, initialScope: i }) => ({
		authorization: e,
		subjects: t,
		role: n,
		scope: r,
		initialScope: i
	}));
}
function g(e) {
	let n = e.filter((e) => e.agentClass.includes(t.iri)).flatMap((e) => e.mode);
	return n.length ? i.acl.roleFromModes(n) : "No Access";
}
function _(e) {
	let t = e.filter((e) => e.agentClass.includes(n.iri)).flatMap((e) => e.mode);
	return t.length ? i.acl.publicRoleFromModes(t) : "No Access";
}
function v(r) {
	return r.iri === t.iri ? "Authenticated users" : r.iri === n.iri ? "Public" : e(a(r.iri)).trim() || r.iri;
}
function y(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.filter((e) => e.role !== "No Access")) for (let e of n.subjects) {
		let r = `${e.type}:${e.iri}`, i = t.get(r) ?? [], a = n.scope ?? "folder+contents", o = n.id.startsWith("pending:") || n.role !== n.initialRole || n.scope !== n.initialScope;
		if (i.some((e) => (o || e.changed) && (a === "folder+contents" || e.scope === "folder+contents" || e.scope === a))) return {
			action: "input",
			targetUri: e.iri,
			label: n.subjectLabel,
			message: `Choose non-overlapping folder and contents scopes for ${n.subjectLabel}.`
		};
		t.set(r, [...i, {
			scope: a,
			changed: o
		}]);
	}
}
function b(e, t, n, r, i) {
	let a = { ...n }, o = (e) => e.type === a.subjectType && e.iri === a.subjectValue;
	if (!r) {
		let n = new Map([...t, a].map((e) => [JSON.stringify([
			e.subjectType,
			e.subjectValue,
			e.scope ?? "folder+contents"
		]), e]));
		return {
			drafts: e,
			pending: [...n.values()]
		};
	}
	let s = t.findIndex((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue), c = e.filter((e) => e.role !== "No Access" && e.subjects.some(o));
	if (t.filter((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue).length + c.length >= 2) return { error: {
		action: "input",
		targetUri: a.subjectValue,
		label: a.label,
		message: `${a.label} already has access.`
	} };
	let l = s >= 0 ? t[s] : c[0];
	if (l) {
		let n = l.scope ?? "folder+contents";
		if (a.scope = n === "contents" ? "folder" : "contents", n === "folder+contents") {
			if (s >= 0) a.automaticSplit = { previousScope: t[s].scope }, t = t.map((e, t) => t === s ? {
				...e,
				scope: "folder"
			} : e);
			else {
				let t = c[0], n = t.subjects.filter(o), r = t.subjects.filter((e) => !o(e));
				a.automaticSplit = {
					draftId: r.length ? i : t.id,
					previousScope: t.scope
				}, e = e.flatMap((e) => {
					if (e !== t) return [e];
					if (!r.length) return [{
						...t,
						scope: "folder"
					}];
					let a = f(t.authorization, r);
					return [{
						...t,
						authorization: a,
						subjects: r,
						subjectLabel: u(a)
					}, {
						...t,
						id: i,
						authorization: f(t.authorization, n),
						subjects: n,
						subjectLabel: v(n[0]),
						scope: "folder"
					}];
				});
			}
		}
	}
	return {
		drafts: e,
		pending: [...t, a]
	};
}
export { f as authorizationForSubjects, p as createAccessGrantDrafts, c as getAccessGrantId, l as getAccessGrantIds, m as getAccessGrantViewModels, v as getAccessSubjectLabel, g as getAuthenticatedAccessRole, d as getAuthorizationRole, s as getAuthorizationSubjectEntries, u as getAuthorizationSubjectLabel, h as getChangedAccessGrants, _ as getPublicAccessRole, o as getSharedAuthorization, b as stagePendingAccessGrant, y as validateAccessGrantScopes };

//# sourceMappingURL=accessGrantDrafts.esm.js.map