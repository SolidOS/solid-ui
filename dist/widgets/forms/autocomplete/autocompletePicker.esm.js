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
		let i = L.appendChild(m.createElement("tr"));
		e(n);
		let a = Error(n);
		i.appendChild(r(m, a, "pink")), t.setStyle(i, "autocompleteRowStyle"), i.style.padding = "1em";
	}
	function y(t, n) {
		e("Auto complete: finish! " + t), t.termType === "Literal" && h.queryParams.objectURIBase && (t = i.sym(h.queryParams.objectURIBase.value + t.value)), C(), _(t, n);
	}
	async function b(t, n) {
		g.acceptButton ? (g.acceptButton.disbaled = !1, p(g.acceptButton, !0), z.value = n.value, F = n, I = t, e("Auto complete: name: " + n), e("Auto complete: waiting for accept " + t), C()) : (p(g.cancelButton, !0), y(t, n));
	}
	async function x(e) {
		F && z.value === F.value && y(I, F);
	}
	function S(e, t) {
		let n = e.split(" ");
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (t.toLowerCase().indexOf(r) < 0) return !1;
		}
		return !0;
	}
	function C() {
		for (; L.children.length > 1;) L.removeChild(L.lastChild);
	}
	async function w(e, t) {
		let n;
		try {
			n = await o(e, D, t || s, h.queryParams);
		} catch (e) {
			v("Error querying db of organizations: " + e), A = !1;
			return;
		}
		return k = n.length < 200, M = k ? e : void 0, C(), c(n, t) || [];
	}
	async function T() {
		function n(n) {
			let r = m.createElement("tr");
			t.setStyle(r, "autocompleteRowStyle"), r.setAttribute("style", "padding: 0.3em;"), r.style.color = j ? "#080" : "#088", r.textContent = n.name.value;
			let i = a(n.subject), o = a(n.name);
			return r.addEventListener("click", async (t) => {
				e("       click row textContent: " + r.textContent), e("       click name: " + o.value), i && o && b(i, o);
			}), r;
		}
		if (A) {
			e(`Ignoring "${z.value}" because of lock `);
			return;
		}
		e(`Setting lock at "${z.value}"`), A = !0;
		let r = await l(), i = z.value.trim().toLowerCase();
		if (i.length < u) C(), N = d;
		else {
			j && M && i.startsWith(M) || (e(`   Querying database at "${i}" cf last "${M}".`), O = await w(i, r) || []);
			let t = function(e, t) {
				return (t || []).filter((t) => S(e, t.name.value));
			}(i, O);
			k && t.length <= f && (N = t.length), j = k && t.length <= N, e(` Filter:"${i}" lastBindings: ${O.length}, slimmed to ${t.length}; rows: ${N}, Enough? ${k}, All displayed? ${j}`);
			let o = t.slice(0, N);
			o.sort(function(e, t) {
				return t.name.value > e.name.value ? 1 : t.name.name < e.name.value ? -1 : 0;
			}), C();
			for (let e of o) L.appendChild(n(e));
			t.length === 1 && b(a(t[0].subject), a(t[0].name));
		}
		A = !1;
	}
	function E() {
		h.currentObject ? (z.value = h.currentName ? h.currentName.value : "??? wot no name for " + h.currentObject, F = h.currentName, M = h.currentName ? h.currentName.value : void 0, I = h.currentObject) : (z.value = "", M = void 0, I = void 0), g.deleteButton && p(g.deleteButton, !!h.currentObject), g.acceptButton && p(g.acceptButton, !1), g.editButton && p(g.editButton, !0), g.cancelButton && p(g.cancelButton, !1), A = !1, C();
	}
	let D = h.targetClass;
	if (!D) throw Error("renderAutoComplete: missing targetClass");
	g.acceptButton && g.acceptButton.addEventListener("click", x, !1), g.cancelButton && g.cancelButton.addEventListener("click", async function(t) {
		e("Auto complete: Canceled by user! "), h.permanent ? E() : P.parentNode && P.parentNode.removeChild(P);
	}, !1);
	let O, k = !1, A = !1, j = !1, M, N = d, P = m.createElement("div"), F, I, L = P.appendChild(m.createElement("table"));
	L.setAttribute("data-testid", "autocomplete-table"), L.setAttribute("style", "max-width: 30em; margin: 0.5em;");
	let R = L.appendChild(m.createElement("tr"));
	t.setStyle(R, "autocompleteRowStyle");
	let z = R.appendChild(m.createElement("td")).appendChild(m.createElement("input"));
	z.setAttribute("type", "text"), E();
	let B = h.size || n.textInputSize || 20;
	z.setAttribute("size", B), z.setAttribute("data-testid", "autocomplete-input");
	let V = t.textInputStyle || "border: 0.1em solid #444; border-radius: 0.5em; width: 100%; font-size: 100%; padding: 0.1em 0.6em";
	return z.setAttribute("style", V), z.addEventListener("keyup", function(e) {
		e.keyCode === 13 && x(e);
	}, !1), z.addEventListener("input", async function(e) {
		p(g.cancelButton, !0), T();
	}), P;
}
export { m as renderAutoComplete, p as setVisible };

//# sourceMappingURL=autocompletePicker.esm.js.map