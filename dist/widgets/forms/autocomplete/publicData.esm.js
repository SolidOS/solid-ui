import { Literal as e, parse as t } from "rdflib";
import { store as n } from "solid-logic";
import { log as r, warn as i } from "../../../lib/debug.esm.js";
import a from "../../../lib/ns.esm.js";
import { defaultPreferredLanguages as o, getPreferredLanguages as s } from "./language.esm.js";
// src/widgets/forms/autocomplete/publicData.ts
var c = 200, l = /\$\(subject\)/g, u = {
	Corporation: "http://www.wikidata.org/entity/Q6881511",
	EducationalOrganization: "http://www.wikidata.org/entity/Q178706",
	GovernmentOrganization: "http://www.wikidata.org/entity/Q327333",
	MedicalOrganization: "http://www.wikidata.org/entity/Q4287745",
	MusicGroup: "http://www.wikidata.org/entity/Q32178211",
	NGO: "http://www.wikidata.org/entity/Q163740",
	Occupation: "http://www.wikidata.org/entity/Q28640",
	Project: "http://www.wikidata.org/entity/Q170584",
	ResearchOrganization: "http://www.wikidata.org/entity/Q31855",
	SportsOrganization: "http://www.wikidata.org/entity/Q4438121"
}, d = "prefix vcard: <http://www.w3.org/2006/vcard/ns#>\nCONSTRUCT\n{  wd:Q49108 vcard:fn ?itemLabel.\nwd:Q49108 rdf:type ?klass. ?klass rdfs:label ?klassLabel; rdfs:comment ?klassDescription .\nwd:Q49108 schema:logo ?logo;\n   schema:image ?image;\n   schema:logo  ?sealImage;\n   schema:subOrganization  ?subsidiary .\n      ?subsidiary rdfs:label ?subsidiaryLabel .\n ?supersidiary schema:subOrganization wd:Q49108 .\n      ?supersidiary rdfs:label ?supersidiaryLabel .\n  wd:Q49108 schema:location ?location .\n     ?location  schema:elevation  ?elevation .\n     ?location  wdt:P131  ?region .  ?region rdfs:label ?regionLabel .\n     ?location wdt:P625 ?coordinates .\n     ?location  schema:country  ?country . ?country rdfs:label ?countryLabel .\n}\nWHERE\n{  optional {wd:Q49108 rdfs:label ?itemLabel} .\n  optional {wd:Q49108 wdt:P154 ?logo .}\n  optional {wd:Q49108 wdt:P31 ?klass .}\n  optional {wd:Q49108 wdt:P158  ?sealImage .}\n  optional {wd:Q49108 wdt:P18 ?image .}\n\n  optional { wd:Q49108       wdt:P355 ?subsidiary . }\n  optional { ?supersidiary   wdt:P355 wd:Q49108. }\n\n  optional { wd:Q49108 wdt:P276 ?location .\n\n    optional { ?location  schema:eleveation  ?elevation }\n    optional { ?location  wdt:P131  ?region }\n    optional { ?location wdt:P625 ?coordinates }\n    optional {  ?location  wdt:P17  ?country }\n  }\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\". }\n}", f = {
	credentials: "omit",
	headers: new Headers({ Accept: "application/json" })
}, p = {
	label: "ESCO",
	logo: n.sym("https://ec.europa.eu/esco/portal/static_resource2/images/logo/logo_en.gif"),
	searchByNameURI: "https://ec.europa.eu/esco/api/search?language=$(language)&type=occupation&text=$(name)"
}, m = {
	label: "DBPedia",
	logo: n.sym("https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/DBpediaLogo.svg/263px-DBpediaLogo.svg.png"),
	searchByNameQuery: "select distinct ?subject, ?name where {\n    ?subject a $(targetClass); rdfs:label ?name\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit)",
	endpoint: "https://dbpedia.org/sparql/"
}, h = { AcademicInsitution: "http://umbel.org/umbel/rc/EducationalOrganization" }, g = {
	AcademicInsitution: "http://www.wikidata.org/entity/Q4671277",
	Enterprise: "http://www.wikidata.org/entity/Q6881511",
	Business: "http://www.wikidata.org/entity/Q4830453",
	NGO: "http://www.wikidata.org/entity/Q79913",
	CharitableOrganization: "http://www.wikidata.org/entity/Q708676",
	Insitute: "http://www.wikidata.org/entity/Q1664720"
}, _ = {
	label: "WikiData",
	limit: 3e3,
	logo: n.sym("https://www.wikimedia.org/static/images/project-logos/wikidatawiki.png"),
	endpoint: "https://query.wikidata.org/sparql",
	searchByNameQuery: "SELECT ?subject ?name\n  WHERE {\n    ?klass wdt:P279* $(targetClass) .\n    ?subject wdt:P31 ?klass .\n    ?subject rdfs:label ?name.\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit) ",
	insitituteDetailsQuery: "CONSTRUCT\n{  wd:Q49108 schema:name ?itemLabel;\n             schema:logo ?logo;\n              schema:logo  ?sealImage;\n             schema:subOrganization  ?subsidiary .\n                 ?subsidiary schema:name ?subsidiaryLabel .\n}\nWHERE\n{\n   wd:Q49108 # rdfs:label ?itemLabel ;\n             wdt:P154 ?logo;\n              wdt:P158  ?sealImage ;\n             wdt:P355  ?subsidiary .\n          #  ?subsidiary rdfs:label ?subsidiaryLabel .\n\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"[AUTO_LANGUAGE], fr\". }\n}"
}, v = {
	"http://www.wikidata.org/entity/Q15936437": a.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q1664720": a.schema("EducationalOrganization"),
	"http://www.wikidata.org/entity/Q43229": a.schema("Organization"),
	"http://www.wikidata.org/entity/Q3918": a.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q170584": a.schema("Project"),
	"http://www.wikidata.org/entity/Q327333": a.schema("GovernmentOrganization"),
	"http://www.wikidata.org/entity/Q2221906": a.schema("Place"),
	"http://www.wikidata.org/entity/Q167037": a.schema("Corporation")
}, y = {
	targetClass: a.rdf("type"),
	sealImage: a.schema("logo"),
	shortName: a.foaf("nick"),
	subsidiary: a.schema("subOrganization"),
	city: a.vcard("locality"),
	state: a.vcard("region"),
	country: a.vcard("country-name"),
	homepage: a.foaf("homepage"),
	lat: a.schema("latitude"),
	long: a.schema("longitude")
};
function b(t) {
	let r = t.type.toLowerCase();
	if (r === "uri" || r === "iri") return n.sym(t.value);
	if (r === "literal") return t["xml:lang"] ? new e(t.value, t["xml:lang"]) : new e(t.value);
	throw Error(`bindingToTerm: Unexpected type "${t.type}" in sparql binding}`);
}
function x(t, n, o, s, c = y) {
	let l = {};
	r(`loadFromBindings:  subject: ${n}`), r(`                       doc: ${s}`), o.forEach((e) => {
		for (let t in e) {
			let n = e[t], r = JSON.stringify(n);
			l[t] = l[t] || /* @__PURE__ */ new Set(), l[t].add(r);
		}
	});
	for (let o in l) {
		let u = l[o];
		r(`    results ${o} -> ${u}`), u.forEach((l) => {
			let u = JSON.parse(l), { type: d, value: f } = u, p;
			if (d === "uri") p = t.sym(f);
			else if (d === "literal") p = new e(f, u.language, u.datatype);
			else throw Error(`loadFromBindings:  unexpected type: ${d}`);
			if (o === "type") v[f] ? p = v[f] : i("Unmapped Wikidata Class: " + f);
			else if (o === "coordinates") {
				r("         @@@ hey a point: " + f);
				let i = /.*\(([-0-9.-]*) ([-0-9.-]*)\)/.exec(f);
				if (i) {
					let r = a.xsd("float"), o = new e(i[1], null, r), c = new e(i[2], null, r);
					t.add(n, a.schema("longitude"), c, s), t.add(n, a.schema("latitude"), o, s);
				} else r("Bad coordinates syntax: " + f);
			} else {
				let e = c[o] || a.schema(o);
				t.add(n, e, p, s), r(`  public data ${e} ${p}.`);
			}
		});
	}
}
function S(e) {
	return e._embedded.results.map((e) => {
		let t = e.title, n = e.uri;
		return {
			name: {
				value: t,
				type: "literal"
			},
			subject: {
				type: "IRI",
				value: n
			}
		};
	});
}
async function C(e, t, i) {
	if (!i.searchByNameURI) throw Error("Missing queryTarget.searchByNameURI on queryESCODataByName");
	let a = i.limit || 200, o = i.searchByNameURI.replace("$(name)", e).replace("$(limit)", "" + a).replace("$(targetClass)", t.toNT());
	r("Querying ESCO data - uri: " + o);
	let s = (await n.fetcher?.webOperation("GET", o, f))?.responseText || "";
	if (r("    Query result  text" + s.slice(0, 500) + "..."), s.length === 0) throw Error("Wot no text back from ESCO query " + o);
	let c = JSON.parse(s);
	return r("    ESCO Query result JSON" + JSON.stringify(c, null, 4).slice(0, 500) + "..."), S(c);
}
function w(e) {
	let t = e.indexOf("SPARQL-QUERY");
	if (t < 0) return e;
	i("  ### Fixing JSON with wikidata error code injection " + e.slice(t, t + 200));
	let n = e.lastIndexOf("}, {");
	return e.slice(0, n) + " } ] } } ";
}
async function T(e, t, i, a) {
	function c(n) {
		let r = a.limit || 200;
		return n.replace("$(name)", e).replace("$(limit)", "" + r).replace("$(language)", l).replace("$(targetClass)", t.toNT());
	}
	if (!t) throw Error("queryPublicDataByName: No class provided");
	let l = (await s() || o)[0] || "en";
	if (a.searchByNameQuery) {
		let e = c(a.searchByNameQuery);
		return r("Querying public data - sparql: " + e), E(e, a);
	}
	if (a.searchByNameURI) {
		let e = c(a.searchByNameURI), t;
		try {
			t = await n.fetcher?.webOperation("GET", e, f);
		} catch (t) {
			throw Error(`Exception when trying to fetch ${e} 
 ${t}`);
		}
		let i = t.responseText || "";
		if (t.status !== 200) throw Error(`HTTP error status ${t.status} trying to fetch ${e} `);
		if (r("    Query result  text" + i.slice(0, 500) + "..."), i.length === 0) throw Error("queryPublicDataByName: No text back from public data query " + e);
		let o = w(i), s = JSON.parse(o);
		if (r("    API Query result JSON" + JSON.stringify(s, null, 4).slice(0, 500) + "..."), s._embedded) return r("      Looks like ESCO"), S(s);
		throw alert("Code me: unrecognized API return format"), Error(`*** Need to add code to parse unrecognized API JSON return
${JSON.stringify(s, null, 4)}`);
	}
	throw Error("Query source must have either rest API or SPARQL endpoint.");
}
async function E(e, t) {
	if (!t.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataSelect");
	let i = new URL(t.endpoint);
	i.searchParams.append("query", e);
	let a = i.href;
	r(" queryPublicDataSelect uri: " + a);
	let o = new Headers();
	o.append("Accept", "application/json");
	let s = {
		credentials: "omit",
		headers: o
	}, c = (await n.fetcher?.webOperation("GET", a, s))?.responseText || "";
	if (c.length === 0) throw Error("No text back from query " + a);
	let l = w(c), u = JSON.parse(l);
	return r("    Query result JSON" + JSON.stringify(u, null, 4).slice(0, 100) + "..."), u.results.bindings;
}
async function D(e, i, a) {
	if (r("queryPublicDataConstruct: sparql:", e), !a.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataConstruct");
	let o = new URL(a.endpoint);
	o.searchParams.append("query", e);
	let s = o.href;
	r(" queryPublicDataConstruct uri: " + s);
	let c = new Headers();
	c.append("Accept", "text/turtle");
	let l = {
		credentials: "omit",
		headers: c
	}, u = (await n.fetcher?.webOperation("GET", s, l))?.responseText || "No response text?", d = u.length > 500 ? u.slice(0, 200) + " ... " + u.slice(-200) : u;
	if (r("    queryPublicDataConstruct result text:" + d), u.length === 0) throw Error("queryPublicDataConstruct: No text back from construct query:" + s);
	t(u, n, i.uri, "text/turtle");
}
async function O(e, t, n) {
	if (n.uri.startsWith("https://dbpedia.org/resource/")) return M(e, t, n);
	if (n.uri.match(/^https?:\/\/www\.wikidata\.org\/entity\/.*/)) await k(e, t, n);
	else {
		let t = n.uri.startsWith("http:") ? e.sym("https:" + n.uri.slice(5)) : n, r = new Headers();
		return r.append("Accept", "text/turtle"), e.fetcher.load(t, {
			credentials: "omit",
			headers: r
		});
	}
}
async function k(e, t, n) {
	await D(d.replace(/wd:Q49108/g, n.toNT()), n, _), r("getWikidataDetails: loaded.", n);
}
async function A(e, t, n) {
	x(e, n, await E("select distinct *  where {\n  optional { $(subject)  wdt:P31  ?targetClass } # instance of\n  optional { $(subject)  wdt:P154  ?logo }\n  optional { $(subject)  wdt:P158  ?sealImage }\n# optional { $(subject)  wdt:P159  ?headquartersLocation }\n\noptional { $(subject)  wdt:P17  ?country }\noptional { $(subject)  wdt:P18  ?image }\noptional { $(subject)  wdt:P1813  ?shortName }\n\noptional { $(subject)  wdt:P355  ?subsidiary }\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(l, n.toNT()), _), n.doc());
}
async function j(e, t, n) {
	let i = "select distinct *  where {\n\n  $(subject) wdt:P276 ?location .\n\n  optional { ?location  wdt:P2044  ?elevation }\n  optional { ?location  wdt:P131  ?region }\n  optional { ?location wdt:P625 ?coordinates }\noptional {  ?location  wdt:P17  ?country }\n\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(l, n.toNT());
	r(" location query sparql:" + i);
	let a = await E(i, _);
	r(" location query bindings:", a), x(e, n, a, n.doc());
}
async function M(e, t, n) {
	x(e, n, await E(`select distinct ?city, ?state, ?country, ?homepage, ?logo, ?lat, ?long,  WHERE {
    OPTIONAL { <${n}> <http://dbpedia.org/ontology/city> ?city }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/state> ?state }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
    OPTIONAL { ${n} foaf:homepage ?homepage }
    OPTIONAL { ${n} foaf:lat ?lat; foaf:long ?long }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
   }`, m), n.doc()), r("Finished getDbpediaDetails.");
}
export { c as AUTOCOMPLETE_LIMIT, S as ESCOResultToBindings, b as bindingToTerm, h as dbPediaTypeMap, m as dbpediaParameters, p as escoParameters, f as fetcherOptionsJsonPublicData, M as getDbpediaDetails, k as getWikidataDetails, A as getWikidataDetailsOld, j as getWikidataLocation, d as instituteDetailsWikidataQuery, x as loadFromBindings, O as loadPublicDataThing, C as queryESCODataByName, T as queryPublicDataByName, D as queryPublicDataConstruct, E as queryPublicDataSelect, y as variableNameToPredicateMap, u as wikidataClasses, v as wikidataIncomingClassMap, g as wikidataOutgoingClassMap, _ as wikidataParameters };

//# sourceMappingURL=publicData.esm.js.map