import { S as e, c as t, i as n, p as r, r as i, t as a, u } from "./components-CDI_-Q0w.js";
import { t as s } from "./query-vH8svLrb.js";
import "./chevron-down-DJ8X-yF3.js";
// src/components/select/Select.styles.css
var c = r`:host{flex-direction:column;align-items:flex-start;gap:5px;display:inline-flex;& label{color:var(--solid-ui-color-gray-600);font-size:var(--solid-ui-font-size-sm);font-weight:400}& .input-wrapper{width:100%;position:relative;& select{appearance:none;border:1px solid var(--solid-ui-color-gray-400);width:100%;color:var(--solid-ui-color-gray-700);font-size:inherit;cursor:pointer;background:#fff;border-radius:5px;padding:10px 40px 10px 10px}& icon-lucide-chevron-down{color:var(--solid-ui-color-gray-500);width:var(--solid-ui-font-size-lg);height:var(--solid-ui-font-size-lg);pointer-events:none;position:absolute;top:50%;right:15px;transform:translateY(-50%)}}}`, 
// src/components/select/Select.ts
l, o, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function T(e, t, n) {
	return e.set(D(e, t), n), n;
}
function E(e, t) {
	return e.get(D(e, t));
}
function D(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function O(e, t, n) {
	return (t = k(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function k(e) {
	var t = A(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function A(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = A.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, u = a ? 1 : 2; u--;) if ((a || typeof (n = t === "string" == !u ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function j(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function M(e) {
	return e;
}
g = [e("solid-ui-select")];
var N;
new (S = (f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), C = (_ = n({ type: Array }), v = s("select"), b = i(), "options"), d = class extends (l = a) {
	constructor(...e) {
		super(...e), w(this, f, (m(this), y(this, null))), w(this, p, x(this, null));
	}
	set [C](e) {
		this._options = e;
	}
	get options() {
		if (this._options) return this._options;
		let e = this.querySelectorAll("solid-ui-select-option");
		return Array.from(e).map((e) => ({
			value: e.value,
			label: e.textContent
		}));
	}
	get controlElement() {
		return E(f, this);
	}
	set controlElement(e) {
		T(f, this, e);
	}
	get _options() {
		return E(p, this);
	}
	set _options(e) {
		T(p, this, e);
	}
	render() {
		let e = this.options.some((e) => {
			var t = e.value;
			return t == null || t === "";
		}) ? t : u`<option disabled value="" ?selected=${!this.value}>Select an option</option>`;
		return u`
      ${this.controlTrait.renderLabel()}

      <div class="input-wrapper">
        <select
          id="${this.controlTrait.controlId}"
          name=${this.name}
          ?required=${this.required}
          @change=${this.onChange}
        >
          ${e}
          ${this.options.map((e) => u`<option
                .value=${e.value}
                ?selected=${e.value === this.value}
              >
                ${e.label}
              </option>`)}
        </select>
        <icon-lucide-chevron-down></icon-lucide-chevron-down>
      </div>
    `;
	}
	onChange() {
		let e = this.controlElement?.value ?? null, t = this.options.find((t) => t.value === e);
		this.controlTrait.setValue(e), this.dispatchEvent(new CustomEvent("change", {
			bubbles: !0,
			composed: !0,
			detail: { option: t }
		}));
	}
}, {e: [y, x, m], c: [N, h]} = function(e, t, n, r, i, a) {
	function u(e, t, n) {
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
	function l(e, t, n, r, i, a, s, l, o, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: j(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || j(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
					O.static = o, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = u(b, "get", h)), i !== 3 && (A = u(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var M = O.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (M.get = k), A && (M.set = A), C = T.call(E, p ? {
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
		}), f || y || (d ? p ? l.push(u(b, "get"), u(b, "set")) : l.push(i === 2 ? b[S] : u.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function o(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, u = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, o = /* @__PURE__ */ new Map();
		function d(e) {
			e && u.push(s.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = o.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					o.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : k(h), m, r, v ? a ||= [] : i ||= [], u, v, g, y, m === 1, v && g ? c : n);
			}
		}
		return d(i), d(a), u;
	}(e, t, i, f);
	return n.length || o(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [o(l(e, [n], r, e.name, 5, f, t), f), s.bind(null, t, e)];
		}
	};
}(d, [
	[
		_,
		4,
		"options"
	],
	[
		v,
		1,
		"controlElement"
	],
	[
		b,
		1,
		"_options"
	]
], g, 0, void 0, l), d), o = class extends M {
	constructor() {
		super(N), O(this, "styles", c), h();
	}
}, O(o, S, void 0), o)();
// src/components/select/index.ts
var P = N;
export { N as n, P as t };

//# sourceMappingURL=select-Cdd-mPCa.js.map