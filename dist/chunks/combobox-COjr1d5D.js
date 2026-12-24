import { S as e, c, f as i, i as t, p as n, r, t as o, u } from "./components-DQNxlZo8.js";
import "./chevron-down-DJ8X-yF3.js";
import { t as a } from "./query-vH8svLrb.js";
import "./chunk.VPYLFBIX-SBJh92FY.js";
// node_modules/@lit/task/task.js
var l = Symbol(), s = class {
	get taskComplete() {
		return this.t ||= this.i === 1 ? new Promise(((e, t) => {
			this.o = e, this.h = t;
		})) : this.i === 3 ? Promise.reject(this.l) : Promise.resolve(this.u), this.t;
	}
	constructor(e, t, n) {
		this.p = 0, this.i = 0, (this._ = e).addController(this);
		let r = typeof t == "object" ? t : {
			task: t,
			args: n
		};
		this.v = r.task, this.j = r.args, this.m = r.argsEqual ?? d, this.k = r.onComplete, this.A = r.onError, this.autoRun = r.autoRun ?? !0, "initialValue" in r && (this.u = r.initialValue, this.i = 2, this.O = this.T?.());
	}
	hostUpdate() {
		!0 === this.autoRun && this.S();
	}
	hostUpdated() {
		this.autoRun === "afterUpdate" && this.S();
	}
	T() {
		if (this.j === void 0) return;
		let e = this.j();
		if (!Array.isArray(e)) throw Error("The args function must return an array");
		return e;
	}
	async S() {
		let e = this.T(), t = this.O;
		this.O = e, e === t || e === void 0 || t !== void 0 && this.m(t, e) || await this.run(e);
	}
	async run(e) {
		let t, n;
		e ??= this.T(), this.O = e, this.i === 1 ? this.q?.abort() : (this.t = void 0, this.o = void 0, this.h = void 0), this.i = 1, this.autoRun === "afterUpdate" ? queueMicrotask((() => this._.requestUpdate())) : this._.requestUpdate();
		let r = ++this.p;
		this.q = new AbortController();
		let i = !1;
		try {
			t = await this.v(e, { signal: this.q.signal });
		} catch (e) {
			i = !0, n = e;
		}
		if (this.p === r) {
			if (t === l) this.i = 0;
			else {
				if (!1 === i) {
					try {
						this.k?.(t);
					} catch {}
					this.i = 2, this.o?.(t);
				} else {
					try {
						this.A?.(n);
					} catch {}
					this.i = 3, this.h?.(n);
				}
				this.u = t, this.l = n;
			}
			this._.requestUpdate();
		}
	}
	abort(e) {
		this.i === 1 && this.q?.abort(e);
	}
	get value() {
		return this.u;
	}
	get error() {
		return this.l;
	}
	get status() {
		return this.i;
	}
	render(e) {
		switch (this.i) {
			case 0: return e.initial?.();
			case 1: return e.pending?.();
			case 2: return e.complete?.(this.value);
			case 3: return e.error?.(this.error);
			default: throw Error("Unexpected status: " + this.i);
		}
	}
}, d = (e, t) => e === t || e.length === t.length && e.every(((e, n) => !i(e, t[n]))), 
// ~icons/svg-spinners/3-dots-fade
f = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><circle cx=\"4\" cy=\"12\" r=\"3\" fill=\"currentColor\"><animate id=\"SVG7x14Dcom\" fill=\"freeze\" attributeName=\"opacity\" begin=\"0;SVGqSjG0dUp.end-0.25s\" dur=\"0.75s\" values=\"1;.2\"/></circle><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"currentColor\" opacity=\".4\"><animate fill=\"freeze\" attributeName=\"opacity\" begin=\"SVG7x14Dcom.begin+0.15s\" dur=\"0.75s\" values=\"1;.2\"/></circle><circle cx=\"20\" cy=\"12\" r=\"3\" fill=\"currentColor\" opacity=\".3\"><animate id=\"SVGqSjG0dUp\" fill=\"freeze\" attributeName=\"opacity\" begin=\"SVG7x14Dcom.begin+0.3s\" dur=\"0.75s\" values=\"1;.2\"/></circle></svg>";
	}
};
customElements.get("icon-svg-spinners-3-dots-fade") || customElements.define("icon-svg-spinners-3-dots-fade", f);
// src/components/combobox/Combobox.styles.css
var p = n`:host{--solid-ui-input-border-color:var(--solid-ui-color-gray-400);flex-direction:column;align-items:flex-start;gap:5px;display:inline-flex;& label{color:var(--solid-ui-color-gray-600);font-size:var(--solid-ui-font-size-sm);font-weight:400}& wa-popup{width:100%;display:block}& wa-popup::part(popup){border:1px solid var(--solid-ui-color-gray-100);background:#fff;border-radius:5px;padding:4px;overflow:hidden;box-shadow:0 4px 16px #00000059}& .input-wrapper{width:100%;position:relative;& input{border:1px solid var(--solid-ui-input-border-color);border-radius:5px;width:100%;padding:10px 40px 10px 10px;&:focus-visible{outline:var(--focus-indicator-width,2px) solid var(--color-primary,var(--solid-ui-color-primary,#7c4dff));outline-offset:2px;box-shadow:0 0 0 1px var(--color-background,#f8f9fb), 0 0 0 4px #7c4dff33;transition:none}}& icon-lucide-chevron-down{color:var(--solid-ui-color-gray-500);width:var(--solid-ui-font-size-lg);height:var(--solid-ui-font-size-lg);pointer-events:none;position:absolute;top:50%;right:15px;transform:translateY(-50%)}}& .listbox{max-height:min(28rem, calc(100dvh - 6rem), var(--auto-size-available-height,28rem));overscroll-behavior:contain;scrollbar-width:thin;flex-direction:column;gap:2px;display:flex;overflow:hidden auto;&::-webkit-scrollbar{width:4px}& [role=option],& .non-selectable-option{color:var(--solid-ui-color-gray-700);border-radius:5px;padding:12px 8px}& .option-content{align-items:center;gap:var(--solid-ui-combobox-option-icon-gap,8px);display:flex}& .option-icon{width:var(--solid-ui-combobox-option-icon-size,1rem);height:var(--solid-ui-combobox-option-icon-size,1rem);flex:0 0 var(--solid-ui-combobox-option-icon-size,1rem);display:inline-flex;&>*{width:100%;height:100%}}& [role=option]{cursor:pointer;&:hover,&[data-active]{background:var(--solid-ui-color-primary-hover)}&[aria-selected=true]{background:var(--solid-ui-color-primary-selected)}}& .non-selectable-option{justify-content:center;align-items:center;display:flex;& icon-svg-spinners-3-dots-fade{width:2rem}& .message--error{color:var(--solid-ui-color-error)}}}}`, 
// src/components/combobox/Combobox.ts
m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, ee, te, ne, re, ie, ae, M, oe, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, se, ce, le, ue, de, et;
function J(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Y(e, t, n) {
	return e.set(tt(e, t), n), n;
}
function X(e, t) {
	return e.get(tt(e, t));
}
function tt(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Z(e, t, n) {
	return (t = nt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nt(e) {
	var t = rt(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rt(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = rt.call, c = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = c ? 1 : 2; o--;) if ((c || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = c ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(c ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function it(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function at(e) {
	return e;
}
var Q = class extends Error {};
function ot(e) {
	return e;
}
ee = [e("solid-ui-combobox")];
var $;
new (de = (_ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), T = /*#__PURE__*/ new WeakMap(), E = /*#__PURE__*/ new WeakMap(), D = /*#__PURE__*/ new WeakMap(), O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), et = (te = t({
	type: Boolean,
	reflect: !0,
	attribute: "select-only"
}), re = t({
	type: String,
	attribute: "async-options-url"
}), ae = t({
	type: String,
	attribute: "async-options-results-field"
}), oe = t({
	type: String,
	attribute: "async-options-label-field"
}), P = t({
	type: String,
	attribute: "async-options-value-field"
}), I = t({ type: Function }), R = t({ type: Array }), B = a("input"), H = t({
	type: Boolean,
	reflect: !0
}), W = r(), K = r(), se = r(), le = r(), "selectOnly"), g = class extends (m = o) {
	get [et]() {
		return X(_, this);
	}
	set selectOnly(e) {
		Y(_, this, e);
	}
	get asyncOptionsUrl() {
		return X(v, this);
	}
	set asyncOptionsUrl(e) {
		Y(v, this, e);
	}
	get asyncOptionsResultsField() {
		return X(y, this);
	}
	set asyncOptionsResultsField(e) {
		Y(y, this, e);
	}
	get asyncOptionsLabelField() {
		return X(b, this);
	}
	set asyncOptionsLabelField(e) {
		Y(b, this, e);
	}
	get asyncOptionsValueField() {
		return X(x, this);
	}
	set asyncOptionsValueField(e) {
		Y(x, this, e);
	}
	get asyncOptionsProvider() {
		return X(S, this);
	}
	set asyncOptionsProvider(e) {
		Y(S, this, e);
	}
	get optionsFallback() {
		return X(C, this);
	}
	set optionsFallback(e) {
		Y(C, this, e);
	}
	get controlElement() {
		return X(w, this);
	}
	set controlElement(e) {
		Y(w, this, e);
	}
	get readonly() {
		return X(T, this);
	}
	set readonly(e) {
		Y(T, this, e);
	}
	get filter() {
		return X(E, this);
	}
	set filter(e) {
		Y(E, this, e);
	}
	get displayValue() {
		return X(D, this);
	}
	set displayValue(e) {
		Y(D, this, e);
	}
	get open() {
		return X(O, this);
	}
	set open(e) {
		Y(O, this, e);
	}
	get activeIndex() {
		return X(k, this);
	}
	set activeIndex(e) {
		Y(k, this, e);
	}
	constructor() {
		super(), J(this, _, (A(this), ne(this, !1))), J(this, v, ie(this, "")), J(this, y, M(this, "")), J(this, b, N(this, "")), J(this, x, F(this, "")), J(this, S, L(this, null)), J(this, C, z(this, null)), J(this, w, V(this, null)), J(this, T, U(this, !1)), J(this, E, G(this, "")), J(this, D, q(this, "")), J(this, O, ce(this, !1)), J(this, k, ue(this, -1)), Z(this, "openListenersAttached", !1), Z(this, "updateDebouncedFilter", (
		// src/lib/timing.ts
		function(e, t) {
			let n = null, r = (...i) => {
				r.cancel(), n = setTimeout(() => t(...i), e);
			};
			return r.cancel = () => {
				n !== null && (clearTimeout(n), n = null);
			}, r;
		})(300, (e) => this.filter = e)), Z(this, "asyncOptionsTask", void 0), Z(this, "_selectedOption", void 0), Z(this, "listboxId", void 0), Z(this, "handleDocumentFocusIn", (e) => {
			e.composedPath().includes(this) || this.hide();
		}), Z(this, "handleDocumentMouseDown", (e) => {
			e.composedPath().includes(this) || this.hide();
		}), this.listboxId = `listbox-${this.controlTrait.controlId}`;
	}
	get selectedOption() {
		return this._selectedOption;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.removeOpenListeners();
	}
	willUpdate(e) {
		if (super.willUpdate(e), (e.has("asyncOptionsUrl") || e.has("asyncOptionsProvider")) && this.updateAsyncOptionsTask(), e.has("value")) {
			let e = this.getFilteredOptions(), t = e.find((e) => e.selectable !== !1 && e.value === this.value) ?? this.optionsFallback?.find((e) => e.value === this.value), n = t?.selectable !== !1 && t?.label?.trim();
			this.updateDisplayValue(n || this.value), this.open && (this.activeIndex = this.getInitialActiveIndex(e)), this._selectedOption && this._selectedOption.value !== this.value && (this._selectedOption = void 0);
		}
	}
	render() {
		let e = this.getFilteredOptions(), t = (this.open && this.activeIndex >= 0 ? e[this.activeIndex] : void 0) === void 0 ? void 0 : this.getOptionId(this.activeIndex), n = this.placeholder || "Combobox";
		return u`
      ${this.controlTrait.renderLabel()}
      <wa-popup
        placement="bottom"
        flip
        shift
        sync="width"
        auto-size="vertical"
        auto-size-padding="10"
        ?active=${this.open}
      >
        <div class="input-wrapper" slot="anchor" @mousedown=${this.onAnchorMouseDown}>
          <input
            id="${this.controlTrait.controlId}"
            type="text"
            name=${this.name}
            placeholder=${this.placeholder}
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded=${this.open ? "true" : "false"}
            aria-controls=${this.listboxId}
            aria-activedescendant=${t ?? c}
            aria-labelledby=${this.label ? this.controlTrait.labelId : c}
            aria-label=${this.label ? c : n}
            aria-required=${this.required ? "true" : c}
            autocomplete="off"
            spellcheck="false"
            ?disabled=${this.disabled}
            ?required=${this.required}
            .value=${this.displayValue}
            @keydown=${this.onInputKeyDown}
            @focus=${this.onInputFocus}
            @click=${this.onInputClick}
            @input=${() => this.selectOnly ? this.updateDisplayValue(this.controlElement?.value ?? "") : this.controlTrait.onInput()}
          />
          <icon-lucide-chevron-down></icon-lucide-chevron-down>
        </div>
        <div
          id=${this.listboxId}
          class="listbox"
          role="listbox"
          aria-orientation="vertical"
          aria-labelledby=${this.label ? this.controlTrait.labelId : c}
          aria-label=${this.label ? c : n}
          ?hidden=${!this.open}
          @mousedown=${this.onListboxMouseDown}
        >
          ${e.map((e, t) => e.selectable === !1 ? u`<div class="non-selectable-option">${e.template ?? e.label}</div>` : u`<div
                  id=${this.getOptionId(t)}
                  role="option"
                  aria-selected=${e.value === this.value ? "true" : "false"}
                  data-active=${t === this.activeIndex || c}
                  @mousemove=${() => this.setActiveIndex(t)}
                >
                  ${e.icon ? u`
                      <span class="option-content">
                        <span class="option-icon" aria-hidden="true">${e.icon}</span>
                        <span>${e.template ?? e.label}</span>
                      </span>
                    ` : e.template ?? e.label}
                </div>`)}
        </div>
      </wa-popup>
    `;
	}
	getFilteredOptions() {
		return this.asyncOptionsTask ? this.asyncOptionsTask.render({
			initial: () => this.optionsFallback ?? [],
			complete: (e) => e,
			pending: () => [{
				value: "",
				label: "Loading...",
				template: u`<icon-svg-spinners-3-dots-fade></icon-svg-spinners-3-dots-fade>`,
				selectable: !1
			}],
			error: (e) => {
				let t = !(e instanceof Q), n = Object(e).message ?? "Something went wrong";
				return [{
					value: "",
					label: n,
					template: u`<span class="message message--${t ? "error" : "info"}">${n}</span>`,
					selectable: !1
				}];
			}
		}) : this.getOptionsFromDOM().filter((e) => String(e.label).toLowerCase().includes(this.filter));
	}
	getOptionsFromDOM() {
		let e = this.querySelectorAll("solid-ui-combobox-option");
		return Array.from(e).map((e) => ({
			value: e.value,
			label: e.textContent ?? ""
		}));
	}
	getOptionId(e) {
		return `${this.listboxId}-option-${e}`;
	}
	getInitialActiveIndex(e) {
		let t = e.findIndex((e) => e.value === this.value);
		return t >= 0 ? t : e.length > 0 ? 0 : -1;
	}
	getNextIndex(e, t, n) {
		return t.length === 0 ? -1 : (e + n + t.length) % t.length;
	}
	setActiveIndex(e) {
		this.activeIndex = e;
	}
	updateDisplayValue(e) {
		if (this.displayValue = e ? String(e) : "", this.open) {
			let e = this.displayValue.toLowerCase();
			this.asyncOptionsTask ? this.updateDebouncedFilter(e) : this.filter = e;
		}
	}
	updateAsyncOptionsTask() {
		!this.asyncOptionsUrl && !this.asyncOptionsProvider ? this.asyncOptionsTask = void 0 : this.asyncOptionsTask ??= new s(this, async ([e]) => {
			if (this.asyncOptionsProvider) {
				let t = await this.asyncOptionsProvider(e);
				if (t.length === 0) throw new Q("No results found");
				return t;
			}
			let t = await (await fetch(this.asyncOptionsUrl.replace("%search%", encodeURIComponent(e)))).json(), n = Array.from(this.asyncOptionsResultsField ? t[this.asyncOptionsResultsField] : t);
			if (n.length === 0) throw new Q("No results found");
			let r = this.asyncOptionsLabelField || "label", i = this.asyncOptionsValueField || "value";
			return n.map((e) => ({
				label: String(Object(e)[r]),
				value: Object(e)[i]
			}));
		}, () => [this.filter]);
	}
	show(e) {
		if (this.open) return;
		let t = this.getFilteredOptions();
		t.length !== 0 && (this.open = !0, this.activeIndex = e?.focusLast ? t.length - 1 : this.getInitialActiveIndex(t), this.addOpenListeners(), requestAnimationFrame(() => this.scrollActiveOptionIntoView()));
	}
	hide() {
		this.open && (this.filter = "", this.open = !1, this.activeIndex = -1, this.removeOpenListeners(), this.updateDebouncedFilter.cancel());
	}
	selectOption(e) {
		this._selectedOption = e, this.hide();
		let t = e.label.trim();
		this.updateDisplayValue(t), this.controlElement && (this.controlElement.value = t), this.controlTrait.setValue(e.value), this.controlElement?.focus({ preventScroll: !0 }), this.dispatchEvent(new CustomEvent("change", {
			bubbles: !0,
			composed: !0,
			detail: { option: e }
		}));
	}
	scrollActiveOptionIntoView() {
		this.activeIndex < 0 || this.shadowRoot?.querySelector(`#${this.getOptionId(this.activeIndex)}`)?.scrollIntoView({ block: "nearest" });
	}
	addOpenListeners() {
		if (this.openListenersAttached) return;
		document.addEventListener("focusin", this.handleDocumentFocusIn), document.addEventListener("mousedown", this.handleDocumentMouseDown);
		let e = this.getRootNode();
		e !== document && e.addEventListener("focusin", this.handleDocumentFocusIn), this.openListenersAttached = !0;
	}
	removeOpenListeners() {
		if (!this.openListenersAttached) return;
		document.removeEventListener("focusin", this.handleDocumentFocusIn), document.removeEventListener("mousedown", this.handleDocumentMouseDown);
		let e = this.getRootNode();
		e !== document && e.removeEventListener("focusin", this.handleDocumentFocusIn), this.openListenersAttached = !1;
	}
	onAnchorMouseDown(e) {
		e.target !== this.controlElement && (e.preventDefault(), this.controlElement?.focus({ preventScroll: !0 }));
	}
	onInputFocus() {
		this.show();
	}
	onInputClick() {
		this.show();
	}
	openPopupFromKey(e) {
		this.open || this.show({ focusLast: e });
	}
	onInputKeyDown(e) {
		let t = this.getFilteredOptions();
		switch (e.key) {
			case "ArrowDown":
				e.preventDefault(), this.open ? (this.activeIndex = this.getNextIndex(this.activeIndex, t, 1), this.scrollActiveOptionIntoView()) : this.openPopupFromKey(!1);
				break;
			case "ArrowUp":
				e.preventDefault(), this.open ? (this.activeIndex = this.getNextIndex(this.activeIndex, t, -1), this.scrollActiveOptionIntoView()) : this.openPopupFromKey(!0);
				break;
			case "Enter":
				this.open && this.activeIndex >= 0 && t[this.activeIndex] ? (e.preventDefault(), this.selectOption(t[this.activeIndex])) : this.open || (e.preventDefault(), this.controlTrait.onSubmit());
				break;
			case "Escape":
				this.open && (e.preventDefault(), e.stopPropagation(), this.hide(), this.controlElement?.focus({ preventScroll: !0 }));
				break;
			case "Tab":
				this.hide();
				break;
			default: this.open || this.show();
		}
	}
	onListboxMouseDown(e) {
		if (e.preventDefault(), !(e.target instanceof HTMLElement)) return;
		let t = e.target.closest("[role=\"option\"]");
		if (!t) return;
		let n = t.id, r = Number.parseInt(n.replace(`${this.listboxId}-option-`, ""), 10), i = this.getFilteredOptions()[r];
		i && this.selectOption(i);
	}
}, {e: [ne, ie, M, N, F, L, z, V, U, G, q, ce, ue, A], c: [$, j]} = function(e, t, n, r, i, c) {
	function o(e, t, n) {
		return function(r, i) {
			return n && n(r), e[t].call(r, i);
		};
	}
	function u(e, t) {
		for (var n = 0; n < e.length; n++) e[n].call(t);
		return t;
	}
	function a(e, t, n, r) {
		if (typeof e != "function" && (r || e !== void 0)) throw TypeError(t + " must " + (n || "be") + " a function" + (r ? "" : " or undefined"));
		return e;
	}
	function l(e, t, n, r, i, c, u, l, s, d, f, p, m) {
		function h(e) {
			if (!m(e)) throw TypeError("Attempted to access private element on non-instance");
		}
		var g, _ = t[0], v = t[3], y = !l;
		if (!y) {
			n || Array.isArray(_) || (_ = [_]);
			var b = {}, x = [], S = i === 3 ? "get" : i === 4 || p ? "set" : "value";
			d ? (f || p ? b = {
				get: it(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || it(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				metadata: c,
				addInitializer: function(e, t) {
					if (e.v) throw Error("attempted to call addInitializer after decoration was finished");
					a(t, "An initializer", "be", !0), u.push(t);
				}.bind(null, D)
			};
			try {
				if (y) (g = a(T.call(E, C, O), "class decorators", "return")) && (C = g);
				else {
					var k, A;
					O.static = s, O.private = d, d ? i === 2 ? k = function(e) {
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
						if (typeof C == "object" && C) (g = a(C.get, "accessor.get")) && (b.get = g), (g = a(C.set, "accessor.set")) && (b.set = g), (g = a(C.init, "accessor.init")) && x.push(g);
						else if (C !== void 0) throw TypeError("accessor decorators must return an object with get, set, or init properties or void 0");
					} else a(C, (f ? "field" : "method") + " decorators", "return") && (f ? x.push(C) : b[S] = C);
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
	function s(e, t) {
		return Object.defineProperty(e, Symbol.metadata || Symbol.for("Symbol.metadata"), {
			configurable: !0,
			enumerable: !0,
			value: t
		});
	}
	if (arguments.length >= 6) var d = c[Symbol.metadata || Symbol.for("Symbol.metadata")];
	var f = Object.create(d ?? null), p = function(e, t, n, r) {
		var i, c, o = [], a = function(t) {
			return function(e) {
				if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
				return e;
			}(t) === e;
		}, s = /* @__PURE__ */ new Map();
		function d(e) {
			e && o.push(u.bind(null, e));
		}
		for (var f = 0; f < t.length; f++) {
			var p = t[f];
			if (Array.isArray(p)) {
				var m = p[1], h = p[2], g = p.length > 3, _ = 16 & m, v = !!(8 & m), y = (m &= 7) == 0, b = h + "/" + v;
				if (!y && !g) {
					var x = s.get(b);
					if (!0 === x || x === 3 && m !== 4 || x === 4 && m !== 3) throw Error("Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: " + h);
					s.set(b, !(m > 2) || m);
				}
				l(v ? e : e.prototype, p, _, g ? "#" + h : nt(h), m, r, v ? c ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? a : n);
			}
		}
		return d(i), d(c), o;
	}(e, t, i, f);
	return n.length || s(e, f), {
		e: p,
		get c() {
			var t = [];
			return n.length && [s(l(e, [n], r, e.name, 5, f, t), f), u.bind(null, t, e)];
		}
	};
}(g, [
	[
		te,
		1,
		"selectOnly"
	],
	[
		re,
		1,
		"asyncOptionsUrl"
	],
	[
		ae,
		1,
		"asyncOptionsResultsField"
	],
	[
		oe,
		1,
		"asyncOptionsLabelField"
	],
	[
		P,
		1,
		"asyncOptionsValueField"
	],
	[
		I,
		1,
		"asyncOptionsProvider"
	],
	[
		R,
		1,
		"optionsFallback"
	],
	[
		B,
		1,
		"controlElement"
	],
	[
		H,
		1,
		"readonly"
	],
	[
		W,
		1,
		"filter"
	],
	[
		K,
		1,
		"displayValue"
	],
	[
		se,
		1,
		"open"
	],
	[
		le,
		1,
		"activeIndex"
	]
], ee, 0, void 0, m), g), h = class extends at {
	constructor() {
		super($), Z(this, "styles", p), j();
	}
}, Z(h, de, void 0), h)();
// src/components/combobox/index.ts
var st = $;
export { $ as n, ot as r, st as t };

//# sourceMappingURL=combobox-COjr1d5D.js.map