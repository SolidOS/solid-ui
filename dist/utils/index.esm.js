import * as e from "../lib/log.esm.js";
import { store as t } from "solid-logic";
import n from "../lib/ns.esm.js";
import * as r from "rdflib";
import { label as i } from "./label.esm.js";
// src/utils/index.js
var a = {
	log: e,
	ns: n,
	rdf: r
}, o = 0;
function s() {
	return "v" + o++;
}
function c() {
	o = 0;
}
var l;
typeof AudioContext < "u" ? l = AudioContext : typeof window < "u" && (l = window.AudioContext || window.webkitAudioContext);
function u() {
	if (!l) return;
	let e = new l();
	return function(t, n, r, i) {
		t = +(t || .3), r ||= "sine", typeof i != "function" && (i = function() {});
		let a = e.createOscillator();
		a.type = r, a.frequency.value = n || 256, a.connect(e.destination), a.start(0), a.stop(t);
	};
}
function d(e) {
	return e = e.uri || e, "#" + (e.split("").reduce(function(e, t) {
		return (e = (e << 5) - e + t.charCodeAt(0)) & e;
	}, 0) & 0xffffff | 0xc0c0c0).toString(16);
}
function f() {
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function p(e, t, n, r) {
	let i, a, o = 0;
	for (; o < e.children.length; o++) a = e.children[o], a.trashMe = !0;
	for (let s = 0; s < t.length; s++) {
		let c = t[s];
		for (i = !1, o = 0; o < e.children.length; o++) if ((a = e.children[o]).subject && a.subject.sameTerm(c)) {
			if (r) {
				let e = r(a, c);
				e && e !== a && (a.parentNode.replaceChild(e, a), e.subject = c, a = e);
			}
			a.trashMe = !1, i = !0;
			break;
		}
		if (!i) {
			let t = n(c);
			if (s >= e.children.length) e.appendChild(t);
			else {
				let n = e.children[s];
				e.insertBefore(t, n);
			}
			t.subject = c;
		}
	}
	for (o = 0; o < e.children.length; o++) (a = e.children[o]).trashMe && e.removeChild(a);
}
function m(e, t, n) {
	let r = {};
	for (let t = 0; t < e.children.length; t++) {
		let n = e.children[t];
		r[n.subject.toNT()] = n;
	}
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		if (i >= e.children.length) {
			let t = n(a);
			t.subject = a, e.appendChild(t);
		} else {
			let t = e.children[i];
			if (!t.subject.sameTerm(a)) {
				let i = r[a.toNT()];
				if (i) e.removeChild(i), e.insertBefore(i, t);
				else {
					let e = n(a);
					t.before(e), e.subject = a;
				}
			}
		}
	}
	for (; e.children.length > t.length;) e.removeChild(e.children[e.children.length - 1]);
}
function h(e) {
	let t = "" + e + "\n", n;
	if (!e.stack) return t + "No stack available.\n";
	let r = e.stack.toString().split("\n"), i = [];
	for (n = 0; n < r.length; n++) {
		let e = r[n];
		if (e.indexOf("ecmaunit.js") > -1) break;
		e.charAt(0) === "(" && (e = "function" + e);
		let t = e.split("@");
		i.push(t);
	}
	for (n = 0; n < i.length; n++) t += "  " + i[n][1] + "\n    " + i[n][0];
	return t;
}
function g(e) {
	let t = e.childNodes, n = t.length;
	for (let r = n - 1; r >= 0; r--) e.removeChild(t[r]);
	return e;
}
function _(e) {
	let t;
	return (e ||= window.event).target ? t = e.target : e.srcElement && (t = e.srcElement), t.nodeType === 3 && (t = t.parentNode), t;
}
function v(e, t) {
	let n;
	for (n = e; n; n = n.parentNode) try {
		if (n.tagName === t) return n;
	} catch {
		return;
	}
}
function y(e, t) {
	let n, r;
	for (n = t; n && n.nodeType === 1; n = n.parentNode) if (r = n.getAttribute("about")) return e.fromNT(r);
	a.log.debug("getAbout: No about found");
}
function b(e) {
	let n = e.parentNode, r = n ? n.AJAR_statement : void 0;
	switch (r ? e.className : "") {
		case "pred":
		case "pred selected": return r.predicate;
		case "obj":
		case "obj selected": return n.AJAR_inverse ? r.subject : r.object;
		case "":
		case "selected": return y(t, e);
		case "undetermined selected": return e.nextSibling ? r.predicate : n.AJAR_inverse ? r.subject : r.object;
	}
}
function x(e, t) {
	let n = e.createElement("script");
	return n.setAttribute("type", "text/javascript"), n.setAttribute("src", t), n;
}
function S(e) {
	let t = window.onload;
	typeof window.onload == "function" ? window.onload = function() {
		t(), e();
	} : window.onload = e;
}
function C(e) {
	let t = e.ownerDocument.documentElement.getBoundingClientRect(), n = e.getBoundingClientRect();
	return [n.left - t.left, n.top - t.top];
}
function w(e, t, n, r) {
	r ||= window;
	let i = C(e)[1], a = window.SolidAppContext || {}, o = i - (a && a.scroll || 52) - r.scrollY;
	if (t) {
		if (n) {
			r.scrollBy(0, i + e.clientHeight - (r.scrollY + r.innerHeight));
			return;
		}
		r.scrollBy(0, o);
		return;
	}
	let s = r.setInterval(function() {
		r.scrollBy(0, o / 10), ++c === 10 && r.clearInterval(s);
	}, 50), c = 0;
}
function T(e, t, n, r) {
	r ||= document;
	let i = r.createElement("img");
	return i.setAttribute("src", e), i.addEventListener("copy", function(e) {
		e.clipboardData.setData("text/plain", ""), e.clipboardData.setData("text/html", ""), e.preventDefault();
	}), n !== void 0 && i.setAttribute("title", n), i;
}
function E(e) {
	let t = e;
	"#/".indexOf(t[t.length - 1]) >= 0 && (t = t.slice(0, -1));
	let n = [];
	for (let e in this.prefixes) n[this.prefixes[e]] = e;
	let r, i = function(e) {
		return e !== "ns" && (r = e, !0);
	}, a, o = t.lastIndexOf("#");
	for (o >= 0 && (t = t.slice(o - 1));;) {
		let e = t.lastIndexOf("/");
		for (e >= 0 && (t = t.slice(e + 1)), a = 0; a < t.length && this.prefixchars.indexOf(t[a]);) a++;
		if ((t = t.slice(0, a)).length < 6 && i(t) || i(t.slice(0, 3)) || i(t.slice(0, 2)) || i(t.slice(0, 4)) || i(t.slice(0, 1)) || i(t.slice(0, 5))) return r;
		for (a = 0;; a++) if (i(t.slice(0, 3) + a)) return r;
	}
}
function D(e) {
	if (e.uri === void 0) return "??";
	let t = e.uri, n = [], r = t.lastIndexOf("#"), i;
	if (r >= 0) t = t.slice(0, r + 1);
	else if ((r = t.lastIndexOf("/")) >= 0) t = t.slice(0, r + 1);
	else return e.uri + "?!";
	for (let e in a.ns) n[a.ns[e]] = e;
	try {
		return n[t];
	} catch {}
	for (t = t.slice(0, -1); t;) if ((r = t.lastIndexOf("/")) >= 0) {
		if (i = t.slice(r + 1), t = t.slice(0, r), i !== "ns" && "0123456789".indexOf(i[0]) < 0) return i;
	} else return e.uri + "!?";
}
function O(e, n) {
	let r = t.findTypeURIs(e);
	return r[a.ns.rdf("Predicate").uri] || r[a.ns.rdfs("Class").uri] ? i(e, n) + " (" + D(e) + ")" : i(e, n);
}
function k(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function A(e) {
	return k(i(e));
}
function j(e, t) {
	return k(M(e, t));
}
function M(e, n) {
	let r = i(e);
	if (n) {
		let n = t.any(e, a.ns.owl("inverseOf")) || t.any(void 0, a.ns.owl("inverseOf"), e);
		return n ? i(n) : r === "type" ? "..." : "is " + r + " of";
	}
	return r;
}
function N(e, t) {
	let n = e.predicate.compareTerm(t.predicate);
	return n === 0 ? e.object.compareTerm(t.object) : n;
}
function P(e, t) {
	let n = e.predicate.compareTerm(t.predicate);
	return n === 0 ? e.subject.compareTerm(t.subject) : n;
}
function F(e) {
	let t = e;
	for (;;) if (t.getAttribute("predTR")) return t;
	else if (t.previousSibling && t.previousSibling.nodeName === "TR") t = t.previousSibling;
	else return a.log.error("Could not find predParent"), e;
}
export { T as AJARImage, N as RDFComparePredicateObject, P as RDFComparePredicateSubject, S as addLoadEvent, v as ancestor, u as beep, c as clearVariableNames, g as emptyNode, k as escapeForXML, C as findPos, f as genUuid, y as getAbout, w as getEyeFocus, _ as getTarget, b as getTerm, d as hashColor, x as include, i as label, A as labelForXML, O as labelWithOntology, s as newVariableName, D as ontologyLabel, F as predParentOf, M as predicateLabel, j as predicateLabelForXML, E as shortName, h as stackString, p as syncTableToArray, m as syncTableToArrayReOrdered };

//# sourceMappingURL=index.esm.js.map