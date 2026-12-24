import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/dialog-component/DialogComponent.esm.js";
import "../../lib/components/index.esm.js";
import { html as n } from "lit";
import { property as r, state as i } from "lit/decorators.js";
import "../button/index.esm.js";
import "../dialog/index.esm.js";
import "../dialog-content/index.esm.js";
import "../dialog-footer/index.esm.js";
import "../dialog-header/index.esm.js";
import "../error-state/index.esm.js";
import "../spinner/index.esm.js";
import "../../_virtual/~icons/lucide/x.esm.js";
import a from "./DeleteResourceDialog.styles.css.esm.js";
// src/components/resource-actions-menu/DeleteResourceDialog.ts
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function A(e, t, n) {
	return e.set(M(e, t), n), n;
}
function j(e, t) {
	return e.get(M(e, t));
}
function M(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function N(e, t, n) {
	return (t = P(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function P(e) {
	var t = F(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function F(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = F.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function I(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function L(e) {
	return e;
}
g = [e("solid-ui-resource-delete-dialog")];
var R;
new (D = (l = /*#__PURE__*/ new WeakMap(), u = /*#__PURE__*/ new WeakMap(), d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), O = (_ = r({ type: String }), y = r({ type: Boolean }), x = r({ attribute: !1 }), C = i(), T = i(), "resourceName"), c = class extends (o = t) {
	get [O]() {
		return j(l, this);
	}
	set resourceName(e) {
		A(l, this, e);
	}
	get isContainer() {
		return j(u, this);
	}
	set isContainer(e) {
		A(u, this, e);
	}
	get onConfirm() {
		return j(d, this);
	}
	set onConfirm(e) {
		A(d, this, e);
	}
	get isPending() {
		return j(f, this);
	}
	set isPending(e) {
		A(f, this, e);
	}
	get errorMessage() {
		return j(p, this);
	}
	set errorMessage(e) {
		A(p, this, e);
	}
	constructor() {
		super(), k(this, l, (m(this), v(this, "this resource"))), k(this, u, b(this, !1)), k(this, d, S(this)), k(this, f, w(this, !1)), k(this, p, E(this, "")), N(this, "closing", !1), N(this, "restoreFocus", !1), N(this, "opener", void 0), N(this, "handleFocusIn", (e) => {
			e.composedPath().includes(this) && (this.restoreFocus = !0);
		}), N(this, "cancel", () => this.closeDialog(!1)), N(this, "confirm", async () => {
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
		}), N(this, "clearError", () => {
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
		return n`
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
          ${this.errorMessage ? n`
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
}, {e: [v, b, S, w, E, m], c: [R, h]} = function(e, t, n, r, i, a) {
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
				get: I(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || I(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : P(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(c, [
	[
		_,
		1,
		"resourceName"
	],
	[
		y,
		1,
		"isContainer"
	],
	[
		x,
		1,
		"onConfirm"
	],
	[
		C,
		1,
		"isPending"
	],
	[
		T,
		1,
		"errorMessage"
	]
], g, 0, void 0, o), c), s = class extends L {
	constructor() {
		super(R), N(this, "styles", a), h();
	}
}, N(s, D, void 0), s)();
export { R as default };

//# sourceMappingURL=DeleteResourceDialog.esm.js.map