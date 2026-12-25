import { S as e, c as t, i as n, o as r, p, u } from "./components-CDI_-Q0w.js";
// ~icons/svg-spinners/180-ring
var o = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"currentColor\" d=\"M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z\"><animateTransform attributeName=\"transform\" dur=\"0.75s\" repeatCount=\"indefinite\" type=\"rotate\" values=\"0 12 12;360 12 12\"/></path></svg>";
	}
};
customElements.get("icon-svg-spinners-180-ring") || customElements.define("icon-svg-spinners-180-ring", o);
// src/components/button/Button.styles.css
var s = p`:host{--text-color:var(--solid-ui-color-white);--border-color:var(--solid-ui-color-primary);--background-color:var(--solid-ui-color-primary);--hover-text-color:var(--text-color);--hover-border-color:var(--solid-ui-color-tertiary);--hover-background-color:var(--solid-ui-color-tertiary);display:inline-flex;& button{font-size:var(--solid-ui-font-size-md);color:var(--text-color);background:var(--background-color);border:1px solid var(--border-color);border-radius:5px;flex:1;justify-content:center;align-items:center;gap:5px;padding:7px 12px;font-weight:600;display:flex;position:relative;&:disabled{opacity:.5;cursor:not-allowed}&:hover:not(:disabled){color:var(--hover-text-color);background:var(--hover-background-color);border-color:var(--hover-border-color)}&:focus-visible{outline:var(--focus-indicator-width,2px) solid var(--color-primary,var(--solid-ui-color-primary,#7c4dff));outline-offset:2px}& icon-svg-spinners-180-ring,& ::slotted([slot=left-icon]),& ::slotted([slot=right-icon]){width:var(--solid-ui-font-size-md);height:var(--solid-ui-font-size-md)}&:after{content:\"\";width:var(--solid-ui-clickable-area);height:var(--solid-ui-clickable-area);position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}}}:host([data-has-icon-slot]) button{padding:4px;& ::slotted([slot=icon]){width:var(--solid-ui-font-size-2xl);height:var(--solid-ui-font-size-2xl)}}:host([variant=secondary]) button{--text-color:var(--solid-ui-color-gray-800);--border-color:var(--solid-ui-color-slate-400);--background-color:var(--solid-ui-color-white);--hover-text-color:var(--solid-ui-color-white);--hover-background-color:var(--solid-ui-color-tertiary);--hover-border-color:var(--solid-ui-color-tertiary)}:host([variant=tertiary]) button{--text-color:var(--solid-ui-color-primary);--border-color:transparent;--background-color:transparent;--hover-text-color:var(--solid-ui-color-tertiary);--hover-border-color:var(--solid-ui-color-tertiary);--hover-background-color:transparent;border-width:0 0 1px;border-radius:0;padding:0}:host([variant=outline]) button{--text-color:currentColor;--border-color:currentColor;--background-color:transparent;--hover-text-color:currentColor;--hover-border-color:currentColor;--hover-background-color:color-mix(in srgb, currentColor 25%, transparent)}:host([variant=ghost]) button{--text-color:currentColor;--border-color:transparent;--background-color:transparent;--hover-text-color:currentColor;--hover-border-color:transparent;--hover-background-color:var(--solid-ui-color-primary-hover)}`, 
// src/components/button/Button.ts
c, l, a, d, f, i, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function M(e, t, n) {
	return e.set(P(e, t), n), n;
}
function N(e, t) {
	return e.get(P(e, t));
}
function P(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function F(e, t, n) {
	return (t = I(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function I(e) {
	var t = L(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function L(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, p = L.call, u = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = u ? 1 : 2; o--;) if ((u || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = u ? p.call(n, e, t || "default") : p.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(u ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function R(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function z(e) {
	return e;
}
var B = [
	"primary",
	"secondary",
	"tertiary",
	"outline",
	"ghost"
];
v = [e("solid-ui-button")];
var V;
new (k = (d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), i = /*#__PURE__*/ new WeakMap(), m = /*#__PURE__*/ new WeakMap(), h = /*#__PURE__*/ new WeakMap(), A = (y = n({
	type: String,
	reflect: !0
}), x = n({
	type: String,
	reflect: !0
}), C = n({ type: Boolean }), T = n({ type: Boolean }), D = n({ attribute: "aria-label" }), "variant"), a = class extends (c = r) {
	constructor(...e) {
		super(...e), j(this, d, (g(this), b(this, "primary"))), j(this, f, S(this, "button")), j(this, i, w(this, void 0)), j(this, m, E(this, !1)), j(this, h, O(this, ""));
	}
	get [A]() {
		return N(d, this);
	}
	set variant(e) {
		M(d, this, e);
	}
	get type() {
		return N(f, this);
	}
	set type(e) {
		M(f, this, e);
	}
	get disabled() {
		return N(i, this);
	}
	set disabled(e) {
		M(i, this, e);
	}
	get loading() {
		return N(m, this);
	}
	set loading(e) {
		M(m, this, e);
	}
	get ariaLabel() {
		return N(h, this);
	}
	set ariaLabel(e) {
		M(h, this, e);
	}
	render() {
		let e = this.disabled ?? this.loading;
		return u`
        <button
            type=${this.type}
            ?disabled=${e}
            aria-label=${this.ariaLabel || t}
            @click=${this.onClick}
        >
            ${this.loading ? u`<icon-svg-spinners-180-ring></icon-svg-spinners-180-ring>` : t}
            <slot name="left-icon"></slot>
            <slot @slotchange=${this.onIconSlotChange} name="icon"></slot>
            <slot></slot>
            <slot name="right-icon"></slot>
        </button>
    `;
	}
	onIconSlotChange(e) {
		let t = e.target;
		this.toggleAttribute("data-has-icon-slot", t.assignedElements().length > 0);
	}
	onClick() {
		switch (this.type) {
			case "submit":
				this.getInternals().form?.requestSubmit();
				break;
			case "reset": this.getInternals().form?.reset();
		}
	}
}, {e: [b, S, w, E, O, g], c: [V, _]} = function(e, t, n, r, p, u) {
	function o(e, t, n) {
		return function(r, p) {
			return n && n(r), e[t].call(r, p);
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
	function l(e, t, n, r, p, u, s, l, a, d, f, i, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = p === 3 ? "get" : p === 4 || i ? "set" : "value";
			d ? (f || i ? b = {
				get: R(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || R(b[S], r, p === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				][p],
				name: r,
				metadata: u,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), s.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = c(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = a, O.private = d, d ? p === 2 ? k = function(e) {
						return h(e), b.value;
					} : (p < 4 && (k = o(b, "get", h)), p !== 3 && (A = o(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (p < 2 || p === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = T.call(E, i ? {
						get: b.get,
						set: b.set
					} : b[S], O), i) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || i) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (d ? i ? l.push(o(b, "get"), o(b, "set")) : l.push(p === 2 ? b[S] : o.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function a(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = u[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), i = function(e, t, n, r) {
		var p, u, o = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, a = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var i = t[f];
			if (Array.isArray(i)) {
				var m = i[1], h = i[2], g = i.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = a.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					a.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, i, _, g ? "#" + h : I(h), m, r, v ? u ||= [] : p ||= [], o, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(p), d(u), o;
	}(e, t, p, f);
	return n.length || a(e, f), {
		e: i,
		get c() {
			var t = [];
			return n.length && [a(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(a, [
	[
		y,
		1,
		"variant"
	],
	[
		x,
		1,
		"type"
	],
	[
		C,
		1,
		"disabled"
	],
	[
		T,
		1,
		"loading"
	],
	[
		D,
		1,
		"ariaLabel"
	]
], v, 0, void 0, c), a), l = class extends z {
	constructor() {
		super(V), F(this, "styles", s), F(this, "formAssociated", !0), _();
	}
}, F(l, k, void 0), l)();
// src/components/button/index.ts
var H = V;
export { B as n, V as r, H as t };

//# sourceMappingURL=button-CQkfLmnh.js.map