import { S as e, _ as t, c as n, i as r, o, p, u } from "./components-DQNxlZo8.js";
import { a, o as c } from "./auth-B6b1TbiE.js";
import "./avatar-DbbpOEvF.js";
import "./button-kk5End1Z.js";
import "./login-button-icf-pJ__.js";
import "./logout-button-NorEpvWC.js";
import "./menu-item-CvaNcShB.js";
import "./menu-Dcn5F6ZB.js";
import "./signup-button-B4vct6Qq.js";
import "./chevron-down-DJ8X-yF3.js";
// ~icons/lucide/log-in
var l = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m10 17l5-5l-5-5m5 5H3m12-9h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/></svg>";
	}
};
customElements.get("icon-lucide-log-in") || customElements.define("icon-lucide-log-in", l);
// ~icons/lucide/log-out
var i = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m16 17l5-5l-5-5m5 5H9m0 9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/></svg>";
	}
};
customElements.get("icon-lucide-log-out") || customElements.define("icon-lucide-log-out", i);
// ~icons/lucide/user
var d = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></g></svg>";
	}
};
customElements.get("icon-lucide-user") || customElements.define("icon-lucide-user", d);
// src/components/account/Account.styles.css
var f = p`:host{--image-size:1.875rem;flex-direction:row;gap:10px;display:inline-flex}:host([data-state-initializing]){& icon-svg-spinners-180-ring{width:var(--image-size);height:var(--image-size)}}:host([data-state-loggedIn]){--padding:4px;--border-width:1px;& button{background-color:var(--solid-ui-color-body-grey);padding:var(--padding);border-radius:calc((var(--image-size) + 2 * var(--padding) + 2 * var(--border-width)) / 2);color:var(--solid-ui-color-white);justify-content:center;align-items:center;gap:5px;display:inline-flex;& solid-ui-avatar{width:var(--image-size);height:var(--image-size);border:var(--border-width) solid var(--solid-ui-color-white);border-radius:50%}& icon-lucide-chevron-down{width:16px;height:16px}}}`, 
// src/components/account/Account.ts
s, m, h, g, _, v, y, b, x, S, C, w, T, E;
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
	for (var n, r, o = N.call, p = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, u = p ? 1 : 2; u--;) if ((p || typeof (n = t === "string" == !u ? e.valueOf : e.toString) == "function") && (typeof (r = p ? o.call(n, e, t || "default") : o.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(p ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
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
b = [e("solid-ui-account")];
var I;
new (T = (g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), E = (x = r({ type: Array }), C = t({
	context: c,
	subscribe: !0
}), "menuItems"), h = class extends (s = o) {
	constructor(...e) {
		super(...e), D(this, g, (v(this), S(this, []))), D(this, _, w(this, a)), j(this, "unsubscribeSessionUpdated", void 0);
	}
	get [E]() {
		return k(g, this);
	}
	set menuItems(e) {
		O(g, this, e);
	}
	get auth() {
		return k(_, this);
	}
	set auth(e) {
		O(_, this, e);
	}
	connectedCallback() {
		super.connectedCallback(), this.unsubscribeSessionUpdated = this.auth.onSessionUpdated(() => this.requestUpdate());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.unsubscribeSessionUpdated?.();
	}
	render() {
		return this.auth.initialized ? this.auth.account ? u`
        <solid-ui-menu placement="bottom-end">
            <button type="button" slot="trigger">
                <solid-ui-avatar></solid-ui-avatar>
                <icon-lucide-chevron-down slot="right-icon"></icon-lucide-chevron-down>
            </button>

            ${this.menuItems.map((e) => u`
                <solid-ui-menu-item .href=${e.href ?? n} ?selected=${e.selected} @solid-ui-select=${() => e.onSelected?.()}>
                    ${e.label}
                </solid-ui-menu-item>
            `)}
            <solid-ui-logout-button>
                <solid-ui-menu-item slot="trigger">
                    <icon-lucide-log-out slot="left-icon"></icon-lucide-log-out>
                    Sign out
                </solid-ui-menu-item>
            </solid-ui-logout-button>
        </solid-ui-menu>
    ` : u`
        <solid-ui-login-button>
            <solid-ui-button slot="trigger">
                <icon-lucide-user slot="left-icon"></icon-lucide-user>
                Log In
            </solid-ui-button>
        </solid-ui-login-button>
        <solid-ui-signup-button>
            <solid-ui-button slot="trigger" variant="outline">
                <icon-lucide-log-in slot="left-icon"></icon-lucide-log-in>
                Sign Up
            </solid-ui-button>
        </solid-ui-signup-button>
      ` : u`
        <icon-svg-spinners-180-ring></icon-svg-spinners-180-ring>
      `;
	}
}, {e: [S, w, v], c: [I, y]} = function(e, t, n, r, o, p) {
	function u(e, t, n) {
		return function(r, o) {
			return n && n(r), e[t].call(r, o);
		};
	}
	function a(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, o, p, a, l, i, d, f, s, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = o === 3 ? "get" : o === 4 || s ? "set" : "value";
			d ? (f || s ? b = {
				get: P(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || P(b[S], r, o === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				][o],
				name: r,
				metadata: p,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), a.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = i, O.private = d, d ? o === 2 ? k = function(e) {
						return h(e), b.value;
					} : (o < 4 && (k = u(b, "get", h)), o !== 3 && (A = u(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (o < 2 || o === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, s ? {
						get: b.get,
						set: b.set
					} : b[S], O), s) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || s) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? s ? l.push(u(b, "get"), u(b, "set")) : l.push(o === 2 ? b[S] : u.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function i(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = p[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), s = function(e, t, n, r) {
		var o, p, u = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, i = /* @__PURE__ */ new Map();
		function d(e) {
			e && u.push(a.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var s = t[f];
			if (Array.isArray(s)) {
				var m = s[1], h = s[2], g = s.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = i.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					i.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, s, _, g ? "#" + h : M(h), m, r, v ? p ||= [] : o ||= [], u, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(o), d(p), u;
	}(e, t, o, f);
	return n.length || i(e, f), {
		e: s,
		get c() {
			var t = [];
			return n.length && [i(l(e, [n], r, e.name, 5, f, t), f), a.bind(null, t, e)];
		}
	};
}(h, [[
	x,
	1,
	"menuItems"
], [
	C,
	1,
	"auth"
]], b, 0, void 0, s), h), m = class extends F {
	constructor() {
		super(I), j(this, "styles", f), j(this, "states", {
			initializing: (e) => !e.auth.initialized,
			loggedIn: (e) => !!e.auth.account
		}), y();
	}
}, j(m, T, void 0), m)();
// src/components/account/index.ts
var L = I;
export { I as n, L as t };

//# sourceMappingURL=account-DG_wwlUY.js.map