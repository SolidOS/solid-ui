import { T as e } from "./solidLogicSingleton.esm-CLX1dflz.js";
import { b as t, c as n, g as r, i, o as a, p as o, r as s, u as c } from "./components-DRZUtTtE.js";
import { n as l, t as u } from "./context-nK9GBm4_.js";
import { t as d } from "./events-CPcHcK_r.js";
import { a as f, i as p, n as m } from "./ResourceActionsMenu-DJetjkeh.js";
import { t as h } from "./query-CsLxrTqt.js";
import { u as g } from "./style-CKfB4jkJ.js";
import { S as _ } from "./widgets-BuKkKHhb.js";
import "./button-DJ35UOgn.js";
import { t as v } from "./access-control-modal-DlkBcr7Y.js";
import { i as y } from "./square-arrow-out-up-right-Btefs1T1.js";
import { t as b } from "./dialogs-Cppl_spv.js";
// ~icons/lucide/share-2
var x = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98\"/></g></svg>";
	}
};
customElements.get("icon-lucide-share-2") || customElements.define("icon-lucide-share-2", x);
// src/components/file-explorer-header/FileExplorerHeader.styles.css
var S = o`:host{& header{box-sizing:border-box;text-align:right;border-bottom:1px solid var(--solid-ui-color-gray-200,#cbd5e1);flex-wrap:nowrap;justify-content:space-between;align-items:center;gap:6px;width:100%;padding:10px;display:flex}}`, C = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m12 19l-7-7l7-7m7 7H5\"/></svg>";
	}
};
customElements.get("icon-lucide-arrow-left") || customElements.define("icon-lucide-arrow-left", C);
// src/components/file-explorer-header/FileExplorerHeaderSummary.styles.css
var w = o`:host{& .file-explorer-header-summary{text-align:left;flex-wrap:wrap;flex:auto;justify-content:flex-start;align-items:center;gap:6px;min-width:0;display:flex}& h1{color:var(--solid-ui-color-gray-700,#364153);font-size:var(--solid-ui-font-size-xl,1.25rem);align-items:center;gap:8px;margin:0;font-weight:500;display:flex}& .resource-info{flex-direction:column;min-width:0;display:flex}& .container-info{flex-direction:row;gap:10px;min-width:0;display:flex}& .pane-icon{aspect-ratio:1;justify-content:center;align-items:center;width:40px;height:40px;padding:7.5px 7px 6.5px;display:flex}& .pane-icon img{object-fit:contain;width:100%;height:100%;display:block}& p{color:var(--solid-ui-gray-500,#6a7282);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;gap:5px;font-weight:500;display:flex}& .public{color:var(--blue-400,#51a2ff);background:var(--blue-50,#eff6ff);border-radius:5px;justify-content:center;align-items:center;gap:3px;padding:2px 5px;display:flex}& icon-lucide-globe{stroke-width:1.021px;stroke:var(--blue-400,#51a2ff)}& .private{color:var(--yellow-600,#d08700);background:var(--yellow-100,#fef9c2);border-radius:5px;justify-content:center;align-items:center;gap:3px;padding:2px 5px;display:flex}& icon-lucide-lock-keyhole{stroke-width:1.021px;stroke:var(--yellow-600,#d08700)}& icon-lucide-globe,& icon-lucide-lock-keyhole{width:.875rem;height:.875rem}& .resource-date{font-size:inherit}& icon-lucide-arrow-left{width:1.125rem;height:1.125rem}@media (width<=600px){& .file-explorer-header-summary{gap:7px}& h1{font-size:14px}& .pane-icon{aspect-ratio:1;flex-shrink:0;width:18.2px;height:18.2px;padding:0}& p{font-size:14px}& .resource-date{font-size:10px}& .public,& .private{font-size:9px}& icon-lucide-arrow-left{aspect-ratio:5/6;flex-shrink:0;width:15px;height:18px}}}`, T, E, D, O, k, A, j, M, N, P, ee, te, ne, re, ie, ae, oe, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve;
function F(e, t, n) {
	ye(e, t), t.set(e, n);
}
function ye(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function I(e, t, n) {
	return e.set(be(e, t), n), n;
}
function L(e, t) {
	return e.get(be(e, t));
}
function be(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function R(e, t, n) {
	return (t = Se(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xe(e, t, n, r, i, a) {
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
				get: we(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || we(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return Te(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : Se(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function Se(e) {
	var t = Ce(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ce(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Ce.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function we(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function Te(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function Ee(e) {
	return e;
}
ne = [r("solid-ui-file-explorer-header-summary")];
var De;
new (_e = (O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), j = /*#__PURE__*/ new WeakMap(), M = /*#__PURE__*/ new WeakMap(), N = /*#__PURE__*/ new WeakMap(), P = /*#__PURE__*/ new WeakMap(), ve = (re = t({
	context: l,
	subscribe: !0
}), ae = i({ attribute: !1 }), se = i({ attribute: !1 }), le = i({ type: Boolean }), de = i({ attribute: !1 }), pe = s(), he = h("h1"), "_draggableSubjectUri"), D = class extends (T = a) {
	constructor(...e) {
		super(...e), R(this, ve, void ee(this)), R(this, "_paneIconGeneration", 0), F(this, O, ie(this, u)), F(this, k, oe(this)), F(this, A, ce(this)), F(this, j, ue(this, !0)), F(this, M, fe(this, {
			modified: void 0,
			isPublic: !1
		})), F(this, N, me(this, void 0)), F(this, P, ge(this, null));
	}
	get fileExplorerContext() {
		return L(O, this);
	}
	set fileExplorerContext(e) {
		I(O, this, e);
	}
	get paneIcon() {
		return L(k, this);
	}
	set paneIcon(e) {
		I(k, this, e);
	}
	get onBackClick() {
		return L(A, this);
	}
	set onBackClick(e) {
		I(A, this, e);
	}
	get showBack() {
		return L(j, this);
	}
	set showBack(e) {
		I(j, this, e);
	}
	get responseMetadata() {
		return L(M, this);
	}
	set responseMetadata(e) {
		I(M, this, e);
	}
	get resolvedPaneIcon() {
		return L(N, this);
	}
	set resolvedPaneIcon(e) {
		I(N, this, e);
	}
	get titleHeading() {
		return L(P, this);
	}
	set titleHeading(e) {
		I(P, this, e);
	}
	formatModifiedDate(e) {
		if (!e) return "";
		let t = new Date(e);
		if (Number.isNaN(t.getTime())) return e;
		let n = new Intl.DateTimeFormat("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: !0
		}).formatToParts(t), r = (e) => n.find((t) => t.type === e)?.value ?? "";
		return `${r("day")} ${r("month")}, ${r("year")} at ${r("hour")}:${r("minute")} ${r("dayPeriod").toUpperCase()}`;
	}
	willUpdate(e) {
		if (e.has("paneIcon")) {
			let e = ++this._paneIconGeneration;
			this.resolvedPaneIcon = void 0, this.resolvePaneIcon(this.paneIcon, e);
		}
	}
	updated() {
		this.titleHeading && this.fileExplorerContext?.subjectUri && this._draggableSubjectUri !== this.fileExplorerContext.subjectUri && (_(this.titleHeading, e(this.fileExplorerContext.subjectUri)), this._draggableSubjectUri = this.fileExplorerContext.subjectUri);
	}
	async resolvePaneIcon(e, t) {
		try {
			if (e == null) return;
			let n = await e;
			t === this._paneIconGeneration && (this.resolvedPaneIcon = n ?? void 0);
		} catch (e) {
			t === this._paneIconGeneration && (this.resolvedPaneIcon = void 0, y("Failed to resolve file-explorer pane icon", e));
		}
	}
	renderContainerResourceHeader(e, t) {
		let n = p(this.fileExplorerContext?.store, this.fileExplorerContext?.subjectUri) ?? 0;
		return c`
      <div class="container-info">
        <h1>
          <span>${e}</span>
        </h1>
        <p>
        ${n} items
          ${t ? c`<span class="public"><icon-lucide-globe aria-hidden="true"></icon-lucide-globe><span class="sr-only">Public</span></span>` : c`<span class="private"><icon-lucide-lock-keyhole aria-hidden="true"></icon-lucide-lock-keyhole><span class="sr-only">Private</span></span>`}
        </p>
      </div>
    `;
	}
	renderResourceHeader(e, t) {
		let n = this.formatModifiedDate(this.responseMetadata.modified);
		return c`
        <div class="resource-info">
          <h1>
            <span>${e}</span>
          </h1>
          <p><span class="resource-date">${n}</span> ${t ? c`<span class="public"><icon-lucide-globe></icon-lucide-globe> Public</span>` : c`<span class="private"><icon-lucide-lock-keyhole></icon-lucide-lock-keyhole> Private</span>`}</p>
        </div>
    `;
	}
	render() {
		let t = this.fileExplorerContext?.subjectUri ? e(this.fileExplorerContext.subjectUri) : void 0, n = t ? g(t) : "", r = this.responseMetadata.isPublic, i = f(this.fileExplorerContext?.store, this.fileExplorerContext?.subjectUri);
		return c`
      <div class="file-explorer-header-summary">
        ${this.showBack ? c`
            <solid-ui-button
              variant="ghost"
              @click=${this.onBackClick}
              title="Back"
            >
              <icon-lucide-arrow-left></icon-lucide-arrow-left>
              <span class="sr-only">Back</span>
            </solid-ui-button>
          ` : ""}
        <span class="pane-icon">
          ${this.resolvedPaneIcon ? c`<img src=${this.resolvedPaneIcon} alt="" />` : ""}
        </span>
        ${i ? this.renderContainerResourceHeader(n, r) : this.renderResourceHeader(n, r)}
      </div>
      </div>
    `;
	}
}, {e: [ie, oe, ce, ue, fe, me, ge, ee], c: [De, te]} = xe(D, [
	[
		re,
		1,
		"fileExplorerContext"
	],
	[
		ae,
		1,
		"paneIcon"
	],
	[
		se,
		1,
		"onBackClick"
	],
	[
		le,
		1,
		"showBack"
	],
	[
		de,
		1,
		"responseMetadata"
	],
	[
		pe,
		1,
		"resolvedPaneIcon"
	],
	[
		he,
		1,
		"titleHeading"
	]
], ne, 0, void 0, T), D), E = class extends Ee {
	constructor() {
		super(De), R(this, "styles", w), te();
	}
}, R(E, _e, void 0), E)();
// src/components/file-explorer-header/FileExplorerHeaderControls.styles.css
var Oe = o`:host{flex:0 auto;min-width:0;& div{text-align:right;flex:none;justify-content:flex-end;align-items:center;gap:6px;display:flex}& div>*{flex:0 auto}& .file-explorer-header-action-button{width:var(--solid-ui-clickable-area,42px);height:var(--solid-ui-clickable-area,42px);padding:0}& .dirtyIndicator{color:#92400e;white-space:nowrap;background:#fffbeb;border:1px solid #f59e0b;border-radius:999px;align-items:center;padding:4px 8px;font-size:.72rem;font-weight:600;line-height:1;display:inline-flex}& icon-lucide-user-round-cog,& icon-lucide-pencil{width:16px;height:16px}@media (width<=900px){& div{padding-right:3px}}@media (width<=600px){& div{justify-content:flex-start;gap:5px}& .file-explorer-header-action-button{display:none}& icon-lucide-ellipsis-vertical{aspect-ratio:1;flex-shrink:0;width:15.36px;height:15.36px}}}`, ke, Ae, je, Me, z, B, V, H, U, W, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze;
function G(e, t, n) {
	Qe(e, t), t.set(e, n);
}
function Qe(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function K(e, t, n) {
	return e.set($e(e, t), n), n;
}
function q(e, t) {
	return e.get($e(e, t));
}
function $e(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function J(e, t, n) {
	return (t = tt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function et(e, t, n, r, i, a) {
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
				get: rt(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || rt(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return it(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : tt(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function tt(e) {
	var t = nt(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function nt(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = nt.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function rt(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function it(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function at(e) {
	return e;
}
Fe = [r("solid-ui-file-explorer-header-controls")];
var ot;
new (Xe = (Me = /*#__PURE__*/ new WeakMap(), z = /*#__PURE__*/ new WeakMap(), B = /*#__PURE__*/ new WeakMap(), V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), Ze = (Ie = t({
	context: l,
	subscribe: !0
}), Re = i({ attribute: !1 }), Be = i({ attribute: !1 }), He = i({ type: Boolean }), We = i({ type: Boolean }), Ke = i({ type: Boolean }), Je = s(), "mobileMediaQuery"), je = class extends (ke = a) {
	constructor(...t) {
		super(...t), J(this, Ze, void Ne(this)), J(this, "mobileQuery", "(max-width: 768px)"), J(this, "handleMobileMediaChange", (e) => {
			this.isMobile = e.matches;
		}), G(this, Me, Le(this, u)), G(this, z, ze(this, [])), G(this, B, Ve(this)), G(this, V, Ue(this, !1)), G(this, H, Ge(this, !1)), G(this, U, qe(this, !1)), G(this, W, Ye(this, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 768px)").matches)), J(this, "handleManageAccess", () => {
			let e = this.fileExplorerContext.subjectUri;
			e && b(v, { props: {
				subjectUri: e,
				layout: this.fileExplorerContext.layout === "mobile" || this.isMobile ? "mobile" : "desktop"
			} });
		}), J(this, "handleDelete", () => {
			let t = this.fileExplorerContext.subjectUri, n = this.logic;
			if (!t || !this.canDelete || !n) return;
			let r = t.split("/").filter(Boolean).pop() || "this resource", i = f(this.fileExplorerContext.store, t);
			m({
				logic: n.resource,
				subject: e(t),
				resourceName: r,
				isContainer: i,
				eventTarget: this
			});
		});
	}
	get fileExplorerContext() {
		return q(Me, this);
	}
	set fileExplorerContext(e) {
		K(Me, this, e);
	}
	get menuItems() {
		return q(z, this);
	}
	set menuItems(e) {
		K(z, this, e);
	}
	get logic() {
		return q(B, this);
	}
	set logic(e) {
		K(B, this, e);
	}
	get canEdit() {
		return q(V, this);
	}
	set canEdit(e) {
		K(V, this, e);
	}
	get canManageAccess() {
		return q(H, this);
	}
	set canManageAccess(e) {
		K(H, this, e);
	}
	get canDelete() {
		return q(U, this);
	}
	set canDelete(e) {
		K(U, this, e);
	}
	get isMobile() {
		return q(W, this);
	}
	set isMobile(e) {
		K(W, this, e);
	}
	connectedCallback() {
		super.connectedCallback(), typeof window < "u" && typeof window.matchMedia == "function" && (this.mobileMediaQuery = window.matchMedia(this.mobileQuery), this.isMobile = this.mobileMediaQuery.matches, this.mobileMediaQuery.addEventListener("change", this.handleMobileMediaChange));
	}
	disconnectedCallback() {
		this.mobileMediaQuery?.removeEventListener("change", this.handleMobileMediaChange), this.mobileMediaQuery = void 0, super.disconnectedCallback();
	}
	getEditTooltip() {
		return this.canEdit ? "Edit" : "No Access";
	}
	renderDirtyIndicator() {
		return this.fileExplorerContext.isDirty ? c`<span class="dirtyIndicator" title="This file has unsaved changes">Unsaved</span>` : n;
	}
	render() {
		let e = f(this.fileExplorerContext.store, this.fileExplorerContext.subjectUri), t = this.fileExplorerContext.canEdit, r = this.fileExplorerContext.layout === "mobile" || this.isMobile;
		return c`
      <div>
        ${this.renderDirtyIndicator()}
        ${!e && !r && this.canManageAccess ? c`
              <solid-ui-button
                class="file-explorer-header-action-button"
                variant="ghost"
                title="Manage Access"
                @click=${this.handleManageAccess}
              >
                <icon-lucide-user-round-cog slot="icon"></icon-lucide-user-round-cog>
                <span class="sr-only">Manage access</span>
              </solid-ui-button>
              ${t ? c`
              <solid-ui-button
                class="file-explorer-header-action-button"
                variant="ghost"
                title=${this.getEditTooltip()}
                ?disabled=${!this.canEdit}
                @click=${this.fileExplorerContext.beginEditing}
              >
                <icon-lucide-pencil slot="icon"></icon-lucide-pencil>
                <span class="sr-only">Edit</span>
              </solid-ui-button>
                  ` : n}
            ` : n}
        <solid-ui-resource-actions-menu
          .store=${this.fileExplorerContext.store}
          .handleAccessClick=${this.handleManageAccess}
          .handleEditingClick=${this.fileExplorerContext.beginEditing}
          .handleDeleteClick=${this.canDelete ? this.handleDelete : void 0}
          .paneSupportsEditing=${this.fileExplorerContext.canEdit}
          .canEdit=${this.canEdit}
          .canManageAccess=${this.canManageAccess}
          .subjectUri=${this.fileExplorerContext.subjectUri}
          .menuItems=${this.menuItems}
          .isMobile=${r}
        ></solid-ui-resource-actions-menu>
      </div>
    `;
	}
}, {e: [Le, ze, Ve, Ue, Ge, qe, Ye, Ne], c: [ot, Pe]} = et(je, [
	[
		Ie,
		1,
		"fileExplorerContext"
	],
	[
		Re,
		1,
		"menuItems"
	],
	[
		Be,
		1,
		"logic"
	],
	[
		He,
		1,
		"canEdit"
	],
	[
		We,
		1,
		"canManageAccess"
	],
	[
		Ke,
		1,
		"canDelete"
	],
	[
		Je,
		1,
		"isMobile"
	]
], Fe, 0, void 0, ke), je), Ae = class extends at {
	constructor() {
		super(ot), J(this, "styles", Oe), Pe();
	}
}, J(Ae, Xe, void 0), Ae)();
// src/components/file-explorer-header/FileExplorerHeader.ts
var st, ct, lt, Y, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At, jt;
function X(e, t, n) {
	Mt(e, t), t.set(e, n);
}
function Mt(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function Z(e, t, n) {
	return e.set(Nt(e, t), n), n;
}
function Q(e, t) {
	return e.get(Nt(e, t));
}
function Nt(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function $(e, t, n) {
	return (t = Ft(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Pt(e, t, n, r, i, a) {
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
				get: Lt(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || Lt(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return Rt(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : Ft(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function Ft(e) {
	var t = It(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function It(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = It.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function Lt(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function Rt(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function zt(e) {
	return e;
}
_t = [r("solid-ui-file-explorer-header")];
var Bt;
new (At = (Y = /*#__PURE__*/ new WeakMap(), ut = /*#__PURE__*/ new WeakMap(), dt = /*#__PURE__*/ new WeakMap(), ft = /*#__PURE__*/ new WeakMap(), pt = /*#__PURE__*/ new WeakMap(), mt = /*#__PURE__*/ new WeakMap(), jt = (vt = t({
	context: l,
	subscribe: !0
}), bt = i({ attribute: !1 }), St = i({ attribute: !1 }), wt = i({ attribute: !1 }), Et = i({ type: Boolean }), Ot = s(), "_loadedMetadataForUri"), lt = class extends (st = a) {
	constructor(...e) {
		super(...e), $(this, jt, void ht(this)), $(this, "_loadedMetadataLogic", void 0), $(this, "_loadedMetadataStore", void 0), $(this, "_metadataGeneration", 0), $(this, "_authSession", void 0), X(this, Y, yt(this, u)), X(this, ut, xt(this, [])), X(this, dt, Ct(this, void 0)), X(this, ft, Tt(this)), X(this, pt, Dt(this, !0)), X(this, mt, kt(this, {
			modified: void 0,
			isPublic: !1,
			canEdit: !1,
			canManageAccess: !1,
			aclUri: void 0,
			canDelete: !1
		})), $(this, "handleBack", () => {
			this.dispatchEvent(new CustomEvent(d, {
				bubbles: !0,
				composed: !0,
				detail: { subjectUri: this.fileExplorerContext.subjectUri }
			}));
		}), $(this, "handleAuthChange", () => {
			this._metadataGeneration++, this._loadedMetadataForUri = void 0, this.responseMetadata = this.getDefaultResponseMetadata(), this.requestUpdate();
		});
	}
	get fileExplorerContext() {
		return Q(Y, this);
	}
	set fileExplorerContext(e) {
		Z(Y, this, e);
	}
	get menuItems() {
		return Q(ut, this);
	}
	set menuItems(e) {
		Z(ut, this, e);
	}
	get paneIcon() {
		return Q(dt, this);
	}
	set paneIcon(e) {
		Z(dt, this, e);
	}
	get logic() {
		return Q(ft, this);
	}
	set logic(e) {
		Z(ft, this, e);
	}
	get showBack() {
		return Q(pt, this);
	}
	set showBack(e) {
		Z(pt, this, e);
	}
	get responseMetadata() {
		return Q(mt, this);
	}
	set responseMetadata(e) {
		Z(mt, this, e);
	}
	getDefaultResponseMetadata() {
		return {
			modified: void 0,
			isPublic: !1,
			canEdit: !1,
			canManageAccess: !1,
			aclUri: void 0,
			canDelete: !1
		};
	}
	setAuthSession(e) {
		if (this._authSession !== e) {
			for (let t of [
				"login",
				"logout",
				"sessionChange",
				"sessionRestore"
			]) this._authSession?.events.off(t, this.handleAuthChange), e?.events.on(t, this.handleAuthChange);
			this._authSession = e;
		}
	}
	connectedCallback() {
		super.connectedCallback(), this.requestUpdate();
	}
	disconnectedCallback() {
		this.setAuthSession(void 0), this._metadataGeneration++, this._loadedMetadataForUri = void 0, super.disconnectedCallback();
	}
	willUpdate() {
		let e = this.fileExplorerContext?.subjectUri, t = this.logic, n = this.fileExplorerContext?.store;
		if (this.setAuthSession(this.isConnected ? t?.authn.authSession : void 0), this.isConnected && (e !== this._loadedMetadataForUri || t !== this._loadedMetadataLogic || n !== this._loadedMetadataStore)) {
			this._loadedMetadataForUri = e, this._loadedMetadataLogic = t, this._loadedMetadataStore = n;
			let r = ++this._metadataGeneration;
			this.responseMetadata = this.getDefaultResponseMetadata(), n && e && t && this.loadResponseMetadata(e, t, n, r);
		}
	}
	async loadResponseMetadata(t, n, r, i) {
		try {
			let a = await n.resource.fetchMetadataWithDelete(e(t));
			i === this._metadataGeneration && this.fileExplorerContext.subjectUri === t && this.logic === n && this.fileExplorerContext.store === r && (this.responseMetadata = {
				modified: a.modified,
				isPublic: a.access.isPublic,
				canEdit: a.access.canEdit,
				canManageAccess: a.access.canManageAccess,
				canDelete: a.access.canDelete,
				aclUri: a.aclUri
			});
		} catch (e) {
			i === this._metadataGeneration && this.fileExplorerContext.subjectUri === t && this.logic === n && this.fileExplorerContext.store === r && (this.responseMetadata = this.getDefaultResponseMetadata(), y("Failed to load response metadata", e));
		}
	}
	render() {
		return c`
      <header>
        <solid-ui-file-explorer-header-summary
          .paneIcon=${this.paneIcon}
          .showBack=${this.showBack}
          .onBackClick=${this.handleBack}
          .responseMetadata=${this.responseMetadata}
        ></solid-ui-file-explorer-header-summary>
        <solid-ui-file-explorer-header-controls
          .menuItems=${this.menuItems}
          .canEdit=${this.responseMetadata.canEdit}
          .canManageAccess=${this.responseMetadata.canManageAccess}
          .canDelete=${this.responseMetadata.canDelete}
          .logic=${this.logic}
        ></solid-ui-file-explorer-header-controls>
      </header>
    `;
	}
}, {e: [yt, xt, Ct, Tt, Dt, kt, ht], c: [Bt, gt]} = Pt(lt, [
	[
		vt,
		1,
		"fileExplorerContext"
	],
	[
		bt,
		1,
		"menuItems"
	],
	[
		St,
		1,
		"paneIcon"
	],
	[
		wt,
		1,
		"logic"
	],
	[
		Et,
		1,
		"showBack"
	],
	[
		Ot,
		1,
		"responseMetadata"
	]
], _t, 0, void 0, st), lt), ct = class extends zt {
	constructor() {
		super(Bt), $(this, "styles", S), gt();
	}
}, $(ct, At, void 0), ct)();
// src/components/file-explorer-header/index.ts
var Vt = Bt;
export { Bt as n, Vt as t };

//# sourceMappingURL=file-explorer-header-CMdkACOQ.js.map