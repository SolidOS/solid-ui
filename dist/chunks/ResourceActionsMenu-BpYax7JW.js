import { t as l } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { t as o } from "./ns-KgEx267v.js";
import { t as c } from "./debug-DqaivJV4.js";
import "./square-arrow-out-up-right-CyTmaQNA.js";
import { S as e, a as i, c as a, i as t, o as s, p as n, r, u } from "./components-DQNxlZo8.js";
import "./button-kk5End1Z.js";
import "./error-state-CxLYU3_z.js";
import "./x-C7-TT9hm.js";
import { t as d } from "./dialogs-D7ceskeb.js";
import "./dialog-header-DfXK5A0r.js";
import "./dialog-sPRxAZnz.js";
import "./dialog-content-Ce5MOEDZ.js";
import "./dialog-footer-2R_6Fhbd.js";
import "./menu-item-CvaNcShB.js";
import "./menu-Dcn5F6ZB.js";
import "./spinner-CPfpf3yc.js";
// ~icons/lucide/pencil
var f = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4\"/></svg>";
	}
};
customElements.get("icon-lucide-pencil") || customElements.define("icon-lucide-pencil", f);
// ~icons/lucide/ellipsis-vertical
var p = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"5\" r=\"1\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/></g></svg>";
	}
};
customElements.get("icon-lucide-ellipsis-vertical") || customElements.define("icon-lucide-ellipsis-vertical", p);
// src/utils/podUtils.ts
function m(e, t) {
	if (!e || !t) return !1;
	let n = e.sym(t), r = e.findTypeURIs(n);
	return !!(r[o.ldp("Container").uri] || r[o.ldp("BasicContainer").uri] || n.uri.endsWith("/"));
}
function h(e, t) {
	if (!e || !t) return 0;
	let n = e.sym(t), r = /* @__PURE__ */ new Set();
	for (let t of e.each(n, o.ldp("contains"))) if (t.termType === "NamedNode") {
		let e = t;
		l.resource.isHiddenFile(e) || r.add(e.uri);
	}
	return r.size;
}
// src/components/resource-actions-menu/DeleteResourceDialog.styles.css
var g = n`:host{display:block;& solid-ui-dialog-footer{flex-wrap:wrap;justify-content:flex-end}& solid-ui-dialog-content p{overflow-wrap:anywhere;white-space:pre-line}& .resource-delete-dialog-warning{text-align:center;font-weight:600;display:block}& solid-ui-button{min-width:24px;min-height:24px}& solid-ui-button:focus-within{outline-offset:1px;border-radius:4px;outline:1px solid}}`, 
// src/components/resource-actions-menu/DeleteResourceDialog.ts
_, v, y, b, x, S, C, w, T, E, D, O, k, A, j, ee, te, ne, re, ie, ae, oe, se;
function M(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function N(e, t, n) {
	return e.set(ce(e, t), n), n;
}
function P(e, t) {
	return e.get(ce(e, t));
}
function ce(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function F(e, t, n) {
	return (t = le(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function le(e) {
	var t = ue(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ue(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ue.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function de(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function et(e) {
	return e;
}
D = [e("solid-ui-resource-delete-dialog")];
var I;
new (oe = (b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), se = (O = t({ type: String }), A = t({ type: Boolean }), ee = t({ attribute: !1 }), ne = r(), ie = r(), "resourceName"), y = class extends (_ = i) {
	get [se]() {
		return P(b, this);
	}
	set resourceName(e) {
		N(b, this, e);
	}
	get isContainer() {
		return P(x, this);
	}
	set isContainer(e) {
		N(x, this, e);
	}
	get onConfirm() {
		return P(S, this);
	}
	set onConfirm(e) {
		N(S, this, e);
	}
	get isPending() {
		return P(C, this);
	}
	set isPending(e) {
		N(C, this, e);
	}
	get errorMessage() {
		return P(w, this);
	}
	set errorMessage(e) {
		N(w, this, e);
	}
	constructor() {
		super(), M(this, b, (T(this), k(this, "this resource"))), M(this, x, j(this, !1)), M(this, S, te(this)), M(this, C, re(this, !1)), M(this, w, ae(this, "")), F(this, "closing", !1), F(this, "restoreFocus", !1), F(this, "opener", void 0), F(this, "handleFocusIn", (e) => {
			e.composedPath().includes(this) && (this.restoreFocus = !0);
		}), F(this, "cancel", () => this.closeDialog(!1)), F(this, "confirm", async () => {
			if (!this.isPending) {
				if (!this.onConfirm) this.closeDialog(!0);
				else {
					this.isPending = !0, this.errorMessage = "";
					try {
						await this.onConfirm(), this.isPending = !1, this.closeDialog(!0);
					} catch (e) {
						this.errorMessage = e instanceof Error && e.message.trim() ? e.message : "The resource could not be deleted.";
					} finally {
						this.isPending = !1;
					}
				}
			}
		}), F(this, "clearError", () => {
			this.errorMessage = "";
		}), this.addEventListener("focusin", this.handleFocusIn);
		let e = this.ownerDocument.activeElement;
		for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
		this.opener = e instanceof HTMLElement && e !== this.ownerDocument.body ? e : null;
	}
	closeDialog(e) {
		if (this.closing || this.isPending) return;
		this.markFocusForRestoration(), this.closing = !0, this.close(e);
		let t = this.shadowRoot?.querySelector("solid-ui-dialog")?.shadowRoot?.querySelector("dialog");
		t?.open && typeof t.close == "function" && t.close();
	}
	markFocusForRestoration() {
		let e = this.ownerDocument.activeElement, t = this.shadowRoot?.contains(e) === !0;
		for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement, t ||= this.shadowRoot?.contains(e) === !0;
		this.restoreFocus ||= t;
	}
	get message() {
		let e = this.isContainer ? " and all its contents" : "";
		return `Are you sure you want to delete "${this.resourceName}"${e}?
This can't be undone.`;
	}
	async firstUpdated() {
		super.firstUpdated();
		let e = this.shadowRoot?.querySelector("solid-ui-dialog");
		await e?.updateComplete;
		let t = e?.shadowRoot?.querySelector("dialog");
		if (!t) throw Error("Delete resource dialog did not render a native dialog");
		t.setAttribute("aria-label", "Delete resource"), t.setAttribute("aria-description", this.message), t.addEventListener("cancel", (e) => {
			e.preventDefault(), this.closeDialog(!1);
		}), t.addEventListener("close", (e) => {
			e.stopImmediatePropagation(), this.isConnected && this.closeDialog(!1);
		}, { capture: !0 });
		let n = this.shadowRoot?.querySelector("solid-ui-dialog-footer solid-ui-button");
		await n?.updateComplete, this.restoreFocus = !0, n?.shadowRoot?.querySelector("button")?.focus();
	}
	disconnectedCallback() {
		this.closing || (this.markFocusForRestoration(), this.closeDialog(!1)), super.disconnectedCallback(), queueMicrotask(() => {
			let e = this.ownerDocument;
			if (!(this.isConnected || !this.restoreFocus || e.activeElement && e.activeElement !== e.body) && (this.opener?.isConnected && this.opener.focus(), !e.activeElement || e.activeElement === e.body)) {
				let t = e.querySelector("main");
				if (t) {
					let e = t.getAttribute("tabindex");
					t.tabIndex = -1, t.focus(), e === null ? t.removeAttribute("tabindex") : t.setAttribute("tabindex", e);
				}
			}
		}), this.removeEventListener("focusin", this.handleFocusIn);
	}
	handleKeyDown(e) {
		if (e.key !== "Tab") return;
		let t = Array.from(this.shadowRoot?.querySelectorAll("solid-ui-button") ?? []).map((e) => e.shadowRoot?.querySelector("button")).filter((e) => !!e && !e.disabled);
		if (t.length === 0) return;
		let n = t.findIndex((e) => {
			let t = e.getRootNode();
			return t instanceof ShadowRoot && t.activeElement === e;
		});
		e.shiftKey && n === 0 ? (e.preventDefault(), t[t.length - 1]?.focus()) : !e.shiftKey && n === t.length - 1 && (e.preventDefault(), t[0]?.focus());
	}
	render() {
		let [e, t] = this.message.split("\n");
		return u`
      <solid-ui-dialog @keydown=${this.handleKeyDown}>
        <solid-ui-dialog-header slot="header">
          <h2>Delete resource</h2>
          <solid-ui-button variant="ghost" @click=${this.cancel}>
            <span class="sr-only">Close dialog</span>
            <icon-lucide-x slot="icon" aria-hidden="true"></icon-lucide-x>
          </solid-ui-button>
        </solid-ui-dialog-header>
        <solid-ui-dialog-content>
          <p>
            ${e}
            <span class="resource-delete-dialog-warning">${t}</span>
          </p>
          ${this.errorMessage ? u`
                <solid-ui-error-state
                  title="Unable to delete resource"
                  message=${this.errorMessage}
                  @close=${this.clearError}
                ></solid-ui-error-state>
              ` : ""}
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer slot="footer">
          <solid-ui-button variant="secondary" ?disabled=${this.isPending} @click=${this.cancel}>
            Cancel
          </solid-ui-button>
          <solid-ui-button ?disabled=${this.isPending} @click=${this.confirm}>
            ${this.isPending ? "Deleting..." : this.errorMessage ? "Retry" : "Delete"}
          </solid-ui-button>
        </solid-ui-dialog-footer>
        <div
          class="dialog-overlay"
          role="status"
          aria-label="Deleting resource"
          ?hidden=${!this.isPending}
        >
          <solid-ui-spinner label="Deleting..."></solid-ui-spinner>
        </div>
      </solid-ui-dialog>
    `;
	}
}, {e: [k, j, te, re, ae, T], c: [I, E]} = function(e, t, n, r, i, a) {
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
				get: de(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || de(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : le(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(y, [
	[
		O,
		1,
		"resourceName"
	],
	[
		A,
		1,
		"isContainer"
	],
	[
		ee,
		1,
		"onConfirm"
	],
	[
		ne,
		1,
		"isPending"
	],
	[
		ie,
		1,
		"errorMessage"
	]
], D, 0, void 0, _), y), v = class extends et {
	constructor() {
		super(I), F(this, "styles", g), E();
	}
}, F(v, oe, void 0), v)();
// src/components/resource-actions-menu/deleteResource.ts
var tt = /* @__PURE__ */ new WeakMap();
function nt({ logic: e, subject: t, resourceName: n, isContainer: r, eventTarget: i, onPendingChange: a, onSuccess: o, onError: s }) {
	let l = tt.get(e);
	if (l || (l = /* @__PURE__ */ new Set(), tt.set(e, l)), l.has(t.uri)) return;
	l.add(t.uri);
	let u = l;
	try {
		d(I, {
			props: {
				resourceName: n,
				isContainer: r,
				onConfirm: async () => {
					a?.(!0);
					try {
						await e.recursiveDelete(t), o?.(), i.dispatchEvent(new CustomEvent("solid-resource-deleted", {
							detail: { resource: t },
							bubbles: !0,
							composed: !0
						}));
					} catch (e) {
						throw c(`Failed to delete ${n}`, e), s?.(e), e;
					} finally {
						u.delete(t.uri), a?.(!1);
					}
				}
			},
			onClose: (e) => {
				e || u.delete(t.uri);
			}
		});
	} catch (e) {
		throw u.delete(t.uri), e;
	}
}
// ~icons/lucide/user-round-cog
var rt = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924M2 21a8 8 0 0 1 10.434-7.62m8.338 3.472l.924-.383m-.924 2.679l.924.383\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/></g></svg>";
	}
};
customElements.get("icon-lucide-user-round-cog") || customElements.define("icon-lucide-user-round-cog", rt);
// ~icons/lucide/file
var it = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/></g></svg>";
	}
};
customElements.get("icon-lucide-file") || customElements.define("icon-lucide-file", it);
// ~icons/lucide/trash-2
var at = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></svg>";
	}
};
customElements.get("icon-lucide-trash-2") || customElements.define("icon-lucide-trash-2", at);
// src/components/resource-actions-menu/ResourceActionsMenu.styles.css
var ot = n`:host{& .file-explorer-header-more-button{width:var(--solid-ui-clickable-area,42px);height:var(--solid-ui-clickable-area,42px);padding:0}& .ellipsisIcon{width:16px;height:16px}}`, 
// src/components/resource-actions-menu/ResourceActionsMenu.ts
st, L, R, z, B, V, H, U, W, G, K, q, J, Y, ct, lt, ut, dt, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr;
function X(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Z(e, t, n) {
	return e.set(ei(e, t), n), n;
}
function Q(e, t) {
	return e.get(ei(e, t));
}
function ei(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function ti(e, t, n) {
	return (t = ni(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ni(e) {
	var t = ri(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ri(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ri.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ii(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ai(e) {
	return e;
}
ut = [e("solid-ui-resource-actions-menu")];
var $;
new (ur = (z = /*#__PURE__*/ new WeakMap(), B = /*#__PURE__*/ new WeakMap(), V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap(), dr = (dt = t({ attribute: !1 }), tn = t({ type: String }), rn = t({ attribute: !1 }), on = t({ attribute: !1 }), cn = t({ attribute: !1 }), un = t({ type: Boolean }), er = t({ type: Boolean }), nr = t({ type: Boolean }), ir = t({ type: Boolean }), or = t({
	type: Boolean,
	attribute: "show-access-in-menu"
}), cr = t({ attribute: !1 }), "store"), R = class extends (st = s) {
	constructor(...e) {
		super(...e), X(this, z, (ct(this), en(this))), X(this, B, nn(this)), X(this, V, an(this, void 0)), X(this, H, sn(this, void 0)), X(this, U, ln(this, void 0)), X(this, W, dn(this, !1)), X(this, G, tr(this, !1)), X(this, K, rr(this, !1)), X(this, q, ar(this, !1)), X(this, J, sr(this, !1)), X(this, Y, lr(this, []));
	}
	get [dr]() {
		return Q(z, this);
	}
	set store(e) {
		Z(z, this, e);
	}
	get subjectUri() {
		return Q(B, this);
	}
	set subjectUri(e) {
		Z(B, this, e);
	}
	get handleAccessClick() {
		return Q(V, this);
	}
	set handleAccessClick(e) {
		Z(V, this, e);
	}
	get handleEditingClick() {
		return Q(H, this);
	}
	set handleEditingClick(e) {
		Z(H, this, e);
	}
	get handleDeleteClick() {
		return Q(U, this);
	}
	set handleDeleteClick(e) {
		Z(U, this, e);
	}
	get paneSupportsEditing() {
		return Q(W, this);
	}
	set paneSupportsEditing(e) {
		Z(W, this, e);
	}
	get canEdit() {
		return Q(G, this);
	}
	set canEdit(e) {
		Z(G, this, e);
	}
	get canManageAccess() {
		return Q(K, this);
	}
	set canManageAccess(e) {
		Z(K, this, e);
	}
	get isMobile() {
		return Q(q, this);
	}
	set isMobile(e) {
		Z(q, this, e);
	}
	get showAccessInMenu() {
		return Q(J, this);
	}
	set showAccessInMenu(e) {
		Z(J, this, e);
	}
	get menuItems() {
		return Q(Y, this);
	}
	set menuItems(e) {
		Z(Y, this, e);
	}
	render() {
		let e = !m(this.store, this.subjectUri) && this.isMobile && this.paneSupportsEditing && this.canEdit && !!this.handleEditingClick, t = this.canManageAccess && !!this.handleAccessClick && (this.showAccessInMenu || this.isMobile), n = this.menuItems.filter((e) => typeof e.action == "function");
		return u`
      <solid-ui-menu>
        <solid-ui-button
          slot="trigger"
          class="file-explorer-header-more-button"
          variant="ghost"
          title="More options"
          aria-label="More options"
        >
          <icon-lucide-ellipsis-vertical slot="icon" class="ellipsisIcon"></icon-lucide-ellipsis-vertical>
          <span class="sr-only">More options</span>
        </solid-ui-button>
        ${n.map((e) => u`
          <solid-ui-menu-item @solid-ui-select=${(t) => e.action(t)}>
            ${typeof e.icon == "string" ? u`<img slot="left-icon" src=${e.icon} alt="">` : e.icon ?? u`<icon-lucide-file slot="left-icon" aria-hidden="true"></icon-lucide-file>`}
            ${e.label}
          </solid-ui-menu-item>
        `)}
        ${this.subjectUri ? u`
              <solid-ui-menu-item href=${this.subjectUri}>
                <icon-lucide-square-arrow-out-up-right slot="left-icon"></icon-lucide-square-arrow-out-up-right>
                Open in New Tab
              </solid-ui-menu-item>
            ` : a}
        ${e ? u`
              <solid-ui-menu-item @solid-ui-select=${this.handleEditingClick}>
                <icon-lucide-pencil slot="left-icon"></icon-lucide-pencil>
                Edit
              </solid-ui-menu-item>
            ` : a}
        ${this.handleDeleteClick ? u`
              <solid-ui-menu-item @solid-ui-select=${this.handleDeleteClick}>
                <icon-lucide-trash-2 slot="left-icon" aria-hidden="true"></icon-lucide-trash-2>
                Delete
              </solid-ui-menu-item>
            ` : a}
        ${t ? u`
              <solid-ui-menu-item @solid-ui-select=${this.handleAccessClick}>
                <icon-lucide-user-round-cog slot="left-icon"></icon-lucide-user-round-cog>
                Manage Access
              </solid-ui-menu-item>
            ` : a}
      </solid-ui-menu>
    `;
	}
}, {e: [en, nn, an, sn, ln, dn, tr, rr, ar, sr, lr, ct], c: [$, lt]} = function(e, t, n, r, i, a) {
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
				get: ii(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ii(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ni(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(R, [
	[
		dt,
		1,
		"store"
	],
	[
		tn,
		1,
		"subjectUri"
	],
	[
		rn,
		1,
		"handleAccessClick"
	],
	[
		on,
		1,
		"handleEditingClick"
	],
	[
		cn,
		1,
		"handleDeleteClick"
	],
	[
		un,
		1,
		"paneSupportsEditing"
	],
	[
		er,
		1,
		"canEdit"
	],
	[
		nr,
		1,
		"canManageAccess"
	],
	[
		ir,
		1,
		"isMobile"
	],
	[
		or,
		1,
		"showAccessInMenu"
	],
	[
		cr,
		1,
		"menuItems"
	]
], ut, 0, void 0, st), R), L = class extends ai {
	constructor() {
		super($), ti(this, "styles", ot), lt();
	}
}, ti(L, ur, void 0), L)();
export { m as a, h as i, nt as n, I as r, $ as t };

//# sourceMappingURL=ResourceActionsMenu-BpYax7JW.js.map