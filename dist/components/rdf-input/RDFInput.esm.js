import { property as e, state as t } from "lit/decorators.js";
import { html as n } from "lit/html.js";
import r from "../../lib/ns.esm.js";
import { label as i } from "../../utils/label.esm.js";
import "../../lib/components/index.esm.js";
import { generateId as a } from "../../lib/components/ids.esm.js";
import { customElement as o } from "../../lib/components/decorators.esm.js";
import s from "../../lib/components/web-component/WebComponent.esm.js";
import { Literal as c, st as l } from "rdflib";
import "../../utils/index.esm.js";
import { mostSpecificClassURI as u } from "../../lib/forms/rdfFormsHelper.esm.js";
import { fieldParams as d } from "../../lib/forms/fieldParams.esm.js";
import { DEFAULT_STORE as f, storeContext as p } from "../../lib/forms/store/StoreContext.esm.js";
import { consume as m } from "@lit/context";
import "../input/index.esm.js";
// src/components/rdf-input/RDFInput.ts
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N(e, t, n) {
	return (t = B(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function P(e, t, n) {
	F(e, t), t.set(e, n);
}
function F(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function I(e, t, n) {
	return e.set(R(e, t), n), n;
}
function L(e, t) {
	return e.get(R(e, t));
}
function R(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function z(e, t, n, r, i, a) {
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
				get: H(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || H(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return U(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : B(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}
function B(e) {
	var t = V(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function V(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = V.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function H(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function U(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
y = [o("solid-ui-rdf-input")];
var W, G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap(), X = /*#__PURE__*/ new WeakMap();
M = (b = m({
	context: p,
	subscribe: !0
}), S = e({
	attribute: !1,
	type: Object
}), w = e({
	attribute: !1,
	type: Object
}), E = e({ type: Number }), O = t(), A = e({
	type: Boolean,
	reflect: !0
}), "storeContext"), g = class extends (h = s) {
	get [M]() {
		return L(G, this);
	}
	set storeContext(e) {
		I(G, this, e);
	}
	get formSubject() {
		return L(K, this);
	}
	set formSubject(e) {
		I(K, this, e);
	}
	get dataSubject() {
		return L(q, this);
	}
	set dataSubject(e) {
		I(q, this, e);
	}
	get storeVersion() {
		return L(J, this);
	}
	set storeVersion(e) {
		I(J, this, e);
	}
	get localInputValue() {
		return L(Y, this);
	}
	set localInputValue(e) {
		I(Y, this, e);
	}
	get readonly() {
		return L(X, this);
	}
	set readonly(e) {
		I(X, this, e);
	}
	constructor() {
		super(), P(this, G, (_(this), x(this, f))), P(this, K, C(this, null)), P(this, q, T(this, null)), P(this, J, D(this, 0)), P(this, Y, k(this, null)), N(this, "_updateInFlight", !1), N(this, "_pendingUpdateValue", null), P(this, X, j(this, !0)), this.id = a();
	}
	render() {
		let e = this.getDocument(this.formSubject), t = this.getFormProperty(this.formSubject, r.ui("property"), e), i = this.getInputLabel(this.formSubject, t, e), a = this.getReadOnly(this.readonly, this.formSubject, e), o = this.formSubject ? u(this.storeContext.store, this.formSubject) : void 0, s = o ? d[o] ?? {} : {}, c = s.type ?? "text", l = this.getSelectedTerm(this.dataSubject, t, this.formSubject, s), f = a ? "" : this.defaultInputValue(s), p = this._updateInFlight || this._pendingUpdateValue !== null ? this.localInputValue ?? "" : this.termToInputValue(l);
		return n`
      <solid-ui-input
        label="${i}"
        name="name-${this.id}"
        .value=${p}
        .placeholder=${f}
        type="${c}"
        ?readonly=${a}
        @input=${this.updateData}
      ></solid-ui-input>`;
	}
	getDocument(e) {
		return e?.doc ? e.doc() : void 0;
	}
	getFormProperty(e, t, n) {
		if (e) return this.storeContext.store.any(e, t, null, n);
	}
	getInputLabel(e, t, n) {
		if (!e) return "";
		let a = this.storeContext.store.any(e, r.ui("label"), null, n), o = t ? i(t, !0) : "";
		return a ? a.value : o;
	}
	getReadOnly(e, t, n) {
		return t && e === !1 ? !!this.storeContext.store.anyJS(t, r.ui("suppressEmptyUneditable"), null, n) : e;
	}
	getSelectedTerm(e, t, n, i) {
		let a = n ? this.storeContext.store.any(n, r.ui("default")) : void 0;
		return !t || !e ? a : this.storeContext.store.any(e, t) || a;
	}
	termToInputValue(e) {
		if (!e || !("value" in e) || !e.value) return "";
		try {
			return decodeURIComponent(e.value);
		} catch {
			return String(e.value);
		}
	}
	defaultInputValue(e = {}) {
		return (e.defaultInputValue ?? "").replace(/ /g, "");
	}
	async updateData(e) {
		let t = e.target.value;
		this.localInputValue = t, this._pendingUpdateValue = t, this._updateInFlight || await this.runPendingUpdate();
	}
	async runPendingUpdate() {
		if (this._pendingUpdateValue === null) return;
		let e = this._pendingUpdateValue;
		this._pendingUpdateValue = null, this._updateInFlight = !0;
		let t = this.getFormProperty(this.formSubject, r.ui("property"), this.getDocument(this.formSubject));
		if (!t || !this.dataSubject) {
			this._updateInFlight = !1, this.localInputValue = "";
			return;
		}
		let n = this.getDocument(this.dataSubject);
		if (n && this.storeContext.store.updater?.editable(n) === !1) {
			this._updateInFlight = !1;
			return;
		}
		let i = this.storeContext.store.statementsMatching(this.dataSubject, t), a = [];
		if (e) {
			let n, o = this.formSubject ? u(this.storeContext.store, this.formSubject) : void 0, s = o ? d[o] ?? {} : {};
			s.namedNode ? n = this.storeContext.store.sym(e) : s.defaultInputValue ? (n = encodeURIComponent(e.replace(/ /g, "")), n = this.storeContext.store.sym(s.defaultInputValue + n)) : n = s.dt ? new c(e.trim(), void 0, r.xsd(s.dt)) : new c(e), a = i.map((e) => l(e.subject, e.predicate, n, e.why)), a.length === 0 && (a = [l(this.dataSubject, t, n, this.getDocument(this.dataSubject))]);
		}
		try {
			await this.storeContext.store.updater.updateMany(i, a), this.storeVersion += 1;
		} catch (e) {
			console.error("RDFInput update failed", e);
		} finally {
			this._updateInFlight = !1;
		}
		this._pendingUpdateValue !== null && await this.runPendingUpdate();
	}
}, {e: [x, C, T, D, k, j, _], c: [W, v]} = z(g, [
	[
		b,
		1,
		"storeContext"
	],
	[
		S,
		1,
		"formSubject"
	],
	[
		w,
		1,
		"dataSubject"
	],
	[
		E,
		1,
		"storeVersion"
	],
	[
		O,
		1,
		"localInputValue"
	],
	[
		A,
		1,
		"readonly"
	]
], y, 0, void 0, h), v();
export { W as default };

//# sourceMappingURL=RDFInput.esm.js.map