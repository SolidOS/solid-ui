import { S as e, i as t, o as n, p as r, u as i } from "./components-DQNxlZo8.js";
import { t as a } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { t as o } from "./debug-DqaivJV4.js";
import "./combobox-COjr1d5D.js";
// ~icons/lucide/book-user
var s = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 13a3 3 0 1 0-6 0\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/></g></svg>";
	}
};
customElements.get("icon-lucide-book-user") || customElements.define("icon-lucide-book-user", s);
// ~icons/lucide/user-round
var c = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/></g></svg>";
	}
};
customElements.get("icon-lucide-user-round") || customElements.define("icon-lucide-user-round", c);
// ~icons/lucide/users
var l = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/></g></svg>";
	}
};
customElements.get("icon-lucide-users") || customElements.define("icon-lucide-users", l);
// src/components/people-picker/PeoplePicker.styles.css
var u = r`:host{display:block;& .people-picker__input{--solid-ui-input-border-color:var(--solid-ui-color-slate-200,#e2e8f0);--solid-ui-combobox-option-icon-size:13px;width:100%}}`, 
// src/components/people-picker/PeoplePicker.ts
d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function W(e, t, n) {
	return e.set(K(e, t), n), n;
}
function G(e, t) {
	return e.get(K(e, t));
}
function K(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function q(e, t, n) {
	return (t = J(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function J(e) {
	var t = Y(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Y(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Y.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function X(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function Z(e) {
	return e;
}
w = [e("solid-ui-people-picker")];
var Q;
new (V = (m = /*#__PURE__*/ new WeakMap(), h = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), H = (T = t({ attribute: !1 }), D = t({ attribute: !1 }), k = t({
	type: Number,
	attribute: "max-friend-distance"
}), j = t({ type: Boolean }), N = t({ type: String }), F = t({ type: String }), L = t({
	type: String,
	attribute: "selection-action"
}), z = t({ attribute: !1 }), "value"), p = class extends (d = n) {
	constructor(...e) {
		super(...e), U(this, m, (S(this), E(this, ""))), U(this, h, O(this, [])), U(this, g, A(this, 3)), U(this, _, M(this, !1)), U(this, v, P(this, "Search for people")), U(this, y, I(this, "Search people")), U(this, b, R(this, "none")), U(this, x, B(this, null)), q(this, "comboboxOptionsProvider", (e) => this.getOptions(e)), q(this, "latestInputValue", "");
	}
	get [H]() {
		return G(m, this);
	}
	set value(e) {
		W(m, this, e);
	}
	get directorySources() {
		return G(h, this);
	}
	set directorySources(e) {
		W(h, this, e);
	}
	get maxFriendDistance() {
		return G(g, this);
	}
	set maxFriendDistance(e) {
		W(g, this, e);
	}
	get disabled() {
		return G(_, this);
	}
	set disabled(e) {
		W(_, this, e);
	}
	get label() {
		return G(v, this);
	}
	set label(e) {
		W(v, this, e);
	}
	get placeholder() {
		return G(y, this);
	}
	set placeholder(e) {
		W(y, this, e);
	}
	get selectionAction() {
		return G(b, this);
	}
	set selectionAction(e) {
		W(b, this, e);
	}
	get optionsProvider() {
		return G(x, this);
	}
	set optionsProvider(e) {
		W(x, this, e);
	}
	async getOptions(e) {
		if (this.optionsProvider) return this.optionsProvider(e, { maxFriendDistance: this.maxFriendDistance });
		let t = [], n = (this.latestInputValue && this.latestInputValue.toLowerCase() === e.toLowerCase() ? this.latestInputValue : e).trim(), r = this.getTypedHttpUrl(n), i;
		if (r && t.push({
			label: r,
			value: r
		}), n.length < 2 || this.directorySources.length === 0) return t;
		try {
			i = await a.directory.search({
				query: n,
				sources: this.directorySources,
				maxFoafDistance: this.maxFriendDistance
			});
		} catch (e) {
			if (t.length > 0) return t;
			throw e;
		}
		return [...t, ...i.map((e) => this.directoryEntryToOption(e))];
	}
	getTypedHttpUrl(e) {
		if (e) try {
			let t = new URL(e);
			return t.protocol === "http:" || t.protocol === "https:" ? e : void 0;
		} catch {
			try {
				let t = new URL(`https://${e}`);
				return t.pathname === "/" && !t.search && !t.hash && !t.username && !t.password && (t.hostname.includes(".") || t.hostname.includes(":")) ? t.origin : void 0;
			} catch {}
		}
	}
	directoryEntryToOption(e) {
		return {
			label: e.label,
			value: e.uri,
			icon: this.directoryEntryOptionIcon(e),
			metadata: {
				relationshipLabel: e.relationshipLabel,
				sources: e.sources,
				subjectType: e.subjectType
			}
		};
	}
	directoryEntryOptionIcon(e) {
		if (e.sources.includes("contacts") || e.sources.includes("groups")) return i`<icon-lucide-book-user></icon-lucide-book-user>`;
		if (e.sources.includes("friends")) return i`<icon-lucide-users></icon-lucide-users>`;
		if (e.sources.includes("catalog")) return i`<icon-lucide-user-round></icon-lucide-user-round>`;
	}
	onInput(e) {
		let t = e.currentTarget, n = typeof t?.value == "string" ? t.value : "";
		this.latestInputValue = n, this.dispatchEvent(new CustomEvent("people-input", {
			detail: { value: n },
			bubbles: !0,
			composed: !0
		}));
	}
	onSelect(e) {
		let t = e.detail.option;
		if (this.dispatchEvent(new CustomEvent("person-selected", {
			detail: {
				...e.detail,
				metadata: t.metadata
			},
			bubbles: !0,
			composed: !0
		})), this.selectionAction === "open-profile") {
			let e = t.value, n;
			try {
				n = new URL(typeof e == "string" ? e : "");
			} catch {
				o(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(e)}`);
				return;
			}
			if (n.protocol !== "http:" && n.protocol !== "https:") {
				o(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(e)}`);
				return;
			}
			window.open(n.href, "_blank", "noopener,noreferrer");
		}
	}
	render() {
		return i`
      <solid-ui-combobox
        class="people-picker__input"
        .disabled=${this.disabled}
        label=${this.label}
        .srOnlyLabel=${!0}
        .value=${this.value}
        placeholder=${this.placeholder}
        .asyncOptionsProvider=${this.comboboxOptionsProvider}
        @input=${this.onInput}
        @change=${this.onSelect}
      ></solid-ui-combobox>
    `;
	}
}, {e: [E, O, A, M, P, I, R, B, S], c: [Q, C]} = function(e, t, n, r, i, a) {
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
				get: X(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || X(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : J(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(p, [
	[
		T,
		1,
		"value"
	],
	[
		D,
		1,
		"directorySources"
	],
	[
		k,
		1,
		"maxFriendDistance"
	],
	[
		j,
		1,
		"disabled"
	],
	[
		N,
		1,
		"label"
	],
	[
		F,
		1,
		"placeholder"
	],
	[
		L,
		1,
		"selectionAction"
	],
	[
		z,
		1,
		"optionsProvider"
	]
], w, 0, void 0, d), p), f = class extends Z {
	constructor() {
		super(Q), q(this, "styles", u), C();
	}
}, q(f, V, void 0), f)();
// src/components/people-picker/index.ts
var $ = Q;
export { Q as n, $ as t };

//# sourceMappingURL=people-picker-DvYAhJRB.js.map