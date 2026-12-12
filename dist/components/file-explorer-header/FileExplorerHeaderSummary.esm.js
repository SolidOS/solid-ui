import { label as e } from "../../utils/label.esm.js";
import { sym as t } from "rdflib";
import "../../lib/components/index.esm.js";
import "../../utils/index.esm.js";
import { makeDraggable as n } from "../../widgets/dragAndDrop.esm.js";
import "../../widgets/index.esm.js";
import { customElement as r } from "../../lib/components/decorators.esm.js";
import i from "../../lib/components/web-component/WebComponent.esm.js";
import { DEFAULT_FILE_EXPLORER_CONTEXT as a, fileExplorerContext as o } from "../../lib/file-explorer/context.esm.js";
import "../button/index.esm.js";
import { property as s, query as c, state as l } from "lit/decorators.js";
import { html as u } from "lit";
import { consume as d } from "@lit/context";
import "../../_virtual/~icons/lucide/globe.esm.js";
import "../../_virtual/~icons/lucide/lock-keyhole.esm.js";
import "../../_virtual/~icons/lucide/arrow-left.esm.js";
import "../../_virtual/~icons/lucide/folder.esm.js";
import f from "./FileExplorerHeaderSummary.styles.css.esm.js";
import { getContainerItemCount as p, isContainerSubject as m } from "../../utils/podUtils.esm.js";
import { warn as h } from "../../lib/debug.esm.js";
// src/components/file-explorer-header/FileExplorerHeaderSummary.ts
var g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G(e, t, n) {
	ee(e, t), t.set(e, n);
}
function ee(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function K(e, t, n) {
	return e.set(J(e, t), n), n;
}
function q(e, t) {
	return e.get(J(e, t));
}
function J(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Y(e, t, n) {
	return (t = X(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function te(e, t, n, r, i, a) {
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
				get: Q(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || Q(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return ne(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : X(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function X(e) {
	var t = Z(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Z(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Z.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function Q(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ne(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function re(e) {
	return e;
}
O = [r("solid-ui-file-explorer-header-summary")];
var $;
new (U = (y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), T = /*#__PURE__*/ new WeakMap(), W = (k = d({
	context: o,
	subscribe: !0
}), j = s({ attribute: !1 }), N = s({ attribute: !1 }), F = s({ type: Boolean }), L = s({ attribute: !1 }), z = l(), V = c("h1"), "_draggableSubjectUri"), v = class extends (g = i) {
	constructor(...e) {
		super(...e), Y(this, W, void E(this)), Y(this, "_paneIconGeneration", 0), G(this, y, A(this, a)), G(this, b, M(this)), G(this, x, P(this)), G(this, S, I(this, !0)), G(this, C, R(this, {
			modified: void 0,
			isPublic: !1
		})), G(this, w, B(this, void 0)), G(this, T, H(this, null));
	}
	get fileExplorerContext() {
		return q(y, this);
	}
	set fileExplorerContext(e) {
		K(y, this, e);
	}
	get paneIcon() {
		return q(b, this);
	}
	set paneIcon(e) {
		K(b, this, e);
	}
	get onBackClick() {
		return q(x, this);
	}
	set onBackClick(e) {
		K(x, this, e);
	}
	get showBack() {
		return q(S, this);
	}
	set showBack(e) {
		K(S, this, e);
	}
	get responseMetadata() {
		return q(C, this);
	}
	set responseMetadata(e) {
		K(C, this, e);
	}
	get resolvedPaneIcon() {
		return q(w, this);
	}
	set resolvedPaneIcon(e) {
		K(w, this, e);
	}
	get titleHeading() {
		return q(T, this);
	}
	set titleHeading(e) {
		K(T, this, e);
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
		this.titleHeading && this.fileExplorerContext?.subjectUri && this._draggableSubjectUri !== this.fileExplorerContext.subjectUri && (n(this.titleHeading, t(this.fileExplorerContext.subjectUri)), this._draggableSubjectUri = this.fileExplorerContext.subjectUri);
	}
	async resolvePaneIcon(e, t) {
		try {
			if (e == null) return;
			let n = await e;
			t === this._paneIconGeneration && (this.resolvedPaneIcon = n ?? void 0);
		} catch (e) {
			t === this._paneIconGeneration && (this.resolvedPaneIcon = void 0, h("Failed to resolve file-explorer pane icon", e));
		}
	}
	renderContainerResourceHeader(e, t) {
		let n = p(this.fileExplorerContext?.store, this.fileExplorerContext?.subjectUri) ?? 0;
		return u`
      <div class="container-info">
        <h1>
          <span>${e}</span>
        </h1>
        <p>
        ${n} items
          ${t ? u`<span class="public"><icon-lucide-globe aria-hidden="true"></icon-lucide-globe><span class="sr-only">Public</span></span>` : u`<span class="private"><icon-lucide-lock-keyhole aria-hidden="true"></icon-lucide-lock-keyhole><span class="sr-only">Private</span></span>`}
        </p>
      </div>
    `;
	}
	renderResourceHeader(e, t) {
		let n = this.formatModifiedDate(this.responseMetadata.modified);
		return u`
        <div class="resource-info">
          <h1>
            <span>${e}</span>
          </h1>
          <p><span class="resource-date">${n}</span> ${t ? u`<span class="public"><icon-lucide-globe></icon-lucide-globe> Public</span>` : u`<span class="private"><icon-lucide-lock-keyhole></icon-lucide-lock-keyhole> Private</span>`}</p>
        </div>
    `;
	}
	render() {
		let n = this.fileExplorerContext?.subjectUri ? t(this.fileExplorerContext.subjectUri) : void 0, r = n ? e(n) : "", i = this.responseMetadata.isPublic, a = m(this.fileExplorerContext?.store, this.fileExplorerContext?.subjectUri);
		return u`
      <div class="file-explorer-header-summary">
        ${this.showBack ? u`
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
          ${this.resolvedPaneIcon ? u`<img src=${this.resolvedPaneIcon} alt="" />` : ""}
        </span>
        ${a ? this.renderContainerResourceHeader(r, i) : this.renderResourceHeader(r, i)}
      </div>
      </div>
    `;
	}
}, {e: [A, M, P, I, R, B, H, E], c: [$, D]} = te(v, [
	[
		k,
		1,
		"fileExplorerContext"
	],
	[
		j,
		1,
		"paneIcon"
	],
	[
		N,
		1,
		"onBackClick"
	],
	[
		F,
		1,
		"showBack"
	],
	[
		L,
		1,
		"responseMetadata"
	],
	[
		z,
		1,
		"resolvedPaneIcon"
	],
	[
		V,
		1,
		"titleHeading"
	]
], O, 0, void 0, g), v), _ = class extends re {
	constructor() {
		super($), Y(this, "styles", f), D();
	}
}, Y(_, U, void 0), _)();
export { $ as default };

//# sourceMappingURL=FileExplorerHeaderSummary.esm.js.map