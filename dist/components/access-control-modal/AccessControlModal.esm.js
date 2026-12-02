import "../../lib/components/index.esm.js";
import { html as e, nothing as t } from "lit";
import { property as n, state as r } from "lit/decorators.js";
import { label as i } from "../../utils/label.esm.js";
import { customElement as a } from "../../lib/components/decorators.esm.js";
import o from "../../lib/components/dialog-component/DialogComponent.esm.js";
import { error as s } from "../../lib/debug.esm.js";
import { Authenticated as c, Public as l, solidLogicSingleton as u } from "solid-logic";
import { sym as d } from "rdflib";
import "../../_virtual/~icons/lucide/circle-x.esm.js";
import "../../_virtual/~icons/lucide/folder.esm.js";
import "../../_virtual/~icons/lucide/folder-open.esm.js";
import "../../_virtual/~icons/lucide/lock-keyhole.esm.js";
import "../dialog/index.esm.js";
import "../dialog-content/index.esm.js";
import "../dialog-footer/index.esm.js";
import "../button/index.esm.js";
import "../combobox/index.esm.js";
import "../combobox-option/index.esm.js";
import "./AccessControlSharedAccess.esm.js";
import "./AccessControlGeneralAccess.esm.js";
import "./AccessControlErrors.esm.js";
import f from "./AccessControlModal.styles.css.esm.js";
import { createAccessGrantDrafts as p, getAccessGrantViewModels as m, getAuthenticatedAccessRole as h, getAuthorizationSubjectLabel as g, getChangedAccessGrants as _, getPublicAccessRole as v, stagePendingAccessGrant as y, validateAccessGrantScopes as b } from "./accessGrantDrafts.esm.js";
import { accessPrincipalOptionsProvider as x, resolveAccessTarget as S } from "./accessTargetResolver.esm.js";
import { applyAccessChanges as C } from "./applyAccessChanges.esm.js";
import { buildAccessChanges as w } from "./buildAccessChanges.esm.js";
// src/components/access-control-modal/AccessControlModal.ts
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, ee, te, ne, re, ie, ae, oe, K, q, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, J, Ie, Le;
function Y(e, t, n) {
	Re(e, t), t.set(e, n);
}
function Re(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function X(e, t, n) {
	return e.set(ze(e, t), n), n;
}
function Z(e, t) {
	return e.get(ze(e, t));
}
function ze(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Q(e, t, n) {
	return (t = Ve(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Be(e, t, n, r, i, a) {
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
				get: Ue(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || Ue(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return We(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : Ve(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function Ve(e) {
	var t = He(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function He(e, t) {
	if (typeof e != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Ue(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function We(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function Ge(e) {
	return e;
}
function Ke(e) {
	return e != null;
}
ne = [a("solid-ui-access-control-modal")];
var $;
new (Ie = (O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), j = /*#__PURE__*/ new WeakMap(), M = /*#__PURE__*/ new WeakMap(), N = /*#__PURE__*/ new WeakMap(), P = /*#__PURE__*/ new WeakMap(), F = /*#__PURE__*/ new WeakMap(), I = /*#__PURE__*/ new WeakMap(), L = /*#__PURE__*/ new WeakMap(), R = /*#__PURE__*/ new WeakMap(), z = /*#__PURE__*/ new WeakMap(), B = /*#__PURE__*/ new WeakMap(), V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), Le = (re = n({ attribute: !1 }), ae = n({ attribute: !1 }), K = r(), se = r(), le = r(), de = r(), pe = r(), he = r(), _e = r(), ye = r(), xe = r(), Ce = r(), Te = r(), De = r(), ke = r(), je = r(), Ne = r(), Fe = r(), "subjectUri"), D = class extends (T = o) {
	constructor(...e) {
		super(...e), Y(this, O, (ee(this), ie(this, void 0))), Y(this, k, oe(this, void 0)), Y(this, A, q(this, "")), Y(this, j, ce(this, "No Access")), Y(this, M, ue(this, "No Access")), Y(this, N, fe(this, "No Access")), Y(this, P, me(this, !1)), Y(this, F, ge(this, [])), Y(this, I, ve(this, [])), Y(this, L, be(this, [])), Y(this, R, Se(this, !0)), Y(this, z, we(this)), Y(this, B, Ee(this, !1)), Y(this, V, Oe(this, "")), Y(this, H, Ae(this, "folder+contents")), Y(this, U, Me(this, !1)), Y(this, W, Pe(this, !1)), Y(this, G, J(this, !1)), Q(this, "accessGrantLabelRequestVersion", 0), Q(this, "accessContextRequestVersion", 0), Q(this, "accessContextSubjectUri", void 0), Q(this, "stagedGrantSequence", 0), Q(this, "pendingPrincipalVersion", 0);
	}
	get [Le]() {
		return Z(O, this);
	}
	set subjectUri(e) {
		X(O, this, e);
	}
	get accessGrants() {
		return Z(k, this);
	}
	set accessGrants(e) {
		X(k, this, e);
	}
	get principalInputValue() {
		return Z(A, this);
	}
	set principalInputValue(e) {
		X(A, this, e);
	}
	get addAccessRoleValue() {
		return Z(j, this);
	}
	set addAccessRoleValue(e) {
		X(j, this, e);
	}
	get authenticatedAccessRoleValue() {
		return Z(M, this);
	}
	set authenticatedAccessRoleValue(e) {
		X(M, this, e);
	}
	get publicAccessRoleValue() {
		return Z(N, this);
	}
	set publicAccessRoleValue(e) {
		X(N, this, e);
	}
	get submitting() {
		return Z(P, this);
	}
	set submitting(e) {
		X(P, this, e);
	}
	get pendingAccessGrants() {
		return Z(F, this);
	}
	set pendingAccessGrants(e) {
		X(F, this, e);
	}
	get accessGrantDrafts() {
		return Z(I, this);
	}
	set accessGrantDrafts(e) {
		X(I, this, e);
	}
	get errors() {
		return Z(L, this);
	}
	set errors(e) {
		X(L, this, e);
	}
	get successfulChangesRefreshed() {
		return Z(R, this);
	}
	set successfulChangesRefreshed(e) {
		X(R, this, e);
	}
	get accessContext() {
		return Z(z, this);
	}
	set accessContext(e) {
		X(z, this, e);
	}
	get accessContextLoading() {
		return Z(B, this);
	}
	set accessContextLoading(e) {
		X(B, this, e);
	}
	get accessContextError() {
		return Z(V, this);
	}
	set accessContextError(e) {
		X(V, this, e);
	}
	get containerScope() {
		return Z(H, this);
	}
	set containerScope(e) {
		X(H, this, e);
	}
	get advancedSharingOpen() {
		return Z(U, this);
	}
	set advancedSharingOpen(e) {
		X(U, this, e);
	}
	get confirmingAdvancedExit() {
		return Z(W, this);
	}
	set confirmingAdvancedExit(e) {
		X(W, this, e);
	}
	get protectedTarget() {
		return Z(G, this);
	}
	set protectedTarget(e) {
		X(G, this, e);
	}
	close() {
		this.pendingPrincipalVersion++, super.close();
	}
	disconnectedCallback() {
		this.pendingPrincipalVersion++, this.accessGrantLabelRequestVersion++, this.accessContextRequestVersion++, this.errors = [], super.disconnectedCallback();
	}
	get inputError() {
		return this.errors.find((e) => e.action === "input")?.message ?? "";
	}
	get saveErrors() {
		return this.errors.filter((e) => e.action !== "input");
	}
	setInputError(e) {
		this.errors = [...this.errors.filter((e) => e.action !== "input"), e];
	}
	clearInputError() {
		this.errors = this.errors.filter((e) => e.action !== "input");
	}
	willUpdate(e) {
		super.willUpdate(e), e.has("subjectUri") && this.pendingPrincipalVersion++, e.has("accessGrants") && this.refreshScopedAccessGrantDrafts();
	}
	updated(e) {
		super.updated(e), e.has("subjectUri") && (this.advancedSharingOpen = !1, this.confirmingAdvancedExit = !1, this.loadAccessContext().catch((e) => {
			s("Failed to load access control context", e);
		})), e.has("accessGrants") && this.refreshAccessGrantLabels().catch((e) => {
			s("Failed to refresh access grant labels", e);
		}), e.has("accessContext") && !e.has("subjectUri") && this.refreshContainerScopeState();
	}
	refreshContainerScopeState() {
		this.isContainer() && this.accessContext && (this.containerScope = "folder+contents", this.refreshScopedAccessGrantDrafts());
	}
	async refreshAccessGrantLabels() {
		let e = ++this.accessGrantLabelRequestVersion, t = this.accessGrants, n = this.subjectUri, r = this.getScopedAccessGrants();
		r.length ? (await Promise.all(r.map(async (e) => {
			await Promise.all(e.agentGroup.map(async (e) => {
				try {
					await u.store.fetcher.load(d(e).doc());
				} catch {}
			}));
		})), e === this.accessGrantLabelRequestVersion && this.accessGrants === t && this.subjectUri === n && this.getScopedAccessGrants() === r && (this.accessGrantDrafts = this.accessGrantDrafts.map((e) => ({
			...e,
			subjectLabel: e.initialRole === "No Access" ? e.subjectLabel : g(e.authorization)
		})))) : this.accessGrantDrafts = [];
	}
	getDialogTitle() {
		let e = this.subjectUri ? d(this.subjectUri) : void 0, t = e ? i(e).trim() : "";
		return !t || t === "this resource" ? "Manage Access of \"this resource\"" : `Manage Access of "${t}"`;
	}
	isContainer() {
		return !!(this.subjectUri && new URL(this.subjectUri).pathname.endsWith("/"));
	}
	async loadAccessContext() {
		let e = ++this.accessContextRequestVersion, t = this.subjectUri;
		if (this.accessContext = void 0, this.accessContextSubjectUri = void 0, this.accessContextError = "", this.accessContextLoading = !!t, !t) this.accessContextLoading = !1;
		else try {
			let n = await u.acl.findEffectiveAcl(t);
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContext = n, this.accessContextSubjectUri = t, this.accessGrants?.length || (this.accessGrants = this.accessContext.authorizations), this.refreshContainerScopeState(), this.protectedTarget = u.acl.isProtectedResource(t), this.protectedTarget && this.refreshScopedAccessGrantDrafts();
		} catch (n) {
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContextError = n instanceof Error && n.message.trim() ? n.message : "Unable to load access settings for this resource.", s("Failed to load access control context", n);
		} finally {
			e === this.accessContextRequestVersion && this.subjectUri === t && (this.accessContextLoading = !1);
		}
	}
	async ensureAccessContext() {
		return this.subjectUri ? !this.isConnected || this.accessContextSubjectUri === this.subjectUri && this.accessContext && !this.accessContextError ? !0 : (await this.loadAccessContext(), this.accessContextSubjectUri === this.subjectUri && !!this.accessContext && !this.accessContextError) : !1;
	}
	canMutate() {
		return !this.isConnected || !this.subjectUri || !(!this.subjectUri || this.accessContextSubjectUri !== this.subjectUri || !this.accessContext || this.accessContextLoading || this.accessContextError);
	}
	async retryAccessContext() {
		await this.loadAccessContext();
	}
	getInheritedContainerDisplayName(e) {
		let t = d(e), n = u.resource.isStorageRoot(t), r = u.authn.currentUser(), a = (r ? u.profile.findStorage(r) : null)?.toString() === t.toString();
		return n || a ? "your main storage" : i(t);
	}
	renderSharingInformation() {
		if (!this.accessContext) return t;
		let n = this.accessContext.effectiveContainer, r = n ? this.getInheritedContainerDisplayName(n) : "the parent container.";
		return e`
      <div class="access-control-sharing-state-panel">
        <icon-lucide-lock-keyhole class="access-control-sharing-state-icon" aria-hidden="true"></icon-lucide-lock-keyhole>
        <div class="access-control-sharing-state-message">
          ${this.accessContext.inherited ? n ? e`<p>Permissions on this resource come from <span class="access-control-sharing-state-emphasis">${r}</span>.</p>` : e`<p>Permissions on this resource come from a parent folder, but no sharing rules are in place.</p>` : e`
              <div class="access-control-sharing-state-custom-row">
                <p>This resource has explicitly defined sharing permissions.</p>
                ${this.protectedTarget ? t : e`
                    <solid-ui-button
                      type="button"
                      variant="tertiary"
                      aria-label="Reset sharing"
                      @click=${this.onResetToDefault}
                    >
                      Reset
                    </solid-ui-button>
                  `}
              </div>
            `}
          ${this.protectedTarget ? e`<p class="access-control-sharing-state-protected-message">This is a protected storage resource. Its primary access-control settings cannot be changed here.</p>` : t}
        </div>
      </div>
    `;
	}
	getSelectedContainerScope() {
		return this.containerScope;
	}
	shouldShowContainerScope() {
		let e = this.getSharedAccessViewModels().some((e) => e.scope !== void 0 && e.scope !== "folder+contents");
		return this.isContainer() && !this.protectedTarget && (e || this.advancedSharingOpen);
	}
	renderAccessContextState() {
		return this.accessContextLoading ? e`<p role="status">Loading access settings...</p>` : this.accessContextError ? e`
        <solid-ui-error-state
          title="Could not load access settings"
          message=${this.accessContextError}
        >
          <solid-ui-button type="button" variant="secondary" @click=${this.retryAccessContext}>
            Retry
          </solid-ui-button>
        </solid-ui-error-state>
      ` : this.accessContext ? t : e`<p role="status">Access settings are not ready yet.</p>`;
	}
	getScopedAccessGrants() {
		return this.accessGrants ?? [];
	}
	refreshScopedAccessGrantDrafts() {
		let e = this.getScopedAccessGrants();
		this.accessGrantDrafts = p(e, {
			resource: this.subjectUri,
			inherited: this.accessContext?.inherited
		}), this.isContainer() && this.accessContext && this.accessGrantDrafts.some((e) => e.scope !== void 0 && e.scope !== "folder+contents") && (this.advancedSharingOpen = !0), this.authenticatedAccessRoleValue = h(e), this.publicAccessRoleValue = v(e);
	}
	getSharedAccessViewModels() {
		let e = this.pendingAccessGrants.map((e, t) => ({
			grant: e,
			index: t
		})).filter(({ grant: e }) => e.role !== "No Access").map(({ grant: e, index: t }) => ({
			id: `pending:${t}`,
			authorization: {
				agent: e.subjectType === "agent" ? [e.subjectValue] : [],
				agentGroup: e.subjectType === "agentGroup" ? [e.subjectValue] : [],
				agentClass: [],
				origin: e.subjectType === "origin" ? [e.subjectValue] : [],
				mode: []
			},
			role: e.role,
			initialRole: e.role,
			initialScope: void 0,
			scope: e.scope ?? "folder+contents",
			subjectLabel: e.label,
			subjects: [{
				type: e.subjectType,
				iri: e.subjectValue
			}]
		}));
		return [...m(this.accessGrantDrafts), ...e];
	}
	render() {
		let n = this.getDialogTitle();
		return e`
      <solid-ui-dialog title=${n}>
        <form @submit=${this.onSubmit}>
          <solid-ui-dialog-content>
            ${this.renderAccessContextState()}
          <solid-ui-access-control-add-access
              .disabled=${!this.canMutate()}
              .principalInputValue=${this.principalInputValue}
              .addAccessRoleValue=${this.addAccessRoleValue}
              .pendingAccessGrants=${this.pendingAccessGrants}
              .showAdvancedToggle=${this.isContainer() && !this.protectedTarget}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .inputError=${this.inputError}
              .asyncOptionsProvider=${x}
              @target-input=${this.onPrincipalInput}
              @target-selected=${this.onPrincipalSelect}
              @role-changed=${this.onAddAccessRoleInput}
              @pending-grant-removed=${this.onPendingGrantRemoved}
              @advanced-sharing-changed=${this.onAdvancedSharingChanged}
            ></solid-ui-access-control-add-access>
            <solid-ui-access-control-shared-access
              .disabled=${!this.canMutate()}
              .accessGrantViewModels=${this.getSharedAccessViewModels()}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              @access-grant-role-changed=${this.onAccessGrantRoleInput}
              @access-grant-scope-changed=${this.onAccessGrantScopeInput}
            ></solid-ui-access-control-shared-access>
            <solid-ui-access-control-general-access
              .disabled=${!this.canMutate()}
              .subjectUri=${this.subjectUri}
              .authenticatedAccessRoleValue=${this.authenticatedAccessRoleValue}
              .publicAccessRoleValue=${this.publicAccessRoleValue}
              @authenticated-role-changed=${this.onAuthenticatedAccessRoleInput}
              @public-role-changed=${this.onPublicAccessRoleInput}
            ></solid-ui-access-control-general-access>
            ${this.renderSharingInformation()}
            <solid-ui-access-control-errors
              .errors=${this.saveErrors}
              .successfulChangesRefreshed=${this.successfulChangesRefreshed}
              @close=${this.onCancelClick}
            ></solid-ui-access-control-errors>
          </solid-ui-dialog-content>

          <solid-ui-dialog-footer>
            <div class="access-control-footer-actions">
              <solid-ui-button
                variant="secondary"
                @click=${this.onCancelClick}
              >
                Cancel
              </solid-ui-button>
              <solid-ui-button
                ?disabled=${!this.canMutate() || !this.hasUnsavedChanges() || this.submitting || this.saveErrors.length > 0}
                ?loading=${this.submitting}
                type="button"
                @click=${this.onSaveClick}
              >
                Save Changes
              </solid-ui-button>
            </div>
          </solid-ui-dialog-footer>
        </form>
        ${this.confirmingAdvancedExit ? e`
            <dialog
              class="access-control-mode-confirmation"
              aria-labelledby="access-control-mode-title"
              aria-describedby="access-control-mode-description"
              @cancel=${this.onAdvancedExitCancel}
            >
              <h2 id="access-control-mode-title">Leave Advanced with unsaved changes?</h2>
              <p id="access-control-mode-description">
                Keep your changes or discard all unsaved edits in this dialog.
                Keeping changes will not merge folder and contents permissions.
                Nothing is saved until you choose Save Changes.
              </p>
              <div class="access-control-mode-actions">
                <solid-ui-button variant="secondary" @click=${() => this.finishAdvancedExit("stay")}>
                  Stay in Advanced
                </solid-ui-button>
                <solid-ui-button variant="secondary" @click=${() => this.finishAdvancedExit("discard")}>
                  Discard Changes and Switch
                </solid-ui-button>
                <solid-ui-button @click=${() => this.finishAdvancedExit("keep")}>
                  Keep Changes and Switch
                </solid-ui-button>
              </div>
            </dialog>
          ` : t}
      </solid-ui-dialog>
    `;
	}
	async onSubmit(e) {
		e.preventDefault(), this.submitting || (!this.isConnected || await this.ensureAccessContext()) && await this.commitPrincipalFromInputSafely();
	}
	async onSaveClick() {
		if (this.submitting || this.isConnected && !await this.ensureAccessContext() || this.principalInputValue.trim() && !await this.commitPrincipalFromInputSafely()) return;
		let e = this.isContainer() && !this.protectedTarget ? this.getSelectedContainerScope() : "file";
		await this.saveAccessChanges(e === "folder" ? "container" : e);
	}
	onCancelClick() {
		this.close();
	}
	async onResetToDefault() {
		if (this.subjectUri && this.canMutate() && this.accessContext && !this.accessContext.inherited && !this.submitting) {
			this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input");
			try {
				await u.acl.resetToDefault(this.subjectUri), await this.loadAccessContext();
				let e = await u.acl.findAccessGrants(this.subjectUri);
				this.accessGrants = this.accessContext?.inherited ? this.accessContext.authorizations : e;
			} catch (e) {
				this.errors = [...this.errors, {
					action: "reset",
					targetUri: this.subjectUri,
					label: "Custom sharing",
					message: e instanceof Error ? e.message : "Unable to reset sharing."
				}], s("Failed to reset access control", e);
			} finally {
				this.submitting = !1;
			}
		}
	}
	async onAdvancedSharingChanged(e) {
		if (!(!this.canMutate() || this.submitting || this.confirmingAdvancedExit)) {
			if (!e.detail.open && this.advancedSharingOpen && this.hasUnsavedChanges()) {
				this.confirmingAdvancedExit = !0, await this.updateComplete;
				let e = this.renderRoot.querySelector(".access-control-mode-confirmation");
				typeof e?.showModal == "function" ? e.showModal() : e?.setAttribute("open", "");
			} else this.advancedSharingOpen = e.detail.open;
		}
	}
	onAdvancedExitCancel(e) {
		e.preventDefault(), this.finishAdvancedExit("stay");
	}
	finishAdvancedExit(e) {
		this.renderRoot.querySelector(".access-control-mode-confirmation")?.close?.(), this.confirmingAdvancedExit = !1, e !== "stay" && (e === "discard" && (this.pendingPrincipalVersion++, this.pendingAccessGrants = [], this.principalInputValue = "", this.addAccessRoleValue = "No Access", this.clearInputError(), this.refreshScopedAccessGrantDrafts()), this.advancedSharingOpen = !1);
	}
	onAccessGrantScopeInput(e) {
		if (this.canMutate()) {
			if (this.clearInputError(), e.detail.id.startsWith("pending:")) {
				let t = Number(e.detail.id.slice(8));
				this.pendingAccessGrants = this.pendingAccessGrants.map((n, r) => r === t ? {
					...n,
					scope: e.detail.scope
				} : n);
			} else this.accessGrantDrafts = this.accessGrantDrafts.map((t) => t.id === e.detail.id ? {
				...t,
				scope: e.detail.scope
			} : t);
		}
	}
	async saveAccessChanges(e = "file") {
		if (this.submitting || !this.canMutate()) return;
		let t = this.pendingAccessGrants.find((e) => e.role === "No Access");
		if (t) {
			this.setInputError({
				action: "input",
				targetUri: t.subjectValue,
				label: t.label,
				message: "Choose an access role for the pending additions before saving."
			});
			return;
		}
		if (this.isContainer() && !this.protectedTarget) {
			let e = b(this.getSharedAccessViewModels());
			if (e) {
				this.setInputError(e);
				return;
			}
		}
		let n = _(this.accessGrantDrafts), r = this.getGeneralAccessChanges();
		if ((this.pendingAccessGrants.length || n.length || r.length) && this.subjectUri) {
			this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input"), this.successfulChangesRefreshed = !0;
			try {
				let t = w({
					pendingAccessGrants: this.pendingAccessGrants,
					generalAccessChanges: r,
					changedAccessGrants: n
				}), i = await C(this.subjectUri, t, { containerScope: e });
				if (i.length) {
					this.errors = [...this.errors, ...i], this.principalInputValue = "", this.pendingAccessGrants = [];
					try {
						this.accessGrants = await u.acl.findAccessGrants(this.subjectUri);
					} catch (e) {
						this.successfulChangesRefreshed = !1, this.errors = [...this.errors, {
							action: "save",
							targetUri: this.subjectUri,
							label: "Shared with list",
							message: e instanceof Error ? e.message : "Unable to refresh the access list."
						}], s("Failed to refresh access grants after save errors", e);
					}
					s("Failed to save some access changes", i);
					return;
				}
				this.principalInputValue = "", this.pendingAccessGrants = [], this.close();
			} catch (e) {
				this.errors = [...this.errors, {
					action: "save",
					targetUri: this.subjectUri ?? "",
					label: "Access changes",
					message: e instanceof Error ? e.message : "Unexpected error while saving access changes."
				}];
			} finally {
				this.submitting = !1;
			}
		}
	}
	onPrincipalInput(e) {
		this.canMutate() && (this.principalInputValue = e.detail.value, this.clearInputError());
	}
	onPrincipalSelect(e) {
		this.canMutate() && this.queuePendingPrincipal(e.detail.value, this.addAccessRoleValue, e.detail.label, void 0, e.detail.targetKind, e.detail.subjectType);
	}
	getGeneralAccessChanges() {
		if (!this.subjectUri) return [];
		let e = this.getScopedAccessGrants(), t = h(e), n = v(e);
		return [this.authenticatedAccessRoleValue === t ? void 0 : {
			subject: c,
			role: this.authenticatedAccessRoleValue,
			label: "Authenticated users"
		}, this.publicAccessRoleValue === n ? void 0 : {
			subject: l,
			role: this.publicAccessRoleValue,
			label: "Public"
		}].filter(Ke);
	}
	onAddAccessRoleInput(e) {
		if (!this.canMutate()) return;
		let t = e.detail.role;
		if (t === "No Access" || !this.pendingAccessGrants.length) {
			this.addAccessRoleValue = t;
			return;
		}
		let n = this.pendingAccessGrants.map((e) => ({
			id: this.isContainer() && !this.protectedTarget && this.advancedSharingOpen ? `staged:${++this.stagedGrantSequence}` : `staged:${JSON.stringify([
				e.subjectType,
				e.subjectValue,
				e.scope ?? "folder+contents"
			])}`,
			authorization: {
				agent: e.subjectType === "agent" ? [e.subjectValue] : [],
				agentGroup: e.subjectType === "agentGroup" ? [e.subjectValue] : [],
				agentClass: [],
				origin: e.subjectType === "origin" ? [e.subjectValue] : [],
				mode: []
			},
			role: t,
			initialRole: "No Access",
			initialScope: void 0,
			scope: e.scope ?? "folder+contents",
			subjectLabel: e.label,
			subjects: [{
				type: e.subjectType,
				iri: e.subjectValue
			}]
		})), r = new Map(this.accessGrantDrafts.map((e) => [e.id, e]));
		for (let e of n) {
			let t = r.get(e.id);
			r.set(e.id, t ? {
				...t,
				role: e.role
			} : e);
		}
		this.accessGrantDrafts = [...r.values()], this.pendingAccessGrants = [], this.addAccessRoleValue = "No Access";
	}
	onAuthenticatedAccessRoleInput(e) {
		this.canMutate() && (this.authenticatedAccessRoleValue = e.detail.role);
	}
	onPublicAccessRoleInput(e) {
		this.canMutate() && (this.publicAccessRoleValue = e.detail.role);
	}
	onAccessGrantRoleInput(e) {
		if (this.canMutate()) {
			if (this.clearInputError(), e.detail.id.startsWith("pending:")) {
				let t = Number(e.detail.id.slice(8));
				this.pendingAccessGrants = this.pendingAccessGrants.map((n, r) => r === t ? {
					...n,
					role: e.detail.role
				} : n), this.addAccessRoleValue = e.detail.role;
			} else this.accessGrantDrafts = this.accessGrantDrafts.map((t) => t.id === e.detail.id ? {
				...t,
				role: e.detail.role
			} : t);
		}
	}
	onPendingGrantRemoved(e) {
		if (!this.canMutate()) return;
		let t = this.pendingAccessGrants[e.detail.index];
		if (t?.automaticSplit) {
			let { draftId: n, previousScope: r } = t.automaticSplit;
			n ? this.accessGrantDrafts = this.accessGrantDrafts.map((e) => e.id === n && e.scope === "folder" ? {
				...e,
				scope: r
			} : e) : this.pendingAccessGrants = this.pendingAccessGrants.map((n, i) => i !== e.detail.index && n.subjectType === t.subjectType && n.subjectValue === t.subjectValue && n.scope === "folder" ? {
				...n,
				scope: r
			} : n);
		}
		this.pendingAccessGrants = this.pendingAccessGrants.filter((t, n) => n !== e.detail.index);
	}
	hasUnsavedChanges() {
		return !!(this.pendingAccessGrants.length || this.principalInputValue.trim() || _(this.accessGrantDrafts).length || this.getGeneralAccessChanges().length);
	}
	async commitPrincipalFromInput() {
		if (!this.canMutate()) return !1;
		let e = this.principalInputValue.trim();
		return e ? this.queuePendingPrincipal(e, this.addAccessRoleValue, void 0, e) : !1;
	}
	async commitPrincipalFromInputSafely() {
		let e = this.principalInputValue.trim();
		try {
			return await this.commitPrincipalFromInput();
		} catch (t) {
			return this.principalInputValue.trim() === e ? (this.setInputError({
				action: "input",
				label: "Access target",
				targetUri: this.principalInputValue.trim(),
				message: "We could not verify this access target. Check the value and try again."
			}), s("Failed to commit pending access grants", t), !1) : (s("Ignored stale access-target validation error", t), !1);
		}
	}
	async queuePendingPrincipal(e, t = this.addAccessRoleValue, n, r, i, a) {
		let o = this.pendingPrincipalVersion, c = this.subjectUri, l = r ?? this.principalInputValue.trim(), u = await this.createPendingAccessGrant(e, t, n, i, a);
		if (o !== this.pendingPrincipalVersion || c !== this.subjectUri) return !1;
		if ("error" in u) return this.principalInputValue.trim() === l && this.setInputError(u.error), s("Failed to add access grant:", u.error.message), !1;
		let d = y(this.accessGrantDrafts, this.pendingAccessGrants, u.grant, this.isContainer() && !this.protectedTarget && this.advancedSharingOpen, `split:${++this.stagedGrantSequence}`);
		return "error" in d ? (this.setInputError(d.error), !1) : (this.accessGrantDrafts = d.drafts, this.pendingAccessGrants = d.pending, this.principalInputValue.trim() === l && (this.clearInputError(), this.principalInputValue = ""), !0);
	}
	async createPendingAccessGrant(e, t = this.addAccessRoleValue, n, r, i) {
		try {
			let a = e.trim(), o = i ? {
				subjectType: i,
				subjectValue: a,
				label: n?.trim() || a,
				targetKind: void 0
			} : await S(a, n);
			return o ? { grant: {
				subjectType: o.subjectType,
				subjectValue: o.subjectValue,
				role: t,
				label: o.label,
				scope: this.isContainer() && !this.protectedTarget ? this.containerScope : void 0,
				targetKind: r ?? o.targetKind
			} } : { error: {
				action: "input",
				label: "Access target",
				targetUri: a,
				message: "Could not verify this access target"
			} };
		} catch (t) {
			return { error: {
				action: "input",
				label: "Access target",
				targetUri: e,
				message: t instanceof Error && t.message.trim() ? t.message : "Could not verify this access target"
			} };
		}
	}
}, {e: [ie, oe, q, ce, ue, fe, me, ge, ve, be, Se, we, Ee, Oe, Ae, Me, Pe, J, ee], c: [$, te]} = Be(D, [
	[
		re,
		1,
		"subjectUri"
	],
	[
		ae,
		1,
		"accessGrants"
	],
	[
		K,
		1,
		"principalInputValue"
	],
	[
		se,
		1,
		"addAccessRoleValue"
	],
	[
		le,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		de,
		1,
		"publicAccessRoleValue"
	],
	[
		pe,
		1,
		"submitting"
	],
	[
		he,
		1,
		"pendingAccessGrants"
	],
	[
		_e,
		1,
		"accessGrantDrafts"
	],
	[
		ye,
		1,
		"errors"
	],
	[
		xe,
		1,
		"successfulChangesRefreshed"
	],
	[
		Ce,
		1,
		"accessContext"
	],
	[
		Te,
		1,
		"accessContextLoading"
	],
	[
		De,
		1,
		"accessContextError"
	],
	[
		ke,
		1,
		"containerScope"
	],
	[
		je,
		1,
		"advancedSharingOpen"
	],
	[
		Ne,
		1,
		"confirmingAdvancedExit"
	],
	[
		Fe,
		1,
		"protectedTarget"
	]
], ne, 0, void 0, T), D), E = class extends Ge {
	constructor() {
		super($), Q(this, "styles", f), te();
	}
}, Q(E, Ie, void 0), E)();
export { $ as default };

//# sourceMappingURL=AccessControlModal.esm.js.map