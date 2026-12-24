import { S as e, _ as t, o as n, u as r } from "./components-DQNxlZo8.js";
import { a, o } from "./auth-B6b1TbiE.js";
// src/components/guard/Guard.ts
var i, s, c, l, u, d, f, p, m, h, g;
function _(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function v(e, t, n) {
	return (t = y(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function y(e) {
	var t = b(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function b(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, a = b.call, o = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, i = o ? 1 : 2; i--;) if ((o || typeof (n = t === "string" == !i ? e.valueOf : e.toString) == "function") && (typeof (r = o ? a.call(n, e, t || "default") : a.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(o ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function x(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function S(e) {
	return e;
}
f = [e("solid-ui-guard")];
var C;
new (h = (l = /*#__PURE__*/ new WeakMap(), g = (p = t({
	context: o,
	subscribe: !0
}), "auth"), c = class extends (i = n) {
	constructor(...e) {
		super(...e), function(e, t, n) {
			(function(e, t) {
				if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
			})(e, t), t.set(e, n);
		}(this, l, (u(this), m(this, a))), v(this, "unsubscribeSessionUpdated", void 0);
	}
	get [g]() {
		return function(e, t) {
			return e.get(_(e, t));
		}(l, this);
	}
	set auth(e) {
		{
			let t = l, n = this;
			t.set(_(t, n), e);
		}
	}
	connectedCallback() {
		super.connectedCallback(), this.unsubscribeSessionUpdated = this.auth.onSessionUpdated(() => this.requestUpdate());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.unsubscribeSessionUpdated?.();
	}
	render() {
		return this.auth.initialized ? this.auth.account ? r`
      <slot></slot>
    ` : r`
        <slot name="guest"></slot>
      ` : r`
        <slot name="initializing"></slot>
      `;
	}
}, {e: [m, u], c: [C, d]} = function(e, t, n, r, a, o) {
	function i(e, t, n) {
		return function(r, a) {
			return n && n(r), e[t].call(r, a);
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
	function l(e, t, n, r, a, o, s, l, u, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, S = [], C = a === 3 ? "get" : a === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: x(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[C] = v, f || x(b[C], r, a === 2 ? "" : C)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var w = e, T = _.length - 1; T >= 0; T -= n ? 2 : 1) {
			var E = _[T], D = n ? _[T - 1] : void 0, O = {}, k = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][a],
				name: r,
				metadata: o,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, O)
			};
			try {
				if (y) (g = c(E.call(D, w, k), "class decorators", "return")) && (w = g);
				else {
					var A, j;
					k.static = u, k.private = d, d ? a === 2 ? A = function(e) {
						return h(e), b.value;
					} : (a < 4 && (A = i(b, "get", h)), a !== 3 && (j = i(b, "set", h))) : (A = function(e) {
						return e[r];
					}, (a < 2 || a === 4) && (j = function(e, t) {
						e[r] = t;
					}));
					var M = k.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (A && (M.get = A), j && (M.set = j), w = E.call(D, p ? {
						get: b.get,
						set: b.set
					} : b[C], k), p) {
						if (typeof w == "object" && w) (g = c(w.get, "accessor.get")) && (b.get = g), (g = c(w.set, "accessor.set")) && (b.set = g), (g = c(w.init, "accessor.init")) && S.push(g);
						else if (w !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(w, (f ? "field" : "method") + " decorators", "return") && (f ? S.push(w) : b[C] = w);
				}
			} finally {
				O.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = S.length - 1; n >= 0; n--) t = S[n].call(e, t);
			return t;
		}), f || y || (d ? p ? l.push(i(b, "get"), i(b, "set")) : l.push(a === 2 ? b[C] : i.call.bind(b[C])) : Object.defineProperty(e, r, b)), w;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = o[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var a, o, i = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && i.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), b = (m &= 7) == 0, x = h + "/" + v;
				if (!b && !g) {
					var S = u.get(x);
					if (!0 === S || S === 3 && m !== 4 || S === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(x, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : y(h), m, r, v ? o ||= [] : a ||= [], i, v, g, b, m === 1, v && g ? c : n);
			}
		}
		return d(a), d(o), i;
	}(e, t, a, f);
	return n.length || u(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(c, [[
	p,
	1,
	"auth"
]], f, 0, void 0, i), c), s = class extends S {
	constructor() {
		super(C), v(this, "states", {
			initializing: (e) => !e.auth.initialized,
			loggedIn: (e) => !!e.auth.account
		}), d();
	}
}, v(s, h, void 0), s)();
// src/components/guard/index.ts
var w = C;
export { C as n, w as t };

//# sourceMappingURL=guard-Bh8GCUDl.js.map