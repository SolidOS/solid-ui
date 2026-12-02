import { PUBLIC_ACCESS_ROLES as e, Public as t, solidLogicSingleton as n } from "solid-logic";
// src/components/access-control-modal/applyAccessChanges.ts
async function r(e, t, r = {}) {
	let c = [], l = r.containerScope ?? "file", u = new URL(e).pathname.endsWith("/"), d = n.acl, f = {
		file: d.planGrant,
		container: d.planGrantContainer,
		contents: d.planGrantContainerContents,
		"folder+contents": d.planGrantContainerAndContents
	}, p = {
		file: d.planRevoke,
		container: d.planRevokeContainer,
		contents: d.planRevokeContainerContents,
		"folder+contents": d.planRevoke
	}, m = [...t].sort((e, t) => Number(i(t.role)) - Number(i(e.role))), h = !1, g = /* @__PURE__ */ new Set();
	for (let t of m) {
		if (g.has(t)) continue;
		let { subject: n, role: r, scope: v, previousScope: y } = t, b = a(u ? v ?? l : "file"), x = u ? _(t, m, g) : void 0;
		x && g.add(x);
		try {
			if (h && !i(r)) throw Error("Access change was not applied because a replacement Control grant failed.");
			let t = r === "No Access" || r === "Mixed permissions" ? void 0 : o(n, r), a = x && y && v && x.previousScope && x.scope ? await d.planSwapContainerAccess(e, n, [{
				previousScope: y,
				scope: v,
				modes: s(t)
			}, {
				previousScope: x.previousScope,
				scope: x.scope,
				modes: s(o(n, x.role))
			}]) : u && y ? await d.planChangeContainerAccess(e, n, {
				previousScope: y,
				scope: b === "container" ? "folder" : b === "file" ? y : b,
				modes: t,
				revoke: r === "No Access"
			}) : r === "No Access" ? await p[b](e, n) : await f[b](e, n, s(t));
			await d.applyPlan(a);
		} catch (e) {
			(i(r) || x && i(x.role)) && (h = !0);
			for (let n of x ? [t, x] : [t]) c.push({
				action: n.role === "No Access" ? "revoke" : "grant",
				targetUri: n.subject.iri,
				label: n.label,
				role: n.role,
				scope: a(u ? n.scope ?? l : "file"),
				message: e instanceof Error ? e.message : "Unable to apply access change."
			});
		}
	}
	function _(e, t, n) {
		if (e.role !== "No Access" && e.role !== "Mixed permissions" && (e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder")) return t.find((t) => t !== e && !n.has(t) && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && t.role !== "No Access" && t.role !== "Mixed permissions" && t.previousScope === e.scope && t.scope === e.previousScope);
	}
	return c;
}
function i(e) {
	return e === "Owner" || e === "Owner (write locked)" || e === "Admin";
}
function a(e) {
	return e === "folder" ? "container" : e;
}
function o(r, i) {
	if (i === "Mixed permissions") throw Error("Choose an access role before adding access.");
	if (r.type === "agentClass" && r.iri === t.iri) {
		let t = e.find((e) => e === i);
		if (!t) throw Error(`Public access does not support the ${i} role.`);
		return n.acl.modesFromPublicRole(t);
	}
	return n.acl.modesFromRole(i);
}
function s(e) {
	if (!e) throw Error("Choose an access role before adding access.");
	return e;
}
export { r as applyAccessChanges };

//# sourceMappingURL=applyAccessChanges.esm.js.map