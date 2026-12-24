import { customElement as e } from "../../lib/components/decorators.esm.js";
import l from "../../lib/components/form-control-component/FormControlComponent.esm.js";
import { html as s } from "lit";
import { property as t } from "lit/decorators.js";
import "../../lib/components/index.esm.js";
import { showDialog as i } from "../../lib/dialogs/helpers.esm.js";
import "../../lib/dialogs/index.esm.js";
import a from "../photo-capture-modal/index.esm.js";
// src/components/photo-capture/PhotoCapture.ts
var o, n, c, r, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function z(e, t, n) {
	return e.set(ee(e, t), n), n;
}
function B(e, t) {
	return e.get(ee(e, t));
}
function ee(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function te(e) {
	var t = ne(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ne(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ne.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function re(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
u = [e("solid-ui-photo-capture")];
var ie, V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap(), X = /*#__PURE__*/ new WeakMap(), Z = /*#__PURE__*/ new WeakMap(), Q = /*#__PURE__*/ new WeakMap(), $ = /*#__PURE__*/ new WeakMap();
L = (d = t({
	type: String,
	reflect: !0
}), p = t({
	type: String,
	reflect: !0
}), h = t({
	type: String,
	attribute: "capture-label",
	reflect: !0
}), _ = t({
	type: String,
	attribute: "confirm-label",
	reflect: !0
}), y = t({
	type: String,
	attribute: "retake-label",
	reflect: !0
}), x = t({
	type: String,
	attribute: "cancel-label",
	reflect: !0
}), C = t({
	type: String,
	attribute: "facing-mode",
	reflect: !0
}), T = t({
	type: String,
	reflect: !0
}), D = t({
	type: String,
	attribute: "capture-format",
	reflect: !0
}), k = t({
	type: Number,
	attribute: "capture-quality"
}), j = t({
	type: Boolean,
	attribute: "show-cancel-button",
	reflect: !0
}), N = t({
	type: String,
	attribute: "file-name-prefix",
	reflect: !0
}), F = t({ attribute: !1 }), "label"), n = class extends (o = l) {
	constructor(...e) {
		super(...e), R(this, V, (c(this), f(this, "Take Photo"))), R(this, H, m(this, "Take a photo")), R(this, U, g(this, "Take Photo")), R(this, W, v(this, "Use Photo")), R(this, G, b(this, "Retake")), R(this, K, S(this, "Cancel")), R(this, q, w(this, "user")), R(this, J, E(this, "")), R(this, Y, O(this, "image/png")), R(this, X, A(this, void 0)), R(this, Z, M(this, !0)), R(this, Q, P(this, "")), R(this, $, I(this, void 0)), function(e, t, n) {
			return (t = te(t)) in e ? Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = n, e;
		}(this, "controlElement", null);
	}
	get [L]() {
		return B(V, this);
	}
	set label(e) {
		z(V, this, e);
	}
	get heading() {
		return B(H, this);
	}
	set heading(e) {
		z(H, this, e);
	}
	get captureLabel() {
		return B(U, this);
	}
	set captureLabel(e) {
		z(U, this, e);
	}
	get confirmLabel() {
		return B(W, this);
	}
	set confirmLabel(e) {
		z(W, this, e);
	}
	get retakeLabel() {
		return B(G, this);
	}
	set retakeLabel(e) {
		z(G, this, e);
	}
	get cancelLabel() {
		return B(K, this);
	}
	set cancelLabel(e) {
		z(K, this, e);
	}
	get facingMode() {
		return B(q, this);
	}
	set facingMode(e) {
		z(q, this, e);
	}
	get constraints() {
		return B(J, this);
	}
	set constraints(e) {
		z(J, this, e);
	}
	get captureFormat() {
		return B(Y, this);
	}
	set captureFormat(e) {
		z(Y, this, e);
	}
	get captureQuality() {
		return B(X, this);
	}
	set captureQuality(e) {
		z(X, this, e);
	}
	get showCancelButton() {
		return B(Z, this);
	}
	set showCancelButton(e) {
		z(Z, this, e);
	}
	get fileNamePrefix() {
		return B(Q, this);
	}
	set fileNamePrefix(e) {
		z(Q, this, e);
	}
	get mediaConstraints() {
		return B($, this);
	}
	set mediaConstraints(e) {
		z($, this, e);
	}
	render() {
		return s`
        <slot name="trigger" @click=${this.onClick}>
            <solid-ui-button ?disabled="${this.disabled}">${this.label}</solid-ui-button>
        </slot>
    `;
	}
	onClick() {
		i(a, {
			props: {
				name: this.name,
				heading: this.heading,
				captureLabel: this.captureLabel,
				confirmLabel: this.confirmLabel,
				retakeLabel: this.retakeLabel,
				cancelLabel: this.cancelLabel,
				fileNamePrefix: this.fileNamePrefix,
				mediaConstraints: this.mediaConstraints,
				constraints: this.constraints,
				captureFormat: this.captureFormat,
				captureQuality: this.captureQuality,
				showCancelButton: this.showCancelButton,
				facingMode: this.facingMode
			},
			onClose: (e) => this.controlTrait.setValue(e ?? null)
		});
	}
}, {e: [f, m, g, v, b, S, w, E, O, A, M, P, I, c], c: [ie, r]} = function(e, t, n, r, i, a) {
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
				get: re(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || re(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : te(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(n, [
	[
		d,
		1,
		"label"
	],
	[
		p,
		1,
		"heading"
	],
	[
		h,
		1,
		"captureLabel"
	],
	[
		_,
		1,
		"confirmLabel"
	],
	[
		y,
		1,
		"retakeLabel"
	],
	[
		x,
		1,
		"cancelLabel"
	],
	[
		C,
		1,
		"facingMode"
	],
	[
		T,
		1,
		"constraints"
	],
	[
		D,
		1,
		"captureFormat"
	],
	[
		k,
		1,
		"captureQuality"
	],
	[
		j,
		1,
		"showCancelButton"
	],
	[
		N,
		1,
		"fileNamePrefix"
	],
	[
		F,
		1,
		"mediaConstraints"
	]
], u, 0, void 0, o), r();
export { ie as default };

//# sourceMappingURL=PhotoCapture.esm.js.map