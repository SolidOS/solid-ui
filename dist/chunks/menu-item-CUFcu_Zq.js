import { S as e, i as t, o as n, p as r, u } from "./components-CDI_-Q0w.js";
import { t as a } from "./query-vH8svLrb.js";
// src/components/menu-item/MenuItem.styles.css
var o = r`:host{&>a,&>div{width:100%;color:var(--solid-ui-color-gray-600);font-weight:500;font-size:var(--solid-ui-font-size-md);border-radius:5px;justify-content:flex-start;align-items:center;gap:5px;padding:10px;display:flex;position:relative;&[data-selected]{background:var(--solid-ui-color-primary-selected)}}& ::slotted([slot=left-icon]),& ::slotted([slot=right-icon]){object-fit:contain;width:var(--solid-ui-font-size-xl)!important;height:var(--solid-ui-font-size-xl)!important}& a:after{content:\"\";width:100%;height:100%;position:absolute;top:0;left:0}}`, 
// src/components/menu-item/MenuItem.ts
s, c, l, i, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function T(e, t, n) {
	return e.set(D(e, t), n), n;
}
function E(e, t) {
	return e.get(D(e, t));
}
function D(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function O(e, t, n) {
	return (t = k(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function k(e) {
	var t = A(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function A(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, u = A.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? u.call(n, e, t || "default") : u.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function j(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function M(e) {
	return e;
}
h = [e("solid-ui-menu-item")];
var N;
new (S = (i = /*#__PURE__*/ new WeakMap(), d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), C = (g = t({
	type: String,
	reflect: !0
}), v = t({
	type: Boolean,
	reflect: !0
}), b = a("a"), "href"), l = class extends (s = n) {
	constructor(...e) {
		super(...e), w(this, i, (p(this), _(this))), w(this, d, y(this, !1)), w(this, f, x(this, null));
	}
	get [C]() {
		return E(i, this);
	}
	set href(e) {
		T(i, this, e);
	}
	get selected() {
		return E(d, this);
	}
	set selected(e) {
		T(d, this, e);
	}
	get anchor() {
		return E(f, this);
	}
	set anchor(e) {
		T(f, this, e);
	}
	render() {
		return this.href ? u`
        <a href="${this.href}" target="_blank" rel="noopener noreferrer" ?data-selected=${this.selected}>
            <slot name="left-icon"></slot>
            <slot></slot>
            <slot name="right-icon"></slot>
        </a>
      ` : u`
        <div ?data-selected=${this.selected}>
            <slot name="left-icon"></slot>
            <slot></slot>
            <slot name="right-icon"></slot>
        </div>
    `;
	}
	click() {
		this.anchor?.click();
	}
}, {e: [_, y, x, p], c: [N, m]} = function(e, t, n, r, u, a) {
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
				get: j(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || j(b[S], r, u === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				][u],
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
					O.static = i, O.private = d, d ? u === 2 ? k = function(e) {
						return h(e), b.value;
					} : (u < 4 && (k = o(b, "get", h)), u !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (u < 2 || u === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var M = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (M.get = k), A && (M.set = A), C = T.call(E, p ? {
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : k(h), m, r, v ? a ||= [] : u ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(l, [
	[
		g,
		1,
		"href"
	],
	[
		v,
		1,
		"selected"
	],
	[
		b,
		1,
		"anchor"
	]
], h, 0, void 0, s), l), c = class extends M {
	constructor() {
		super(N), O(this, "styles", o), m();
	}
}, O(c, S, void 0), c)();
// src/components/menu-item/index.ts
var P = N;
export { N as n, P as t };

//# sourceMappingURL=menu-item-CUFcu_Zq.js.map