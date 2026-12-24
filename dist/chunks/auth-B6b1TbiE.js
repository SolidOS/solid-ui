import { _, t as s } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { S as e, _ as t, c, i as n, o, p as r, r as i, u, v } from "./components-DQNxlZo8.js";
import { t as d } from "./ns-KgEx267v.js";
import { n as f, t as p } from "./index.esm-YoE5Pn5i.js";
import { t as m } from "./query-vH8svLrb.js";
import { t as h } from "./dialogs-D7ceskeb.js";
import "./chevron-down-DJ8X-yF3.js";
import "./dialog-sPRxAZnz.js";
import "./dialog-content-Ce5MOEDZ.js";
import "./dialog-footer-2R_6Fhbd.js";
import "./button-kk5End1Z.js";
import "./combobox-COjr1d5D.js";
import "./combobox-option-CyawpR_n.js";
// node_modules/solid-logic/dist/issuer/issuerLogic.esm.js
var g = [
	{
		name: "Solid Community",
		uri: "https://solidcommunity.net"
	},
	{
		name: "Solid Web",
		uri: "https://solidweb.org"
	},
	{
		name: "Solid Web ME",
		uri: "https://solidweb.me"
	},
	{
		name: "Inrupt.com",
		uri: "https://login.inrupt.com"
	}
];
function a() {
	let e = [...g], { host: t, origin: n } = new URL(location.href);
	return e.map(({ uri: e }) => new URL(e).host).includes(t) || e.unshift({
		name: t,
		uri: n
	}), e;
}
// src/lib/auth/Account.ts
var l = class {
	webId;
	avatarUrl;
	constructor(e, t) {
		this.webId = e, this.avatarUrl = t;
	}
}, 
// src/lib/auth/NoopAuth.ts
y = class {
	initialized = !1;
	account = null;
	async login() {
		throw Error("Can't use auth, missing context provider");
	}
	async signup() {
		throw Error("Can't use auth, missing context provider");
	}
	async logout() {
		throw Error("Can't use auth, missing context provider");
	}
	onSessionUpdated() {
		return () => void 0;
	}
}, 
// src/lib/auth/context.ts
b = new y(), x = v(Symbol("auth")), 
// src/components/login-modal/LoginModal.styles.css
S = r`.error-message{color:var(--solid-ui-color-error);font-size:var(--solid-ui-font-size-sm);text-align:center;width:100%;font-weight:500}solid-ui-combobox{width:100%}solid-ui-button{flex:1}`, 
// src/components/login-modal/LoginModal.ts
C, w, T, E, D, O, k, A, j, M, N, P, ee, te, F, I, L, R, z, B, V, H, U, W, G, K;
function q(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function J(e, t, n) {
	return e.set(X(e, t), n), n;
}
function Y(e, t) {
	return e.get(X(e, t));
}
function X(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Z(e, t, n) {
	return (t = ne(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ne(e) {
	var t = re(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function re(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, c = re.call, _ = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = _ ? 1 : 2; o--;) if ((_ || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = _ ? c.call(n, e, t || "default") : c.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(_ ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function Q(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ie(e) {
	return e;
}
P = [e("solid-ui-login-modal")];
var $;
new (G = (E = /*#__PURE__*/ new WeakMap(), D = /*#__PURE__*/ new WeakMap(), O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), j = /*#__PURE__*/ new WeakMap(), K = (ee = n({
	type: String,
	reflect: !0
}), F = i(), L = i(), z = i(), V = t({
	context: x,
	subscribe: !0
}), U = m("solid-ui-dialog"), "issuerUrl"), T = class extends (C = o) {
	constructor(...e) {
		super(...e), q(this, E, (M(this), te(this, ""))), q(this, D, I(this, "")), q(this, O, R(this, !1)), q(this, k, B(this, !1)), q(this, A, H(this, b)), q(this, j, W(this, null));
	}
	get [K]() {
		return Y(E, this);
	}
	set issuerUrl(e) {
		J(E, this, e);
	}
	get issuerInputValue() {
		return Y(D, this);
	}
	set issuerInputValue(e) {
		J(D, this, e);
	}
	get failed() {
		return Y(O, this);
	}
	set failed(e) {
		J(O, this, e);
	}
	get submitting() {
		return Y(k, this);
	}
	set submitting(e) {
		J(k, this, e);
	}
	get auth() {
		return Y(A, this);
	}
	set auth(e) {
		J(A, this, e);
	}
	get dialog() {
		return Y(j, this);
	}
	set dialog(e) {
		J(j, this, e);
	}
	connectedCallback() {
		super.connectedCallback(), this.issuerInputValue = typeof localStorage < "u" && localStorage.getItem("loginIssuer") || this.issuerUrl || a()[0]?.uri || "";
	}
	render() {
		let e = a();
		return u`
        <solid-ui-dialog title="Select an identity provider">
            <form @submit=${this.onSubmit}>
                <solid-ui-dialog-content>
                    <solid-ui-combobox label="Solid Identity Provider" .value=${this.issuerInputValue} @input=${this.onIssuerInputChange}>
                        ${e.map((e) => u`<solid-ui-combobox-option value="${e.uri}">${e.name}</solid-ui-combobox-option>`)}
                    </solid-ui-combobox>

                    ${this.failed ? u`<p class="error-message">Something went wrong</p>` : c}
                </solid-ui-dialog-content>

                <solid-ui-dialog-footer>
                    <solid-ui-button
                        variant="secondary"
                        @click="${() => this.dialog?.close()}"
                    >
                        Cancel
                    </solid-ui-button>
                    <solid-ui-button
                        ?disabled=${!this.issuerInputValue || this.submitting}
                        ?loading=${this.submitting}
                        type="submit"
                    >
                        Login
                    </solid-ui-button>
                </solid-ui-dialog-footer>
            </form>
        </solid-ui-dialog>
    `;
	}
	onIssuerInputChange(e) {
		this.issuerInputValue = String(e.target.value);
	}
	async onSubmit(e) {
		if (e.preventDefault(), this.failed = !1, this.issuerInputValue) {
			this.submitting = !0;
			try {
				await this.auth.login(this.issuerInputValue);
			} catch (e) {
				console.error(e), this.failed = !0;
			} finally {
				this.submitting = !1;
			}
		}
	}
}, {e: [te, I, R, B, H, W, M], c: [$, N]} = function(e, t, n, r, c, _) {
	function o(e, t, n) {
		return function(r, c) {
			return n && n(r), e[t].call(r, c);
		};
	}
	function s(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function i(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function u(e, t, n, r, c, _, s, u, v, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, a = t[0], l = t[3], y = !u;
		if (!y) {
			n || Array.isArray(a) || (a = [a]);
			var b = {}, x = [], S = c === 3 ? "get" : c === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: Q(function() {
					return l(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = l, f || Q(b[S], r, c === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = a.length - 1; w >= 0; w -= n ? 2 : 1) {
			var T = a[w], E = n ? a[w - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][c],
				name: r,
				metadata: _,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					i(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = i(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = v, O.private = d, d ? c === 2 ? k = function(e) {
						return h(e), b.value;
					} : (c < 4 && (k = o(b, "get", h)), c !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (c < 2 || c === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (g = i(C.get, "accessor.get")) && (b.get = g), (g = i(C.set, "accessor.set")) && (b.set = g), (g = i(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else i(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && u.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? p ? u.push(o(b, "get"), o(b, "set")) : u.push(c === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function v(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = _[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var c, _, o = [], i = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, v = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, a = 16 & m, l = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + l;
				if (!y && !g) {
					var x = v.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					v.set(b, !(m > 2) || m);
				}
				u(l ? e : e.prototype, p, a, g ? "#" + h : ne(h), m, r, l ? _ ||= [] : c ||= [], o, l, g, y, m === 1, l && g ? i : n);
			}
		}
		return d(c), d(_), o;
	}(e, t, c, f);
	return n.length || v(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [v(u(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(T, [
	[
		ee,
		1,
		"issuerUrl"
	],
	[
		F,
		1,
		"issuerInputValue"
	],
	[
		L,
		1,
		"failed"
	],
	[
		z,
		1,
		"submitting"
	],
	[
		V,
		1,
		"auth"
	],
	[
		U,
		1,
		"dialog"
	]
], P, 0, void 0, C), T), w = class extends ie {
	constructor() {
		super($), Z(this, "styles", S), N();
	}
}, Z(w, G, void 0), w)();
// src/components/login-modal/index.ts
var ae = $, 
// src/lib/auth/SolidAuth.ts
oe = "https://solidproject.org/get_a_pod", se = class {
	_initialized = !1;
	profileLoaded = !1;
	listeners = [];
	constructor(e = oe) {
		this.signupUrl = e;
	}
	async initialize() {
		f.events.on("sessionRestore", () => {
			s.store.updater.flagAuthorizationMetadata();
		}), _(f.events, () => {
			f.info?.isLoggedIn && window.location.reload();
		}), await p.checkUser(), this._initialized = !0, this.listeners.forEach((e) => e());
	}
	async loadProfile() {
		!this.profileLoaded && this.account && (this.profileLoaded = !0, await s.profile.loadMe(), this.listeners.forEach((e) => e()));
	}
	get initialized() {
		return this._initialized;
	}
	get account() {
		let e = f.webId ?? f.info?.webId;
		return !(f.isActive ?? f.info?.isLoggedIn ?? !!e) || !e ? null : new l(e, function(e) {
			let t = s.store, n = t.sym(e), r = t.any(n, d.sioc("avatar")) || t.any(n, d.foaf("img")) || t.any(n, d.vcard("logo")) || t.any(n, d.vcard("hasPhoto")) || t.any(n, d.vcard("photo")) || t.any(n, d.foaf("depiction"));
			return r ? r.value : void 0;
		}(e));
	}
	async login(e) {
		if (!e) {
			h(ae);
			return;
		}
		s.store.updater.flagAuthorizationMetadata();
		let t = new URL(window.location.href).hash;
		t && window.localStorage.setItem("preLoginRedirectHash", t), window.localStorage.setItem("loginIssuer", e);
		let n = new URL(window.location.href);
		n.hash = "", await f.login(e, n.href);
	}
	async signup() {
		window.open(this.signupUrl, "_blank", "noopener,noreferrer");
	}
	async logout() {
		await f.logout();
	}
	onSessionUpdated(e) {
		let t = f, n = () => {
			e();
		};
		return this.listeners.push(n), typeof t.addEventListener == "function" ? t.addEventListener("sessionStateChange", n) : (f.events.on("login", n), f.events.on("logout", n), f.events.on("sessionRestore", n)), () => {
			this.listeners = this.listeners.filter((e) => e !== n), typeof t.removeEventListener == "function" ? t.removeEventListener("sessionStateChange", n) : (f.events.off("login", n), f.events.off("logout", n), f.events.off("sessionRestore", n));
		};
	}
};
export { b as a, l as c, $ as i, a as l, se as n, x as o, ae as r, y as s, oe as t };

//# sourceMappingURL=auth-B6b1TbiE.js.map