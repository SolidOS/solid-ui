import { w as i } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { S as e, _ as t, c as o, i as n, o as a, p as r, r as s, u as c } from "./components-DQNxlZo8.js";
import { n as l, t as u } from "./context-vZ37C8DX.js";
import { t as d } from "./events-CPcHcK_r.js";
import { a as f, i as p, n as m } from "./ResourceActionsMenu-BStHUlTS.js";
import { t as h } from "./query-vH8svLrb.js";
import { u as g } from "./style-qNI_xj4o.js";
import { S as _ } from "./widgets-CnVeEDME.js";
import "./button-kk5End1Z.js";
import { t as v } from "./access-control-modal-DbT01Je4.js";
import { i as y } from "./debug-DqaivJV4.js";
import { t as b } from "./dialogs-D7ceskeb.js";
// ~icons/lucide/share-2
var x = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98\"/></g></svg>";
	}
};
customElements.get("icon-lucide-share-2") || customElements.define("icon-lucide-share-2", x);
// src/components/file-explorer-header/FileExplorerHeader.styles.css
var S = r`:host{& header{box-sizing:border-box;text-align:right;border-bottom:1px solid var(--solid-ui-color-gray-200,#cbd5e1);flex-wrap:nowrap;justify-content:space-between;align-items:center;gap:6px;width:100%;padding:10px;display:flex}}`, 
// ~icons/lucide/arrow-left
C = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m12 19l-7-7l7-7m7 7H5\"/></svg>";
	}
};
customElements.get("icon-lucide-arrow-left") || customElements.define("icon-lucide-arrow-left", C);
// src/components/file-explorer-header/FileExplorerHeaderSummary.styles.css
var w = r`:host{& .file-explorer-header-summary{text-align:left;flex-wrap:wrap;flex:auto;justify-content:flex-start;align-items:center;gap:6px;min-width:0;display:flex}& h1{color:var(--solid-ui-color-gray-700,#364153);font-size:var(--solid-ui-font-size-xl,1.25rem);align-items:center;gap:8px;margin:0;font-weight:500;display:flex}& .resource-info{flex-direction:column;min-width:0;display:flex}& .container-info{flex-direction:row;gap:10px;min-width:0;display:flex}& .pane-icon{aspect-ratio:1;justify-content:center;align-items:center;width:40px;height:40px;padding:7.5px 7px 6.5px;display:flex}& .pane-icon img{object-fit:contain;width:100%;height:100%;display:block}& p{color:var(--solid-ui-gray-500,#6a7282);font-size:var(--solid-ui-font-size-xs,.75rem);align-items:center;gap:5px;font-weight:500;display:flex}& .public{color:var(--blue-400,#51a2ff);background:var(--blue-50,#eff6ff);border-radius:5px;justify-content:center;align-items:center;gap:3px;padding:2px 5px;display:flex}& icon-lucide-globe{stroke-width:1.021px;stroke:var(--blue-400,#51a2ff)}& .private{color:var(--yellow-600,#d08700);background:var(--yellow-100,#fef9c2);border-radius:5px;justify-content:center;align-items:center;gap:3px;padding:2px 5px;display:flex}& icon-lucide-lock-keyhole{stroke-width:1.021px;stroke:var(--yellow-600,#d08700)}& icon-lucide-globe,& icon-lucide-lock-keyhole{width:.875rem;height:.875rem}& .resource-date{font-size:inherit}& icon-lucide-arrow-left{width:1.125rem;height:1.125rem}@media (width<=600px){& .file-explorer-header-summary{gap:7px}& h1{font-size:14px}& .pane-icon{aspect-ratio:1;flex-shrink:0;width:18.2px;height:18.2px;padding:0}& p{font-size:14px}& .resource-date{font-size:10px}& .public,& .private{font-size:9px}& icon-lucide-arrow-left{aspect-ratio:5/6;flex-shrink:0;width:15px;height:18px}}}`, 
// src/components/file-explorer-header/FileExplorerHeaderSummary.ts
T, E, D, O, k, A, j, M, N, P, ee, te, ne, re, ie, ae, oe, se, ce, le, ue, de, et, tt, nt, rt, it, at, ot;
function F(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function I(e, t, n) {
	return e.set(st(e, t), n), n;
}
function L(e, t) {
	return e.get(st(e, t));
}
function st(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function R(e, t, n) {
	return (t = ct(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ct(e) {
	var t = lt(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function lt(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = lt.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ut(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function dt(e) {
	return e;
}
ne = [e("solid-ui-file-explorer-header-summary")];
var en;
new (at = (O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), j = /*#__PURE__*/ new WeakMap(), M = /*#__PURE__*/ new WeakMap(), N = /*#__PURE__*/ new WeakMap(), P = /*#__PURE__*/ new WeakMap(), ot = (re = t({
	context: l,
	subscribe: !0
}), ae = n({ attribute: !1 }), se = n({ attribute: !1 }), le = n({ type: Boolean }), de = n({ attribute: !1 }), tt = s(), rt = h("h1"), "_draggableSubjectUri"), D = class extends (T = a) {
	constructor(...e) {
		super(...e), R(this, ot, void ee(this)), R(this, "_paneIconGeneration", 0), F(this, O, ie(this, u)), F(this, k, oe(this)), F(this, A, ce(this)), F(this, j, ue(this, !0)), F(this, M, et(this, {
			modified: void 0,
			isPublic: !1
		})), F(this, N, nt(this, void 0)), F(this, P, it(this, null));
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
		this.titleHeading && this.fileExplorerContext?.subjectUri && this._draggableSubjectUri !== this.fileExplorerContext.subjectUri && (_(this.titleHeading, i(this.fileExplorerContext.subjectUri)), this._draggableSubjectUri = this.fileExplorerContext.subjectUri);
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
		let e = this.fileExplorerContext?.subjectUri ? i(this.fileExplorerContext.subjectUri) : void 0, t = e ? g(e) : "", n = this.responseMetadata.isPublic, r = f(this.fileExplorerContext?.store, this.fileExplorerContext?.subjectUri);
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
        ${r ? this.renderContainerResourceHeader(t, n) : this.renderResourceHeader(t, n)}
      </div>
      </div>
    `;
	}
}, {e: [ie, oe, ce, ue, et, nt, it, ee], c: [en, te]} = function(e, t, n, r, i, a) {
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
				get: ut(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ut(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ct(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(D, [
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
		tt,
		1,
		"resolvedPaneIcon"
	],
	[
		rt,
		1,
		"titleHeading"
	]
], ne, 0, void 0, T), D), E = class extends dt {
	constructor() {
		super(en), R(this, "styles", w), te();
	}
}, R(E, at, void 0), E)();
// src/components/file-explorer-header/FileExplorerHeaderControls.styles.css
var tn = r`:host{flex:0 auto;min-width:0;& div{text-align:right;flex:none;justify-content:flex-end;align-items:center;gap:6px;display:flex}& div>*{flex:0 auto}& .file-explorer-header-action-button{width:var(--solid-ui-clickable-area,42px);height:var(--solid-ui-clickable-area,42px);padding:0}& .dirtyIndicator{color:#92400e;white-space:nowrap;background:#fffbeb;border:1px solid #f59e0b;border-radius:999px;align-items:center;padding:4px 8px;font-size:.72rem;font-weight:600;line-height:1;display:inline-flex}& icon-lucide-user-round-cog,& icon-lucide-pencil{width:16px;height:16px}@media (width<=900px){& div{padding-right:3px}}@media (width<=600px){& div{justify-content:flex-start;gap:5px}& .file-explorer-header-action-button{display:none}& icon-lucide-ellipsis-vertical{aspect-ratio:1;flex-shrink:0;width:15.36px;height:15.36px}}}`, 
// src/components/file-explorer-header/FileExplorerHeaderControls.ts
nn, rn, an, on, z, B, V, H, U, W, sn, cn, ln, un, dn, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, ei, ti;
function G(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function K(e, t, n) {
	return e.set(ni(e, t), n), n;
}
function q(e, t) {
	return e.get(ni(e, t));
}
function ni(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function J(e, t, n) {
	return (t = ri(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ri(e) {
	var t = ii(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ii(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ii.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ai(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function oi(e) {
	return e;
}
ln = [e("solid-ui-file-explorer-header-controls")];
var si;
new (ei = (on = /*#__PURE__*/ new WeakMap(), z = /*#__PURE__*/ new WeakMap(), B = /*#__PURE__*/ new WeakMap(), V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), ti = (un = t({
	context: l,
	subscribe: !0
}), er = n({ attribute: !1 }), nr = n({ attribute: !1 }), ir = n({ type: Boolean }), or = n({ type: Boolean }), cr = n({ type: Boolean }), ur = s(), "mobileMediaQuery"), an = class extends (nn = a) {
	constructor(...e) {
		super(...e), J(this, ti, void sn(this)), J(this, "mobileQuery", "(max-width: 768px)"), J(this, "handleMobileMediaChange", (e) => {
			this.isMobile = e.matches;
		}), G(this, on, dn(this, u)), G(this, z, tr(this, [])), G(this, B, rr(this)), G(this, V, ar(this, !1)), G(this, H, sr(this, !1)), G(this, U, lr(this, !1)), G(this, W, dr(this, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 768px)").matches)), J(this, "handleManageAccess", () => {
			let e = this.fileExplorerContext.subjectUri;
			e && b(v, { props: {
				subjectUri: e,
				layout: this.fileExplorerContext.layout === "mobile" || this.isMobile ? "mobile" : "desktop"
			} });
		}), J(this, "handleDelete", () => {
			let e = this.fileExplorerContext.subjectUri, t = this.logic;
			if (!e || !this.canDelete || !t) return;
			let n = e.split("/").filter(Boolean).pop() || "this resource", r = f(this.fileExplorerContext.store, e);
			m({
				logic: t.resource,
				subject: i(e),
				resourceName: n,
				isContainer: r,
				eventTarget: this
			});
		});
	}
	get fileExplorerContext() {
		return q(on, this);
	}
	set fileExplorerContext(e) {
		K(on, this, e);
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
		return this.fileExplorerContext.isDirty ? c`<span class="dirtyIndicator" title="This file has unsaved changes">Unsaved</span>` : o;
	}
	render() {
		let e = f(this.fileExplorerContext.store, this.fileExplorerContext.subjectUri), t = this.fileExplorerContext.canEdit, n = this.fileExplorerContext.layout === "mobile" || this.isMobile;
		return c`
      <div>
        ${this.renderDirtyIndicator()}
        ${!e && !n && this.canManageAccess ? c`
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
                  ` : o}
            ` : o}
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
          .isMobile=${n}
        ></solid-ui-resource-actions-menu>
      </div>
    `;
	}
}, {e: [dn, tr, rr, ar, sr, lr, dr, sn], c: [si, cn]} = function(e, t, n, r, i, a) {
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
				get: ai(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ai(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ri(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(an, [
	[
		un,
		1,
		"fileExplorerContext"
	],
	[
		er,
		1,
		"menuItems"
	],
	[
		nr,
		1,
		"logic"
	],
	[
		ir,
		1,
		"canEdit"
	],
	[
		or,
		1,
		"canManageAccess"
	],
	[
		cr,
		1,
		"canDelete"
	],
	[
		ur,
		1,
		"isMobile"
	]
], ln, 0, void 0, nn), an), rn = class extends oi {
	constructor() {
		super(si), J(this, "styles", tn), cn();
	}
}, J(rn, ei, void 0), rn)();
// src/components/file-explorer-header/FileExplorerHeader.ts
var ci, li, ui, Y, di, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, eo, to, no, ro, io, ao, oo, so, co;
function X(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Z(e, t, n) {
	return e.set(lo(e, t), n), n;
}
function Q(e, t) {
	return e.get(lo(e, t));
}
function lo(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function $(e, t, n) {
	return (t = uo(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function uo(e) {
	var t = es(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function es(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = es.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ts(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ns(e) {
	return e;
}
oa = [e("solid-ui-file-explorer-header")];
var rs;
new (so = (Y = /*#__PURE__*/ new WeakMap(), di = /*#__PURE__*/ new WeakMap(), ea = /*#__PURE__*/ new WeakMap(), ta = /*#__PURE__*/ new WeakMap(), na = /*#__PURE__*/ new WeakMap(), ra = /*#__PURE__*/ new WeakMap(), co = (sa = t({
	context: l,
	subscribe: !0
}), la = n({ attribute: !1 }), da = n({ attribute: !1 }), to = n({ attribute: !1 }), ro = n({ type: Boolean }), ao = s(), "_loadedMetadataForUri"), ui = class extends (ci = a) {
	constructor(...e) {
		super(...e), $(this, co, void ia(this)), $(this, "_loadedMetadataLogic", void 0), $(this, "_loadedMetadataStore", void 0), $(this, "_metadataGeneration", 0), $(this, "_authSession", void 0), X(this, Y, ca(this, u)), X(this, di, ua(this, [])), X(this, ea, eo(this, void 0)), X(this, ta, no(this)), X(this, na, io(this, !0)), X(this, ra, oo(this, {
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
		return Q(di, this);
	}
	set menuItems(e) {
		Z(di, this, e);
	}
	get paneIcon() {
		return Q(ea, this);
	}
	set paneIcon(e) {
		Z(ea, this, e);
	}
	get logic() {
		return Q(ta, this);
	}
	set logic(e) {
		Z(ta, this, e);
	}
	get showBack() {
		return Q(na, this);
	}
	set showBack(e) {
		Z(na, this, e);
	}
	get responseMetadata() {
		return Q(ra, this);
	}
	set responseMetadata(e) {
		Z(ra, this, e);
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
	async loadResponseMetadata(e, t, n, r) {
		try {
			let a = await t.resource.fetchMetadataWithDelete(i(e));
			r === this._metadataGeneration && this.fileExplorerContext.subjectUri === e && this.logic === t && this.fileExplorerContext.store === n && (this.responseMetadata = {
				modified: a.modified,
				isPublic: a.access.isPublic,
				canEdit: a.access.canEdit,
				canManageAccess: a.access.canManageAccess,
				canDelete: a.access.canDelete,
				aclUri: a.aclUri
			});
		} catch (i) {
			r === this._metadataGeneration && this.fileExplorerContext.subjectUri === e && this.logic === t && this.fileExplorerContext.store === n && (this.responseMetadata = this.getDefaultResponseMetadata(), y("Failed to load response metadata", i));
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
}, {e: [ca, ua, eo, no, io, oo, ia], c: [rs, aa]} = function(e, t, n, r, i, a) {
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
				get: ts(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ts(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : uo(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(ui, [
	[
		sa,
		1,
		"fileExplorerContext"
	],
	[
		la,
		1,
		"menuItems"
	],
	[
		da,
		1,
		"paneIcon"
	],
	[
		to,
		1,
		"logic"
	],
	[
		ro,
		1,
		"showBack"
	],
	[
		ao,
		1,
		"responseMetadata"
	]
], oa, 0, void 0, ci), ui), li = class extends ns {
	constructor() {
		super(rs), $(this, "styles", S), aa();
	}
}, $(li, so, void 0), li)();
// src/components/file-explorer-header/index.ts
var is = rs;
export { rs as n, is as t };

//# sourceMappingURL=file-explorer-header-lXNy8hoh.js.map