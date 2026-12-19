import { sym as e } from "rdflib";
import "../../lib/components/index.esm.js";
import { customElement as t } from "../../lib/components/decorators.esm.js";
import n from "../../lib/components/web-component/WebComponent.esm.js";
import { DEFAULT_FILE_EXPLORER_CONTEXT as r, fileExplorerContext as i } from "../../lib/file-explorer/context.esm.js";
import { FILE_EXPLORER_BACK_EVENT as a } from "../../lib/file-explorer/events.esm.js";
import { property as o, state as s } from "lit/decorators.js";
import { consume as c } from "@lit/context";
import { html as l } from "lit";
import "../../_virtual/~icons/lucide/share-2.esm.js";
import "../../_virtual/~icons/lucide/pencil.esm.js";
import "../../_virtual/~icons/lucide/ellipsis-vertical.esm.js";
import u from "./FileExplorerHeader.styles.css.esm.js";
import "./FileExplorerHeaderSummary.esm.js";
import "./FileExplorerHeaderControls.esm.js";
import { warn as d } from "../../lib/debug.esm.js";
// src/components/file-explorer-header/FileExplorerHeader.ts
var f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function z(e, t, n) {
	return e.set(V(e, t), n), n;
}
function B(e, t) {
	return e.get(V(e, t));
}
function V(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function H(e, t, n) {
	return (t = U(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function U(e) {
	var t = W(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function W(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = W.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function G(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function K(e) {
	return e;
}
C = [t("solid-ui-file-explorer-header")];
var q;
new (I = (h = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), L = (w = c({
	context: i,
	subscribe: !0
}), E = o({ attribute: !1 }), O = o({ attribute: !1 }), A = o({ attribute: !1 }), M = o({ type: Boolean }), P = s(), "_loadedMetadataForUri"), m = class extends (f = n) {
	constructor(...e) {
		super(...e), H(this, L, void x(this)), H(this, "_loadedMetadataLogic", void 0), H(this, "_loadedMetadataStore", void 0), H(this, "_metadataGeneration", 0), H(this, "_authSession", void 0), R(this, h, T(this, r)), R(this, g, D(this, [])), R(this, _, k(this, void 0)), R(this, v, j(this)), R(this, y, N(this, !0)), R(this, b, F(this, {
			modified: void 0,
			isPublic: !1,
			canEdit: !1,
			canManageAccess: !1,
			aclUri: void 0,
			canDelete: !1
		})), H(this, "handleBack", () => {
			this.dispatchEvent(new CustomEvent(a, {
				bubbles: !0,
				composed: !0,
				detail: { subjectUri: this.fileExplorerContext.subjectUri }
			}));
		}), H(this, "handleAuthChange", () => {
			this._metadataGeneration++, this._loadedMetadataForUri = void 0, this.responseMetadata = this.getDefaultResponseMetadata(), this.requestUpdate();
		});
	}
	get fileExplorerContext() {
		return B(h, this);
	}
	set fileExplorerContext(e) {
		z(h, this, e);
	}
	get menuItems() {
		return B(g, this);
	}
	set menuItems(e) {
		z(g, this, e);
	}
	get paneIcon() {
		return B(_, this);
	}
	set paneIcon(e) {
		z(_, this, e);
	}
	get logic() {
		return B(v, this);
	}
	set logic(e) {
		z(v, this, e);
	}
	get showBack() {
		return B(y, this);
	}
	set showBack(e) {
		z(y, this, e);
	}
	get responseMetadata() {
		return B(b, this);
	}
	set responseMetadata(e) {
		z(b, this, e);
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
			i === this._metadataGeneration && this.fileExplorerContext.subjectUri === t && this.logic === n && this.fileExplorerContext.store === r && (this.responseMetadata = this.getDefaultResponseMetadata(), d("Failed to load response metadata", e));
		}
	}
	render() {
		return l`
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
}, {e: [T, D, k, j, N, F, x], c: [q, S]} = function(e, t, n, r, i, a) {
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
				get: G(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || G(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : U(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
		w,
		1,
		"fileExplorerContext"
	],
	[
		E,
		1,
		"menuItems"
	],
	[
		O,
		1,
		"paneIcon"
	],
	[
		A,
		1,
		"logic"
	],
	[
		M,
		1,
		"showBack"
	],
	[
		P,
		1,
		"responseMetadata"
	]
], C, 0, void 0, f), m), p = class extends K {
	constructor() {
		super(q), H(this, "styles", u), S();
	}
}, H(p, I, void 0), p)();
export { q as default };

//# sourceMappingURL=FileExplorerHeader.esm.js.map