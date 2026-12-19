import { property as e, state as t } from "lit/decorators.js";
import { html as n } from "lit/html.js";
import { consume as r } from "@lit/context";
import "../../lib/components/index.esm.js";
import { customElement as i } from "../../lib/components/decorators.esm.js";
import a from "../../lib/components/web-component/WebComponent.esm.js";
import o from "../../lib/ns.esm.js";
import { fetchData as s, findForm as c, sortBySequence as l } from "../../lib/forms/rdfFormsHelper.esm.js";
import { sym as u } from "rdflib";
import "../rdf-input/index.esm.js";
import { DEFAULT_STORE as d, storeContext as f } from "../../lib/forms/store/StoreContext.esm.js";
// src/components/rdf-form/RDFForm.ts
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function P(e, t, n) {
	return e.set(I(e, t), n), n;
}
function F(e, t) {
	return e.get(I(e, t));
}
function I(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function L(e) {
	var t = R(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function R(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = R.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function z(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
var B = {
	fromAttribute(e) {
		if (!e) return null;
		try {
			return new URL(e);
		} catch {
			return null;
		}
	},
	toAttribute(e) {
		return e || null;
	}
}, V = (e) => e?.href ?? "";
_ = [i("solid-ui-rdf-form")];
var H, U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap();
M = (v = r({
	context: f,
	subscribe: !0
}), b = e({ attribute: !1 }), S = t(), w = t(), E = t(), O = e({ converter: B }), A = e({ converter: B }), "storeContext"), m = class extends (p = a) {
	constructor(...e) {
		super(...e), N(this, U, (h(this), y(this, d))), N(this, W, x(this, null)), N(this, G, C(this, !0)), N(this, K, T(this, 0)), N(this, q, D(this, !1)), N(this, J, k(this, null)), N(this, Y, j(this, null));
	}
	get [M]() {
		return F(U, this);
	}
	set storeContext(e) {
		P(U, this, e);
	}
	get passedInStore() {
		return F(W, this);
	}
	set passedInStore(e) {
		P(W, this, e);
	}
	get currentStore() {
		return this.passedInStore ?? this.storeContext.store;
	}
	get entireDataIsReadonly() {
		return F(G, this);
	}
	set entireDataIsReadonly(e) {
		P(G, this, e);
	}
	get _loadVersion() {
		return F(K, this);
	}
	set _loadVersion(e) {
		P(K, this, e);
	}
	get _documentsLoaded() {
		return F(q, this);
	}
	set _documentsLoaded(e) {
		P(q, this, e);
	}
	get formUrl() {
		return F(J, this);
	}
	set formUrl(e) {
		P(J, this, e);
	}
	get subjectUrl() {
		return F(Y, this);
	}
	set subjectUrl(e) {
		P(Y, this, e);
	}
	render() {
		if (!this._documentsLoaded) return n``;
		let e = this.currentStore, t = V(this.subjectUrl);
		t && e.updater?.editable(t) !== void 0 && e.updater?.editable(t) !== !1 && (this.entireDataIsReadonly = !1);
		let r = c(this.currentStore, V(this.formUrl));
		if (!r) throw Error("No ui:Form found in " + V(this.formUrl));
		let i = u(V(this.formUrl)), a = e.each(r, o.ui("parts"), null, i), s = (l(e, a) || []).flatMap((e) => e && typeof e == "object" && "elements" in e && Array.isArray(e.elements) ? e.elements : [e]).map((t) => {
			let n = e.each(t, o.rdf("type"), null, i)[0], r = n ? n.value || String(n) : t.value || String(t), a = r.lastIndexOf("#");
			return {
				value: t,
				fieldValue: a >= 0 ? r.slice(a + 1) : r
			};
		});
		return n`
      <form>
        ${s.map((e) => {
			switch (e.fieldValue) {
				case "PhoneField":
				case "EmailField":
				case "ColorField":
				case "DateField":
				case "DateTimeField":
				case "TimeField":
				case "NumericField":
				case "IntegerField":
				case "DecimalField":
				case "FloatField":
				case "TextField":
				case "SingleLineTextField":
				case "NamedNodeURIField": return n` <solid-ui-rdf-input 
                  .formSubject=${u(e.value)} 
                  .dataSubject=${u(t)}
                  .storeVersion=${this._loadVersion}
                  .readonly=${this.entireDataIsReadonly}
                ></solid-ui-rdf-input>
                <br>`;
				case "MultiLineTextField": return n`<input .rdf=${e}></input>`;
				case "BooleanField": return n`<input .rdf=${e}></input>`;
				case "TristateField": return n`<input .rdf=${e}></input>`;
				case "Classifier": return n`<input .rdf=${e}></input>`;
				case "Choice": return n`<input .rdf=${e}></input>`;
				case "Multiple": return n`<input .rdf=${e}></input>`;
				case "Options": return n`<input .rdf=${e}></input>`;
				case "AutocompleteField": return n`<input .rdf=${e}></input>`;
				case "Comment":
				case "Heading": return n`<input .rdf=${e}></input>`;
				default: return n`<div>Unknown part type: ${e}</div>`;
			}
		})}
      </form>
    `;
	}
	willUpdate(e) {
		super.willUpdate(e), (e.has("formUrl") || e.has("subjectUrl") || e.has("passedInStore")) && this.loadDocumentsIfNeeded();
	}
	async loadDocumentsIfNeeded() {
		let e = this.currentStore, t = V(this.formUrl), n = V(this.subjectUrl);
		if (t && n) try {
			await s(e, t), await s(e, n), this._loadVersion += 1, this._documentsLoaded = !0;
		} catch (e) {
			console.error("Failed to load RDF documents", e);
		}
	}
}, {e: [y, x, C, T, D, k, j, h], c: [H, g]} = function(e, t, n, r, i, a) {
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
				get: z(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || z(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : L(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(m, [
	[
		v,
		1,
		"storeContext"
	],
	[
		b,
		1,
		"passedInStore"
	],
	[
		S,
		1,
		"entireDataIsReadonly"
	],
	[
		w,
		1,
		"_loadVersion"
	],
	[
		E,
		1,
		"_documentsLoaded"
	],
	[
		O,
		1,
		"formUrl"
	],
	[
		A,
		1,
		"subjectUrl"
	]
], _, 0, void 0, p), g();
export { H as default };

//# sourceMappingURL=RDFForm.esm.js.map