import "../../lib/components/index.esm.js";
import { customElement as e } from "../../lib/components/decorators.esm.js";
import t from "../../lib/components/web-component/WebComponent.esm.js";
import { property as n } from "lit/decorators.js";
import { html as r, nothing as i } from "lit";
import "../button/index.esm.js";
import "../menu/index.esm.js";
import "../menu-item/index.esm.js";
import "../../_virtual/~icons/lucide/ellipsis-vertical.esm.js";
import "../../_virtual/~icons/lucide/user-round-cog.esm.js";
import "../../_virtual/~icons/lucide/pencil.esm.js";
import "../../_virtual/~icons/lucide/file.esm.js";
import "../../_virtual/~icons/lucide/square-arrow-out-up-right.esm.js";
import "../../_virtual/~icons/lucide/trash-2.esm.js";
import a from "./ResourceActionsMenu.styles.css.esm.js";
import { isContainerSubject as o } from "../../utils/podUtils.esm.js";
// src/components/resource-actions-menu/ResourceActionsMenu.ts
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, ee, I, L, R, z, B, V, H, U, W, G, K;
function q(e, t, n) {
	te(e, t), t.set(e, n);
}
function te(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function J(e, t, n) {
	return e.set(X(e, t), n), n;
}
function Y(e, t) {
	return e.get(X(e, t));
}
function X(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Z(e, t, n) {
	return (t = Q(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ne(e, t, n, r, i, a) {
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
				get: ie(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ie(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return ae(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : Q(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function Q(e) {
	var t = re(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function re(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = re.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ie(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ae(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function oe(e) {
	return e;
}
C = [e("solid-ui-resource-actions-menu")];
var $;
new (G = (u = /*#__PURE__*/ new WeakMap(), d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), m = /*#__PURE__*/ new WeakMap(), h = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), K = (w = n({ attribute: !1 }), E = n({ type: String }), O = n({ attribute: !1 }), A = n({ attribute: !1 }), M = n({ attribute: !1 }), P = n({ type: Boolean }), ee = n({ type: Boolean }), L = n({ type: Boolean }), z = n({ type: Boolean }), V = n({
	type: Boolean,
	attribute: "show-access-in-menu"
}), U = n({ attribute: !1 }), "store"), l = class extends (s = t) {
	constructor(...e) {
		super(...e), q(this, u, (x(this), T(this))), q(this, d, D(this)), q(this, f, k(this, void 0)), q(this, p, j(this, void 0)), q(this, m, N(this, void 0)), q(this, h, F(this, !1)), q(this, g, I(this, !1)), q(this, _, R(this, !1)), q(this, v, B(this, !1)), q(this, y, H(this, !1)), q(this, b, W(this, []));
	}
	get [K]() {
		return Y(u, this);
	}
	set store(e) {
		J(u, this, e);
	}
	get subjectUri() {
		return Y(d, this);
	}
	set subjectUri(e) {
		J(d, this, e);
	}
	get handleAccessClick() {
		return Y(f, this);
	}
	set handleAccessClick(e) {
		J(f, this, e);
	}
	get handleEditingClick() {
		return Y(p, this);
	}
	set handleEditingClick(e) {
		J(p, this, e);
	}
	get handleDeleteClick() {
		return Y(m, this);
	}
	set handleDeleteClick(e) {
		J(m, this, e);
	}
	get paneSupportsEditing() {
		return Y(h, this);
	}
	set paneSupportsEditing(e) {
		J(h, this, e);
	}
	get canEdit() {
		return Y(g, this);
	}
	set canEdit(e) {
		J(g, this, e);
	}
	get canManageAccess() {
		return Y(_, this);
	}
	set canManageAccess(e) {
		J(_, this, e);
	}
	get isMobile() {
		return Y(v, this);
	}
	set isMobile(e) {
		J(v, this, e);
	}
	get showAccessInMenu() {
		return Y(y, this);
	}
	set showAccessInMenu(e) {
		J(y, this, e);
	}
	get menuItems() {
		return Y(b, this);
	}
	set menuItems(e) {
		J(b, this, e);
	}
	render() {
		let e = !o(this.store, this.subjectUri) && this.isMobile && this.paneSupportsEditing && this.canEdit && !!this.handleEditingClick, t = this.canManageAccess && !!this.handleAccessClick && (this.showAccessInMenu || this.isMobile), n = this.menuItems.filter((e) => typeof e.action == "function");
		return r`
      <solid-ui-menu>
        <solid-ui-button
          slot="trigger"
          class="file-explorer-header-more-button"
          variant="ghost"
          title="More options"
          aria-label="More options"
        >
          <icon-lucide-ellipsis-vertical slot="icon" class="ellipsisIcon"></icon-lucide-ellipsis-vertical>
          <span class="sr-only">More options</span>
        </solid-ui-button>
        ${n.map((e) => r`
          <solid-ui-menu-item @solid-ui-select=${(t) => e.action(t)}>
            ${typeof e.icon == "string" ? r`<img slot="left-icon" src=${e.icon} alt="">` : e.icon ?? r`<icon-lucide-file slot="left-icon" aria-hidden="true"></icon-lucide-file>`}
            ${e.label}
          </solid-ui-menu-item>
        `)}
        ${this.subjectUri ? r`
              <solid-ui-menu-item href=${this.subjectUri}>
                <icon-lucide-square-arrow-out-up-right slot="left-icon"></icon-lucide-square-arrow-out-up-right>
                Open in New Tab
              </solid-ui-menu-item>
            ` : i}
        ${e ? r`
              <solid-ui-menu-item @solid-ui-select=${this.handleEditingClick}>
                <icon-lucide-pencil slot="left-icon"></icon-lucide-pencil>
                Edit
              </solid-ui-menu-item>
            ` : i}
        ${this.handleDeleteClick ? r`
              <solid-ui-menu-item @solid-ui-select=${this.handleDeleteClick}>
                <icon-lucide-trash-2 slot="left-icon" aria-hidden="true"></icon-lucide-trash-2>
                Delete
              </solid-ui-menu-item>
            ` : i}
        ${t ? r`
              <solid-ui-menu-item @solid-ui-select=${this.handleAccessClick}>
                <icon-lucide-user-round-cog slot="left-icon"></icon-lucide-user-round-cog>
                Manage Access
              </solid-ui-menu-item>
            ` : i}
      </solid-ui-menu>
    `;
	}
}, {e: [T, D, k, j, N, F, I, R, B, H, W, x], c: [$, S]} = ne(l, [
	[
		w,
		1,
		"store"
	],
	[
		E,
		1,
		"subjectUri"
	],
	[
		O,
		1,
		"handleAccessClick"
	],
	[
		A,
		1,
		"handleEditingClick"
	],
	[
		M,
		1,
		"handleDeleteClick"
	],
	[
		P,
		1,
		"paneSupportsEditing"
	],
	[
		ee,
		1,
		"canEdit"
	],
	[
		L,
		1,
		"canManageAccess"
	],
	[
		z,
		1,
		"isMobile"
	],
	[
		V,
		1,
		"showAccessInMenu"
	],
	[
		U,
		1,
		"menuItems"
	]
], C, 0, void 0, s), l), c = class extends oe {
	constructor() {
		super($), Z(this, "styles", a), S();
	}
}, Z(c, G, void 0), c)();
export { $ as default };

//# sourceMappingURL=ResourceActionsMenu.esm.js.map