import { S as e, _ as t, o as n, u as r } from "./components-DQNxlZo8.js";
import { a, o } from "./auth-B6b1TbiE.js";
import "./button-kk5End1Z.js";
// src/components/signup-button/SignupButton.ts
var i, s, c, l, u, d, f, p;
function m(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function h(e) {
	var t = g(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function g(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, a = g.call, o = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, i = o ? 1 : 2; i--;) if ((o || typeof (n = t === "string" == !i ? e.valueOf : e.toString) == "function") && (typeof (r = o ? a.call(n, e, t || "default") : a.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(o ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
u = [e("solid-ui-signup-button")];
var v, y = /*#__PURE__*/ new WeakMap();
p = (d = t({
	context: o,
	subscribe: !0
}), "auth"), s = class extends (i = n) {
	constructor(...e) {
		super(...e), function(e, t, n) {
			(function(e, t) {
				if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
			})(e, t), t.set(e, n);
		}(this, y, (c(this), f(this, a)));
	}
	get [p]() {
		return function(e, t) {
			return e.get(m(e, t));
		}(y, this);
	}
	set auth(e) {
		{
			let t = y, n = this;
			t.set(m(t, n), e);
		}
	}
	render() {
		return r`
      <slot name="trigger" @click=${this.onClick}>
        <solid-ui-button>
            <slot>
                Sign Up
            </slot>
        </solid-ui-button>
      </slot>
    `;
	}
	click() {
		this.auth.signup();
	}
	onClick(e) {
		e.preventDefault(), this.click();
	}
}, {e: [f, c], c: [v, l]} = function(e, t, n, r, a, o) {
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
		var g, v = t[0], y = t[3], b = !l;
		if (!b) {
			n || Array.isArray(v) || (v = [v]);
			var x = {}, S = [], C = a === 3 ? "get" : a === 4 || p ? "set" : "value";
			d ? (f || p ? x = {
				get: _(function() {
					return y(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : x[C] = y, f || _(x[C], r, a === 2 ? "" : C)) : f || (x = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var w = e, T = v.length - 1; T >= 0; T -= n ? 2 : 1) {
			var E = v[T], D = n ? v[T - 1] : void 0, O = {}, k = {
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
				if (b) (g = c(E.call(D, w, k), "class decorators", "return")) && (w = g);
				else {
					var A, j;
					k.static = u, k.private = d, d ? a === 2 ? A = function(e) {
						return h(e), x.value;
					} : (a < 4 && (A = i(x, "get", h)), a !== 3 && (j = i(x, "set", h))) : (A = function(e) {
						return e[r];
					}, (a < 2 || a === 4) && (j = function(e, t) {
						e[r] = t;
					}));
					var M = k.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (A && (M.get = A), j && (M.set = j), w = E.call(D, p ? {
						get: x.get,
						set: x.set
					} : x[C], k), p) {
						if (typeof w == "object" && w) (g = c(w.get, "accessor.get")) && (x.get = g), (g = c(w.set, "accessor.set")) && (x.set = g), (g = c(w.init, "accessor.init")) && S.push(g);
						else if (w !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(w, (f ? "field" : "method") + " decorators", "return") && (f ? S.push(w) : x[C] = w);
				}
			} finally {
				O.v = !0;
			}
		}
		return (f || p) && l.push(function(e, t) {
			for (var n = S.length - 1; n >= 0; n--) t = S[n].call(e, t);
			return t;
		}), f || b || (d ? p ? l.push(i(x, "get"), i(x, "set")) : l.push(a === 2 ? x[C] : i.call.bind(x[C])) : Object.defineProperty(e, r, x)), w;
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
				var m = p[1], g = p[2], _ = p.length > 3, v = 16 & m, y = !!(8 & m), b = (m &= 7) == 0, x = g + "/" + y;
				if (!b && !_) {
					var S = u.get(x);
					if (!0 === S || S === 3 && m !== 4 || S === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + g);
					u.set(x, !(m > 2) || m);
				}
				l(y ? e : e.prototype, p, v, _ ? "#" + g : h(g), m, r, y ? o ||= [] : a ||= [], i, y, _, b, m === 1, y && _ ? c : n);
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
}(s, [[
	d,
	1,
	"auth"
]], u, 0, void 0, i), l();
// src/components/signup-button/index.ts
var b = v;
export { v as n, b as t };

//# sourceMappingURL=signup-button-B4vct6Qq.js.map