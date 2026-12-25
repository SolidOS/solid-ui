import { S as e, _ as t, i as n, o as r, r as i, u as a } from "./components-CDI_-Q0w.js";
import { a as c, i as u, o, r as l, s } from "./rdf-input-DvJ3Gmmf.js";
import { t as d } from "./ns-KgEx267v.js";
import { w } from "./solidLogicSingleton.esm-2bni0w7x.js";
// src/components/rdf-form/RDFForm.ts
var p, m, h, g, _, v, y, b, x, S, C, f, T, E, D, O, k, A, j, M;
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
	for (var n, r, i = R.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, c = a ? 1 : 2; c--;) if ((a || typeof (n = t === "string" == !c ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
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
_ = [e("solid-ui-rdf-form")];
var H, U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), Y = /*#__PURE__*/ new WeakMap();
M = (v = t({
	context: u,
	subscribe: !0
}), b = n({ attribute: !1 }), S = i(), f = i(), E = i(), O = n({ converter: B }), A = n({ converter: B }), "storeContext"), m = class extends (p = r) {
	constructor(...e) {
		super(...e), N(this, U, (h(this), y(this, l))), N(this, W, x(this, null)), N(this, G, C(this, !0)), N(this, K, T(this, 0)), N(this, q, D(this, !1)), N(this, J, k(this, null)), N(this, Y, j(this, null));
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
		if (!this._documentsLoaded) return a``;
		let e = this.currentStore, t = V(this.subjectUrl);
		t && e.updater?.editable(t) !== void 0 && e.updater?.editable(t) !== !1 && (this.entireDataIsReadonly = !1);
		let n = o(this.currentStore, V(this.formUrl));
		if (!n) throw Error("No ui:Form found in " + V(this.formUrl));
		let r = w(V(this.formUrl)), i = e.each(n, d.ui("parts"), null, r), c = (s(e, i) || []).flatMap((e) => e && typeof e == "object" && "elements" in e && Array.isArray(e.elements) ? e.elements : [e]).map((t) => {
			let n = e.each(t, d.rdf("type"), null, r)[0], i = n ? n.value || String(n) : t.value || String(t), a = i.lastIndexOf("#");
			return {
				value: t,
				fieldValue: a >= 0 ? i.slice(a + 1) : i
			};
		});
		return a`
      <form>
        ${c.map((e) => {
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
				case "NamedNodeURIField": return a` <solid-ui-rdf-input 
                  .formSubject=${w(e.value)} 
                  .dataSubject=${w(t)}
                  .storeVersion=${this._loadVersion}
                  .readonly=${this.entireDataIsReadonly}
                ></solid-ui-rdf-input>
                <br>`;
				case "MultiLineTextField": return a`<input .rdf=${e}></input>`;
				case "BooleanField": return a`<input .rdf=${e}></input>`;
				case "TristateField": return a`<input .rdf=${e}></input>`;
				case "Classifier": return a`<input .rdf=${e}></input>`;
				case "Choice": return a`<input .rdf=${e}></input>`;
				case "Multiple": return a`<input .rdf=${e}></input>`;
				case "Options": return a`<input .rdf=${e}></input>`;
				case "AutocompleteField": return a`<input .rdf=${e}></input>`;
				case "Comment":
				case "Heading": return a`<input .rdf=${e}></input>`;
				default: return a`<div>Unknown part type: ${e}</div>`;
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
			await c(e, t), await c(e, n), this._loadVersion += 1, this._documentsLoaded = !0;
		} catch (e) {
			console.error("Failed to load RDF documents", e);
		}
	}
}, {e: [y, x, C, T, D, k, j, h], c: [H, g]} = function(e, t, n, r, i, a) {
	function c(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function u(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function o(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, a, u, l, s, d, w, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (w || p ? b = {
				get: z(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, w || z(b[S], r, i === 2 ? "" : S)) : w || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, f = _.length - 1; f >= 0; f -= n ? 2 : 1) {
			var T = _[f], E = n ? _[f - 1] : void 0, D = {}, O = {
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
					o(t, "An initializer", "be", !0), u.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = o(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = s, O.private = d, d ? i === 2 ? k = function(e) {
						return h(e), b.value;
					} : (i < 4 && (k = c(b, "get", h)), i !== 3 && (A = c(b, "set", h))) : (k = function(e) {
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
						if (typeof C == "object" && C) (g = o(C.get, "accessor.get")) && (b.get = g), (g = o(C.set, "accessor.set")) && (b.set = g), (g = o(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else o(C, (w ? "field" : "method") + " decorators", "return") && (w ? x.push(C) : b[S] = C);
				}
			} finally {
				D.v = !0;
			}
		}
		return (w || p) && l.push(function(e, t) {
			for (var n = x.length - 1; n >= 0; n--) t = x[n].call(e, t);
			return t;
		}), w || y || (d ? p ? l.push(c(b, "get"), c(b, "set")) : l.push(i === 2 ? b[S] : c.call.bind(b[S])) : Object.defineProperty(e, r, b)), C;
	}
	function s(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = a[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var w = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, a, c = [], o = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, s = /* @__PURE__ */ new Map();
		function d(e) {
			e && c.push(u.bind(null, e));
		}
		for (var w = 0; w < t.length; w++) {
			var p = t[w];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = s.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					s.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : L(h), m, r, v ? a ||= [] : i ||= [], c, v, g, y, m === 1, v && g ? o : n);
			}
		}
		return d(i), d(a), c;
	}(e, t, i, w);
	return n.length || s(e, w), {
		e: p,
		get c() {
			var t = [];
			return n.length && [s(l(e, [n], r, e.name, 5, w, t), w), u.bind(null, t, e)];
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
		f,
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
// src/components/rdf-form/index.ts
var X = H;
export { H as n, X as t };

//# sourceMappingURL=rdf-form-DI1UQfAp.js.map