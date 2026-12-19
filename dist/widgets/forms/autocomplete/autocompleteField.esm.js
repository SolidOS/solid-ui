import e from "../../../lib/ns.esm.js";
import { store as t } from "solid-logic";
import "../../index.esm.js";
import { errorMessageBlock as n } from "../../error.esm.js";
import { fieldLabel as r } from "../basic.esm.js";
import { style as i } from "../../../lib/style.esm.js";
import { renderAutocompleteControl as a } from "./autocompleteBar.esm.js";
import { st as o } from "rdflib";
// src/widgets/forms/autocomplete/autocompleteField.ts
function s(s, c, l, u, d, f, p) {
	if (u.termType !== "NamedNode") throw Error("Sorry this field only works on NamedNode subjects (for editable)");
	let m = t, h = d.doc ? d.doc() : null, g = s.createElement("div");
	c && c.appendChild(g);
	let _ = s.createElement("div");
	_.setAttribute("class", "formFieldName"), _.setAttribute("style", i.formFieldNameBoxStyle), g.appendChild(_);
	let v = s.createElement("div");
	v.setAttribute("class", "formFieldValue"), g.appendChild(v);
	let y = m.any(d, e.ui("property"));
	if (!y) return g.appendChild(n(s, "Error: No property given for autocomplete field: " + d));
	let b = m.any(d, e.ui("labelProperty")) || e.schema("name"), x = m.any(d, e.ui("dataSource"));
	if (!x) return g.appendChild(n(s, "Error: No data source given for autocomplete field: " + d));
	let S = {
		label: m.anyJS(x, e.schema("name"), null, x.doc()),
		logo: m.any(x, e.schema("logo"), null, x.doc())
	}, C = m.any(d, e.ui("targetClass"), null, d.doc()) || m.any(x, e.ui("targetClass"), null, x.doc());
	C && (S.targetClass = C), S.objectURIBase = m.any(x, e.ui("objectURIBase"), null, x.doc()) || void 0;
	let w = m.anyJS(x, e.ui("endpoint"), null, x.doc());
	if (w) {
		if (S.endpoint = w, S.searchByNameQuery = m.anyJS(x, e.ui("searchByNameQuery"), null, x.doc()), !S.searchByNameQuery) return g.appendChild(n(s, "Error: No searchByNameQuery given for endpoint data Source: " + d));
		S.insitituteDetailsQuery = m.anyJS(x, e.ui("insitituteDetailsQuery"), null, x.doc());
	} else {
		let t = m.anyJS(x, e.ui("searchByNameURI"));
		if (!t) return g.appendChild(n(s, "Error: No searchByNameURI OR sparql endpoint given for dataSource: " + x));
		S.searchByNameURI = t;
	}
	let T = m.anyJS(d, e.ui("suppressEmptyUneditable"), null, h), E = m.updater?.editable(f.uri), D = {
		permanent: !0,
		targetClass: S.targetClass,
		queryParams: S
	};
	D.size = m.anyJS(d, e.ui("size"), null, h) || void 0;
	let O = m.any(u, y, void 0, f);
	if (O) D.currentObject = O, D.currentName = m.any(D.currentObject, b, null, f);
	else if (O = m.any(d, e.ui("default"))) D.currentObject = O, D.currentName = m.any(D.currentObject, b, null, f);
	else if (T && !E) return g.style.display = "none", g;
	return _.appendChild(r(s, y, d)), a(s, u, {
		editable: E,
		dbLookup: !0
	}, D, async function(e, t) {
		if (!t) throw Error("autocompleteField:  No name set.");
		let r = m.the(u, y, null, f);
		if (r) {
			let n = m.any(r, b, null, f);
			if (r.equals(e) && n && n.sameTerm(t)) return;
		}
		let i = r ? m.statementsMatching(u, y, r, f).concat(m.statementsMatching(r, b, null, f)) : [], a = [o(u, y, e, f), o(e, b, t, f)];
		try {
			await m.updater?.updateMany(i, a);
		} catch (e) {
			p(!1, e), g.appendChild(n(s, "Autocomplete form data update error:" + e, null, e));
			return;
		}
		p(!0, "");
	}, async function(e, t) {
		let r = m.the(u, y, null, f);
		if (!r) {
			p(!1, "NO data to elete"), g.appendChild(n(s, "Autocomplete delete: no old data!"));
			return;
		}
		let i = m.statementsMatching(u, y, r, f).concat(m.statementsMatching(r, b, null, f)), a = [];
		try {
			await m.updater?.updateMany(i, a);
		} catch (e) {
			let t = /* @__PURE__ */ Error("Autocomplete form data delete error:" + e);
			p(!1, e), g.appendChild(n(s, t, null, e));
			return;
		}
		p(!0, "");
	}).then((e) => {
		v.appendChild(e);
	}, (e) => {
		v.appendChild(n(s, `Error rendering autocomplete ${d}: ${e}`, "#fee", e));
	}), g;
}
export { s as autocompleteField };

//# sourceMappingURL=autocompleteField.esm.js.map