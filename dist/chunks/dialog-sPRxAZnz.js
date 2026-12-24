import { S as e, _ as t, b as n, c as r, h, i, m, o, p, u } from "./components-DQNxlZo8.js";
import { t as l } from "./query-vH8svLrb.js";
import "./x-C7-TT9hm.js";
import "./dialog-header-DfXK5A0r.js";
import "./button-kk5End1Z.js";
// src/components/dialog/Dialog.styles.css
var d = p`dialog{border-radius:5px;min-width:343px;margin:auto;box-shadow:0 4px 16px #00000059;& solid-ui-dialog-header solid-ui-button{color:var(--solid-ui-color-gray-600)}}::slotted(.dialog-overlay){z-index:1;background:#ffffffc7;place-items:center;display:grid;position:absolute;inset:0}::slotted(.dialog-overlay[hidden]),dialog:not([open]){display:none}`, 
// src/components/dialog/Dialog.ts
f, c, s, a, g, _, v, y, b, x, S, C, w, T, E, D, O;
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
	for (var n, r, h = F.call, i = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, m = i ? 1 : 2; m--;) if ((i || typeof (n = t === "string" == !m ? e.valueOf : e.toString) == "function") && (typeof (r = i ? h.call(n, e, t || "default") : h.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(i ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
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
b = [e("solid-ui-dialog")];
var R;
new (D = (a = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), O = (x = i({
	type: String,
	reflect: !0
}), C = l("dialog"), T = t({
	context: h,
	subscribe: !0
}), "title"), s = class extends (f = o) {
	get [O]() {
		return j(a, this);
	}
	set title(e) {
		A(a, this, e);
	}
	get nativeDialog() {
		return j(g, this);
	}
	set nativeDialog(e) {
		A(g, this, e);
	}
	get context() {
		return j(_, this);
	}
	set context(e) {
		A(_, this, e);
	}
	constructor() {
		super(), k(this, a, (v(this), S(this, ""))), k(this, g, w(this, null)), k(this, _, E(this, m)), N(this, "dialogTrait", void 0), this.dialogTrait = this.addTrait(new n(this, { getContext: () => this.context }));
	}
	close(e) {
		this.dialogTrait.close(e);
	}
	firstUpdated() {
		this.nativeDialog && (typeof this.nativeDialog.showModal == "function" ? this.nativeDialog.showModal() : typeof this.nativeDialog.show == "function" ? this.nativeDialog.show() : this.nativeDialog.setAttribute("open", ""), this.nativeDialog.addEventListener("close", () => this.close()));
	}
	render() {
		let e = this.title ? u`
        <solid-ui-dialog-header>
            <h1>${this.title}</h1>

            <solid-ui-button variant="ghost" @click=${() => this.close()}>
                <span class="sr-only">Close</span>
                <icon-lucide-x slot="icon"></icon-lucide-x>
            </solid-ui-button>
        </solid-ui-dialog-header>
        ` : r;
		return u`
        <dialog aria-label=${this.title || r}>
            <slot name="header">${e}</slot>
            <slot></slot>
            <slot name="footer"></slot>
            <slot name="overlay"></slot>
        </dialog>
    `;
	}
}, {e: [S, w, E, v], c: [R, y]} = function(e, t, n, r, h, i) {
	function m(e, t, n) {
		return function(r, h) {
			return n && n(r), e[t].call(r, h);
		};
	}
	function o(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function p(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function u(e, t, n, r, h, i, o, u, l, d, f, c, s) {
		function a(e) {
			if (!s(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !u;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = h === 3 ? "get" : h === 4 || c ? "set" : "value";
			d ? (f || c ? b = {
				get: I(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || I(b[S], r, h === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				][h],
				name: r,
				metadata: i,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					p(t, "An initializer", "be", !0), o.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = p(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = l, O.private = d, d ? h === 2 ? k = function(e) {
						return a(e), b.value;
					} : (h < 4 && (k = m(b, "get", a)), h !== 3 && (A = m(b, "set", a))) : (k = function(e) {
						return e[r];
					}, (h < 2 || h === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? s.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, c ? {
						get: b.get,
						set: b.set
					} : b[S], O), c) {
						if (typeof C == "object" && C) (g = p(C.get, "accessor.get")) && (b.get = g), (g = p(C.set, "accessor.set")) && (b.set = g), (g = p(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else p(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || c) && u.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? c ? u.push(m(b, "get"), m(b, "set")) : u.push(h === 2 ? b[S] : m.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function l(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = i[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), c = function(e, t, n, r) {
		var h, i, m = [], p = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, l = /* @__PURE__ */ new Map();
		function d(e) {
			e && m.push(o.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var c = t[f];
			if (Array.isArray(c)) {
				var s = c[1], a = c[2], g = c.length > 3, _ = 16 & s, v = !!(8 & s), y = (s &= 7) == 0, b = a + "/" + v;
				if (!y && !g) {
					var x = l.get(b);
					if (!0 === x || x === 3 && s !== 4 || x === 4 && s !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + a);
					l.set(b, !(s > 2) || s);
				}
				u(v ? e : e.prototype, c, _, g ? "#" + a : P(a), s, r, v ? i ||= [] : h ||= [], m, v, g, y, s === 1, v && g ? p : n);
			}
		}
		return d(h), d(i), m;
	}(e, t, h, f);
	return n.length || l(e, f), {
		e: c,
		get c() {
			var t = [];
			return n.length && [l(u(e, [n], r, e.name, 5, f, t), f), o.bind(null, t, e)];
		}
	};
}(s, [
	[
		x,
		1,
		"title"
	],
	[
		C,
		1,
		"nativeDialog"
	],
	[
		T,
		1,
		"context"
	]
], b, 0, void 0, f), s), c = class extends L {
	constructor() {
		super(R), N(this, "styles", d), y();
	}
}, N(c, D, void 0), c)();
// src/components/dialog/index.ts
var z = R;
export { R as n, z as t };

//# sourceMappingURL=dialog-sPRxAZnz.js.map