import { S as e, a as t, c as n, i as r, o as i, p as a, r as o, u as s } from "./components-DUjPuwq2.js";
import { t as c } from "./dialogs-BneIkewB.js";
import { u as l } from "./style-YiuNGXFD.js";
import { t as u } from "./square-arrow-out-up-right-Btefs1T1.js";
import { T as d, f, g as p, h as m, m as h, p as g, t as _, v } from "./solidLogicSingleton.esm-m2rmAput.js";
import { t as y } from "./query-vH8svLrb.js";
import "./dialog-CJk-YZvP.js";
import "./dialog-content-DGOOzLXn.js";
import "./dialog-footer-DmugWNWv.js";
import "./button-DTKyQzBD.js";
import { r as b } from "./combobox--mmD9jGl.js";
import "./combobox-option-C_4EJNmf.js";
import { p as x } from "./widgets-uVUn0UA-.js";
import "./x-C7-TT9hm.js";
import "./error-state-Cc1glV73.js";
// ~icons/lucide/circle-x
var S = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9l-6 6m0-6l6 6\"/></g></svg>";
	}
};
customElements.get("icon-lucide-circle-x") || customElements.define("icon-lucide-circle-x", S);
// ~icons/lucide/folder
var C = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/></svg>";
	}
};
customElements.get("icon-lucide-folder") || customElements.define("icon-lucide-folder", C);
// ~icons/lucide/folder-open
var w = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/></svg>";
	}
};
customElements.get("icon-lucide-folder-open") || customElements.define("icon-lucide-folder-open", w);
// ~icons/lucide/lock-keyhole
var T = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"16\" r=\"1\"/><rect width=\"18\" height=\"12\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/></g></svg>";
	}
};
customElements.get("icon-lucide-lock-keyhole") || customElements.define("icon-lucide-lock-keyhole", T);
// ~icons/lucide/globe
var E = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20\"/></g></svg>";
	}
};
customElements.get("icon-lucide-globe") || customElements.define("icon-lucide-globe", E);
// src/components/access-control-modal/AccessControlSharedAccess.styles.css
var D = a`:host{& h2{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-md,1rem);font-weight:600}& .access-grants-header,& .access-grants-list{align-self:stretch;padding:0 10px}& .access-grants-header{justify-content:space-between;align-items:center;gap:15px;display:flex;& .access-grants-search-input{width:var(--access-role-select-width,129px);min-width:var(--access-role-select-width,129px);--solid-ui-input-border-color:transparent;color:var(--solid-ui-color-zinc-500,#71717b);font-size:var(--solid-ui-font-size-sm,.875rem);flex:none;font-weight:500}}& .access-grants-list{align-items:flex-start;gap:20px;display:flex;& ul{box-sizing:border-box;border:1px solid var(--solid-ui-color-gray-200,#e5e7eb);border-radius:10px;flex-direction:column;flex:1 0 0;align-items:flex-start;gap:15px;height:195px;min-height:0;padding:15px;display:flex;overflow:hidden auto}& li{flex:none;align-items:center;gap:10px;width:100%;display:flex;& .access-grants-image{aspect-ratio:1;width:30px;height:30px;color:var(--solid-ui-color-white,#fff);text-align:center;font-size:var(--solid-ui-font-size-xs,.75rem);border-radius:999px;flex:0 0 30px;justify-content:center;align-items:center;font-weight:500;display:flex;overflow:hidden;& img{object-fit:cover;border-radius:999px;width:100%;height:100%;display:flex}& span{justify-content:center;align-items:center;width:100%;height:100%;line-height:1;display:flex}}& .access-grants-image--agentGroup{background:var(--solid-ui-color-blue-900,#083575)}& .access-grants-image--agent,& .access-grants-image--agentClass{background:var(--solid-ui-color-lavender-300,#e6dcff)}& .access-grants-image--origin{background:var(--solid-ui-color-green-700,#15803d)}& .access-grants-image--unknown{background:var(--solid-ui-color-gray-300,#d1d5db)}& h3{min-width:0;color:var(--solid-ui-color-gray-800,#1e2939);font-size:var(--solid-ui-font-size-xs,.75rem);flex:auto;font-weight:600}& span{text-align:right;flex:none;margin-left:auto}& .access-grants-role{font-size:var(--solid-ui-font-size-xs,.75rem);flex:none;margin-left:auto}& .access-grants-role--owner{font-size:var(--solid-ui-font-size-xs,.75rem)}& .access-grants-role--editable{max-width:100%}& .access-scope-select--compact{--solid-ui-input-border-color:transparent;width:170px;min-width:170px;max-width:100%;font-size:var(--solid-ui-font-size-xs,.75rem);flex:0 0 170px}}}& .access-role-select--compact{--solid-ui-input-border-color:transparent;flex:0 0 110px;width:110px;min-width:110px;max-width:100%;margin-top:0}& .access-grants-list li .access-role-select--compact{flex:0 0 110px;width:110px;min-width:110px}& .access-scope-select--compact{margin-top:0}& .access-scope-control{display:contents}@media (width<=768px){& .access-grants-header,& .access-grants-list{padding:0 6px}& .access-grants-list{& ul{gap:12px;height:195px;padding:12px 10px}& li{grid-template-columns:34px minmax(0,1fr);grid-template-areas:\"image name\"\"image role\"\"image scope\";align-items:center;gap:2px 8px;display:grid;& .access-grants-image{flex-basis:34px;grid-area:image;align-self:start;width:34px;height:34px}& h3{grid-area:name;align-self:end}& .access-scope-control{grid-area:scope/2;align-items:center;min-width:0;display:flex}& .access-scope-select--compact{flex:0 auto;width:100%;min-width:0}& .access-grants-role{flex:auto;grid-area:role;justify-self:start;width:100%;min-width:0;margin-left:0}}}}}:host([layout=mobile]){& .access-grants-header,& .access-grants-list{padding:0 6px}& .access-grants-list{& ul{gap:12px;height:195px;padding:12px 10px}& li{grid-template-columns:34px minmax(0,1fr);grid-template-areas:\"image name\"\"image role\"\"image scope\";align-items:center;gap:2px 8px;display:grid;& .access-grants-image{flex-basis:34px;grid-area:image;align-self:start;width:34px;height:34px}& h3{grid-area:name;align-self:end}& .access-scope-control{grid-area:scope/2;align-items:center;min-width:0;display:flex}& .access-scope-select--compact{flex:0 auto;width:100%;min-width:0}& .access-grants-role{flex:auto;grid-area:role;justify-self:start;width:100%;min-width:0;margin-left:0}}}}`;
// src/components/access-control-modal/accessGrantDrafts.ts
function O(e) {
	return {
		...e,
		agentClass: e.agentClass.filter((e) => e !== m.iri && e !== p.iri)
	};
}
function k(e) {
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
function A(e) {
	return e.id ? e.id : k(e).map((e) => `${e.type}:${e.iri}`).sort().join("|");
}
function j(e) {
	let t = /* @__PURE__ */ new Map();
	return e.map((e) => {
		let n = A(O(e)), r = t.get(n) ?? 0;
		return t.set(n, r + 1), r === 0 ? n : `${n}#${r}`;
	});
}
function ee(e) {
	let t = [
		...e.agent,
		...e.agentGroup,
		...e.agentClass,
		...e.origin
	];
	return t.length ? t.map((e) => l(d(e))).join(", ") : "Unknown access holder";
}
function M(e) {
	return _.acl.roleFromModes(e.mode);
}
function N(e = []) {
	return e.some((e) => e.condition?.length) ? "This access has conditional permissions. Please update it in the app that created them." : "This access has different permission rules that cannot be changed here.";
}
function P(e, t) {
	let n = e ?? "folder+contents", r = t ?? "folder+contents";
	return n === "folder+contents" || r === "folder+contents" || n === r;
}
function te(e, t) {
	return {
		...e,
		agent: t.filter((e) => e.type === "agent").map((e) => e.iri),
		agentClass: t.filter((e) => e.type === "agentClass").map((e) => e.iri),
		agentGroup: t.filter((e) => e.type === "agentGroup").map((e) => e.iri),
		origin: t.filter((e) => e.type === "origin").map((e) => e.iri)
	};
}
function ne(e, t, n = !1) {
	return f(e, {
		...t,
		id: t.id ?? A(t),
		blankNode: !1,
		mode: [...t.mode],
		accessTo: t.accessTo ?? [],
		default: t.default ?? [],
		condition: t.condition ?? []
	}, n) ?? "folder+contents";
}
function re(e, t, n, r = !1) {
	if (!n) return "folder+contents";
	let i = e.filter((e) => e.agentClass.includes(t)).map((e) => ne(n, e, r));
	return i.includes("folder+contents") || i.includes("folder") && i.includes("contents") ? "folder+contents" : i[0] ?? "folder+contents";
}
function ie(e, t, n, r = !1) {
	let i = e.filter((e) => e.agentClass.includes(t)), a = (e, n) => {
		let r = new Set(n.map(M));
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
		let t = ne(n, e, r);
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
	}], d = l.length ? l : [{
		id: `${t}:contents`,
		scope: "contents",
		role: "No Access"
	}];
	return [...u, ...d];
}
function ae(e, t = {}) {
	let n = j(e), r = t.resource?.endsWith("/") ? t.resource : void 0, i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		let o = r ? ne(r, {
			...e,
			id: n[a]
		}, t.inherited) : void 0;
		for (let t of k(O(e))) {
			let e = `${t.type}:${t.iri}`, n = i.get(e) ?? {
				subject: t,
				scopes: /* @__PURE__ */ new Map()
			}, r = o === "folder+contents" ? ["folder", "contents"] : [o ?? "file"];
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
		let a = e[r[0]], o = te(a, t), s = (e) => [...new Set(e.mode)].sort().join("|"), c = r.every((t) => s(e[t]) === s(a)) ? M(a) : "Mixed permissions", l = c === "No Access" && a.mode.length ? "Mixed permissions" : c;
		return {
			id: `${r.map((e) => n[e]).join("|")}${i ? `:${i}` : ""}`,
			authorization: o,
			authorizations: r.map((t) => O(e[t])),
			subjects: t,
			role: l,
			initialRole: l,
			scope: i,
			initialScope: i,
			subjectLabel: ee(o)
		};
	});
}
function oe(e) {
	return [...e].sort((t, n) => {
		let r = t.role === "Owner", i = n.role === "Owner";
		return r && !i ? -1 : !r && i ? 1 : e.indexOf(t) - e.indexOf(n);
	});
}
function se(e) {
	return oe(e).filter(({ role: e, initialRole: t, scope: n, initialScope: r, subjects: i }) => (e !== "No Access" || t !== "No Access") && (e !== t || n !== r) && i.length > 0).map(({ authorization: e, authorizations: t, subjects: n, role: r, scope: i, initialScope: a, initialRole: o }) => ({
		authorization: e,
		...t ? { authorizations: t } : {},
		subjects: n,
		role: r,
		scope: i,
		initialScope: a,
		...o === "No Access" ? { initialRole: o } : {}
	}));
}
function ce(e) {
	let t = e.filter((e) => e.agentClass.includes(m.iri)).flatMap((e) => e.mode);
	return t.length ? _.acl.roleFromModes(t) : "No Access";
}
function le(e) {
	let t = e.filter((e) => e.agentClass.includes(p.iri)).flatMap((e) => e.mode);
	return t.length ? _.acl.publicRoleFromModes(t) : "No Access";
}
function ue(e) {
	return e.iri === m.iri ? "Authenticated users" : e.iri === p.iri ? "Public" : l(d(e.iri)).trim() || e.iri;
}
function de(e) {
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
function fe(e, t, n, r, i) {
	let a = { ...n }, o = (e) => e.type === a.subjectType && e.iri === a.subjectValue, s = t.findIndex((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue), c = e.filter((e) => e.role !== "No Access" && e.subjects.some(o)), l = s >= 0 ? t[s] : c[0];
	r && l && (a.scope = l.scope === "contents" ? "folder" : "contents");
	let u = e.find((e) => e.role !== "No Access" && e.subjects.some(o) && P(e.scope, a.scope) && (e.role === "Mixed permissions" || e.authorizations?.some((e) => e.condition?.length)));
	if (u) return { error: {
		action: "input",
		targetUri: a.subjectValue,
		label: a.label,
		message: N(u.authorizations)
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
			message: N(n.authorizations)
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
				let a = te(t.authorization, r);
				return [{
					...t,
					authorization: a,
					subjects: r,
					subjectLabel: ee(a)
				}, {
					...t,
					id: i,
					authorization: te(t.authorization, n),
					subjects: n,
					subjectLabel: ue(n[0]),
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
// src/components/access-control-modal/AccessControlSharedAccess.ts
var pe, me, he, ge, _e, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t, en, tn, nn;
function F(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function I(e, t, n) {
	return e.set(rn(e, t), n), n;
}
function L(e, t) {
	return e.get(rn(e, t));
}
function rn(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function an(e, t, n) {
	return (t = on(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function on(e) {
	var t = sn(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function sn(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = sn.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function cn(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ln(e) {
	return e;
}
ot = [e("solid-ui-access-control-shared-access")];
var un;
new (tn = (ge = /*#__PURE__*/ new WeakMap(), _e = /*#__PURE__*/ new WeakMap(), et = /*#__PURE__*/ new WeakMap(), tt = /*#__PURE__*/ new WeakMap(), nt = /*#__PURE__*/ new WeakMap(), rt = /*#__PURE__*/ new WeakMap(), nn = (st = r({ reflect: !0 }), lt = r({ attribute: !1 }), dt = r({ type: Boolean }), pt = r({ type: Boolean }), ht = r({ type: Boolean }), _t = o(), "layout"), he = class extends (pe = i) {
	constructor(...e) {
		super(...e), F(this, ge, (it(this), ct(this, "desktop"))), F(this, _e, ut(this, [])), F(this, et, ft(this, !1)), F(this, tt, mt(this, !1)), F(this, nt, gt(this, !1)), F(this, rt, en(this, ""));
	}
	get [nn]() {
		return L(ge, this);
	}
	set layout(e) {
		I(ge, this, e);
	}
	get accessGrantViewModels() {
		return L(_e, this);
	}
	set accessGrantViewModels(e) {
		I(_e, this, e);
	}
	get disabled() {
		return L(et, this);
	}
	set disabled(e) {
		I(et, this, e);
	}
	get showContainerScope() {
		return L(tt, this);
	}
	set showContainerScope(e) {
		I(tt, this, e);
	}
	get advancedSharingOpen() {
		return L(nt, this);
	}
	set advancedSharingOpen(e) {
		I(nt, this, e);
	}
	get searchValue() {
		return L(rt, this);
	}
	set searchValue(e) {
		I(rt, this, e);
	}
	onSearchInput(e) {
		let t = e.currentTarget;
		this.searchValue = typeof t?.value == "string" ? t.value : "";
	}
	onSearchSelect(e) {
		let t = e.detail.option;
		if (typeof t.label != "string") return;
		let n = t.label.trim();
		this.searchValue = n;
	}
	onAccessGrantRoleChange(e, t) {
		let n = t.detail.option.value, r = typeof n == "string" ? g.find((e) => e === n) : void 0;
		if (!r) return;
		let i = {
			id: e,
			role: r
		};
		this.dispatchEvent(new CustomEvent("access-grant-role-changed", {
			detail: i,
			bubbles: !0,
			composed: !0
		}));
	}
	onAccessGrantScopeChange(e, t) {
		let n = t.detail.option.value;
		(n === "folder+contents" || n === "folder" || n === "contents") && this.dispatchEvent(new CustomEvent("access-grant-scope-changed", {
			detail: {
				id: e,
				scope: n
			},
			bubbles: !0,
			composed: !0
		}));
	}
	getFilteredAccessGrants() {
		let e = this.searchValue.trim().toLowerCase();
		return this.accessGrantViewModels.filter(({ subjectLabel: t, subjects: n }) => n.length ? !e || t.toLowerCase().includes(e) : !1);
	}
	renderAccessGrant(e) {
		let t = e.authorizations?.some((e) => e.condition?.length) ?? !1;
		return s`
      <li>
        ${this.renderAuthorizationBadge(e.authorization, e.subjectLabel)}
        <h3>${e.subjectLabel}</h3>
        ${this.showContainerScope ? s`
            <div class="access-scope-control">
              <solid-ui-combobox
                class="access-scope-select access-scope-select--compact"
                label="Applies To"
                .srOnlyLabel=${!0}
                .disabled=${this.disabled || e.role === "Mixed permissions" || t}
                .value=${e.scope ?? "folder+contents"}
                @change=${(t) => this.onAccessGrantScopeChange(e.id, t)}
              >
                <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
                <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
                <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
              </solid-ui-combobox>
            </div>
          ` : n}
        ${this.renderAuthorizationRole(e)}
      </li>
    `;
	}
	renderAuthorizationBadge(e, t) {
		let n = this.getAuthorizationBadge(e, t);
		return s`
      <div class="access-grants-image access-grants-image--${n.kind}">
        ${n.image ? s`<img src=${n.image} alt="" aria-hidden="true" />` : n.kind === "origin" ? s`<icon-lucide-globe aria-hidden="true"></icon-lucide-globe>` : s`<span aria-hidden="true">${n.text}</span>`}
      </div>
    `;
	}
	getAuthorizationBadge(e, t) {
		let n = e.agent[0];
		if (n) {
			let e = x(d(n));
			return {
				kind: "agent",
				image: e,
				text: e ? "" : this.getInitials(t, 2)
			};
		}
		if (e.agentGroup[0]) return {
			kind: "agentGroup",
			text: this.getInitials(t, 1)
		};
		let r = e.agentClass[0];
		if (r) {
			let e = x(d(r));
			return {
				kind: "agentClass",
				image: e,
				text: e ? "" : this.getInitials(t, 2)
			};
		}
		return e.origin[0] ? {
			kind: "origin",
			text: "O",
			image: ""
		} : {
			kind: "unknown",
			text: "?"
		};
	}
	getInitials(e, t = 2) {
		return (e.split(/\s+/).filter(Boolean).slice(0, t).map((e) => e[0]).join("") || e.slice(0, t)).toUpperCase();
	}
	renderAuthorizationRole(e) {
		let t = e.authorizations?.some((e) => e.condition?.length) ?? !1;
		if (e.role === "Mixed permissions" || t) {
			let t = N(e.authorizations);
			return s`
        <span
          class="access-role-readonly"
          role="status"
          title=${t}
        >
          Mixed permissions
          <span class="sr-only">${t}</span>
        </span>
      `;
		}
		return s`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-grants-role access-grants-role--editable ${e.role === "Owner" ? "access-grants-role--owner" : ""}"
        label="Access role for ${e.subjectLabel}"
        .srOnlyLabel=${!0}
        .disabled=${this.disabled}
        .value=${e.role}
        @change=${(t) => this.onAccessGrantRoleChange(e.id, t)}
      >
        ${this.renderGrantRoleOptions()}
      </solid-ui-combobox>
    `;
	}
	renderGrantRoleOptions() {
		return g.map((e) => s`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	render() {
		let e = this.getFilteredAccessGrants();
		return s`
      <section aria-labelledby="access-grants-heading">
        <div class="access-grants-header">
          <h2 id="access-grants-heading">Shared with</h2>
          <solid-ui-combobox
            class="access-grants-search-input"
            label="Search access grants"
            .srOnlyLabel=${!0}
            .value=${this.searchValue}
            placeholder="Search"
            @input=${this.onSearchInput}
            @change=${this.onSearchSelect}
          >
            ${this.accessGrantViewModels.filter(({ subjects: e }) => e.length > 0).map(({ subjectLabel: e }) => s`
                <solid-ui-combobox-option .value=${e}>
                  ${e}
                </solid-ui-combobox-option>
              `)}
          </solid-ui-combobox>
        </div>
        <div class="access-grants-list">
          <ul>
            ${e.length > 0 ? e.map((e) => this.renderAccessGrant(e)) : s`<li>No access grants</li>`}
          </ul>
        </div>
      </section>
    `;
	}
}, {e: [ct, ut, ft, mt, gt, en, it], c: [un, at]} = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: cn(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || cn(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : on(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(he, [
	[
		st,
		1,
		"layout"
	],
	[
		lt,
		1,
		"accessGrantViewModels"
	],
	[
		dt,
		1,
		"disabled"
	],
	[
		pt,
		1,
		"showContainerScope"
	],
	[
		ht,
		1,
		"advancedSharingOpen"
	],
	[
		_t,
		1,
		"searchValue"
	]
], ot, 0, void 0, pe), he), me = class extends ln {
	constructor() {
		super(un), an(this, "styles", D), at();
	}
}, an(me, tn, void 0), me)();
// ~icons/lucide/link
var dn = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/></g></svg>";
	}
};
customElements.get("icon-lucide-link") || customElements.define("icon-lucide-link", dn);
// ~icons/lucide/globe-lock
var fn = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20a10 10 0 1 0 9.542 13M2 12h8.5M20 6V4a2 2 0 1 0-4 0v2\"/><rect width=\"8\" height=\"5\" x=\"14\" y=\"6\" rx=\"1\"/></g></svg>";
	}
};
customElements.get("icon-lucide-globe-lock") || customElements.define("icon-lucide-globe-lock", fn);
// ~icons/lucide/info
var pn = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m0-4h.01\"/></g></svg>";
	}
};
customElements.get("icon-lucide-info") || customElements.define("icon-lucide-info", pn);
// src/components/access-control-modal/AccessControlGeneralAccess.styles.css
var mn = a`:host{& h2{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-md,1rem);font-weight:600}& .access-grants-general{flex-direction:column;align-self:stretch;align-items:flex-start;gap:10px;padding:0 10px;display:flex;& solid-ui-combobox{--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0)}& .access-grants-general-header{flex-direction:row;justify-content:space-between;align-self:stretch;align-items:center;gap:15px;display:flex;& .access-grants-copy-link-button-label{font-size:var(--solid-ui-font-size-xs,.75rem);font-weight:500}& .access-grants-copy-link-button icon-lucide-link{aspect-ratio:1;width:12px;height:12px}}& .access-grants-general-share{grid-template-columns:minmax(0,1fr) 150px 120px;align-self:stretch;align-items:start;gap:10px;display:grid;& .access-grants-general-share-content{flex-direction:row;grid-area:1/1;align-items:flex-start;gap:10px;display:flex;& .access-grants-general-share-icon{aspect-ratio:1;background:var(--solid-ui-color-violet-50,#f5f3ff);border-radius:50px;justify-content:center;align-items:center;width:30px;height:30px;padding:5px;display:flex}& .access-grants-general-share-icon-inner{aspect-ratio:1;flex-shrink:0;justify-content:center;align-items:center;width:20px;height:20px;padding:1.25px;display:flex;& .access-grants-general-share-icon-image{aspect-ratio:1;flex-shrink:0;width:17.5px;height:17.5px}}& .access-grants-general-share-text{flex:auto;min-width:0;& .access-grants-general-share-text-title{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;gap:4px;font-weight:600;display:flex;& .access-grants-general-info-button{width:42px;height:42px;color:var(--solid-ui-color-gray-600,#4a5565);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:0 0 42px;justify-content:center;align-items:center;padding:13px;display:inline-flex;&:hover,&:focus-visible{color:var(--solid-ui-color-gray-900,#101828);background:var(--solid-ui-color-slate-100,#f1f5f9)}& icon-lucide-info{width:16px;height:16px}}}}}& .access-grants-general-share-entries{flex-direction:column;grid-area:1/2/auto/4;gap:4px;display:flex}& .access-grants-general-share-entry{justify-content:flex-end;align-items:center;gap:10px;display:flex}& .access-scope-select{width:150px;min-width:150px;font-size:var(--solid-ui-font-size-xs,.75rem);font-weight:500}}}& .access-role-select--general{width:120px;min-width:120px;font-size:var(--solid-ui-font-size-xs,.75rem);flex:0 0 120px;font-weight:500}& .access-role-readonly{box-sizing:border-box;width:120px;min-width:120px;min-height:36px;color:var(--solid-ui-color-gray-600,#4a5565);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;font-weight:500;display:inline-flex}& .access-role-select--compact{--solid-ui-input-border-color:transparent;max-width:100%;margin-top:0;display:block}& .access-grants-general-info-dialog{box-sizing:border-box;border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);width:min(320px,100vw - 32px);max-width:min(320px,100vw - 32px);max-height:calc(100vh - 24px);color:var(--solid-ui-color-gray-700,#364153);font-size:var(--solid-ui-font-size-xs,.75rem);border-radius:6px;align-items:flex-start;gap:8px;margin:0;padding:16px;position:fixed;top:0;left:0;overflow:auto;&[open]{display:flex}& p{flex:1;margin:0}& .access-grants-general-info-dialog-close{width:42px;height:42px;color:var(--solid-ui-color-gray-900,#101828);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:0 0 42px;justify-content:center;align-items:center;margin:-8px -8px 0 0;padding:13px;display:inline-flex;&:hover,&:focus-visible{background:var(--solid-ui-color-slate-100,#f1f5f9)}& icon-lucide-x{width:16px;height:16px}}}@media (width<=768px){& .access-grants-general{padding:0;& .access-grants-general-share{flex-direction:column;gap:8px;display:flex;& .access-grants-general-share-content{flex:none;width:100%}& .access-grants-general-share-entries{width:100%}& .access-grants-general-share-entry{flex-wrap:wrap;justify-content:flex-start}& .access-scope-select,& .access-role-select--general{flex:140px;width:auto;min-width:0}}}}}:host([layout=mobile]){& .access-grants-general{padding:0;& .access-grants-general-share{flex-direction:column;gap:8px;display:flex;& .access-grants-general-share-content{flex:none;width:100%}& .access-grants-general-share-entries{width:100%}& .access-grants-general-share-entry{flex-wrap:wrap;justify-content:flex-start}& .access-scope-select,& .access-role-select--general{flex:140px;width:auto;min-width:0}}}}`, hn, gn, _n, er, tr, nr, R, z, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, _r, ei, ti, ni, ri, ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi, _i, ea, ta, na, ra, ia, aa, oa, sa, ca;
function B(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function V(e, t, n) {
	return e.set(la(e, t), n), n;
}
function H(e, t) {
	return e.get(la(e, t));
}
function la(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function ua(e, t, n) {
	return (t = da(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function da(e) {
	var t = fa(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function fa(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = fa.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function pa(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ma(e) {
	return e;
}
function ha(e) {
	return e === "folder" ? "Folder Only" : e === "contents" ? "Contents Only" : "Folder and Contents";
}
mr = [e("solid-ui-access-control-general-access")];
var ga;
new (sa = (er = /*#__PURE__*/ new WeakMap(), tr = /*#__PURE__*/ new WeakMap(), nr = /*#__PURE__*/ new WeakMap(), R = /*#__PURE__*/ new WeakMap(), z = /*#__PURE__*/ new WeakMap(), rr = /*#__PURE__*/ new WeakMap(), ir = /*#__PURE__*/ new WeakMap(), ar = /*#__PURE__*/ new WeakMap(), or = /*#__PURE__*/ new WeakMap(), sr = /*#__PURE__*/ new WeakMap(), cr = /*#__PURE__*/ new WeakMap(), lr = /*#__PURE__*/ new WeakMap(), ur = /*#__PURE__*/ new WeakMap(), dr = /*#__PURE__*/ new WeakMap(), ca = (hr = r({ attribute: !1 }), _r = r({ attribute: !1 }), ti = r({ attribute: !1 }), ri = r({ type: Boolean }), ai = r({ type: Boolean }), si = r({ type: Boolean }), li = r({ reflect: !0 }), di = r({ attribute: !1 }), pi = r({ attribute: !1 }), hi = r({ attribute: !1 }), _i = r({ attribute: !1 }), ta = o(), ra = o(), aa = y(".access-grants-general-info-dialog"), "subjectUri"), _n = class extends (hn = i) {
	constructor(...e) {
		super(...e), B(this, er, (fr(this), gr(this, void 0))), B(this, tr, ei(this, "No Access")), B(this, nr, ni(this, "No Access")), B(this, R, ii(this, !1)), B(this, z, oi(this, !1)), B(this, rr, ci(this, !1)), B(this, ir, ui(this, "desktop")), B(this, ar, fi(this, "folder+contents")), B(this, or, mi(this, "folder+contents")), B(this, sr, gi(this, [])), B(this, cr, ea(this, [])), B(this, lr, na(this, "")), B(this, ur, ia(this, "general-access-info-authenticated")), ua(this, "informationAnchor", void 0), B(this, dr, oa(this, null));
	}
	get [ca]() {
		return H(er, this);
	}
	set subjectUri(e) {
		V(er, this, e);
	}
	get authenticatedAccessRoleValue() {
		return H(tr, this);
	}
	set authenticatedAccessRoleValue(e) {
		V(tr, this, e);
	}
	get publicAccessRoleValue() {
		return H(nr, this);
	}
	set publicAccessRoleValue(e) {
		V(nr, this, e);
	}
	get disabled() {
		return H(R, this);
	}
	set disabled(e) {
		V(R, this, e);
	}
	get showContainerScope() {
		return H(z, this);
	}
	set showContainerScope(e) {
		V(z, this, e);
	}
	get advancedSharingOpen() {
		return H(rr, this);
	}
	set advancedSharingOpen(e) {
		V(rr, this, e);
	}
	get layout() {
		return H(ir, this);
	}
	set layout(e) {
		V(ir, this, e);
	}
	get authenticatedAccessScope() {
		return H(ar, this);
	}
	set authenticatedAccessScope(e) {
		V(ar, this, e);
	}
	get publicAccessScope() {
		return H(or, this);
	}
	set publicAccessScope(e) {
		V(or, this, e);
	}
	get authenticatedAccessEntries() {
		return H(sr, this);
	}
	set authenticatedAccessEntries(e) {
		V(sr, this, e);
	}
	get publicAccessEntries() {
		return H(cr, this);
	}
	set publicAccessEntries(e) {
		V(cr, this, e);
	}
	get informationMessage() {
		return H(lr, this);
	}
	set informationMessage(e) {
		V(lr, this, e);
	}
	get informationTriggerId() {
		return H(ur, this);
	}
	set informationTriggerId(e) {
		V(ur, this, e);
	}
	get informationDialog() {
		return H(dr, this);
	}
	set informationDialog(e) {
		V(dr, this, e);
	}
	onAuthenticatedRoleChange(e, t) {
		this.dispatchGeneralRoleChange("authenticated-role-changed", "authenticated", e, t, g);
	}
	onPublicRoleChange(e, t) {
		this.dispatchGeneralRoleChange("public-role-changed", "public", e, t, h);
	}
	dispatchGeneralRoleChange(e, t, n, r, i) {
		let a = r.detail.option.value, o = t === "authenticated" && this.authenticatedAccessEntries[n]?.authorizations?.some((e) => M(e) === a);
		if (typeof a != "string" || !i.includes(a) || (a === "Owner" || a === "Admin") && !o) return;
		n === 0 && this.dispatchRoleChange(e, r, i);
		let s = {
			variant: t,
			index: n,
			role: a
		};
		this.dispatchEvent(new CustomEvent("general-access-role-changed", {
			detail: s,
			bubbles: !0,
			composed: !0
		}));
	}
	dispatchRoleChange(e, t, n) {
		let r = t.detail.option.value;
		if (typeof r != "string" || !n.includes(r)) return;
		let i = { role: r };
		this.dispatchEvent(new CustomEvent(e, {
			detail: i,
			bubbles: !0,
			composed: !0
		}));
	}
	async onCopyLinkClick(e) {
		if (e.preventDefault(), this.subjectUri) try {
			await navigator.clipboard.writeText(this.subjectUri);
		} catch (e) {
			u("Failed to copy resource link", e);
		}
	}
	renderAuthenticatedRoleOptions(e = []) {
		let t = new Set(e.map((e) => M(e)).filter((e) => e === "Owner" || e === "Admin"));
		return g.filter((e) => e !== "Owner" && e !== "Admin" || t.has(e)).map((e) => s`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderPublicRoleOptions() {
		return h.map((e) => s`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderAuthenticatedModeSelector(e, t, n, r = []) {
		if (t === "Mixed permissions") {
			let e = N(r);
			return s`
        <span
          class="access-role-readonly"
          role="status"
          title=${e}
        >
          Mixed permissions
          <span class="sr-only">${e}</span>
        </span>
      `;
		}
		return s`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--authenticated"
        label=${`Access role for logged-in users (${ha(n)})`}
        .srOnlyLabel=${!0}
        .disabled=${this.disabled}
        .value=${t}
        @change=${(t) => this.onAuthenticatedRoleChange(e, t)}
      >
        ${this.renderAuthenticatedRoleOptions(r)}
      </solid-ui-combobox>
    `;
	}
	renderPublicModeSelector(e, t, n, r = []) {
		if (t === "Mixed permissions") {
			let e = N(r);
			return s`
        <span
          class="access-role-readonly"
          role="status"
          title=${e}
        >
          Mixed permissions
          <span class="sr-only">${e}</span>
        </span>
      `;
		}
		return s`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--public"
        label=${`Access role for anyone with the link (${ha(n)})`}
        .srOnlyLabel=${!0}
        .disabled=${this.disabled}
        .value=${t}
        @change=${(t) => this.onPublicRoleChange(e, t)}
      >
        ${this.renderPublicRoleOptions()}
      </solid-ui-combobox>
    `;
	}
	renderGeneralAccessIcon(e) {
		return s`
      <div class="access-grants-general-share-icon">
        <div class="access-grants-general-share-icon-inner">
          ${e === "authenticated" ? s`<icon-lucide-globe-lock class="access-grants-general-share-icon-image"></icon-lucide-globe-lock>` : s`<icon-lucide-globe class="access-grants-general-share-icon-image"></icon-lucide-globe>`}
        </div>
      </div>
    `;
	}
	onScopeChange(e, t, n) {
		let r = n.detail.option.value;
		if (r !== "folder+contents" && r !== "folder" && r !== "contents") return;
		let i = {
			variant: e,
			index: t,
			scope: r
		};
		this.dispatchEvent(new CustomEvent("general-access-scope-changed", {
			detail: i,
			bubbles: !0,
			composed: !0
		}));
	}
	renderScopeSelector(e, t, r) {
		return this.showContainerScope ? s`
        <solid-ui-combobox
          class="access-scope-select access-scope-select--compact"
          label=${`Access scope for ${e === "authenticated" ? "logged-in users" : "anyone with the link"} (${ha(r)})`}
          .srOnlyLabel=${!0}
          .disabled=${this.disabled || (e === "authenticated" ? this.authenticatedAccessEntries : this.publicAccessEntries).some((e) => e.role === "Mixed permissions")}
          .value=${r}
          @change=${(n) => this.onScopeChange(e, t, n)}
        >
          <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
          <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
          <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
        </solid-ui-combobox>
      ` : n;
	}
	showInformation(e, t) {
		this.informationMessage = e, this.informationAnchor = t.currentTarget instanceof HTMLElement ? t.currentTarget : void 0, this.informationTriggerId = this.informationAnchor?.id ?? this.informationTriggerId, this.updateComplete.then(() => {
			if (!this.informationDialog || !this.informationAnchor) return;
			let e = this.informationAnchor.getBoundingClientRect();
			this.informationDialog.open && this.informationDialog.close(), this.informationDialog.showModal();
			let t = (this.closest("solid-ui-dialog")?.shadowRoot?.querySelector("dialog"))?.getBoundingClientRect(), n = Math.max(0, t?.left ?? 0), r = Math.min(window.innerWidth, t?.right ?? window.innerWidth), i = r - n - 24;
			this.informationDialog.style.maxWidth = i > 0 ? `${i}px` : "";
			let a = this.informationDialog.getBoundingClientRect(), o = Math.min(Math.max(n + 12, e.left), Math.max(n + 12, r - a.width - 12)), s = e.bottom + 8, c = s + a.height <= window.innerHeight - 12 ? s : Math.max(12, e.top - a.height - 8);
			this.informationDialog.style.left = `${o}px`, this.informationDialog.style.top = `${c}px`;
		});
	}
	closeInformation(e) {
		e.stopPropagation(), this.informationDialog?.close();
	}
	renderGeneralShareRow(e) {
		return s`
      <div class="access-grants-general-share">
        <div class="access-grants-general-share-content">
          ${this.renderGeneralAccessIcon(e.variant)}
          <div class="access-grants-general-share-text">
            <div class="access-grants-general-share-text-title">
              <span>${e.title}</span>
              <button
                class="access-grants-general-info-button"
                id="general-access-info-${e.variant}"
                type="button"
                aria-label="More information about ${e.title}"
                aria-controls="general-access-info-dialog"
                aria-haspopup="dialog"
                @click=${(t) => this.showInformation(e.description, t)}
              >
                <icon-lucide-info aria-hidden="true"></icon-lucide-info>
              </button>
            </div>
          </div>
        </div>
        <div class="access-grants-general-share-entries">
          ${e.entries.map((t, n) => s`
            <div class="access-grants-general-share-entry">
              ${this.renderScopeSelector(e.variant, n, t.scope)}
              ${e.variant === "authenticated" ? this.renderAuthenticatedModeSelector(n, t.role, t.scope, t.authorizations) : this.renderPublicModeSelector(n, t.role, t.scope, t.authorizations)}
            </div>
          `)}
        </div>
      </div>
    `;
	}
	render() {
		return s`
      <section class="access-grants-general" aria-labelledby="general-access-heading">
        <div class="access-grants-general-header">
          <h2 id="general-access-heading">General Access</h2>
          <solid-ui-button
            class="access-grants-copy-link-button"
            variant="tertiary"
            @click=${this.onCopyLinkClick}
          >
            <icon-lucide-link slot="left-icon"></icon-lucide-link>
            <span class="access-grants-copy-link-button-label">Copy Link</span>
          </solid-ui-button>
        </div>
        ${this.renderGeneralShareRow({
			title: "Anyone logged in",
			description: "Users must sign in to SolidOS to access this shared item using the link.",
			variant: "authenticated",
			entries: this.authenticatedAccessEntries.length ? this.authenticatedAccessEntries : [{
				scope: this.authenticatedAccessScope,
				role: this.authenticatedAccessRoleValue
			}]
		})}
        ${this.renderGeneralShareRow({
			title: "Anyone with the Link",
			description: "The selected role applies to anyone on the internet with the link.",
			variant: "public",
			entries: this.publicAccessEntries.length ? this.publicAccessEntries : [{
				scope: this.publicAccessScope,
				role: this.publicAccessRoleValue
			}]
		})}
        <dialog
          class="access-grants-general-info-dialog"
          id="general-access-info-dialog"
          aria-labelledby=${this.informationTriggerId}
          aria-describedby="general-access-info-message"
          @click=${(e) => {
			e.target === e.currentTarget && this.informationDialog?.close();
		}}
        >
          <p id="general-access-info-message">${this.informationMessage}</p>
          <button
            class="access-grants-general-info-dialog-close"
            type="button"
            aria-label="Close information"
            @click=${this.closeInformation}
          >
            <icon-lucide-x aria-hidden="true"></icon-lucide-x>
          </button>
        </dialog>
      </section>
    `;
	}
}, {e: [gr, ei, ni, ii, oi, ci, ui, fi, mi, gi, ea, na, ia, oa, fr], c: [ga, pr]} = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: pa(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || pa(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : da(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(_n, [
	[
		hr,
		1,
		"subjectUri"
	],
	[
		_r,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		ti,
		1,
		"publicAccessRoleValue"
	],
	[
		ri,
		1,
		"disabled"
	],
	[
		ai,
		1,
		"showContainerScope"
	],
	[
		si,
		1,
		"advancedSharingOpen"
	],
	[
		li,
		1,
		"layout"
	],
	[
		di,
		1,
		"authenticatedAccessScope"
	],
	[
		pi,
		1,
		"publicAccessScope"
	],
	[
		hi,
		1,
		"authenticatedAccessEntries"
	],
	[
		_i,
		1,
		"publicAccessEntries"
	],
	[
		ta,
		1,
		"informationMessage"
	],
	[
		ra,
		1,
		"informationTriggerId"
	],
	[
		aa,
		1,
		"informationDialog"
	]
], mr, 0, void 0, hn), _n), gn = class extends ma {
	constructor() {
		super(ga), ua(this, "styles", mn), pr();
	}
}, ua(gn, sa, void 0), gn)();
// src/components/access-control-modal/AccessControlErrors.styles.css
var _a = a`:host{contain:inline-size;width:100%;display:block;& solid-ui-error-state{contain:inline-size;width:100%;max-width:100%}& .access-control-save-errors{box-sizing:border-box;gap:8px;width:100%;margin:0;padding-left:0;list-style:none;display:grid;& li{min-width:0;color:var(--solid-ui-color-red-600,#be2e48);font-size:var(--solid-ui-font-size-sm,.875rem);gap:4px;line-height:1.4;display:grid}& .access-control-save-error-detail{overflow-wrap:anywhere;min-width:0;font-weight:500}& .access-control-save-error-message{overflow-wrap:anywhere;min-width:0}}@media (width<=768px){& .access-control-save-errors{gap:10px;& li{font-size:var(--solid-ui-font-size-xs,.75rem);gap:6px}}}}:host([layout=mobile]){& .access-control-save-errors{gap:10px;& li{font-size:var(--solid-ui-font-size-xs,.75rem);gap:6px}}}`, eo, to, no, ro, io, ao, oo, so, co, lo, uo, fo, po, mo, ho, go, _o;
function es(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function ts(e, t, n) {
	return e.set(rs(e, t), n), n;
}
function ns(e, t) {
	return e.get(rs(e, t));
}
function rs(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function is(e, t, n) {
	return (t = as(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function as(e) {
	var t = os(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function os(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = os.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ss(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function cs(e) {
	return e;
}
co = [e("solid-ui-access-control-errors")];
var ls;
new (go = (ro = /*#__PURE__*/ new WeakMap(), io = /*#__PURE__*/ new WeakMap(), ao = /*#__PURE__*/ new WeakMap(), _o = (lo = r({ reflect: !0 }), fo = r({ attribute: !1 }), mo = r({ attribute: !1 }), "layout"), no = class extends (eo = i) {
	constructor(...e) {
		super(...e), es(this, ro, (oo(this), uo(this, "desktop"))), es(this, io, po(this, [])), es(this, ao, ho(this, !0));
	}
	get [_o]() {
		return ns(ro, this);
	}
	set layout(e) {
		ts(ro, this, e);
	}
	get errors() {
		return ns(io, this);
	}
	set errors(e) {
		ts(io, this, e);
	}
	get successfulChangesRefreshed() {
		return ns(ao, this);
	}
	set successfulChangesRefreshed(e) {
		ts(ao, this, e);
	}
	onClose(e) {
		e.stopPropagation(), this.dispatchEvent(new CustomEvent("close", {
			bubbles: !0,
			composed: !0
		}));
	}
	getScopeLabel(e) {
		return e === "folder+contents" ? "folder and contents" : e === "container" ? "folder" : e === "contents" ? "contents" : "resource";
	}
	getErrorDetail(e) {
		switch (e.action) {
			case "grant": return `${e.label}: Could not grant ${e.role ?? "access"} for ${e.scope ? this.getScopeLabel(e.scope) : "resource"}`;
			case "revoke": return `${e.label}: Could not remove access for ${e.scope ? this.getScopeLabel(e.scope) : "resource"}`;
			case "reset": return "Could not reset sharing";
			case "validation": return;
			default: return "Could not save access changes";
		}
	}
	render() {
		if (!this.errors.length) return s``;
		let e = this.errors.every((e) => e.action === "validation");
		return s`
      <solid-ui-error-state
        title=${e ? "Access changes not saved" : "Some access changes could not be saved"}
        message=${e ? "Update the access settings and try again." : this.successfulChangesRefreshed ? "Any successful changes are shown above. The list below shows only the changes that failed. Close this dialog and reopen it if you want to try again." : "Some changes may have been saved, but we could not refresh the Shared with list. The list below shows only the changes that failed. Close this dialog and reopen it if you want to try again."}
        @close=${this.onClose}
      >
        <ul class="access-control-save-errors">
          ${this.errors.map((e) => s`
            <li>
              ${this.getErrorDetail(e) ? s`<span class="access-control-save-error-detail">${this.getErrorDetail(e)}</span>` : ""}
              <span class="access-control-save-error-message">${e.message}</span>
            </li>
          `)}
        </ul>
      </solid-ui-error-state>
    `;
	}
}, {e: [uo, po, ho, oo], c: [ls, so]} = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: ss(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ss(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : as(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(no, [
	[
		lo,
		1,
		"layout"
	],
	[
		fo,
		1,
		"errors"
	],
	[
		mo,
		1,
		"successfulChangesRefreshed"
	]
], co, 0, void 0, eo), no), to = class extends cs {
	constructor() {
		super(ls), is(this, "styles", _a), so();
	}
}, is(to, go, void 0), to)();
// src/components/access-control-modal/AdvancedSharingExitConfirmation.styles.css
var us = a`:host{& .access-control-mode-confirmation-content{box-sizing:border-box;border-radius:5px;width:100%;max-width:540px;padding:15px;& p{margin:0;line-height:1.5}}& .access-control-mode-actions{justify-content:flex-end;gap:15px;width:100%;display:flex}}`, ds, fs, ps, ms, hs, gs;
function _s(e, t, n) {
	return (t = ec(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ec(e) {
	var t = tc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function tc(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = tc.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function nc(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function rc(e) {
	return e;
}
hs = [e("solid-ui-advanced-sharing-exit-confirmation")];
var ic;
new (gs = (ps = class extends (ds = t) {
	dismiss() {
		this.close();
	}
	render() {
		return s`
      <solid-ui-dialog title="Leave Advanced mode?">
        <solid-ui-dialog-content>
          <div class="access-control-mode-confirmation-content">
            <p>
              You need to save your changes or discard them before leaving Advanced mode.
            </p>
          </div>
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer>
          <div class="access-control-mode-actions">
            <solid-ui-button type="button" variant="secondary" @click=${() => this.close("discard")}>
              Discard
            </solid-ui-button>
            <solid-ui-button type="button" @click=${() => this.close("save")}>
              Save Changes
            </solid-ui-button>
          </div>
        </solid-ui-dialog-footer>
      </solid-ui-dialog>
    `;
	}
}, [ic, ms] = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: nc(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || nc(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : ec(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(ps, [], hs, 0, void 0, ds).c, ps), fs = class extends rc {
	constructor() {
		super(ic), _s(this, "styles", us), ms();
	}
}, _s(fs, gs, void 0), fs)();
// src/components/access-control-modal/AccessControlModal.styles.css
var ac = a`:host{& .access-control-sharing-state,& .access-control-contents-prompt{box-sizing:border-box;min-width:0;max-width:100%;font-size:var(--solid-ui-font-size-sm,.875rem);margin-bottom:16px;padding:10px;& p{overflow-wrap:anywhere;min-width:0;max-width:100%;color:var(--solid-ui-color-gray-600,#4a5565);margin:0;line-height:1.5}}& .access-control-sharing-state-panel,& .access-control-contents-prompt{box-sizing:border-box;min-width:0;max-width:100%;font-size:var(--solid-ui-font-size-sm,.875rem);border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);background:var(--solid-ui-color-white,#fff);border-radius:5px;padding:10px 15px}& .access-control-sharing-state-panel{grid-template-columns:auto minmax(0,1fr);gap:10px;display:grid;& .access-control-sharing-state-icon{width:16px;height:16px;color:var(--solid-ui-color-gray-600,#4a5565);margin-top:2px}& .access-control-sharing-state-message{gap:10px;min-width:0;display:grid}& p{overflow-wrap:anywhere;min-width:0;max-width:100%}& .access-control-sharing-state-emphasis{font-weight:600}& .access-control-sharing-state-custom-row{flex-wrap:wrap;align-items:center;gap:8px;display:flex;& p{flex:auto}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:none}}}& .access-control-sharing-guidance{justify-content:space-between;align-items:center;gap:12px;min-width:0;display:flex;& p{overflow-wrap:anywhere;min-width:0;max-width:100%}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:none}}& .access-control-sharing-state-actions{flex-direction:column;justify-content:flex-end;align-items:flex-end;gap:8px;min-width:0;margin-top:10px;display:flex;& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);max-width:100%}}@media (width<=420px){& .access-control-sharing-guidance{flex-direction:column;align-items:flex-start;gap:8px;& solid-ui-button{align-self:flex-end}}}& .access-control-contents-prompt{& .access-control-contents-prompt-actions{flex-wrap:wrap;gap:8px;min-width:0;margin-top:10px;display:flex}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:0 auto;max-width:100%}}& .access-control-contents-prompt h2{margin-bottom:4px}& .access-control-footer-actions{justify-content:flex-end;align-items:center;gap:15px;width:100%;display:flex;&>solid-ui-button{min-width:132px}}@media (width<=380px){& .access-control-footer-actions{gap:8px;&>solid-ui-button{flex:1 1 0;min-width:0}}}}:host([layout=mobile]){& .access-control-sharing-guidance{flex-direction:column;align-items:flex-start;gap:8px;& solid-ui-button{align-self:flex-end}}& .access-control-footer-actions{gap:8px;&>solid-ui-button{flex:1 1 0;min-width:0}}}`, oc = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 13a3 3 0 1 0-6 0\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/></g></svg>";
	}
};
customElements.get("icon-lucide-book-user") || customElements.define("icon-lucide-book-user", oc);
// ~icons/lucide/user-round
var sc = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/></g></svg>";
	}
};
customElements.get("icon-lucide-user-round") || customElements.define("icon-lucide-user-round", sc);
// ~icons/lucide/users
var cc = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/></g></svg>";
	}
};
customElements.get("icon-lucide-users") || customElements.define("icon-lucide-users", cc);
// src/components/access-control-modal/AccessControlAddAccess.styles.css
var lc = a`:host{& .access-grants-form{font-size:var(--solid-ui-font-size-sm,.875rem);--access-role-select-width:129px;flex-direction:column;align-self:stretch;align-items:flex-start;gap:10px;padding:10px;display:flex;& p{color:var(--solid-ui-color-gray-600,#4a5565);line-height:1.5}& .access-grants-form-heading{justify-content:space-between;align-items:center;gap:12px;width:100%;display:flex}& .access-control-advanced-toggle{min-height:42px;color:var(--solid-ui-color-gray-600,#4a5565);cursor:pointer;font:inherit;background:0 0;border:0;flex:none;align-items:center;gap:8px;padding:8px 0;display:inline-flex;&:focus-visible{outline:var(--focus-indicator-width,2px) solid var(--solid-ui-color-primary,#7c4dff);outline-offset:2px}}& .access-control-switch-track{background:var(--solid-ui-color-gray-300,#d1d5dc);border-radius:999px;align-items:center;width:28px;height:16px;padding:2px;transition:background-color .12s;display:inline-flex}& .access-control-switch-thumb{background:var(--solid-ui-color-white,#fff);border-radius:50%;width:12px;height:12px;transition:transform .12s}& .access-control-advanced-toggle[aria-checked=true]{& .access-control-switch-track{background:var(--solid-ui-color-primary,#6d28d9)}& .access-control-switch-thumb{transform:translate(12px)}}& .access-grants-form-main{align-self:stretch;align-items:flex-start;gap:10px;display:flex;& .access-grants-input{border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);background:var(--solid-ui-color-white,#fff);border-radius:5px;flex-direction:column;flex:auto;align-items:flex-start;gap:12px;min-width:0;padding:10px 15px;display:flex;& solid-ui-combobox{--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0);--solid-ui-combobox-option-icon-size:13px;width:100%}& .access-principal-error{color:var(--solid-ui-color-red-700,#b42318);font-size:var(--solid-ui-font-size-xs,.75rem);margin:0;line-height:1.4}}}& .access-grants-pending{flex-wrap:wrap;align-items:center;gap:8px;min-height:42px;display:flex}& .access-grants-pending-item{border:1px solid var(--solid-ui-color-gray-300,#d1d5dc);background:var(--solid-ui-color-gray-50,#f9fafb);max-width:100%;color:var(--solid-ui-color-gray-700,#374151);border-radius:5px;align-items:center;gap:6px;padding:5px 10px;display:flex}& .access-grants-pending-item-label{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--solid-ui-color-gray-500,#6a7282);font-size:var(--solid-ui-font-size-xs,.75rem);line-height:1;overflow:hidden}& .access-grants-pending-item-remove{color:var(--solid-ui-color-gray-300,#d1d5dc);cursor:pointer;background:0 0;border:none;border-radius:999px;justify-content:center;align-items:center;padding:0;display:inline-flex;& icon-lucide-circle-x{width:14px;height:14px}}}& .access-role-select{max-width:100%;width:var(--access-role-select-width);--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0);flex:none;margin-top:25px;display:block}& .access-role-select--top{margin-top:0}}@media (width<=768px){.access-grants-form-main{flex-direction:column}.access-grants-form-main .access-grants-input,.access-grants-form-main .access-role-select--top{box-sizing:border-box;width:100%}.access-grants-form-main .access-role-select--top{margin-top:0}}:host([layout=mobile]){& .access-grants-form-main{flex-direction:column}& .access-grants-form-main .access-grants-input,& .access-grants-form-main .access-role-select--top{box-sizing:border-box;width:100%}& .access-grants-form-main .access-role-select--top{margin-top:0}}`, uc, dc, fc, pc, mc, hc, gc, _c, el, tl, nl, rl, il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl, gl, _l, eu, tu, nu, ru, iu, au, ou, su, cu, lu, uu, du;
function U(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function W(e, t, n) {
	return e.set(fu(e, t), n), n;
}
function G(e, t) {
	return e.get(fu(e, t));
}
function fu(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function pu(e, t, n) {
	return (t = mu(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function mu(e) {
	var t = hu(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function hu(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = hu.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function gu(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function _u(e) {
	return e;
}
function ed(e) {
	if (e.sources.includes("contacts") || e.sources.includes("groups")) return s`<icon-lucide-book-user></icon-lucide-book-user>`;
	if (e.sources.includes("friends")) return s`<icon-lucide-users></icon-lucide-users>`;
	if (e.sources.includes("catalog")) return s`<icon-lucide-user-round></icon-lucide-user-round>`;
}
sl = [e("solid-ui-access-control-add-access")];
var td;
new (uu = (pc = /*#__PURE__*/ new WeakMap(), mc = /*#__PURE__*/ new WeakMap(), hc = /*#__PURE__*/ new WeakMap(), gc = /*#__PURE__*/ new WeakMap(), _c = /*#__PURE__*/ new WeakMap(), el = /*#__PURE__*/ new WeakMap(), tl = /*#__PURE__*/ new WeakMap(), nl = /*#__PURE__*/ new WeakMap(), rl = /*#__PURE__*/ new WeakMap(), il = /*#__PURE__*/ new WeakMap(), du = (cl = r({ reflect: !0 }), ul = r({ attribute: !1 }), fl = r({ attribute: !1 }), ml = r({ attribute: !1 }), gl = r({ attribute: !1 }), eu = r({ type: Boolean }), nu = r({ attribute: !1 }), iu = r({ type: Boolean }), ou = r({ type: Boolean }), cu = y(".access-role-select--top"), "layout"), fc = class extends (uc = i) {
	constructor(...e) {
		super(...e), U(this, pc, (al(this), ll(this, "desktop"))), U(this, mc, dl(this, "")), U(this, hc, pl(this, "No Access")), U(this, gc, hl(this, [])), U(this, _c, _l(this, "")), U(this, el, tu(this, !1)), U(this, tl, ru(this, null)), U(this, nl, au(this, !1)), U(this, rl, su(this, !1)), U(this, il, lu(this, null));
	}
	get [du]() {
		return G(pc, this);
	}
	set layout(e) {
		W(pc, this, e);
	}
	get principalInputValue() {
		return G(mc, this);
	}
	set principalInputValue(e) {
		W(mc, this, e);
	}
	get addAccessRoleValue() {
		return G(hc, this);
	}
	set addAccessRoleValue(e) {
		W(hc, this, e);
	}
	get pendingAccessGrants() {
		return G(gc, this);
	}
	set pendingAccessGrants(e) {
		W(gc, this, e);
	}
	get inputError() {
		return G(_c, this);
	}
	set inputError(e) {
		W(_c, this, e);
	}
	get disabled() {
		return G(el, this);
	}
	set disabled(e) {
		W(el, this, e);
	}
	get asyncOptionsProvider() {
		return G(tl, this);
	}
	set asyncOptionsProvider(e) {
		W(tl, this, e);
	}
	get showAdvancedToggle() {
		return G(nl, this);
	}
	set showAdvancedToggle(e) {
		W(nl, this, e);
	}
	get advancedSharingOpen() {
		return G(rl, this);
	}
	set advancedSharingOpen(e) {
		W(rl, this, e);
	}
	get roleCombobox() {
		return G(il, this);
	}
	set roleCombobox(e) {
		W(il, this, e);
	}
	focusAdvancedToggle() {
		this.renderRoot.querySelector(".access-control-advanced-toggle")?.focus();
	}
	updated(e) {
		super.updated(e);
		let t = this.roleCombobox;
		e.has("addAccessRoleValue") && t && t.value !== this.addAccessRoleValue && (t.value = this.addAccessRoleValue);
	}
	onAdvancedSharingToggle() {
		this.dispatchEvent(new CustomEvent("advanced-sharing-changed", {
			detail: { open: !this.advancedSharingOpen },
			bubbles: !0,
			composed: !0
		}));
	}
	onPrincipalInput(e) {
		let t = this.getEventValue(e);
		this.dispatchEvent(new CustomEvent("target-input", {
			detail: { value: t },
			bubbles: !0,
			composed: !0
		}));
	}
	onPrincipalSelect(e) {
		let t = e.detail.option;
		typeof t.value == "string" && this.dispatchEvent(new CustomEvent("target-selected", {
			detail: {
				value: t.value,
				label: t.label,
				subjectType: t.subjectType,
				targetKind: t.targetKind
			},
			bubbles: !0,
			composed: !0
		}));
	}
	onRoleChange(e) {
		let t = e.detail.option.value, n = typeof t == "string" ? g.find((e) => e === t) : void 0;
		if (n && (this.dispatchEvent(new CustomEvent("role-changed", {
			detail: { role: n },
			bubbles: !0,
			composed: !0
		})), this.roleCombobox)) {
			this.roleCombobox.value = "No Access";
			let e = this.roleCombobox.shadowRoot?.querySelector("input");
			e && (e.value = "No Access");
		}
	}
	onPendingGrantRemove(e) {
		this.dispatchEvent(new CustomEvent("pending-grant-removed", {
			detail: { index: e },
			bubbles: !0,
			composed: !0
		}));
	}
	getEventValue(e) {
		let t = e.currentTarget;
		return typeof t?.value == "string" ? t.value : "";
	}
	render() {
		return s`
      <section class="access-grants-form" aria-label="Add access">
        <div class="access-grants-form-heading">
          <p>Add person, group or software agent URL.</p>
          ${this.showAdvancedToggle ? s`
              <button
                type="button"
                class="access-control-advanced-toggle"
                role="switch"
                aria-checked=${this.advancedSharingOpen ? "true" : "false"}
                @click=${this.onAdvancedSharingToggle}
              >
                <span class="access-control-switch-track" aria-hidden="true">
                  <span class="access-control-switch-thumb"></span>
                </span>
                <span>Advanced</span>
              </button>
            ` : n}
        </div>
        <div class="access-grants-form-main">
          <div class="access-grants-input">
            <solid-ui-combobox
              class="access-principal-combobox"
              .disabled=${this.disabled}
              label="Add person, group or software agent URL."
              .srOnlyLabel=${!0}
              .value=${this.principalInputValue}
              placeholder="Paste a link or enter a name"
              .asyncOptionsProvider=${this.asyncOptionsProvider}
              @input=${this.onPrincipalInput}
              @change=${this.onPrincipalSelect}
            ></solid-ui-combobox>
            ${this.inputError ? s`<p class="access-principal-error" role="alert">${this.inputError}</p>` : n}
            ${this.renderPendingAccessGrants()}
          </div>
          <solid-ui-combobox
            class="access-role-select access-role-select--top"
            label="Access role for added people"
            .srOnlyLabel=${!0}
            .disabled=${this.disabled || !this.pendingAccessGrants.length}
            .value=${this.addAccessRoleValue}
            @change=${this.onRoleChange}
          >
            ${g.map((e) => s`
                <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
              `)}
          </solid-ui-combobox>
        </div>
      </section>
    `;
	}
	renderPendingAccessGrants() {
		return this.pendingAccessGrants.length ? s`
      <div class="access-grants-pending">
        ${this.pendingAccessGrants.map((e, t) => s`
          <div class="access-grants-pending-item">
            <span class="access-grants-pending-item-label">
              ${e.targetKind === "trustedApp" ? s`<icon-lucide-globe style="width: 13px; height: 13px; vertical-align: -2px;"></icon-lucide-globe>` : n}
              ${e.label}
            </span>
            <solid-ui-button
              type="button"
              variant="ghost"
              class="access-grants-pending-item-remove"
              ?disabled=${this.disabled}
              @click=${() => this.onPendingGrantRemove(t)}
            >
              <span class="sr-only">Remove ${e.label}</span>
              <icon-lucide-circle-x slot="icon"></icon-lucide-circle-x>
            </solid-ui-button>
          </div>
        `)}
      </div>
    ` : n;
	}
}, {e: [ll, dl, pl, hl, _l, tu, ru, au, su, lu, al], c: [td, ol]} = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: gu(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || gu(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : mu(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(fc, [
	[
		cl,
		1,
		"layout"
	],
	[
		ul,
		1,
		"principalInputValue"
	],
	[
		fl,
		1,
		"addAccessRoleValue"
	],
	[
		ml,
		1,
		"pendingAccessGrants"
	],
	[
		gl,
		1,
		"inputError"
	],
	[
		eu,
		1,
		"disabled"
	],
	[
		nu,
		1,
		"asyncOptionsProvider"
	],
	[
		iu,
		1,
		"showAdvancedToggle"
	],
	[
		ou,
		1,
		"advancedSharingOpen"
	],
	[
		cu,
		1,
		"roleCombobox"
	]
], sl, 0, void 0, uc), fc), dc = class extends _u {
	constructor() {
		super(td), pu(this, "styles", lc), ol();
	}
}, pu(dc, uu, void 0), dc)();
// src/components/access-control-modal/helpers.ts
function nd(e) {
	try {
		let t = new URL(e);
		return (t.protocol === "http:" || t.protocol === "https:") && !!t.hostname;
	} catch {
		return !1;
	}
}
function rd(e) {
	if (!nd(e)) return !1;
	let t = new URL(e);
	return t.pathname === "/" && !t.search && !t.hash && !t.username && !t.password;
}
function id(e) {
	let t = e.trim();
	if (t && !nd(t)) try {
		let e = new URL(`https://${t}`), n = e.protocol === "http:" || e.protocol === "https:", r = e.pathname === "/" && !e.search && !e.hash, i = e.hostname.includes(".") || e.hostname.includes(":");
		return n && r && i && !e.username && !e.password ? e.origin : void 0;
	} catch {}
}
function ad(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r);
		e && !n.has(e) && n.set(e, r);
	}
	return [...n.values()];
}
// src/components/access-control-modal/accessTargetResolver.ts
var od = [
	"contacts",
	"friends",
	"groups"
];
async function sd(e) {
	let t = id(e);
	return t ? {
		kind: "origin",
		subjectValue: t
	} : rd(e) ? {
		kind: "origin",
		subjectValue: new URL(e).origin
	} : await _.acl.classifyAccessControlSubject(e);
}
async function cd(e, t) {
	if (!e || e.kind === "origin") return e?.subjectValue;
	let n = d(e.subjectValue);
	await _.store.fetcher.load(n.doc());
	let r = t?.trim() || l(n).trim();
	if (!r || r === e.subjectValue) throw Error("The access target has no usable display label.");
	return r;
}
async function ld(e, t) {
	let n = await sd(e);
	if (!n) return;
	let r = await cd(n, t);
	if (r) return {
		subjectType: n.kind,
		subjectValue: n.subjectValue,
		label: r,
		targetKind: n.kind === "origin" ? "origin" : void 0
	};
}
async function ud(e) {
	let t = await ld(e);
	return t ? {
		label: t.label,
		value: e
	} : void 0;
}
async function dd(e) {
	let t = id(e);
	if (t) return [{
		label: `Use origin ${t}`,
		value: t,
		targetKind: "origin",
		icon: s`<icon-lucide-globe></icon-lucide-globe>`
	}];
	if (!nd(e)) return [];
	if (rd(e)) return [{
		label: `Use origin ${new URL(e).origin}`,
		value: new URL(e).origin,
		targetKind: "origin",
		icon: s`<icon-lucide-globe></icon-lucide-globe>`
	}];
	let n = await ud(e);
	return function(e) {
		return ad(e, (e) => e.value);
	}(n ? [n] : []);
}
async function fd(e) {
	try {
		let t = _.authn.currentUser();
		if (!t) return [];
		await _.profile.loadProfile(t);
		let n = _.store;
		return n.each(t, v.acl("trustedApp")).flatMap((t) => {
			let r = n.any(t, v.acl("origin"));
			if (!r || !rd(r.value)) return [];
			let i = new URL(r.value).origin;
			return e && !`${i} trusted app`.toLowerCase().includes(e.toLowerCase()) ? [] : [{
				label: `Trusted app: ${i}`,
				value: i,
				targetKind: "trustedApp",
				icon: s`<icon-lucide-globe></icon-lucide-globe>`
			}];
		});
	} catch {
		return [];
	}
}
var pd = b(async (e) => {
	let t = e.trim(), n = await dd(t), r = await fd(t);
	if (t.length < 2) return ad([
		...n,
		...r,
		...n.length ? n : [{
			label: "Type at least 2 characters to search",
			value: "",
			selectable: !1
		}]
	], (e) => {
		let t = e;
		return typeof t.value == "string" ? `${t.value}:${t.targetKind ?? "default"}` : void 0;
	});
	let i = [];
	try {
		i = await _.directory.search({
			query: t,
			sources: od
		});
	} catch (e) {
		if (!n.length && !r.length) throw e;
	}
	let a = i.map((e) => ({
		entry: e,
		label: e.label
	})).filter((e) => e !== void 0).map(({ entry: e, label: t }) => function(e, t) {
		return {
			label: t,
			value: e.uri,
			subjectType: e.subjectType,
			icon: ed(e)
		};
	}(e, t));
	return ad([
		...n,
		...r,
		...a
	], (e) => {
		let t = e;
		return typeof t.value == "string" ? `${t.value}:${t.targetKind ?? "default"}` : void 0;
	});
});
// src/components/access-control-modal/applyAccessChanges.ts
async function md(e, t, n = {}) {
	let r = [], i = new URL(e).pathname.endsWith("/"), a = n.containerScope ?? (i ? "folder+contents" : "file"), o = _.acl, s = {
		file: o.planGrant,
		container: o.planGrantContainer,
		contents: o.planGrantContainerContents,
		"folder+contents": o.planGrantContainerAndContents
	}, c = {
		file: o.planRevoke,
		container: o.planRevokeContainer,
		contents: o.planRevokeContainerContents,
		"folder+contents": o.planRevoke
	}, l = [...t].sort((e, t) => Number(K(t.role)) - Number(K(e.role)) || Number(q(e)) - Number(q(t))), u = /* @__PURE__ */ new Map();
	for (let t of l) if (i && q(t) && hd(t, l)) try {
		let n = gd(t.scope ?? a);
		u.set(t, { plan: await o.planChangeContainerAccess(e, t.subject, {
			previousScope: t.previousScope,
			scope: n === "container" ? "folder" : n === "file" ? t.previousScope : n,
			modes: ef(_d(t.subject, t.role)),
			authorizationIds: t.authorizationIds
		}) });
	} catch (e) {
		u.set(t, { error: e });
	}
	let d = [...u.values()].some((e) => e.error !== void 0), f = /* @__PURE__ */ new Set();
	for (let t of l) {
		if (f.has(t)) continue;
		let { subject: n, role: m, scope: h, previousScope: g } = t, _ = gd(i ? h ?? a : "file"), v = i ? p(t, l, f) : void 0;
		v && f.add(v);
		try {
			let r = u.get(t);
			if (r?.error) throw r.error;
			if (d && (!K(m) || q(t))) throw Error("Access change was not applied because a replacement Control grant failed.");
			let a = m === "No Access" || m === "Mixed permissions" ? void 0 : _d(n, m), l = r?.plan ?? (v && g && h && v.previousScope && v.scope ? await o.planSwapContainerAccess(e, n, [{
				previousScope: g,
				scope: h,
				modes: ef(a),
				authorizationIds: t.authorizationIds
			}, {
				previousScope: v.previousScope,
				scope: v.scope,
				modes: ef(_d(n, v.role)),
				authorizationIds: v.authorizationIds
			}]) : i && g ? await o.planChangeContainerAccess(e, n, {
				previousScope: g,
				scope: _ === "container" ? "folder" : _ === "file" ? g : _,
				modes: a,
				revoke: m === "No Access",
				authorizationIds: t.authorizationIds
			}) : m === "No Access" ? await c[_](e, n) : await s[_](e, n, ef(a)));
			await o.applyPlan(l);
		} catch (e) {
			(K(m) || v && K(v.role)) && (d = !0);
			for (let n of v ? [t, v] : [t]) r.push({
				action: n.role === "No Access" ? "revoke" : "grant",
				targetUri: n.subject.iri,
				label: n.label,
				role: n.role,
				scope: gd(i ? n.scope ?? a : "file"),
				message: e instanceof Error ? e.message : "Unable to apply access change."
			});
		}
	}
	function p(e, t, n) {
		if (e.role !== "No Access" && e.role !== "Mixed permissions" && (e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder")) return t.find((t) => t !== e && !n.has(t) && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && t.role !== "No Access" && t.role !== "Mixed permissions" && t.previousScope === e.scope && t.scope === e.previousScope);
	}
	return r;
}
function K(e) {
	return e === "Owner" || e === "Admin";
}
function q(e) {
	return !K(e.role) || !e.previousScope || !e.scope ? !1 : e.previousScope === "folder+contents" ? e.scope === "folder" || e.scope === "contents" : e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder";
}
function hd(e, t) {
	return t.some((t) => t !== e && q(t) && t.subject.type === e.subject.type && t.subject.iri !== e.subject.iri && t.previousScope === e.scope && t.scope === e.previousScope);
}
function gd(e) {
	return e === "folder" ? "container" : e;
}
function _d(e, t) {
	if (t === "Mixed permissions") throw Error("Choose an access role before adding access.");
	if (e.type === "agentClass" && e.iri === p.iri) {
		let e = h.find((e) => e === t);
		if (!e) throw Error(`Public access does not support the ${t} role.`);
		return _.acl.modesFromPublicRole(e);
	}
	return _.acl.modesFromRole(t);
}
function ef(e) {
	if (!e) throw Error("Choose an access role before adding access.");
	return e;
}
// src/components/access-control-modal/buildAccessChanges.ts
function tf({ pendingAccessGrants: e, generalAccessChanges: t, changedAccessGrants: n }) {
	let r = n.flatMap(({ authorizations: e, subjects: t, role: n, scope: r, initialScope: i, initialRole: a }) => t.map((o) => ({
		subject: o,
		role: n,
		label: ue(o),
		scope: r,
		previousScope: i,
		...a ? { initialRole: a } : {},
		authorizationIds: t.length === 1 ? e?.map((e) => e.id).filter((e) => !!e) : void 0
	}))), i = r.filter((e) => e.initialRole === "No Access" && e.role !== "No Access");
	for (let e of i) {
		let t = r.filter((t) => t !== e && t.initialRole !== "No Access" && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && P(t.scope, e.scope));
		if (!t.length) continue;
		r = r.filter((e) => !t.includes(e));
		let n = t.map((e) => e.previousScope).filter(Boolean), i = t.flatMap((e) => e.authorizationIds ?? []);
		Object.assign(e, {
			previousScope: n.includes("folder+contents") ? "folder+contents" : n[0],
			...i.length ? { authorizationIds: [...new Set(i)] } : {}
		});
	}
	let a = e.map((e) => ({
		subject: {
			type: e.subjectType,
			iri: e.subjectValue
		},
		role: e.role,
		label: e.label,
		scope: e.scope
	})), o = [];
	for (let e of a) {
		let t = r.filter((t) => t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && P(t.scope, e.scope));
		if (r = r.filter((e) => !t.includes(e)), t.length) {
			let n = t.map((e) => e.previousScope).filter(Boolean), r = t.flatMap((e) => e.authorizationIds ?? []);
			o.push({
				...e,
				previousScope: n.includes("folder+contents") ? "folder+contents" : n[0],
				...r.length ? { authorizationIds: [...new Set(r)] } : {}
			});
		} else o.push(e);
	}
	return [
		...t,
		...r,
		...o
	].sort((e, t) => Number(e.role !== "No Access") - Number(t.role !== "No Access")).map((e) => {
		let t = { ...e };
		return delete t.initialRole, t;
	});
}
// src/components/access-control-modal/AccessControlModal.ts
var nf, rf, af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, ep, tp, np, J, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp, _p, em, tm, nm, rm, im, am, om, sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, eh, th, nh, rh, ih, ah, oh, sh, ch, lh, uh, dh, fh, ph, mh, hh, gh, _h, eg, tg, ng, rg;
function Y(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function X(e, t, n) {
	return e.set(ig(e, t), n), n;
}
function Z(e, t) {
	return e.get(ig(e, t));
}
function ig(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Q(e, t, n) {
	return (t = ag(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ag(e) {
	var t = og(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function og(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = og.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function sg(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function cg(e) {
	return e;
}
function $(e) {
	return e === "Owner" || e === "Admin";
}
function lg(e) {
	return !e.condition?.length && $(M(e));
}
dp = [e("solid-ui-access-control-modal")];
var ug;
new (ng = (of = /*#__PURE__*/ new WeakMap(), sf = /*#__PURE__*/ new WeakMap(), cf = /*#__PURE__*/ new WeakMap(), lf = /*#__PURE__*/ new WeakMap(), uf = /*#__PURE__*/ new WeakMap(), df = /*#__PURE__*/ new WeakMap(), ff = /*#__PURE__*/ new WeakMap(), pf = /*#__PURE__*/ new WeakMap(), mf = /*#__PURE__*/ new WeakMap(), hf = /*#__PURE__*/ new WeakMap(), gf = /*#__PURE__*/ new WeakMap(), _f = /*#__PURE__*/ new WeakMap(), ep = /*#__PURE__*/ new WeakMap(), tp = /*#__PURE__*/ new WeakMap(), np = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), rp = /*#__PURE__*/ new WeakMap(), ip = /*#__PURE__*/ new WeakMap(), ap = /*#__PURE__*/ new WeakMap(), op = /*#__PURE__*/ new WeakMap(), sp = /*#__PURE__*/ new WeakMap(), cp = /*#__PURE__*/ new WeakMap(), rg = (fp = r({ attribute: !1 }), mp = r({ attribute: !1 }), gp = r({ reflect: !0 }), em = o(), nm = o(), im = o(), om = o(), cm = o(), um = o(), fm = o(), mm = o(), gm = o(), eh = o(), nh = o(), ih = o(), oh = o(), ch = o(), uh = o(), fh = o(), mh = o(), gh = o(), eg = o(), "subjectUri"), af = class extends (nf = t) {
	constructor(...e) {
		super(...e), Y(this, of, (lp(this), pp(this, void 0))), Y(this, sf, hp(this, void 0)), Y(this, cf, _p(this, "desktop")), Y(this, lf, tm(this, "")), Y(this, uf, rm(this, "No Access")), Y(this, df, am(this, "No Access")), Y(this, ff, sm(this, "No Access")), Y(this, pf, lm(this, !1)), Y(this, mf, dm(this, [])), Y(this, hf, pm(this, [])), Y(this, gf, hm(this, [])), Y(this, _f, _m(this, !0)), Y(this, ep, th(this)), Y(this, tp, rh(this, !1)), Y(this, np, ah(this, "")), Y(this, J, sh(this, "folder+contents")), Y(this, rp, lh(this, !1)), Y(this, ip, dh(this, "folder+contents")), Y(this, ap, ph(this, "folder+contents")), Y(this, op, hh(this, [])), Y(this, sp, _h(this, [])), Q(this, "authenticatedAccessEntriesInitial", []), Q(this, "publicAccessEntriesInitial", []), Q(this, "confirmingAdvancedExit", !1), Q(this, "advancedExitConfirmation", void 0), Q(this, "accessControlLifecycleVersion", 0), Y(this, cp, tg(this, !1)), Q(this, "accessGrantLabelRequestVersion", 0), Q(this, "accessContextRequestVersion", 0), Q(this, "accessContextSubjectUri", void 0), Q(this, "stagedGrantSequence", 0), Q(this, "pendingPrincipalVersion", 0);
	}
	get [rg]() {
		return Z(of, this);
	}
	set subjectUri(e) {
		X(of, this, e);
	}
	get accessGrants() {
		return Z(sf, this);
	}
	set accessGrants(e) {
		X(sf, this, e);
	}
	get layout() {
		return Z(cf, this);
	}
	set layout(e) {
		X(cf, this, e);
	}
	get principalInputValue() {
		return Z(lf, this);
	}
	set principalInputValue(e) {
		X(lf, this, e);
	}
	get addAccessRoleValue() {
		return Z(uf, this);
	}
	set addAccessRoleValue(e) {
		X(uf, this, e);
	}
	get authenticatedAccessRoleValue() {
		return Z(df, this);
	}
	set authenticatedAccessRoleValue(e) {
		X(df, this, e);
	}
	get publicAccessRoleValue() {
		return Z(ff, this);
	}
	set publicAccessRoleValue(e) {
		X(ff, this, e);
	}
	get submitting() {
		return Z(pf, this);
	}
	set submitting(e) {
		X(pf, this, e);
	}
	get pendingAccessGrants() {
		return Z(mf, this);
	}
	set pendingAccessGrants(e) {
		X(mf, this, e);
	}
	get accessGrantDrafts() {
		return Z(hf, this);
	}
	set accessGrantDrafts(e) {
		X(hf, this, e);
	}
	get errors() {
		return Z(gf, this);
	}
	set errors(e) {
		X(gf, this, e);
	}
	get successfulChangesRefreshed() {
		return Z(_f, this);
	}
	set successfulChangesRefreshed(e) {
		X(_f, this, e);
	}
	get accessContext() {
		return Z(ep, this);
	}
	set accessContext(e) {
		X(ep, this, e);
	}
	get accessContextLoading() {
		return Z(tp, this);
	}
	set accessContextLoading(e) {
		X(tp, this, e);
	}
	get accessContextError() {
		return Z(np, this);
	}
	set accessContextError(e) {
		X(np, this, e);
	}
	get containerScope() {
		return Z(J, this);
	}
	set containerScope(e) {
		X(J, this, e);
	}
	get advancedSharingOpen() {
		return Z(rp, this);
	}
	set advancedSharingOpen(e) {
		X(rp, this, e);
	}
	get authenticatedAccessScope() {
		return Z(ip, this);
	}
	set authenticatedAccessScope(e) {
		X(ip, this, e);
	}
	get publicAccessScope() {
		return Z(ap, this);
	}
	set publicAccessScope(e) {
		X(ap, this, e);
	}
	get authenticatedAccessEntries() {
		return Z(op, this);
	}
	set authenticatedAccessEntries(e) {
		X(op, this, e);
	}
	get publicAccessEntries() {
		return Z(sp, this);
	}
	set publicAccessEntries(e) {
		X(sp, this, e);
	}
	get protectedTarget() {
		return Z(cp, this);
	}
	set protectedTarget(e) {
		X(cp, this, e);
	}
	close() {
		this.pendingPrincipalVersion++, this.invalidateAdvancedExitConfirmation(), super.close();
	}
	disconnectedCallback() {
		this.pendingPrincipalVersion++, this.invalidateAdvancedExitConfirmation(), this.accessGrantLabelRequestVersion++, this.accessContextRequestVersion++, this.errors = [], super.disconnectedCallback();
	}
	get inputError() {
		return this.errors.find((e) => e.action === "input")?.message ?? "";
	}
	get saveErrors() {
		return this.errors.filter((e) => e.action !== "input");
	}
	get hasSaveFailure() {
		return this.saveErrors.some((e) => e.action !== "validation");
	}
	get hasOwnerAccess() {
		let e = (e) => e.initialRole !== "No Access" && e.subjects.every((t) => this.accessGrantDrafts.some((n) => n !== e && n.initialRole === "No Access" && n.role !== "No Access" && n.subjects.some((e) => e.type === t.type && e.iri === t.iri) && P(n.scope, e.scope)) || this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && P(e.scope, n.scope))), t = (e) => e.subjects.every((t) => this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && P(e.scope, n.scope))), n = (e) => {
			let t = this.authenticatedAccessEntriesInitial.find((t) => t.id === e.id);
			return t?.scope === e.scope && t.role === e.role && e.authorizations?.some(lg) === !0;
		}, r = (n) => n.subjects.length > 0 && !t(n) && !e(n) && (n.role === n.initialRole && n.authorizations?.length ? n.authorizations.some(lg) : $(n.role));
		if (!this.isContainer()) return this.accessGrantDrafts.some(r) || this.pendingAccessGrants.some(({ role: e }) => $(e)) || (this.authenticatedAccessEntries.length ? this.authenticatedAccessEntries.some((e) => n(e) || $(e.role)) : $(this.authenticatedAccessRoleValue));
		let i = {
			folder: !1,
			contents: !1
		}, a = (e, t = "folder+contents", n = !0) => {
			n && $(e) && ((t === "folder" || t === "folder+contents") && (i.folder = !0), t === "contents" || t === "folder+contents") && (i.contents = !0);
		};
		for (let n of this.accessGrantDrafts) {
			if (t(n) || e(n)) continue;
			let r = n.authorizations ?? [];
			if (r.length && n.role === n.initialRole) for (let e of r) lg(e) && a(M(e), n.scope, n.subjects.length > 0);
			else a(n.role, n.scope, n.subjects.length > 0);
		}
		for (let e of this.pendingAccessGrants) a(e.role, e.scope);
		if (this.authenticatedAccessEntries.length) for (let e of this.authenticatedAccessEntries) if (n(e)) for (let t of e.authorizations ?? []) lg(t) && a(M(t), e.scope);
		else a(e.role, e.scope);
		else a(this.authenticatedAccessRoleValue, this.authenticatedAccessScope);
		return i.folder && i.contents;
	}
	clearOwnerValidationError() {
		this.errors.some((e) => e.action === "validation") && (this.errors = this.errors.filter((e) => e.action !== "validation"));
	}
	setOwnerValidationError() {
		this.errors = [...this.errors.filter((e) => e.action !== "validation"), {
			action: "validation",
			targetUri: this.subjectUri ?? "",
			label: "Owner",
			message: "An owner or admin is required. Add or select one before saving."
		}];
	}
	setInputError(e) {
		this.errors = [...this.errors.filter((e) => e.action !== "input"), e];
	}
	clearInputError() {
		this.errors = this.errors.filter((e) => e.action !== "input");
	}
	willUpdate(e) {
		super.willUpdate(e), e.has("subjectUri") && this.pendingPrincipalVersion++, e.has("accessGrants") && this.refreshScopedAccessGrantDrafts();
	}
	updated(e) {
		super.updated(e), e.has("subjectUri") && (this.invalidateAdvancedExitConfirmation(), this.advancedSharingOpen = !1, this.loadAccessContext().catch((e) => {
			u("Failed to load access control context", e);
		})), e.has("accessGrants") && this.refreshAccessGrantLabels().catch((e) => {
			u("Failed to refresh access grant labels", e);
		}), e.has("accessContext") && !e.has("subjectUri") && this.refreshContainerScopeState();
	}
	refreshContainerScopeState() {
		this.isContainer() && this.accessContext && (this.containerScope = "folder+contents", this.refreshScopedAccessGrantDrafts());
	}
	async refreshAccessGrantLabels() {
		let e = ++this.accessGrantLabelRequestVersion, t = this.accessGrants, n = this.subjectUri, r = this.getScopedAccessGrants();
		r.length ? (await Promise.all(r.map(async (e) => {
			await Promise.all(e.agentGroup.map(async (e) => {
				try {
					await _.store.fetcher.load(d(e).doc());
				} catch {}
			}));
		})), e === this.accessGrantLabelRequestVersion && this.accessGrants === t && this.subjectUri === n && this.getScopedAccessGrants() === r && (this.accessGrantDrafts = this.accessGrantDrafts.map((e) => ({
			...e,
			subjectLabel: e.initialRole === "No Access" ? e.subjectLabel : ee(e.authorization)
		})))) : this.accessGrantDrafts = [];
	}
	getDialogTitle() {
		let e = this.subjectUri ? d(this.subjectUri) : void 0, t = e ? l(e).trim() : "";
		return !t || t === "this resource" ? "Manage Access of \"this resource\"" : `Manage Access of "${t}"`;
	}
	isContainer() {
		return !!(this.subjectUri && new URL(this.subjectUri).pathname.endsWith("/"));
	}
	async loadAccessContext() {
		let e = ++this.accessContextRequestVersion, t = this.subjectUri;
		if (this.accessContext = void 0, this.accessContextSubjectUri = void 0, this.accessContextError = "", this.accessContextLoading = !!t, !t) this.accessContextLoading = !1;
		else try {
			let n = await _.acl.findEffectiveAcl(t);
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContext = n, this.accessContextSubjectUri = t, this.accessGrants?.length || (this.accessGrants = this.accessContext.authorizations), this.refreshContainerScopeState(), this.protectedTarget = _.acl.isProtectedResource(t), this.protectedTarget && this.refreshScopedAccessGrantDrafts();
		} catch (n) {
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContextError = n instanceof Error && n.message.trim() ? n.message : "Unable to load access settings for this resource.", u("Failed to load access control context", n);
		} finally {
			e === this.accessContextRequestVersion && this.subjectUri === t && (this.accessContextLoading = !1);
		}
	}
	async ensureAccessContext() {
		return this.subjectUri ? !this.isConnected || this.accessContextSubjectUri === this.subjectUri && this.accessContext && !this.accessContextError ? !0 : (await this.loadAccessContext(), this.accessContextSubjectUri === this.subjectUri && !!this.accessContext && !this.accessContextError) : !1;
	}
	canMutate() {
		return !this.isConnected || !this.subjectUri || !(!this.subjectUri || this.accessContextSubjectUri !== this.subjectUri || !this.accessContext || this.accessContextLoading || this.accessContextError || this.submitting);
	}
	async retryAccessContext() {
		await this.loadAccessContext();
	}
	getInheritedContainerDisplayName(e) {
		let t = d(e), n = _.resource.isStorageRoot(t), r = _.authn.currentUser(), i = (r ? _.profile.findStorage(r) : null)?.toString() === t.toString();
		return n || i ? "your main storage" : l(t);
	}
	renderSharingInformation() {
		if (!this.accessContext) return n;
		let e = this.accessContext.effectiveContainer, t = e ? this.getInheritedContainerDisplayName(e) : "the parent container.";
		return s`
      <div class="access-control-sharing-state-panel">
        <icon-lucide-lock-keyhole class="access-control-sharing-state-icon" aria-hidden="true"></icon-lucide-lock-keyhole>
        <div class="access-control-sharing-state-message">
          ${this.accessContext.inherited ? e ? s`<p>Permissions on this resource come from <span class="access-control-sharing-state-emphasis">${t}</span>.</p>` : s`<p>Permissions on this resource come from a parent folder, but no sharing rules are in place.</p>` : s`
              <div class="access-control-sharing-state-custom-row">
                <p>This resource has explicitly defined sharing permissions.</p>
                ${this.protectedTarget ? n : s`
                    <solid-ui-button
                      type="button"
                      variant="tertiary"
                      aria-label="Reset sharing"
                      @click=${this.onResetToDefault}
                    >
                      Reset
                    </solid-ui-button>
                  `}
              </div>
            `}
          ${this.protectedTarget ? s`<p class="access-control-sharing-state-protected-message">This is a protected storage resource. Its primary access-control settings cannot be changed here.</p>` : n}
        </div>
      </div>
    `;
	}
	getSelectedContainerScope() {
		return this.containerScope;
	}
	shouldShowContainerScope() {
		let e = this.getSharedAccessViewModels().some((e) => e.scope !== void 0 && e.scope !== "folder+contents"), t = [...this.authenticatedAccessEntries, ...this.publicAccessEntries].some((e) => e.scope !== "folder+contents");
		return this.isContainer() && !this.protectedTarget && (e || t || this.advancedSharingOpen);
	}
	renderAccessContextState() {
		return this.accessContextLoading ? s`<p role="status">Loading access settings...</p>` : this.accessContextError ? s`
        <solid-ui-error-state
          title="Could not load access settings"
          message=${this.accessContextError}
        >
          <solid-ui-button type="button" variant="secondary" @click=${this.retryAccessContext}>
            Retry
          </solid-ui-button>
        </solid-ui-error-state>
      ` : this.accessContext ? n : s`<p role="status">Access settings are not ready yet.</p>`;
	}
	getScopedAccessGrants() {
		return this.accessGrants ?? [];
	}
	refreshScopedAccessGrantDrafts() {
		let e = this.getScopedAccessGrants();
		this.accessGrantDrafts = ae(e, {
			resource: this.subjectUri,
			inherited: this.accessContext?.inherited
		}), this.isContainer() && this.accessContext && this.accessGrantDrafts.some((e) => e.scope !== void 0 && e.scope !== "folder+contents") && (this.advancedSharingOpen = !0), this.authenticatedAccessRoleValue = ce(e), this.publicAccessRoleValue = le(e), this.authenticatedAccessScope = re(e, m.iri, this.subjectUri, this.accessContext?.inherited), this.publicAccessScope = re(e, p.iri, this.subjectUri, this.accessContext?.inherited), this.authenticatedAccessEntries = ie(e, m.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.publicAccessEntries = ie(e, p.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.authenticatedAccessEntriesInitial = this.authenticatedAccessEntries.map((e) => ({ ...e })), this.publicAccessEntriesInitial = this.publicAccessEntries.map((e) => ({ ...e }));
	}
	getSharedAccessViewModels() {
		let e = this.pendingAccessGrants.map((e, t) => ({
			grant: e,
			index: t
		})).filter(({ grant: e }) => e.role !== "No Access").map(({ grant: e, index: t }) => ({
			id: `pending:${t}`,
			authorization: {
				agent: e.subjectType === "agent" ? [e.subjectValue] : [],
				agentGroup: e.subjectType === "agentGroup" ? [e.subjectValue] : [],
				agentClass: [],
				origin: e.subjectType === "origin" ? [e.subjectValue] : [],
				mode: []
			},
			role: e.role,
			initialRole: e.role,
			initialScope: void 0,
			scope: e.scope ?? "folder+contents",
			subjectLabel: e.label,
			subjects: [{
				type: e.subjectType,
				iri: e.subjectValue
			}]
		}));
		return [...oe(this.accessGrantDrafts), ...e];
	}
	render() {
		let e = this.getDialogTitle();
		return s`
      <solid-ui-dialog title=${e}>
        <form @submit=${this.onSubmit}>
          <solid-ui-dialog-content>
            ${this.renderAccessContextState()}
            <solid-ui-access-control-add-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .principalInputValue=${this.principalInputValue}
              .addAccessRoleValue=${this.addAccessRoleValue}
              .pendingAccessGrants=${this.pendingAccessGrants}
              .showAdvancedToggle=${this.isContainer() && !this.protectedTarget}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .inputError=${this.inputError}
              .asyncOptionsProvider=${pd}
              @target-input=${this.onPrincipalInput}
              @target-selected=${this.onPrincipalSelect}
              @role-changed=${this.onAddAccessRoleInput}
              @pending-grant-removed=${this.onPendingGrantRemoved}
              @advanced-sharing-changed=${this.onAdvancedSharingChanged}
            ></solid-ui-access-control-add-access>
            <solid-ui-access-control-shared-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .accessGrantViewModels=${this.getSharedAccessViewModels()}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              @access-grant-role-changed=${this.onAccessGrantRoleInput}
              @access-grant-scope-changed=${this.onAccessGrantScopeInput}
            ></solid-ui-access-control-shared-access>
            <solid-ui-access-control-general-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .subjectUri=${this.subjectUri}
              .authenticatedAccessRoleValue=${this.authenticatedAccessRoleValue}
              .publicAccessRoleValue=${this.publicAccessRoleValue}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .authenticatedAccessScope=${this.authenticatedAccessScope}
              .publicAccessScope=${this.publicAccessScope}
              .authenticatedAccessEntries=${this.authenticatedAccessEntries}
              .publicAccessEntries=${this.publicAccessEntries}
              @authenticated-role-changed=${this.onAuthenticatedAccessRoleInput}
              @public-role-changed=${this.onPublicAccessRoleInput}
              @general-access-scope-changed=${this.onGeneralAccessScopeInput}
              @general-access-role-changed=${this.onGeneralAccessRoleInput}
            ></solid-ui-access-control-general-access>
            ${this.renderSharingInformation()}
            <solid-ui-access-control-errors
              .layout=${this.layout}
              .errors=${this.saveErrors}
              .successfulChangesRefreshed=${this.successfulChangesRefreshed}
              @close=${this.onErrorsClose}
            ></solid-ui-access-control-errors>
          </solid-ui-dialog-content>

          <solid-ui-dialog-footer>
            <div class="access-control-footer-actions">
              <solid-ui-button
                variant="secondary"
                @click=${this.onCancelClick}
              >
                Cancel
              </solid-ui-button>
              <solid-ui-button
                ?disabled=${!this.canMutate() || !this.hasUnsavedChanges() || this.submitting || this.hasSaveFailure}
                ?loading=${this.submitting}
                type="button"
                @click=${this.onSaveClick}
              >
                Save Changes
              </solid-ui-button>
            </div>
          </solid-ui-dialog-footer>
        </form>
      </solid-ui-dialog>
    `;
	}
	async onSubmit(e) {
		e.preventDefault(), this.submitting || (!this.isConnected || await this.ensureAccessContext()) && await this.commitPrincipalFromInputSafely();
	}
	async onSaveClick(e = !0) {
		if (this.submitting || this.isConnected && !await this.ensureAccessContext() || this.principalInputValue.trim() && !await this.commitPrincipalFromInputSafely()) return !1;
		let t = this.isContainer() && !this.protectedTarget ? this.getSelectedContainerScope() : "file";
		return this.saveAccessChanges(t === "folder" ? "container" : t, e);
	}
	onCancelClick() {
		this.close();
	}
	onErrorsClose() {
		this.hasSaveFailure ? this.close() : this.clearOwnerValidationError();
	}
	async onResetToDefault() {
		if (this.subjectUri && this.canMutate() && this.accessContext && !this.accessContext.inherited && !this.submitting) {
			this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input");
			try {
				await _.acl.resetToDefault(this.subjectUri), await this.loadAccessContext();
				let e = await _.acl.findAccessGrants(this.subjectUri);
				this.accessGrants = this.accessContext?.inherited ? this.accessContext.authorizations : e;
			} catch (e) {
				this.errors = [...this.errors, {
					action: "reset",
					targetUri: this.subjectUri,
					label: "Custom sharing",
					message: e instanceof Error ? e.message : "Unable to reset sharing."
				}], u("Failed to reset access control", e);
			} finally {
				this.submitting = !1;
			}
		}
	}
	onAdvancedSharingChanged(e) {
		if (!(!this.canMutate() || this.submitting || this.confirmingAdvancedExit)) {
			if (!e.detail.open && this.advancedSharingOpen && this.hasUnsavedChanges()) {
				this.confirmingAdvancedExit = !0;
				let e = this.accessControlLifecycleVersion, t = this.subjectUri, n = c(ic, { onClose: (r) => {
					if (this.advancedExitConfirmation === n && e === this.accessControlLifecycleVersion && t === this.subjectUri && this.isConnected) {
						if (this.advancedExitConfirmation = void 0, this.confirmingAdvancedExit = !1, r === "discard") this.finishAdvancedExit(r);
						else if (r === "save") {
							if (this.hasSaveFailure) {
								this.restoreAdvancedToggleFocus();
								return;
							}
							this.saveAndExitAdvanced().then(() => this.restoreAdvancedToggleFocus());
							return;
						}
						this.restoreAdvancedToggleFocus();
					}
				} });
				this.advancedExitConfirmation = n;
			} else this.advancedSharingOpen = e.detail.open;
		}
	}
	finishAdvancedExit(e) {
		this.confirmingAdvancedExit = !1, e === "save" || e === "discard" && (this.pendingPrincipalVersion++, this.pendingAccessGrants = [], this.principalInputValue = "", this.addAccessRoleValue = "No Access", this.clearInputError(), this.clearOwnerValidationError(), this.refreshScopedAccessGrantDrafts()), this.advancedSharingOpen = !1;
	}
	async saveAndExitAdvanced() {
		this.hasSaveFailure || await this.onSaveClick(!1) && (this.advancedSharingOpen = !1);
	}
	restoreAdvancedToggleFocus() {
		setTimeout(async () => {
			await this.updateComplete;
			let e = this.renderRoot.querySelector("solid-ui-access-control-add-access");
			this.isConnected && e && (await e.updateComplete, e.focusAdvancedToggle());
		});
	}
	invalidateAdvancedExitConfirmation() {
		this.accessControlLifecycleVersion++;
		let e = this.advancedExitConfirmation;
		this.advancedExitConfirmation = void 0, this.confirmingAdvancedExit = !1, e && e.updateComplete.then(() => e.dismiss());
	}
	onAccessGrantScopeInput(e) {
		if (this.canMutate()) {
			if (this.clearOwnerValidationError(), this.clearInputError(), e.detail.id.startsWith("pending:")) {
				let t = Number(e.detail.id.slice(8));
				this.pendingAccessGrants = this.pendingAccessGrants.map((n, r) => r === t ? {
					...n,
					scope: e.detail.scope
				} : n);
			} else this.accessGrantDrafts = this.accessGrantDrafts.map((t) => t.id === e.detail.id ? {
				...t,
				scope: e.detail.scope
			} : t);
		}
	}
	async saveAccessChanges(e = "file", t = !0) {
		if (this.submitting || !this.canMutate()) return !1;
		let n = this.isConnected, r = this.subjectUri, i = this.accessControlLifecycleVersion;
		if (n && (await this.updateComplete, !this.isConnected || this.submitting || !this.canMutate() || this.subjectUri !== r || this.accessControlLifecycleVersion !== i)) return !1;
		let a = this.pendingAccessGrants.find((e) => e.role === "No Access");
		if (a) return this.setInputError({
			action: "input",
			targetUri: a.subjectValue,
			label: a.label,
			message: "Choose an access role for the pending additions before saving."
		}), !1;
		if (this.isContainer() && !this.protectedTarget) {
			let e = de(this.getSharedAccessViewModels());
			if (e) return this.setInputError(e), !1;
		}
		let o = se(this.accessGrantDrafts), s = this.getGeneralAccessChanges();
		if (!this.pendingAccessGrants.length && !o.length && !s.length || !this.subjectUri) return !1;
		let c = this.subjectUri, l = this.accessControlLifecycleVersion, d = () => this.subjectUri === c && this.accessControlLifecycleVersion === l && (!n || this.isConnected);
		if (!this.hasOwnerAccess) return this.setOwnerValidationError(), !1;
		this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input"), this.successfulChangesRefreshed = !0;
		try {
			let n = await md(c, tf({
				pendingAccessGrants: this.pendingAccessGrants,
				generalAccessChanges: s,
				changedAccessGrants: o
			}), { containerScope: e });
			if (!d()) return !1;
			if (n.length) {
				this.errors = [...this.errors, ...n], this.principalInputValue = "", this.pendingAccessGrants = this.pendingAccessGrants.filter((t) => {
					let r = this.isContainer() ? t.scope === "folder" ? "container" : t.scope ?? e : "file";
					return n.some((e) => e.action === "grant" && e.targetUri === t.subjectValue && e.scope === r && e.role === t.role);
				});
				try {
					let e = await _.acl.findAccessGrants(c);
					if (!d()) return !1;
					this.accessGrants = e;
				} catch (e) {
					if (!d()) return !1;
					this.successfulChangesRefreshed = !1, this.errors = [...this.errors, {
						action: "save",
						targetUri: c,
						label: "Shared with list",
						message: e instanceof Error ? e.message : "Unable to refresh the access list."
					}], u("Failed to refresh access grants after save errors", e);
				}
				return u("Failed to save some access changes", n), !1;
			}
			if (this.principalInputValue = "", this.pendingAccessGrants = [], !t) try {
				let e = await _.acl.findAccessGrants(c);
				if (!d()) return !1;
				if (this.accessGrants = e, this.accessContext) {
					let e = await _.acl.findEffectiveAcl(c);
					if (!d()) return !1;
					this.accessContext = e;
				}
				this.refreshScopedAccessGrantDrafts();
			} catch (e) {
				return d() && (this.successfulChangesRefreshed = !1, this.errors = [...this.errors, {
					action: "save",
					targetUri: c,
					label: "Shared with list",
					message: e instanceof Error ? e.message : "Unable to refresh the access list."
				}], u("Failed to refresh access grants after saving without closing", e)), !1;
			}
			return t && this.close(), !0;
		} catch (e) {
			return d() && (this.errors = [...this.errors, {
				action: "save",
				targetUri: c,
				label: "Access changes",
				message: e instanceof Error ? e.message : "Unexpected error while saving access changes."
			}]), !1;
		} finally {
			this.submitting = !1;
		}
	}
	onPrincipalInput(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.principalInputValue = e.detail.value, this.clearInputError());
	}
	onPrincipalSelect(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.queuePendingPrincipal(e.detail.value, this.addAccessRoleValue, e.detail.label, void 0, e.detail.targetKind, e.detail.subjectType));
	}
	getGeneralAccessChanges() {
		if (!this.subjectUri) return [];
		let e = (e, t, n, r) => {
			let i = new Set(n.map((e) => e.id).filter((e) => !!e)), a = new Set(n.flatMap((e) => e.authorizations ?? []).map((e) => e.id).filter((e) => !!e)), o = (e) => [...new Set((e.authorizations ?? []).map((e) => e.id).filter((e) => !!e))], s = n.length === 1 && n[0].scope === "folder+contents", c = n.flatMap((i, a) => {
				let o = i.id ? r.find((e) => e.id === i.id) : r[a], s = i.id && n.length === 1 && i.scope === "folder+contents" ? r.filter((e) => e.id !== i.id && e.role !== "No Access") : [], c = o && o.role !== "No Access" ? o : s[0];
				if (!(!o || o.role !== i.role || o.scope !== i.scope || s.length > 0) || i.role === "No Access" && !c) return [];
				let l = [i, ...s].flatMap((e) => e.authorizations ?? []), u = [...new Set(l.map((e) => e.id).filter((e) => !!e))];
				return [{
					subject: e,
					role: i.role,
					label: t,
					scope: this.isContainer() ? i.scope : void 0,
					previousScope: this.isContainer() && i.id && c ? i.role === "No Access" && s.length ? "folder+contents" : c.scope : void 0,
					authorizationIds: l.length ? u : void 0
				}];
			}), l = r.filter((e) => e.role !== "No Access").filter((e) => {
				let t = o(e), r = !e.id && n.some((t) => t.role !== "No Access" && (t.scope === e.scope || t.scope === "folder+contents"));
				return !s && !!(e.id || t.length) && !i.has(e.id ?? "") && !r && !t.some((e) => a.has(e));
			}).map((n) => ({
				subject: e,
				role: "No Access",
				label: t,
				scope: this.isContainer() ? n.scope : void 0,
				previousScope: this.isContainer() ? n.scope : void 0,
				authorizationIds: o(n).length ? o(n) : void 0
			}));
			return [...c, ...l];
		};
		return [...e(m, "Authenticated users", this.authenticatedAccessEntries, this.authenticatedAccessEntriesInitial), ...e(p, "Public", this.publicAccessEntries, this.publicAccessEntriesInitial)];
	}
	onAddAccessRoleInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = e.detail.role;
		if (t === "No Access" || !this.pendingAccessGrants.length) {
			this.addAccessRoleValue = t;
			return;
		}
		let n = this.pendingAccessGrants.map((e) => ({
			id: this.isContainer() && !this.protectedTarget && this.advancedSharingOpen ? `staged:${++this.stagedGrantSequence}` : `staged:${JSON.stringify([
				e.subjectType,
				e.subjectValue,
				e.scope ?? "folder+contents"
			])}`,
			authorization: {
				agent: e.subjectType === "agent" ? [e.subjectValue] : [],
				agentGroup: e.subjectType === "agentGroup" ? [e.subjectValue] : [],
				agentClass: [],
				origin: e.subjectType === "origin" ? [e.subjectValue] : [],
				mode: []
			},
			role: t,
			initialRole: "No Access",
			initialScope: void 0,
			scope: e.scope ?? "folder+contents",
			subjectLabel: e.label,
			subjects: [{
				type: e.subjectType,
				iri: e.subjectValue
			}]
		})), r = new Map(this.accessGrantDrafts.map((e) => [e.id, e]));
		for (let e of n) {
			let t = r.get(e.id);
			r.set(e.id, t ? {
				...t,
				role: e.role
			} : e);
		}
		this.accessGrantDrafts = [...r.values()], this.pendingAccessGrants = [], this.addAccessRoleValue = "No Access";
	}
	onAuthenticatedAccessRoleInput(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.authenticatedAccessRoleValue = e.detail.role);
	}
	onPublicAccessRoleInput(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.publicAccessRoleValue = e.detail.role);
	}
	onGeneralAccessScopeInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = e.detail.variant === "authenticated" ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries], n = t[e.detail.index];
		if (n && n.scope !== e.detail.scope) {
			if (t[e.detail.index] = {
				...n,
				scope: e.detail.scope
			}, t.length === 1 && e.detail.scope !== "folder+contents") t.push({
				id: `${n.id ?? `${e.detail.variant}:${e.detail.index}`}:complement`,
				scope: e.detail.scope === "folder" ? "contents" : "folder",
				role: "No Access"
			});
			else if (e.detail.scope === "folder+contents") t.splice(0, t.length, t[e.detail.index]);
			else if (t.length === 2) {
				let r = 1 - e.detail.index;
				n.scope !== "folder+contents" && t[r].scope === e.detail.scope && (t[r] = {
					...t[r],
					scope: n.scope
				});
			}
			e.detail.variant === "authenticated" ? (this.authenticatedAccessEntries = t, this.authenticatedAccessScope = e.detail.scope) : (this.publicAccessEntries = t, this.publicAccessScope = e.detail.scope);
		}
	}
	onGeneralAccessRoleInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = e.detail.variant === "authenticated" ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries], n = t[e.detail.index];
		n && (t[e.detail.index] = {
			...n,
			role: e.detail.role
		}, e.detail.variant === "authenticated" ? (this.authenticatedAccessEntries = t, e.detail.index === 0 && (this.authenticatedAccessRoleValue = e.detail.role)) : (this.publicAccessEntries = t, e.detail.index === 0 && (this.publicAccessRoleValue = e.detail.role)));
	}
	onAccessGrantRoleInput(e) {
		if (this.canMutate()) {
			if (this.clearOwnerValidationError(), this.clearInputError(), e.detail.id.startsWith("pending:")) {
				let t = Number(e.detail.id.slice(8));
				this.pendingAccessGrants = this.pendingAccessGrants.map((n, r) => r === t ? {
					...n,
					role: e.detail.role
				} : n), this.addAccessRoleValue = e.detail.role;
			} else this.accessGrantDrafts = this.accessGrantDrafts.map((t) => t.id === e.detail.id ? {
				...t,
				role: e.detail.role
			} : t);
		}
	}
	onPendingGrantRemoved(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = this.pendingAccessGrants[e.detail.index];
		if (t?.automaticSplit) {
			let { draftId: n, previousScope: r } = t.automaticSplit;
			n ? this.accessGrantDrafts = this.accessGrantDrafts.map((e) => e.id === n && e.scope === "folder" ? {
				...e,
				scope: r
			} : e) : this.pendingAccessGrants = this.pendingAccessGrants.map((n, i) => i !== e.detail.index && n.subjectType === t.subjectType && n.subjectValue === t.subjectValue && n.scope === "folder" ? {
				...n,
				scope: r
			} : n);
		}
		this.pendingAccessGrants = this.pendingAccessGrants.filter((t, n) => n !== e.detail.index);
	}
	hasUnsavedChanges() {
		return !!(this.pendingAccessGrants.length || this.principalInputValue.trim() || se(this.accessGrantDrafts).length || this.getGeneralAccessChanges().length);
	}
	async commitPrincipalFromInput() {
		if (!this.canMutate()) return !1;
		let e = this.principalInputValue.trim();
		return e ? this.queuePendingPrincipal(e, this.addAccessRoleValue, void 0, e) : !1;
	}
	async commitPrincipalFromInputSafely() {
		let e = this.principalInputValue.trim();
		try {
			return await this.commitPrincipalFromInput();
		} catch (t) {
			return this.principalInputValue.trim() === e ? (this.setInputError({
				action: "input",
				label: "Access target",
				targetUri: this.principalInputValue.trim(),
				message: "We could not verify this access target. Check the value and try again."
			}), u("Failed to commit pending access grants", t), !1) : (u("Ignored stale access-target validation error", t), !1);
		}
	}
	async queuePendingPrincipal(e, t = this.addAccessRoleValue, n, r, i, a) {
		let o = this.pendingPrincipalVersion, s = this.subjectUri, c = r ?? this.principalInputValue.trim(), l = await this.createPendingAccessGrant(e, t, n, i, a);
		if (o !== this.pendingPrincipalVersion || s !== this.subjectUri) return !1;
		if ("error" in l) return this.principalInputValue.trim() === c && this.setInputError(l.error), u("Failed to add access grant:", l.error.message), !1;
		let d = fe(this.accessGrantDrafts, this.pendingAccessGrants, l.grant, this.isContainer() && !this.protectedTarget && this.advancedSharingOpen, `split:${++this.stagedGrantSequence}`);
		return "error" in d ? (this.setInputError(d.error), !1) : (this.accessGrantDrafts = d.drafts, this.pendingAccessGrants = d.pending, this.principalInputValue.trim() === c && (this.clearInputError(), this.principalInputValue = ""), !0);
	}
	async createPendingAccessGrant(e, t = this.addAccessRoleValue, n, r, i) {
		try {
			let a = e.trim(), o = i ? {
				subjectType: i,
				subjectValue: a,
				label: n?.trim() || a,
				targetKind: void 0
			} : await ld(a, n);
			return o ? { grant: {
				subjectType: o.subjectType,
				subjectValue: o.subjectValue,
				role: t,
				label: o.label,
				scope: this.isContainer() && !this.protectedTarget ? this.containerScope : void 0,
				targetKind: r ?? o.targetKind
			} } : { error: {
				action: "input",
				label: "Access target",
				targetUri: a,
				message: "Could not verify this access target"
			} };
		} catch (t) {
			return { error: {
				action: "input",
				label: "Access target",
				targetUri: e,
				message: t instanceof Error && t.message.trim() ? t.message : "Could not verify this access target"
			} };
		}
	}
}, {e: [pp, hp, _p, tm, rm, am, sm, lm, dm, pm, hm, _m, th, rh, ah, sh, lh, dh, ph, hh, _h, tg, lp], c: [ug, up]} = function(e, t, n, r, i, a) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: sg(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || sg(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = u, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = o(b, "get", h)), i !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(i === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = u.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : ag(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(af, [
	[
		fp,
		1,
		"subjectUri"
	],
	[
		mp,
		1,
		"accessGrants"
	],
	[
		gp,
		1,
		"layout"
	],
	[
		em,
		1,
		"principalInputValue"
	],
	[
		nm,
		1,
		"addAccessRoleValue"
	],
	[
		im,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		om,
		1,
		"publicAccessRoleValue"
	],
	[
		cm,
		1,
		"submitting"
	],
	[
		um,
		1,
		"pendingAccessGrants"
	],
	[
		fm,
		1,
		"accessGrantDrafts"
	],
	[
		mm,
		1,
		"errors"
	],
	[
		gm,
		1,
		"successfulChangesRefreshed"
	],
	[
		eh,
		1,
		"accessContext"
	],
	[
		nh,
		1,
		"accessContextLoading"
	],
	[
		ih,
		1,
		"accessContextError"
	],
	[
		oh,
		1,
		"containerScope"
	],
	[
		ch,
		1,
		"advancedSharingOpen"
	],
	[
		uh,
		1,
		"authenticatedAccessScope"
	],
	[
		fh,
		1,
		"publicAccessScope"
	],
	[
		mh,
		1,
		"authenticatedAccessEntries"
	],
	[
		gh,
		1,
		"publicAccessEntries"
	],
	[
		eg,
		1,
		"protectedTarget"
	]
], dp, 0, void 0, nf), af), rf = class extends cg {
	constructor() {
		super(ug), Q(this, "styles", ac), up();
	}
}, Q(rf, ng, void 0), rf)();
// src/components/access-control-modal/index.ts
var dg = ug;
export { ug as n, dg as t };

//# sourceMappingURL=access-control-modal-CjuWyjXX.js.map