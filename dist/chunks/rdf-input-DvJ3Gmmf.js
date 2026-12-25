import { S as e, _ as t, g, i as n, o as i, r, u, v } from "./components-CDI_-Q0w.js";
import { t as c } from "./ns-KgEx267v.js";
import { T, w, z } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { t as f, u as p } from "./style-qNI_xj4o.js";
import "./input-DDwx249p.js";
// src/lib/forms/rdfFormsHelper.ts
async function m(e, t) {
	let n = w(t);
	return e.holds(void 0, void 0, void 0, n) && e.removeStatements(e.statementsMatching(void 0, void 0, void 0, n)), await e.fetcher.load(t, {
		force: !0,
		clearPreviousData: !0
	});
}
function h(e, t) {
	let n = t.map((t) => {
		let n = e.any(t, c.ui("sequence")), r = n ? Number(n.value) : 9999;
		return [Number.isNaN(r) ? 9999 : r, t];
	});
	return n.sort((e, t) => e[0] - t[0]), n.map((e) => e[1]);
}
function a(e, t) {
	let n = e.findTypeURIs(t), r = e.bottomTypeURIs(n), i = [];
	for (let e in r) i.push(e);
	return i[0];
}
function _(e, t) {
	let n = t.split("#")[0], r = t.includes("#") ? t.split("#")[1] : null;
	if (r) {
		let t = w(n + "#" + r);
		if (e.holds(t, c.rdf("type"), c.ui("Form"))) return t;
	}
	return e.each(null, c.rdf("type"), c.ui("Form")).find((e) => e.termType === "NamedNode") || null;
}
// src/lib/forms/fieldParams.ts
var s = {
	[c.ui("ColorField").uri]: {
		size: 9,
		type: "color",
		style: "height: 3em;",
		dt: "color",
		pattern: /^\s*#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]([0-9a-f][0-9a-f])?\s*$/
	},
	[c.ui("DateField").uri]: {
		size: 20,
		type: "date",
		dt: "date",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?Z?\s*$/
	},
	[c.ui("DateTimeField").uri]: {
		size: 20,
		type: "datetime-local",
		dt: "dateTime",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?(T[0-2][0-9]:[0-5][0-9](:[0-5][0-9])?)?Z?\s*$/
	},
	[c.ui("TimeField").uri]: {
		size: 10,
		type: "time",
		dt: "time",
		pattern: /^\s*([0-2]?[0-9]:[0-5][0-9](:[0-5][0-9])?)\s*$/
	},
	[c.ui("IntegerField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "integer",
		pattern: /^\s*-?[0-9]+\s*$/
	},
	[c.ui("DecimalField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "decimal",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?\s*$/
	},
	[c.ui("FloatField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "float",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?((e|E)-?[0-9]*)?\s*$/
	},
	[c.ui("SingleLineTextField").uri]: {},
	[c.ui("NamedNodeURIField").uri]: { namedNode: !0 },
	[c.ui("TextField").uri]: {},
	[c.ui("PhoneField").uri]: {
		size: 20,
		defaultInputValue: "tel:",
		pattern: /^\+?[\d-]+[\d]*$/
	},
	[c.ui("EmailField").uri]: {
		size: 30,
		defaultInputValue: "mailto:",
		pattern: /^\s*.*@.*\..*\s*$/
	},
	[c.ui("Group").uri]: { style: f.formGroupStyle },
	[c.ui("Comment").uri]: {
		element: "p",
		style: f.commentStyle
	},
	[c.ui("Heading").uri]: {
		element: "h3",
		style: f.formHeadingStyle
	}
}, 
// src/lib/forms/store/StoreContext.ts
y = new class {
	get store() {
		throw Error("Cannot use RDF forms without a store");
	}
}(), b = v(Symbol("storeContext")), 
// src/components/rdf-input/RDFInput.ts
x, S, C, o, l, E, D, O, k, A, j, M, N, P, F, I, L, R;
function d(e, t, n) {
	return (t = W(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function B(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function V(e, t, n) {
	return e.set(U(e, t), n), n;
}
function H(e, t) {
	return e.get(U(e, t));
}
function U(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function W(e) {
	var t = G(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function G(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = G.call, g = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, u = g ? 1 : 2; u--;) if ((g || typeof (n = t === "string" == !u ? e.valueOf : e.toString) == "function") && (typeof (r = g ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(g ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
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
l = [e("solid-ui-rdf-input")];
var q, J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap(), X = /*#__PURE__*/ new WeakMap(), Z = /*#__PURE__*/ new WeakMap(), Q = /*#__PURE__*/ new WeakMap(), $ = /*#__PURE__*/ new WeakMap();
R = (E = t({
	context: b,
	subscribe: !0
}), O = n({
	attribute: !1,
	type: Object
}), A = n({
	attribute: !1,
	type: Object
}), M = n({ type: Number }), P = r(), I = n({
	type: Boolean,
	reflect: !0
}), "storeContext"), S = class extends (x = i) {
	get [R]() {
		return H(J, this);
	}
	set storeContext(e) {
		V(J, this, e);
	}
	get formSubject() {
		return H(Y, this);
	}
	set formSubject(e) {
		V(Y, this, e);
	}
	get dataSubject() {
		return H(X, this);
	}
	set dataSubject(e) {
		V(X, this, e);
	}
	get storeVersion() {
		return H(Z, this);
	}
	set storeVersion(e) {
		V(Z, this, e);
	}
	get localInputValue() {
		return H(Q, this);
	}
	set localInputValue(e) {
		V(Q, this, e);
	}
	get readonly() {
		return H($, this);
	}
	set readonly(e) {
		V($, this, e);
	}
	constructor() {
		super(), B(this, J, (C(this), D(this, y))), B(this, Y, k(this, null)), B(this, X, j(this, null)), B(this, Z, N(this, 0)), B(this, Q, F(this, null)), d(this, "_updateInFlight", !1), d(this, "_pendingUpdateValue", null), B(this, $, L(this, !0)), this.id = g();
	}
	render() {
		let e = this.getDocument(this.formSubject), t = this.getFormProperty(this.formSubject, c.ui("property"), e), n = this.getInputLabel(this.formSubject, t, e), r = this.getReadOnly(this.readonly, this.formSubject, e), i = this.formSubject ? a(this.storeContext.store, this.formSubject) : void 0, g = i ? s[i] ?? {} : {}, v = g.type ?? "text", T = this.getSelectedTerm(this.dataSubject, t, this.formSubject, g), w = r ? "" : this.defaultInputValue(g), z = this._updateInFlight || this._pendingUpdateValue !== null ? this.localInputValue ?? "" : this.termToInputValue(T);
		return u`
      <solid-ui-input
        label="${n}"
        name="name-${this.id}"
        .value=${z}
        .placeholder=${w}
        type="${v}"
        ?readonly=${r}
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
		let r = this.storeContext.store.any(e, c.ui("label"), null, n), i = t ? p(t, !0) : "";
		return r ? r.value : i;
	}
	getReadOnly(e, t, n) {
		return t && e === !1 ? !!this.storeContext.store.anyJS(t, c.ui("suppressEmptyUneditable"), null, n) : e;
	}
	getSelectedTerm(e, t, n, r) {
		let i = n ? this.storeContext.store.any(n, c.ui("default")) : void 0;
		return !t || !e ? i : this.storeContext.store.any(e, t) || i;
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
		let t = this.getFormProperty(this.formSubject, c.ui("property"), this.getDocument(this.formSubject));
		if (!t || !this.dataSubject) {
			this._updateInFlight = !1, this.localInputValue = "";
			return;
		}
		let n = this.getDocument(this.dataSubject);
		if (n && this.storeContext.store.updater?.editable(n) === !1) {
			this._updateInFlight = !1;
			return;
		}
		let r = this.storeContext.store.statementsMatching(this.dataSubject, t), i = [];
		if (e) {
			let n, g = this.formSubject ? a(this.storeContext.store, this.formSubject) : void 0, u = g ? s[g] ?? {} : {};
			u.namedNode ? n = this.storeContext.store.sym(e) : u.defaultInputValue ? (n = encodeURIComponent(e.replace(/ /g, "")), n = this.storeContext.store.sym(u.defaultInputValue + n)) : n = u.dt ? new z(e.trim(), void 0, c.xsd(u.dt)) : new z(e), (i = r.map((e) => T(e.subject, e.predicate, n, e.why))).length === 0 && (i = [T(this.dataSubject, t, n, this.getDocument(this.dataSubject))]);
		}
		try {
			await this.storeContext.store.updater.updateMany(r, i), this.storeVersion += 1;
		} catch (e) {
			console.error("RDFInput update failed", e);
		} finally {
			this._updateInFlight = !1;
		}
		this._pendingUpdateValue !== null && await this.runPendingUpdate();
	}
}, {e: [D, k, j, N, F, L, C], c: [q, o]} = function(e, t, n, r, i, g) {
	function u(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function v(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function c(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function T(e, t, n, r, i, g, v, T, w, z, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var a, _ = t[0], s = t[3], y = !T;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			z ? (f || p ? b = {
				get: K(function() {
					return s(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = s, f || K(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, o = _.length - 1; o >= 0; o -= n ? 2 : 1) {
			var l = _[o], E = n ? _[o - 1] : void 0, D = {}, O = {
				kind: [
					"field",
					"accessor",
					"method",
					"getter",
					"setter",
					"class"
				][i],
				name: r,
				metadata: g,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					c(t, "An initializer", "be", !0), v.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (a = c(l.call(E, C, O), "class decorators", "return")) && (C = a);
				else {
					var k, A;
					O.static = w, O.private = z, z ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = u(b, "get", h)), i !== 3 && (A = u(b, "set", h))) : (k = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (A = function(e, t) {
						e[r] = t;
					}));
					var j = O.access = { has: z ? m.bind() : function(e) {
						return r in e;
					} };
					if (k && (j.get = k), A && (j.set = A), C = l.call(E, p ? {
						get: b.get,
						set: b.set
					} : b[S], O), p) {
						if (typeof C == "object" && C) (a = c(C.get, "accessor.get")) && (b.get = a), (a = c(C.set, "accessor.set")) && (b.set = a), (a = c(C.init, "accessor.init")) && x.push(a);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (f || p) && T.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), f || y || (z ? p ? T.push(u(b, "get"), u(b, "set")) : T.push(i === 2 ? b[S] : u.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function w(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var z = g[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(z ?? null), p = function(e, t, n, r) {
		var i, g, u = [], c = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, w = /* @__PURE__ */ new Map();
		function z(e) {
			e && u.push(v.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], a = p.length > 3, _ = 16 & m, s = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + s;
				if (!y && !a) {
					var x = w.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					w.set(b, !(m > 2) || m);
				}
				T(s ? e : e.prototype, p, _, a ? "#" + h : W(h), m, r, s ? g ||= [] : i ||= [], u, s, a, y, m === 1, s && a ? c : n);
			}
		}
		return z(i), z(g), u;
	}(e, t, i, f);
	return n.length || w(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [w(T(e, [n], r, e.name, 5, f, t), f), v.bind(null, t, e)];
		}
	};
}(S, [
	[
		E,
		1,
		"storeContext"
	],
	[
		O,
		1,
		"formSubject"
	],
	[
		A,
		1,
		"dataSubject"
	],
	[
		M,
		1,
		"storeVersion"
	],
	[
		P,
		1,
		"localInputValue"
	],
	[
		I,
		1,
		"readonly"
	]
], l, 0, void 0, x), o();
// src/components/rdf-input/index.ts
var ee = q;
export { m as a, b as i, q as n, _ as o, y as r, h as s, ee as t };

//# sourceMappingURL=rdf-input-DvJ3Gmmf.js.map