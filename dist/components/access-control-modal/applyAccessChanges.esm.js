import { PUBLIC_ACCESS_ROLES as e, Public as t, solidLogicSingleton as n } from "solid-logic";
// src/components/access-control-modal/applyAccessChanges.ts
async function r(e, t, r = {}) {
	let u = [], d = new URL(e).pathname.endsWith("/"), f = r.containerScope ?? (d ? "folder+contents" : "file"), p = n.acl, m = {
		file: p.planGrant,
		container: p.planGrantContainer,
		contents: p.planGrantContainerContents,
		"folder+contents": p.planGrantContainerAndContents
	}, h = {
		file: p.planRevoke,
		container: p.planRevokeContainer,
		contents: p.planRevokeContainerContents,
		"folder+contents": p.planRevoke
	}, g = [...t].sort((e, t) => Number(i(t.role)) - Number(i(e.role)) || Number(a(e)) - Number(a(t))), _ = /* @__PURE__ */ new Map();
	for (let t of g) if (d && a(t) && o(t, g)) try {
		let n = s(t.scope ?? f);
		_.set(t, { plan: await p.planChangeContainerAccess(e, t.subject, {
			previousScope: t.previousScope,
			scope: n === "container" ? "folder" : n === "file" ? t.previousScope : n,
			modes: l(c(t.subject, t.role)),
			authorizationIds: t.authorizationIds
		}) });
	} catch (e) {
		_.set(t, { error: e });
	}
	let v = [..._.values()].some((e) => e.error !== void 0), y = /* @__PURE__ */ new Set();
	for (let t of g) {
		if (y.has(t)) continue;
		let { subject: n, role: r, scope: o, previousScope: x } = t, S = s(d ? o ?? f : "file"), C = d ? b(t, g, y) : void 0;
		C && y.add(C);
		try {
			let s = _.get(t);
			if (s?.error) throw s.error;
			if (v && (!i(r) || a(t))) throw Error("Access change was not applied because a replacement Control grant failed.");
			let u = r === "No Access" || r === "Mixed permissions" ? void 0 : c(n, r), f = s?.plan ?? (C && x && o && C.previousScope && C.scope ? await p.planSwapContainerAccess(e, n, [{
				previousScope: x,
				scope: o,
				modes: l(u),
				authorizationIds: t.authorizationIds
			}, {
				previousScope: C.previousScope,
				scope: C.scope,
				modes: l(c(n, C.role)),
				authorizationIds: C.authorizationIds
			}]) : d && x ? await p.planChangeContainerAccess(e, n, {
				previousScope: x,
				scope: S === "container" ? "folder" : S === "file" ? x : S,
				modes: u,
				revoke: r === "No Access",
				authorizationIds: t.authorizationIds
			}) : r === "No Access" ? await h[S](e, n) : await m[S](e, n, l(u)));
			await p.applyPlan(f);
		} catch (e) {
			(i(r) || C && i(C.role)) && (v = !0);
			for (let n of C ? [t, C] : [t]) u.push({
				action: n.role === "No Access" ? "revoke" : "grant",
				targetUri: n.subject.iri,
				label: n.label,
				role: n.role,
				scope: s(d ? n.scope ?? f : "file"),
				message: e instanceof Error ? e.message : "Unable to apply access change."
			});
		}
	}
	function b(e, t, n) {
		if (e.role !== "No Access" && e.role !== "Mixed permissions" && (e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder")) return t.find((t) => t !== e && !n.has(t) && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && t.role !== "No Access" && t.role !== "Mixed permissions" && t.previousScope === e.scope && t.scope === e.previousScope);
	}
	return u;
}
function i(e) {
	return e === "Owner" || e === "Admin";
}
function a(e) {
	return !i(e.role) || !e.previousScope || !e.scope ? !1 : e.previousScope === "folder+contents" ? e.scope === "folder" || e.scope === "contents" : e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder";
}
function o(e, t) {
	return t.some((t) => t !== e && a(t) && t.subject.type === e.subject.type && t.subject.iri !== e.subject.iri && t.previousScope === e.scope && t.scope === e.previousScope);
}
function s(e) {
	return e === "folder" ? "container" : e;
}
function c(r, i) {
	if (i === "Mixed permissions") throw Error("Choose an access role before adding access.");
	if (r.type === "agentClass" && r.iri === t.iri) {
		let t = e.find((e) => e === i);
		if (!t) throw Error(`Public access does not support the ${i} role.`);
		return n.acl.modesFromPublicRole(t);
	}
	return n.acl.modesFromRole(i);
}
function l(e) {
	if (!e) throw Error("Choose an access role before adding access.");
	return e;
}
export { r as applyAccessChanges };

//# sourceMappingURL=applyAccessChanges.esm.js.map