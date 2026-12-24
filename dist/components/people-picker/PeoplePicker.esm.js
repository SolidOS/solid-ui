import "../../lib/components/index.esm.js";
import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import { html as n } from "lit";
import { property as r } from "lit/decorators.js";
import { solidLogicSingleton as i } from "solid-logic";
import { error as a } from "../../lib/debug.esm.js";
import "../combobox/index.esm.js";
import "../../_virtual/~icons/lucide/book-user.esm.js";
import "../../_virtual/~icons/lucide/user-round.esm.js";
import "../../_virtual/~icons/lucide/users.esm.js";
import o from "./PeoplePicker.styles.css.esm.js";
// src/components/people-picker/PeoplePicker.ts
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function B(e, t, n) {
	return e.set(H(e, t), n), n;
}
function V(e, t) {
	return e.get(H(e, t));
}
function H(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function U(e, t, n) {
	return (t = W(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function W(e) {
	var t = G(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function G(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = G.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function K(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function q(e) {
	return e;
}
b = [e("solid-ui-people-picker")];
var J;
new (L = (u = /*#__PURE__*/ new WeakMap(), d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), m = /*#__PURE__*/ new WeakMap(), h = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), R = (x = r({ attribute: !1 }), C = r({ attribute: !1 }), T = r({
	type: Number,
	attribute: "max-friend-distance"
}), D = r({ type: Boolean }), k = r({ type: String }), j = r({ type: String }), N = r({
	type: String,
	attribute: "selection-action"
}), F = r({ attribute: !1 }), "value"), l = class extends (s = t) {
	constructor(...e) {
		super(...e), z(this, u, (v(this), S(this, ""))), z(this, d, w(this, [])), z(this, f, E(this, 3)), z(this, p, O(this, !1)), z(this, m, A(this, "Search for people")), z(this, h, M(this, "Search people")), z(this, g, P(this, "none")), z(this, _, I(this, null)), U(this, "comboboxOptionsProvider", (e) => this.getOptions(e)), U(this, "latestInputValue", "");
	}
	get [R]() {
		return V(u, this);
	}
	set value(e) {
		B(u, this, e);
	}
	get directorySources() {
		return V(d, this);
	}
	set directorySources(e) {
		B(d, this, e);
	}
	get maxFriendDistance() {
		return V(f, this);
	}
	set maxFriendDistance(e) {
		B(f, this, e);
	}
	get disabled() {
		return V(p, this);
	}
	set disabled(e) {
		B(p, this, e);
	}
	get label() {
		return V(m, this);
	}
	set label(e) {
		B(m, this, e);
	}
	get placeholder() {
		return V(h, this);
	}
	set placeholder(e) {
		B(h, this, e);
	}
	get selectionAction() {
		return V(g, this);
	}
	set selectionAction(e) {
		B(g, this, e);
	}
	get optionsProvider() {
		return V(_, this);
	}
	set optionsProvider(e) {
		B(_, this, e);
	}
	async getOptions(e) {
		if (this.optionsProvider) return this.optionsProvider(e, { maxFriendDistance: this.maxFriendDistance });
		let t = [], n = (this.latestInputValue && this.latestInputValue.toLowerCase() === e.toLowerCase() ? this.latestInputValue : e).trim(), r = this.getTypedHttpUrl(n), a;
		if (r && t.push({
			label: r,
			value: r
		}), n.length < 2 || this.directorySources.length === 0) return t;
		try {
			a = await i.directory.search({
				query: n,
				sources: this.directorySources,
				maxFoafDistance: this.maxFriendDistance
			});
		} catch (e) {
			if (t.length > 0) return t;
			throw e;
		}
		return [...t, ...a.map((e) => this.directoryEntryToOption(e))];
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
		if (e.sources.includes("contacts") || e.sources.includes("groups")) return n`<icon-lucide-book-user></icon-lucide-book-user>`;
		if (e.sources.includes("friends")) return n`<icon-lucide-users></icon-lucide-users>`;
		if (e.sources.includes("catalog")) return n`<icon-lucide-user-round></icon-lucide-user-round>`;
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
				a(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(e)}`);
				return;
			}
			if (n.protocol !== "http:" && n.protocol !== "https:") {
				a(`PeoplePicker cannot open a selection that is not an HTTP(S) URL: ${String(e)}`);
				return;
			}
			window.open(n.href, "_blank", "noopener,noreferrer");
		}
	}
	render() {
		return n`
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
}, {e: [S, w, E, O, A, M, P, I, v], c: [J, y]} = function(e, t, n, r, i, a) {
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
				get: K(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || K(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : W(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(l, [
	[
		x,
		1,
		"value"
	],
	[
		C,
		1,
		"directorySources"
	],
	[
		T,
		1,
		"maxFriendDistance"
	],
	[
		D,
		1,
		"disabled"
	],
	[
		k,
		1,
		"label"
	],
	[
		j,
		1,
		"placeholder"
	],
	[
		N,
		1,
		"selectionAction"
	],
	[
		F,
		1,
		"optionsProvider"
	]
], b, 0, void 0, s), l), c = class extends q {
	constructor() {
		super(J), U(this, "styles", o), y();
	}
}, U(c, L, void 0), c)();
export { J as default };

//# sourceMappingURL=PeoplePicker.esm.js.map