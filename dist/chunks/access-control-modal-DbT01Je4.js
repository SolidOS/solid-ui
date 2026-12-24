import { S as e, a as o, c as a, i as t, o as i, p as n, r, u as s } from "./components-DQNxlZo8.js";
import { t as c } from "./dialogs-D7ceskeb.js";
import { u as l } from "./style-qNI_xj4o.js";
import { t as u } from "./debug-DqaivJV4.js";
import { f as d, g as f, h as p, m, p as h, t as g, w as _ } from "./solidLogicSingleton.esm-2bni0w7x.js";
import "./dialog-sPRxAZnz.js";
import { t as v } from "./query-vH8svLrb.js";
import "./dialog-content-Ce5MOEDZ.js";
import "./dialog-footer-2R_6Fhbd.js";
import "./button-kk5End1Z.js";
import "./combobox-COjr1d5D.js";
import "./combobox-option-CyawpR_n.js";
import "./people-picker-DvYAhJRB.js";
import { t as y } from "./ns-KgEx267v.js";
import { p as b } from "./widgets-CnVeEDME.js";
import "./x-C7-TT9hm.js";
import "./error-state-CxLYU3_z.js";
// ~icons/lucide/circle-x
var x = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9l-6 6m0-6l6 6\"/></g></svg>";
	}
};
customElements.get("icon-lucide-circle-x") || customElements.define("icon-lucide-circle-x", x);
// ~icons/lucide/folder
var S = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/></svg>";
	}
};
customElements.get("icon-lucide-folder") || customElements.define("icon-lucide-folder", S);
// ~icons/lucide/folder-open
var C = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/></svg>";
	}
};
customElements.get("icon-lucide-folder-open") || customElements.define("icon-lucide-folder-open", C);
// ~icons/lucide/lock-keyhole
var w = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"16\" r=\"1\"/><rect width=\"18\" height=\"12\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/></g></svg>";
	}
};
customElements.get("icon-lucide-lock-keyhole") || customElements.define("icon-lucide-lock-keyhole", w);
// ~icons/lucide/globe
var T = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20\"/></g></svg>";
	}
};
customElements.get("icon-lucide-globe") || customElements.define("icon-lucide-globe", T);
// src/components/access-control-modal/AccessControlAddAccess.styles.css
var E = n`:host{& .access-grants-form{font-size:var(--solid-ui-font-size-sm,.875rem);--access-role-select-width:129px;flex-direction:column;align-self:stretch;align-items:flex-start;gap:10px;padding:10px;display:flex;& p{color:var(--solid-ui-color-gray-600,#4a5565);line-height:1.5}& .access-grants-form-heading{justify-content:space-between;align-items:center;gap:12px;width:100%;display:flex}& .access-control-advanced-toggle{min-height:42px;color:var(--solid-ui-color-gray-600,#4a5565);cursor:pointer;font:inherit;background:0 0;border:0;flex:none;align-items:center;gap:8px;padding:8px 0;display:inline-flex;&:focus-visible{outline:var(--focus-indicator-width,2px) solid var(--solid-ui-color-primary,#7c4dff);outline-offset:2px}}& .access-control-switch-track{background:var(--solid-ui-color-gray-300,#d1d5dc);border-radius:999px;align-items:center;width:28px;height:16px;padding:2px;transition:background-color .12s;display:inline-flex}& .access-control-switch-thumb{background:var(--solid-ui-color-white,#fff);border-radius:50%;width:12px;height:12px;transition:transform .12s}& .access-control-advanced-toggle[aria-checked=true]{& .access-control-switch-track{background:var(--solid-ui-color-primary,#6d28d9)}& .access-control-switch-thumb{transform:translate(12px)}}& .access-grants-form-main{align-self:stretch;align-items:flex-start;gap:10px;display:flex;& .access-grants-input{border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);background:var(--solid-ui-color-white,#fff);border-radius:5px;flex-direction:column;flex:auto;align-items:flex-start;gap:12px;min-width:0;padding:10px 15px;display:flex;& solid-ui-people-picker{width:100%}& .access-principal-error{color:var(--solid-ui-color-red-700,#b42318);font-size:var(--solid-ui-font-size-xs,.75rem);margin:0;line-height:1.4}}}& .access-grants-pending{flex-wrap:wrap;align-items:center;gap:8px;min-height:42px;display:flex}& .access-grants-pending-item{border:1px solid var(--solid-ui-color-gray-300,#d1d5dc);background:var(--solid-ui-color-gray-50,#f9fafb);max-width:100%;color:var(--solid-ui-color-gray-700,#374151);border-radius:5px;align-items:center;gap:6px;padding:5px 10px;display:flex}& .access-grants-pending-item-label{min-width:0;color:var(--solid-ui-color-gray-500,#6a7282);font-size:var(--solid-ui-font-size-xs,.75rem);text-overflow:ellipsis;white-space:nowrap;line-height:1;overflow:hidden}& .access-grants-pending-item-remove{color:var(--solid-ui-color-gray-300,#d1d5dc);cursor:pointer;background:0 0;border:none;border-radius:999px;justify-content:center;align-items:center;padding:0;display:inline-flex;& icon-lucide-circle-x{width:14px;height:14px}}}& .access-role-select{max-width:100%;width:var(--access-role-select-width);--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0);flex:none;margin-top:25px;display:block}& .access-role-select--top{margin-top:0}}@media (width<=768px){.access-grants-form-main{flex-direction:column}.access-grants-form-main .access-grants-input,.access-grants-form-main .access-role-select--top{box-sizing:border-box;width:100%}.access-grants-form-main .access-role-select--top{margin-top:0}}:host([layout=mobile]){& .access-grants-form-main{flex-direction:column}& .access-grants-form-main .access-grants-input,& .access-grants-form-main .access-role-select--top{box-sizing:border-box;width:100%}& .access-grants-form-main .access-role-select--top{margin-top:0}}`;
// src/components/access-control-modal/helpers.ts
function D(e) {
	try {
		let t = new URL(e);
		return (t.protocol === "http:" || t.protocol === "https:") && !!t.hostname;
	} catch {
		return !1;
	}
}
function O(e) {
	if (!D(e)) return !1;
	let t = new URL(e);
	return t.pathname === "/" && !t.search && !t.hash && !t.username && !t.password;
}
function k(e) {
	let t = e.trim();
	if (t && !D(t)) try {
		let e = new URL(`https://${t}`), n = e.protocol === "http:" || e.protocol === "https:", r = e.pathname === "/" && !e.search && !e.hash, i = e.hostname.includes(".") || e.hostname.includes(":");
		return n && r && i && !e.username && !e.password ? e.origin : void 0;
	} catch {}
}
function A(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r);
		e && !n.has(e) && n.set(e, r);
	}
	return [...n.values()];
}
// src/components/access-control-modal/accessTargetResolver.ts
var j = [
	"contacts",
	"friends",
	"groups"
];
async function ee(e) {
	let t = k(e);
	return t ? {
		kind: "origin",
		subjectValue: t
	} : O(e) ? {
		kind: "origin",
		subjectValue: new URL(e).origin
	} : await g.acl.classifyAccessControlSubject(e);
}
async function te(e, t) {
	if (!e || e.kind === "origin") return e?.subjectValue;
	let n = _(e.subjectValue);
	await g.store.fetcher.load(n.doc());
	let r = t?.trim() || l(n).trim();
	if (!r) throw Error("The access target has no usable display label.");
	return r;
}
async function ne(e, t) {
	let n = await ee(e);
	if (!n) return;
	let r = await te(n, t);
	if (r) return {
		subjectType: n.kind,
		subjectValue: n.subjectValue,
		label: r,
		targetKind: n.kind === "origin" ? "origin" : void 0
	};
}
async function re(e) {
	let t = await ne(e);
	return t ? {
		label: t.label,
		value: e
	} : void 0;
}
async function ie(e) {
	let t = k(e);
	if (t) return [{
		label: `Use origin ${t}`,
		value: t,
		targetKind: "origin",
		icon: s`<icon-lucide-globe></icon-lucide-globe>`
	}];
	if (!D(e)) return [];
	if (O(e)) return [{
		label: `Use origin ${new URL(e).origin}`,
		value: new URL(e).origin,
		targetKind: "origin",
		icon: s`<icon-lucide-globe></icon-lucide-globe>`
	}];
	let n = await re(e);
	return function(e) {
		return A(e, (e) => e.value);
	}(n ? [n] : []);
}
async function ae(e) {
	try {
		let t = g.authn.currentUser();
		if (!t) return [];
		await g.profile.loadProfile(t);
		let n = g.store;
		return n.each(t, y.acl("trustedApp")).flatMap((t) => {
			let r = n.any(t, y.acl("origin"));
			if (!r || !O(r.value)) return [];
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
var oe = async (e, t) => {
	let n = e.trim(), r = await ie(n), i = await ae(n);
	if (n.length < 2) return A([
		...r,
		...i,
		...r.length ? r : [{
			label: "Type at least 2 characters to search",
			value: "",
			selectable: !1
		}]
	], (e) => typeof e.value == "string" ? `${e.value}:${e.targetKind ?? "default"}` : void 0);
	let a = [];
	try {
		a = await g.directory.search({
			query: n,
			sources: j,
			maxFoafDistance: t?.maxFriendDistance ?? 0
		});
	} catch (e) {
		if (!r.length && !i.length) throw e;
	}
	let o = (await Promise.all(a.map(async (e) => {
		try {
			let t = await ne(e.uri, e.label);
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
	return A([
		...r,
		...i,
		...o
	], (e) => typeof e.value == "string" ? `${e.value}:${e.targetKind ?? "default"}` : void 0);
}, 
// src/components/access-control-modal/AccessControlAddAccess.ts
se, ce, le, ue, de, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, er, tr, nr, rr, ir, ar, or, sr, cr, lr;
function M(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function N(e, t, n) {
	return e.set(ur(e, t), n), n;
}
function P(e, t) {
	return e.get(ur(e, t));
}
function ur(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function dr(e, t, n) {
	return (t = ei(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ei(e) {
	var t = ti(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ti(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ti.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ni(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ri(e) {
	return e;
}
ut = [e("solid-ui-access-control-add-access")];
var ii;
new (cr = (ue = /*#__PURE__*/ new WeakMap(), de = /*#__PURE__*/ new WeakMap(), et = /*#__PURE__*/ new WeakMap(), tt = /*#__PURE__*/ new WeakMap(), nt = /*#__PURE__*/ new WeakMap(), rt = /*#__PURE__*/ new WeakMap(), it = /*#__PURE__*/ new WeakMap(), at = /*#__PURE__*/ new WeakMap(), ot = /*#__PURE__*/ new WeakMap(), st = /*#__PURE__*/ new WeakMap(), lr = (dt = t({ reflect: !0 }), tn = t({ attribute: !1 }), rn = t({ attribute: !1 }), on = t({ attribute: !1 }), cn = t({ attribute: !1 }), un = t({ type: Boolean }), er = t({ attribute: !1 }), nr = t({ type: Boolean }), ir = t({ type: Boolean }), or = v(".access-role-select--top"), "layout"), le = class extends (se = i) {
	constructor(...e) {
		super(...e), M(this, ue, (ct(this), en(this, "desktop"))), M(this, de, nn(this, "")), M(this, et, an(this, "No Access")), M(this, tt, sn(this, [])), M(this, nt, ln(this, "")), M(this, rt, dn(this, !1)), M(this, it, tr(this, [])), M(this, at, rr(this, !1)), M(this, ot, ar(this, !1)), M(this, st, sr(this, null));
	}
	get [lr]() {
		return P(ue, this);
	}
	set layout(e) {
		N(ue, this, e);
	}
	get principalInputValue() {
		return P(de, this);
	}
	set principalInputValue(e) {
		N(de, this, e);
	}
	get addAccessRoleValue() {
		return P(et, this);
	}
	set addAccessRoleValue(e) {
		N(et, this, e);
	}
	get pendingAccessGrants() {
		return P(tt, this);
	}
	set pendingAccessGrants(e) {
		N(tt, this, e);
	}
	get inputError() {
		return P(nt, this);
	}
	set inputError(e) {
		N(nt, this, e);
	}
	get disabled() {
		return P(rt, this);
	}
	set disabled(e) {
		N(rt, this, e);
	}
	get directorySources() {
		return P(it, this);
	}
	set directorySources(e) {
		N(it, this, e);
	}
	get showAdvancedToggle() {
		return P(at, this);
	}
	set showAdvancedToggle(e) {
		N(at, this, e);
	}
	get advancedSharingOpen() {
		return P(ot, this);
	}
	set advancedSharingOpen(e) {
		N(ot, this, e);
	}
	get roleCombobox() {
		return P(st, this);
	}
	set roleCombobox(e) {
		N(st, this, e);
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
	onPeopleInput(e) {
		this.dispatchEvent(new CustomEvent("target-input", {
			detail: e.detail,
			bubbles: !0,
			composed: !0
		}));
	}
	onPersonSelected(e) {
		let t = e.detail.option;
		typeof t.value == "string" && this.dispatchEvent(new CustomEvent("target-selected", {
			detail: {
				value: t.value,
				label: t.label,
				subjectType: t.metadata?.subjectType,
				targetKind: t.targetKind
			},
			bubbles: !0,
			composed: !0
		}));
	}
	onRoleChange(e) {
		let t = e.detail.option.value, n = typeof t == "string" ? h.find((e) => e === t) : void 0;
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
            ` : a}
        </div>
        <div class="access-grants-form-main">
          <div class="access-grants-input">
            <solid-ui-people-picker
              .disabled=${this.disabled}
              label="Add person, group or software agent URL."
              placeholder="Paste a link or enter a name"
              .value=${this.principalInputValue}
              .directorySources=${this.directorySources}
              .maxFriendDistance=${0}
              .optionsProvider=${oe}
              @people-input=${this.onPeopleInput}
              @person-selected=${this.onPersonSelected}
            ></solid-ui-people-picker>
            ${this.inputError ? s`<p class="access-principal-error" role="alert">${this.inputError}</p>` : a}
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
            ${h.map((e) => s`
                <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
              `)}
          </solid-ui-combobox>
        </div>
      </section>
    `;
	}
	onPendingGrantRemove(e) {
		this.dispatchEvent(new CustomEvent("pending-grant-removed", {
			detail: { index: e },
			bubbles: !0,
			composed: !0
		}));
	}
	renderPendingAccessGrants() {
		return this.pendingAccessGrants.length ? s`
      <div class="access-grants-pending">
        ${this.pendingAccessGrants.map((e, t) => s`
          <div class="access-grants-pending-item">
            <span class="access-grants-pending-item-label">
              ${e.targetKind === "trustedApp" ? s`<icon-lucide-globe style="width: 13px; height: 13px; vertical-align: -2px;"></icon-lucide-globe>` : a}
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
    ` : a;
	}
}, {e: [en, nn, an, sn, ln, dn, tr, rr, ar, sr, ct], c: [ii, lt]} = function(e, t, n, r, i, a) {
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
				get: ni(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ni(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ei(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(le, [
	[
		dt,
		1,
		"layout"
	],
	[
		tn,
		1,
		"principalInputValue"
	],
	[
		rn,
		1,
		"addAccessRoleValue"
	],
	[
		on,
		1,
		"pendingAccessGrants"
	],
	[
		cn,
		1,
		"inputError"
	],
	[
		un,
		1,
		"disabled"
	],
	[
		er,
		1,
		"directorySources"
	],
	[
		nr,
		1,
		"showAdvancedToggle"
	],
	[
		ir,
		1,
		"advancedSharingOpen"
	],
	[
		or,
		1,
		"roleCombobox"
	]
], ut, 0, void 0, se), le), ce = class extends ri {
	constructor() {
		super(ii), dr(this, "styles", E), lt();
	}
}, dr(ce, cr, void 0), ce)();
// src/components/access-control-modal/AccessControlSharedAccess.styles.css
var ai = n`:host{& h2{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-md,1rem);font-weight:600}& .access-grants-header,& .access-grants-list{align-self:stretch;padding:0 10px}& .access-grants-header{justify-content:space-between;align-items:center;gap:15px;display:flex;& .access-grants-search-input{width:var(--access-role-select-width,129px);min-width:var(--access-role-select-width,129px);--solid-ui-input-border-color:transparent;color:var(--solid-ui-color-zinc-500,#71717b);font-size:var(--solid-ui-font-size-sm,.875rem);flex:none;font-weight:500}}& .access-grants-list{align-items:flex-start;gap:20px;display:flex;& ul{box-sizing:border-box;border:1px solid var(--solid-ui-color-gray-200,#e5e7eb);border-radius:10px;flex-direction:column;flex:1 0 0;align-items:flex-start;gap:15px;height:195px;min-height:0;padding:15px;display:flex;overflow:hidden auto}& li{flex:none;align-items:center;gap:10px;width:100%;display:flex;& .access-grants-image{aspect-ratio:1;width:30px;height:30px;color:var(--solid-ui-color-white,#fff);text-align:center;font-size:var(--solid-ui-font-size-xs,.75rem);border-radius:999px;flex:0 0 30px;justify-content:center;align-items:center;font-weight:500;display:flex;overflow:hidden;& img{object-fit:cover;border-radius:999px;width:100%;height:100%;display:flex}& span{justify-content:center;align-items:center;width:100%;height:100%;line-height:1;display:flex}}& .access-grants-image--agentGroup{background:var(--solid-ui-color-blue-900,#083575)}& .access-grants-image--agent,& .access-grants-image--agentClass{background:var(--solid-ui-color-lavender-300,#e6dcff)}& .access-grants-image--origin{background:var(--solid-ui-color-green-700,#15803d)}& .access-grants-image--unknown{background:var(--solid-ui-color-gray-300,#d1d5db)}& h3{min-width:0;color:var(--solid-ui-color-gray-800,#1e2939);font-size:var(--solid-ui-font-size-xs,.75rem);flex:auto;font-weight:600}& span{text-align:right;flex:none;margin-left:auto}& .access-grants-role{font-size:var(--solid-ui-font-size-xs,.75rem);flex:none;margin-left:auto}& .access-grants-role--owner{font-size:var(--solid-ui-font-size-xs,.75rem)}& .access-grants-role--editable{max-width:100%}& .access-scope-select--compact{--solid-ui-input-border-color:transparent;width:170px;min-width:170px;max-width:100%;font-size:var(--solid-ui-font-size-xs,.75rem);flex:0 0 170px}}}& .access-role-select--compact{--solid-ui-input-border-color:transparent;flex:0 0 110px;width:110px;min-width:110px;max-width:100%;margin-top:0}& .access-grants-list li .access-role-select--compact{flex:0 0 110px;width:110px;min-width:110px}& .access-scope-select--compact{margin-top:0}& .access-scope-control{display:contents}@media (width<=768px){& .access-grants-header,& .access-grants-list{padding:0 6px}& .access-grants-list{& ul{gap:12px;height:195px;padding:12px 10px}& li{grid-template-columns:34px minmax(0,1fr);grid-template-areas:\"image name\"\"image role\"\"image scope\";align-items:center;gap:2px 8px;display:grid;& .access-grants-image{flex-basis:34px;grid-area:image;align-self:start;width:34px;height:34px}& h3{grid-area:name;align-self:end}& .access-scope-control{grid-area:scope/2;align-items:center;min-width:0;display:flex}& .access-scope-select--compact{flex:0 auto;width:100%;min-width:0}& .access-grants-role{flex:auto;grid-area:role;justify-self:start;width:100%;min-width:0;margin-left:0}}}}}:host([layout=mobile]){& .access-grants-header,& .access-grants-list{padding:0 6px}& .access-grants-list{& ul{gap:12px;height:195px;padding:12px 10px}& li{grid-template-columns:34px minmax(0,1fr);grid-template-areas:\"image name\"\"image role\"\"image scope\";align-items:center;gap:2px 8px;display:grid;& .access-grants-image{flex-basis:34px;grid-area:image;align-self:start;width:34px;height:34px}& h3{grid-area:name;align-self:end}& .access-scope-control{grid-area:scope/2;align-items:center;min-width:0;display:flex}& .access-scope-select--compact{flex:0 auto;width:100%;min-width:0}& .access-grants-role{flex:auto;grid-area:role;justify-self:start;width:100%;min-width:0;margin-left:0}}}}`;
// src/components/access-control-modal/accessGrantDrafts.ts
function oi(e) {
	return {
		...e,
		agentClass: e.agentClass.filter((e) => e !== p.iri && e !== f.iri)
	};
}
function si(e) {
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
function ci(e) {
	return e.id ? e.id : si(e).map((e) => `${e.type}:${e.iri}`).sort().join("|");
}
function li(e) {
	let t = [
		...e.agent,
		...e.agentGroup,
		...e.agentClass,
		...e.origin
	];
	return t.length ? t.map((e) => l(_(e))).join(", ") : "Unknown access holder";
}
function F(e) {
	return g.acl.roleFromModes(e.mode);
}
function I(e = []) {
	return e.some((e) => e.condition?.length) ? "This access has conditional permissions. Please update it in the app that created them." : "This access has different permission rules that cannot be changed here.";
}
function L(e, t) {
	let n = e ?? "folder+contents", r = t ?? "folder+contents";
	return n === "folder+contents" || r === "folder+contents" || n === r;
}
function ui(e, t) {
	return {
		...e,
		agent: t.filter((e) => e.type === "agent").map((e) => e.iri),
		agentClass: t.filter((e) => e.type === "agentClass").map((e) => e.iri),
		agentGroup: t.filter((e) => e.type === "agentGroup").map((e) => e.iri),
		origin: t.filter((e) => e.type === "origin").map((e) => e.iri)
	};
}
function di(e, t, n = !1) {
	return d(e, {
		...t,
		id: t.id ?? ci(t),
		blankNode: !1,
		mode: [...t.mode],
		accessTo: t.accessTo ?? [],
		default: t.default ?? [],
		condition: t.condition ?? []
	}, n) ?? "folder+contents";
}
function ea(e, t, n, r = !1) {
	if (!n) return "folder+contents";
	let i = e.filter((e) => e.agentClass.includes(t)).map((e) => di(n, e, r));
	return i.includes("folder+contents") || i.includes("folder") && i.includes("contents") ? "folder+contents" : i[0] ?? "folder+contents";
}
function ta(e, t, n, r = !1) {
	let i = e.filter((e) => e.agentClass.includes(t)), a = (e, n) => {
		let r = new Set(n.map(F));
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
		let t = di(n, e, r);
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
function na(e, t = {}) {
	let n = function(e) {
		let t = /* @__PURE__ */ new Map();
		return e.map((e) => {
			let n = ci(oi(e)), r = t.get(n) ?? 0;
			return t.set(n, r + 1), r === 0 ? n : `${n}#${r}`;
		});
	}(e), r = t.resource?.endsWith("/") ? t.resource : void 0, i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		let o = r ? di(r, {
			...e,
			id: n[a]
		}, t.inherited) : void 0;
		for (let t of si(oi(e))) {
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
		let a = e[r[0]], o = ui(a, t), s = (e) => [...new Set(e.mode)].sort().join("|"), c = r.every((t) => s(e[t]) === s(a)) ? F(a) : "Mixed permissions", l = c === "No Access" && a.mode.length ? "Mixed permissions" : c;
		return {
			id: `${r.map((e) => n[e]).join("|")}${i ? `:${i}` : ""}`,
			authorization: o,
			authorizations: r.map((t) => oi(e[t])),
			subjects: t,
			role: l,
			initialRole: l,
			scope: i,
			initialScope: i,
			subjectLabel: li(o)
		};
	});
}
function ra(e) {
	return [...e].sort((t, n) => {
		let r = t.role === "Owner", i = n.role === "Owner";
		return r && !i ? -1 : !r && i ? 1 : e.indexOf(t) - e.indexOf(n);
	});
}
function ia(e) {
	return ra(e).filter(({ role: e, initialRole: t, scope: n, initialScope: r, subjects: i }) => (e !== "No Access" || t !== "No Access") && (e !== t || n !== r) && i.length > 0).map(({ authorization: e, authorizations: t, subjects: n, role: r, scope: i, initialScope: a, initialRole: o }) => ({
		authorization: e,
		...t ? { authorizations: t } : {},
		subjects: n,
		role: r,
		scope: i,
		initialScope: a,
		...o === "No Access" ? { initialRole: o } : {}
	}));
}
function aa(e) {
	return e.iri === p.iri ? "Authenticated users" : e.iri === f.iri ? "Public" : l(_(e.iri)).trim() || e.iri;
}
// src/components/access-control-modal/AccessControlSharedAccess.ts
var oa, sa, ca, la, R, ua, da, eo, to, no, ro, io, ao, oo, so, co, lo, uo, es, ts, ns, rs, is, as, os, ss;
function z(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function B(e, t, n) {
	return e.set(cs(e, t), n), n;
}
function V(e, t) {
	return e.get(cs(e, t));
}
function cs(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function ls(e, t, n) {
	return (t = us(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function us(e) {
	var t = ds(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ds(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ds.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ec(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function tc(e) {
	return e;
}
io = [e("solid-ui-access-control-shared-access")];
var nc;
new (os = (la = /*#__PURE__*/ new WeakMap(), R = /*#__PURE__*/ new WeakMap(), ua = /*#__PURE__*/ new WeakMap(), da = /*#__PURE__*/ new WeakMap(), eo = /*#__PURE__*/ new WeakMap(), to = /*#__PURE__*/ new WeakMap(), ss = (ao = t({ reflect: !0 }), so = t({ attribute: !1 }), lo = t({ type: Boolean }), es = t({ type: Boolean }), ns = t({ type: Boolean }), is = r(), "layout"), ca = class extends (oa = i) {
	constructor(...e) {
		super(...e), z(this, la, (no(this), oo(this, "desktop"))), z(this, R, co(this, [])), z(this, ua, uo(this, !1)), z(this, da, ts(this, !1)), z(this, eo, rs(this, !1)), z(this, to, as(this, ""));
	}
	get [ss]() {
		return V(la, this);
	}
	set layout(e) {
		B(la, this, e);
	}
	get accessGrantViewModels() {
		return V(R, this);
	}
	set accessGrantViewModels(e) {
		B(R, this, e);
	}
	get disabled() {
		return V(ua, this);
	}
	set disabled(e) {
		B(ua, this, e);
	}
	get showContainerScope() {
		return V(da, this);
	}
	set showContainerScope(e) {
		B(da, this, e);
	}
	get advancedSharingOpen() {
		return V(eo, this);
	}
	set advancedSharingOpen(e) {
		B(eo, this, e);
	}
	get searchValue() {
		return V(to, this);
	}
	set searchValue(e) {
		B(to, this, e);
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
		let n = t.detail.option.value, r = typeof n == "string" ? h.find((e) => e === n) : void 0;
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
          ` : a}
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
			let e = b(_(n));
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
			let e = b(_(r));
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
			let t = I(e.authorizations);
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
		return h.map((e) => s`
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
}, {e: [oo, co, uo, ts, rs, as, no], c: [nc, ro]} = function(e, t, n, r, i, a) {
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
				get: ec(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ec(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : us(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(ca, [
	[
		ao,
		1,
		"layout"
	],
	[
		so,
		1,
		"accessGrantViewModels"
	],
	[
		lo,
		1,
		"disabled"
	],
	[
		es,
		1,
		"showContainerScope"
	],
	[
		ns,
		1,
		"advancedSharingOpen"
	],
	[
		is,
		1,
		"searchValue"
	]
], io, 0, void 0, oa), ca), sa = class extends tc {
	constructor() {
		super(nc), ls(this, "styles", ai), ro();
	}
}, ls(sa, os, void 0), sa)();
// ~icons/lucide/link
var rc = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/></g></svg>";
	}
};
customElements.get("icon-lucide-link") || customElements.define("icon-lucide-link", rc);
// ~icons/lucide/globe-lock
var ic = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20a10 10 0 1 0 9.542 13M2 12h8.5M20 6V4a2 2 0 1 0-4 0v2\"/><rect width=\"8\" height=\"5\" x=\"14\" y=\"6\" rx=\"1\"/></g></svg>";
	}
};
customElements.get("icon-lucide-globe-lock") || customElements.define("icon-lucide-globe-lock", ic);
// ~icons/lucide/info
var ac = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m0-4h.01\"/></g></svg>";
	}
};
customElements.get("icon-lucide-info") || customElements.define("icon-lucide-info", ac);
// src/components/access-control-modal/AccessControlGeneralAccess.styles.css
var oc = n`:host{& h2{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-md,1rem);font-weight:600}& .access-grants-general{flex-direction:column;align-self:stretch;align-items:flex-start;gap:10px;padding:0 10px;display:flex;& solid-ui-combobox{--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0)}& .access-grants-general-header{flex-direction:row;justify-content:space-between;align-self:stretch;align-items:center;gap:15px;display:flex;& .access-grants-copy-link-button-label{font-size:var(--solid-ui-font-size-xs,.75rem);font-weight:500}& .access-grants-copy-link-button icon-lucide-link{aspect-ratio:1;width:12px;height:12px}}& .access-grants-general-share{grid-template-columns:minmax(0,1fr) 150px 120px;align-self:stretch;align-items:start;gap:10px;display:grid;& .access-grants-general-share-content{flex-direction:row;grid-area:1/1;align-items:flex-start;gap:10px;display:flex;& .access-grants-general-share-icon{aspect-ratio:1;background:var(--solid-ui-color-violet-50,#f5f3ff);border-radius:50px;justify-content:center;align-items:center;width:30px;height:30px;padding:5px;display:flex}& .access-grants-general-share-icon-inner{aspect-ratio:1;flex-shrink:0;justify-content:center;align-items:center;width:20px;height:20px;padding:1.25px;display:flex;& .access-grants-general-share-icon-image{aspect-ratio:1;flex-shrink:0;width:17.5px;height:17.5px}}& .access-grants-general-share-text{flex:auto;min-width:0;& .access-grants-general-share-text-title{color:var(--solid-ui-color-gray-900,#101828);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;gap:4px;font-weight:600;display:flex;& .access-grants-general-info-button{width:42px;height:42px;color:var(--solid-ui-color-gray-600,#4a5565);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:0 0 42px;justify-content:center;align-items:center;padding:13px;display:inline-flex;&:hover,&:focus-visible{color:var(--solid-ui-color-gray-900,#101828);background:var(--solid-ui-color-slate-100,#f1f5f9)}& icon-lucide-info{width:16px;height:16px}}}}}& .access-grants-general-share-entries{flex-direction:column;grid-area:1/2/auto/4;gap:4px;display:flex}& .access-grants-general-share-entry{justify-content:flex-end;align-items:center;gap:10px;display:flex}& .access-scope-select{width:150px;min-width:150px;font-size:var(--solid-ui-font-size-xs,.75rem);font-weight:500}}}& .access-role-select--general{width:120px;min-width:120px;font-size:var(--solid-ui-font-size-xs,.75rem);flex:0 0 120px;font-weight:500}& .access-role-readonly{box-sizing:border-box;width:120px;min-width:120px;min-height:36px;color:var(--solid-ui-color-gray-600,#4a5565);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;font-weight:500;display:inline-flex}& .access-role-select--compact{--solid-ui-input-border-color:transparent;max-width:100%;margin-top:0;display:block}& .access-grants-general-info-dialog{box-sizing:border-box;border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);width:min(320px,100vw - 32px);max-width:min(320px,100vw - 32px);max-height:calc(100vh - 24px);color:var(--solid-ui-color-gray-700,#364153);font-size:var(--solid-ui-font-size-xs,.75rem);border-radius:6px;align-items:flex-start;gap:8px;margin:0;padding:16px;position:fixed;top:0;left:0;overflow:auto;&[open]{display:flex}& p{flex:1;margin:0}& .access-grants-general-info-dialog-close{width:42px;height:42px;color:var(--solid-ui-color-gray-900,#101828);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:0 0 42px;justify-content:center;align-items:center;margin:-8px -8px 0 0;padding:13px;display:inline-flex;&:hover,&:focus-visible{background:var(--solid-ui-color-slate-100,#f1f5f9)}& icon-lucide-x{width:16px;height:16px}}}@media (width<=768px){& .access-grants-general{padding:0;& .access-grants-general-share{flex-direction:column;gap:8px;display:flex;& .access-grants-general-share-content{flex:none;width:100%}& .access-grants-general-share-entries{width:100%}& .access-grants-general-share-entry{flex-wrap:wrap;justify-content:flex-start}& .access-scope-select,& .access-role-select--general{flex:140px;width:auto;min-width:0}}}}}:host([layout=mobile]){& .access-grants-general{padding:0;& .access-grants-general-share{flex-direction:column;gap:8px;display:flex;& .access-grants-general-share-content{flex:none;width:100%}& .access-grants-general-share-entries{width:100%}& .access-grants-general-share-entry{flex-wrap:wrap;justify-content:flex-start}& .access-scope-select,& .access-role-select--general{flex:140px;width:auto;min-width:0}}}}`, 
// src/components/access-control-modal/AccessControlGeneralAccess.ts
sc, cc, lc, uc, dc, el, tl, nl, rl, il, al, ol, sl, cl, ll, ul, dl, eu, tu, nu, ru, iu, au, ou, su, cu, lu, uu, du, ed, td, nd, rd, id, ad, od, sd, cd, ld, ud, dd, ef, tf, nf, rf, af, of, sf, cf, lf;
function H(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function U(e, t, n) {
	return e.set(uf(e, t), n), n;
}
function W(e, t) {
	return e.get(uf(e, t));
}
function uf(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function df(e, t, n) {
	return (t = ep(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ep(e) {
	var t = tp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function tp(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = tp.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function np(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function rp(e) {
	return e;
}
function ip(e) {
	return e === "folder" ? "Folder Only" : e === "contents" ? "Contents Only" : "Folder and Contents";
}
nu = [e("solid-ui-access-control-general-access")];
var ap;
new (cf = (uc = /*#__PURE__*/ new WeakMap(), dc = /*#__PURE__*/ new WeakMap(), el = /*#__PURE__*/ new WeakMap(), tl = /*#__PURE__*/ new WeakMap(), nl = /*#__PURE__*/ new WeakMap(), rl = /*#__PURE__*/ new WeakMap(), il = /*#__PURE__*/ new WeakMap(), al = /*#__PURE__*/ new WeakMap(), ol = /*#__PURE__*/ new WeakMap(), sl = /*#__PURE__*/ new WeakMap(), cl = /*#__PURE__*/ new WeakMap(), ll = /*#__PURE__*/ new WeakMap(), ul = /*#__PURE__*/ new WeakMap(), dl = /*#__PURE__*/ new WeakMap(), lf = (ru = t({ attribute: !1 }), au = t({ attribute: !1 }), su = t({ attribute: !1 }), lu = t({ type: Boolean }), du = t({ type: Boolean }), td = t({ type: Boolean }), rd = t({ reflect: !0 }), ad = t({ attribute: !1 }), sd = t({ attribute: !1 }), ld = t({ attribute: !1 }), dd = t({ attribute: !1 }), tf = r(), rf = r(), of = v(".access-grants-general-info-dialog"), "subjectUri"), lc = class extends (sc = i) {
	constructor(...e) {
		super(...e), H(this, uc, (eu(this), iu(this, void 0))), H(this, dc, ou(this, "No Access")), H(this, el, cu(this, "No Access")), H(this, tl, uu(this, !1)), H(this, nl, ed(this, !1)), H(this, rl, nd(this, !1)), H(this, il, id(this, "desktop")), H(this, al, od(this, "folder+contents")), H(this, ol, cd(this, "folder+contents")), H(this, sl, ud(this, [])), H(this, cl, ef(this, [])), H(this, ll, nf(this, "")), H(this, ul, af(this, "general-access-info-authenticated")), df(this, "informationAnchor", void 0), H(this, dl, sf(this, null));
	}
	get [lf]() {
		return W(uc, this);
	}
	set subjectUri(e) {
		U(uc, this, e);
	}
	get authenticatedAccessRoleValue() {
		return W(dc, this);
	}
	set authenticatedAccessRoleValue(e) {
		U(dc, this, e);
	}
	get publicAccessRoleValue() {
		return W(el, this);
	}
	set publicAccessRoleValue(e) {
		U(el, this, e);
	}
	get disabled() {
		return W(tl, this);
	}
	set disabled(e) {
		U(tl, this, e);
	}
	get showContainerScope() {
		return W(nl, this);
	}
	set showContainerScope(e) {
		U(nl, this, e);
	}
	get advancedSharingOpen() {
		return W(rl, this);
	}
	set advancedSharingOpen(e) {
		U(rl, this, e);
	}
	get layout() {
		return W(il, this);
	}
	set layout(e) {
		U(il, this, e);
	}
	get authenticatedAccessScope() {
		return W(al, this);
	}
	set authenticatedAccessScope(e) {
		U(al, this, e);
	}
	get publicAccessScope() {
		return W(ol, this);
	}
	set publicAccessScope(e) {
		U(ol, this, e);
	}
	get authenticatedAccessEntries() {
		return W(sl, this);
	}
	set authenticatedAccessEntries(e) {
		U(sl, this, e);
	}
	get publicAccessEntries() {
		return W(cl, this);
	}
	set publicAccessEntries(e) {
		U(cl, this, e);
	}
	get informationMessage() {
		return W(ll, this);
	}
	set informationMessage(e) {
		U(ll, this, e);
	}
	get informationTriggerId() {
		return W(ul, this);
	}
	set informationTriggerId(e) {
		U(ul, this, e);
	}
	get informationDialog() {
		return W(dl, this);
	}
	set informationDialog(e) {
		U(dl, this, e);
	}
	onAuthenticatedRoleChange(e, t) {
		this.dispatchGeneralRoleChange("authenticated-role-changed", "authenticated", e, t, h);
	}
	onPublicRoleChange(e, t) {
		this.dispatchGeneralRoleChange("public-role-changed", "public", e, t, m);
	}
	dispatchGeneralRoleChange(e, t, n, r, i) {
		let a = r.detail.option.value, o = t === "authenticated" && this.authenticatedAccessEntries[n]?.authorizations?.some((e) => F(e) === a);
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
		let t = new Set(e.map((e) => F(e)).filter((e) => e === "Owner" || e === "Admin"));
		return h.filter((e) => e !== "Owner" && e !== "Admin" || t.has(e)).map((e) => s`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderPublicRoleOptions() {
		return m.map((e) => s`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderAuthenticatedModeSelector(e, t, n, r = []) {
		if (t === "Mixed permissions") {
			let e = I(r);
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
        label=${`Access role for logged-in users (${ip(n)})`}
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
			let e = I(r);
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
        label=${`Access role for anyone with the link (${ip(n)})`}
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
	renderScopeSelector(e, t, n) {
		return this.showContainerScope ? s`
        <solid-ui-combobox
          class="access-scope-select access-scope-select--compact"
          label=${`Access scope for ${e === "authenticated" ? "logged-in users" : "anyone with the link"} (${ip(n)})`}
          .srOnlyLabel=${!0}
          .disabled=${this.disabled || (e === "authenticated" ? this.authenticatedAccessEntries : this.publicAccessEntries).some((e) => e.role === "Mixed permissions")}
          .value=${n}
          @change=${(n) => this.onScopeChange(e, t, n)}
        >
          <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
          <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
          <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
        </solid-ui-combobox>
      ` : a;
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
}, {e: [iu, ou, cu, uu, ed, nd, id, od, cd, ud, ef, nf, af, sf, eu], c: [ap, tu]} = function(e, t, n, r, i, a) {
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
				get: np(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || np(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ep(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(lc, [
	[
		ru,
		1,
		"subjectUri"
	],
	[
		au,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		su,
		1,
		"publicAccessRoleValue"
	],
	[
		lu,
		1,
		"disabled"
	],
	[
		du,
		1,
		"showContainerScope"
	],
	[
		td,
		1,
		"advancedSharingOpen"
	],
	[
		rd,
		1,
		"layout"
	],
	[
		ad,
		1,
		"authenticatedAccessScope"
	],
	[
		sd,
		1,
		"publicAccessScope"
	],
	[
		ld,
		1,
		"authenticatedAccessEntries"
	],
	[
		dd,
		1,
		"publicAccessEntries"
	],
	[
		tf,
		1,
		"informationMessage"
	],
	[
		rf,
		1,
		"informationTriggerId"
	],
	[
		of,
		1,
		"informationDialog"
	]
], nu, 0, void 0, sc), lc), cc = class extends rp {
	constructor() {
		super(ap), df(this, "styles", oc), tu();
	}
}, df(cc, cf, void 0), cc)();
// src/components/access-control-modal/AccessControlErrors.styles.css
var op = n`:host{contain:inline-size;width:100%;display:block;& solid-ui-error-state{contain:inline-size;width:100%;max-width:100%}& .access-control-save-errors{box-sizing:border-box;gap:8px;width:100%;margin:0;padding-left:0;list-style:none;display:grid;& li{min-width:0;color:var(--solid-ui-color-red-600,#be2e48);font-size:var(--solid-ui-font-size-sm,.875rem);gap:4px;line-height:1.4;display:grid}& .access-control-save-error-detail{overflow-wrap:anywhere;min-width:0;font-weight:500}& .access-control-save-error-message{overflow-wrap:anywhere;min-width:0}}@media (width<=768px){& .access-control-save-errors{gap:10px;& li{font-size:var(--solid-ui-font-size-xs,.75rem);gap:6px}}}}:host([layout=mobile]){& .access-control-save-errors{gap:10px;& li{font-size:var(--solid-ui-font-size-xs,.75rem);gap:6px}}}`, 
// src/components/access-control-modal/AccessControlErrors.ts
sp, cp, lp, up, dp, em, tm, nm, rm, im, am, om, sm, cm, lm, um, dm;
function eh(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function th(e, t, n) {
	return e.set(rh(e, t), n), n;
}
function nh(e, t) {
	return e.get(rh(e, t));
}
function rh(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function ih(e, t, n) {
	return (t = ah(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ah(e) {
	var t = oh(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function oh(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = oh.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function sh(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ch(e) {
	return e;
}
rm = [e("solid-ui-access-control-errors")];
var lh;
new (um = (up = /*#__PURE__*/ new WeakMap(), dp = /*#__PURE__*/ new WeakMap(), em = /*#__PURE__*/ new WeakMap(), dm = (im = t({ reflect: !0 }), om = t({ attribute: !1 }), cm = t({ attribute: !1 }), "layout"), lp = class extends (sp = i) {
	constructor(...e) {
		super(...e), eh(this, up, (tm(this), am(this, "desktop"))), eh(this, dp, sm(this, [])), eh(this, em, lm(this, !0));
	}
	get [dm]() {
		return nh(up, this);
	}
	set layout(e) {
		th(up, this, e);
	}
	get errors() {
		return nh(dp, this);
	}
	set errors(e) {
		th(dp, this, e);
	}
	get successfulChangesRefreshed() {
		return nh(em, this);
	}
	set successfulChangesRefreshed(e) {
		th(em, this, e);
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
}, {e: [am, sm, lm, tm], c: [lh, nm]} = function(e, t, n, r, i, a) {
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
				get: sh(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || sh(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ah(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(lp, [
	[
		im,
		1,
		"layout"
	],
	[
		om,
		1,
		"errors"
	],
	[
		cm,
		1,
		"successfulChangesRefreshed"
	]
], rm, 0, void 0, sp), lp), cp = class extends ch {
	constructor() {
		super(lh), ih(this, "styles", op), nm();
	}
}, ih(cp, um, void 0), cp)();
// src/components/access-control-modal/AdvancedSharingExitConfirmation.styles.css
var uh = n`:host{& .access-control-mode-confirmation-content{box-sizing:border-box;border-radius:5px;width:100%;max-width:540px;padding:15px;& p{margin:0;line-height:1.5}}& .access-control-mode-actions{justify-content:flex-end;gap:15px;width:100%;display:flex}}`, 
// src/components/access-control-modal/AdvancedSharingExitConfirmation.ts
dh, eg, tg, ng, rg, ig;
function ag(e, t, n) {
	return (t = og(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function og(e) {
	var t = sg(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function sg(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = sg.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function cg(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function lg(e) {
	return e;
}
rg = [e("solid-ui-advanced-sharing-exit-confirmation")];
var ug;
new (ig = (tg = class extends (dh = o) {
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
}, [ug, ng] = function(e, t, n, r, i, a) {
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
				get: cg(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || cg(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : og(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(tg, [], rg, 0, void 0, dh).c, tg), eg = class extends lg {
	constructor() {
		super(ug), ag(this, "styles", uh), ng();
	}
}, ag(eg, ig, void 0), eg)();
// src/components/access-control-modal/AccessControlModal.styles.css
var dg = n`:host{& .access-control-sharing-state,& .access-control-contents-prompt{box-sizing:border-box;min-width:0;max-width:100%;font-size:var(--solid-ui-font-size-sm,.875rem);margin-bottom:16px;padding:10px;& p{overflow-wrap:anywhere;min-width:0;max-width:100%;color:var(--solid-ui-color-gray-600,#4a5565);margin:0;line-height:1.5}}& .access-control-sharing-state-panel,& .access-control-contents-prompt{box-sizing:border-box;min-width:0;max-width:100%;font-size:var(--solid-ui-font-size-sm,.875rem);border:1px solid var(--solid-ui-color-slate-200,#e2e8f0);background:var(--solid-ui-color-white,#fff);border-radius:5px;padding:10px 15px}& .access-control-sharing-state-panel{grid-template-columns:auto minmax(0,1fr);gap:10px;display:grid;& .access-control-sharing-state-icon{width:16px;height:16px;color:var(--solid-ui-color-gray-600,#4a5565);margin-top:2px}& .access-control-sharing-state-message{gap:10px;min-width:0;display:grid}& p{overflow-wrap:anywhere;min-width:0;max-width:100%}& .access-control-sharing-state-emphasis{font-weight:600}& .access-control-sharing-state-custom-row{flex-wrap:wrap;align-items:center;gap:8px;display:flex;& p{flex:auto}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:none}}}& .access-control-sharing-guidance{justify-content:space-between;align-items:center;gap:12px;min-width:0;display:flex;& p{overflow-wrap:anywhere;min-width:0;max-width:100%}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:none}}& .access-control-sharing-state-actions{flex-direction:column;justify-content:flex-end;align-items:flex-end;gap:8px;min-width:0;margin-top:10px;display:flex;& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);max-width:100%}}@media (width<=420px){& .access-control-sharing-guidance{flex-direction:column;align-items:flex-start;gap:8px;& solid-ui-button{align-self:flex-end}}}& .access-control-contents-prompt{& .access-control-contents-prompt-actions{flex-wrap:wrap;gap:8px;min-width:0;margin-top:10px;display:flex}& solid-ui-button{--solid-ui-font-size-md:var(--solid-ui-font-size-sm,.875rem);flex:0 auto;max-width:100%}}& .access-control-contents-prompt h2{margin-bottom:4px}& .access-control-footer-actions{justify-content:flex-end;align-items:center;gap:15px;width:100%;display:flex;&>solid-ui-button{min-width:132px}}@media (width<=380px){& .access-control-footer-actions{gap:8px;&>solid-ui-button{flex:1 1 0;min-width:0}}}}:host([layout=mobile]){& .access-control-sharing-guidance{flex-direction:column;align-items:flex-start;gap:8px;& solid-ui-button{align-self:flex-end}}& .access-control-footer-actions{gap:8px;&>solid-ui-button{flex:1 1 0;min-width:0}}}`;
// src/components/access-control-modal/applyAccessChanges.ts
async function e_(e, t, n = {}) {
	let r = [], i = new URL(e).pathname.endsWith("/"), a = n.containerScope ?? (i ? "folder+contents" : "file"), o = g.acl, s = {
		file: o.planGrant,
		container: o.planGrantContainer,
		contents: o.planGrantContainerContents,
		"folder+contents": o.planGrantContainerAndContents
	}, c = {
		file: o.planRevoke,
		container: o.planRevokeContainer,
		contents: o.planRevokeContainerContents,
		"folder+contents": o.planRevoke
	}, l = [...t].sort((e, t) => Number(G(t.role)) - Number(G(e.role)) || Number(K(e)) - Number(K(t))), u = /* @__PURE__ */ new Map();
	for (let t of l) if (i && K(t) && t_(t, l)) try {
		let n = n_(t.scope ?? a);
		u.set(t, { plan: await o.planChangeContainerAccess(e, t.subject, {
			previousScope: t.previousScope,
			scope: n === "container" ? "folder" : n === "file" ? t.previousScope : n,
			modes: i_(r_(t.subject, t.role)),
			authorizationIds: t.authorizationIds
		}) });
	} catch (e) {
		u.set(t, { error: e });
	}
	let d = [...u.values()].some((e) => e.error !== void 0), f = /* @__PURE__ */ new Set();
	for (let t of l) {
		if (f.has(t)) continue;
		let { subject: n, role: m, scope: h, previousScope: g } = t, _ = n_(i ? h ?? a : "file"), v = i ? p(t, l, f) : void 0;
		v && f.add(v);
		try {
			let r = u.get(t);
			if (r?.error) throw r.error;
			if (d && (!G(m) || K(t))) throw Error("Access change was not applied because a replacement Control grant failed.");
			let a = m === "No Access" || m === "Mixed permissions" ? void 0 : r_(n, m), l = r?.plan ?? (v && g && h && v.previousScope && v.scope ? await o.planSwapContainerAccess(e, n, [{
				previousScope: g,
				scope: h,
				modes: i_(a),
				authorizationIds: t.authorizationIds
			}, {
				previousScope: v.previousScope,
				scope: v.scope,
				modes: i_(r_(n, v.role)),
				authorizationIds: v.authorizationIds
			}]) : i && g ? await o.planChangeContainerAccess(e, n, {
				previousScope: g,
				scope: _ === "container" ? "folder" : _ === "file" ? g : _,
				modes: a,
				revoke: m === "No Access",
				authorizationIds: t.authorizationIds
			}) : m === "No Access" ? await c[_](e, n) : await s[_](e, n, i_(a)));
			await o.applyPlan(l);
		} catch (e) {
			(G(m) || v && G(v.role)) && (d = !0);
			for (let n of v ? [t, v] : [t]) r.push({
				action: n.role === "No Access" ? "revoke" : "grant",
				targetUri: n.subject.iri,
				label: n.label,
				role: n.role,
				scope: n_(i ? n.scope ?? a : "file"),
				message: e instanceof Error ? e.message : "Unable to apply access change."
			});
		}
	}
	function p(e, t, n) {
		if (e.role !== "No Access" && e.role !== "Mixed permissions" && (e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder")) return t.find((t) => t !== e && !n.has(t) && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && t.role !== "No Access" && t.role !== "Mixed permissions" && t.previousScope === e.scope && t.scope === e.previousScope);
	}
	return r;
}
function G(e) {
	return e === "Owner" || e === "Admin";
}
function K(e) {
	return !G(e.role) || !e.previousScope || !e.scope ? !1 : e.previousScope === "folder+contents" ? e.scope === "folder" || e.scope === "contents" : e.previousScope === "folder" && e.scope === "contents" || e.previousScope === "contents" && e.scope === "folder";
}
function t_(e, t) {
	return t.some((t) => t !== e && K(t) && t.subject.type === e.subject.type && t.subject.iri !== e.subject.iri && t.previousScope === e.scope && t.scope === e.previousScope);
}
function n_(e) {
	return e === "folder" ? "container" : e;
}
function r_(e, t) {
	if (t === "Mixed permissions") throw Error("Choose an access role before adding access.");
	if (e.type === "agentClass" && e.iri === f.iri) {
		let e = m.find((e) => e === t);
		if (!e) throw Error(`Public access does not support the ${t} role.`);
		return g.acl.modesFromPublicRole(e);
	}
	return g.acl.modesFromRole(t);
}
function i_(e) {
	if (!e) throw Error("Choose an access role before adding access.");
	return e;
}
// src/components/access-control-modal/buildAccessChanges.ts
function a_({ pendingAccessGrants: e, generalAccessChanges: t, changedAccessGrants: n }) {
	let r = n.flatMap(({ authorizations: e, subjects: t, role: n, scope: r, initialScope: i, initialRole: a }) => t.map((o) => ({
		subject: o,
		role: n,
		label: aa(o),
		scope: r,
		previousScope: i,
		...a ? { initialRole: a } : {},
		authorizationIds: t.length === 1 ? e?.map((e) => e.id).filter((e) => !!e) : void 0
	}))), i = r.filter((e) => e.initialRole === "No Access" && e.role !== "No Access");
	for (let e of i) {
		let t = r.filter((t) => t !== e && t.initialRole !== "No Access" && t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && L(t.scope, e.scope));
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
		let t = r.filter((t) => t.subject.type === e.subject.type && t.subject.iri === e.subject.iri && L(t.scope, e.scope));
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
var o_, s_, c_, l_, u_, d_, e1, t1, n1, r1, i1, a1, o1, s1, c1, l1, u1, d1, e0, q, t0, n0, r0, i0, a0, o0, s0, c0, l0, u0, d0, ev, tv, nv, rv, iv, av, ov, sv, cv, lv, uv, dv, ey, ty, ny, ry, iy, ay, oy, sy, cy, ly, uy, dy, e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, e4, t4, n4, r4, i4, a4, o4;
function J(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Y(e, t, n) {
	return e.set(s4(e, t), n), n;
}
function X(e, t) {
	return e.get(s4(e, t));
}
function s4(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Z(e, t, n) {
	return (t = c4(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function c4(e) {
	var t = l4(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function l4(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = l4.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function u4(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function d4(e) {
	return e;
}
function Q(e) {
	return e === "Owner" || e === "Admin";
}
function e3(e) {
	return !e.condition?.length && Q(F(e));
}
c0 = [e("solid-ui-access-control-modal")];
var $;
new (a4 = (l_ = /*#__PURE__*/ new WeakMap(), u_ = /*#__PURE__*/ new WeakMap(), d_ = /*#__PURE__*/ new WeakMap(), e1 = /*#__PURE__*/ new WeakMap(), t1 = /*#__PURE__*/ new WeakMap(), n1 = /*#__PURE__*/ new WeakMap(), r1 = /*#__PURE__*/ new WeakMap(), i1 = /*#__PURE__*/ new WeakMap(), a1 = /*#__PURE__*/ new WeakMap(), o1 = /*#__PURE__*/ new WeakMap(), s1 = /*#__PURE__*/ new WeakMap(), c1 = /*#__PURE__*/ new WeakMap(), l1 = /*#__PURE__*/ new WeakMap(), u1 = /*#__PURE__*/ new WeakMap(), d1 = /*#__PURE__*/ new WeakMap(), e0 = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), t0 = /*#__PURE__*/ new WeakMap(), n0 = /*#__PURE__*/ new WeakMap(), r0 = /*#__PURE__*/ new WeakMap(), i0 = /*#__PURE__*/ new WeakMap(), a0 = /*#__PURE__*/ new WeakMap(), o4 = (l0 = t({ attribute: !1 }), d0 = t({ attribute: !1 }), tv = t({ reflect: !0 }), rv = r(), av = r(), sv = r(), lv = r(), dv = r(), ty = r(), ry = r(), ay = r(), sy = r(), ly = r(), dy = r(), t2 = r(), r2 = r(), a2 = r(), s2 = r(), l2 = r(), d2 = r(), t4 = r(), r4 = r(), "subjectUri"), c_ = class extends (o_ = o) {
	constructor(...e) {
		super(...e), J(this, l_, (o0(this), u0(this, void 0))), J(this, u_, ev(this, void 0)), J(this, d_, nv(this, "desktop")), J(this, e1, iv(this, "")), J(this, t1, ov(this, "No Access")), J(this, n1, cv(this, "No Access")), J(this, r1, uv(this, "No Access")), J(this, i1, ey(this, !1)), J(this, a1, ny(this, [])), J(this, o1, iy(this, [])), J(this, s1, oy(this, [])), J(this, c1, cy(this, !0)), J(this, l1, uy(this)), J(this, u1, e2(this, !1)), J(this, d1, n2(this, "")), J(this, e0, i2(this, "folder+contents")), J(this, q, o2(this, !1)), J(this, t0, c2(this, "folder+contents")), J(this, n0, u2(this, "folder+contents")), J(this, r0, e4(this, [])), J(this, i0, n4(this, [])), Z(this, "authenticatedAccessEntriesInitial", []), Z(this, "publicAccessEntriesInitial", []), Z(this, "confirmingAdvancedExit", !1), Z(this, "advancedExitConfirmation", void 0), Z(this, "accessControlLifecycleVersion", 0), J(this, a0, i4(this, !1)), Z(this, "accessGrantLabelRequestVersion", 0), Z(this, "accessContextRequestVersion", 0), Z(this, "accessContextSubjectUri", void 0), Z(this, "stagedGrantSequence", 0), Z(this, "pendingPrincipalVersion", 0);
	}
	get [o4]() {
		return X(l_, this);
	}
	set subjectUri(e) {
		Y(l_, this, e);
	}
	get accessGrants() {
		return X(u_, this);
	}
	set accessGrants(e) {
		Y(u_, this, e);
	}
	get layout() {
		return X(d_, this);
	}
	set layout(e) {
		Y(d_, this, e);
	}
	get principalInputValue() {
		return X(e1, this);
	}
	set principalInputValue(e) {
		Y(e1, this, e);
	}
	get addAccessRoleValue() {
		return X(t1, this);
	}
	set addAccessRoleValue(e) {
		Y(t1, this, e);
	}
	get authenticatedAccessRoleValue() {
		return X(n1, this);
	}
	set authenticatedAccessRoleValue(e) {
		Y(n1, this, e);
	}
	get publicAccessRoleValue() {
		return X(r1, this);
	}
	set publicAccessRoleValue(e) {
		Y(r1, this, e);
	}
	get submitting() {
		return X(i1, this);
	}
	set submitting(e) {
		Y(i1, this, e);
	}
	get pendingAccessGrants() {
		return X(a1, this);
	}
	set pendingAccessGrants(e) {
		Y(a1, this, e);
	}
	get accessGrantDrafts() {
		return X(o1, this);
	}
	set accessGrantDrafts(e) {
		Y(o1, this, e);
	}
	get errors() {
		return X(s1, this);
	}
	set errors(e) {
		Y(s1, this, e);
	}
	get successfulChangesRefreshed() {
		return X(c1, this);
	}
	set successfulChangesRefreshed(e) {
		Y(c1, this, e);
	}
	get accessContext() {
		return X(l1, this);
	}
	set accessContext(e) {
		Y(l1, this, e);
	}
	get accessContextLoading() {
		return X(u1, this);
	}
	set accessContextLoading(e) {
		Y(u1, this, e);
	}
	get accessContextError() {
		return X(d1, this);
	}
	set accessContextError(e) {
		Y(d1, this, e);
	}
	get containerScope() {
		return X(e0, this);
	}
	set containerScope(e) {
		Y(e0, this, e);
	}
	get advancedSharingOpen() {
		return X(q, this);
	}
	set advancedSharingOpen(e) {
		Y(q, this, e);
	}
	get authenticatedAccessScope() {
		return X(t0, this);
	}
	set authenticatedAccessScope(e) {
		Y(t0, this, e);
	}
	get publicAccessScope() {
		return X(n0, this);
	}
	set publicAccessScope(e) {
		Y(n0, this, e);
	}
	get authenticatedAccessEntries() {
		return X(r0, this);
	}
	set authenticatedAccessEntries(e) {
		Y(r0, this, e);
	}
	get publicAccessEntries() {
		return X(i0, this);
	}
	set publicAccessEntries(e) {
		Y(i0, this, e);
	}
	get protectedTarget() {
		return X(a0, this);
	}
	set protectedTarget(e) {
		Y(a0, this, e);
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
		let e = (e) => e.initialRole !== "No Access" && e.subjects.every((t) => this.accessGrantDrafts.some((n) => n !== e && n.initialRole === "No Access" && n.role !== "No Access" && n.subjects.some((e) => e.type === t.type && e.iri === t.iri) && L(n.scope, e.scope)) || this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && L(e.scope, n.scope))), t = (e) => e.subjects.every((t) => this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && L(e.scope, n.scope))), n = (e) => {
			let t = this.authenticatedAccessEntriesInitial.find((t) => t.id === e.id);
			return t?.scope === e.scope && t.role === e.role && e.authorizations?.some(e3) === !0;
		}, r = (n) => n.subjects.length > 0 && !t(n) && !e(n) && (n.role === n.initialRole && n.authorizations?.length ? n.authorizations.some(e3) : Q(n.role));
		if (!this.isContainer()) return this.accessGrantDrafts.some(r) || this.pendingAccessGrants.some(({ role: e }) => Q(e)) || (this.authenticatedAccessEntries.length ? this.authenticatedAccessEntries.some((e) => n(e) || Q(e.role)) : Q(this.authenticatedAccessRoleValue));
		let i = {
			folder: !1,
			contents: !1
		}, a = (e, t = "folder+contents", n = !0) => {
			n && Q(e) && ((t === "folder" || t === "folder+contents") && (i.folder = !0), t === "contents" || t === "folder+contents") && (i.contents = !0);
		};
		for (let n of this.accessGrantDrafts) {
			if (t(n) || e(n)) continue;
			let r = n.authorizations ?? [];
			if (r.length && n.role === n.initialRole) for (let e of r) e3(e) && a(F(e), n.scope, n.subjects.length > 0);
			else a(n.role, n.scope, n.subjects.length > 0);
		}
		for (let e of this.pendingAccessGrants) a(e.role, e.scope);
		if (this.authenticatedAccessEntries.length) for (let e of this.authenticatedAccessEntries) if (n(e)) for (let t of e.authorizations ?? []) e3(t) && a(F(t), e.scope);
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
					await g.store.fetcher.load(_(e).doc());
				} catch {}
			}));
		})), e === this.accessGrantLabelRequestVersion && this.accessGrants === t && this.subjectUri === n && this.getScopedAccessGrants() === r && (this.accessGrantDrafts = this.accessGrantDrafts.map((e) => ({
			...e,
			subjectLabel: e.initialRole === "No Access" ? e.subjectLabel : li(e.authorization)
		})))) : this.accessGrantDrafts = [];
	}
	getDialogTitle() {
		let e = this.subjectUri ? _(this.subjectUri) : void 0, t = e ? l(e).trim() : "";
		return !t || t === "this resource" ? "Manage Access of \"this resource\"" : `Manage Access of "${t}"`;
	}
	isContainer() {
		return !!(this.subjectUri && new URL(this.subjectUri).pathname.endsWith("/"));
	}
	async loadAccessContext() {
		let e = ++this.accessContextRequestVersion, t = this.subjectUri;
		if (this.accessContext = void 0, this.accessContextSubjectUri = void 0, this.accessContextError = "", this.accessContextLoading = !!t, !t) this.accessContextLoading = !1;
		else try {
			let n = await g.acl.findEffectiveAcl(t);
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContext = n, this.accessContextSubjectUri = t, this.accessGrants?.length || (this.accessGrants = this.accessContext.authorizations), this.refreshContainerScopeState(), this.protectedTarget = g.acl.isProtectedResource(t), this.protectedTarget && this.refreshScopedAccessGrantDrafts();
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
		let t = _(e), n = g.resource.isStorageRoot(t), r = g.authn.currentUser(), i = (r ? g.profile.findStorage(r) : null)?.toString() === t.toString();
		return n || i ? "your main storage" : l(t);
	}
	renderSharingInformation() {
		if (!this.accessContext) return a;
		let e = this.accessContext.effectiveContainer, t = e ? this.getInheritedContainerDisplayName(e) : "the parent container.";
		return s`
      <div class="access-control-sharing-state-panel">
        <icon-lucide-lock-keyhole class="access-control-sharing-state-icon" aria-hidden="true"></icon-lucide-lock-keyhole>
        <div class="access-control-sharing-state-message">
          ${this.accessContext.inherited ? e ? s`<p>Permissions on this resource come from <span class="access-control-sharing-state-emphasis">${t}</span>.</p>` : s`<p>Permissions on this resource come from a parent folder, but no sharing rules are in place.</p>` : s`
              <div class="access-control-sharing-state-custom-row">
                <p>This resource has explicitly defined sharing permissions.</p>
                ${this.protectedTarget ? a : s`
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
          ${this.protectedTarget ? s`<p class="access-control-sharing-state-protected-message">This is a protected storage resource. Its primary access-control settings cannot be changed here.</p>` : a}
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
      ` : this.accessContext ? a : s`<p role="status">Access settings are not ready yet.</p>`;
	}
	getScopedAccessGrants() {
		return this.accessGrants ?? [];
	}
	refreshScopedAccessGrantDrafts() {
		let e = this.getScopedAccessGrants();
		this.accessGrantDrafts = na(e, {
			resource: this.subjectUri,
			inherited: this.accessContext?.inherited
		}), this.isContainer() && this.accessContext && this.accessGrantDrafts.some((e) => e.scope !== void 0 && e.scope !== "folder+contents") && (this.advancedSharingOpen = !0), this.authenticatedAccessRoleValue = function(e) {
			let t = e.filter((e) => e.agentClass.includes(p.iri)).flatMap((e) => e.mode);
			return t.length ? g.acl.roleFromModes(t) : "No Access";
		}(e), this.publicAccessRoleValue = function(e) {
			let t = e.filter((e) => e.agentClass.includes(f.iri)).flatMap((e) => e.mode);
			return t.length ? g.acl.publicRoleFromModes(t) : "No Access";
		}(e), this.authenticatedAccessScope = ea(e, p.iri, this.subjectUri, this.accessContext?.inherited), this.publicAccessScope = ea(e, f.iri, this.subjectUri, this.accessContext?.inherited), this.authenticatedAccessEntries = ta(e, p.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.publicAccessEntries = ta(e, f.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.authenticatedAccessEntriesInitial = this.authenticatedAccessEntries.map((e) => ({ ...e })), this.publicAccessEntriesInitial = this.publicAccessEntries.map((e) => ({ ...e }));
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
		return [...ra(this.accessGrantDrafts), ...e];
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
              .directorySources=${j}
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
				await g.acl.resetToDefault(this.subjectUri), await this.loadAccessContext();
				let e = await g.acl.findAccessGrants(this.subjectUri);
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
				let e = this.accessControlLifecycleVersion, t = this.subjectUri, n = c(ug, { onClose: (r) => {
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
			let e = function(e) {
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
			}(this.getSharedAccessViewModels());
			if (e) return this.setInputError(e), !1;
		}
		let o = ia(this.accessGrantDrafts), s = this.getGeneralAccessChanges();
		if (!this.pendingAccessGrants.length && !o.length && !s.length || !this.subjectUri) return !1;
		let c = this.subjectUri, l = this.accessControlLifecycleVersion, d = () => this.subjectUri === c && this.accessControlLifecycleVersion === l && (!n || this.isConnected);
		if (!this.hasOwnerAccess) return this.setOwnerValidationError(), !1;
		this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input"), this.successfulChangesRefreshed = !0;
		try {
			let n = await e_(c, a_({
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
					let e = await g.acl.findAccessGrants(c);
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
				let e = await g.acl.findAccessGrants(c);
				if (!d()) return !1;
				if (this.accessGrants = e, this.accessContext) {
					let e = await g.acl.findEffectiveAcl(c);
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
		return [...e(p, "Authenticated users", this.authenticatedAccessEntries, this.authenticatedAccessEntriesInitial), ...e(f, "Public", this.publicAccessEntries, this.publicAccessEntriesInitial)];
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
		return !!(this.pendingAccessGrants.length || this.principalInputValue.trim() || ia(this.accessGrantDrafts).length || this.getGeneralAccessChanges().length);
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
			}), u("Failed to commit pending access grants", t)) : u("Ignored stale access-target validation error", t), !1;
		}
	}
	async queuePendingPrincipal(e, t = this.addAccessRoleValue, n, r, i, a) {
		let o = this.pendingPrincipalVersion, s = this.subjectUri, c = r ?? this.principalInputValue.trim(), l = await this.createPendingAccessGrant(e, t, n, i, a);
		if (o !== this.pendingPrincipalVersion || s !== this.subjectUri) return !1;
		if ("error" in l) return this.principalInputValue.trim() === c && this.setInputError(l.error), u("Failed to add access grant:", l.error.message), !1;
		let d = function(e, t, n, r, i) {
			let a = { ...n }, o = (e) => e.type === a.subjectType && e.iri === a.subjectValue, s = t.findIndex((e) => e.subjectType === a.subjectType && e.subjectValue === a.subjectValue), c = e.filter((e) => e.role !== "No Access" && e.subjects.some(o)), l = s >= 0 ? t[s] : c[0];
			r && l && (a.scope = l.scope === "contents" ? "folder" : "contents");
			let u = e.find((e) => e.role !== "No Access" && e.subjects.some(o) && L(e.scope, a.scope) && (e.role === "Mixed permissions" || e.authorizations?.some((e) => e.condition?.length)));
			if (u) return { error: {
				action: "input",
				targetUri: a.subjectValue,
				label: a.label,
				message: I(u.authorizations)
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
					message: I(n.authorizations)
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
						let a = ui(t.authorization, r);
						return [{
							...t,
							authorization: a,
							subjects: r,
							subjectLabel: li(a)
						}, {
							...t,
							id: i,
							authorization: ui(t.authorization, n),
							subjects: n,
							subjectLabel: aa(n[0]),
							scope: "folder"
						}];
					});
				}
			}
			return {
				drafts: e,
				pending: [...t, a]
			};
		}(this.accessGrantDrafts, this.pendingAccessGrants, l.grant, this.isContainer() && !this.protectedTarget && this.advancedSharingOpen, `split:${++this.stagedGrantSequence}`);
		return "error" in d ? (this.setInputError(d.error), !1) : (this.accessGrantDrafts = d.drafts, this.pendingAccessGrants = d.pending, this.principalInputValue.trim() === c && (this.clearInputError(), this.principalInputValue = ""), !0);
	}
	async createPendingAccessGrant(e, t = this.addAccessRoleValue, n, r, i) {
		try {
			let a = e.trim(), o = i ? {
				subjectType: i,
				subjectValue: a,
				label: n?.trim() || a,
				targetKind: void 0
			} : await ne(a, n);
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
}, {e: [u0, ev, nv, iv, ov, cv, uv, ey, ny, iy, oy, cy, uy, e2, n2, i2, o2, c2, u2, e4, n4, i4, o0], c: [$, s0]} = function(e, t, n, r, i, a) {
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
				get: u4(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || u4(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : c4(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(c_, [
	[
		l0,
		1,
		"subjectUri"
	],
	[
		d0,
		1,
		"accessGrants"
	],
	[
		tv,
		1,
		"layout"
	],
	[
		rv,
		1,
		"principalInputValue"
	],
	[
		av,
		1,
		"addAccessRoleValue"
	],
	[
		sv,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		lv,
		1,
		"publicAccessRoleValue"
	],
	[
		dv,
		1,
		"submitting"
	],
	[
		ty,
		1,
		"pendingAccessGrants"
	],
	[
		ry,
		1,
		"accessGrantDrafts"
	],
	[
		ay,
		1,
		"errors"
	],
	[
		sy,
		1,
		"successfulChangesRefreshed"
	],
	[
		ly,
		1,
		"accessContext"
	],
	[
		dy,
		1,
		"accessContextLoading"
	],
	[
		t2,
		1,
		"accessContextError"
	],
	[
		r2,
		1,
		"containerScope"
	],
	[
		a2,
		1,
		"advancedSharingOpen"
	],
	[
		s2,
		1,
		"authenticatedAccessScope"
	],
	[
		l2,
		1,
		"publicAccessScope"
	],
	[
		d2,
		1,
		"authenticatedAccessEntries"
	],
	[
		t4,
		1,
		"publicAccessEntries"
	],
	[
		r4,
		1,
		"protectedTarget"
	]
], c0, 0, void 0, o_), c_), s_ = class extends d4 {
	constructor() {
		super($), Z(this, "styles", dg), s0();
	}
}, Z(s_, a4, void 0), s_)();
// src/components/access-control-modal/index.ts
var t3 = $;
export { $ as n, t3 as t };

//# sourceMappingURL=access-control-modal-DbT01Je4.js.map