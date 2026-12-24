import * as e from "../lib/log.esm.js";
import { store as t } from "solid-logic";
import n from "../lib/ns.esm.js";
import * as r from "rdflib";
// src/utils/label.ts
var i = {
	log: e,
	ns: n,
	rdf: r
};
function a(e, n = !1) {
	function r(e) {
		return n ? e.slice(0, 1).toUpperCase() + e.slice(1) : e;
	}
	function a(e) {
		let t = "";
		e.slice(-1) === "/" && (e = e.slice(0, -1));
		for (let n = 0; n < e.length; n++) e[n] === "_" || e[n] === "-" ? t += " " : (t += e[n], n + 1 < e.length && e[n].toUpperCase() !== e[n] && e[n + 1].toLowerCase() !== e[n + 1] && (t += " "));
		return t.slice(0, 4) === "has " && (t = t.slice(4)), r(t);
	}
	let s = t.any(e, i.ns.ui("label")) || t.any(e, i.ns.link("message")) || t.any(e, i.ns.vcard("fn")) || t.any(e, i.ns.foaf("name")) || t.any(e, i.ns.dct("title")) || t.any(e, i.ns.dc("title")) || t.any(e, i.ns.rss("title")) || t.any(e, i.ns.contact("fullName")) || t.any(e, t.sym("http://www.w3.org/2001/04/roadmap/org#name")) || t.any(e, i.ns.cal("summary")) || t.any(e, i.ns.foaf("nick")) || t.any(e, i.ns.as("name")) || t.any(e, i.ns.schema("name")) || t.any(e, i.ns.rdfs("label")) || t.any(e, t.sym("http://www.w3.org/2004/02/skos/core#prefLabel"));
	if (s) return r(s.value);
	if (e.termType === "BlankNode") return "...";
	if (e.termType === "Collection") return "(" + e.elements.length + ")";
	let c = e.uri;
	if (c === void 0) return e.toString();
	try {
		c = c.split("/").map(decodeURIComponent).join("/");
	} catch {
		for (let e = c.length - 3; e > 0; e--) {
			let t = "0123456789abcefABCDEF";
			for (; c[e] === "%" && t.indexOf(c[e + 1]) >= 0 && t.indexOf(c[e + 2]) >= 0;) c = c.slice(0, e) + String.fromCharCode(parseInt(c.slice(e + 1, e + 3), 16)) + c.slice(e + 3);
		}
	}
	c = o(c, "/profile/card#me"), c = o(c, "#this"), c = o(c, "#me");
	let l = c.indexOf("#");
	if (l >= 0) return a(c.slice(l + 1));
	let u = c.lastIndexOf("/", c.length - 2);
	return u >= 0 && u < e.uri.length ? a(c.slice(u + 1)) : r(decodeURIComponent(e.uri));
}
function o(e, t) {
	let n = t.length * -1;
	return e.slice(n) === t ? e.slice(0, n) : e;
}
export { a as label };

//# sourceMappingURL=label.esm.js.map