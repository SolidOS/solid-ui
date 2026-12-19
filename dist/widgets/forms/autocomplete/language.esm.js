import { log as e } from "../../../lib/debug.esm.js";
import { authn as t, store as n } from "solid-logic";
import r from "../../../lib/ns.esm.js";
// src/widgets/forms/autocomplete/language.ts
var i = "https://www.w3.org/ns/iana/language-code/", a = [
	"en",
	"fr",
	"de",
	"it",
	"ar"
];
function o(e) {
	return (e ||= []).concat(a.filter((t) => !e.includes(t)));
}
async function s(e) {
	let t = e.doc();
	await n.fetcher?.load(t);
	let s = n.any(e, r.schema("knowsLanguage"), null, t);
	if (!s) return a;
	let c = [];
	return s.elements.forEach((e) => {
		let a = n.any(e, r.solid("publicId"), null, t);
		if (!a) {
			console.warn("getPreferredLanguages: No publiID of language.");
			return;
		}
		if (!a.value.startsWith("https://www.w3.org/ns/iana/language-code/")) {
			console.error(`What should be a language code ${a.value} does not start with ${i}`);
			return;
		}
		let o = a.value.slice(41);
		c.push(o);
	}), c.length > 0 ? (console.log(`     User knows languages with codes: "${c.join(",")}"`), o(c)) : null;
}
async function c() {
	let e = await t.currentUser();
	if (e) {
		let t = await s(e);
		if (t) return t;
	}
	if (typeof navigator < "u") {
		if (navigator.languages) return o(navigator.languages.map((e) => e.split("-")[0]));
		if (navigator.language) return o([navigator.language.split("-")[0]]);
	}
	return a;
}
function l(t, n) {
	let r = {};
	t.forEach((e) => {
		let t = e.subject.value;
		r[t] = r[t] || [], r[t].push(e);
	});
	let i = n || a;
	i.reverse();
	let o = [];
	for (let e in r) {
		let t = r[e].map((e) => {
			let t = e.name["xml:lang"];
			return [i.indexOf(t), e];
		});
		t.sort(), t.reverse(), o.push(t[0][1]);
	}
	return e(` Filter by language: ${t.length} -> ${o.length}`), o;
}
export { o as addDefaults, a as defaultPreferredLanguages, l as filterByLanguage, c as getPreferredLanguages, s as getPreferredLanguagesFor, i as languageCodeURIBase };

//# sourceMappingURL=language.esm.js.map