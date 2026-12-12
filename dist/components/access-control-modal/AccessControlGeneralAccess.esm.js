import "../../lib/components/index.esm.js";
import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import { html as n, nothing as r } from "lit";
import { property as i, query as a, state as o } from "lit/decorators.js";
import { ACCESS_ROLES as s, PUBLIC_ACCESS_ROLES as c } from "solid-logic";
import { error as l } from "../../lib/debug.esm.js";
import "../../_virtual/~icons/lucide/link.esm.js";
import "../../_virtual/~icons/lucide/globe.esm.js";
import "../../_virtual/~icons/lucide/globe-lock.esm.js";
import "../../_virtual/~icons/lucide/info.esm.js";
import "../../_virtual/~icons/lucide/x.esm.js";
import "../button/index.esm.js";
import "../combobox/index.esm.js";
import "../combobox-option/index.esm.js";
import u from "./AccessControlGeneralAccess.styles.css.esm.js";
import { getAuthorizationRole as d, getMixedPermissionsMessage as f } from "./accessGrantDrafts.esm.js";
// src/components/access-control-modal/AccessControlGeneralAccess.ts
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, ee, te, ne, re, ie, ae, oe, se, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, ce, le, ue, de, fe, pe, me, he;
function q(e, t, n) {
	ge(e, t), t.set(e, n);
}
function ge(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function J(e, t, n) {
	return e.set(_e(e, t), n), n;
}
function Y(e, t) {
	return e.get(_e(e, t));
}
function _e(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function X(e, t, n) {
	return (t = Z(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ve(e, t, n, r, i, a) {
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
				get: be(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || be(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return xe(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : Z(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}
function Z(e) {
	var t = ye(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ye(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ye.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function be(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function xe(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function Se(e) {
	return e;
}
function Q(e) {
	return e === "folder" ? "Folder Only" : e === "contents" ? "Contents Only" : "Folder and Contents";
}
ee = [e("solid-ui-access-control-general-access")];
var $;
new (me = (g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), T = /*#__PURE__*/ new WeakMap(), E = /*#__PURE__*/ new WeakMap(), D = /*#__PURE__*/ new WeakMap(), O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), he = (te = i({ attribute: !1 }), re = i({ attribute: !1 }), ae = i({ attribute: !1 }), se = i({ type: Boolean }), N = i({ type: Boolean }), F = i({ type: Boolean }), L = i({ reflect: !0 }), z = i({ attribute: !1 }), V = i({ attribute: !1 }), U = i({ attribute: !1 }), G = i({ attribute: !1 }), ce = o(), ue = o(), fe = a(".access-grants-general-info-dialog"), "subjectUri"), h = class extends (p = t) {
	constructor(...e) {
		super(...e), q(this, g, (A(this), ne(this, void 0))), q(this, _, ie(this, "No Access")), q(this, v, oe(this, "No Access")), q(this, y, M(this, !1)), q(this, b, P(this, !1)), q(this, x, I(this, !1)), q(this, S, R(this, "desktop")), q(this, C, B(this, "folder+contents")), q(this, w, H(this, "folder+contents")), q(this, T, W(this, [])), q(this, E, K(this, [])), q(this, D, le(this, "")), q(this, O, de(this, "general-access-info-authenticated")), X(this, "informationAnchor", void 0), q(this, k, pe(this, null));
	}
	get [he]() {
		return Y(g, this);
	}
	set subjectUri(e) {
		J(g, this, e);
	}
	get authenticatedAccessRoleValue() {
		return Y(_, this);
	}
	set authenticatedAccessRoleValue(e) {
		J(_, this, e);
	}
	get publicAccessRoleValue() {
		return Y(v, this);
	}
	set publicAccessRoleValue(e) {
		J(v, this, e);
	}
	get disabled() {
		return Y(y, this);
	}
	set disabled(e) {
		J(y, this, e);
	}
	get showContainerScope() {
		return Y(b, this);
	}
	set showContainerScope(e) {
		J(b, this, e);
	}
	get advancedSharingOpen() {
		return Y(x, this);
	}
	set advancedSharingOpen(e) {
		J(x, this, e);
	}
	get layout() {
		return Y(S, this);
	}
	set layout(e) {
		J(S, this, e);
	}
	get authenticatedAccessScope() {
		return Y(C, this);
	}
	set authenticatedAccessScope(e) {
		J(C, this, e);
	}
	get publicAccessScope() {
		return Y(w, this);
	}
	set publicAccessScope(e) {
		J(w, this, e);
	}
	get authenticatedAccessEntries() {
		return Y(T, this);
	}
	set authenticatedAccessEntries(e) {
		J(T, this, e);
	}
	get publicAccessEntries() {
		return Y(E, this);
	}
	set publicAccessEntries(e) {
		J(E, this, e);
	}
	get informationMessage() {
		return Y(D, this);
	}
	set informationMessage(e) {
		J(D, this, e);
	}
	get informationTriggerId() {
		return Y(O, this);
	}
	set informationTriggerId(e) {
		J(O, this, e);
	}
	get informationDialog() {
		return Y(k, this);
	}
	set informationDialog(e) {
		J(k, this, e);
	}
	onAuthenticatedRoleChange(e, t) {
		this.dispatchGeneralRoleChange("authenticated-role-changed", "authenticated", e, t, s);
	}
	onPublicRoleChange(e, t) {
		this.dispatchGeneralRoleChange("public-role-changed", "public", e, t, c);
	}
	dispatchGeneralRoleChange(e, t, n, r, i) {
		let a = r.detail.option.value, o = t === "authenticated" && this.authenticatedAccessEntries[n]?.authorizations?.some((e) => d(e) === a);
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
			l("Failed to copy resource link", e);
		}
	}
	renderAuthenticatedRoleOptions(e = []) {
		let t = new Set(e.map((e) => d(e)).filter((e) => e === "Owner" || e === "Admin"));
		return s.filter((e) => e !== "Owner" && e !== "Admin" || t.has(e)).map((e) => n`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderPublicRoleOptions() {
		return c.map((e) => n`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `);
	}
	renderAuthenticatedModeSelector(e, t, r, i = []) {
		if (t === "Mixed permissions") {
			let e = f(i);
			return n`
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
		return n`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--authenticated"
        label=${`Access role for logged-in users (${Q(r)})`}
        .srOnlyLabel=${!0}
        .disabled=${this.disabled}
        .value=${t}
        @change=${(t) => this.onAuthenticatedRoleChange(e, t)}
      >
        ${this.renderAuthenticatedRoleOptions(i)}
      </solid-ui-combobox>
    `;
	}
	renderPublicModeSelector(e, t, r, i = []) {
		if (t === "Mixed permissions") {
			let e = f(i);
			return n`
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
		return n`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-role-select--general access-grants-role access-grants-role--editable access-role-select--public"
        label=${`Access role for anyone with the link (${Q(r)})`}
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
		return n`
      <div class="access-grants-general-share-icon">
        <div class="access-grants-general-share-icon-inner">
          ${e === "authenticated" ? n`<icon-lucide-globe-lock class="access-grants-general-share-icon-image"></icon-lucide-globe-lock>` : n`<icon-lucide-globe class="access-grants-general-share-icon-image"></icon-lucide-globe>`}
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
	renderScopeSelector(e, t, i) {
		return this.showContainerScope ? n`
        <solid-ui-combobox
          class="access-scope-select access-scope-select--compact"
          label=${`Access scope for ${e === "authenticated" ? "logged-in users" : "anyone with the link"} (${Q(i)})`}
          .srOnlyLabel=${!0}
          .disabled=${this.disabled || (e === "authenticated" ? this.authenticatedAccessEntries : this.publicAccessEntries).some((e) => e.role === "Mixed permissions")}
          .value=${i}
          @change=${(n) => this.onScopeChange(e, t, n)}
        >
          <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
          <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
          <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
        </solid-ui-combobox>
      ` : r;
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
		return n`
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
          ${e.entries.map((t, r) => n`
            <div class="access-grants-general-share-entry">
              ${this.renderScopeSelector(e.variant, r, t.scope)}
              ${e.variant === "authenticated" ? this.renderAuthenticatedModeSelector(r, t.role, t.scope, t.authorizations) : this.renderPublicModeSelector(r, t.role, t.scope, t.authorizations)}
            </div>
          `)}
        </div>
      </div>
    `;
	}
	render() {
		return n`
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
}, {e: [ne, ie, oe, M, P, I, R, B, H, W, K, le, de, pe, A], c: [$, j]} = ve(h, [
	[
		te,
		1,
		"subjectUri"
	],
	[
		re,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		ae,
		1,
		"publicAccessRoleValue"
	],
	[
		se,
		1,
		"disabled"
	],
	[
		N,
		1,
		"showContainerScope"
	],
	[
		F,
		1,
		"advancedSharingOpen"
	],
	[
		L,
		1,
		"layout"
	],
	[
		z,
		1,
		"authenticatedAccessScope"
	],
	[
		V,
		1,
		"publicAccessScope"
	],
	[
		U,
		1,
		"authenticatedAccessEntries"
	],
	[
		G,
		1,
		"publicAccessEntries"
	],
	[
		ce,
		1,
		"informationMessage"
	],
	[
		ue,
		1,
		"informationTriggerId"
	],
	[
		fe,
		1,
		"informationDialog"
	]
], ee, 0, void 0, p), h), m = class extends Se {
	constructor() {
		super($), X(this, "styles", u), j();
	}
}, X(m, me, void 0), m)();
export { $ as default };

//# sourceMappingURL=AccessControlGeneralAccess.esm.js.map