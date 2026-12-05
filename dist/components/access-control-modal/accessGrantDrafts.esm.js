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
function f(e = []) {
	return e.some((e) => e.condition?.length) ? "This access has conditional permissions. Please update it in the app that created them." : "This access has different permission rules that cannot be changed here.";
}
function p(e, t) {
	let n = e ?? "folder+contents", r = t ?? "folder+contents";
	return n === "folder+contents" || r === "folder+contents" || n === r;
}
function m(e, t) {
	return {
		...e,
		agent: t.filter((e) => e.type === "agent").map((e) => e.iri),
		agentClass: t.filter((e) => e.type === "agentClass").map((e) => e.iri),
		agentGroup: t.filter((e) => e.type === "agentGroup").map((e) => e.iri),
		origin: t.filter((e) => e.type === "origin").map((e) => e.iri)
	};
}
function h(e, t, n = !1) {
	return r(e, {
		...t,
		id: t.id ?? c(t),
		blankNode: !1,
		mode: [...t.mode],
		accessTo: t.accessTo ?? [],
		default: t.default ?? [],
		condition: t.condition ?? []
	}, n) ?? "folder+contents";
}
function g(e, t, n, r = !1) {
	if (!n) return "folder+contents";
	let i = e.filter((e) => e.agentClass.includes(t)).map((e) => h(n, e, r));
	return i.includes("folder+contents") || i.includes("folder") && i.includes("contents") ? "folder+contents" : i[0] ?? "folder+contents";
}
function _(e, t, n, r = !1) {
	let i = e.filter((e) => e.agentClass.includes(t)), a = (e, n) => {
		let r = new Set(n.map(d));
		return {
			id: `${t}:${e}`,
			scope: e,
			role: n.some((e) => e.condition?.length) || r.size !== 1 ? "Mixed permissions" : [...r][0],
			authorizations: n
		};
	};
	if (!n) return i.length ? [a("folder+contents", i)] : [{
		id: `${t}:folder+contents`,
		scope: "folder+contents",
		role: "No Access"
	}];
	let o = /* @__PURE__ */ new Map();
	for (let e of i) {
		let t = h(n, e, r);
		o.set(t, [...o.get(t) ?? [], e]);
	}
	let s = [...o.entries()].map(([e, t]) => a(e, t));
	if (s.some((e) => e.scope === "folder+contents")) return s;
	let c = s.filter((e) => e.scope === "folder"), l = s.filter((e) => e.scope === "contents");
	if (!c.length && !l.length) return [{
		id: `${t}:folder+contents`,
		scope: "folder+contents",
		role: "No Access"
	}];
	if (c.length === 1 && l.length === 1 && i.length === 2 && i.every((e) => !e.condition?.length) && c[0].role === l[0].role && [...new Set(i[0].mode)].sort().join("|") === [...new Set(i[1].mode)].sort().join("|")) return [{
		id: `${t}:folder+contents`,
		scope: "folder+contents",
		role: c[0].role,
		authorizations: i
	}];
	let u = c.length ? c : [{
		id: `${t}:folder`,
		scope: "folder",
		role: "No Access"
	}], f = l.length ? l : [{
		id: `${t}:contents`,
		scope: "contents",
		role: "No Access"
	}];
	return [...u, ...f];
}
function v(e, t = {}) {
	let n = l(e), r = t.resource?.endsWith("/") ? t.resource : void 0, i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		let c = r ? h(r, {
			...e,
			id: n[a]
		}, t.inherited) : void 0;
		for (let t of s(o(e))) {
			let e = `${t.type}:${t.iri}`, n = i.get(e) ?? {
				subject: t,
				scopes: /* @__PURE__ */ new Map()
			}, r = c === "folder+contents" ? ["folder", "contents"] : [c ?? "file"];
			for (let e of r) n.scopes.set(e, [...n.scopes.get(e) ?? [], a]);
			i.set(e, n);
		}
	});
	let a = /* @__PURE__ */ new Map();
	for (let { subject: e, scopes: t } of i.values()) {
		let n = t.get("folder");
		n && JSON.stringify(n) === JSON.stringify(t.get("contents")) && (t.delete("folder"), t.delete("contents"), t.set("folder+contents", n));
		for (let [n, r] of t) {
			let t = n === "file" ? void 0 : n, i = JSON.stringify([r, t]), o = a.get(i) ?? {
				subjects: [],
				indices: r,
				scope: t
			};
			o.subjects.push(e), a.set(i, o);
		}
	}
	return [...a.values()].map(({ subjects: t, indices: r, scope: i }) => {
		let a = e[r[0]], s = m(a, t), c = (e) => [...new Set(e.mode)].sort().join("|"), l = r.every((t) => c(e[t]) === c(a)) ? d(a) : "Mixed permissions", f = l === "No Access" && a.mode.length ? "Mixed permissions" : l;
		return {
			id: `${r.map((e) => n[e]).join("|")}${i ? `:${i}` : ""}`,
			authorization: s,
			authorizations: r.map((t) => o(e[t])),
			subjects: t,
			role: f,
			initialRole: f,
			scope: i,
			initialScope: i,
			subjectLabel: u(s)
		};
	});
}
function y(e) {
	return [...e].sort((t, n) => {
		let r = t.role === "Owner", i = n.role === "Owner";
		return r && !i ? -1 : !r && i ? 1 : e.indexOf(t) - e.indexOf(n);
	});
}
function b(e) {
	return y(e).filter(({ role: e, initialRole: t, scope: n, initialScope: r, subjects: i }) => (e !== "No Access" || t !== "No Access") && (e !== t || n !== r) && i.length > 0).map(({ authorization: e, authorizations: t, subjects: n, role: r, scope: i, initialScope: a, initialRole: o }) => ({
		authorization: e,
		...t ? { authorizations: t } : {},
		subjects: n,
		role: r,
		scope: i,
		initialScope: a,
		...o === "No Access" ? { initialRole: o } : {}
	}));
}
function x(e) {
	let n = e.filter((e) => e.agentClass.includes(t.iri)).flatMap((e) => e.mode);
	return n.length ? i.acl.roleFromModes(n) : "No Access";
}
function S(e) {
	let t = e.filter((e) => e.agentClass.includes(n.iri)).flatMap((e) => e.mode);
	return t.length ? i.acl.publicRoleFromModes(t) : "No Access";
}
function C(r) {
	return r.iri === t.iri ? "Authenticated users" : r.iri === n.iri ? "Public" : e(a(r.iri)).trim() || r.iri;
}
function w(e) {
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
function T(e, t, n, r, i) {
	let a = { ...n }, o = (e) => e.type === a.subjectType && e.iri === a.subjectValue, s = t.findIndex((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue), c = e.filter((e) => e.role !== "No Access" && e.subjects.some(o)), l = s >= 0 ? t[s] : c[0];
	r && l && (a.scope = l.scope === "contents" ? "folder" : "contents");
	let d = e.find((e) => e.role !== "No Access" && e.subjects.some(o) && p(e.scope, a.scope) && (e.role === "Mixed permissions" || e.authorizations?.some((e) => e.condition?.length)));
	if (d) return { error: {
		action: "input",
		targetUri: a.subjectValue,
		label: a.label,
		message: f(d.authorizations)
	} };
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
	if (t.filter((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue).length + c.length >= 2) return { error: {
		action: "input",
		targetUri: a.subjectValue,
		label: a.label,
		message: `${a.label} already has access.`
	} };
	if (l && (l.scope ?? "folder+contents") === "folder+contents") {
		let n = s < 0 ? c[0] : void 0, r = n?.authorizations?.some((e) => e.condition?.length) ?? !1;
		if (n && (n.role === "Mixed permissions" || r)) return { error: {
			action: "input",
			targetUri: a.subjectValue,
			label: a.label,
			message: f(n.authorizations)
		} };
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
				let a = m(t.authorization, r);
				return [{
					...t,
					authorization: a,
					subjects: r,
					subjectLabel: u(a)
				}, {
					...t,
					id: i,
					authorization: m(t.authorization, n),
					subjects: n,
					subjectLabel: C(n[0]),
					scope: "folder"
				}];
			});
		}
	}
	return {
		drafts: e,
		pending: [...t, a]
	};
}
export { p as accessScopesOverlap, m as authorizationForSubjects, v as createAccessGrantDrafts, c as getAccessGrantId, l as getAccessGrantIds, y as getAccessGrantViewModels, C as getAccessSubjectLabel, x as getAuthenticatedAccessRole, h as getAuthorizationContainerScope, d as getAuthorizationRole, s as getAuthorizationSubjectEntries, u as getAuthorizationSubjectLabel, b as getChangedAccessGrants, _ as getGeneralAccessEntries, g as getGeneralAccessScope, f as getMixedPermissionsMessage, S as getPublicAccessRole, o as getSharedAuthorization, T as stagePendingAccessGrant, w as validateAccessGrantScopes };

//# sourceMappingURL=accessGrantDrafts.esm.js.map