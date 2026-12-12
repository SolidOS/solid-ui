import { LitElement as e, html as t } from "lit";
import n from "./WebComponent.styles.css.esm.js";
// src/lib/components/web-component/WebComponent.ts
function r(e, t, n) {
	return (t = i(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function i(e) {
	var t = a(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function a(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = a.call, o = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, s = o ? 1 : 2; s--;) if ((o || typeof (n = t === "string" == !s ? e.valueOf : e.toString) == "function") && (typeof (r = o ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(o ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var o = Symbol("WebComponentMetadata"), s = class extends e {
	constructor(...e) {
		super(...e), r(this, o, void 0), r(this, "internals", void 0), r(this, "globalListeners", []), r(this, "traits", []);
	}
	static finalizeStyles(e) {
		let t = super.finalizeStyles(e);
		return [n, ...t];
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		for (let [e, t] of this.globalListeners) window.removeEventListener(e, t);
		this.globalListeners = [];
	}
	addTrait(e) {
		return this.traits.push(e), e;
	}
	firstUpdated() {
		this.forwardMethodCall("firstUpdated");
	}
	updated(e) {
		this.forwardMethodCall("updated", e);
	}
	formResetCallback() {
		this.forwardMethodCall("formResetCallback");
	}
	willUpdate(e) {
		super.willUpdate(e);
		let t = this.static().states;
		if (t) for (let [e, n] of Object.entries(t)) this.toggleAttribute(`data-state-${e}`, !!n(this));
	}
	addGlobalEventListener(e, t) {
		this.globalListeners.push([e, t]), window.addEventListener(e, t);
	}
	render() {
		return t`<slot></slot>`;
	}
	getInternals() {
		return this.internals ??= this.attachInternals(), this.internals;
	}
	static() {
		return this.constructor;
	}
	forwardMethodCall(e, ...t) {
		for (let n of this.traits) n[e]?.(...t);
	}
};
r(s, "states", void 0);
export { s as default };

//# sourceMappingURL=WebComponent.esm.js.map