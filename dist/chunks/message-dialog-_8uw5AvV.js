import { S as e, a as t, i as n, p as r, u } from "./components-DQNxlZo8.js";
import "./button-kk5End1Z.js";
import "./dialog-sPRxAZnz.js";
import "./dialog-content-Ce5MOEDZ.js";
import "./dialog-footer-2R_6Fhbd.js";
import "./dialog-header-DfXK5A0r.js";
import "./x-C7-TT9hm.js";
// src/components/message-dialog/MessageDialog.styles.css
var a = r`solid-ui-dialog-footer{flex-wrap:wrap;justify-content:flex-end}solid-ui-dialog-header h2{font:inherit;margin:0}solid-ui-dialog-content p{overflow-wrap:anywhere;white-space:pre-line}.message-dialog-emphasis{text-align:center;font-weight:600;display:block}solid-ui-button{min-width:24px;min-height:24px}solid-ui-button:focus-within{outline-offset:1px;border-radius:4px;outline:1px solid}`, 
// src/components/message-dialog/MessageDialog.ts
o, s, c, l, i, d, f, p, m, h, g, _, v, y;
function b(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function x(e, t, n) {
	return e.set(C(e, t), n), n;
}
function S(e, t) {
	return e.get(C(e, t));
}
function C(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function w(e, t, n) {
	return (t = T(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function T(e) {
	var t = E(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function E(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, u = E.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? u.call(n, e, t || "default") : u.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function D(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function O(e) {
	return e;
}
p = [e("solid-ui-message-dialog")];
var k;
new (v = (l = /*#__PURE__*/ new WeakMap(), i = /*#__PURE__*/ new WeakMap(), y = (m = n({ type: String }), g = n({ type: String }), "title"), c = class extends (o = t) {
	get [y]() {
		return S(l, this);
	}
	set title(e) {
		x(l, this, e);
	}
	get message() {
		return S(i, this);
	}
	set message(e) {
		x(i, this, e);
	}
	constructor() {
		super(), b(this, l, (d(this), h(this, ""))), b(this, i, _(this, "")), w(this, "closing", !1), w(this, "restoreFocus", !1), w(this, "opener", void 0), w(this, "handleFocusIn", (e) => {
			e.composedPath().includes(this) && (this.restoreFocus = !0);
		}), this.addEventListener("focusin", this.handleFocusIn);
		let e = this.ownerDocument.activeElement;
		for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
		this.opener = e instanceof HTMLElement && e !== this.ownerDocument.body ? e : null;
	}
	closeDialog() {
		if (this.closing) return;
		this.markFocusForRestoration(), this.closing = !0, this.close(!1);
		let e = this.shadowRoot?.querySelector("solid-ui-dialog")?.shadowRoot?.querySelector("dialog");
		e?.open && typeof e.close == "function" && e.close();
	}
	markFocusForRestoration() {
		let e = this.ownerDocument.activeElement, t = this.shadowRoot?.contains(e) === !0;
		for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement, t ||= this.shadowRoot?.contains(e) === !0;
		this.restoreFocus ||= t;
	}
	disconnectedCallback() {
		this.closing || (this.markFocusForRestoration(), this.closeDialog()), super.disconnectedCallback(), queueMicrotask(() => {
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
	async firstUpdated() {
		super.firstUpdated();
		let e = this.shadowRoot?.querySelector("solid-ui-dialog");
		await e?.updateComplete;
		let t = e?.shadowRoot?.querySelector("dialog");
		if (!t) throw Error("Message dialog did not render a native dialog");
		t.setAttribute("aria-label", this.title), t.setAttribute("aria-description", this.message), t.addEventListener("cancel", (e) => {
			e.preventDefault(), this.closeDialog();
		}), t.addEventListener("close", (e) => {
			e.stopImmediatePropagation(), this.isConnected && this.closeDialog();
		}, { capture: !0 });
		let n = this.shadowRoot?.querySelector("[data-initial-action]");
		await n?.updateComplete, this.restoreFocus = !0, n?.shadowRoot?.querySelector("button")?.focus();
	}
	handleKeyDown(e) {
		if (e.key !== "Tab") return;
		let t = Array.from(this.shadowRoot?.querySelectorAll("solid-ui-button") ?? []).map((e) => e.shadowRoot?.querySelector("button")).filter((e) => !!e && !e.disabled);
		if (t.length === 0) return;
		let n = t.findIndex((e) => e.getRootNode() instanceof ShadowRoot && e.getRootNode().activeElement === e);
		e.shiftKey && n === 0 ? (e.preventDefault(), t[t.length - 1]?.focus()) : !e.shiftKey && n === t.length - 1 && (e.preventDefault(), t[0]?.focus());
	}
	render() {
		let [e, ...t] = this.message.split("\n");
		return u`
      <solid-ui-dialog @keydown=${this.handleKeyDown}>
        <solid-ui-dialog-header slot="header">
          <h2>${this.title}</h2>
          <solid-ui-button variant="ghost" @click=${this.closeDialog}>
            <span class="sr-only">Close dialog</span>
            <icon-lucide-x slot="icon" aria-hidden="true"></icon-lucide-x>
          </solid-ui-button>
        </solid-ui-dialog-header>
        <solid-ui-dialog-content>
          <p>
            ${e}
            ${t.map((e) => u`<span class="message-dialog-emphasis">${e}</span>`)}
          </p>
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer slot="footer">
          <solid-ui-button data-initial-action @click=${this.closeDialog}>
            OK
          </solid-ui-button>
        </solid-ui-dialog-footer>
      </solid-ui-dialog>
    `;
	}
}, {e: [h, _, d], c: [k, f]} = function(e, t, n, r, u, a) {
	function o(e, t, n) {
		return function(r, u) {
			return n && n(r), e[t].call(r, u);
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
	function l(e, t, n, r, u, a, s, l, i, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = u === 3 ? "get" : u === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: D(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || D(b[S], r, u === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = _[w], E = n ? _[w - 1] : void 0, O = {}, k = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][u],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, O)
			};
			try {
				if (y) (g = c(T.call(E, C, k), "class decorators", "return")) && (C = g);
				else {
					var A, j;
					k.static = i, k.private = d, d ? u === 2 ? A = function(e) {
						return h(e), b.value;
					} : (u < 4 && (A = o(b, "get", h)), u !== 3 && (j = o(b, "set", h))) : (A = function(e) {
						return e[r];
					}, (u < 2 || u === 4) && (j = function(e, t) {
						e[r] = t;
					}));
					var M = k.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (A && (M.get = A), j && (M.set = j), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], k), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				O.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(o(b, "get"), o(b, "set")) : l.push(u === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function i(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var u, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, i = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = i.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					i.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : T(h), m, r, v ? a ||= [] : u ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(u), d(a), o;
	}(e, t, u, f);
	return n.length || i(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [i(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(c, [[
	m,
	1,
	"title"
], [
	g,
	1,
	"message"
]], p, 0, void 0, o), c), s = class extends O {
	constructor() {
		super(k), w(this, "styles", a), f();
	}
}, w(s, v, void 0), s)();
export { k as t };

//# sourceMappingURL=message-dialog-_8uw5AvV.js.map