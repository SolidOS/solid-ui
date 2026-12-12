import { c as e, f as t, g as n, i as r, p as i, r as a, t as o, u as s } from "./components-DRZUtTtE.js";
import "./chevron-down-DJ8X-yF3.js";
import { t as c } from "./query-CsLxrTqt.js";
import "./chunk.VPYLFBIX-I44uxqUh.js";
// node_modules/@lit/task/task.js
var l = Symbol(), u = class {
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
}, d = (e, n) => e === n || e.length === n.length && e.every(((e, r) => !t(e, n[r])));
// src/lib/timing.ts
function f(e, t) {
	let n = null, r = (...i) => {
		r.cancel(), n = setTimeout(() => t(...i), e);
	};
	return r.cancel = () => {
		n !== null && (clearTimeout(n), n = null);
	}, r;
}
// ~icons/svg-spinners/3-dots-fade
var p = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><circle cx=\"4\" cy=\"12\" r=\"3\" fill=\"currentColor\"><animate id=\"SVG7x14Dcom\" fill=\"freeze\" attributeName=\"opacity\" begin=\"0;SVGqSjG0dUp.end-0.25s\" dur=\"0.75s\" values=\"1;.2\"/></circle><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"currentColor\" opacity=\".4\"><animate fill=\"freeze\" attributeName=\"opacity\" begin=\"SVG7x14Dcom.begin+0.15s\" dur=\"0.75s\" values=\"1;.2\"/></circle><circle cx=\"20\" cy=\"12\" r=\"3\" fill=\"currentColor\" opacity=\".3\"><animate id=\"SVGqSjG0dUp\" fill=\"freeze\" attributeName=\"opacity\" begin=\"SVG7x14Dcom.begin+0.3s\" dur=\"0.75s\" values=\"1;.2\"/></circle></svg>";
	}
};
customElements.get("icon-svg-spinners-3-dots-fade") || customElements.define("icon-svg-spinners-3-dots-fade", p);
// src/components/combobox/Combobox.styles.css
var m = i`:host{--solid-ui-input-border-color:var(--solid-ui-color-gray-400);flex-direction:column;align-items:flex-start;gap:5px;display:inline-flex;& label{color:var(--solid-ui-color-gray-600);font-size:var(--solid-ui-font-size-sm);font-weight:400}& wa-popup{width:100%;display:block}& wa-popup::part(popup){border:1px solid var(--solid-ui-color-gray-100);background:#fff;border-radius:5px;padding:4px;overflow:hidden;box-shadow:0 4px 16px #00000059}& .input-wrapper{width:100%;position:relative;& input{border:1px solid var(--solid-ui-input-border-color);border-radius:5px;width:100%;padding:10px 40px 10px 10px;&:focus-visible{outline:var(--focus-indicator-width,2px) solid var(--color-primary,var(--solid-ui-color-primary,#7c4dff));outline-offset:2px;box-shadow:0 0 0 1px var(--color-background,#f8f9fb), 0 0 0 4px #7c4dff33;transition:none}}& icon-lucide-chevron-down{color:var(--solid-ui-color-gray-500);width:var(--solid-ui-font-size-lg);height:var(--solid-ui-font-size-lg);pointer-events:none;position:absolute;top:50%;right:15px;transform:translateY(-50%)}}& .listbox{max-height:min(28rem, calc(100dvh - 6rem), var(--auto-size-available-height,28rem));overscroll-behavior:contain;scrollbar-width:thin;flex-direction:column;gap:2px;display:flex;overflow:hidden auto;&::-webkit-scrollbar{width:4px}& [role=option],& .non-selectable-option{color:var(--solid-ui-color-gray-700);border-radius:5px;padding:12px 8px}& .option-content{align-items:center;gap:var(--solid-ui-combobox-option-icon-gap,8px);display:flex}& .option-icon{width:var(--solid-ui-combobox-option-icon-size,1rem);height:var(--solid-ui-combobox-option-icon-size,1rem);flex:0 0 var(--solid-ui-combobox-option-icon-size,1rem);display:inline-flex;&>*{width:100%;height:100%}}& [role=option]{cursor:pointer;&:hover,&[data-active]{background:var(--solid-ui-color-primary-hover)}&[aria-selected=true]{background:var(--solid-ui-color-primary-selected)}}& .non-selectable-option{justify-content:center;align-items:center;display:flex;& icon-svg-spinners-3-dots-fade{width:2rem}& .message--error{color:var(--solid-ui-color-error)}}}}`, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, ee, te, ne, re, ie, ae, oe, se, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, ce, le, ue, de, fe, pe, me;
function q(e, t, n) {
	he(e, t), t.set(e, n);
}
function he(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function J(e, t, n) {
	return e.set(ge(e, t), n), n;
}
function Y(e, t) {
	return e.get(ge(e, t));
}
function ge(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function X(e, t, n) {
	return (t = ve(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _e(e, t, n, r, i, a) {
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
				get: ye(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || ye(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
			return be(t) === e;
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : ve(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
function ve(e) {
	var t = Z(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Z(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Z.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function ye(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function be(e) {
	if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (e === null ? "null" : typeof e));
	return e;
}
function xe(e) {
	return e;
}
var Q = class extends Error {};
function Se(e) {
	return e;
}
te = [n("solid-ui-combobox")];
var $;
new (pe = (v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), T = /*#__PURE__*/ new WeakMap(), E = /*#__PURE__*/ new WeakMap(), D = /*#__PURE__*/ new WeakMap(), O = /*#__PURE__*/ new WeakMap(), k = /*#__PURE__*/ new WeakMap(), A = /*#__PURE__*/ new WeakMap(), me = (ne = r({
	type: Boolean,
	reflect: !0,
	attribute: "select-only"
}), ie = r({
	type: String,
	attribute: "async-options-url"
}), oe = r({
	type: String,
	attribute: "async-options-results-field"
}), M = r({
	type: String,
	attribute: "async-options-label-field"
}), P = r({
	type: String,
	attribute: "async-options-value-field"
}), I = r({ type: Function }), R = r({ type: Array }), B = c("input"), H = r({
	type: Boolean,
	reflect: !0
}), W = a(), K = a(), le = a(), de = a(), "selectOnly"), _ = class extends (h = o) {
	get [me]() {
		return Y(v, this);
	}
	set selectOnly(e) {
		J(v, this, e);
	}
	get asyncOptionsUrl() {
		return Y(y, this);
	}
	set asyncOptionsUrl(e) {
		J(y, this, e);
	}
	get asyncOptionsResultsField() {
		return Y(b, this);
	}
	set asyncOptionsResultsField(e) {
		J(b, this, e);
	}
	get asyncOptionsLabelField() {
		return Y(x, this);
	}
	set asyncOptionsLabelField(e) {
		J(x, this, e);
	}
	get asyncOptionsValueField() {
		return Y(S, this);
	}
	set asyncOptionsValueField(e) {
		J(S, this, e);
	}
	get asyncOptionsProvider() {
		return Y(C, this);
	}
	set asyncOptionsProvider(e) {
		J(C, this, e);
	}
	get optionsFallback() {
		return Y(w, this);
	}
	set optionsFallback(e) {
		J(w, this, e);
	}
	get controlElement() {
		return Y(T, this);
	}
	set controlElement(e) {
		J(T, this, e);
	}
	get readonly() {
		return Y(E, this);
	}
	set readonly(e) {
		J(E, this, e);
	}
	get filter() {
		return Y(D, this);
	}
	set filter(e) {
		J(D, this, e);
	}
	get displayValue() {
		return Y(O, this);
	}
	set displayValue(e) {
		J(O, this, e);
	}
	get open() {
		return Y(k, this);
	}
	set open(e) {
		J(k, this, e);
	}
	get activeIndex() {
		return Y(A, this);
	}
	set activeIndex(e) {
		J(A, this, e);
	}
	constructor() {
		super(), q(this, v, (j(this), re(this, !1))), q(this, y, ae(this, "")), q(this, b, se(this, "")), q(this, x, N(this, "")), q(this, S, F(this, "")), q(this, C, L(this, null)), q(this, w, z(this, null)), q(this, T, V(this, null)), q(this, E, U(this, !1)), q(this, D, G(this, "")), q(this, O, ce(this, "")), q(this, k, ue(this, !1)), q(this, A, fe(this, -1)), X(this, "openListenersAttached", !1), X(this, "updateDebouncedFilter", f(300, (e) => this.filter = e)), X(this, "asyncOptionsTask", void 0), X(this, "_selectedOption", void 0), X(this, "listboxId", void 0), X(this, "handleDocumentFocusIn", (e) => {
			e.composedPath().includes(this) || this.hide();
		}), X(this, "handleDocumentMouseDown", (e) => {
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
		let t = this.getFilteredOptions(), n = (this.open && this.activeIndex >= 0 ? t[this.activeIndex] : void 0) === void 0 ? void 0 : this.getOptionId(this.activeIndex), r = this.placeholder || "Combobox";
		return s`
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
            aria-activedescendant=${n ?? e}
            aria-labelledby=${this.label ? this.controlTrait.labelId : e}
            aria-label=${this.label ? e : r}
            aria-required=${this.required ? "true" : e}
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
          aria-labelledby=${this.label ? this.controlTrait.labelId : e}
          aria-label=${this.label ? e : r}
          ?hidden=${!this.open}
          @mousedown=${this.onListboxMouseDown}
        >
          ${t.map((t, n) => t.selectable === !1 ? s`<div class="non-selectable-option">${t.template ?? t.label}</div>` : s`<div
                  id=${this.getOptionId(n)}
                  role="option"
                  aria-selected=${t.value === this.value ? "true" : "false"}
                  data-active=${n === this.activeIndex || e}
                  @mousemove=${() => this.setActiveIndex(n)}
                >
                  ${t.icon ? s`
                      <span class="option-content">
                        <span class="option-icon" aria-hidden="true">${t.icon}</span>
                        <span>${t.template ?? t.label}</span>
                      </span>
                    ` : t.template ?? t.label}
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
				template: s`<icon-svg-spinners-3-dots-fade></icon-svg-spinners-3-dots-fade>`,
				selectable: !1
			}],
			error: (e) => {
				let t = !(e instanceof Q), n = Object(e).message ?? "Something went wrong";
				return [{
					value: "",
					label: n,
					template: s`<span class="message message--${t ? "error" : "info"}">${n}</span>`,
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
		!this.asyncOptionsUrl && !this.asyncOptionsProvider ? this.asyncOptionsTask = void 0 : this.asyncOptionsTask ??= new u(this, async ([e]) => {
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
}, {e: [re, ae, se, N, F, L, z, V, U, G, ce, ue, fe, j], c: [$, ee]} = _e(_, [
	[
		ne,
		1,
		"selectOnly"
	],
	[
		ie,
		1,
		"asyncOptionsUrl"
	],
	[
		oe,
		1,
		"asyncOptionsResultsField"
	],
	[
		M,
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
		le,
		1,
		"open"
	],
	[
		de,
		1,
		"activeIndex"
	]
], te, 0, void 0, h), _), g = class extends xe {
	constructor() {
		super($), X(this, "styles", m), ee();
	}
}, X(g, pe, void 0), g)();
// src/components/combobox/index.ts
var Ce = $;
export { $ as n, Se as r, Ce as t };

//# sourceMappingURL=combobox-KwOzTXPu.js.map