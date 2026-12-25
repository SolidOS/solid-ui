import { S as e, a, c as i, i as t, p as n, r, u as o } from "./components-CDI_-Q0w.js";
import "./button-CQkfLmnh.js";
import "./dialog-D5M5_xI_.js";
import "./dialog-content-DL6zXGur.js";
import "./dialog-footer-D6jYPdtd.js";
// src/components/photo-capture-modal/PhotoCaptureModal.styles.css
var s = n`.viewport{background:#ebebeb;border-radius:.5rem;justify-content:center;align-items:center;width:100%;min-height:200px;display:flex;overflow:hidden}.viewport video,.viewport img{object-fit:cover;border-radius:.5rem;width:100%;max-width:260px;height:auto;margin:0 auto;display:block}.status{text-align:center;width:100%;color:var(--photo-capture-muted-text);font-size:.875rem}.status.error{color:var(--color-error,#b00020)}`, 
// src/components/photo-capture-modal/PhotoCaptureModal.ts
c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, ee, te, ne, re, ie, ae, oe, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, se, ce, le, ue, de, et, tt, nt, rt, it, at, ot;
function J(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Y(e, t, n) {
	return e.set(Z(e, t), n), n;
}
function X(e, t) {
	return e.get(Z(e, t));
}
function Z(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function Q(e, t, n) {
	return (t = st(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function st(e) {
	var t = ct(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ct(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = ct.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (typeof (r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function lt(e, t, n) {
	typeof t == "symbol" && (t = (t = t.description) === void 0 ? "" : "[" + t + "]");
	try {
		Object.defineProperty(e, "name", {
			configurable: !0,
			value: n ? n + " " + t : t
		});
	} catch {}
	return e;
}
function ut(e) {
	return e;
}
A = [e("solid-ui-photo-capture-modal")];
var $;
new (at = (d = /*#__PURE__*/ new WeakMap(), f = /*#__PURE__*/ new WeakMap(), p = /*#__PURE__*/ new WeakMap(), m = /*#__PURE__*/ new WeakMap(), h = /*#__PURE__*/ new WeakMap(), g = /*#__PURE__*/ new WeakMap(), _ = /*#__PURE__*/ new WeakMap(), v = /*#__PURE__*/ new WeakMap(), y = /*#__PURE__*/ new WeakMap(), b = /*#__PURE__*/ new WeakMap(), x = /*#__PURE__*/ new WeakMap(), S = /*#__PURE__*/ new WeakMap(), C = /*#__PURE__*/ new WeakMap(), w = /*#__PURE__*/ new WeakMap(), T = /*#__PURE__*/ new WeakMap(), E = /*#__PURE__*/ new WeakMap(), D = /*#__PURE__*/ new WeakMap(), ot = (j = t({
	type: String,
	reflect: !0
}), te = t({
	type: String,
	reflect: !0
}), re = t({
	type: String,
	reflect: !0
}), ae = t({
	type: String,
	reflect: !0
}), M = t({
	type: String,
	reflect: !0
}), P = t({
	type: String,
	attribute: "cancel-label",
	reflect: !0
}), I = t({
	type: String,
	attribute: "file-name-prefix",
	reflect: !0
}), R = t({ attribute: !1 }), B = t({
	type: String,
	reflect: !0
}), H = t({
	type: String,
	attribute: "capture-format",
	reflect: !0
}), W = t({
	type: Number,
	attribute: "capture-quality"
}), K = t({
	type: Boolean,
	attribute: "show-cancel-button",
	reflect: !0
}), se = t({
	type: String,
	attribute: "facing-mode",
	reflect: !0
}), le = r(), de = r(), tt = r(), rt = r(), "name"), u = class extends (c = a) {
	constructor(...e) {
		super(...e), J(this, d, (O(this), ee(this, ""))), J(this, f, ne(this, "Take a photo")), J(this, p, ie(this, "Take Photo")), J(this, m, oe(this, "Use Photo")), J(this, h, N(this, "Retake")), J(this, g, F(this, "Cancel")), J(this, _, L(this, "")), J(this, v, z(this, void 0)), J(this, y, V(this, "")), J(this, b, U(this, "image/png")), J(this, x, G(this, void 0)), J(this, S, q(this, !0)), J(this, C, ce(this, "user")), J(this, w, ue(this, "")), J(this, T, et(this, "")), J(this, E, nt(this, !1)), J(this, D, it(this, null)), Q(this, "stream", null);
	}
	get [ot]() {
		return X(d, this);
	}
	set name(e) {
		Y(d, this, e);
	}
	get heading() {
		return X(f, this);
	}
	set heading(e) {
		Y(f, this, e);
	}
	get captureLabel() {
		return X(p, this);
	}
	set captureLabel(e) {
		Y(p, this, e);
	}
	get confirmLabel() {
		return X(m, this);
	}
	set confirmLabel(e) {
		Y(m, this, e);
	}
	get retakeLabel() {
		return X(h, this);
	}
	set retakeLabel(e) {
		Y(h, this, e);
	}
	get cancelLabel() {
		return X(g, this);
	}
	set cancelLabel(e) {
		Y(g, this, e);
	}
	get fileNamePrefix() {
		return X(_, this);
	}
	set fileNamePrefix(e) {
		Y(_, this, e);
	}
	get mediaConstraints() {
		return X(v, this);
	}
	set mediaConstraints(e) {
		Y(v, this, e);
	}
	get constraints() {
		return X(y, this);
	}
	set constraints(e) {
		Y(y, this, e);
	}
	get captureFormat() {
		return X(b, this);
	}
	set captureFormat(e) {
		Y(b, this, e);
	}
	get captureQuality() {
		return X(x, this);
	}
	set captureQuality(e) {
		Y(x, this, e);
	}
	get showCancelButton() {
		return X(S, this);
	}
	set showCancelButton(e) {
		Y(S, this, e);
	}
	get facingMode() {
		return X(C, this);
	}
	set facingMode(e) {
		Y(C, this, e);
	}
	get errorMessage() {
		return X(w, this);
	}
	set errorMessage(e) {
		Y(w, this, e);
	}
	get previewUrl() {
		return X(T, this);
	}
	set previewUrl(e) {
		Y(T, this, e);
	}
	get startingPreview() {
		return X(E, this);
	}
	set startingPreview(e) {
		Y(E, this, e);
	}
	get value() {
		return X(D, this);
	}
	set value(e) {
		Y(D, this, e);
	}
	disconnectedCallback() {
		this.stopStream(), this.revokePreviewUrl(), super.disconnectedCallback();
	}
	willUpdate(e) {
		if (super.willUpdate(e), e.has("value")) {
			let e = this.value instanceof File ? this.value : null;
			if (e !== this.value) {
				this.value = e;
				return;
			}
			this.syncPreviewFromValue(e);
		}
	}
	updated(e) {
		if (this.value || this.stream || this.startingPreview || !e.has("previewUrl") && !e.has("value") || this.queuePreviewStart(), this.stream) {
			let e = this.shadowRoot?.querySelector("video");
			e && e.srcObject !== this.stream && (e.srcObject = this.stream);
		}
	}
	render() {
		return o`
        <solid-ui-dialog title=${this.heading}>
            <solid-ui-dialog-content>
                ${this.renderViewport()}
                ${this.renderStatus()}
            </solid-ui-dialog-content>
            <solid-ui-dialog-footer>
                ${this.showCancelButton ? o`<solid-ui-button variant="secondary" @click=${() => this.close()}>${this.cancelLabel}</solid-ui-button>` : i}

                ${this.value ? o`
                    <solid-ui-button @click=${this.onRetake}>${this.retakeLabel}</solid-ui-button>
                    <solid-ui-button @click=${this.onConfirm}>${this.confirmLabel}</solid-ui-button>
                  ` : o`
                    <solid-ui-button
                        ?disabled=${this.startingPreview || !this.stream}
                        @click=${this.onCapture}
                    >
                        ${this.captureLabel}
                    </solid-ui-button>
                  `}
            </solid-ui-dialog-footer>
        </solid-ui-dialog>
    `;
	}
	renderViewport() {
		let e = this.previewUrl ? o`<img src="${this.previewUrl}" alt="Captured photo preview" />` : o`<video autoplay playsinline muted></video>`;
		return o`<div class="viewport">${e}</div>`;
	}
	renderStatus() {
		return this.errorMessage ? o`<div class="status error">${this.errorMessage}</div>` : this.startingPreview ? o`<div class="status">Opening camera…</div>` : this.value ? o`<div class="status">Review the photo before confirming it.</div>` : o`<div class="status">Preview the camera and take a photo when ready.</div>`;
	}
	onRetake() {
		this.clearValue(), this.queuePreviewStart();
	}
	onConfirm() {
		this.value && this.close(this.value);
	}
	async onCapture() {
		let e = this.shadowRoot?.querySelector("video");
		if (!e) return;
		let t = e.videoWidth || e.clientWidth || 640, n = e.videoHeight || e.clientHeight || 480, r = document.createElement("canvas");
		r.width = t, r.height = n;
		let i = r.getContext("2d");
		if (!i) {
			this.errorMessage = "Unable to capture a photo in this browser";
			return;
		}
		i.drawImage(e, 0, 0, t, n);
		let a = await new Promise((e) => {
			r.toBlob(e, this.captureFormat, this.captureQuality);
		});
		a ? (this.value = this.createFileFromBlob(a), this.errorMessage = "") : this.errorMessage = "Unable to create an image from the current camera frame";
	}
	createFileFromBlob(e) {
		let t = e.type || this.captureFormat, n = this.fileExtensionForMimeType(t), r = (this.fileNamePrefix || this.name || "photo").trim() || "photo";
		return new File([e], `${r}-${Date.now()}.${n}`, { type: t });
	}
	fileExtensionForMimeType(e) {
		switch (e) {
			case "image/jpeg": return "jpg";
			case "image/webp": return "webp";
			case "image/gif": return "gif";
			default: return "png";
		}
	}
	queuePreviewStart() {
		this.startPreview().catch(() => void 0);
	}
	stopStream() {
		if (!this.stream) return;
		this.stream.getTracks().forEach((e) => e.stop()), this.stream = null;
		let e = this.shadowRoot?.querySelector("video");
		e && (e.srcObject = null);
	}
	syncPreviewFromValue(e) {
		this.revokePreviewUrl(), e && (this.stopStream(), this.previewUrl = URL.createObjectURL(e));
	}
	clearValue() {
		this.value = null, this.errorMessage = "";
	}
	revokePreviewUrl() {
		this.previewUrl && URL.revokeObjectURL(this.previewUrl), this.previewUrl = "";
	}
	async startPreview() {
		if (!(this.value || this.startingPreview)) {
			if (!navigator.mediaDevices?.getUserMedia) this.errorMessage = "Camera access is not available in this browser";
			else {
				this.startingPreview = !0, this.errorMessage = "";
				try {
					let e = await navigator.mediaDevices.getUserMedia(this.resolveMediaConstraints());
					this.stream = e, this.requestUpdate(), await this.updateComplete;
					let t = this.shadowRoot?.querySelector("video");
					t && (t.srcObject = e, await t.play?.().catch(() => void 0));
				} catch (e) {
					this.errorMessage = e?.message || "Unable to start the camera preview";
				} finally {
					this.startingPreview = !1;
				}
			}
		}
	}
	resolveMediaConstraints() {
		if (this.mediaConstraints) return this.mediaConstraints;
		if (this.constraints) try {
			return JSON.parse(this.constraints);
		} catch (e) {
			throw Error(`Invalid constraints JSON: ${e.message}`);
		}
		return { video: !this.facingMode || { facingMode: { ideal: this.facingMode } } };
	}
}, {e: [ee, ne, ie, oe, N, F, L, z, V, U, G, q, ce, ue, et, nt, it, O], c: [$, k]} = function(e, t, n, r, i, a) {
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
				get: lt(function() {
					return v(this);
				}, r, "get"),
				set: function(e) {
					t[4](this, e);
				}
			} : b[S] = v, f || lt(b[S], r, i === 2 ? "" : S)) : f || (b = Object.getOwnPropertyDescriptor(e, r));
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
				l(v ? e : e.prototype, p, _, g ? "#" + h : st(h), m, r, v ? a ||= [] : i ||= [], o, v, g, y, m === 1, v && g ? c : n);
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
}(u, [
	[
		j,
		1,
		"name"
	],
	[
		te,
		1,
		"heading"
	],
	[
		re,
		1,
		"captureLabel"
	],
	[
		ae,
		1,
		"confirmLabel"
	],
	[
		M,
		1,
		"retakeLabel"
	],
	[
		P,
		1,
		"cancelLabel"
	],
	[
		I,
		1,
		"fileNamePrefix"
	],
	[
		R,
		1,
		"mediaConstraints"
	],
	[
		B,
		1,
		"constraints"
	],
	[
		H,
		1,
		"captureFormat"
	],
	[
		W,
		1,
		"captureQuality"
	],
	[
		K,
		1,
		"showCancelButton"
	],
	[
		se,
		1,
		"facingMode"
	],
	[
		le,
		1,
		"errorMessage"
	],
	[
		de,
		1,
		"previewUrl"
	],
	[
		tt,
		1,
		"startingPreview"
	],
	[
		rt,
		1,
		"value"
	]
], A, 0, void 0, c), u), l = class extends ut {
	constructor() {
		super($), Q(this, "styles", s), k();
	}
}, Q(l, at, void 0), l)();
// src/components/photo-capture-modal/index.ts
var dt = $;
export { $ as n, dt as t };

//# sourceMappingURL=photo-capture-modal-DRqhtOby.js.map