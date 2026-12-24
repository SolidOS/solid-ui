import "../../lib/components/index.esm.js";
import "../../lib/dialogs/index.esm.js";
import { customElement as e } from "../../lib/components/decorators.esm.js";
import i from "../../lib/components/dialog-component/DialogComponent.esm.js";
import { html as a, nothing as k } from "lit";
import { property as t, state as n } from "lit/decorators.js";
import { label as o } from "../../utils/label.esm.js";
import { error as s } from "../../lib/debug.esm.js";
import { showDialog as c } from "../../lib/dialogs/helpers.esm.js";
import { Authenticated as l, Public as u, solidLogicSingleton as d } from "solid-logic";
import { sym as f } from "rdflib";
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
import "./AccessControlAddAccess.esm.js";
import "./AccessControlSharedAccess.esm.js";
import "./AccessControlGeneralAccess.esm.js";
import "./AccessControlErrors.esm.js";
import p from "./AdvancedSharingExitConfirmation.esm.js";
import m from "./AccessControlModal.styles.css.esm.js";
import { accessScopesOverlap as h, createAccessGrantDrafts as g, getAccessGrantViewModels as _, getAuthenticatedAccessRole as v, getAuthorizationRole as y, getAuthorizationSubjectLabel as b, getChangedAccessGrants as x, getGeneralAccessEntries as S, getGeneralAccessScope as C, getPublicAccessRole as w, stagePendingAccessGrant as ee, validateAccessGrantScopes as te } from "./accessGrantDrafts.esm.js";
import { ACCESS_DIRECTORY_SOURCES as ne, resolveAccessTarget as T } from "./accessTargetResolver.esm.js";
import { applyAccessChanges as E } from "./applyAccessChanges.esm.js";
import { buildAccessChanges as D } from "./buildAccessChanges.esm.js";
// src/components/access-control-modal/AccessControlModal.ts
var O, r, re, ie, ae, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, oe, se, ce, le, ue, de, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, ei, ti, ni, ri, ii, ai, oi, si, ci;
function Y(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function X(e, t, n) {
	return e.set(li(e, t), n), n;
}
function Z(e, t) {
	return e.get(li(e, t));
}
function li(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Q(e, t, n) {
	return (t = ui(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ui(e) {
	var t = di(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function di(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = di.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ea(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ta(e) {
	return e;
}
function $(e) {
	return e === "Owner" || e === "Admin";
}
function na(e) {
	return !e.condition?.length && $(y(e));
}
le = [e("solid-ui-access-control-modal")];
var ra;
new (si = (ie = /*#__PURE__*/ new WeakMap(), ae = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), j = /*#__PURE__*/ new WeakMap(), M = /*#__PURE__*/ new WeakMap(), N = /*#__PURE__*/ new WeakMap(), P = /*#__PURE__*/ new WeakMap(), F = /*#__PURE__*/ new WeakMap(), I = /*#__PURE__*/ new WeakMap(), L = /*#__PURE__*/ new WeakMap(), R = /*#__PURE__*/ new WeakMap(), z = /*#__PURE__*/ new WeakMap(), B = /*#__PURE__*/ new WeakMap(), V = /*#__PURE__*/ new WeakMap(), H = /*#__PURE__*/ new WeakMap(), U = /*#__PURE__*/ new WeakMap(), W = /*#__PURE__*/ new WeakMap(), G = /*#__PURE__*/ new WeakMap(), K = /*#__PURE__*/ new WeakMap(), q = /*#__PURE__*/ new WeakMap(), J = /*#__PURE__*/ new WeakMap(), oe = /*#__PURE__*/ new WeakMap(), ci = (ue = t({ attribute: !1 }), et = t({ attribute: !1 }), nt = t({ reflect: !0 }), it = n(), ot = n(), ct = n(), ut = n(), en = n(), nn = n(), an = n(), sn = n(), ln = n(), dn = n(), tr = n(), rr = n(), ar = n(), sr = n(), lr = n(), dr = n(), ti = n(), ri = n(), ai = n(), "subjectUri"), re = class extends (O = i) {
	constructor(...e) {
		super(...e), Y(this, ie, (se(this), de(this, void 0))), Y(this, ae, tt(this, void 0)), Y(this, A, rt(this, "desktop")), Y(this, j, at(this, "")), Y(this, M, st(this, "No Access")), Y(this, N, lt(this, "No Access")), Y(this, P, dt(this, "No Access")), Y(this, F, tn(this, !1)), Y(this, I, rn(this, [])), Y(this, L, on(this, [])), Y(this, R, cn(this, [])), Y(this, z, un(this, !0)), Y(this, B, er(this)), Y(this, V, nr(this, !1)), Y(this, H, ir(this, "")), Y(this, U, or(this, "folder+contents")), Y(this, W, cr(this, !1)), Y(this, G, ur(this, "folder+contents")), Y(this, K, ei(this, "folder+contents")), Y(this, q, ni(this, [])), Y(this, J, ii(this, [])), Q(this, "authenticatedAccessEntriesInitial", []), Q(this, "publicAccessEntriesInitial", []), Q(this, "confirmingAdvancedExit", !1), Q(this, "advancedExitConfirmation", void 0), Q(this, "accessControlLifecycleVersion", 0), Y(this, oe, oi(this, !1)), Q(this, "accessGrantLabelRequestVersion", 0), Q(this, "accessContextRequestVersion", 0), Q(this, "accessContextSubjectUri", void 0), Q(this, "stagedGrantSequence", 0), Q(this, "pendingPrincipalVersion", 0);
	}
	get [ci]() {
		return Z(ie, this);
	}
	set subjectUri(e) {
		X(ie, this, e);
	}
	get accessGrants() {
		return Z(ae, this);
	}
	set accessGrants(e) {
		X(ae, this, e);
	}
	get layout() {
		return Z(A, this);
	}
	set layout(e) {
		X(A, this, e);
	}
	get principalInputValue() {
		return Z(j, this);
	}
	set principalInputValue(e) {
		X(j, this, e);
	}
	get addAccessRoleValue() {
		return Z(M, this);
	}
	set addAccessRoleValue(e) {
		X(M, this, e);
	}
	get authenticatedAccessRoleValue() {
		return Z(N, this);
	}
	set authenticatedAccessRoleValue(e) {
		X(N, this, e);
	}
	get publicAccessRoleValue() {
		return Z(P, this);
	}
	set publicAccessRoleValue(e) {
		X(P, this, e);
	}
	get submitting() {
		return Z(F, this);
	}
	set submitting(e) {
		X(F, this, e);
	}
	get pendingAccessGrants() {
		return Z(I, this);
	}
	set pendingAccessGrants(e) {
		X(I, this, e);
	}
	get accessGrantDrafts() {
		return Z(L, this);
	}
	set accessGrantDrafts(e) {
		X(L, this, e);
	}
	get errors() {
		return Z(R, this);
	}
	set errors(e) {
		X(R, this, e);
	}
	get successfulChangesRefreshed() {
		return Z(z, this);
	}
	set successfulChangesRefreshed(e) {
		X(z, this, e);
	}
	get accessContext() {
		return Z(B, this);
	}
	set accessContext(e) {
		X(B, this, e);
	}
	get accessContextLoading() {
		return Z(V, this);
	}
	set accessContextLoading(e) {
		X(V, this, e);
	}
	get accessContextError() {
		return Z(H, this);
	}
	set accessContextError(e) {
		X(H, this, e);
	}
	get containerScope() {
		return Z(U, this);
	}
	set containerScope(e) {
		X(U, this, e);
	}
	get advancedSharingOpen() {
		return Z(W, this);
	}
	set advancedSharingOpen(e) {
		X(W, this, e);
	}
	get authenticatedAccessScope() {
		return Z(G, this);
	}
	set authenticatedAccessScope(e) {
		X(G, this, e);
	}
	get publicAccessScope() {
		return Z(K, this);
	}
	set publicAccessScope(e) {
		X(K, this, e);
	}
	get authenticatedAccessEntries() {
		return Z(q, this);
	}
	set authenticatedAccessEntries(e) {
		X(q, this, e);
	}
	get publicAccessEntries() {
		return Z(J, this);
	}
	set publicAccessEntries(e) {
		X(J, this, e);
	}
	get protectedTarget() {
		return Z(oe, this);
	}
	set protectedTarget(e) {
		X(oe, this, e);
	}
	close() {
		this.pendingPrincipalVersion++, this.invalidateAdvancedExitConfirmation(), super.close();
	}
	disconnectedCallback() {
		this.pendingPrincipalVersion++, this.invalidateAdvancedExitConfirmation(), this.accessGrantLabelRequestVersion++, this.accessContextRequestVersion++, this.errors = [], super.disconnectedCallback();
	}
	get inputError() {
		return this.errors.find((e) => e.action === "input")?.message ?? "";
	}
	get saveErrors() {
		return this.errors.filter((e) => e.action !== "input");
	}
	get hasSaveFailure() {
		return this.saveErrors.some((e) => e.action !== "validation");
	}
	get hasOwnerAccess() {
		let e = (e) => e.initialRole !== "No Access" && e.subjects.every((t) => this.accessGrantDrafts.some((n) => n !== e && n.initialRole === "No Access" && n.role !== "No Access" && n.subjects.some((e) => e.type === t.type && e.iri === t.iri) && h(n.scope, e.scope)) || this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && h(e.scope, n.scope))), t = (e) => e.subjects.every((t) => this.pendingAccessGrants.some((n) => n.subjectType === t.type && n.subjectValue === t.iri && h(e.scope, n.scope))), n = (e) => {
			let t = this.authenticatedAccessEntriesInitial.find((t) => t.id === e.id);
			return t?.scope === e.scope && t.role === e.role && e.authorizations?.some(na) === !0;
		}, r = (n) => n.subjects.length > 0 && !t(n) && !e(n) && (n.role === n.initialRole && n.authorizations?.length ? n.authorizations.some(na) : $(n.role));
		if (!this.isContainer()) return this.accessGrantDrafts.some(r) || this.pendingAccessGrants.some(({ role: e }) => $(e)) || (this.authenticatedAccessEntries.length ? this.authenticatedAccessEntries.some((e) => n(e) || $(e.role)) : $(this.authenticatedAccessRoleValue));
		let i = {
			folder: !1,
			contents: !1
		}, a = (e, t = "folder+contents", n = !0) => {
			n && $(e) && ((t === "folder" || t === "folder+contents") && (i.folder = !0), t === "contents" || t === "folder+contents") && (i.contents = !0);
		};
		for (let n of this.accessGrantDrafts) {
			if (t(n) || e(n)) continue;
			let r = n.authorizations ?? [];
			if (r.length && n.role === n.initialRole) for (let e of r) na(e) && a(y(e), n.scope, n.subjects.length > 0);
			else a(n.role, n.scope, n.subjects.length > 0);
		}
		for (let e of this.pendingAccessGrants) a(e.role, e.scope);
		if (this.authenticatedAccessEntries.length) for (let e of this.authenticatedAccessEntries) if (n(e)) for (let t of e.authorizations ?? []) na(t) && a(y(t), e.scope);
		else a(e.role, e.scope);
		else a(this.authenticatedAccessRoleValue, this.authenticatedAccessScope);
		return i.folder && i.contents;
	}
	clearOwnerValidationError() {
		this.errors.some((e) => e.action === "validation") && (this.errors = this.errors.filter((e) => e.action !== "validation"));
	}
	setOwnerValidationError() {
		this.errors = [...this.errors.filter((e) => e.action !== "validation"), {
			action: "validation",
			targetUri: this.subjectUri ?? "",
			label: "Owner",
			message: "An owner or admin is required. Add or select one before saving."
		}];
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
		super.updated(e), e.has("subjectUri") && (this.invalidateAdvancedExitConfirmation(), this.advancedSharingOpen = !1, this.loadAccessContext().catch((e) => {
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
					await d.store.fetcher.load(f(e).doc());
				} catch {}
			}));
		})), e === this.accessGrantLabelRequestVersion && this.accessGrants === t && this.subjectUri === n && this.getScopedAccessGrants() === r && (this.accessGrantDrafts = this.accessGrantDrafts.map((e) => ({
			...e,
			subjectLabel: e.initialRole === "No Access" ? e.subjectLabel : b(e.authorization)
		})))) : this.accessGrantDrafts = [];
	}
	getDialogTitle() {
		let e = this.subjectUri ? f(this.subjectUri) : void 0, t = e ? o(e).trim() : "";
		return !t || t === "this resource" ? "Manage Access of \"this resource\"" : `Manage Access of "${t}"`;
	}
	isContainer() {
		return !!(this.subjectUri && new URL(this.subjectUri).pathname.endsWith("/"));
	}
	async loadAccessContext() {
		let e = ++this.accessContextRequestVersion, t = this.subjectUri;
		if (this.accessContext = void 0, this.accessContextSubjectUri = void 0, this.accessContextError = "", this.accessContextLoading = !!t, !t) this.accessContextLoading = !1;
		else try {
			let n = await d.acl.findEffectiveAcl(t);
			if (e !== this.accessContextRequestVersion || this.subjectUri !== t) return;
			this.accessContext = n, this.accessContextSubjectUri = t, this.accessGrants?.length || (this.accessGrants = this.accessContext.authorizations), this.refreshContainerScopeState(), this.protectedTarget = d.acl.isProtectedResource(t), this.protectedTarget && this.refreshScopedAccessGrantDrafts();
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
		return !this.isConnected || !this.subjectUri || !(!this.subjectUri || this.accessContextSubjectUri !== this.subjectUri || !this.accessContext || this.accessContextLoading || this.accessContextError || this.submitting);
	}
	async retryAccessContext() {
		await this.loadAccessContext();
	}
	getInheritedContainerDisplayName(e) {
		let t = f(e), n = d.resource.isStorageRoot(t), r = d.authn.currentUser(), i = (r ? d.profile.findStorage(r) : null)?.toString() === t.toString();
		return n || i ? "your main storage" : o(t);
	}
	renderSharingInformation() {
		if (!this.accessContext) return k;
		let e = this.accessContext.effectiveContainer, t = e ? this.getInheritedContainerDisplayName(e) : "the parent container.";
		return a`
      <div class="access-control-sharing-state-panel">
        <icon-lucide-lock-keyhole class="access-control-sharing-state-icon" aria-hidden="true"></icon-lucide-lock-keyhole>
        <div class="access-control-sharing-state-message">
          ${this.accessContext.inherited ? e ? a`<p>Permissions on this resource come from <span class="access-control-sharing-state-emphasis">${t}</span>.</p>` : a`<p>Permissions on this resource come from a parent folder, but no sharing rules are in place.</p>` : a`
              <div class="access-control-sharing-state-custom-row">
                <p>This resource has explicitly defined sharing permissions.</p>
                ${this.protectedTarget ? k : a`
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
          ${this.protectedTarget ? a`<p class="access-control-sharing-state-protected-message">This is a protected storage resource. Its primary access-control settings cannot be changed here.</p>` : k}
        </div>
      </div>
    `;
	}
	getSelectedContainerScope() {
		return this.containerScope;
	}
	shouldShowContainerScope() {
		let e = this.getSharedAccessViewModels().some((e) => e.scope !== void 0 && e.scope !== "folder+contents"), t = [...this.authenticatedAccessEntries, ...this.publicAccessEntries].some((e) => e.scope !== "folder+contents");
		return this.isContainer() && !this.protectedTarget && (e || t || this.advancedSharingOpen);
	}
	renderAccessContextState() {
		return this.accessContextLoading ? a`<p role="status">Loading access settings...</p>` : this.accessContextError ? a`
        <solid-ui-error-state
          title="Could not load access settings"
          message=${this.accessContextError}
        >
          <solid-ui-button type="button" variant="secondary" @click=${this.retryAccessContext}>
            Retry
          </solid-ui-button>
        </solid-ui-error-state>
      ` : this.accessContext ? k : a`<p role="status">Access settings are not ready yet.</p>`;
	}
	getScopedAccessGrants() {
		return this.accessGrants ?? [];
	}
	refreshScopedAccessGrantDrafts() {
		let e = this.getScopedAccessGrants();
		this.accessGrantDrafts = g(e, {
			resource: this.subjectUri,
			inherited: this.accessContext?.inherited
		}), this.isContainer() && this.accessContext && this.accessGrantDrafts.some((e) => e.scope !== void 0 && e.scope !== "folder+contents") && (this.advancedSharingOpen = !0), this.authenticatedAccessRoleValue = v(e), this.publicAccessRoleValue = w(e), this.authenticatedAccessScope = C(e, l.iri, this.subjectUri, this.accessContext?.inherited), this.publicAccessScope = C(e, u.iri, this.subjectUri, this.accessContext?.inherited), this.authenticatedAccessEntries = S(e, l.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.publicAccessEntries = S(e, u.iri, this.isContainer() ? this.subjectUri : void 0, this.accessContext?.inherited), this.authenticatedAccessEntriesInitial = this.authenticatedAccessEntries.map((e) => ({ ...e })), this.publicAccessEntriesInitial = this.publicAccessEntries.map((e) => ({ ...e }));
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
		return [..._(this.accessGrantDrafts), ...e];
	}
	render() {
		let e = this.getDialogTitle();
		return a`
      <solid-ui-dialog title=${e}>
        <form @submit=${this.onSubmit}>
          <solid-ui-dialog-content>
            ${this.renderAccessContextState()}
            <solid-ui-access-control-add-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .principalInputValue=${this.principalInputValue}
              .addAccessRoleValue=${this.addAccessRoleValue}
              .pendingAccessGrants=${this.pendingAccessGrants}
              .showAdvancedToggle=${this.isContainer() && !this.protectedTarget}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .inputError=${this.inputError}
              .directorySources=${ne}
              @target-input=${this.onPrincipalInput}
              @target-selected=${this.onPrincipalSelect}
              @role-changed=${this.onAddAccessRoleInput}
              @pending-grant-removed=${this.onPendingGrantRemoved}
              @advanced-sharing-changed=${this.onAdvancedSharingChanged}
            ></solid-ui-access-control-add-access>
            <solid-ui-access-control-shared-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .accessGrantViewModels=${this.getSharedAccessViewModels()}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              @access-grant-role-changed=${this.onAccessGrantRoleInput}
              @access-grant-scope-changed=${this.onAccessGrantScopeInput}
            ></solid-ui-access-control-shared-access>
            <solid-ui-access-control-general-access
              .layout=${this.layout}
              .disabled=${!this.canMutate()}
              .subjectUri=${this.subjectUri}
              .authenticatedAccessRoleValue=${this.authenticatedAccessRoleValue}
              .publicAccessRoleValue=${this.publicAccessRoleValue}
              .showContainerScope=${this.shouldShowContainerScope()}
              .advancedSharingOpen=${this.advancedSharingOpen}
              .authenticatedAccessScope=${this.authenticatedAccessScope}
              .publicAccessScope=${this.publicAccessScope}
              .authenticatedAccessEntries=${this.authenticatedAccessEntries}
              .publicAccessEntries=${this.publicAccessEntries}
              @authenticated-role-changed=${this.onAuthenticatedAccessRoleInput}
              @public-role-changed=${this.onPublicAccessRoleInput}
              @general-access-scope-changed=${this.onGeneralAccessScopeInput}
              @general-access-role-changed=${this.onGeneralAccessRoleInput}
            ></solid-ui-access-control-general-access>
            ${this.renderSharingInformation()}
            <solid-ui-access-control-errors
              .layout=${this.layout}
              .errors=${this.saveErrors}
              .successfulChangesRefreshed=${this.successfulChangesRefreshed}
              @close=${this.onErrorsClose}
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
                ?disabled=${!this.canMutate() || !this.hasUnsavedChanges() || this.submitting || this.hasSaveFailure}
                ?loading=${this.submitting}
                type="button"
                @click=${this.onSaveClick}
              >
                Save Changes
              </solid-ui-button>
            </div>
          </solid-ui-dialog-footer>
        </form>
      </solid-ui-dialog>
    `;
	}
	async onSubmit(e) {
		e.preventDefault(), this.submitting || (!this.isConnected || await this.ensureAccessContext()) && await this.commitPrincipalFromInputSafely();
	}
	async onSaveClick(e = !0) {
		if (this.submitting || this.isConnected && !await this.ensureAccessContext() || this.principalInputValue.trim() && !await this.commitPrincipalFromInputSafely()) return !1;
		let t = this.isContainer() && !this.protectedTarget ? this.getSelectedContainerScope() : "file";
		return this.saveAccessChanges(t === "folder" ? "container" : t, e);
	}
	onCancelClick() {
		this.close();
	}
	onErrorsClose() {
		this.hasSaveFailure ? this.close() : this.clearOwnerValidationError();
	}
	async onResetToDefault() {
		if (this.subjectUri && this.canMutate() && this.accessContext && !this.accessContext.inherited && !this.submitting) {
			this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input");
			try {
				await d.acl.resetToDefault(this.subjectUri), await this.loadAccessContext();
				let e = await d.acl.findAccessGrants(this.subjectUri);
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
	onAdvancedSharingChanged(e) {
		if (!(!this.canMutate() || this.submitting || this.confirmingAdvancedExit)) {
			if (!e.detail.open && this.advancedSharingOpen && this.hasUnsavedChanges()) {
				this.confirmingAdvancedExit = !0;
				let e = this.accessControlLifecycleVersion, t = this.subjectUri, n = c(p, { onClose: (r) => {
					if (this.advancedExitConfirmation === n && e === this.accessControlLifecycleVersion && t === this.subjectUri && this.isConnected) {
						if (this.advancedExitConfirmation = void 0, this.confirmingAdvancedExit = !1, r === "discard") this.finishAdvancedExit(r);
						else if (r === "save") {
							if (this.hasSaveFailure) {
								this.restoreAdvancedToggleFocus();
								return;
							}
							this.saveAndExitAdvanced().then(() => this.restoreAdvancedToggleFocus());
							return;
						}
						this.restoreAdvancedToggleFocus();
					}
				} });
				this.advancedExitConfirmation = n;
			} else this.advancedSharingOpen = e.detail.open;
		}
	}
	finishAdvancedExit(e) {
		this.confirmingAdvancedExit = !1, e === "save" || e === "discard" && (this.pendingPrincipalVersion++, this.pendingAccessGrants = [], this.principalInputValue = "", this.addAccessRoleValue = "No Access", this.clearInputError(), this.clearOwnerValidationError(), this.refreshScopedAccessGrantDrafts()), this.advancedSharingOpen = !1;
	}
	async saveAndExitAdvanced() {
		this.hasSaveFailure || await this.onSaveClick(!1) && (this.advancedSharingOpen = !1);
	}
	restoreAdvancedToggleFocus() {
		setTimeout(async () => {
			await this.updateComplete;
			let e = this.renderRoot.querySelector("solid-ui-access-control-add-access");
			this.isConnected && e && (await e.updateComplete, e.focusAdvancedToggle());
		});
	}
	invalidateAdvancedExitConfirmation() {
		this.accessControlLifecycleVersion++;
		let e = this.advancedExitConfirmation;
		this.advancedExitConfirmation = void 0, this.confirmingAdvancedExit = !1, e && e.updateComplete.then(() => e.dismiss());
	}
	onAccessGrantScopeInput(e) {
		if (this.canMutate()) {
			if (this.clearOwnerValidationError(), this.clearInputError(), e.detail.id.startsWith("pending:")) {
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
	async saveAccessChanges(e = "file", t = !0) {
		if (this.submitting || !this.canMutate()) return !1;
		let n = this.isConnected, r = this.subjectUri, i = this.accessControlLifecycleVersion;
		if (n && (await this.updateComplete, !this.isConnected || this.submitting || !this.canMutate() || this.subjectUri !== r || this.accessControlLifecycleVersion !== i)) return !1;
		let a = this.pendingAccessGrants.find((e) => e.role === "No Access");
		if (a) return this.setInputError({
			action: "input",
			targetUri: a.subjectValue,
			label: a.label,
			message: "Choose an access role for the pending additions before saving."
		}), !1;
		if (this.isContainer() && !this.protectedTarget) {
			let e = te(this.getSharedAccessViewModels());
			if (e) return this.setInputError(e), !1;
		}
		let o = x(this.accessGrantDrafts), c = this.getGeneralAccessChanges();
		if (!this.pendingAccessGrants.length && !o.length && !c.length || !this.subjectUri) return !1;
		let l = this.subjectUri, u = this.accessControlLifecycleVersion, f = () => this.subjectUri === l && this.accessControlLifecycleVersion === u && (!n || this.isConnected);
		if (!this.hasOwnerAccess) return this.setOwnerValidationError(), !1;
		this.submitting = !0, this.errors = this.errors.filter((e) => e.action === "input"), this.successfulChangesRefreshed = !0;
		try {
			let n = D({
				pendingAccessGrants: this.pendingAccessGrants,
				generalAccessChanges: c,
				changedAccessGrants: o
			}), r = await E(l, n, { containerScope: e });
			if (!f()) return !1;
			if (r.length) {
				this.errors = [...this.errors, ...r], this.principalInputValue = "", this.pendingAccessGrants = this.pendingAccessGrants.filter((t) => {
					let n = this.isContainer() ? t.scope === "folder" ? "container" : t.scope ?? e : "file";
					return r.some((e) => e.action === "grant" && e.targetUri === t.subjectValue && e.scope === n && e.role === t.role);
				});
				try {
					let e = await d.acl.findAccessGrants(l);
					if (!f()) return !1;
					this.accessGrants = e;
				} catch (e) {
					if (!f()) return !1;
					this.successfulChangesRefreshed = !1, this.errors = [...this.errors, {
						action: "save",
						targetUri: l,
						label: "Shared with list",
						message: e instanceof Error ? e.message : "Unable to refresh the access list."
					}], s("Failed to refresh access grants after save errors", e);
				}
				return s("Failed to save some access changes", r), !1;
			}
			if (this.principalInputValue = "", this.pendingAccessGrants = [], !t) try {
				let e = await d.acl.findAccessGrants(l);
				if (!f()) return !1;
				if (this.accessGrants = e, this.accessContext) {
					let e = await d.acl.findEffectiveAcl(l);
					if (!f()) return !1;
					this.accessContext = e;
				}
				this.refreshScopedAccessGrantDrafts();
			} catch (e) {
				return f() && (this.successfulChangesRefreshed = !1, this.errors = [...this.errors, {
					action: "save",
					targetUri: l,
					label: "Shared with list",
					message: e instanceof Error ? e.message : "Unable to refresh the access list."
				}], s("Failed to refresh access grants after saving without closing", e)), !1;
			}
			return t && this.close(), !0;
		} catch (e) {
			return f() && (this.errors = [...this.errors, {
				action: "save",
				targetUri: l,
				label: "Access changes",
				message: e instanceof Error ? e.message : "Unexpected error while saving access changes."
			}]), !1;
		} finally {
			this.submitting = !1;
		}
	}
	onPrincipalInput(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.principalInputValue = e.detail.value, this.clearInputError());
	}
	onPrincipalSelect(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.queuePendingPrincipal(e.detail.value, this.addAccessRoleValue, e.detail.label, void 0, e.detail.targetKind, e.detail.subjectType));
	}
	getGeneralAccessChanges() {
		if (!this.subjectUri) return [];
		let e = (e, t, n, r) => {
			let i = new Set(n.map((e) => e.id).filter((e) => !!e)), a = new Set(n.flatMap((e) => e.authorizations ?? []).map((e) => e.id).filter((e) => !!e)), o = (e) => [...new Set((e.authorizations ?? []).map((e) => e.id).filter((e) => !!e))], s = n.length === 1 && n[0].scope === "folder+contents", c = n.flatMap((i, a) => {
				let o = i.id ? r.find((e) => e.id === i.id) : r[a], s = i.id && n.length === 1 && i.scope === "folder+contents" ? r.filter((e) => e.id !== i.id && e.role !== "No Access") : [], c = o && o.role !== "No Access" ? o : s[0];
				if (!(!o || o.role !== i.role || o.scope !== i.scope || s.length > 0) || i.role === "No Access" && !c) return [];
				let l = [i, ...s].flatMap((e) => e.authorizations ?? []), u = [...new Set(l.map((e) => e.id).filter((e) => !!e))];
				return [{
					subject: e,
					role: i.role,
					label: t,
					scope: this.isContainer() ? i.scope : void 0,
					previousScope: this.isContainer() && i.id && c ? i.role === "No Access" && s.length ? "folder+contents" : c.scope : void 0,
					authorizationIds: l.length ? u : void 0
				}];
			}), l = r.filter((e) => e.role !== "No Access").filter((e) => {
				let t = o(e), r = !e.id && n.some((t) => t.role !== "No Access" && (t.scope === e.scope || t.scope === "folder+contents"));
				return !s && !!(e.id || t.length) && !i.has(e.id ?? "") && !r && !t.some((e) => a.has(e));
			}).map((n) => ({
				subject: e,
				role: "No Access",
				label: t,
				scope: this.isContainer() ? n.scope : void 0,
				previousScope: this.isContainer() ? n.scope : void 0,
				authorizationIds: o(n).length ? o(n) : void 0
			}));
			return [...c, ...l];
		};
		return [...e(l, "Authenticated users", this.authenticatedAccessEntries, this.authenticatedAccessEntriesInitial), ...e(u, "Public", this.publicAccessEntries, this.publicAccessEntriesInitial)];
	}
	onAddAccessRoleInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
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
		this.canMutate() && (this.clearOwnerValidationError(), this.authenticatedAccessRoleValue = e.detail.role);
	}
	onPublicAccessRoleInput(e) {
		this.canMutate() && (this.clearOwnerValidationError(), this.publicAccessRoleValue = e.detail.role);
	}
	onGeneralAccessScopeInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = e.detail.variant === "authenticated" ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries], n = t[e.detail.index];
		if (n && n.scope !== e.detail.scope) {
			if (t[e.detail.index] = {
				...n,
				scope: e.detail.scope
			}, t.length === 1 && e.detail.scope !== "folder+contents") t.push({
				id: `${n.id ?? `${e.detail.variant}:${e.detail.index}`}:complement`,
				scope: e.detail.scope === "folder" ? "contents" : "folder",
				role: "No Access"
			});
			else if (e.detail.scope === "folder+contents") t.splice(0, t.length, t[e.detail.index]);
			else if (t.length === 2) {
				let r = 1 - e.detail.index;
				n.scope !== "folder+contents" && t[r].scope === e.detail.scope && (t[r] = {
					...t[r],
					scope: n.scope
				});
			}
			e.detail.variant === "authenticated" ? (this.authenticatedAccessEntries = t, this.authenticatedAccessScope = e.detail.scope) : (this.publicAccessEntries = t, this.publicAccessScope = e.detail.scope);
		}
	}
	onGeneralAccessRoleInput(e) {
		if (!this.canMutate()) return;
		this.clearOwnerValidationError();
		let t = e.detail.variant === "authenticated" ? [...this.authenticatedAccessEntries] : [...this.publicAccessEntries], n = t[e.detail.index];
		n && (t[e.detail.index] = {
			...n,
			role: e.detail.role
		}, e.detail.variant === "authenticated" ? (this.authenticatedAccessEntries = t, e.detail.index === 0 && (this.authenticatedAccessRoleValue = e.detail.role)) : (this.publicAccessEntries = t, e.detail.index === 0 && (this.publicAccessRoleValue = e.detail.role)));
	}
	onAccessGrantRoleInput(e) {
		if (this.canMutate()) {
			if (this.clearOwnerValidationError(), this.clearInputError(), e.detail.id.startsWith("pending:")) {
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
		this.clearOwnerValidationError();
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
		return !!(this.pendingAccessGrants.length || this.principalInputValue.trim() || x(this.accessGrantDrafts).length || this.getGeneralAccessChanges().length);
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
			}), s("Failed to commit pending access grants", t)) : s("Ignored stale access-target validation error", t), !1;
		}
	}
	async queuePendingPrincipal(e, t = this.addAccessRoleValue, n, r, i, a) {
		let o = this.pendingPrincipalVersion, c = this.subjectUri, l = r ?? this.principalInputValue.trim(), u = await this.createPendingAccessGrant(e, t, n, i, a);
		if (o !== this.pendingPrincipalVersion || c !== this.subjectUri) return !1;
		if ("error" in u) return this.principalInputValue.trim() === l && this.setInputError(u.error), s("Failed to add access grant:", u.error.message), !1;
		let d = ee(this.accessGrantDrafts, this.pendingAccessGrants, u.grant, this.isContainer() && !this.protectedTarget && this.advancedSharingOpen, `split:${++this.stagedGrantSequence}`);
		return "error" in d ? (this.setInputError(d.error), !1) : (this.accessGrantDrafts = d.drafts, this.pendingAccessGrants = d.pending, this.principalInputValue.trim() === l && (this.clearInputError(), this.principalInputValue = ""), !0);
	}
	async createPendingAccessGrant(e, t = this.addAccessRoleValue, n, r, i) {
		try {
			let a = e.trim(), o = i ? {
				subjectType: i,
				subjectValue: a,
				label: n?.trim() || a,
				targetKind: void 0
			} : await T(a, n);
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
}, {e: [de, tt, rt, at, st, lt, dt, tn, rn, on, cn, un, er, nr, ir, or, cr, ur, ei, ni, ii, oi, se], c: [ra, ce]} = function(e, t, n, r, i, a) {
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
				get: ea(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ea(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
		}
		for (var C = e, w = _.length - 1; w >= 0; w -= n ? 2 : 1) {
			var ee = _[w], te = n ? _[w - 1] : void 0, ne = {}, T = {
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
				}.bind(null, ne)
			};
			try {
				if (y) (g = c(ee.call(te, C, T), "class decorators", "return")) && (C = g);
				else {
					var E, D;
					T.static = u, T.private = d, d ? i === 2 ? E = function(e) {
						return h(e), b.value;
					} : (i < 4 && (E = o(b, "get", h)), i !== 3 && (D = o(b, "set", h))) : (E = function(e) {
						return e[r];
					}, (i < 2 || i === 4) && (D = function(e, t) {
						e[r] = t;
					}));
					var O = T.access = { has: d ? m.bind() : function(e) {
						return r in e;
					} };
					if (E && (O.get = E), D && (O.set = D), C = ee.call(te, p ? {
						get: b.get,
						set: b.set
					} : b[S], T), p) {
						if (typeof C == "object" && C) (g = c(C.get, "accessor.get")) && (b.get = g), (g = c(C.set, "accessor.set")) && (b.set = g), (g = c(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else c(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
				}
			} finally {
				ne.v = !0;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ui(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(re, [
	[
		ue,
		1,
		"subjectUri"
	],
	[
		et,
		1,
		"accessGrants"
	],
	[
		nt,
		1,
		"layout"
	],
	[
		it,
		1,
		"principalInputValue"
	],
	[
		ot,
		1,
		"addAccessRoleValue"
	],
	[
		ct,
		1,
		"authenticatedAccessRoleValue"
	],
	[
		ut,
		1,
		"publicAccessRoleValue"
	],
	[
		en,
		1,
		"submitting"
	],
	[
		nn,
		1,
		"pendingAccessGrants"
	],
	[
		an,
		1,
		"accessGrantDrafts"
	],
	[
		sn,
		1,
		"errors"
	],
	[
		ln,
		1,
		"successfulChangesRefreshed"
	],
	[
		dn,
		1,
		"accessContext"
	],
	[
		tr,
		1,
		"accessContextLoading"
	],
	[
		rr,
		1,
		"accessContextError"
	],
	[
		ar,
		1,
		"containerScope"
	],
	[
		sr,
		1,
		"advancedSharingOpen"
	],
	[
		lr,
		1,
		"authenticatedAccessScope"
	],
	[
		dr,
		1,
		"publicAccessScope"
	],
	[
		ti,
		1,
		"authenticatedAccessEntries"
	],
	[
		ri,
		1,
		"publicAccessEntries"
	],
	[
		ai,
		1,
		"protectedTarget"
	]
], le, 0, void 0, O), re), r = class extends ta {
	constructor() {
		super(ra), Q(this, "styles", m), ce();
	}
}, Q(r, si, void 0), r)();
export { ra as default };

//# sourceMappingURL=AccessControlModal.esm.js.map