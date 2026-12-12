// src/lib/debug.ts
function e(...e) {
	console.log(...e);
}
function t(...e) {
	console.warn(...e);
}
function n(...e) {
	console.error(...e);
}
function r(...e) {
	console.trace(...e);
}
// ~icons/lucide/square-arrow-out-up-right
var i = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: inline-flex; }</style><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" ><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6m10 0l-9 9m3-9h6v6\"/></svg>";
	}
};
customElements.get("icon-lucide-square-arrow-out-up-right") || customElements.define("icon-lucide-square-arrow-out-up-right", i);
export { t as i, e as n, r, n as t };

//# sourceMappingURL=square-arrow-out-up-right-Btefs1T1.js.map