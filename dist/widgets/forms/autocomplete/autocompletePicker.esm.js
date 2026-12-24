import { log as e } from "../../../lib/debug.esm.js";
import { style as t } from "../../../lib/style.esm.js";
import n from "../../../lib/styleConstants.esm.js";
import { errorMessageBlock as r } from "../../error.esm.js";
import "../../index.esm.js";
import { store as i } from "solid-logic";
import { bindingToTerm as a, queryPublicDataByName as o } from "./publicData.esm.js";
import { defaultPreferredLanguages as s, filterByLanguage as c, getPreferredLanguages as l } from "./language.esm.js";
// src/widgets/forms/autocomplete/autocompletePicker.ts
var u = 4, d = 20, f = 40;
function p(e, t) {
	e.style.display = t ? "" : "none";
}
async function m(m, h, g, _) {
	function v(n) {
		let i = I.appendChild(m.createElement("tr"));
		e(n);
		let a = Error(n);
		i.appendChild(r(m, a, "pink")), t.setStyle(i, "autocompleteRowStyle"), i.style.padding = "1em";
	}
	function y(t, n) {
		e("Auto complete: finish! " + t), t.termType === "Literal" && h.queryParams.objectURIBase && (t = i.sym(h.queryParams.objectURIBase.value + t.value)), S(), _(t, n);
	}
	async function b(t, n) {
		g.acceptButton ? (g.acceptButton.disbaled = !1, p(g.acceptButton, !0), R.value = n.value, P = n, F = t, e("Auto complete: name: " + n), e("Auto complete: waiting for accept " + t), S()) : (p(g.cancelButton, !0), y(t, n));
	}
	async function x(e) {
		P && R.value === P.value && y(F, P);
	}
	function S() {
		for (; I.children.length > 1;) I.removeChild(I.lastChild);
	}
	async function C(e, t) {
		let n;
		try {
			n = await o(e, E, t || s, h.queryParams);
		} catch (e) {
			v("Error querying db of organizations: " + e), k = !1;
			return;
		}
		return O = n.length < 200, j = O ? e : void 0, S(), c(n, t) || [];
	}
	async function w() {
		function n(n) {
			let r = m.createElement("tr");
			t.setStyle(r, "autocompleteRowStyle"), r.setAttribute("style", "padding: 0.3em;"), r.style.color = A ? "#080" : "#088", r.textContent = n.name.value;
			let i = a(n.subject), o = a(n.name);
			return r.addEventListener("click", async (t) => {
				e("       click row textContent: " + r.textContent), e("       click name: " + o.value), i && o && b(i, o);
			}), r;
		}
		if (k) {
			e(`Ignoring "${R.value}" because of lock `);
			return;
		}
		e(`Setting lock at "${R.value}"`), k = !0;
		let r = await l(), i = R.value.trim().toLowerCase();
		if (i.length < u) S(), M = d;
		else {
			A && j && i.startsWith(j) || (e(`   Querying database at "${i}" cf last "${j}".`), D = await C(i, r) || []);
			let t = function(e, t) {
				return (t || []).filter((t) => function(e, t) {
					let n = e.split(" ");
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						if (t.toLowerCase().indexOf(r) < 0) return !1;
					}
					return !0;
				}(e, t.name.value));
			}(i, D);
			O && t.length <= f && (M = t.length), A = O && t.length <= M, e(` Filter:"${i}" lastBindings: ${D.length}, slimmed to ${t.length}; rows: ${M}, Enough? ${O}, All displayed? ${A}`);
			let o = t.slice(0, M);
			o.sort(function(e, t) {
				return t.name.value > e.name.value ? 1 : t.name.name < e.name.value ? -1 : 0;
			}), S();
			for (let e of o) I.appendChild(n(e));
			t.length === 1 && b(a(t[0].subject), a(t[0].name));
		}
		k = !1;
	}
	function T() {
		h.currentObject ? (R.value = h.currentName ? h.currentName.value : "??? wot no name for " + h.currentObject, P = h.currentName, j = h.currentName ? h.currentName.value : void 0, F = h.currentObject) : (R.value = "", j = void 0, F = void 0), g.deleteButton && p(g.deleteButton, !!h.currentObject), g.acceptButton && p(g.acceptButton, !1), g.editButton && p(g.editButton, !0), g.cancelButton && p(g.cancelButton, !1), k = !1, S();
	}
	let E = h.targetClass;
	if (!E) throw Error("renderAutoComplete: missing targetClass");
	g.acceptButton && g.acceptButton.addEventListener("click", x, !1), g.cancelButton && g.cancelButton.addEventListener("click", async function(t) {
		e("Auto complete: Canceled by user! "), h.permanent ? T() : N.parentNode && N.parentNode.removeChild(N);
	}, !1);
	let D, O = !1, k = !1, A = !1, j, M = d, N = m.createElement("div"), P, F, I = N.appendChild(m.createElement("table"));
	I.setAttribute("data-testid", "autocomplete-table"), I.setAttribute("style", "max-width: 30em; margin: 0.5em;");
	let L = I.appendChild(m.createElement("tr"));
	t.setStyle(L, "autocompleteRowStyle");
	let R = L.appendChild(m.createElement("td")).appendChild(m.createElement("input"));
	R.setAttribute("type", "text"), T();
	let z = h.size || n.textInputSize || 20;
	R.setAttribute("size", z), R.setAttribute("data-testid", "autocomplete-input");
	let B = t.textInputStyle || "border: 0.1em solid #444; border-radius: 0.5em; width: 100%; font-size: 100%; padding: 0.1em 0.6em";
	return R.setAttribute("style", B), R.addEventListener("keyup", function(e) {
		e.keyCode === 13 && x(e);
	}, !1), R.addEventListener("input", async function(e) {
		p(g.cancelButton, !0), w();
	}), N;
}
export { m as renderAutoComplete, p as setVisible };

//# sourceMappingURL=autocompletePicker.esm.js.map