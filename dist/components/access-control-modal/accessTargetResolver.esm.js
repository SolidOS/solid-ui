import { label as e } from "../../utils/label.esm.js";
import { solidLogicSingleton as t } from "solid-logic";
import { sym as n } from "rdflib";
import { html as r } from "lit";
import i from "../../lib/ns.esm.js";
import "../../_virtual/~icons/lucide/globe.esm.js";
import { dedupeByKey as a, dedupeComboboxOptions as o, isAbsoluteHttpUri as s, isOriginUrl as c, normalizeOriginInput as l } from "./helpers.esm.js";
// src/components/access-control-modal/accessTargetResolver.ts
var u = [
	"contacts",
	"friends",
	"groups"
];
async function d(e) {
	let n = l(e);
	return n ? {
		kind: "origin",
		subjectValue: n
	} : c(e) ? {
		kind: "origin",
		subjectValue: new URL(e).origin
	} : await t.acl.classifyAccessControlSubject(e);
}
async function f(r, i) {
	if (!r || r.kind === "origin") return r?.subjectValue;
	let a = n(r.subjectValue);
	await t.store.fetcher.load(a.doc());
	let o = i?.trim() || e(a).trim();
	if (!o) throw Error("The access target has no usable display label.");
	return o;
}
async function p(e, t) {
	let n = await d(e);
	if (!n) return;
	let r = await f(n, t);
	if (r) return {
		subjectType: n.kind,
		subjectValue: n.subjectValue,
		label: r,
		targetKind: n.kind === "origin" ? "origin" : void 0
	};
}
async function m(e) {
	let t = await p(e);
	return t ? {
		label: t.label,
		value: e
	} : void 0;
}
async function h(e) {
	let t = l(e);
	if (t) return [{
		label: `Use origin ${t}`,
		value: t,
		targetKind: "origin",
		icon: r`<icon-lucide-globe></icon-lucide-globe>`
	}];
	if (!s(e)) return [];
	if (c(e)) return [{
		label: `Use origin ${new URL(e).origin}`,
		value: new URL(e).origin,
		targetKind: "origin",
		icon: r`<icon-lucide-globe></icon-lucide-globe>`
	}];
	let n = await m(e);
	return o(n ? [n] : []);
}
async function g(e) {
	try {
		let n = t.authn.currentUser();
		if (!n) return [];
		await t.profile.loadProfile(n);
		let a = t.store;
		return a.each(n, i.acl("trustedApp")).flatMap((t) => {
			let n = a.any(t, i.acl("origin"));
			if (!n || !c(n.value)) return [];
			let o = new URL(n.value).origin;
			return e && !`${o} trusted app`.toLowerCase().includes(e.toLowerCase()) ? [] : [{
				label: `Trusted app: ${o}`,
				value: o,
				targetKind: "trustedApp",
				icon: r`<icon-lucide-globe></icon-lucide-globe>`
			}];
		});
	} catch {
		return [];
	}
}
var _ = async (e, n) => {
	let r = e.trim(), i = await h(r), o = await g(r);
	if (r.length < 2) return a([
		...i,
		...o,
		...i.length ? i : [{
			label: "Type at least 2 characters to search",
			value: "",
			selectable: !1
		}]
	], (e) => typeof e.value == "string" ? `${e.value}:${e.targetKind ?? "default"}` : void 0);
	let s = [];
	try {
		s = await t.directory.search({
			query: r,
			sources: u,
			maxFoafDistance: n?.maxFriendDistance ?? 0
		});
	} catch (e) {
		if (!i.length && !o.length) throw e;
	}
	let c = (await Promise.all(s.map(async (e) => {
		try {
			let t = await p(e.uri, e.label);
			return t ? {
				entry: e,
				label: t.label
			} : void 0;
		} catch {}
	}))).filter((e) => e !== void 0).map(({ entry: e, label: t }) => ({
		label: t,
		value: e.uri,
		subjectType: e.subjectType
	}));
	return a([
		...i,
		...o,
		...c
	], (e) => typeof e.value == "string" ? `${e.value}:${e.targetKind ?? "default"}` : void 0);
};
export { u as ACCESS_DIRECTORY_SOURCES, _ as accessPrincipalOptionsProvider, p as resolveAccessTarget };

//# sourceMappingURL=accessTargetResolver.esm.js.map