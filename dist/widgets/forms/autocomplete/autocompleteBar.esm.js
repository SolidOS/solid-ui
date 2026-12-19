import e from "../../../lib/ns.esm.js";
import { label as t } from "../../../utils/label.esm.js";
import { icons as n } from "../../../lib/iconBase.esm.js";
import { makeDropTarget as r } from "../../dragAndDrop.esm.js";
import { store as i } from "solid-logic";
import "../../index.esm.js";
import { askName as a, button as o, cancelButton as s, continueButton as c, deleteButtonWithCheck as l } from "../../buttons.esm.js";
import "../../../utils/index.esm.js";
import { renderAutoComplete as u, setVisible as d } from "./autocompletePicker.esm.js";
// src/widgets/forms/autocomplete/autocompleteBar.ts
var f = "Solid ID", p = n.iconBase + "noun_34653_green.svg", m = n.iconBase + "noun_Search_875351.svg", h = n.iconBase + "noun_253504.svg";
async function g(n, g, _, v, y, b) {
	async function x(e, t) {
		return v.permanent ? (d(O, !0), d(C, !1), d(w, !1)) : M &&= (N.removeChild(M), void 0), y(e, t);
	}
	async function S() {
		M = n.createElement("div"), M.setAttribute("style", "display: flex; flex-flow: wrap;"), M.appendChild(await u(n, v, j, x)), M.appendChild(C), M.appendChild(w), M.appendChild(O), M.appendChild(T), N.appendChild(M);
	}
	let C = c(n);
	C.setAttribute("data-testid", "accept-button");
	let w = s(n);
	w.setAttribute("data-testid", "cancel-button");
	let T = n.createElement("div"), E = v.targetClass ? t(v.targetClass) : "item", D = l(n, T, E, b);
	D.setAttribute("data-testid", "delete-button");
	let O = o(n, h, "Edit", (e) => {
		k = !k, A();
	});
	O.setAttribute("data-testid", "edit-button");
	let k = !0;
	function A() {
		k ? (d(O, !1), d(C, !1), d(w, !1)) : (d(O, !0), d(C, !1), d(w, !1));
	}
	let j = {
		acceptButton: C,
		cancelButton: w,
		editButton: O,
		deleteButton: D
	}, M, N = n.createElement("div");
	if (N.style.display = "flex", N.style.flexDirection = "row", (v.permanent || v.currentObject) && await S(), _.editable) {
		if (N.style.width = "100%", _.manualURIEntry) {
			let t = N.appendChild(o(n, p, _.idNoun, async function(t) {
				let r = await a(n, i, N, e.vcard("url"), void 0, f);
				if (r) return y(g, r);
			}));
			r(t, async function(e) {
				for (let t of e) await y(g, t);
			}, void 0);
		}
		_.dbLookup && !v.currentObject && !v.permanent && N.appendChild(o(n, m, _.idNoun, async function(e) {
			M ? (N.removeChild(M), M = void 0) : await S();
		}));
	}
	return A(), N;
}
export { g as renderAutocompleteControl };

//# sourceMappingURL=autocompleteBar.esm.js.map