import { S as e, _ as t, o as n, p as r, u } from "./components-CDI_-Q0w.js";
import { a, o } from "./auth-WoRbcUO7.js";
// ~icons/lucide/circle-user
var s = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662\"/></g></svg>";
	}
};
customElements.get("icon-lucide-circle-user") || customElements.define("icon-lucide-circle-user", s);
// src/components/avatar/Avatar.styles.css
var c = r`:host{--size:150px;width:var(--size);height:var(--size);display:inline-flex;overflow:hidden;& img{object-fit:cover;width:100%;height:100%}}:host([data-state-fallback]){background:var(--solid-ui-color-gray-100);justify-content:center;align-items:center;& icon-lucide-circle-user{color:var(--solid-ui-color-gray-200);width:50%;height:50%}}`, 
// src/components/avatar/Avatar.ts
l, i, d, f, p, m, h, g, _, v, y;
function b(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function x(e, t, n) {
	return (t = S(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function S(e) {
	var t = C(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function C(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, u = C.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? u.call(n, e, t || "default") : u.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function w(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function T(e) {
	return e;
}
h = [e("solid-ui-avatar")];
var E;
new (v = (f = /*#__PURE__*/ new WeakMap(), y = (g = t({
	context: o,
	subscribe: !0
}), "auth"), d = class extends (l = n) {
	constructor(...e) {
		super(...e), function(e, t, n) {
			(function(e, t) {
				if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
			})(e, t), t.set(e, n);
		}(this, f, (p(this), _(this, a))), x(this, "unsubscribeSessionUpdated", void 0);
	}
	get [y]() {
		return function(e, t) {
			return e.get(b(e, t));
		}(f, this);
	}
	set auth(e) {
		{
			let t = f, n = this;
			t.set(b(t, n), e);
		}
	}
	connectedCallback() {
		super.connectedCallback(), this.auth.loadProfile?.(), this.unsubscribeSessionUpdated = this.auth.onSessionUpdated(() => {
			this.auth.loadProfile?.(), this.requestUpdate();
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.unsubscribeSessionUpdated?.();
	}
	render() {
		return this.auth.account?.avatarUrl ? u`
        <img src="${this.auth.account?.avatarUrl}" alt="" />
    ` : u`
          <icon-lucide-circle-user></icon-lucide-circle-user>
      `;
	}
}, {e: [_, p], c: [E, m]} = function(e, t, n, r, u, a) {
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
				get: w(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || w(b[S], r, u === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, T = _.length - 1; T >= 0; T -= n ? 2 : 1) {
			var E = _[T], D = n ? _[T - 1] : void 0, O = {}, k = {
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
				if (y) (g = c(E.call(D, C, k), "class decorators", "return")) && (C = g);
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
					if (A && (M.get = A), j && (M.set = j), C = E.call(D, p ? {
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : S(h), m, r, v ? a ||= [] : u ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(d, [[
	g,
	1,
	"auth"
]], h, 0, void 0, l), d), i = class extends T {
	constructor() {
		super(E), x(this, "styles", c), x(this, "states", { fallback: (e) => !e.auth.account?.avatarUrl }), m();
	}
}, x(i, v, void 0), i)();
// src/components/avatar/index.ts
var D = E;
export { E as n, D as t };

//# sourceMappingURL=avatar-gjv_9Iup.js.map