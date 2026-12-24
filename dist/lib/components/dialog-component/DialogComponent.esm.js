import e from "../traits/DialogTrait.esm.js";
import { DEFAULT_DIALOG_CONTEXT as t, dialogContext as n } from "../../dialogs/context.esm.js";
import "../web-component/index.esm.js";
import r from "../web-component/WebComponent.esm.js";
import { consume as i } from "@lit/context";
// src/lib/components/dialog-component/DialogComponent.ts
var a, o, s, c, l, u;
function d(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function f(e) {
	var t = p(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function p(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = p.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function m(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
var h = /*#__PURE__*/ new WeakMap();
u = (c = i({
	context: n,
	subscribe: !0
}), "dialogTrait");
var g = class extends (a = r) {
	get context() {
		return function(e, t) {
			return e.get(d(e, t));
		}(h, this);
	}
	set context(e) {
		{
			let t = h, n = this;
			t.set(d(t, n), e);
		}
	}
	constructor() {
		super(), function(e, t, n) {
			return (t = f(t)) in e ? Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = n, e;
		}(this, u, void s(this)), function(e, t, n) {
			(function(e, t) {
				if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
			})(e, t), t.set(e, n);
		}(this, h, l(this, t)), this.dialogTrait = this.addTrait(new e(this, { getContext: () => this.context }));
	}
	close(e) {
		this.dialogTrait.close(e);
	}
};
o = g, [l, s] = function(e, t, n, r, i, a) {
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
	function l(e, t, n, r, i, a, s, l, u, d, f, p, h) {
		function g(e) {
			if (!h(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var _, v = t[0], y = t[3], b = !l;
		if (!b) {
			n || Array.isArray(v) || (v = [v]);
			var x = {}, S = [], C = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? x = {
				get: m(function() {
					return y(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : x[C] = y, f || m(x[C], r, i === 2 ? "" : C)) : f || (x = Object.getOwnPropertyDescriptor(e, r));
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
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, O)
			};
			try {
				if (b) (_ = c(E.call(D, w, k), "class decorators", "return")) && (w = _);
				else {
					var A, j;
					k.static = u, k.private = d, d ? i === 2 ? A = function(e) {
						return g(e), x.value;
					} : (i < 4 && (A = o(x, "get", g)), i !== 3 && (j = o(x, "set", g))) : (A = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (j = function(e, t) {
						e[r] = t;
					}));
					var M = k.access = { has: d ? h.bind() : function(e) {
						return r in e;
					} };
					if (A && (M.get = A), j && (M.set = j), w = E.call(D, p ? {
						get: x.get,
						set: x.set
					} : x[C], k), p) {
						if (typeof w == "object" && w) (_ = c(w.get, "accessor.get")) && (x.get = _), (_ = c(w.set, "accessor.set")) && (x.set = _), (_ = c(w.init, "accessor.init")) && S.push(_);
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
		}), f || b || (d ? p ? l.push(o(x, "get"), o(x, "set")) : l.push(i === 2 ? x[C] : o.call.bind(x[C])) : Object.defineProperty(e, r, x)), w;
	}
	function u(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var p = Object.create(d ?? null), h = function(e, t, n, r) {
		var i, a, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, u = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var p = 0; p < t.length; p++) {
			var m = t[p];
			if (Array.isArray(m)) {
				var h = m[1], g = m[2], _ = m.length > 3, v = 16 & h, y = !!(8 & h), b = (h &= 7) == 0, x = g + "/" + y;
				if (!b && !_) {
					var S = u.get(x);
					if (!0 === S || S === 3 && h !== 4 || S === 4 && h !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + g);
					u.set(x, !(h > 2) || h);
				}
				l(y ? e : e.prototype, m, v, _ ? "#" + g : f(g), h, r, y ? a ||= [] : i ||= [], o, y, _, b, h === 1, y && _ ? c : n);
			}
		}
		return d(i), d(a), o;
	}(e, t, i, p);
	return n.length || u(e, p), {
		e: h,
		get c() {
			var t = [];
			return n.length && [u(l(e, [n], r, e.name, 5, p, t), p), s.bind(null, t, e)];
		}
	};
}(o, [[
	c,
	1,
	"context"
]], [], 0, void 0, a).e;
export { g as default };

//# sourceMappingURL=DialogComponent.esm.js.map