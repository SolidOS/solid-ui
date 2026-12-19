import { CloseDialogEvent as e } from "../../dialogs/events/close-dialog.esm.js";
// src/lib/components/traits/DialogTrait.ts
function t(e, t, r) {
	return (t = function(e) {
		var t = n(e, "string");
		return typeof t == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: r,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = r, e;
}
function n(e, t) {
	if (typeof e != "object" && typeof e != "function" || !e) return e;
	for (var r, i, a = n.call, o = typeof Symbol < "u" && (r = e[Symbol.toPrimitive]) != null, s = o ? 1 : 2; s--;) if ((o || typeof (r = t === "string" == !s ? e.valueOf : e.toString) == "function") && (typeof (i = o ? a.call(r, e, t || "default") : a.call(r, e)) != "object" && typeof i != "function" || !i)) return i;
	throw TypeError(o ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var r = class {
	constructor(e, n) {
		t(this, "target", void 0), t(this, "config", void 0), this.target = e, this.config = n;
	}
	close(t) {
		window.dispatchEvent(new e(this.config.getContext().id, t));
	}
};
export { r as default };

//# sourceMappingURL=DialogTrait.esm.js.map