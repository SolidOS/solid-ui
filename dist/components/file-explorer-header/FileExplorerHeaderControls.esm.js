import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import "../../lib/components/index.esm.js";
import { showDialog as n } from "../../lib/dialogs/helpers.esm.js";
import { sym as r } from "rdflib";
import "../../lib/dialogs/index.esm.js";
import { property as i, state as a } from "lit/decorators.js";
import { consume as o } from "@lit/context";
import { html as s, nothing as c } from "lit";
import "../button/index.esm.js";
import l from "../access-control-modal/index.esm.js";
import { requestResourceDeletion as u } from "../resource-actions-menu/deleteResource.esm.js";
import "../../_virtual/~icons/lucide/user-round-cog.esm.js";
import "../../_virtual/~icons/lucide/pencil.esm.js";
import d from "./FileExplorerHeaderControls.styles.css.esm.js";
import "../resource-actions-menu/ResourceActionsMenu.esm.js";
import { DEFAULT_FILE_EXPLORER_CONTEXT as f, fileExplorerContext as p } from "../../lib/file-explorer/context.esm.js";
import { isContainerSubject as m } from "../../utils/podUtils.esm.js";
// src/components/file-explorer-header/FileExplorerHeaderControls.ts
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W(e, t, n) {
	G(e, t), t.set(e, n);
}
function G(e, t) {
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
function ee(e, t, n, r, i, a) {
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
			return te(t) === e;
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
function te(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function ne(e) {
	return e;
}
D = [e("solid-ui-file-explorer-header-controls")];
var $;
new (H = (v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), U = (O = o({
	context: p,
	subscribe: !0
}), A = i({ attribute: !1 }), M = i({ attribute: !1 }), P = i({ type: Boolean }), I = i({ type: Boolean }), R = i({ type: Boolean }), B = a(), "mobileMediaQuery"), _ = class extends (h = t) {
	constructor(...e) {
		super(...e), Y(this, U, void T(this)), Y(this, "mobileQuery", "(max-width: 768px)"), Y(this, "handleMobileMediaChange", (e) => {
			this.isMobile = e.matches;
		}), W(this, v, k(this, f)), W(this, y, j(this, [])), W(this, b, N(this)), W(this, x, F(this, !1)), W(this, S, L(this, !1)), W(this, C, z(this, !1)), W(this, w, V(this, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 768px)").matches)), Y(this, "handleManageAccess", () => {
			let e = this.fileExplorerContext.subjectUri;
			e && n(l, { props: {
				subjectUri: e,
				layout: this.fileExplorerContext.layout === "mobile" || this.isMobile ? "mobile" : "desktop"
			} });
		}), Y(this, "handleDelete", () => {
			let e = this.fileExplorerContext.subjectUri, t = this.logic;
			if (!e || !this.canDelete || !t) return;
			let n = e.split("/").filter(Boolean).pop() || "this resource", i = m(this.fileExplorerContext.store, e);
			u({
				logic: t.resource,
				subject: r(e),
				resourceName: n,
				isContainer: i,
				eventTarget: this
			});
		});
	}
	get fileExplorerContext() {
		return q(v, this);
	}
	set fileExplorerContext(e) {
		K(v, this, e);
	}
	get menuItems() {
		return q(y, this);
	}
	set menuItems(e) {
		K(y, this, e);
	}
	get logic() {
		return q(b, this);
	}
	set logic(e) {
		K(b, this, e);
	}
	get canEdit() {
		return q(x, this);
	}
	set canEdit(e) {
		K(x, this, e);
	}
	get canManageAccess() {
		return q(S, this);
	}
	set canManageAccess(e) {
		K(S, this, e);
	}
	get canDelete() {
		return q(C, this);
	}
	set canDelete(e) {
		K(C, this, e);
	}
	get isMobile() {
		return q(w, this);
	}
	set isMobile(e) {
		K(w, this, e);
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
		return this.fileExplorerContext.isDirty ? s`<span class="dirtyIndicator" title="This file has unsaved changes">Unsaved</span>` : c;
	}
	render() {
		let e = m(this.fileExplorerContext.store, this.fileExplorerContext.subjectUri), t = this.fileExplorerContext.canEdit, n = this.fileExplorerContext.layout === "mobile" || this.isMobile;
		return s`
      <div>
        ${this.renderDirtyIndicator()}
        ${!e && !n && this.canManageAccess ? s`
              <solid-ui-button
                class="file-explorer-header-action-button"
                variant="ghost"
                title="Manage Access"
                @click=${this.handleManageAccess}
              >
                <icon-lucide-user-round-cog slot="icon"></icon-lucide-user-round-cog>
                <span class="sr-only">Manage access</span>
              </solid-ui-button>
              ${t ? s`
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
                  ` : c}
            ` : c}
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
}, {e: [k, j, N, F, L, z, V, T], c: [$, E]} = ee(_, [
	[
		O,
		1,
		"fileExplorerContext"
	],
	[
		A,
		1,
		"menuItems"
	],
	[
		M,
		1,
		"logic"
	],
	[
		P,
		1,
		"canEdit"
	],
	[
		I,
		1,
		"canManageAccess"
	],
	[
		R,
		1,
		"canDelete"
	],
	[
		B,
		1,
		"isMobile"
	]
], D, 0, void 0, h), _), g = class extends ne {
	constructor() {
		super($), Y(this, "styles", d), E();
	}
}, Y(g, H, void 0), g)();
export { $ as default };

//# sourceMappingURL=FileExplorerHeaderControls.esm.js.map