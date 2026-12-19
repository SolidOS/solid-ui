import { customElement as e } from "../../lib/components/decorators.esm.js";
import "../../lib/components/index.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import { html as n } from "lit";
import { state as r } from "lit/decorators.js";
import { ShowDialogEvent as i } from "../../lib/dialogs/events/show-dialog.esm.js";
import { CloseDialogEvent as a } from "../../lib/dialogs/events/close-dialog.esm.js";
import "../dialog-provider/DialogProvider.esm.js";
// src/components/dialogs-root/DialogsRoot.ts
var o, s, c, l, u, d, f, p;
function m(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function h(e, t, n) {
	return e.set(_(e, t), n), n;
}
function g(e, t) {
	return e.get(_(e, t));
}
function _(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function v(e) {
	var t = y(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function y(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = y.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function b(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
u = [e("solid-ui-dialogs-root")];
var x, S = /*#__PURE__*/ new WeakMap();
p = (d = r(), "dialogs"), s = class extends (o = t) {
	constructor(...e) {
		super(...e), m(this, S, (c(this), f(this, [])));
	}
	get [p]() {
		return g(S, this);
	}
	set dialogs(e) {
		h(S, this, e);
	}
	connectedCallback() {
		super.connectedCallback(), this.addGlobalEventListener(i.eventName, (e) => {
			e.stopImmediatePropagation(), this.dialogs = [...this.dialogs, e.dialog];
		}), this.addGlobalEventListener(a.eventName, (e) => {
			e.stopImmediatePropagation();
			let t = this.dialogs.find((t) => t.id === e.id);
			this.dialogs = this.dialogs.filter((t) => t.id !== e.id), t?.closed(e.data);
		});
	}
	render() {
		return n`${this.dialogs.map((e) => n`
        <solid-ui-dialog-provider dialogId="${e.id}">
            ${e.element}
        </solid-ui-dialog-provider>
    `)}`;
	}
}, {e: [f, c], c: [x, l]} = function(e, t, n, r, i, a) {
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
			var x = {}, S = [], C = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? x = {
				get: b(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : x[C] = v, f || b(x[C], r, i === 2 ? "" : C)) : f || (x = Object.getOwnPropertyDescriptor(e, r));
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
				][i],
				name: r,
				metadata: a,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, O)
			};
			try {
				if (y) (g = c(E.call(D, w, k), "class decorators", "return")) && (w = g);
				else {
					var A, j;
					k.static = u, k.private = d, d ? i === 2 ? A = function(e) {
						return h(e), x.value;
					} : (i < 4 && (A = o(x, "get", h)), i !== 3 && (j = o(x, "set", h))) : (A = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (j = function(e, t) {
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
		}), f || y || (d ? p ? l.push(o(x, "get"), o(x, "set")) : l.push(i === 2 ? x[C] : o.call.bind(x[C])) : Object.defineProperty(e, r, x)), w;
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
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, y = !!(8 & m), b = (m &= 7) == 0, x = h + "/" + y;
				if (!b && !g) {
					var S = u.get(x);
					if (!0 === S || S === 3 && m !== 4 || S === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					u.set(x, !(m > 2) || m);
				}
				l(y ? e : e.prototype, p, _, g ? "#" + h : v(h), m, r, y ? a ||= [] : i ||= [], o, y, g, b, m === 1, y && g ? c : n);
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
}(s, [[
	d,
	1,
	"dialogs"
]], u, 0, void 0, o), l();
export { x as default };

//# sourceMappingURL=DialogsRoot.esm.js.map