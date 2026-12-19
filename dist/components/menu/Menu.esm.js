import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import "../../lib/components/index.esm.js";
import { html as n } from "lit";
import { property as r, query as i, state as a } from "lit/decorators.js";
import "@awesome.me/webawesome/dist/components/dropdown/dropdown.js";
import "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js";
import o from "./Menu.styles.css.esm.js";
// src/components/menu/Menu.ts
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function O(e, t, n) {
	return e.set(A(e, t), n), n;
}
function k(e, t) {
	return e.get(A(e, t));
}
function A(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function j(e, t, n) {
	return (t = M(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function M(e) {
	var t = N(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function N(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = N.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function P(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function F(e) {
	return e;
}
g = [e("solid-ui-menu")];
var I;
new (T = (u = /*#__PURE__*/ new WeakMap(), d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), E = (_ = r({
	type: String,
	reflect: !0
}), y = r({
	type: Number,
	reflect: !0
}), x = i("wa-dropdown"), C = a(), "placement"), l = class extends (s = t) {
	constructor(...e) {
		super(...e), D(this, u, (m(this), v(this, "bottom-start"))), D(this, d, b(this, 5)), D(this, f, S(this, null)), D(this, p, w(this, [])), j(this, "observer", new MutationObserver(() => this.syncItems()));
	}
	get [E]() {
		return k(u, this);
	}
	set placement(e) {
		O(u, this, e);
	}
	get distance() {
		return k(d, this);
	}
	set distance(e) {
		O(d, this, e);
	}
	get dropdown() {
		return k(f, this);
	}
	set dropdown(e) {
		O(f, this, e);
	}
	get items() {
		return k(p, this);
	}
	set items(e) {
		O(p, this, e);
	}
	connectedCallback() {
		super.connectedCallback(), this.syncItems(), this.observer.observe(this, { childList: !0 });
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.observer.disconnect();
	}
	render() {
		return n`
      <wa-dropdown
        placement=${this.placement}
        distance=${this.distance}
        @wa-select=${this.onWaSelect}
      >
        <slot name="trigger" slot="trigger"></slot>

        ${this.items.map((e) => n`<wa-dropdown-item @click=${this.onItemClick}>
                <slot name=${e.slot}></slot>
            </wa-dropdown-item>`)}
      </wa-dropdown>
    `;
	}
	syncItems() {
		let e = Array.from(this.children).filter((e) => e.getAttribute("slot") !== "trigger");
		this.items = e.map((e, t) => {
			let n = `menu-item-${t}`;
			return e.getAttribute("slot") !== n && e.setAttribute("slot", n), { slot: n };
		});
	}
	onItemClick(e) {
		let t = e.currentTarget;
		e.stopPropagation(), t.disabled || !this.dispatchSelectEvent(t).defaultPrevented && this.dropdown && (this.dropdown.open = !1);
	}
	onWaSelect(e) {
		if (this.dispatchSelectEvent(e.detail.item).defaultPrevented) {
			e.preventDefault();
			return;
		}
		let t = e.detail.item.children[0].getAttribute("name");
		this.querySelector(`[slot="${t}"]`)?.click?.();
	}
	dispatchSelectEvent(e) {
		let t = e.children[0].getAttribute("name"), n = this.querySelector(`[slot="${t}"]`), r = new CustomEvent("solid-ui-select", {
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		return n?.dispatchEvent(r), r;
	}
}, {e: [v, b, S, w, m], c: [I, h]} = function(e, t, n, r, i, a) {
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
				get: P(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || P(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : M(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(l, [
	[
		_,
		1,
		"placement"
	],
	[
		y,
		1,
		"distance"
	],
	[
		x,
		1,
		"dropdown"
	],
	[
		C,
		1,
		"items"
	]
], g, 0, void 0, s), l), c = class extends F {
	constructor() {
		super(I), j(this, "styles", o), h();
	}
}, j(c, T, void 0), c)();
export { I as default };

//# sourceMappingURL=Menu.esm.js.map