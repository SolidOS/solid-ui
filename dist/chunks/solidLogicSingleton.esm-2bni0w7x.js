// \0rolldown/runtime.js
var o = Object.create, s = Object.defineProperty, u = Object.getOwnPropertyDescriptor, ht = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) s(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || s(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, c = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of ht(t)) !a.call(e, i) && i !== n && (r = u(t, i), s(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, l = (e, t, n) => (n = e == null ? {} : o(i(e)), c(t || !e || !e.__esModule || !a.call(e, "default") ? s(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), 
// node_modules/solid-namespace/index.js
n = /* @__PURE__ */ e(((e, t) => {
	var n = {
		acl: "http://www.w3.org/ns/auth/acl#",
		arg: "http://www.w3.org/ns/pim/arg#",
		as: "https://www.w3.org/ns/activitystreams#",
		bookmark: "http://www.w3.org/2002/01/bookmark#",
		cal: "http://www.w3.org/2002/12/cal/ical#",
		cco: "http://www.ontologyrepository.com/CommonCoreOntologies/",
		cert: "http://www.w3.org/ns/auth/cert#",
		contact: "http://www.w3.org/2000/10/swap/pim/contact#",
		dc: "http://purl.org/dc/elements/1.1/",
		dct: "http://purl.org/dc/terms/",
		doap: "http://usefulinc.com/ns/doap#",
		foaf: "http://xmlns.com/foaf/0.1/",
		geo: "http://www.w3.org/2003/01/geo/wgs84_pos#",
		gpx: "http://www.w3.org/ns/pim/gpx#",
		gr: "http://purl.org/goodrelations/v1#",
		http: "http://www.w3.org/2007/ont/http#",
		httph: "http://www.w3.org/2007/ont/httph#",
		icalTZ: "http://www.w3.org/2002/12/cal/icaltzd#",
		ldp: "http://www.w3.org/ns/ldp#",
		link: "http://www.w3.org/2007/ont/link#",
		log: "http://www.w3.org/2000/10/swap/log#",
		meeting: "http://www.w3.org/ns/pim/meeting#",
		mo: "http://purl.org/ontology/mo/",
		org: "http://www.w3.org/ns/org#",
		owl: "http://www.w3.org/2002/07/owl#",
		pad: "http://www.w3.org/ns/pim/pad#",
		patch: "http://www.w3.org/ns/pim/patch#",
		prov: "http://www.w3.org/ns/prov#",
		pto: "http://www.productontology.org/id/",
		qu: "http://www.w3.org/2000/10/swap/pim/qif#",
		trip: "http://www.w3.org/ns/pim/trip#",
		rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
		rdfs: "http://www.w3.org/2000/01/rdf-schema#",
		rss: "http://purl.org/rss/1.0/",
		sched: "http://www.w3.org/ns/pim/schedule#",
		schema: "http://schema.org/",
		sioc: "http://rdfs.org/sioc/ns#",
		skos: "http://www.w3.org/2004/02/skos/core#",
		solid: "http://www.w3.org/ns/solid/terms#",
		space: "http://www.w3.org/ns/pim/space#",
		stat: "http://www.w3.org/ns/posix/stat#",
		tab: "http://www.w3.org/2007/ont/link#",
		tabont: "http://www.w3.org/2007/ont/link#",
		ui: "http://www.w3.org/ns/ui#",
		vann: "http://purl.org/vocab/vann/",
		vcard: "http://www.w3.org/2006/vcard/ns#",
		wf: "http://www.w3.org/2005/01/wf/flow#",
		xsd: "http://www.w3.org/2001/XMLSchema#"
	};
	t.exports = function(e = { namedNode: (e) => e }) {
		let t = {};
		for (let r in n) {
			let i = n[r];
			t[r] = function(t = "") {
				return e.namedNode(i + t);
			};
		}
		return t;
	};
}));
// node_modules/@babel/runtime/helpers/esm/typeof.js
function d(e) {
	"@babel/helpers - typeof";
	return d = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, d(e);
}
// node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function f(e, t) {
	if (d(e) != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = f.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (d(r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
// node_modules/@babel/runtime/helpers/esm/defineProperty.js
function p(e, t, n) {
	return (t = (
	// node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
	function(e) {
		var t = f(e, "string");
		return d(t) == "symbol" ? t : t + "";
	})(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/rdflib/esm/class-order.js
var m = {
	Literal: 1,
	Collection: 3,
	Graph: 4,
	NamedNode: 5,
	BlankNode: 6,
	Variable: 7
}, 
// node_modules/rdflib/esm/node-internal.js
h = class {
	constructor(e) {
		p(this, "termType", void 0), p(this, "classOrder", void 0), p(this, "value", void 0), this.value = e;
	}
	substitute(e) {
		return this;
	}
	compareTerm(e) {
		return this.classOrder < e.classOrder ? -1 : this.classOrder > e.classOrder ? 1 : this.value < e.value ? -1 : +(this.value > e.value);
	}
	equals(e) {
		return e ? this.termType === e.termType && this.value === e.value : !1;
	}
	hashString() {
		return this.toCanonical();
	}
	sameTerm(e) {
		return this.equals(e);
	}
	toCanonical() {
		return this.toNT();
	}
	toNT() {
		return this.toString();
	}
	toNQ() {
		return this.toNT();
	}
	toString() {
		throw Error("Node.toString() is abstract - see the subclasses instead");
	}
};
p(h, "fromValue", void 0), p(h, "toJS", void 0);
// node_modules/rdflib/esm/types.js
var g = "NamedNode", _ = "BlankNode", v = "Literal", y = "Variable", b = "DefaultGraph", x = "Collection", S = "Empty", C = "Graph", w = "text/html", T = "application/ld+json", E = "text/n3", ee = "application/n3", te = "application/nquads", ne = "application/n-quads", D = "application/n-triples", O = "application/rdf+xml", re = "text/turtle", ie = "application/x-turtle", k = "application/xhtml+xml", 
// node_modules/rdflib/esm/blank-node.js
A = class e extends h {
	static getId(t) {
		if (t) {
			if (typeof t != "string") throw Error("Bad id argument to new blank node: " + t);
			if (t.includes("#")) {
				let e = t.split("#");
				return e[e.length - 1];
			}
			return t;
		}
		return "n" + e.nextId++;
	}
	constructor(t) {
		super(e.getId(t)), p(this, "termType", _), p(this, "classOrder", m.BlankNode), p(this, "isBlank", 1), p(this, "isVar", 1);
	}
	get id() {
		return this.value;
	}
	set id(e) {
		this.value = e;
	}
	compareTerm(e) {
		return this.classOrder < e.classOrder ? -1 : this.classOrder > e.classOrder ? 1 : this.id < e.id ? -1 : +(this.id > e.id);
	}
	copy(t) {
		var n = new e();
		return t.copyTo(this, n), n;
	}
	toCanonical() {
		return e.NTAnonymousNodePrefix + this.value;
	}
	toString() {
		return e.NTAnonymousNodePrefix + this.id;
	}
};
p(A, "nextId", 0), p(A, "NTAnonymousNodePrefix", "_:");
// node_modules/rdflib/esm/utils/termValue.js
function j(e) {
	return typeof e == "string" ? e : e.value;
}
// node_modules/rdflib/esm/utils/terms.js
function ae(e) {
	return typeof e == "object" && !!e && "subject" in e;
}
function oe(e) {
	return typeof e == "object" && !!e && "statements" in e;
}
function M(e) {
	return F(e) && e.termType === "Collection";
}
function N(e) {
	return e && Object.prototype.hasOwnProperty.call(e, "termType") && (e.termType === "NamedNode" || e.termType === "Variable" || e.termType === "BlankNode" || e.termType === "Collection" || e.termType === "Literal" || e.termType === "Graph");
}
function se(e) {
	return e && Object.prototype.hasOwnProperty.call(e, "termType") && (e.termType === "NamedNode" || e.termType === "Variable" || e.termType === "BlankNode" || e.termType === "Collection" || e.termType === "Literal" || e.termType === "Graph");
}
function P(e) {
	return F(e) && (e.termType === "NamedNode" || e.termType === "BlankNode" || e.termType === "Variable");
}
function ce(e) {
	return F(e) && e.termType === "Variable";
}
function F(e) {
	return typeof e == "object" && !!e && "termType" in e;
}
function le(e) {
	return e.termType === v;
}
function ue(e) {
	return typeof e == "object" && !!e && "subject" in e && "predicate" in e && "object" in e;
}
function I(e) {
	return F(e) && e.termType === "NamedNode";
}
function L(e) {
	return F(e) && "termType" in e && e.termType === "BlankNode";
}
function de(e) {
	return F(e) && (e.termType === "NamedNode" || e.termType === "Variable" || e.termType === "BlankNode");
}
function R(e) {
	return F(e) && (e.termType === "NamedNode" || e.termType === "Variable");
}
function fe(e) {
	return F(e) && (e.termType === "NamedNode" || e.termType === "Variable" || e.termType === "BlankNode" || e.termType === "Literal");
}
function pe(e) {
	return F(e) && (e.termType === "NamedNode" || e.termType === "Variable" || e.termType === "BlankNode" || e.termType === "DefaultGraph");
}
// node_modules/rdflib/esm/named-node.js
var z = class e extends h {
	constructor(e) {
		if (super(j(e)), p(this, "termType", g), p(this, "classOrder", m.NamedNode), !this.value) throw Error("Missing IRI for NamedNode");
		if (!this.value.includes(":")) throw Error("NamedNode IRI \"" + e + "\" must be absolute.");
		if (this.value.includes(" ")) {
			var t = "Error: NamedNode IRI \"" + e + "\" must not contain unencoded spaces.";
			throw Error(t);
		}
	}
	dir() {
		var t = this.value.split("#")[0], n = t.slice(0, -1).lastIndexOf("/"), r = t.indexOf("//");
		return r >= 0 && n < r + 2 || n < 0 ? null : new e(t.slice(0, n + 1));
	}
	site() {
		var t = this.value.split("#")[0], n = t.indexOf("//");
		if (n < 0) throw Error("This URI does not have a web site part (origin)");
		var r = t.indexOf("/", n + 2);
		return new e(r < 0 ? t.slice(0) + "/" : t.slice(0, r + 1));
	}
	doc() {
		return this.value.indexOf("#") < 0 ? this : new e(this.value.split("#")[0]);
	}
	toString() {
		return "<" + this.value + ">";
	}
	id() {
		return this.value.split("#")[1];
	}
	get uri() {
		return this.value;
	}
	set uri(e) {
		this.value = e;
	}
	static fromValue(t) {
		return t == null || F(t) ? t : new e(t);
	}
}, 
// node_modules/rdflib/esm/xsd-internal.js
me = {
	boolean: new z("http://www.w3.org/2001/XMLSchema#boolean"),
	dateTime: new z("http://www.w3.org/2001/XMLSchema#dateTime"),
	decimal: new z("http://www.w3.org/2001/XMLSchema#decimal"),
	double: new z("http://www.w3.org/2001/XMLSchema#double"),
	integer: new z("http://www.w3.org/2001/XMLSchema#integer"),
	langString: new z("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"),
	string: new z("http://www.w3.org/2001/XMLSchema#string")
}, 
// node_modules/rdflib/esm/literal.js
he = class e extends h {
	constructor(e, t, n) {
		super(e), p(this, "termType", v), p(this, "classOrder", m.Literal), p(this, "datatype", me.string), p(this, "isVar", 0), p(this, "language", ""), t ? (this.language = t, this.datatype = me.langString) : this.datatype = n ? z.fromValue(n) : me.string;
	}
	copy() {
		return new e(this.value, this.lang, this.datatype);
	}
	equals(e) {
		return e ? this.termType === e.termType && this.value === e.value && this.language === e.language && (!this.datatype && !e.datatype || this.datatype && this.datatype.equals(e.datatype)) : !1;
	}
	get lang() {
		return this.language;
	}
	set lang(e) {
		this.language = e || "";
	}
	toNT() {
		return e.toNT(this);
	}
	static toNT(e) {
		if (typeof e.value == "number") return "" + e.value;
		if (typeof e.value != "string") throw Error("Value of RDF literal is not string or number: " + e.value);
		var t = e.value;
		return t = t.replace(/\\/g, "\\\\"), t = t.replace(/\"/g, "\\\""), t = t.replace(/\n/g, "\\n"), t = t.replace(/\r/g, "\\r"), t = "\"" + t + "\"", e.language ? t += "@" + e.language : e.datatype.equals(me.string) || (t += "^^" + e.datatype.toCanonical()), t;
	}
	toString() {
		return "" + this.value;
	}
	static fromBoolean(t) {
		return new e(t ? "1" : "0", null, me.boolean);
	}
	static fromDate(t) {
		if (!(t instanceof Date)) throw TypeError("Invalid argument to Literal.fromDate()");
		let n = function(e) {
			return ("" + (100 + e)).slice(1, 3);
		}, r = "" + t.getUTCFullYear() + "-" + n(t.getUTCMonth() + 1) + "-" + n(t.getUTCDate()) + "T" + n(t.getUTCHours()) + ":" + n(t.getUTCMinutes()) + ":" + n(t.getUTCSeconds()) + "Z";
		return new e(r, null, me.dateTime);
	}
	static fromNumber(t) {
		if (typeof t != "number") throw TypeError("Invalid argument to Literal.fromNumber()");
		let n, r = t.toString();
		return n = r.indexOf("e") < 0 && Math.abs(t) <= 2 ** 53 - 1 ? Number.isInteger(t) ? me.integer : me.decimal : me.double, new e(r, null, n);
	}
	static fromValue(t) {
		if (le(t)) return t;
		switch (typeof t) {
			case "object": if (t instanceof Date) return e.fromDate(t);
			case "boolean": return e.fromBoolean(t);
			case "number": return e.fromNumber(t);
			case "string": return new e(t);
		}
		throw Error("Can't make literal from " + t + " of type " + typeof t);
	}
};
// node_modules/rdflib/esm/collection.js
function ge(e) {
	return e == null || F(e) ? e : Array.isArray(e) ? new _e(e) : he.fromValue(e);
}
var _e = class e extends h {
	constructor(e) {
		super((A.nextId++).toString()), p(this, "termType", x), p(this, "classOrder", m.Collection), p(this, "closed", !1), p(this, "compareTerm", A.prototype.compareTerm), p(this, "elements", []), p(this, "isVar", 0), e && e.length > 0 && e.forEach((e) => {
			this.elements.push(ge(e));
		});
	}
	get id() {
		return this.value;
	}
	set id(e) {
		this.value = e;
	}
	append(e) {
		return this.elements.push(e);
	}
	close() {
		return this.closed = !0, this.closed;
	}
	shift() {
		return this.elements.shift();
	}
	substitute(t) {
		let n = this.elements.map((e) => e.substitute(t));
		return new e(n);
	}
	toNT() {
		return e.toNT(this);
	}
	static toNT(e) {
		return A.NTAnonymousNodePrefix + e.id;
	}
	toString() {
		return "(" + this.elements.join(" ") + ")";
	}
	unshift(e) {
		return this.elements.unshift(e);
	}
};
p(_e, "termType", x);
// node_modules/rdflib/esm/empty.js
var et = class extends h {
	constructor() {
		super(""), p(this, "termType", S);
	}
	toString() {
		return "()";
	}
}, 
// node_modules/rdflib/esm/utils/default-graph-uri.js
tt = "chrome:theSession";
new z(tt);
// node_modules/rdflib/esm/default-graph.js
var nt = class extends h {
	constructor() {
		super(""), p(this, "value", ""), p(this, "termType", b), p(this, "uri", tt);
	}
	toCanonical() {
		return this.value;
	}
	toString() {
		return "DefaultGraph";
	}
};
function rt(e) {
	return !!e && e.termType === "DefaultGraph";
}
// node_modules/rdflib/esm/statement.js
var it = new nt(), at = class e {
	constructor(e, t, n, r) {
		p(this, "subject", void 0), p(this, "predicate", void 0), p(this, "object", void 0), p(this, "graph", void 0), this.subject = h.fromValue(e), this.predicate = h.fromValue(t), this.object = h.fromValue(n), this.graph = r == null ? it : h.fromValue(r);
	}
	get why() {
		return this.graph;
	}
	set why(e) {
		this.graph = e;
	}
	equals(e) {
		return e.subject.equals(this.subject) && e.predicate.equals(this.predicate) && e.object.equals(this.object) && e.graph.equals(this.graph);
	}
	substitute(t) {
		return new e(this.subject.substitute(t), this.predicate.substitute(t), this.object.substitute(t), rt(this.graph) ? this.graph : this.graph.substitute(t));
	}
	toCanonical() {
		let e = [
			this.subject.toCanonical(),
			this.predicate.toCanonical(),
			this.object.toCanonical()
		];
		return this.graph && this.graph.termType !== "DefaultGraph" && e.push(this.graph.toCanonical()), e.join(" ") + " .";
	}
	toNT() {
		return [
			this.subject.toNT(),
			this.predicate.toNT(),
			this.object.toNT()
		].join(" ") + " .";
	}
	toNQ() {
		return [
			this.subject.toNT(),
			this.predicate.toNT(),
			this.object.toNT(),
			rt(this.graph) ? "" : this.graph.toNT()
		].join(" ") + " .";
	}
	toString() {
		return this.toNT();
	}
}, 
// node_modules/rdflib/esm/uri.js
ot = /* @__PURE__ */ t({
	docpart: () => ct,
	document: () => lt,
	hostpart: () => ut,
	join: () => dt,
	protocol: () => ft,
	refTo: () => pt
}), st = st || console.log;
function ct(e) {
	var t = e.indexOf("#");
	return t < 0 ? e : e.slice(0, t);
}
function lt(e) {
	return new z(ct(e));
}
function ut(e) {
	var t = /[^\/]*\/\/([^\/]*)\//.exec(e);
	return t ? t[1] : "";
}
function dt(e, t) {
	var n, r, i, a, o, s = t.indexOf("#");
	if (s > 0 && (t = t.slice(0, s)), e.length === 0) return t;
	if (e.indexOf("#") === 0) return t + e;
	if (e.indexOf(":") >= 0 || (n = t.indexOf(":"), t.length === 0)) return e;
	if (n < 0) return st("Invalid base: " + t + " in join with given: " + e), e;
	if (r = t.slice(0, +n + 1 || 9e9), e.indexOf("//") === 0) return r + e;
	if (t.indexOf("//", n) === n + 1) {
		if ((i = t.indexOf("/", n + 3)) < 0) return t.length - n - 3 > 0 ? t + "/" + e : r + e;
	} else if ((i = t.indexOf("/", n + 1)) < 0) return t.length - n - 1 > 0 ? t + "/" + e : r + e;
	if (e.indexOf("/") === 0) return t.slice(0, i) + e;
	if (o = t.slice(i), (a = o.lastIndexOf("/")) < 0) return r + e;
	for (a >= 0 && a < o.length - 1 && (o = o.slice(0, +a + 1 || 9e9)), o += e; o.match(/[^\/]*\/\.\.\//);) o = o.replace(/[^\/]*\/\.\.\//, "");
	return o = o.replace(/\.\//g, ""), o = o.replace(/\/\.$/, "/"), t.slice(0, i) + o;
}
function ft(e) {
	let t = e.indexOf(":");
	return t < 0 ? null : e.slice(0, t);
}
function pt(e, t) {
	var n, r, i, a, o, s, c, l, u, d, f, p, m = /* @__PURE__ */ RegExp("^[-_a-zA-Z0-9.]+:(//[^/]*)?/[^/]*$");
	if (!e) return t;
	if (e === t) return "";
	for (n = c = 0, a = t.length; c < a && t[n] === e[n]; n = ++c);
	if (e.slice(0, n).match(m) && ((r = t.indexOf("//")) < 0 && (r = -2), i = t.indexOf("/", r + 2), t[i + 1] !== "/" && e[i + 1] !== "/" && t.slice(0, i) === e.slice(0, i))) return t.slice(i);
	if (t[n] === "#" && e.length === n) return t.slice(n);
	for (; n > 0 && t[n - 1] !== "/";) n--;
	if (n < 3 || e.indexOf("//", n - 2) > 0 || t.indexOf("//", n - 2) > 0 || e.indexOf(":", n) > 0) return t;
	for (s = 0, d = e.slice(n), l = 0, o = d.length; l < o; l++) d[l] === "/" && s++;
	if (s === 0 && n < t.length && t[n] === "#") return "./" + t.slice(n);
	if (s === 0 && n === t.length) return "./";
	if (p = "", s > 0) for (u = 1, f = s; f >= 1 ? u <= f : u >= f; f >= 1 ? ++u : --u) p += "../";
	return p + t.slice(n);
}
// node_modules/rdflib/esm/variable.js
var mt = class e extends h {
	constructor(e = "") {
		super(e), p(this, "termType", y), p(this, "base", "varid:"), p(this, "classOrder", m.Variable), p(this, "isVar", 1), p(this, "uri", void 0), this.base = "varid:", this.uri = dt(e, this.base);
	}
	equals(e) {
		return e ? this.termType === e.termType && this.value === e.value : !1;
	}
	hashString() {
		return this.toString();
	}
	substitute(e) {
		return e[this.toNT()] ?? this;
	}
	toString() {
		return e.toString(this);
	}
	static toString(e) {
		return e.uri.slice(0, e.base.length) === e.base ? `?${e.uri.slice(e.base.length)}` : `?${e.uri}`;
	}
}, 
// node_modules/rdflib/esm/factories/factory-types.js
r = /*#__PURE__*/ function(e) {
	return e.collections = "COLLECTIONS", e.defaultGraphType = "DEFAULT_GRAPH_TYPE", e.equalsMethod = "EQUALS_METHOD", e.id = "ID", e.identity = "IDENTITY", e.reversibleId = "REVERSIBLE_ID", e.variableType = "VARIABLE_TYPE", e;
}({}), 
// node_modules/rdflib/esm/factories/canonical-data-factory.js
gt = new nt(), _t = {
	supports: {
		[r.collections]: !1,
		[r.defaultGraphType]: !1,
		[r.equalsMethod]: !0,
		[r.identity]: !1,
		[r.id]: !0,
		[r.reversibleId]: !1,
		[r.variableType]: !0
	},
	blankNode(e) {
		return new A(e);
	},
	defaultGraph: () => gt,
	equals(e, t) {
		return e === t || !e || !t ? !0 : ue(e) || ue(t) ? ue(e) && ue(t) ? this.equals(e.subject, t.subject) && this.equals(e.predicate, t.predicate) && this.equals(e.object, t.object) && this.equals(e.graph, t.graph) : !1 : F(e) && F(t) ? this.id(e) === this.id(t) : !1;
	},
	id(e) {
		if (!e) return "undefined";
		if (ue(e)) return this.quadToNQ(e);
		switch (e.termType) {
			case b: return "defaultGraph";
			case x: return _e.toNT(e);
			case y: return mt.toString(e);
			default:
				let t = this.termToNQ(e);
				if (t) return t;
				throw Error(`Can't id term with type '${e.termType}'`);
		}
	},
	isQuad(e) {
		return e instanceof at;
	},
	literal(e, t) {
		if (typeof e != "string" && !t) return he.fromValue(e);
		let n = typeof e == "string" ? e : "" + e;
		return typeof t == "string" ? t.indexOf(":") === -1 ? new he(n, t) : new he(n, null, this.namedNode(t)) : new he(n, null, t);
	},
	namedNode(e) {
		return new z(e);
	},
	quad(e, t, n, r) {
		return new at(e, t, n, r || gt);
	},
	triple(e, t, n, r) {
		return this.quad(e, t, n, r);
	},
	quadToNQ(e) {
		return `${this.termToNQ(e.subject)} ${this.termToNQ(e.predicate)} ${this.termToNQ(e.object)} ${this.termToNQ(e.graph)} .`;
	},
	termToNQ(e) {
		switch (e.termType) {
			case _: return "_:" + e.value;
			case b: return "";
			case S: return "<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>";
			case v: return he.toNT(e);
			case C:
			case g: return "<" + e.value + ">";
			case x: return "(" + e.elements.map((e) => this.termToNQ(e)).join(" ") + ")";
			default: throw Error(`Can't serialize nonstandard term type (was '${e.termType}')`);
		}
	},
	toNQ(e) {
		return this.isQuad(e) ? this.quadToNQ(e) : this.termToNQ(e);
	},
	variable(e) {
		return new mt(e);
	}
}, 
// node_modules/rdflib/esm/log.js
B = {
	debug(e) {},
	warn(e) {},
	info(e) {},
	error(e) {},
	success(e) {},
	msg(e) {}
};
// node_modules/rdflib/esm/namespace.js
function en(e, t) {
	let n = t || { namedNode: (e) => new z(e) };
	return function(t) {
		return n.namedNode(e + (t || ""));
	};
}
// node_modules/@frogcat/ttl2jsonld/ttl2jsonld.js
var tn = /* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(e, n) {
		typeof r == "function" && r.amd ? r([], n) : typeof t == "object" && t.exports ? t.exports = n() : e.ttl2jsonld = n();
	})(n, function() {
		function e(t, n, r, i) {
			this.message = t, this.expected = n, this.found = r, this.location = i, this.name = "SyntaxError", typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, e);
		}
		return function(e, t) {
			function n() {
				this.constructor = e;
			}
			n.prototype = t.prototype, e.prototype = new n();
		}(e, Error), e.buildMessage = function(e, t) {
			var n = {
				literal: function(e) {
					return "\"" + i(e.text) + "\"";
				},
				class: function(e) {
					for (var t = "", n = 0; n < e.parts.length; n++) t += e.parts[n] instanceof Array ? a(e.parts[n][0]) + "-" + a(e.parts[n][1]) : a(e.parts[n]);
					return "[" + (e.inverted ? "^" : "") + t + "]";
				},
				any: function(e) {
					return "any character";
				},
				end: function(e) {
					return "end of input";
				},
				other: function(e) {
					return e.description;
				}
			};
			function r(e) {
				return e.charCodeAt(0).toString(16).toUpperCase();
			}
			function i(e) {
				return e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
					return "\\x0" + r(e);
				}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
					return "\\x" + r(e);
				});
			}
			function a(e) {
				return e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
					return "\\x0" + r(e);
				}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
					return "\\x" + r(e);
				});
			}
			function o(e) {
				return n[e.type](e);
			}
			return "Expected " + function(e) {
				for (var t = Array(e.length), n = 0, r; n < e.length; n++) t[n] = o(e[n]);
				if (t.sort(), t.length > 0) {
					for (r = n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[r] = t[n], r++);
					t.length = r;
				}
				switch (t.length) {
					case 1: return t[0];
					case 2: return t[0] + " or " + t[1];
					default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
				}
			}(e) + " but " + (t ? "\"" + i(t) + "\"" : "end of input") + " found.";
		}, {
			SyntaxError: e,
			parse: function(t, n) {
				n = n === void 0 ? {} : n;
				var r = {}, i = { turtleDoc: nl }, a = nl, o = function(e) {
					var t = Y.toJSON();
					return t["@graph"] = [], e.filter((e) => Array.isArray(e)).forEach((e) => {
						e.forEach((e) => {
							t["@graph"].push(e);
						});
					}), t["@graph"].length === 1 && (Object.assign(t, t["@graph"][0]), delete t["@graph"]), t;
				}, s = "﻿", c = G("﻿", !1), l = ".", u = G(".", !1), d = function(e) {
					return e;
				}, f = "#", p = G("#", !1), m = /^[^\n]/, h = K(["\n"], !0, !1), g = "\n", _ = G("\n", !1), v = function(e) {
					return e.join("");
				}, y = "@prefix", b = G("@prefix", !1), x = function(e, t) {
					return Y.addPrefix(e === "" ? "0" : e, t), {};
				}, S = "@base", C = G("@base", !1), w = function(e) {
					return Y.addBase(e), {};
				}, T = /^[Bb]/, E = K(["B", "b"], !1, !1), ee = /^[Aa]/, te = K(["A", "a"], !1, !1), ne = /^[Ss]/, D = K(["S", "s"], !1, !1), O = /^[Ee]/, re = K(["E", "e"], !1, !1), ie = /^[Pp]/, k = K(["P", "p"], !1, !1), A = /^[Rr]/, j = K(["R", "r"], !1, !1), ae = /^[Ff]/, oe = K(["F", "f"], !1, !1), M = /^[Ii]/, N = K(["I", "i"], !1, !1), se = /^[Xx]/, P = K(["X", "x"], !1, !1), ce = function(e, t) {
					var n = {};
					return typeof e == "string" && e !== "[]" ? n["@id"] = e : typeof e == "object" && Object.assign(n, e), t && Object.assign(n, t), [n];
				}, F = function(e, t) {
					var n = {};
					return e && Object.assign(n, e), t && Object.assign(n, t), [n];
				}, le = ";", ue = G(";", !1), I = function(e, t, n, r) {
					var i = {};
					return i[n] = r, i;
				}, L = function(e, t, n) {
					return n;
				}, de = function(e, t, n) {
					var r = {};
					return n.unshift(function(e, t) {
						var n = {};
						return n[e] = t, n;
					}(e, t)), n.forEach((e) => {
						e && Object.keys(e).forEach((t) => {
							e[t].forEach((e) => {
								t === "@type" && e["@id"] !== void 0 && (e = e["@id"]), r[t] === void 0 ? r[t] = e : Array.isArray(r[t]) ? r[t].push(e) : r[t] = [r[t], e];
							});
						});
					}), r;
				}, R = ",", fe = G(",", !1), pe = function(e, t) {
					return t;
				}, z = function(e, t) {
					return t.unshift(e), t;
				}, me = "a", he = G("a", !1), ge = function() {
					return "@type";
				}, _e = function(e) {
					return lu(e, !0);
				}, et = function(e) {
					return lu(e, !1);
				}, tt = function(e) {
					return e === "[]" ? {} : { "@id": e };
				}, nt = function(e) {
					return { "@id": e };
				}, rt = "[", it = G("[", !1), at = "]", ot = G("]", !1), st = "(", ct = G("(", !1), lt = ")", ut = G(")", !1), dt = function(e) {
					return { "@list": e };
				}, ft = function(e, t) {
					return {
						"@value": e,
						"@language": t
					};
				}, pt = "^^", mt = G("^^", !1), ht = function(e, t) {
					if (t === "http://www.w3.org/2001/XMLSchema#boolean" && e === "true") return !0;
					if (t === "http://www.w3.org/2001/XMLSchema#boolean" && e === "false") return !1;
					if (t === "http://www.w3.org/2001/XMLSchema#integer") return parseInt(e);
					if (t === "http://www.w3.org/2001/XMLSchema#double") return parseFloat(e);
					let n = Y.resolve(t, !0);
					if (n) {
						let r = t.split(":")[0];
						if (n === "http://www.w3.org/2001/XMLSchema#boolean" && e === "true") return Y.decrement(r), !0;
						if (n === "http://www.w3.org/2001/XMLSchema#boolean" && e === "false") return Y.decrement(r), !1;
						if (n === "http://www.w3.org/2001/XMLSchema#integer") return Y.decrement(r), parseInt(e);
						if (n === "http://www.w3.org/2001/XMLSchema#double") return Y.decrement(r), parseFloat(e);
					}
					return {
						"@value": e,
						"@type": t
					};
				}, gt = "true", _t = G("true", !1), B = function() {
					return !0;
				}, en = "false", tn = G("false", !1), nn = function() {
					return !1;
				}, rn = function(e) {
					return e + ":";
				}, an = "<", on = G("<", !1), sn = /^[^\0- <>"{}|\^`\\]/, cn = K([
					["\0", " "],
					"<",
					">",
					"\"",
					"{",
					"}",
					"|",
					"^",
					"`",
					"\\"
				], !0, !1), ln = ">", un = G(">", !1), dn = function(e) {
					let t = e.map((e) => 65536 <= e.codePointAt(0) && e.codePointAt(0) <= 983039 ? "a" : e.length === 1 ? e : e.length === 6 ? String.fromCharCode("0x" + e.substring(2)) : e.length === 10 ? String.fromCodePoint("0x" + e.substring(2)) : e).join("");
					if (t.match(/^[^\u0000-\u0020<>"{}|^`\\]*$/)) {
						var n = e.join("");
						try {
							return Y.resolve(n);
						} catch {
							_c("Invalid IRIREF " + n);
						}
					} else _c("Invalid IRIREF " + e.join("") + " / " + t);
				}, fn = ":", pn = G(":", !1), mn = function(e) {
					return e ||= "0", Y.hasPrefix(e) === !1 && _c("undefined prefix " + e), e;
				}, hn = function(e) {
					return e || "";
				}, gn = function(e, t) {
					return Y.increment(e), Y.resolve(e + ":" + t);
				}, _n = "_:", er = G("_:", !1), tr = /^[0-9]/, nr = K([["0", "9"]], !1, !1), rr = "@", ir = G("@", !1), ar = /^[a-zA-Z]/, or = K([["a", "z"], ["A", "Z"]], !1, !1), sr = "-", cr = G("-", !1), lr = /^[a-zA-Z0-9]/, ur = K([
					["a", "z"],
					["A", "Z"],
					["0", "9"]
				], !1, !1), dr = function(e, t) {
					return "-" + t.join("");
				}, fr = function(e, t) {
					return e.join("") + t.join("");
				}, pr = /^[+\-]/, mr = K(["+", "-"], !1, !1), hr = function(e) {
					return e.match(/^[0+][0-9]+$/) ? {
						"@value": e,
						"@type": "http://www.w3.org/2001/XMLSchema#integer"
					} : parseInt(e);
				}, gr = function(e) {
					return {
						"@value": e,
						"@type": "http://www.w3.org/2001/XMLSchema#decimal"
					};
				}, _r = function(e) {
					return {
						"@value": e,
						"@type": "http://www.w3.org/2001/XMLSchema#double"
					};
				}, ei = /^[eE]/, ti = K(["e", "E"], !1, !1), ni = "\"", ri = G("\"", !1), ii = /^[^"\\\n\r]/, ai = K([
					"\"",
					"\\",
					"\n",
					"\r"
				], !0, !1), oi = "'", si = G("'", !1), ci = /^[^'\\\n\r]/, li = K([
					"'",
					"\\",
					"\n",
					"\r"
				], !0, !1), ui = "'''", di = G("'''", !1), fi = /^[^'\\]/, pi = K(["'", "\\"], !0, !1), mi = "''", hi = G("''", !1), gi = function(e, t) {
					return "''" + t.join("");
				}, _i = function(e, t) {
					return "'" + t.join("");
				}, ea = function(e, t) {
					return e.join("") + t.join("");
				}, ta = "\"\"\"", na = G("\"\"\"", !1), ra = /^[^"\\]/, ia = K(["\"", "\\"], !0, !1), aa = "\"\"", oa = G("\"\"", !1), sa = function(e, t) {
					return "\"\"" + t.join("");
				}, ca = function(e, t) {
					return "\"" + t.join("");
				}, la = "\\U", ua = G("\\U", !1), da = function(e) {
					return String.fromCodePoint(parseInt(e.join(""), 16));
				}, fa = "\\u", pa = G("\\u", !1), ma = function(e) {
					return String.fromCharCode(parseInt(e.join(""), 16));
				}, ha = "\\t", ga = G("\\t", !1), _a = function() {
					return "	";
				}, eo = "\\b", to = G("\\b", !1), no = function() {
					return "\b";
				}, ro = "\\n", io = G("\\n", !1), ao = function() {
					return "\n";
				}, oo = "\\r", so = G("\\r", !1), co = function() {
					return "\r";
				}, lo = "\\f", uo = G("\\f", !1), fo = function() {
					return "\f";
				}, po = "\\\"", mo = G("\\\"", !1), ho = function() {
					return "\"";
				}, go = "\\'", _o = G("\\'", !1), es = function() {
					return "'";
				}, ts = "\\\\", V = G("\\\\", !1), ns = function() {
					return "\\";
				}, rs = /^[ \t\r\n]/, is = K([
					" ",
					"	",
					"\r",
					"\n"
				], !1, !1), as = function() {
					return "[]";
				}, os = /^[\uD800-\uDBFF]/, ss = K([["\ud800", "\udbff"]], !1, !1), cs = /^[\uDC00-\uDFFF]/, ls = K([["\udc00", "\udfff"]], !1, !1), us = function(e, t) {
					return e + t;
				}, ds = /^[A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, fs = K([
					["A", "Z"],
					["a", "z"],
					["À", "Ö"],
					["Ø", "ö"],
					["ø", "˿"],
					["Ͱ", "ͽ"],
					["Ϳ", "῿"],
					["‌", "‍"],
					["⁰", "↏"],
					["Ⰰ", "⿯"],
					["、", "퟿"],
					["豈", "﷏"],
					["ﷰ", "�"]
				], !1, !1), ps = "_", ms = G("_", !1), hs = "·", gs = G("·", !1), _s = /^[\u0300-\u036F]/, ec = K([["̀", "ͯ"]], !1, !1), tc = /^[\u203F-\u2040]/, nc = K([["‿", "⁀"]], !1, !1), rc = function(e, t, n, r) {
					return n.join("") + r.join("");
				}, ic = function(e, t, n) {
					return e + t.join("") + n.join("");
				}, ac = "%", oc = G("%", !1), sc = /^[0-9A-Fa-f]/, cc = K([
					["0", "9"],
					["A", "F"],
					["a", "f"]
				], !1, !1), lc = "\\", uc = G("\\", !1), dc = /^[_~.!$&'()*+,;=\/?#@%\-]/, fc = K([
					"_",
					"~",
					".",
					"!",
					"$",
					"&",
					"'",
					"(",
					")",
					"*",
					"+",
					",",
					";",
					"=",
					"/",
					"?",
					"#",
					"@",
					"%",
					"-"
				], !1, !1), H = 0, U = 0, pc = [{
					line: 1,
					column: 1
				}], mc = 0, hc = [], W = 0, gc;
				if ("startRule" in n) {
					if (!(n.startRule in i)) throw Error("Can't start parsing from rule \"" + n.startRule + "\".");
					a = i[n.startRule];
				}
				function _c(t, n) {
					throw n = n === void 0 ? tl(U, H) : n, function(t, n) {
						return new e(t, null, null, n);
					}(t, n);
				}
				function G(e, t) {
					return {
						type: "literal",
						text: e,
						ignoreCase: t
					};
				}
				function K(e, t, n) {
					return {
						type: "class",
						parts: e,
						inverted: t,
						ignoreCase: n
					};
				}
				function el(e) {
					var n = pc[e], r;
					if (n) return n;
					for (r = e - 1; !pc[r];) r--;
					for (n = pc[r], n = {
						line: n.line,
						column: n.column
					}; r < e;) t.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
					return pc[e] = n, n;
				}
				function tl(e, t) {
					var n = el(e), r = el(t);
					return {
						start: {
							offset: e,
							line: n.line,
							column: n.column
						},
						end: {
							offset: t,
							line: r.line,
							column: r.column
						}
					};
				}
				function q(e) {
					H < mc || (H > mc && (mc = H, hc = []), hc.push(e));
				}
				function nl() {
					for (var e = H, t = [], n = rl(), i, a; n !== r;) t.push(n), n = rl();
					if (t !== r) {
						for (n = [], i = il(); i !== r;) n.push(i), i = il();
						if (n !== r) {
							for (i = [], a = J(); a !== r;) i.push(a), a = J();
							i === r ? (H = e, e = r) : (U = e, e = t = o(n));
						} else H = e, e = r;
					} else H = e, e = r;
					return e;
				}
				function rl() {
					var e;
					return t.charCodeAt(H) === 65279 ? (e = s, H++) : (e = r, W === 0 && q(c)), e;
				}
				function il() {
					var e = function() {
						var e = function() {
							for (var e = H, n = [], i = J(), a, o, s, c, d, f; i !== r;) n.push(i), i = J();
							if (n !== r) {
								if (t.substr(H, 7) === y ? (i = y, H += 7) : (i = r, W === 0 && q(b)), i !== r) {
									for (a = [], o = J(); o !== r;) a.push(o), o = J();
									if (a !== r) {
										if ((o = gl()) !== r) {
											for (s = [], c = J(); c !== r;) s.push(c), c = J();
											if (s !== r) {
												if ((c = ml()) !== r) {
													for (d = [], f = J(); f !== r;) d.push(f), f = J();
													d === r ? (H = e, e = r) : (t.charCodeAt(H) === 46 ? (f = l, H++) : (f = r, W === 0 && q(u)), f === r ? (H = e, e = r) : (U = e, e = n = x(o, c)));
												} else H = e, e = r;
											} else H = e, e = r;
										} else H = e, e = r;
									} else H = e, e = r;
								} else H = e, e = r;
							} else H = e, e = r;
							return e;
						}();
						return e === r && (e = function() {
							for (var e = H, n = [], i = J(), a, o, s, c; i !== r;) n.push(i), i = J();
							if (n !== r) {
								if (t.substr(H, 5) === S ? (i = S, H += 5) : (i = r, W === 0 && q(C)), i !== r) {
									for (a = [], o = J(); o !== r;) a.push(o), o = J();
									if (a !== r) {
										if ((o = ml()) !== r) {
											for (s = [], c = J(); c !== r;) s.push(c), c = J();
											s === r ? (H = e, e = r) : (t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u)), c === r ? (H = e, e = r) : (U = e, e = n = w(o)));
										} else H = e, e = r;
									} else H = e, e = r;
								} else H = e, e = r;
							} else H = e, e = r;
							return e;
						}()) === r && (e = function() {
							for (var e = H, n = [], i = J(), a, o, s, c, l, u, d, f, p; i !== r;) n.push(i), i = J();
							if (n !== r) {
								if (ie.test(t.charAt(H)) ? (i = t.charAt(H), H++) : (i = r, W === 0 && q(k)), i !== r) {
									if (A.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(j)), a !== r) {
										if (O.test(t.charAt(H)) ? (o = t.charAt(H), H++) : (o = r, W === 0 && q(re)), o !== r) {
											if (ae.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(oe)), s !== r) {
												if (M.test(t.charAt(H)) ? (c = t.charAt(H), H++) : (c = r, W === 0 && q(N)), c !== r) {
													if (se.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(P)), l !== r) {
														for (u = [], d = J(); d !== r;) u.push(d), d = J();
														if (u !== r) {
															if ((d = gl()) !== r) {
																for (f = [], p = J(); p !== r;) f.push(p), p = J();
																f === r || (p = ml()) === r ? (H = e, e = r) : (U = e, e = n = x(d, p));
															} else H = e, e = r;
														} else H = e, e = r;
													} else H = e, e = r;
												} else H = e, e = r;
											} else H = e, e = r;
										} else H = e, e = r;
									} else H = e, e = r;
								} else H = e, e = r;
							} else H = e, e = r;
							return e;
						}()) === r && (e = function() {
							for (var e = H, n = [], i = J(), a, o, s, c, l; i !== r;) n.push(i), i = J();
							if (n !== r) {
								if (T.test(t.charAt(H)) ? (i = t.charAt(H), H++) : (i = r, W === 0 && q(E)), i !== r) {
									if (ee.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(te)), a !== r) {
										if (ne.test(t.charAt(H)) ? (o = t.charAt(H), H++) : (o = r, W === 0 && q(D)), o !== r) {
											if (O.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(re)), s !== r) {
												for (c = [], l = J(); l !== r;) c.push(l), l = J();
												c === r || (l = ml()) === r ? (H = e, e = r) : (U = e, e = n = w(l));
											} else H = e, e = r;
										} else H = e, e = r;
									} else H = e, e = r;
								} else H = e, e = r;
							} else H = e, e = r;
							return e;
						}()), e;
					}(), n, i, a;
					if (e === r) {
						if (e = H, (n = function() {
							var e = H, t = function() {
								var e = H, t = ul();
								return t !== r && (U = e, t = _e(t)), (e = t) === r && (e = pl()) === r && (e = fl()), e;
							}(), n;
							return t === r || (n = al()) === r ? (H = e, e = r) : (U = e, e = t = ce(t, n)), e === r && (e = H, (t = ll()) === r ? (H = e, e = r) : ((n = al()) === r && (n = null), n === r ? (H = e, e = r) : (U = e, e = t = F(t, n)))), e;
						}()) !== r) {
							for (i = [], a = J(); a !== r;) i.push(a), a = J();
							i === r ? (H = e, e = r) : (t.charCodeAt(H) === 46 ? (a = l, H++) : (a = r, W === 0 && q(u)), a === r ? (H = e, e = r) : (U = e, e = n = d(n)));
						} else H = e, e = r;
					}
					return e;
				}
				function J() {
					var e = function() {
						var e;
						return rs.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(is)), e;
					}();
					return e === r && (e = function() {
						var e = H, n, i, a;
						if (t.charCodeAt(H) === 35 ? (n = f, H++) : (n = r, W === 0 && q(p)), n !== r) {
							for (i = [], m.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(h)); a !== r;) i.push(a), m.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(h));
							i === r ? (H = e, e = r) : (t.charCodeAt(H) === 10 ? (a = g, H++) : (a = r, W === 0 && q(_)), a === r ? (H = e, e = r) : (U = e, e = n = v(i)));
						} else H = e, e = r;
						return e;
					}()), e;
				}
				function al() {
					var e = H, n = sl(), i, a, o, s, c, l, u, d;
					if (n !== r) {
						if ((i = ol()) !== r) {
							for (a = [], o = H, s = [], c = J(); c !== r;) s.push(c), c = J();
							for (s === r ? (H = o, o = r) : (t.charCodeAt(H) === 59 ? (c = le, H++) : (c = r, W === 0 && q(ue)), c === r ? (H = o, o = r) : (l = H, (u = sl()) === r || (d = ol()) === r ? (H = l, l = r) : (U = l, l = u = I(n, i, u, d)), l === r && (l = null), l === r ? (H = o, o = r) : (U = o, o = s = L(n, i, l)))); o !== r;) {
								for (a.push(o), o = H, s = [], c = J(); c !== r;) s.push(c), c = J();
								s === r ? (H = o, o = r) : (t.charCodeAt(H) === 59 ? (c = le, H++) : (c = r, W === 0 && q(ue)), c === r ? (H = o, o = r) : (l = H, (u = sl()) === r || (d = ol()) === r ? (H = l, l = r) : (U = l, l = u = I(n, i, u, d)), l === r && (l = null), l === r ? (H = o, o = r) : (U = o, o = s = L(n, i, l))));
							}
							a === r ? (H = e, e = r) : (U = e, e = n = de(n, i, a));
						} else H = e, e = r;
					} else H = e, e = r;
					return e;
				}
				function ol() {
					var e = H, n = cl(), i, a, o, s, c;
					if (n !== r) {
						for (i = [], a = H, o = [], s = J(); s !== r;) o.push(s), s = J();
						for (o === r ? (H = a, a = r) : (t.charCodeAt(H) === 44 ? (s = R, H++) : (s = r, W === 0 && q(fe)), s === r || (c = cl()) === r ? (H = a, a = r) : (U = a, a = o = pe(n, c))); a !== r;) {
							for (i.push(a), a = H, o = [], s = J(); s !== r;) o.push(s), s = J();
							o === r ? (H = a, a = r) : (t.charCodeAt(H) === 44 ? (s = R, H++) : (s = r, W === 0 && q(fe)), s === r || (c = cl()) === r ? (H = a, a = r) : (U = a, a = o = pe(n, c)));
						}
						i === r ? (H = e, e = r) : (U = e, e = n = z(n, i));
					} else H = e, e = r;
					return e;
				}
				function sl() {
					var e = H, n = function() {
						for (var e = H, t = [], n = J(); n !== r;) t.push(n), n = J();
						return t === r || (n = fl()) === r ? (H = e, e = r) : (U = e, e = t = d(n)), e;
					}(), i;
					if (n !== r && (U = e, n = d(n)), (e = n) === r) {
						for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
						n === r ? (H = e, e = r) : (t.charCodeAt(H) === 97 ? (i = me, H++) : (i = r, W === 0 && q(he)), i === r ? (H = e, e = r) : (U = e, e = n = ge()));
					}
					return e;
				}
				function cl() {
					var e = function() {
						var e = function() {
							for (var e = H, n = [], i = J(), a, o, s, c; i !== r;) n.push(i), i = J();
							if (n !== r) {
								if ((i = dl()) !== r) {
									for (a = [], o = J(); o !== r;) a.push(o), o = J();
									a === r || (o = function() {
										var e = H, n, i, a, o, s, c, l;
										if (t.charCodeAt(H) === 64 ? (n = rr, H++) : (n = r, W === 0 && q(ir)), n !== r) {
											if (i = [], ar.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(or)), a !== r) for (; a !== r;) i.push(a), ar.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(or));
											else i = r;
											if (i !== r) {
												if (a = [], o = H, t.charCodeAt(H) === 45 ? (s = sr, H++) : (s = r, W === 0 && q(cr)), s !== r) {
													if (c = [], lr.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ur)), l !== r) for (; l !== r;) c.push(l), lr.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ur));
													else c = r;
													c === r ? (H = o, o = r) : (U = o, o = s = dr(i, c));
												} else H = o, o = r;
												for (; o !== r;) if (a.push(o), o = H, t.charCodeAt(H) === 45 ? (s = sr, H++) : (s = r, W === 0 && q(cr)), s !== r) {
													if (c = [], lr.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ur)), l !== r) for (; l !== r;) c.push(l), lr.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ur));
													else c = r;
													c === r ? (H = o, o = r) : (U = o, o = s = dr(i, c));
												} else H = o, o = r;
												a === r ? (H = e, e = r) : (U = e, e = n = fr(i, a));
											} else H = e, e = r;
										} else H = e, e = r;
										return e;
									}()) === r ? (H = e, e = r) : (U = e, e = n = ft(i, o));
								} else H = e, e = r;
							} else H = e, e = r;
							if (e === r) {
								for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
								if (n !== r) {
									if ((i = dl()) !== r) {
										for (a = [], o = J(); o !== r;) a.push(o), o = J();
										if (a !== r) {
											if (t.substr(H, 2) === pt ? (o = pt, H += 2) : (o = r, W === 0 && q(mt)), o !== r) {
												for (s = [], c = J(); c !== r;) s.push(c), c = J();
												s === r || (c = fl()) === r ? (H = e, e = r) : (U = e, e = n = ht(i, c));
											} else H = e, e = r;
										} else H = e, e = r;
									} else H = e, e = r;
								} else H = e, e = r;
								if (e === r) {
									for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
									n === r || (i = dl()) === r ? (H = e, e = r) : (U = e, e = n = d(i));
								}
							}
							return e;
						}();
						return e === r && (e = function() {
							for (var e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
							return n === r ? (H = e, e = r) : ((i = function() {
								var e = H, n = H, i = H, a, o, s, c, d, f;
								if (pr.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(mr)), a === r && (a = null), a !== r) {
									if (o = H, s = [], tr.test(t.charAt(H)) ? (c = t.charAt(H), H++) : (c = r, W === 0 && q(nr)), c !== r) for (; c !== r;) s.push(c), tr.test(t.charAt(H)) ? (c = t.charAt(H), H++) : (c = r, W === 0 && q(nr));
									else s = r;
									if (s !== r) {
										if (t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u)), c !== r) {
											for (d = [], tr.test(t.charAt(H)) ? (f = t.charAt(H), H++) : (f = r, W === 0 && q(nr)); f !== r;) d.push(f), tr.test(t.charAt(H)) ? (f = t.charAt(H), H++) : (f = r, W === 0 && q(nr));
											d === r || (f = _l()) === r ? (H = o, o = r) : o = s = [
												s,
												c,
												d,
												f
											];
										} else H = o, o = r;
									} else H = o, o = r;
									if (o === r) {
										if (o = H, t.charCodeAt(H) === 46 ? (s = l, H++) : (s = r, W === 0 && q(u)), s !== r) {
											if (c = [], tr.test(t.charAt(H)) ? (d = t.charAt(H), H++) : (d = r, W === 0 && q(nr)), d !== r) for (; d !== r;) c.push(d), tr.test(t.charAt(H)) ? (d = t.charAt(H), H++) : (d = r, W === 0 && q(nr));
											else c = r;
											c === r || (d = _l()) === r ? (H = o, o = r) : o = s = [
												s,
												c,
												d
											];
										} else H = o, o = r;
										if (o === r) {
											if (o = H, s = [], tr.test(t.charAt(H)) ? (c = t.charAt(H), H++) : (c = r, W === 0 && q(nr)), c !== r) for (; c !== r;) s.push(c), tr.test(t.charAt(H)) ? (c = t.charAt(H), H++) : (c = r, W === 0 && q(nr));
											else s = r;
											s === r || (c = _l()) === r ? (H = o, o = r) : o = s = [s, c];
										}
									}
									o === r ? (H = i, i = r) : i = a = [a, o];
								} else H = i, i = r;
								return (n = i === r ? i : t.substring(n, H)) !== r && (U = e, n = _r(n)), e = n;
							}()) === r && (i = function() {
								var e = H, n = H, i = H, a, o, s, c, d;
								if (pr.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(mr)), a === r && (a = null), a !== r) {
									for (o = [], tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr)); s !== r;) o.push(s), tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr));
									if (o !== r) {
										if (t.charCodeAt(H) === 46 ? (s = l, H++) : (s = r, W === 0 && q(u)), s !== r) {
											if (c = [], tr.test(t.charAt(H)) ? (d = t.charAt(H), H++) : (d = r, W === 0 && q(nr)), d !== r) for (; d !== r;) c.push(d), tr.test(t.charAt(H)) ? (d = t.charAt(H), H++) : (d = r, W === 0 && q(nr));
											else c = r;
											c === r ? (H = i, i = r) : i = a = [
												a,
												o,
												s,
												c
											];
										} else H = i, i = r;
									} else H = i, i = r;
								} else H = i, i = r;
								return (n = i === r ? i : t.substring(n, H)) !== r && (U = e, n = gr(n)), e = n;
							}()) === r && (i = function() {
								var e = H, n = H, i = H, a, o, s;
								if (pr.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(mr)), a === r && (a = null), a !== r) {
									if (o = [], tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr)), s !== r) for (; s !== r;) o.push(s), tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr));
									else o = r;
									o === r ? (H = i, i = r) : i = a = [a, o];
								} else H = i, i = r;
								return (n = i === r ? i : t.substring(n, H)) !== r && (U = e, n = hr(n)), e = n;
							}()), i === r ? (H = e, e = r) : (U = e, e = n = d(i))), e;
						}()) === r && (e = function() {
							for (var e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
							if (n === r ? (H = e, e = r) : (t.substr(H, 4) === gt ? (i = gt, H += 4) : (i = r, W === 0 && q(_t)), i === r ? (H = e, e = r) : (U = e, e = n = B())), e === r) {
								for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
								n === r ? (H = e, e = r) : (t.substr(H, 5) === en ? (i = en, H += 5) : (i = r, W === 0 && q(tn)), i === r ? (H = e, e = r) : (U = e, e = n = nn()));
							}
							return e;
						}()), e;
					}(), n;
					return e === r && (e = H, (n = ul()) !== r && (U = e, n = et(n)), (e = n) === r && (e = H, (n = pl()) !== r && (U = e, n = tt(n)), (e = n) === r && (e = H, (n = ll()) !== r && (U = e, n = d(n)), (e = n) === r && (e = H, (n = fl()) !== r && (U = e, n = nt(n)), e = n)))), e;
				}
				function ll() {
					for (var e = H, n = [], i = J(), a, o, s; i !== r;) n.push(i), i = J();
					if (n !== r) {
						if (t.charCodeAt(H) === 91 ? (i = rt, H++) : (i = r, W === 0 && q(it)), i !== r) {
							if ((a = al()) !== r) {
								for (o = [], s = J(); s !== r;) o.push(s), s = J();
								o === r ? (H = e, e = r) : (t.charCodeAt(H) === 93 ? (s = at, H++) : (s = r, W === 0 && q(ot)), s === r ? (H = e, e = r) : (U = e, e = n = d(a)));
							} else H = e, e = r;
						} else H = e, e = r;
					} else H = e, e = r;
					return e;
				}
				function ul() {
					for (var e = H, n = [], i = J(), a, o, s; i !== r;) n.push(i), i = J();
					if (n !== r) {
						if (t.charCodeAt(H) === 40 ? (i = st, H++) : (i = r, W === 0 && q(ct)), i !== r) {
							for (a = [], o = cl(); o !== r;) a.push(o), o = cl();
							if (a !== r) {
								for (o = [], s = J(); s !== r;) o.push(s), s = J();
								o === r ? (H = e, e = r) : (t.charCodeAt(H) === 41 ? (s = lt, H++) : (s = r, W === 0 && q(ut)), s === r ? (H = e, e = r) : (U = e, e = n = dt(a)));
							} else H = e, e = r;
						} else H = e, e = r;
					} else H = e, e = r;
					return e;
				}
				function dl() {
					for (var e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
					return n === r ? (H = e, e = r) : ((i = function() {
						var e = H, n, i, a, o, s, c, l;
						if (t.substr(H, 3) === ui ? (n = ui, H += 3) : (n = r, W === 0 && q(di)), n !== r) {
							for (i = [], fi.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(pi)), a === r && (a = tu()) === r && (a = eu()); a !== r;) i.push(a), fi.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(pi)), a === r && (a = tu()) === r && (a = eu());
							if (i !== r) {
								if (a = [], o = H, t.substr(H, 2) === mi ? (s = mi, H += 2) : (s = r, W === 0 && q(hi)), s !== r) {
									if (c = [], fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu());
									else c = r;
									c === r ? (H = o, o = r) : (U = o, o = s = gi(i, c));
								} else H = o, o = r;
								if (o === r) {
									if (o = H, t.charCodeAt(H) === 39 ? (s = oi, H++) : (s = r, W === 0 && q(si)), s !== r) {
										if (c = [], fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu());
										else c = r;
										c === r ? (H = o, o = r) : (U = o, o = s = _i(i, c));
									} else H = o, o = r;
								}
								for (; o !== r;) {
									if (a.push(o), o = H, t.substr(H, 2) === mi ? (s = mi, H += 2) : (s = r, W === 0 && q(hi)), s !== r) {
										if (c = [], fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu());
										else c = r;
										c === r ? (H = o, o = r) : (U = o, o = s = gi(i, c));
									} else H = o, o = r;
									if (o === r) {
										if (o = H, t.charCodeAt(H) === 39 ? (s = oi, H++) : (s = r, W === 0 && q(si)), s !== r) {
											if (c = [], fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), fi.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(pi)), l === r && (l = tu()) === r && (l = eu());
											else c = r;
											c === r ? (H = o, o = r) : (U = o, o = s = _i(i, c));
										} else H = o, o = r;
									}
								}
								a === r ? (H = e, e = r) : (t.substr(H, 3) === ui ? (o = ui, H += 3) : (o = r, W === 0 && q(di)), o === r ? (H = e, e = r) : (U = e, e = n = ea(i, a)));
							} else H = e, e = r;
						} else H = e, e = r;
						return e;
					}()) === r && (i = function() {
						var e = H, n, i, a, o, s, c, l;
						if (t.substr(H, 3) === ta ? (n = ta, H += 3) : (n = r, W === 0 && q(na)), n !== r) {
							for (i = [], ra.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(ia)), a === r && (a = tu()) === r && (a = eu()); a !== r;) i.push(a), ra.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(ia)), a === r && (a = tu()) === r && (a = eu());
							if (i !== r) {
								if (a = [], o = H, t.substr(H, 2) === aa ? (s = aa, H += 2) : (s = r, W === 0 && q(oa)), s !== r) {
									if (c = [], ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu());
									else c = r;
									c === r ? (H = o, o = r) : (U = o, o = s = sa(i, c));
								} else H = o, o = r;
								if (o === r) {
									if (o = H, t.charCodeAt(H) === 34 ? (s = ni, H++) : (s = r, W === 0 && q(ri)), s !== r) {
										if (c = [], ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu());
										else c = r;
										c === r ? (H = o, o = r) : (U = o, o = s = ca(i, c));
									} else H = o, o = r;
								}
								for (; o !== r;) {
									if (a.push(o), o = H, t.substr(H, 2) === aa ? (s = aa, H += 2) : (s = r, W === 0 && q(oa)), s !== r) {
										if (c = [], ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu());
										else c = r;
										c === r ? (H = o, o = r) : (U = o, o = s = sa(i, c));
									} else H = o, o = r;
									if (o === r) {
										if (o = H, t.charCodeAt(H) === 34 ? (s = ni, H++) : (s = r, W === 0 && q(ri)), s !== r) {
											if (c = [], ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu()), l !== r) for (; l !== r;) c.push(l), ra.test(t.charAt(H)) ? (l = t.charAt(H), H++) : (l = r, W === 0 && q(ia)), l === r && (l = tu()) === r && (l = eu());
											else c = r;
											c === r ? (H = o, o = r) : (U = o, o = s = ca(i, c));
										} else H = o, o = r;
									}
								}
								a === r ? (H = e, e = r) : (t.substr(H, 3) === ta ? (o = ta, H += 3) : (o = r, W === 0 && q(na)), o === r ? (H = e, e = r) : (U = e, e = n = ea(i, a)));
							} else H = e, e = r;
						} else H = e, e = r;
						return e;
					}()) === r && (i = function() {
						var e = H, n, i, a;
						if (t.charCodeAt(H) === 39 ? (n = oi, H++) : (n = r, W === 0 && q(si)), n !== r) {
							for (i = [], ci.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(li)), a === r && (a = tu()) === r && (a = eu()); a !== r;) i.push(a), ci.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(li)), a === r && (a = tu()) === r && (a = eu());
							i === r ? (H = e, e = r) : (t.charCodeAt(H) === 39 ? (a = oi, H++) : (a = r, W === 0 && q(si)), a === r ? (H = e, e = r) : (U = e, e = n = v(i)));
						} else H = e, e = r;
						return e;
					}()) === r && (i = function() {
						var e = H, n, i, a;
						if (t.charCodeAt(H) === 34 ? (n = ni, H++) : (n = r, W === 0 && q(ri)), n !== r) {
							for (i = [], ii.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(ai)), a === r && (a = tu()) === r && (a = eu()); a !== r;) i.push(a), ii.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(ai)), a === r && (a = tu()) === r && (a = eu());
							i === r ? (H = e, e = r) : (t.charCodeAt(H) === 34 ? (a = ni, H++) : (a = r, W === 0 && q(ri)), a === r ? (H = e, e = r) : (U = e, e = n = v(i)));
						} else H = e, e = r;
						return e;
					}()), i === r ? (H = e, e = r) : (U = e, e = n = d(i))), e;
				}
				function fl() {
					for (var e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
					if (n === r || (i = ml()) === r ? (H = e, e = r) : (U = e, e = n = d(i)), e === r) {
						for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
						n === r || (i = function() {
							var e = function() {
								var e = H, n = hl(), i;
								return n === r || (i = function() {
									var e = H, n = ru(), i, a, o, s, c, d;
									if (n === r && (t.charCodeAt(H) === 58 ? (n = fn, H++) : (n = r, W === 0 && q(pn)), n === r && (tr.test(t.charAt(H)) ? (n = t.charAt(H), H++) : (n = r, W === 0 && q(nr)), n === r && (n = ou()))), n !== r) {
										for (i = [], (a = iu()) === r && (t.charCodeAt(H) === 58 ? (a = fn, H++) : (a = r, W === 0 && q(pn)), a === r && (a = ou())); a !== r;) i.push(a), (a = iu()) === r && (t.charCodeAt(H) === 58 ? (a = fn, H++) : (a = r, W === 0 && q(pn)), a === r && (a = ou()));
										if (i !== r) {
											if (a = [], o = H, s = [], t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u)), c !== r) for (; c !== r;) s.push(c), t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u));
											else s = r;
											if (s !== r) {
												if (c = [], (d = iu()) === r && (t.charCodeAt(H) === 58 ? (d = fn, H++) : (d = r, W === 0 && q(pn)), d === r && (d = ou())), d !== r) for (; d !== r;) c.push(d), (d = iu()) === r && (t.charCodeAt(H) === 58 ? (d = fn, H++) : (d = r, W === 0 && q(pn)), d === r && (d = ou()));
												else c = r;
												c === r ? (H = o, o = r) : (U = o, o = s = rc(n, i, s, c));
											} else H = o, o = r;
											for (; o !== r;) {
												if (a.push(o), o = H, s = [], t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u)), c !== r) for (; c !== r;) s.push(c), t.charCodeAt(H) === 46 ? (c = l, H++) : (c = r, W === 0 && q(u));
												else s = r;
												if (s !== r) {
													if (c = [], (d = iu()) === r && (t.charCodeAt(H) === 58 ? (d = fn, H++) : (d = r, W === 0 && q(pn)), d === r && (d = ou())), d !== r) for (; d !== r;) c.push(d), (d = iu()) === r && (t.charCodeAt(H) === 58 ? (d = fn, H++) : (d = r, W === 0 && q(pn)), d === r && (d = ou()));
													else c = r;
													c === r ? (H = o, o = r) : (U = o, o = s = rc(n, i, s, c));
												} else H = o, o = r;
											}
											a === r ? (H = e, e = r) : (U = e, e = n = ic(n, i, a));
										} else H = e, e = r;
									} else H = e, e = r;
									return e;
								}()) === r ? (H = e, e = r) : (U = e, e = n = gn(n, i)), e;
							}(), n;
							return e === r && (e = H, (n = hl()) !== r && (U = e, n = rn(n)), e = n), e;
						}()) === r ? (H = e, e = r) : (U = e, e = n = d(i));
					}
					return e;
				}
				function pl() {
					for (var e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
					if (n === r || (i = function() {
						var e = H, n = H, i, a, o, s, c, d, f, p;
						if (t.substr(H, 2) === _n ? (i = _n, H += 2) : (i = r, W === 0 && q(er)), i !== r) {
							if ((a = ru()) === r && (tr.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(nr))), a !== r) {
								for (o = [], s = iu(); s !== r;) o.push(s), s = iu();
								if (o !== r) {
									if (s = [], c = H, d = [], t.charCodeAt(H) === 46 ? (f = l, H++) : (f = r, W === 0 && q(u)), f !== r) for (; f !== r;) d.push(f), t.charCodeAt(H) === 46 ? (f = l, H++) : (f = r, W === 0 && q(u));
									else d = r;
									if (d !== r) {
										if (f = [], (p = iu()) !== r) for (; p !== r;) f.push(p), p = iu();
										else f = r;
										f === r ? (H = c, c = r) : c = d = [d, f];
									} else H = c, c = r;
									for (; c !== r;) {
										if (s.push(c), c = H, d = [], t.charCodeAt(H) === 46 ? (f = l, H++) : (f = r, W === 0 && q(u)), f !== r) for (; f !== r;) d.push(f), t.charCodeAt(H) === 46 ? (f = l, H++) : (f = r, W === 0 && q(u));
										else d = r;
										if (d !== r) {
											if (f = [], (p = iu()) !== r) for (; p !== r;) f.push(p), p = iu();
											else f = r;
											f === r ? (H = c, c = r) : c = d = [d, f];
										} else H = c, c = r;
									}
									s === r ? (H = n, n = r) : n = i = [
										i,
										a,
										o,
										s
									];
								} else H = n, n = r;
							} else H = n, n = r;
						} else H = n, n = r;
						return e = n === r ? n : t.substring(e, H);
					}()) === r ? (H = e, e = r) : (U = e, e = n = d(i)), e === r) {
						for (e = H, n = [], i = J(); i !== r;) n.push(i), i = J();
						n === r || (i = function() {
							var e = H, n, i, a;
							if (t.charCodeAt(H) === 91 ? (n = rt, H++) : (n = r, W === 0 && q(it)), n !== r) {
								for (i = [], a = J(); a !== r;) i.push(a), a = J();
								i === r ? (H = e, e = r) : (t.charCodeAt(H) === 93 ? (a = at, H++) : (a = r, W === 0 && q(ot)), a === r ? (H = e, e = r) : (U = e, e = n = as()));
							} else H = e, e = r;
							return e;
						}()) === r ? (H = e, e = r) : (U = e, e = n = d(i));
					}
					return e;
				}
				function ml() {
					var e = H, n, i, a;
					if (t.charCodeAt(H) === 60 ? (n = an, H++) : (n = r, W === 0 && q(on)), n !== r) {
						for (i = [], sn.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(cn)), a === r && (a = eu()); a !== r;) i.push(a), sn.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(cn)), a === r && (a = eu());
						i === r ? (H = e, e = r) : (t.charCodeAt(H) === 62 ? (a = ln, H++) : (a = r, W === 0 && q(un)), a === r ? (H = e, e = r) : (U = e, e = n = dn(i)));
					} else H = e, e = r;
					return e;
				}
				function hl() {
					var e = H, n = au(), i;
					return n === r && (n = null), n === r ? (H = e, e = r) : (t.charCodeAt(H) === 58 ? (i = fn, H++) : (i = r, W === 0 && q(pn)), i === r ? (H = e, e = r) : (U = e, e = n = mn(n))), e;
				}
				function gl() {
					var e = H, n = au(), i;
					return n === r && (n = null), n === r ? (H = e, e = r) : (t.charCodeAt(H) === 58 ? (i = fn, H++) : (i = r, W === 0 && q(pn)), i === r ? (H = e, e = r) : (U = e, e = n = hn(n))), e;
				}
				function _l() {
					var e = H, n = H, i, a, o, s;
					if (ei.test(t.charAt(H)) ? (i = t.charAt(H), H++) : (i = r, W === 0 && q(ti)), i !== r) {
						if (pr.test(t.charAt(H)) ? (a = t.charAt(H), H++) : (a = r, W === 0 && q(mr)), a === r && (a = null), a !== r) {
							if (o = [], tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr)), s !== r) for (; s !== r;) o.push(s), tr.test(t.charAt(H)) ? (s = t.charAt(H), H++) : (s = r, W === 0 && q(nr));
							else o = r;
							o === r ? (H = n, n = r) : n = i = [
								i,
								a,
								o
							];
						} else H = n, n = r;
					} else H = n, n = r;
					return e = n === r ? n : t.substring(e, H);
				}
				function eu() {
					var e = H, n, i, a, o, s, c, l, u, d, f;
					return t.substr(H, 2) === la ? (n = la, H += 2) : (n = r, W === 0 && q(ua)), n === r ? (H = e, e = r) : (i = H, (a = su()) === r || (o = su()) === r || (s = su()) === r || (c = su()) === r || (l = su()) === r || (u = su()) === r || (d = su()) === r || (f = su()) === r ? (H = i, i = r) : i = a = [
						a,
						o,
						s,
						c,
						l,
						u,
						d,
						f
					], i === r ? (H = e, e = r) : (U = e, e = n = da(i))), e === r && (e = H, t.substr(H, 2) === fa ? (n = fa, H += 2) : (n = r, W === 0 && q(pa)), n === r ? (H = e, e = r) : (i = H, (a = su()) === r || (o = su()) === r || (s = su()) === r || (c = su()) === r ? (H = i, i = r) : i = a = [
						a,
						o,
						s,
						c
					], i === r ? (H = e, e = r) : (U = e, e = n = ma(i)))), e;
				}
				function tu() {
					var e = H, n;
					return t.substr(H, 2) === ha ? (n = ha, H += 2) : (n = r, W === 0 && q(ga)), n !== r && (U = e, n = _a()), (e = n) === r && (e = H, t.substr(H, 2) === eo ? (n = eo, H += 2) : (n = r, W === 0 && q(to)), n !== r && (U = e, n = no()), (e = n) === r && (e = H, t.substr(H, 2) === ro ? (n = ro, H += 2) : (n = r, W === 0 && q(io)), n !== r && (U = e, n = ao()), (e = n) === r && (e = H, t.substr(H, 2) === oo ? (n = oo, H += 2) : (n = r, W === 0 && q(so)), n !== r && (U = e, n = co()), (e = n) === r && (e = H, t.substr(H, 2) === lo ? (n = lo, H += 2) : (n = r, W === 0 && q(uo)), n !== r && (U = e, n = fo()), (e = n) === r && (e = H, t.substr(H, 2) === po ? (n = po, H += 2) : (n = r, W === 0 && q(mo)), n !== r && (U = e, n = ho()), (e = n) === r && (e = H, t.substr(H, 2) === go ? (n = go, H += 2) : (n = r, W === 0 && q(_o)), n !== r && (U = e, n = es()), (e = n) === r && (e = H, t.substr(H, 2) === ts ? (n = ts, H += 2) : (n = r, W === 0 && q(V)), n !== r && (U = e, n = ns()), e = n))))))), e;
				}
				function nu() {
					var e = H, n, i;
					return os.test(t.charAt(H)) ? (n = t.charAt(H), H++) : (n = r, W === 0 && q(ss)), n === r ? (H = e, e = r) : (cs.test(t.charAt(H)) ? (i = t.charAt(H), H++) : (i = r, W === 0 && q(ls)), i === r ? (H = e, e = r) : (U = e, e = n = us(n, i))), e === r && (ds.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(fs))), e;
				}
				function ru() {
					var e = nu();
					return e === r && (t.charCodeAt(H) === 95 ? (e = ps, H++) : (e = r, W === 0 && q(ms))), e;
				}
				function iu() {
					var e = ru();
					return e === r && (t.charCodeAt(H) === 45 ? (e = sr, H++) : (e = r, W === 0 && q(cr)), e === r && (tr.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(nr)), e === r && (t.charCodeAt(H) === 183 ? (e = hs, H++) : (e = r, W === 0 && q(gs)), e === r && (_s.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(ec)), e === r && (tc.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(nc))))))), e;
				}
				function au() {
					var e = H, n = H, i = nu(), a, o, s, c, d, f;
					if (i !== r) {
						for (a = [], o = iu(); o !== r;) a.push(o), o = iu();
						if (a !== r) {
							if (o = [], s = H, c = [], t.charCodeAt(H) === 46 ? (d = l, H++) : (d = r, W === 0 && q(u)), d !== r) for (; d !== r;) c.push(d), t.charCodeAt(H) === 46 ? (d = l, H++) : (d = r, W === 0 && q(u));
							else c = r;
							if (c !== r) {
								if (d = [], (f = iu()) !== r) for (; f !== r;) d.push(f), f = iu();
								else d = r;
								d === r ? (H = s, s = r) : s = c = [c, d];
							} else H = s, s = r;
							for (; s !== r;) {
								if (o.push(s), s = H, c = [], t.charCodeAt(H) === 46 ? (d = l, H++) : (d = r, W === 0 && q(u)), d !== r) for (; d !== r;) c.push(d), t.charCodeAt(H) === 46 ? (d = l, H++) : (d = r, W === 0 && q(u));
								else c = r;
								if (c !== r) {
									if (d = [], (f = iu()) !== r) for (; f !== r;) d.push(f), f = iu();
									else d = r;
									d === r ? (H = s, s = r) : s = c = [c, d];
								} else H = s, s = r;
							}
							o === r ? (H = n, n = r) : n = i = [
								i,
								a,
								o
							];
						} else H = n, n = r;
					} else H = n, n = r;
					return e = n === r ? n : t.substring(e, H);
				}
				function ou() {
					var e = function() {
						var e = H, n = H, i, a, o;
						return t.charCodeAt(H) === 37 ? (i = ac, H++) : (i = r, W === 0 && q(oc)), i === r || (a = su()) === r || (o = su()) === r ? (H = n, n = r) : n = i = [
							i,
							a,
							o
						], e = n === r ? n : t.substring(e, H);
					}();
					return e === r && (e = function() {
						var e = H, n, i;
						return t.charCodeAt(H) === 92 ? (n = lc, H++) : (n = r, W === 0 && q(uc)), n === r ? (H = e, e = r) : (dc.test(t.charAt(H)) ? (i = t.charAt(H), H++) : (i = r, W === 0 && q(fc)), i === r ? (H = e, e = r) : (U = e, e = n = d(i))), e;
					}()), e;
				}
				function su() {
					var e;
					return sc.test(t.charAt(H)) ? (e = t.charAt(H), H++) : (e = r, W === 0 && q(cc)), e;
				}
				var cu = function(e) {
					return e.match(/^[a-z](.*?):(.+?)/g);
				}, Y = {
					base: [],
					data: {},
					addBase: function(e) {
						if (Y.base.length === 0) {
							Y.base.push(e);
							return;
						}
						let t = Y.base[Y.base.length - 1];
						t !== e && Y.base.push(new URL(e, t).toString());
					},
					addPrefix: function(e, t) {
						let n = Y.data[e];
						n === void 0 ? Y.data[e] = [{
							uri: t,
							count: 0
						}] : n[n.length - 1].uri !== t && n.push({
							uri: t,
							count: 0
						});
					},
					hasPrefix: function(e) {
						return this.data[e] !== void 0;
					},
					resolve: function(e, t) {
						let r = Object.keys(Y.data).find((t) => e.indexOf(t + ":") === 0);
						if (r !== void 0) {
							let n = Y.data[r];
							if (n.length === 1 && t !== !0 && cu(n[0].uri)) return e;
							let i = n[n.length - 1].uri;
							return e.replace(r + ":", i);
						}
						var i = Y.base.length === 0 ? n.baseIRI : Y.base[Y.base.length - 1];
						return !i || e.match(/^(http:|https:|urn:|file:)/) ? e : e.indexOf("//") === 0 && i ? i.split("//")[0] + e : new URL(e, i).toString();
					},
					increment: function(e) {
						let t = Y.data[e];
						t !== void 0 && t[t.length - 1].count++;
					},
					decrement: function(e) {
						let t = Y.data[e];
						t !== void 0 && t[t.length - 1].count--;
					},
					toJSON: function() {
						let e = {};
						return Y.base.length > 0 && (e["@context"] === void 0 && (e["@context"] = {}), e["@context"]["@base"] = Y.base[0]), Object.keys(Y.data).forEach((t) => {
							let n = Y.data[t][0];
							n.uri === "http://www.w3.org/2001/XMLSchema#" && n.count < 1 || cu(n.uri) && (e["@context"] === void 0 && (e["@context"] = {}), e["@context"][t] = n.uri);
						}), e;
					}
				};
				function lu(e, t) {
					if (e["@list"] === void 0 || !t && !e["@list"].find((e) => e["@list"] !== void 0)) return e;
					if (e["@list"].length === 0) return { "@id": "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil" };
					var n = {}, r = null;
					return e["@list"].forEach((e) => {
						r === null ? r = n : (r["http://www.w3.org/1999/02/22-rdf-syntax-ns#rest"] = {}, r = r["http://www.w3.org/1999/02/22-rdf-syntax-ns#rest"]), r["http://www.w3.org/1999/02/22-rdf-syntax-ns#first"] = lu(e, !0), r["http://www.w3.org/1999/02/22-rdf-syntax-ns#rest"] = { "@id": "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil" };
					}), n;
				}
				if ((gc = a()) !== r && H === t.length) return gc;
				throw gc !== r && H < t.length && q({ type: "end" }), function(t, n, r) {
					return new e(e.buildMessage(t, n), t, n, r);
				}(hc, mc < t.length ? t.charAt(mc) : null, mc < t.length ? tl(mc, mc + 1) : tl(mc, mc));
			}
		};
	});
})), 
// node_modules/@xmldom/xmldom/lib/conventions.js
nn = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		return t === void 0 && (t = Object), t && typeof t.getOwnPropertyDescriptors == "function" && (e = t.create(null, t.getOwnPropertyDescriptors(e))), t && typeof t.freeze == "function" ? t.freeze(e) : e;
	}
	function n(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	var r = t({
		allowfullscreen: !0,
		async: !0,
		autofocus: !0,
		autoplay: !0,
		checked: !0,
		controls: !0,
		default: !0,
		defer: !0,
		disabled: !0,
		formnovalidate: !0,
		hidden: !0,
		ismap: !0,
		itemscope: !0,
		loop: !0,
		multiple: !0,
		muted: !0,
		nomodule: !0,
		novalidate: !0,
		open: !0,
		playsinline: !0,
		readonly: !0,
		required: !0,
		reversed: !0,
		selected: !0
	}), i = t({
		area: !0,
		base: !0,
		br: !0,
		col: !0,
		embed: !0,
		hr: !0,
		img: !0,
		input: !0,
		link: !0,
		meta: !0,
		param: !0,
		source: !0,
		track: !0,
		wbr: !0
	}), a = t({
		script: !1,
		style: !1,
		textarea: !0,
		title: !0
	});
	function o(e) {
		return e === s.HTML;
	}
	var s = t({
		HTML: "text/html",
		XML_APPLICATION: "application/xml",
		XML_TEXT: "text/xml",
		XML_XHTML_APPLICATION: "application/xhtml+xml",
		XML_SVG_IMAGE: "image/svg+xml"
	}), c = Object.keys(s).map(function(e) {
		return s[e];
	}), l = t({
		HTML: "http://www.w3.org/1999/xhtml",
		SVG: "http://www.w3.org/2000/svg",
		XML: "http://www.w3.org/XML/1998/namespace",
		XMLNS: "http://www.w3.org/2000/xmlns/"
	});
	e.assign = function(e, t) {
		if (typeof e != "object" || !e) throw TypeError("target is not an object");
		for (var r in t) n(t, r) && (e[r] = t[r]);
		return e;
	}, e.find = function(e, t, r) {
		if (r === void 0 && (r = Array.prototype), e && typeof r.find == "function") return r.find.call(e, t);
		for (var i = 0; i < e.length; i++) if (n(e, i)) {
			var a = e[i];
			if (t.call(void 0, a, i, e)) return a;
		}
	}, e.freeze = t, e.HTML_BOOLEAN_ATTRIBUTES = r, e.HTML_RAW_TEXT_ELEMENTS = a, e.HTML_VOID_ELEMENTS = i, e.hasDefaultHTMLNamespace = function(e) {
		return o(e) || e === s.XML_XHTML_APPLICATION;
	}, e.hasOwn = n, e.isHTMLBooleanAttribute = function(e) {
		return n(r, e.toLowerCase());
	}, e.isHTMLRawTextElement = function(e) {
		var t = e.toLowerCase();
		return n(a, t) && !a[t];
	}, e.isHTMLEscapableRawTextElement = function(e) {
		var t = e.toLowerCase();
		return n(a, t) && a[t];
	}, e.isHTMLMimeType = o, e.isHTMLVoidElement = function(e) {
		return n(i, e.toLowerCase());
	}, e.isValidMimeType = function(e) {
		return c.indexOf(e) > -1;
	}, e.MIME_TYPE = s, e.NAMESPACE = l;
})), 
// node_modules/@xmldom/xmldom/lib/errors.js
rn = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		e.prototype = Object.create(Error.prototype, {
			constructor: { value: e },
			name: {
				value: e.name,
				enumerable: !0,
				writable: t
			}
		});
	}
	var n = nn().freeze({
		Error: "Error",
		IndexSizeError: "IndexSizeError",
		DomstringSizeError: "DomstringSizeError",
		HierarchyRequestError: "HierarchyRequestError",
		WrongDocumentError: "WrongDocumentError",
		InvalidCharacterError: "InvalidCharacterError",
		NoDataAllowedError: "NoDataAllowedError",
		NoModificationAllowedError: "NoModificationAllowedError",
		NotFoundError: "NotFoundError",
		NotSupportedError: "NotSupportedError",
		InUseAttributeError: "InUseAttributeError",
		InvalidStateError: "InvalidStateError",
		SyntaxError: "SyntaxError",
		InvalidModificationError: "InvalidModificationError",
		NamespaceError: "NamespaceError",
		InvalidAccessError: "InvalidAccessError",
		ValidationError: "ValidationError",
		TypeMismatchError: "TypeMismatchError",
		SecurityError: "SecurityError",
		NetworkError: "NetworkError",
		AbortError: "AbortError",
		URLMismatchError: "URLMismatchError",
		QuotaExceededError: "QuotaExceededError",
		TimeoutError: "TimeoutError",
		InvalidNodeTypeError: "InvalidNodeTypeError",
		DataCloneError: "DataCloneError",
		EncodingError: "EncodingError",
		NotReadableError: "NotReadableError",
		UnknownError: "UnknownError",
		ConstraintError: "ConstraintError",
		DataError: "DataError",
		TransactionInactiveError: "TransactionInactiveError",
		ReadOnlyError: "ReadOnlyError",
		VersionError: "VersionError",
		OperationError: "OperationError",
		NotAllowedError: "NotAllowedError",
		OptOutError: "OptOutError"
	}), r = Object.keys(n);
	function i(e) {
		return typeof e == "number" && e >= 1 && e <= 25;
	}
	function a(e, t) {
		i(e) ? (this.name = r[e], this.message = t || "") : (this.message = e, this.name = typeof t == "string" && t.substring(t.length - n.Error.length) === n.Error ? t : n.Error), Error.captureStackTrace && Error.captureStackTrace(this, a);
	}
	t(a, !0), Object.defineProperties(a.prototype, { code: {
		enumerable: !0,
		get: function() {
			var e = r.indexOf(this.name);
			return i(e) ? e : 0;
		}
	} });
	for (var o = {
		INDEX_SIZE_ERR: 1,
		DOMSTRING_SIZE_ERR: 2,
		HIERARCHY_REQUEST_ERR: 3,
		WRONG_DOCUMENT_ERR: 4,
		INVALID_CHARACTER_ERR: 5,
		NO_DATA_ALLOWED_ERR: 6,
		NO_MODIFICATION_ALLOWED_ERR: 7,
		NOT_FOUND_ERR: 8,
		NOT_SUPPORTED_ERR: 9,
		INUSE_ATTRIBUTE_ERR: 10,
		INVALID_STATE_ERR: 11,
		SYNTAX_ERR: 12,
		INVALID_MODIFICATION_ERR: 13,
		NAMESPACE_ERR: 14,
		INVALID_ACCESS_ERR: 15,
		VALIDATION_ERR: 16,
		TYPE_MISMATCH_ERR: 17,
		SECURITY_ERR: 18,
		NETWORK_ERR: 19,
		ABORT_ERR: 20,
		URL_MISMATCH_ERR: 21,
		QUOTA_EXCEEDED_ERR: 22,
		TIMEOUT_ERR: 23,
		INVALID_NODE_TYPE_ERR: 24,
		DATA_CLONE_ERR: 25
	}, s = Object.entries(o), c = 0; c < s.length; c++) {
		var l = s[c][0];
		a[l] = s[c][1];
	}
	function u(e, t, n) {
		this.message = e, this.locator = t, this.cause = n, Error.captureStackTrace && Error.captureStackTrace(this, u);
	}
	t(u), e.DOMException = a, e.DOMExceptionName = n, e.ExceptionCode = o, e.ParseError = u;
})), 
// node_modules/@xmldom/xmldom/lib/grammar.js
an = /* @__PURE__ */ e(((e) => {
	function t(e) {
		try {
			typeof e != "function" && (e = RegExp);
			var t = new e("𝌆", "u").exec("𝌆");
			return !!t && t[0].length === 2;
		} catch {}
		return !1;
	}
	var n = t();
	function r(e) {
		if (e.source[0] !== "[") throw Error(e + " can not be used with chars");
		return e.source.slice(1, e.source.lastIndexOf("]"));
	}
	function i(e, t) {
		if (e.source[0] !== "[") throw Error("/" + e.source + "/ can not be used with chars_without");
		if (!t || typeof t != "string") throw Error(JSON.stringify(t) + " is not a valid search");
		if (e.source.indexOf(t) === -1) throw Error("\"" + t + "\" is not is /" + e.source + "/");
		if (t === "-" && e.source.indexOf(t) !== 1) throw Error("\"" + t + "\" is not at the first postion of /" + e.source + "/");
		return new RegExp(e.source.replace(t, ""), n ? "u" : "");
	}
	function a(e) {
		var t = this;
		return new RegExp(Array.prototype.slice.call(arguments).map(function(e) {
			var n = typeof e == "string";
			if (n && t === void 0 && e === "|") throw Error("use regg instead of reg to wrap expressions with `|`!");
			return n ? e : e.source;
		}).join(""), n ? "u" : "");
	}
	function o(e) {
		if (arguments.length === 0) throw Error("no parameters provided");
		return a.apply(o, ["(?:"].concat(Array.prototype.slice.call(arguments), [")"]));
	}
	var s = /[-\x09\x0A\x0D\x20-\x2C\x2E-\uD7FF\uE000-\uFFFD]/;
	n && (s = a("[", r(s), "\\u{10000}-\\u{10FFFF}", "]"));
	var c = RegExp("[^" + r(s) + "]", n ? "u" : ""), l = /[\x20\x09\x0D\x0A]/, u = r(l), d = a(l, "+"), f = a(l, "*"), p = /[:_a-zA-Z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
	n && (p = a("[", r(p), "\\u{10000}-\\u{10FFFF}", "]"));
	var m = a("[", r(p), r(/[-.0-9\xB7]/), r(/[\u0300-\u036F\u203F-\u2040]/), "]"), h = a(p, m, "*"), g = a("^", h, "$"), _ = a(m, "+"), v = o(a("&", h, ";"), "|", o(/&#[0-9]+;|&#x[0-9a-fA-F]+;/)), y = a("%", h, ";"), b = o(a("\"", o(/[^%&"]/, "|", y, "|", v), "*", "\""), "|", a("'", o(/[^%&']/, "|", y, "|", v), "*", "'")), x = o("\"", o(/[^<&"]/, "|", v), "*", "\"", "|", "'", o(/[^<&']/, "|", v), "*", "'"), S = a(i(p, ":"), i(m, ":"), "*"), C = a("^", S, "$"), w = a(S, o(":", S), "?"), T = a("^", w, "$"), E = a("(", w, ")"), ee = o(/"[^"]*"|'[^']*'/), te = a(/^<\?/, "(", h, ")", o(d, "(?!", l, ")(", s, "*?)"), "?", /\?>/), ne = /[\x20\x0D\x0Aa-zA-Z0-9-'()+,./:=?;!*#@$_%]/, D = o("\"", ne, "*\"", "|", "'", i(ne, "'"), "*'"), O = "<!--", re = a(O, o(i(s, "-"), "|", a("-", i(s, "-"))), "*", "-->"), ie = "#PCDATA", k = o("EMPTY", "|", "ANY", "|", o(a(/\(/, f, ie, o(f, /\|/, f, w), "*", f, /\)\*/), "|", a(/\(/, f, ie, f, /\)/)), "|", a(/\([^>]+\)/, /[?*+]?/)), A = a("<!ELEMENT", d, o(w, "|", y), d, o(k, "|", y), f, ">"), j = a("<!ATTLIST", d, h, o(d, h, d, o(/CDATA|ID|IDREF|IDREFS|ENTITY|ENTITIES|NMTOKEN|NMTOKENS/, "|", o(a("NOTATION", d, /\(/, f, h, o(f, /\|/, f, h), "*", f, /\)/), "|", a(/\(/, f, _, o(f, /\|/, f, _), "*", f, /\)/))), d, o(/#REQUIRED|#IMPLIED/, "|", o(o("#FIXED", d), "?", x))), "*", f, ">"), ae = "about:legacy-compat", oe = o("\"" + ae + "\"", "|", "'" + ae + "'"), M = "SYSTEM", N = "PUBLIC", se = o(o(M, d, ee), "|", o(N, d, D, d, ee)), P = a("^", o(o(M, d, "(?<SystemLiteralOnly>", ee, ")"), "|", o(N, d, "(?<PubidLiteral>", D, ")", d, "(?<SystemLiteral>", ee, ")"))), ce = a("^", D, "$"), F = a("^", ee, "$"), le = o(b, "|", o(se, o(d, "NDATA", d, h), "?")), ue = "<!ENTITY", I = o(a(ue, d, h, d, le, f, ">"), "|", a(ue, d, "%", d, h, d, o(b, "|", se), f, ">")), L = a("<!NOTATION", d, h, d, o(se, "|", a(N, d, D)), f, ">"), de = a(f, "=", f), R = /1[.]\d+/, fe = a(d, "version", de, o("'", R, "'", "|", "\"", R, "\"")), pe = /[A-Za-z][-A-Za-z0-9._]*/, z = a(/^<\?xml/, fe, o(d, "encoding", de, o("\"", pe, "\"", "|", "'", pe, "'")), "?", o(d, "standalone", de, o("'", o("yes", "|", "no"), "'", "|", "\"", o("yes", "|", "no"), "\"")), "?", f, /\?>/), me = a(/<!\[CDATA\[/, a(s, "*?", /\]\]>/));
	e.chars = r, e.chars_without = i, e.detectUnicodeSupport = t, e.reg = a, e.regg = o, e.ABOUT_LEGACY_COMPAT = ae, e.ABOUT_LEGACY_COMPAT_SystemLiteral = oe, e.AttlistDecl = j, e.CDATA_START = "<![CDATA[", e.CDATA_END = "]]>", e.CDSect = me, e.Char = s, e.Comment = re, e.COMMENT_START = O, e.COMMENT_END = "-->", e.DOCTYPE_DECL_START = "<!DOCTYPE", e.elementdecl = A, e.EntityDecl = I, e.EntityValue = b, e.ExternalID = se, e.ExternalID_match = P, e.Name = h, e.Name_exact = g, e.NCName_exact = C, e.NotationDecl = L, e.Reference = v, e.PEReference = y, e.PI = te, e.PUBLIC = N, e.PubidLiteral = D, e.PubidLiteral_match = ce, e.QName = w, e.QName_exact = T, e.QName_group = E, e.S = d, e.SChar_s = u, e.S_OPT = f, e.SYSTEM = M, e.SystemLiteral = ee, e.SystemLiteral_match = F, e.InvalidChar = c, e.UNICODE_REPLACEMENT_CHARACTER = "�", e.UNICODE_SUPPORT = n, e.XMLDecl = z;
})), 
// node_modules/@xmldom/xmldom/lib/dom.js
on = /* @__PURE__ */ e(((e) => {
	var t = nn(), n = t.find, r = t.hasDefaultHTMLNamespace, i = t.hasOwn, a = t.isHTMLMimeType, o = t.isHTMLRawTextElement, s = t.isHTMLVoidElement, c = t.MIME_TYPE, l = t.NAMESPACE, u = Symbol(), d = rn(), f = d.DOMException, p = d.DOMExceptionName, m = an();
	function h(e) {
		if (e !== u) throw TypeError("Illegal constructor");
	}
	function g(e) {
		return e !== "";
	}
	function _(e, t) {
		return i(e, t) || (e[t] = !0), e;
	}
	function v(e) {
		if (!e) return [];
		var t = e ? e.split(/[\t\n\f\r ]+/).filter(g) : [];
		return Object.keys(t.reduce(_, {}));
	}
	function y(e) {
		if (!m.QName_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "invalid character in qualified name \"" + e + "\"");
	}
	function b(e, n) {
		y(n), e ||= null;
		var r = null, i = n;
		if (n.indexOf(":") >= 0) {
			var a = n.split(":");
			r = a[0], i = a[1];
		}
		if (r !== null && e === null) throw new f(f.NAMESPACE_ERR, "prefix is non-null and namespace is null");
		if (r === "xml" && e !== t.NAMESPACE.XML) throw new f(f.NAMESPACE_ERR, "prefix is \"xml\" and namespace is not the XML namespace");
		if ((r === "xmlns" || n === "xmlns") && e !== t.NAMESPACE.XMLNS) throw new f(f.NAMESPACE_ERR, "either qualifiedName or prefix is \"xmlns\" and namespace is not the XMLNS namespace");
		if (e === t.NAMESPACE.XMLNS && r !== "xmlns" && n !== "xmlns") throw new f(f.NAMESPACE_ERR, "namespace is the XMLNS namespace and neither qualifiedName nor prefix is \"xmlns\"");
		return [
			e,
			r,
			i
		];
	}
	function x(e, t) {
		for (var n in e) i(e, n) && (t[n] = e[n]);
	}
	function S(e, t) {
		var n = e.prototype;
		if (!(n instanceof t)) {
			function r() {}
			r.prototype = t.prototype, r = new r(), x(n, r), e.prototype = n = r;
		}
		n.constructor != e && (typeof e != "function" && console.error("unknown Class:" + e), n.constructor = e);
	}
	var C = {}, w = C.ELEMENT_NODE = 1, T = C.ATTRIBUTE_NODE = 2, E = C.TEXT_NODE = 3, ee = C.CDATA_SECTION_NODE = 4, te = C.ENTITY_REFERENCE_NODE = 5, ne = C.ENTITY_NODE = 6, D = C.PROCESSING_INSTRUCTION_NODE = 7, O = C.COMMENT_NODE = 8, re = C.DOCUMENT_NODE = 9, ie = C.DOCUMENT_TYPE_NODE = 10, k = C.DOCUMENT_FRAGMENT_NODE = 11, A = C.NOTATION_NODE = 12, j = t.freeze({
		DOCUMENT_POSITION_DISCONNECTED: 1,
		DOCUMENT_POSITION_PRECEDING: 2,
		DOCUMENT_POSITION_FOLLOWING: 4,
		DOCUMENT_POSITION_CONTAINS: 8,
		DOCUMENT_POSITION_CONTAINED_BY: 16,
		DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: 32
	});
	function ae(e, t) {
		if (t.length < e.length) return ae(t, e);
		var n = null;
		for (var r in e) {
			if (e[r] !== t[r]) return n;
			n = e[r];
		}
		return n;
	}
	function oe(e) {
		return e.guid ||= Math.random(), e.guid;
	}
	function M() {}
	function N(e, t) {
		this._node = e, this._refresh = t, se(this);
	}
	function se(e) {
		var t = e._node._inc || e._node.ownerDocument._inc;
		if (e._inc !== t) {
			var n = e._refresh(e._node);
			if (cn(e, "length", n.length), !e.$$length || n.length < e.$$length) for (var r = n.length; r in e; r++) i(e, r) && delete e[r];
			x(n, e), e._inc = t;
		}
	}
	function P() {
		this._nsIndex = Object.create(null), this._noNsIndex = Object.create(null);
	}
	function ce(e, t) {
		for (var n = 0; n < e.length;) {
			if (e[n] === t) return n;
			n++;
		}
	}
	function F(e, t, n) {
		if (!t) return e._noNsIndex;
		var r = e._nsIndex[t];
		return !r && n && (r = e._nsIndex[t] = Object.create(null)), r;
	}
	function le(e, t, n) {
		var r = ce(t, n);
		if (r >= 0) {
			for (var i = t.length - 1; r <= i;) t[r] = t[++r];
			if (t.length = i, function(e, t) {
				var n = F(e, t.namespaceURI, !1);
				n && delete n[t.localName];
			}(t, n), e) {
				var a = e.ownerDocument;
				a && pe(a, e, n), n.ownerElement = null;
			}
		}
	}
	function ue() {}
	function I(e) {
		h(e);
	}
	function L(e) {
		return e == "<" && "&lt;" || e == ">" && "&gt;" || e == "&" && "&amp;" || e == "\"" && "&quot;" || "&#" + e.charCodeAt() + ";";
	}
	function de(e, t) {
		R(e, null, { enter: function(e) {
			return !t(e) || R.STOP;
		} });
	}
	function R(e, t, n) {
		for (var r = [{
			node: e,
			context: t,
			phase: R.ENTER
		}]; r.length > 0;) {
			var i = r.pop();
			if (i.phase === R.ENTER) {
				var a = n.enter(i.node, i.context);
				if (a === R.STOP) return R.STOP;
				if (r.push({
					node: i.node,
					context: a,
					phase: R.EXIT
				}), a == null) continue;
				for (var o = i.node.lastChild; o;) r.push({
					node: o,
					context: a,
					phase: R.ENTER
				}), o = o.previousSibling;
			} else n.exit && n.exit(i.node, i.context);
		}
	}
	function fe(e, t) {
		h(e);
		var n = t || {};
		this.ownerDocument = this, this.contentType = n.contentType || c.XML_APPLICATION, this.type = a(this.contentType) ? "html" : "xml";
	}
	function pe(e, t, n, r) {
		e && e._inc++, n.namespaceURI === l.XMLNS && delete t._nsMap[n.prefix ? n.localName : ""];
	}
	function z(e, t, n) {
		if (e && e._inc) {
			e._inc++;
			var r = t.childNodes;
			if (n && !n.nextSibling) r[r.length++] = n;
			else {
				for (var i = t.firstChild, a = 0; i;) r[a++] = i, i = i.nextSibling;
				r.length = a, delete r[r.length];
			}
		}
	}
	function me(e, t) {
		if (e !== t.parentNode) throw new f(f.NOT_FOUND_ERR, "child's parent is not parent");
		var n = t.previousSibling, r = t.nextSibling;
		return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, z(e.ownerDocument, e), t.parentNode = null, t.previousSibling = null, t.nextSibling = null, t;
	}
	function he(e) {
		return e && e.nodeType === I.DOCUMENT_TYPE_NODE;
	}
	function ge(e) {
		return e && e.nodeType === I.ELEMENT_NODE;
	}
	function _e(e) {
		return e && e.nodeType === I.TEXT_NODE;
	}
	function et(e, t) {
		var r = e.childNodes || [];
		if (n(r, ge) || he(t)) return !1;
		var i = n(r, he);
		return !(t && i && r.indexOf(i) > r.indexOf(t));
	}
	function tt(e, t) {
		var r = e.childNodes || [];
		if (n(r, function(e) {
			return ge(e) && e !== t;
		})) return !1;
		var i = n(r, he);
		return !(t && i && r.indexOf(i) > r.indexOf(t));
	}
	function nt(e, t, r) {
		var i = e.childNodes || [], a = t.childNodes || [];
		if (t.nodeType === I.DOCUMENT_FRAGMENT_NODE) {
			var o = a.filter(ge);
			if (o.length > 1 || n(a, _e)) throw new f(f.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
			if (o.length === 1 && !et(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
		}
		if (ge(t) && !et(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
		if (he(t)) {
			if (n(i, he)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
			var s = n(i, ge);
			if (r && i.indexOf(s) < i.indexOf(r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
			if (!r && s) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can not be appended since element is present");
		}
	}
	function rt(e, t, r) {
		var i = e.childNodes || [], a = t.childNodes || [];
		if (t.nodeType === I.DOCUMENT_FRAGMENT_NODE) {
			var o = a.filter(ge);
			if (o.length > 1 || n(a, _e)) throw new f(f.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
			if (o.length === 1 && !tt(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
		}
		if (ge(t) && !tt(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
		if (he(t)) {
			if (n(i, function(e) {
				return he(e) && e !== r;
			})) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
			var s = n(i, ge);
			if (r && i.indexOf(s) < i.indexOf(r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
		}
	}
	function it(e, t, n, r) {
		(function(e, t, n) {
			if (!e || e.nodeType !== I.DOCUMENT_NODE && e.nodeType !== I.DOCUMENT_FRAGMENT_NODE && e.nodeType !== I.ELEMENT_NODE) throw new f(f.HIERARCHY_REQUEST_ERR, "Unexpected parent node type " + e.nodeType);
			if (n && n.parentNode !== e) throw new f(f.NOT_FOUND_ERR, "child not in parent");
			if (!t || t.nodeType !== I.CDATA_SECTION_NODE && t.nodeType !== I.COMMENT_NODE && t.nodeType !== I.DOCUMENT_FRAGMENT_NODE && t.nodeType !== I.DOCUMENT_TYPE_NODE && t.nodeType !== I.ELEMENT_NODE && t.nodeType !== I.PROCESSING_INSTRUCTION_NODE && t.nodeType !== I.TEXT_NODE || he(t) && e.nodeType !== I.DOCUMENT_NODE) throw new f(f.HIERARCHY_REQUEST_ERR, "Unexpected node type " + t.nodeType + " for parent node type " + e.nodeType);
		})(e, t, n), e.nodeType === I.DOCUMENT_NODE && (r || nt)(e, t, n);
		var i = t.parentNode;
		if (i && i.removeChild(t), t.nodeType === k) {
			var a = t.firstChild;
			if (a == null) return t;
			var o = t.lastChild;
		} else a = o = t;
		var s = n ? n.previousSibling : e.lastChild;
		a.previousSibling = s, o.nextSibling = n, s ? s.nextSibling = a : e.firstChild = a, n == null ? e.lastChild = o : n.previousSibling = o;
		do
			a.parentNode = e;
		while (a !== o && (a = a.nextSibling));
		return z(e.ownerDocument || e, e, t), t.nodeType == k && (t.firstChild = t.lastChild = null), t;
	}
	function at(e) {
		h(e), this._nsMap = Object.create(null);
	}
	function ot(e) {
		h(e), this.namespaceURI = null, this.prefix = null, this.ownerElement = null;
	}
	function st(e) {
		h(e);
	}
	function ct(e) {
		h(e);
	}
	function lt(e) {
		h(e);
	}
	function ut(e) {
		h(e);
	}
	function dt(e) {
		h(e);
	}
	function ft(e) {
		h(e);
	}
	function pt(e) {
		h(e);
	}
	function mt(e) {
		h(e);
	}
	function ht(e) {
		h(e);
	}
	function gt(e) {
		h(e);
	}
	function _t() {}
	M.prototype = {
		length: 0,
		item: function(e) {
			return e >= 0 && e < this.length ? this[e] : null;
		},
		toString: function(e) {
			for (var t = typeof e == "function" ? {
				requireWellFormed: !1,
				splitCDATASections: !0,
				nodeFilter: e
			} : e ? {
				requireWellFormed: !!e.requireWellFormed,
				splitCDATASections: e.splitCDATASections !== !1,
				nodeFilter: e.nodeFilter || null
			} : {
				requireWellFormed: !1,
				splitCDATASections: !0,
				nodeFilter: null
			}, n = [], r = 0; r < this.length; r++) on(this[r], n, null, t);
			return n.join("");
		},
		filter: function(e) {
			return Array.prototype.filter.call(this, e);
		},
		indexOf: function(e) {
			return Array.prototype.indexOf.call(this, e);
		}
	}, M.prototype[Symbol.iterator] = function() {
		var e = this, t = 0;
		return {
			next: function() {
				return t < e.length ? {
					value: e[t++],
					done: !1
				} : { done: !0 };
			},
			return: function() {
				return { done: !0 };
			}
		};
	}, N.prototype.item = function(e) {
		return se(this), this[e] || null;
	}, S(N, M), P.prototype = {
		length: 0,
		item: M.prototype.item,
		getNamedItem: function(e) {
			this._ownerElement && this._ownerElement._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
			for (var t = 0; t < this.length;) {
				var n = this[t];
				if (n.nodeName === e) return n;
				t++;
			}
			return null;
		},
		setNamedItem: function(e) {
			var t = e.ownerElement;
			if (t && t !== this._ownerElement) throw new f(f.INUSE_ATTRIBUTE_ERR);
			var n = function(e, t, n) {
				var r = F(e, t, !1);
				return r && r[n] || null;
			}(this, e.namespaceURI, e.localName);
			return n === e ? e : (function(e, t, n, r) {
				if (r ? t[ce(t, r)] = n : (t[t.length] = n, t.length++), F(t, n.namespaceURI, !0)[n.localName] = n, e) {
					n.ownerElement = e;
					var i = e.ownerDocument;
					i && (r && pe(i, e, r), function(e, t, n) {
						e && e._inc++, n.namespaceURI === l.XMLNS && (t._nsMap[n.prefix ? n.localName : ""] = n.value);
					}(i, e, n));
				}
			}(this._ownerElement, this, e, n), n);
		},
		setNamedItemNS: function(e) {
			return this.setNamedItem(e);
		},
		removeNamedItem: function(e) {
			var t = this.getNamedItem(e);
			if (!t) throw new f(f.NOT_FOUND_ERR, e);
			return le(this._ownerElement, this, t), t;
		},
		removeNamedItemNS: function(e, t) {
			var n = this.getNamedItemNS(e, t);
			if (!n) throw new f(f.NOT_FOUND_ERR, e ? e + " : " + t : t);
			return le(this._ownerElement, this, n), n;
		},
		getNamedItemNS: function(e, t) {
			e ||= null;
			for (var n = 0; n < this.length;) {
				var r = this[n];
				if (r.localName === t && r.namespaceURI === e) return r;
				n++;
			}
			return null;
		}
	}, P.prototype[Symbol.iterator] = function() {
		var e = this, t = 0;
		return {
			next: function() {
				return t < e.length ? {
					value: e[t++],
					done: !1
				} : { done: !0 };
			},
			return: function() {
				return { done: !0 };
			}
		};
	}, ue.prototype = {
		hasFeature: function(e, t) {
			return !0;
		},
		createDocument: function(e, t, n) {
			var r = c.XML_APPLICATION;
			e === l.HTML ? r = c.XML_XHTML_APPLICATION : e === l.SVG && (r = c.XML_SVG_IMAGE);
			var i = new fe(u, { contentType: r });
			if (i.implementation = this, i.childNodes = new M(), i.doctype = n || null, n && i.appendChild(n), t) {
				var a = i.createElementNS(e, t);
				i.appendChild(a);
			}
			return i;
		},
		createDocumentType: function(e, t, n, r) {
			y(e);
			var i = new dt(u);
			return i.name = e, i.nodeName = e, i.publicId = t || "", i.systemId = n || "", i.internalSubset = r || "", i.childNodes = new M(), i;
		},
		createHTMLDocument: function(e) {
			var t = new fe(u, { contentType: c.HTML });
			if (t.implementation = this, t.childNodes = new M(), e !== !1) {
				t.doctype = this.createDocumentType("html"), t.doctype.ownerDocument = t, t.appendChild(t.doctype);
				var n = t.createElement("html");
				t.appendChild(n);
				var r = t.createElement("head");
				if (n.appendChild(r), typeof e == "string") {
					var i = t.createElement("title");
					i.appendChild(t.createTextNode(e)), r.appendChild(i);
				}
				n.appendChild(t.createElement("body"));
			}
			return t;
		}
	}, I.prototype = {
		firstChild: null,
		lastChild: null,
		previousSibling: null,
		nextSibling: null,
		parentNode: null,
		get parentElement() {
			return this.parentNode && this.parentNode.nodeType === this.ELEMENT_NODE ? this.parentNode : null;
		},
		childNodes: null,
		ownerDocument: null,
		nodeValue: null,
		namespaceURI: null,
		prefix: null,
		localName: null,
		baseURI: "about:blank",
		get isConnected() {
			var e = this.getRootNode();
			return e && e.nodeType === e.DOCUMENT_NODE;
		},
		contains: function(e) {
			if (!e) return !1;
			var t = e;
			do {
				if (this === t) return !0;
				t = t.parentNode;
			} while (t);
			return !1;
		},
		getRootNode: function(e) {
			var t = this;
			do {
				if (!t.parentNode) return t;
				t = t.parentNode;
			} while (t);
		},
		isEqualNode: function(e) {
			if (!e) return !1;
			for (var t = [{
				node: this,
				other: e
			}]; t.length > 0;) {
				var n = t.pop(), r = n.node, i = n.other;
				if (r.nodeType !== i.nodeType) return !1;
				switch (r.nodeType) {
					case r.DOCUMENT_TYPE_NODE:
						if (r.name !== i.name || r.publicId !== i.publicId || r.systemId !== i.systemId) return !1;
						break;
					case r.ELEMENT_NODE:
						if (r.namespaceURI !== i.namespaceURI || r.prefix !== i.prefix || r.localName !== i.localName || r.attributes.length !== i.attributes.length) return !1;
						for (var a = 0; a < r.attributes.length; a++) {
							var o = r.attributes.item(a), s = i.getAttributeNodeNS(o.namespaceURI, o.localName);
							if (!s) return !1;
							t.push({
								node: o,
								other: s
							});
						}
						break;
					case r.ATTRIBUTE_NODE:
						if (r.namespaceURI !== i.namespaceURI || r.localName !== i.localName || r.value !== i.value) return !1;
						break;
					case r.PROCESSING_INSTRUCTION_NODE:
						if (r.target !== i.target || r.data !== i.data) return !1;
						break;
					case r.TEXT_NODE:
					case r.CDATA_SECTION_NODE:
					case r.COMMENT_NODE: if (r.data !== i.data) return !1;
				}
				if (r.childNodes.length !== i.childNodes.length) return !1;
				for (var a = r.childNodes.length - 1; a >= 0; a--) t.push({
					node: r.childNodes[a],
					other: i.childNodes[a]
				});
			}
			return !0;
		},
		isSameNode: function(e) {
			return this === e;
		},
		insertBefore: function(e, t) {
			return it(this, e, t);
		},
		replaceChild: function(e, t) {
			it(this, e, t, rt), t && this.removeChild(t);
		},
		removeChild: function(e) {
			return me(this, e);
		},
		appendChild: function(e) {
			return this.insertBefore(e, null);
		},
		hasChildNodes: function() {
			return this.firstChild != null;
		},
		cloneNode: function(e) {
			return sn(this.ownerDocument || this, this, e);
		},
		normalize: function() {
			R(this, null, { enter: function(e) {
				for (var t = e.firstChild; t;) {
					var n = t.nextSibling;
					if (n !== null && n.nodeType === E && t.nodeType === E) {
						for (var r = [], i = n; i !== null && i.nodeType === E;) r.push(i.data), i = i.nextSibling;
						for (var a = t.nextSibling; a !== i;) {
							var o = a.nextSibling;
							a.parentNode = null, a.previousSibling = null, a.nextSibling = null, a = o;
						}
						t.nextSibling = i, i === null ? e.lastChild = t : i.previousSibling = t, t.appendData(r.join("")), z(e.ownerDocument, e), t = i;
					} else t = n;
				}
				return !0;
			} });
		},
		isSupported: function(e, t) {
			return this.ownerDocument.implementation.hasFeature(e, t);
		},
		lookupPrefix: function(e) {
			for (var t = this; t;) {
				var n = t._nsMap;
				if (n) {
					for (var r in n) if (i(n, r) && n[r] === e) return r;
				}
				t = t.nodeType == T ? t.ownerDocument : t.parentNode;
			}
			return null;
		},
		lookupNamespaceURI: function(e) {
			for (var t = this; t;) {
				var n = t._nsMap;
				if (n && i(n, e)) return n[e];
				t = t.nodeType == T ? t.ownerDocument : t.parentNode;
			}
			return null;
		},
		isDefaultNamespace: function(e) {
			return this.lookupPrefix(e) == null;
		},
		compareDocumentPosition: function(e) {
			if (this === e) return 0;
			var t = e, n = this, r = null, i = null;
			if (t instanceof ot && (r = t, t = r.ownerElement), n instanceof ot && (i = n, n = i.ownerElement, r && t && n === t)) for (var a = 0, o; o = n.attributes[a]; a++) {
				if (o === r) return j.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + j.DOCUMENT_POSITION_PRECEDING;
				if (o === i) return j.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + j.DOCUMENT_POSITION_FOLLOWING;
			}
			if (!t || !n || n.ownerDocument !== t.ownerDocument) return j.DOCUMENT_POSITION_DISCONNECTED + j.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + (oe(n.ownerDocument) > oe(t.ownerDocument) ? j.DOCUMENT_POSITION_FOLLOWING : j.DOCUMENT_POSITION_PRECEDING);
			if (i && t === n) return j.DOCUMENT_POSITION_CONTAINS + j.DOCUMENT_POSITION_PRECEDING;
			if (r && t === n) return j.DOCUMENT_POSITION_CONTAINED_BY + j.DOCUMENT_POSITION_FOLLOWING;
			for (var s = [], c = t.parentNode; c;) {
				if (!i && c === n) return j.DOCUMENT_POSITION_CONTAINED_BY + j.DOCUMENT_POSITION_FOLLOWING;
				s.push(c), c = c.parentNode;
			}
			s.reverse();
			for (var l = [], u = n.parentNode; u;) {
				if (!r && u === t) return j.DOCUMENT_POSITION_CONTAINS + j.DOCUMENT_POSITION_PRECEDING;
				l.push(u), u = u.parentNode;
			}
			l.reverse();
			var d = ae(s, l);
			for (var f in d.childNodes) {
				var p = d.childNodes[f];
				if (p === n) return j.DOCUMENT_POSITION_FOLLOWING;
				if (p === t) return j.DOCUMENT_POSITION_PRECEDING;
				if (l.indexOf(p) >= 0) return j.DOCUMENT_POSITION_FOLLOWING;
				if (s.indexOf(p) >= 0) return j.DOCUMENT_POSITION_PRECEDING;
			}
			return 0;
		}
	}, x(C, I), x(C, I.prototype), x(j, I), x(j, I.prototype), R.STOP = Symbol("walkDOM.STOP"), R.ENTER = 0, R.EXIT = 1, fe.prototype = {
		implementation: null,
		nodeName: "#document",
		nodeType: re,
		doctype: null,
		documentElement: null,
		_inc: 1,
		insertBefore: function(e, t) {
			if (e.nodeType === k) {
				for (var n = e.firstChild; n;) {
					var r = n.nextSibling;
					this.insertBefore(n, t), n = r;
				}
				return e;
			}
			return it(this, e, t), e.ownerDocument = this, this.documentElement === null && e.nodeType === w && (this.documentElement = e), e;
		},
		removeChild: function(e) {
			var t = me(this, e);
			return t === this.documentElement && (this.documentElement = null), t;
		},
		replaceChild: function(e, t) {
			it(this, e, t, rt), e.ownerDocument = this, t && this.removeChild(t), ge(e) && (this.documentElement = e);
		},
		importNode: function(e, t) {
			return function(e, t, n) {
				var r;
				return R(t, null, { enter: function(t, i) {
					var a = t.cloneNode(!1);
					return a.ownerDocument = e, a.parentNode = null, i === null ? r = a : i.appendChild(a), t.nodeType === T || n ? a : null;
				} }), r;
			}(this, e, t);
		},
		getElementById: function(e) {
			var t = null;
			return de(this.documentElement, function(n) {
				if (n.nodeType == w && n.getAttribute("id") == e) return t = n, !0;
			}), t;
		},
		createElement: function(e) {
			var t = new at(u);
			t.ownerDocument = this, this.type === "html" && (e = e.toLowerCase()), r(this.contentType) && (t.namespaceURI = l.HTML), t.nodeName = e, t.tagName = e, t.localName = e, t.childNodes = new M();
			var n = t.attributes = new P();
			return n._ownerElement = t, t;
		},
		createDocumentFragment: function() {
			var e = new ht(u);
			return e.ownerDocument = this, e.childNodes = new M(), e;
		},
		createTextNode: function(e) {
			var t = new ct(u);
			return t.ownerDocument = this, t.childNodes = new M(), t.appendData(e), t;
		},
		createComment: function(e) {
			var t = new lt(u);
			return t.ownerDocument = this, t.childNodes = new M(), t.appendData(e), t;
		},
		createCDATASection: function(e) {
			if (e.indexOf("]]>") !== -1) throw new f(f.INVALID_CHARACTER_ERR, "data contains \"]]>\"");
			var t = new ut(u);
			return t.ownerDocument = this, t.childNodes = new M(), t.appendData(e), t;
		},
		createProcessingInstruction: function(e, t) {
			var n = new gt(u);
			return n.ownerDocument = this, n.childNodes = new M(), n.nodeName = n.target = e, n.nodeValue = n.data = t, n;
		},
		createAttribute: function(e) {
			if (!m.QName_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "invalid character in name \"" + e + "\"");
			return this.type === "html" && (e = e.toLowerCase()), this._createAttribute(e);
		},
		_createAttribute: function(e) {
			var t = new ot(u);
			return t.ownerDocument = this, t.childNodes = new M(), t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
		},
		createEntityReference: function(e) {
			if (!m.Name_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "not a valid xml name \"" + e + "\"");
			if (this.type === "html") throw new f("document is an html document", p.NotSupportedError);
			var t = new mt(u);
			return t.ownerDocument = this, t.childNodes = new M(), t.nodeName = e, t;
		},
		createElementNS: function(e, t) {
			var n = b(e, t), r = new at(u), i = r.attributes = new P();
			return r.childNodes = new M(), r.ownerDocument = this, r.nodeName = t, r.tagName = t, r.namespaceURI = n[0], r.prefix = n[1], r.localName = n[2], i._ownerElement = r, r;
		},
		createAttributeNS: function(e, t) {
			var n = b(e, t), r = new ot(u);
			return r.ownerDocument = this, r.childNodes = new M(), r.nodeName = t, r.name = t, r.specified = !0, r.namespaceURI = n[0], r.prefix = n[1], r.localName = n[2], r;
		}
	}, S(fe, I), at.prototype = {
		nodeType: w,
		attributes: null,
		getQualifiedName: function() {
			return this.prefix ? this.prefix + ":" + this.localName : this.localName;
		},
		_isInHTMLDocumentAndNamespace: function() {
			return this.ownerDocument.type === "html" && this.namespaceURI === l.HTML;
		},
		hasAttributes: function() {
			return !!(this.attributes && this.attributes.length);
		},
		hasAttribute: function(e) {
			return !!this.getAttributeNode(e);
		},
		getAttribute: function(e) {
			var t = this.getAttributeNode(e);
			return t ? t.value : null;
		},
		getAttributeNode: function(e) {
			return this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase()), this.attributes.getNamedItem(e);
		},
		setAttribute: function(e, t) {
			this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
			var n = this.getAttributeNode(e);
			n ? n.value = n.nodeValue = "" + t : (n = this.ownerDocument._createAttribute(e), n.value = n.nodeValue = "" + t, this.setAttributeNode(n));
		},
		removeAttribute: function(e) {
			var t = this.getAttributeNode(e);
			t && this.removeAttributeNode(t);
		},
		setAttributeNode: function(e) {
			return this.attributes.setNamedItem(e);
		},
		setAttributeNodeNS: function(e) {
			return this.attributes.setNamedItemNS(e);
		},
		removeAttributeNode: function(e) {
			return this.attributes.removeNamedItem(e.nodeName);
		},
		removeAttributeNS: function(e, t) {
			var n = this.getAttributeNodeNS(e, t);
			n && this.removeAttributeNode(n);
		},
		hasAttributeNS: function(e, t) {
			return this.getAttributeNodeNS(e, t) != null;
		},
		getAttributeNS: function(e, t) {
			var n = this.getAttributeNodeNS(e, t);
			return n ? n.value : null;
		},
		setAttributeNS: function(e, t, n) {
			var r = b(e, t)[2], i = this.getAttributeNodeNS(e, r);
			i ? i.value = i.nodeValue = "" + n : (i = this.ownerDocument.createAttributeNS(e, t), i.value = i.nodeValue = "" + n, this.setAttributeNode(i));
		},
		getAttributeNodeNS: function(e, t) {
			return this.attributes.getNamedItemNS(e, t);
		},
		getElementsByClassName: function(e) {
			var t = v(e);
			return new N(this, function(n) {
				var r = [];
				return t.length > 0 && de(n, function(i) {
					if (i !== n && i.nodeType === w) {
						var a = i.getAttribute("class");
						if (a) {
							var o = e === a;
							if (!o) {
								var s = v(a);
								o = t.every(function(e) {
									return function(t) {
										return e && e.indexOf(t) !== -1;
									};
								}(s));
							}
							o && r.push(i);
						}
					}
				}), r;
			});
		},
		getElementsByTagName: function(e) {
			var t = (this.nodeType === re ? this : this.ownerDocument).type === "html", n = e.toLowerCase();
			return new N(this, function(r) {
				var i = [];
				return de(r, function(a) {
					a !== r && a.nodeType === w && (e === "*" || a.getQualifiedName() === (t && a.namespaceURI === l.HTML ? n : e)) && i.push(a);
				}), i;
			});
		},
		getElementsByTagNameNS: function(e, t) {
			return new N(this, function(n) {
				var r = [];
				return de(n, function(i) {
					i === n || i.nodeType !== w || e !== "*" && i.namespaceURI !== e || t !== "*" && i.localName != t || r.push(i);
				}), r;
			});
		}
	}, fe.prototype.getElementsByClassName = at.prototype.getElementsByClassName, fe.prototype.getElementsByTagName = at.prototype.getElementsByTagName, fe.prototype.getElementsByTagNameNS = at.prototype.getElementsByTagNameNS, S(at, I), ot.prototype.nodeType = T, S(ot, I), st.prototype = {
		data: "",
		substringData: function(e, t) {
			return this.data.substring(e, e + t);
		},
		appendData: function(e) {
			e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
		},
		insertData: function(e, t) {
			this.replaceData(e, 0, t);
		},
		deleteData: function(e, t) {
			this.replaceData(e, t, "");
		},
		replaceData: function(e, t, n) {
			var r = this.data.substring(0, e), i = this.data.substring(e + t);
			n = r + n + i, this.nodeValue = this.data = n, this.length = n.length;
		}
	}, S(st, I), ct.prototype = {
		nodeName: "#text",
		nodeType: E,
		splitText: function(e) {
			var t = this.data, n = t.substring(e);
			t = t.substring(0, e), this.data = this.nodeValue = t, this.length = t.length;
			var r = this.ownerDocument.createTextNode(n);
			return this.parentNode && this.parentNode.insertBefore(r, this.nextSibling), r;
		}
	}, S(ct, st), lt.prototype = {
		nodeName: "#comment",
		nodeType: O
	}, S(lt, st), ut.prototype = {
		nodeName: "#cdata-section",
		nodeType: ee
	}, S(ut, ct), dt.prototype.nodeType = ie, S(dt, I), ft.prototype.nodeType = A, S(ft, I), pt.prototype.nodeType = ne, S(pt, I), mt.prototype.nodeType = te, S(mt, I), ht.prototype.nodeName = "#document-fragment", ht.prototype.nodeType = k, S(ht, I), gt.prototype.nodeType = D, S(gt, st), _t.prototype.serializeToString = function(e, t) {
		return B.call(e, t);
	}, I.prototype.toString = B;
	function B(e) {
		var t = typeof e == "function" ? {
			requireWellFormed: !1,
			splitCDATASections: !0,
			nodeFilter: e
		} : e == null ? {
			requireWellFormed: !1,
			splitCDATASections: !0,
			nodeFilter: null
		} : {
			requireWellFormed: !!e.requireWellFormed,
			splitCDATASections: e.splitCDATASections !== !1,
			nodeFilter: e.nodeFilter || null
		}, n = [], r = this.nodeType === re && this.documentElement || this, i = r.prefix, a = r.namespaceURI;
		if (a && i == null) {
			var i = r.lookupPrefix(a);
			if (i == null) var o = [{
				namespace: a,
				prefix: null
			}];
		}
		return on(this, n, o, t), n.join("");
	}
	function en(e, t, n) {
		var r = e.prefix || "", i = e.namespaceURI;
		if (!i || r === "xml" && i === l.XML || i === l.XMLNS) return !1;
		for (var a = n.length; a--;) {
			var o = n[a];
			if (o.prefix === r) return o.namespace !== i;
		}
		return !0;
	}
	function tn(e, t, n, r) {
		if (r && !m.QName_exact.test(t)) throw new f("The attribute name \"" + t + "\" is not a valid XML QName", p.InvalidStateError);
		e.push(" ", t, "=\"", n.replace(/[<>&"\t\n\r]/g, L), "\"");
	}
	function on(e, t, n, r) {
		n ||= [];
		var i = r.nodeFilter, a = r.requireWellFormed, c = r.splitCDATASections, u = (e.nodeType === re ? e : e.ownerDocument).type === "html";
		R(e, { ns: n }, {
			enter: function(e, n) {
				var d = n.ns;
				if (i) {
					if (e = i(e)) {
						if (typeof e == "string") return t.push(e), null;
					} else return null;
				}
				switch (e.nodeType) {
					case w:
						var h = e.attributes, g = h.length, _ = e.tagName, v = _;
						if (!u && !e.prefix && e.namespaceURI) {
							for (var y, b = 0; b < h.length; b++) if (h.item(b).name === "xmlns") {
								y = h.item(b).value;
								break;
							}
							if (!y) for (var x = d.length - 1; x >= 0; x--) {
								var S = d[x];
								if (S.prefix === "" && S.namespace === e.namespaceURI) {
									y = S.namespace;
									break;
								}
							}
							if (y !== e.namespaceURI) for (var x = d.length - 1; x >= 0; x--) {
								var S = d[x];
								if (S.namespace === e.namespaceURI) {
									S.prefix && (v = S.prefix + ":" + _);
									break;
								}
							}
						}
						if (a && !m.QName_exact.test(v)) throw new f("The element name \"" + v + "\" is not a valid XML QName", p.InvalidStateError);
						t.push("<", v);
						for (var C = d.slice(), ne = 0; ne < g; ne++) {
							var A = h.item(ne);
							A.prefix == "xmlns" ? C.push({
								prefix: A.localName,
								namespace: A.value
							}) : A.nodeName == "xmlns" && C.push({
								prefix: "",
								namespace: A.value
							});
						}
						for (var ne = 0; ne < g; ne++) {
							var A = h.item(ne);
							if (en(A, u, C)) {
								var j = A.prefix || "", ae = A.namespaceURI;
								tn(t, j ? "xmlns:" + j : "xmlns", ae, a), C.push({
									prefix: j,
									namespace: ae
								});
							}
							var oe = i ? i(A) : A;
							oe && (typeof oe == "string" ? t.push(oe) : tn(t, oe.name, oe.value, a));
						}
						if (_ === v && en(e, u, C)) {
							var M = e.prefix || "", ae = e.namespaceURI;
							tn(t, M ? "xmlns:" + M : "xmlns", ae, a), C.push({
								prefix: M,
								namespace: ae
							});
						}
						var N = !e.firstChild;
						if (N && (u || e.namespaceURI === l.HTML) && (N = s(_)), N) return t.push("/>"), null;
						if (t.push(">"), u && o(_)) {
							for (var se = e.firstChild; se;) se.data ? t.push(se.data) : on(se, t, C.slice(), r), se = se.nextSibling;
							return t.push("</", v, ">"), null;
						}
						return {
							ns: C,
							tag: v
						};
					case re:
					case k:
						if (a && e.nodeType === re && e.documentElement == null) throw new f("The Document has no documentElement", p.InvalidStateError);
						return { ns: d };
					case T: return tn(t, e.name, e.value, a), null;
					case E:
						if (a && m.InvalidChar.test(e.data)) throw new f("The Text node data contains characters outside the XML Char production", p.InvalidStateError);
						return t.push(e.data.replace(/[<&>]/g, L)), null;
					case ee:
						if (a && e.data.indexOf("]]>") !== -1) throw new f("The CDATASection data contains \"]]>\"", p.InvalidStateError);
						return c ? t.push(m.CDATA_START, e.data.replace(/]]>/g, "]]]]><![CDATA[>"), m.CDATA_END) : t.push(m.CDATA_START, e.data, m.CDATA_END), null;
					case O:
						if (a) {
							if (m.InvalidChar.test(e.data)) throw new f("The comment node data contains characters outside the XML Char production", p.InvalidStateError);
							if (e.data.indexOf("--") !== -1 || e.data[e.data.length - 1] === "-") throw new f("The comment node data contains \"--\" or ends with \"-\"", p.InvalidStateError);
						}
						return t.push(m.COMMENT_START, e.data, m.COMMENT_END), null;
					case ie:
						var P = e.publicId, ce = e.systemId;
						if (a) {
							if (!m.Name_exact.test(e.name)) throw new f("The doctype name \"" + e.name + "\" is not a valid XML Name", p.InvalidStateError);
							if (P && !m.PubidLiteral_match.test(P)) throw new f("DocumentType publicId is not a valid PubidLiteral", p.InvalidStateError);
							if (ce && ce !== "." && !m.SystemLiteral_match.test(ce)) throw new f("DocumentType systemId is not a valid SystemLiteral", p.InvalidStateError);
							if (e.internalSubset && e.internalSubset.indexOf("]>") !== -1) throw new f("DocumentType internalSubset contains \"]>\"", p.InvalidStateError);
						}
						return t.push(m.DOCTYPE_DECL_START, " ", e.name), P ? (t.push(" ", m.PUBLIC, " ", P), ce && ce !== "." && t.push(" ", ce)) : ce && ce !== "." && t.push(" ", m.SYSTEM, " ", ce), e.internalSubset && t.push(" [", e.internalSubset, "]"), t.push(">"), null;
					case D:
						if (a) {
							if (!m.NCName_exact.test(e.target) || e.target.toLowerCase() === "xml") throw new f("The processing instruction target \"" + e.target + "\" is not a valid XML NCName or is reserved", p.InvalidStateError);
							if (m.InvalidChar.test(e.data)) throw new f("The ProcessingInstruction data contains characters outside the XML Char production", p.InvalidStateError);
							if (e.data.indexOf("?>") !== -1) throw new f("The ProcessingInstruction data contains \"?>\"", p.InvalidStateError);
						}
						return t.push("<?", e.target, " ", e.data, "?>"), null;
					case te:
						if (a && !m.Name_exact.test(e.nodeName)) throw new f("The entity reference name \"" + e.nodeName + "\" is not a valid XML Name", p.InvalidStateError);
						return t.push("&", e.nodeName, ";"), null;
					default: return t.push("??", e.nodeName), null;
				}
			},
			exit: function(e, n) {
				n && n.tag && t.push("</", n.tag, ">");
			}
		});
	}
	function sn(e, t, n) {
		var r;
		return R(t, null, { enter: function(t, a) {
			var o = new t.constructor(u);
			for (var s in t) if (i(t, s)) {
				var c = t[s];
				typeof c != "object" && c != o[s] && (o[s] = c);
			}
			t.childNodes && (o.childNodes = new M()), o.ownerDocument = e;
			var l = n;
			switch (o.nodeType) {
				case w:
					var d = t.attributes, f = o.attributes = new P(), p = d.length;
					f._ownerElement = o;
					for (var m = 0; m < p; m++) o.setAttributeNode(sn(e, d.item(m), !0));
					break;
				case T: l = !0;
			}
			return a === null ? r = o : a.appendChild(o), l ? o : null;
		} }), r;
	}
	function cn(e, t, n) {
		e[t] = n;
	}
	function ln(e) {
		for (var t = [], n = e.firstChild; n;) n.nodeType === w && t.push(n), n = n.nextSibling;
		return t;
	}
	try {
		Object.defineProperty && (Object.defineProperty(N.prototype, "length", { get: function() {
			return se(this), this.$$length;
		} }), Object.defineProperty(I.prototype, "textContent", {
			get: function() {
				if (this.nodeType === w || this.nodeType === k) {
					var e = [];
					return R(this, null, { enter: function(t) {
						if (t.nodeType === w || t.nodeType === k) return !0;
						if (t.nodeType === D || t.nodeType === O) return null;
						e.push(t.nodeValue);
					} }), e.join("");
				}
				return this.nodeValue;
			},
			set: function(e) {
				switch (this.nodeType) {
					case w:
					case k:
						for (; this.firstChild;) this.removeChild(this.firstChild);
						(e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
						break;
					default: this.data = e, this.value = e, this.nodeValue = e;
				}
			}
		}), Object.defineProperty(st.prototype, "data", {
			get: function() {
				return this._data == null ? "" : this._data;
			},
			set: function(e) {
				this._data = e, this.length = typeof e == "string" ? e.length : 0;
			}
		}), Object.defineProperty(st.prototype, "nodeValue", {
			get: function() {
				return this.data;
			},
			set: function(e) {
				this.data = e;
			},
			enumerable: !0,
			configurable: !0
		}), Object.defineProperty(at.prototype, "children", { get: function() {
			return new N(this, ln);
		} }), Object.defineProperty(fe.prototype, "children", { get: function() {
			return new N(this, ln);
		} }), Object.defineProperty(ht.prototype, "children", { get: function() {
			return new N(this, ln);
		} }), cn = function(e, t, n) {
			e["$$" + t] = n;
		});
	} catch {}
	e._updateLiveList = se, e.Attr = ot, e.CDATASection = ut, e.CharacterData = st, e.Comment = lt, e.Document = fe, e.DocumentFragment = ht, e.DocumentType = dt, e.DOMImplementation = ue, e.Element = at, e.Entity = pt, e.EntityReference = mt, e.LiveNodeList = N, e.NamedNodeMap = P, e.Node = I, e.NodeList = M, e.Notation = ft, e.Text = ct, e.ProcessingInstruction = gt, e.walkDOM = R, e.XMLSerializer = _t;
})), 
// node_modules/@xmldom/xmldom/lib/entities.js
sn = /* @__PURE__ */ e(((e) => {
	var t = nn().freeze;
	e.XML_ENTITIES = t({
		amp: "&",
		apos: "'",
		gt: ">",
		lt: "<",
		quot: "\""
	}), e.HTML_ENTITIES = t({
		Aacute: "Á",
		aacute: "á",
		Abreve: "Ă",
		abreve: "ă",
		ac: "∾",
		acd: "∿",
		acE: "∾̳",
		Acirc: "Â",
		acirc: "â",
		acute: "´",
		Acy: "А",
		acy: "а",
		AElig: "Æ",
		aelig: "æ",
		af: "⁡",
		Afr: "𝔄",
		afr: "𝔞",
		Agrave: "À",
		agrave: "à",
		alefsym: "ℵ",
		aleph: "ℵ",
		Alpha: "Α",
		alpha: "α",
		Amacr: "Ā",
		amacr: "ā",
		amalg: "⨿",
		AMP: "&",
		amp: "&",
		And: "⩓",
		and: "∧",
		andand: "⩕",
		andd: "⩜",
		andslope: "⩘",
		andv: "⩚",
		ang: "∠",
		ange: "⦤",
		angle: "∠",
		angmsd: "∡",
		angmsdaa: "⦨",
		angmsdab: "⦩",
		angmsdac: "⦪",
		angmsdad: "⦫",
		angmsdae: "⦬",
		angmsdaf: "⦭",
		angmsdag: "⦮",
		angmsdah: "⦯",
		angrt: "∟",
		angrtvb: "⊾",
		angrtvbd: "⦝",
		angsph: "∢",
		angst: "Å",
		angzarr: "⍼",
		Aogon: "Ą",
		aogon: "ą",
		Aopf: "𝔸",
		aopf: "𝕒",
		ap: "≈",
		apacir: "⩯",
		apE: "⩰",
		ape: "≊",
		apid: "≋",
		apos: "'",
		ApplyFunction: "⁡",
		approx: "≈",
		approxeq: "≊",
		Aring: "Å",
		aring: "å",
		Ascr: "𝒜",
		ascr: "𝒶",
		Assign: "≔",
		ast: "*",
		asymp: "≈",
		asympeq: "≍",
		Atilde: "Ã",
		atilde: "ã",
		Auml: "Ä",
		auml: "ä",
		awconint: "∳",
		awint: "⨑",
		backcong: "≌",
		backepsilon: "϶",
		backprime: "‵",
		backsim: "∽",
		backsimeq: "⋍",
		Backslash: "∖",
		Barv: "⫧",
		barvee: "⊽",
		Barwed: "⌆",
		barwed: "⌅",
		barwedge: "⌅",
		bbrk: "⎵",
		bbrktbrk: "⎶",
		bcong: "≌",
		Bcy: "Б",
		bcy: "б",
		bdquo: "„",
		becaus: "∵",
		Because: "∵",
		because: "∵",
		bemptyv: "⦰",
		bepsi: "϶",
		bernou: "ℬ",
		Bernoullis: "ℬ",
		Beta: "Β",
		beta: "β",
		beth: "ℶ",
		between: "≬",
		Bfr: "𝔅",
		bfr: "𝔟",
		bigcap: "⋂",
		bigcirc: "◯",
		bigcup: "⋃",
		bigodot: "⨀",
		bigoplus: "⨁",
		bigotimes: "⨂",
		bigsqcup: "⨆",
		bigstar: "★",
		bigtriangledown: "▽",
		bigtriangleup: "△",
		biguplus: "⨄",
		bigvee: "⋁",
		bigwedge: "⋀",
		bkarow: "⤍",
		blacklozenge: "⧫",
		blacksquare: "▪",
		blacktriangle: "▴",
		blacktriangledown: "▾",
		blacktriangleleft: "◂",
		blacktriangleright: "▸",
		blank: "␣",
		blk12: "▒",
		blk14: "░",
		blk34: "▓",
		block: "█",
		bne: "=⃥",
		bnequiv: "≡⃥",
		bNot: "⫭",
		bnot: "⌐",
		Bopf: "𝔹",
		bopf: "𝕓",
		bot: "⊥",
		bottom: "⊥",
		bowtie: "⋈",
		boxbox: "⧉",
		boxDL: "╗",
		boxDl: "╖",
		boxdL: "╕",
		boxdl: "┐",
		boxDR: "╔",
		boxDr: "╓",
		boxdR: "╒",
		boxdr: "┌",
		boxH: "═",
		boxh: "─",
		boxHD: "╦",
		boxHd: "╤",
		boxhD: "╥",
		boxhd: "┬",
		boxHU: "╩",
		boxHu: "╧",
		boxhU: "╨",
		boxhu: "┴",
		boxminus: "⊟",
		boxplus: "⊞",
		boxtimes: "⊠",
		boxUL: "╝",
		boxUl: "╜",
		boxuL: "╛",
		boxul: "┘",
		boxUR: "╚",
		boxUr: "╙",
		boxuR: "╘",
		boxur: "└",
		boxV: "║",
		boxv: "│",
		boxVH: "╬",
		boxVh: "╫",
		boxvH: "╪",
		boxvh: "┼",
		boxVL: "╣",
		boxVl: "╢",
		boxvL: "╡",
		boxvl: "┤",
		boxVR: "╠",
		boxVr: "╟",
		boxvR: "╞",
		boxvr: "├",
		bprime: "‵",
		Breve: "˘",
		breve: "˘",
		brvbar: "¦",
		Bscr: "ℬ",
		bscr: "𝒷",
		bsemi: "⁏",
		bsim: "∽",
		bsime: "⋍",
		bsol: "\\",
		bsolb: "⧅",
		bsolhsub: "⟈",
		bull: "•",
		bullet: "•",
		bump: "≎",
		bumpE: "⪮",
		bumpe: "≏",
		Bumpeq: "≎",
		bumpeq: "≏",
		Cacute: "Ć",
		cacute: "ć",
		Cap: "⋒",
		cap: "∩",
		capand: "⩄",
		capbrcup: "⩉",
		capcap: "⩋",
		capcup: "⩇",
		capdot: "⩀",
		CapitalDifferentialD: "ⅅ",
		caps: "∩︀",
		caret: "⁁",
		caron: "ˇ",
		Cayleys: "ℭ",
		ccaps: "⩍",
		Ccaron: "Č",
		ccaron: "č",
		Ccedil: "Ç",
		ccedil: "ç",
		Ccirc: "Ĉ",
		ccirc: "ĉ",
		Cconint: "∰",
		ccups: "⩌",
		ccupssm: "⩐",
		Cdot: "Ċ",
		cdot: "ċ",
		cedil: "¸",
		Cedilla: "¸",
		cemptyv: "⦲",
		cent: "¢",
		CenterDot: "·",
		centerdot: "·",
		Cfr: "ℭ",
		cfr: "𝔠",
		CHcy: "Ч",
		chcy: "ч",
		check: "✓",
		checkmark: "✓",
		Chi: "Χ",
		chi: "χ",
		cir: "○",
		circ: "ˆ",
		circeq: "≗",
		circlearrowleft: "↺",
		circlearrowright: "↻",
		circledast: "⊛",
		circledcirc: "⊚",
		circleddash: "⊝",
		CircleDot: "⊙",
		circledR: "®",
		circledS: "Ⓢ",
		CircleMinus: "⊖",
		CirclePlus: "⊕",
		CircleTimes: "⊗",
		cirE: "⧃",
		cire: "≗",
		cirfnint: "⨐",
		cirmid: "⫯",
		cirscir: "⧂",
		ClockwiseContourIntegral: "∲",
		CloseCurlyDoubleQuote: "”",
		CloseCurlyQuote: "’",
		clubs: "♣",
		clubsuit: "♣",
		Colon: "∷",
		colon: ":",
		Colone: "⩴",
		colone: "≔",
		coloneq: "≔",
		comma: ",",
		commat: "@",
		comp: "∁",
		compfn: "∘",
		complement: "∁",
		complexes: "ℂ",
		cong: "≅",
		congdot: "⩭",
		Congruent: "≡",
		Conint: "∯",
		conint: "∮",
		ContourIntegral: "∮",
		Copf: "ℂ",
		copf: "𝕔",
		coprod: "∐",
		Coproduct: "∐",
		COPY: "©",
		copy: "©",
		copysr: "℗",
		CounterClockwiseContourIntegral: "∳",
		crarr: "↵",
		Cross: "⨯",
		cross: "✗",
		Cscr: "𝒞",
		cscr: "𝒸",
		csub: "⫏",
		csube: "⫑",
		csup: "⫐",
		csupe: "⫒",
		ctdot: "⋯",
		cudarrl: "⤸",
		cudarrr: "⤵",
		cuepr: "⋞",
		cuesc: "⋟",
		cularr: "↶",
		cularrp: "⤽",
		Cup: "⋓",
		cup: "∪",
		cupbrcap: "⩈",
		CupCap: "≍",
		cupcap: "⩆",
		cupcup: "⩊",
		cupdot: "⊍",
		cupor: "⩅",
		cups: "∪︀",
		curarr: "↷",
		curarrm: "⤼",
		curlyeqprec: "⋞",
		curlyeqsucc: "⋟",
		curlyvee: "⋎",
		curlywedge: "⋏",
		curren: "¤",
		curvearrowleft: "↶",
		curvearrowright: "↷",
		cuvee: "⋎",
		cuwed: "⋏",
		cwconint: "∲",
		cwint: "∱",
		cylcty: "⌭",
		Dagger: "‡",
		dagger: "†",
		daleth: "ℸ",
		Darr: "↡",
		dArr: "⇓",
		darr: "↓",
		dash: "‐",
		Dashv: "⫤",
		dashv: "⊣",
		dbkarow: "⤏",
		dblac: "˝",
		Dcaron: "Ď",
		dcaron: "ď",
		Dcy: "Д",
		dcy: "д",
		DD: "ⅅ",
		dd: "ⅆ",
		ddagger: "‡",
		ddarr: "⇊",
		DDotrahd: "⤑",
		ddotseq: "⩷",
		deg: "°",
		Del: "∇",
		Delta: "Δ",
		delta: "δ",
		demptyv: "⦱",
		dfisht: "⥿",
		Dfr: "𝔇",
		dfr: "𝔡",
		dHar: "⥥",
		dharl: "⇃",
		dharr: "⇂",
		DiacriticalAcute: "´",
		DiacriticalDot: "˙",
		DiacriticalDoubleAcute: "˝",
		DiacriticalGrave: "`",
		DiacriticalTilde: "˜",
		diam: "⋄",
		Diamond: "⋄",
		diamond: "⋄",
		diamondsuit: "♦",
		diams: "♦",
		die: "¨",
		DifferentialD: "ⅆ",
		digamma: "ϝ",
		disin: "⋲",
		div: "÷",
		divide: "÷",
		divideontimes: "⋇",
		divonx: "⋇",
		DJcy: "Ђ",
		djcy: "ђ",
		dlcorn: "⌞",
		dlcrop: "⌍",
		dollar: "$",
		Dopf: "𝔻",
		dopf: "𝕕",
		Dot: "¨",
		dot: "˙",
		DotDot: "⃜",
		doteq: "≐",
		doteqdot: "≑",
		DotEqual: "≐",
		dotminus: "∸",
		dotplus: "∔",
		dotsquare: "⊡",
		doublebarwedge: "⌆",
		DoubleContourIntegral: "∯",
		DoubleDot: "¨",
		DoubleDownArrow: "⇓",
		DoubleLeftArrow: "⇐",
		DoubleLeftRightArrow: "⇔",
		DoubleLeftTee: "⫤",
		DoubleLongLeftArrow: "⟸",
		DoubleLongLeftRightArrow: "⟺",
		DoubleLongRightArrow: "⟹",
		DoubleRightArrow: "⇒",
		DoubleRightTee: "⊨",
		DoubleUpArrow: "⇑",
		DoubleUpDownArrow: "⇕",
		DoubleVerticalBar: "∥",
		DownArrow: "↓",
		Downarrow: "⇓",
		downarrow: "↓",
		DownArrowBar: "⤓",
		DownArrowUpArrow: "⇵",
		DownBreve: "̑",
		downdownarrows: "⇊",
		downharpoonleft: "⇃",
		downharpoonright: "⇂",
		DownLeftRightVector: "⥐",
		DownLeftTeeVector: "⥞",
		DownLeftVector: "↽",
		DownLeftVectorBar: "⥖",
		DownRightTeeVector: "⥟",
		DownRightVector: "⇁",
		DownRightVectorBar: "⥗",
		DownTee: "⊤",
		DownTeeArrow: "↧",
		drbkarow: "⤐",
		drcorn: "⌟",
		drcrop: "⌌",
		Dscr: "𝒟",
		dscr: "𝒹",
		DScy: "Ѕ",
		dscy: "ѕ",
		dsol: "⧶",
		Dstrok: "Đ",
		dstrok: "đ",
		dtdot: "⋱",
		dtri: "▿",
		dtrif: "▾",
		duarr: "⇵",
		duhar: "⥯",
		dwangle: "⦦",
		DZcy: "Џ",
		dzcy: "џ",
		dzigrarr: "⟿",
		Eacute: "É",
		eacute: "é",
		easter: "⩮",
		Ecaron: "Ě",
		ecaron: "ě",
		ecir: "≖",
		Ecirc: "Ê",
		ecirc: "ê",
		ecolon: "≕",
		Ecy: "Э",
		ecy: "э",
		eDDot: "⩷",
		Edot: "Ė",
		eDot: "≑",
		edot: "ė",
		ee: "ⅇ",
		efDot: "≒",
		Efr: "𝔈",
		efr: "𝔢",
		eg: "⪚",
		Egrave: "È",
		egrave: "è",
		egs: "⪖",
		egsdot: "⪘",
		el: "⪙",
		Element: "∈",
		elinters: "⏧",
		ell: "ℓ",
		els: "⪕",
		elsdot: "⪗",
		Emacr: "Ē",
		emacr: "ē",
		empty: "∅",
		emptyset: "∅",
		EmptySmallSquare: "◻",
		emptyv: "∅",
		EmptyVerySmallSquare: "▫",
		emsp: " ",
		emsp13: " ",
		emsp14: " ",
		ENG: "Ŋ",
		eng: "ŋ",
		ensp: " ",
		Eogon: "Ę",
		eogon: "ę",
		Eopf: "𝔼",
		eopf: "𝕖",
		epar: "⋕",
		eparsl: "⧣",
		eplus: "⩱",
		epsi: "ε",
		Epsilon: "Ε",
		epsilon: "ε",
		epsiv: "ϵ",
		eqcirc: "≖",
		eqcolon: "≕",
		eqsim: "≂",
		eqslantgtr: "⪖",
		eqslantless: "⪕",
		Equal: "⩵",
		equals: "=",
		EqualTilde: "≂",
		equest: "≟",
		Equilibrium: "⇌",
		equiv: "≡",
		equivDD: "⩸",
		eqvparsl: "⧥",
		erarr: "⥱",
		erDot: "≓",
		Escr: "ℰ",
		escr: "ℯ",
		esdot: "≐",
		Esim: "⩳",
		esim: "≂",
		Eta: "Η",
		eta: "η",
		ETH: "Ð",
		eth: "ð",
		Euml: "Ë",
		euml: "ë",
		euro: "€",
		excl: "!",
		exist: "∃",
		Exists: "∃",
		expectation: "ℰ",
		ExponentialE: "ⅇ",
		exponentiale: "ⅇ",
		fallingdotseq: "≒",
		Fcy: "Ф",
		fcy: "ф",
		female: "♀",
		ffilig: "ﬃ",
		fflig: "ﬀ",
		ffllig: "ﬄ",
		Ffr: "𝔉",
		ffr: "𝔣",
		filig: "ﬁ",
		FilledSmallSquare: "◼",
		FilledVerySmallSquare: "▪",
		fjlig: "fj",
		flat: "♭",
		fllig: "ﬂ",
		fltns: "▱",
		fnof: "ƒ",
		Fopf: "𝔽",
		fopf: "𝕗",
		ForAll: "∀",
		forall: "∀",
		fork: "⋔",
		forkv: "⫙",
		Fouriertrf: "ℱ",
		fpartint: "⨍",
		frac12: "½",
		frac13: "⅓",
		frac14: "¼",
		frac15: "⅕",
		frac16: "⅙",
		frac18: "⅛",
		frac23: "⅔",
		frac25: "⅖",
		frac34: "¾",
		frac35: "⅗",
		frac38: "⅜",
		frac45: "⅘",
		frac56: "⅚",
		frac58: "⅝",
		frac78: "⅞",
		frasl: "⁄",
		frown: "⌢",
		Fscr: "ℱ",
		fscr: "𝒻",
		gacute: "ǵ",
		Gamma: "Γ",
		gamma: "γ",
		Gammad: "Ϝ",
		gammad: "ϝ",
		gap: "⪆",
		Gbreve: "Ğ",
		gbreve: "ğ",
		Gcedil: "Ģ",
		Gcirc: "Ĝ",
		gcirc: "ĝ",
		Gcy: "Г",
		gcy: "г",
		Gdot: "Ġ",
		gdot: "ġ",
		gE: "≧",
		ge: "≥",
		gEl: "⪌",
		gel: "⋛",
		geq: "≥",
		geqq: "≧",
		geqslant: "⩾",
		ges: "⩾",
		gescc: "⪩",
		gesdot: "⪀",
		gesdoto: "⪂",
		gesdotol: "⪄",
		gesl: "⋛︀",
		gesles: "⪔",
		Gfr: "𝔊",
		gfr: "𝔤",
		Gg: "⋙",
		gg: "≫",
		ggg: "⋙",
		gimel: "ℷ",
		GJcy: "Ѓ",
		gjcy: "ѓ",
		gl: "≷",
		gla: "⪥",
		glE: "⪒",
		glj: "⪤",
		gnap: "⪊",
		gnapprox: "⪊",
		gnE: "≩",
		gne: "⪈",
		gneq: "⪈",
		gneqq: "≩",
		gnsim: "⋧",
		Gopf: "𝔾",
		gopf: "𝕘",
		grave: "`",
		GreaterEqual: "≥",
		GreaterEqualLess: "⋛",
		GreaterFullEqual: "≧",
		GreaterGreater: "⪢",
		GreaterLess: "≷",
		GreaterSlantEqual: "⩾",
		GreaterTilde: "≳",
		Gscr: "𝒢",
		gscr: "ℊ",
		gsim: "≳",
		gsime: "⪎",
		gsiml: "⪐",
		Gt: "≫",
		GT: ">",
		gt: ">",
		gtcc: "⪧",
		gtcir: "⩺",
		gtdot: "⋗",
		gtlPar: "⦕",
		gtquest: "⩼",
		gtrapprox: "⪆",
		gtrarr: "⥸",
		gtrdot: "⋗",
		gtreqless: "⋛",
		gtreqqless: "⪌",
		gtrless: "≷",
		gtrsim: "≳",
		gvertneqq: "≩︀",
		gvnE: "≩︀",
		Hacek: "ˇ",
		hairsp: " ",
		half: "½",
		hamilt: "ℋ",
		HARDcy: "Ъ",
		hardcy: "ъ",
		hArr: "⇔",
		harr: "↔",
		harrcir: "⥈",
		harrw: "↭",
		Hat: "^",
		hbar: "ℏ",
		Hcirc: "Ĥ",
		hcirc: "ĥ",
		hearts: "♥",
		heartsuit: "♥",
		hellip: "…",
		hercon: "⊹",
		Hfr: "ℌ",
		hfr: "𝔥",
		HilbertSpace: "ℋ",
		hksearow: "⤥",
		hkswarow: "⤦",
		hoarr: "⇿",
		homtht: "∻",
		hookleftarrow: "↩",
		hookrightarrow: "↪",
		Hopf: "ℍ",
		hopf: "𝕙",
		horbar: "―",
		HorizontalLine: "─",
		Hscr: "ℋ",
		hscr: "𝒽",
		hslash: "ℏ",
		Hstrok: "Ħ",
		hstrok: "ħ",
		HumpDownHump: "≎",
		HumpEqual: "≏",
		hybull: "⁃",
		hyphen: "‐",
		Iacute: "Í",
		iacute: "í",
		ic: "⁣",
		Icirc: "Î",
		icirc: "î",
		Icy: "И",
		icy: "и",
		Idot: "İ",
		IEcy: "Е",
		iecy: "е",
		iexcl: "¡",
		iff: "⇔",
		Ifr: "ℑ",
		ifr: "𝔦",
		Igrave: "Ì",
		igrave: "ì",
		ii: "ⅈ",
		iiiint: "⨌",
		iiint: "∭",
		iinfin: "⧜",
		iiota: "℩",
		IJlig: "Ĳ",
		ijlig: "ĳ",
		Im: "ℑ",
		Imacr: "Ī",
		imacr: "ī",
		image: "ℑ",
		ImaginaryI: "ⅈ",
		imagline: "ℐ",
		imagpart: "ℑ",
		imath: "ı",
		imof: "⊷",
		imped: "Ƶ",
		Implies: "⇒",
		in: "∈",
		incare: "℅",
		infin: "∞",
		infintie: "⧝",
		inodot: "ı",
		Int: "∬",
		int: "∫",
		intcal: "⊺",
		integers: "ℤ",
		Integral: "∫",
		intercal: "⊺",
		Intersection: "⋂",
		intlarhk: "⨗",
		intprod: "⨼",
		InvisibleComma: "⁣",
		InvisibleTimes: "⁢",
		IOcy: "Ё",
		iocy: "ё",
		Iogon: "Į",
		iogon: "į",
		Iopf: "𝕀",
		iopf: "𝕚",
		Iota: "Ι",
		iota: "ι",
		iprod: "⨼",
		iquest: "¿",
		Iscr: "ℐ",
		iscr: "𝒾",
		isin: "∈",
		isindot: "⋵",
		isinE: "⋹",
		isins: "⋴",
		isinsv: "⋳",
		isinv: "∈",
		it: "⁢",
		Itilde: "Ĩ",
		itilde: "ĩ",
		Iukcy: "І",
		iukcy: "і",
		Iuml: "Ï",
		iuml: "ï",
		Jcirc: "Ĵ",
		jcirc: "ĵ",
		Jcy: "Й",
		jcy: "й",
		Jfr: "𝔍",
		jfr: "𝔧",
		jmath: "ȷ",
		Jopf: "𝕁",
		jopf: "𝕛",
		Jscr: "𝒥",
		jscr: "𝒿",
		Jsercy: "Ј",
		jsercy: "ј",
		Jukcy: "Є",
		jukcy: "є",
		Kappa: "Κ",
		kappa: "κ",
		kappav: "ϰ",
		Kcedil: "Ķ",
		kcedil: "ķ",
		Kcy: "К",
		kcy: "к",
		Kfr: "𝔎",
		kfr: "𝔨",
		kgreen: "ĸ",
		KHcy: "Х",
		khcy: "х",
		KJcy: "Ќ",
		kjcy: "ќ",
		Kopf: "𝕂",
		kopf: "𝕜",
		Kscr: "𝒦",
		kscr: "𝓀",
		lAarr: "⇚",
		Lacute: "Ĺ",
		lacute: "ĺ",
		laemptyv: "⦴",
		lagran: "ℒ",
		Lambda: "Λ",
		lambda: "λ",
		Lang: "⟪",
		lang: "⟨",
		langd: "⦑",
		langle: "⟨",
		lap: "⪅",
		Laplacetrf: "ℒ",
		laquo: "«",
		Larr: "↞",
		lArr: "⇐",
		larr: "←",
		larrb: "⇤",
		larrbfs: "⤟",
		larrfs: "⤝",
		larrhk: "↩",
		larrlp: "↫",
		larrpl: "⤹",
		larrsim: "⥳",
		larrtl: "↢",
		lat: "⪫",
		lAtail: "⤛",
		latail: "⤙",
		late: "⪭",
		lates: "⪭︀",
		lBarr: "⤎",
		lbarr: "⤌",
		lbbrk: "❲",
		lbrace: "{",
		lbrack: "[",
		lbrke: "⦋",
		lbrksld: "⦏",
		lbrkslu: "⦍",
		Lcaron: "Ľ",
		lcaron: "ľ",
		Lcedil: "Ļ",
		lcedil: "ļ",
		lceil: "⌈",
		lcub: "{",
		Lcy: "Л",
		lcy: "л",
		ldca: "⤶",
		ldquo: "“",
		ldquor: "„",
		ldrdhar: "⥧",
		ldrushar: "⥋",
		ldsh: "↲",
		lE: "≦",
		le: "≤",
		LeftAngleBracket: "⟨",
		LeftArrow: "←",
		Leftarrow: "⇐",
		leftarrow: "←",
		LeftArrowBar: "⇤",
		LeftArrowRightArrow: "⇆",
		leftarrowtail: "↢",
		LeftCeiling: "⌈",
		LeftDoubleBracket: "⟦",
		LeftDownTeeVector: "⥡",
		LeftDownVector: "⇃",
		LeftDownVectorBar: "⥙",
		LeftFloor: "⌊",
		leftharpoondown: "↽",
		leftharpoonup: "↼",
		leftleftarrows: "⇇",
		LeftRightArrow: "↔",
		Leftrightarrow: "⇔",
		leftrightarrow: "↔",
		leftrightarrows: "⇆",
		leftrightharpoons: "⇋",
		leftrightsquigarrow: "↭",
		LeftRightVector: "⥎",
		LeftTee: "⊣",
		LeftTeeArrow: "↤",
		LeftTeeVector: "⥚",
		leftthreetimes: "⋋",
		LeftTriangle: "⊲",
		LeftTriangleBar: "⧏",
		LeftTriangleEqual: "⊴",
		LeftUpDownVector: "⥑",
		LeftUpTeeVector: "⥠",
		LeftUpVector: "↿",
		LeftUpVectorBar: "⥘",
		LeftVector: "↼",
		LeftVectorBar: "⥒",
		lEg: "⪋",
		leg: "⋚",
		leq: "≤",
		leqq: "≦",
		leqslant: "⩽",
		les: "⩽",
		lescc: "⪨",
		lesdot: "⩿",
		lesdoto: "⪁",
		lesdotor: "⪃",
		lesg: "⋚︀",
		lesges: "⪓",
		lessapprox: "⪅",
		lessdot: "⋖",
		lesseqgtr: "⋚",
		lesseqqgtr: "⪋",
		LessEqualGreater: "⋚",
		LessFullEqual: "≦",
		LessGreater: "≶",
		lessgtr: "≶",
		LessLess: "⪡",
		lesssim: "≲",
		LessSlantEqual: "⩽",
		LessTilde: "≲",
		lfisht: "⥼",
		lfloor: "⌊",
		Lfr: "𝔏",
		lfr: "𝔩",
		lg: "≶",
		lgE: "⪑",
		lHar: "⥢",
		lhard: "↽",
		lharu: "↼",
		lharul: "⥪",
		lhblk: "▄",
		LJcy: "Љ",
		ljcy: "љ",
		Ll: "⋘",
		ll: "≪",
		llarr: "⇇",
		llcorner: "⌞",
		Lleftarrow: "⇚",
		llhard: "⥫",
		lltri: "◺",
		Lmidot: "Ŀ",
		lmidot: "ŀ",
		lmoust: "⎰",
		lmoustache: "⎰",
		lnap: "⪉",
		lnapprox: "⪉",
		lnE: "≨",
		lne: "⪇",
		lneq: "⪇",
		lneqq: "≨",
		lnsim: "⋦",
		loang: "⟬",
		loarr: "⇽",
		lobrk: "⟦",
		LongLeftArrow: "⟵",
		Longleftarrow: "⟸",
		longleftarrow: "⟵",
		LongLeftRightArrow: "⟷",
		Longleftrightarrow: "⟺",
		longleftrightarrow: "⟷",
		longmapsto: "⟼",
		LongRightArrow: "⟶",
		Longrightarrow: "⟹",
		longrightarrow: "⟶",
		looparrowleft: "↫",
		looparrowright: "↬",
		lopar: "⦅",
		Lopf: "𝕃",
		lopf: "𝕝",
		loplus: "⨭",
		lotimes: "⨴",
		lowast: "∗",
		lowbar: "_",
		LowerLeftArrow: "↙",
		LowerRightArrow: "↘",
		loz: "◊",
		lozenge: "◊",
		lozf: "⧫",
		lpar: "(",
		lparlt: "⦓",
		lrarr: "⇆",
		lrcorner: "⌟",
		lrhar: "⇋",
		lrhard: "⥭",
		lrm: "‎",
		lrtri: "⊿",
		lsaquo: "‹",
		Lscr: "ℒ",
		lscr: "𝓁",
		Lsh: "↰",
		lsh: "↰",
		lsim: "≲",
		lsime: "⪍",
		lsimg: "⪏",
		lsqb: "[",
		lsquo: "‘",
		lsquor: "‚",
		Lstrok: "Ł",
		lstrok: "ł",
		Lt: "≪",
		LT: "<",
		lt: "<",
		ltcc: "⪦",
		ltcir: "⩹",
		ltdot: "⋖",
		lthree: "⋋",
		ltimes: "⋉",
		ltlarr: "⥶",
		ltquest: "⩻",
		ltri: "◃",
		ltrie: "⊴",
		ltrif: "◂",
		ltrPar: "⦖",
		lurdshar: "⥊",
		luruhar: "⥦",
		lvertneqq: "≨︀",
		lvnE: "≨︀",
		macr: "¯",
		male: "♂",
		malt: "✠",
		maltese: "✠",
		Map: "⤅",
		map: "↦",
		mapsto: "↦",
		mapstodown: "↧",
		mapstoleft: "↤",
		mapstoup: "↥",
		marker: "▮",
		mcomma: "⨩",
		Mcy: "М",
		mcy: "м",
		mdash: "—",
		mDDot: "∺",
		measuredangle: "∡",
		MediumSpace: " ",
		Mellintrf: "ℳ",
		Mfr: "𝔐",
		mfr: "𝔪",
		mho: "℧",
		micro: "µ",
		mid: "∣",
		midast: "*",
		midcir: "⫰",
		middot: "·",
		minus: "−",
		minusb: "⊟",
		minusd: "∸",
		minusdu: "⨪",
		MinusPlus: "∓",
		mlcp: "⫛",
		mldr: "…",
		mnplus: "∓",
		models: "⊧",
		Mopf: "𝕄",
		mopf: "𝕞",
		mp: "∓",
		Mscr: "ℳ",
		mscr: "𝓂",
		mstpos: "∾",
		Mu: "Μ",
		mu: "μ",
		multimap: "⊸",
		mumap: "⊸",
		nabla: "∇",
		Nacute: "Ń",
		nacute: "ń",
		nang: "∠⃒",
		nap: "≉",
		napE: "⩰̸",
		napid: "≋̸",
		napos: "ŉ",
		napprox: "≉",
		natur: "♮",
		natural: "♮",
		naturals: "ℕ",
		nbsp: "\xA0",
		nbump: "≎̸",
		nbumpe: "≏̸",
		ncap: "⩃",
		Ncaron: "Ň",
		ncaron: "ň",
		Ncedil: "Ņ",
		ncedil: "ņ",
		ncong: "≇",
		ncongdot: "⩭̸",
		ncup: "⩂",
		Ncy: "Н",
		ncy: "н",
		ndash: "–",
		ne: "≠",
		nearhk: "⤤",
		neArr: "⇗",
		nearr: "↗",
		nearrow: "↗",
		nedot: "≐̸",
		NegativeMediumSpace: "​",
		NegativeThickSpace: "​",
		NegativeThinSpace: "​",
		NegativeVeryThinSpace: "​",
		nequiv: "≢",
		nesear: "⤨",
		nesim: "≂̸",
		NestedGreaterGreater: "≫",
		NestedLessLess: "≪",
		NewLine: "\n",
		nexist: "∄",
		nexists: "∄",
		Nfr: "𝔑",
		nfr: "𝔫",
		ngE: "≧̸",
		nge: "≱",
		ngeq: "≱",
		ngeqq: "≧̸",
		ngeqslant: "⩾̸",
		nges: "⩾̸",
		nGg: "⋙̸",
		ngsim: "≵",
		nGt: "≫⃒",
		ngt: "≯",
		ngtr: "≯",
		nGtv: "≫̸",
		nhArr: "⇎",
		nharr: "↮",
		nhpar: "⫲",
		ni: "∋",
		nis: "⋼",
		nisd: "⋺",
		niv: "∋",
		NJcy: "Њ",
		njcy: "њ",
		nlArr: "⇍",
		nlarr: "↚",
		nldr: "‥",
		nlE: "≦̸",
		nle: "≰",
		nLeftarrow: "⇍",
		nleftarrow: "↚",
		nLeftrightarrow: "⇎",
		nleftrightarrow: "↮",
		nleq: "≰",
		nleqq: "≦̸",
		nleqslant: "⩽̸",
		nles: "⩽̸",
		nless: "≮",
		nLl: "⋘̸",
		nlsim: "≴",
		nLt: "≪⃒",
		nlt: "≮",
		nltri: "⋪",
		nltrie: "⋬",
		nLtv: "≪̸",
		nmid: "∤",
		NoBreak: "⁠",
		NonBreakingSpace: "\xA0",
		Nopf: "ℕ",
		nopf: "𝕟",
		Not: "⫬",
		not: "¬",
		NotCongruent: "≢",
		NotCupCap: "≭",
		NotDoubleVerticalBar: "∦",
		NotElement: "∉",
		NotEqual: "≠",
		NotEqualTilde: "≂̸",
		NotExists: "∄",
		NotGreater: "≯",
		NotGreaterEqual: "≱",
		NotGreaterFullEqual: "≧̸",
		NotGreaterGreater: "≫̸",
		NotGreaterLess: "≹",
		NotGreaterSlantEqual: "⩾̸",
		NotGreaterTilde: "≵",
		NotHumpDownHump: "≎̸",
		NotHumpEqual: "≏̸",
		notin: "∉",
		notindot: "⋵̸",
		notinE: "⋹̸",
		notinva: "∉",
		notinvb: "⋷",
		notinvc: "⋶",
		NotLeftTriangle: "⋪",
		NotLeftTriangleBar: "⧏̸",
		NotLeftTriangleEqual: "⋬",
		NotLess: "≮",
		NotLessEqual: "≰",
		NotLessGreater: "≸",
		NotLessLess: "≪̸",
		NotLessSlantEqual: "⩽̸",
		NotLessTilde: "≴",
		NotNestedGreaterGreater: "⪢̸",
		NotNestedLessLess: "⪡̸",
		notni: "∌",
		notniva: "∌",
		notnivb: "⋾",
		notnivc: "⋽",
		NotPrecedes: "⊀",
		NotPrecedesEqual: "⪯̸",
		NotPrecedesSlantEqual: "⋠",
		NotReverseElement: "∌",
		NotRightTriangle: "⋫",
		NotRightTriangleBar: "⧐̸",
		NotRightTriangleEqual: "⋭",
		NotSquareSubset: "⊏̸",
		NotSquareSubsetEqual: "⋢",
		NotSquareSuperset: "⊐̸",
		NotSquareSupersetEqual: "⋣",
		NotSubset: "⊂⃒",
		NotSubsetEqual: "⊈",
		NotSucceeds: "⊁",
		NotSucceedsEqual: "⪰̸",
		NotSucceedsSlantEqual: "⋡",
		NotSucceedsTilde: "≿̸",
		NotSuperset: "⊃⃒",
		NotSupersetEqual: "⊉",
		NotTilde: "≁",
		NotTildeEqual: "≄",
		NotTildeFullEqual: "≇",
		NotTildeTilde: "≉",
		NotVerticalBar: "∤",
		npar: "∦",
		nparallel: "∦",
		nparsl: "⫽⃥",
		npart: "∂̸",
		npolint: "⨔",
		npr: "⊀",
		nprcue: "⋠",
		npre: "⪯̸",
		nprec: "⊀",
		npreceq: "⪯̸",
		nrArr: "⇏",
		nrarr: "↛",
		nrarrc: "⤳̸",
		nrarrw: "↝̸",
		nRightarrow: "⇏",
		nrightarrow: "↛",
		nrtri: "⋫",
		nrtrie: "⋭",
		nsc: "⊁",
		nsccue: "⋡",
		nsce: "⪰̸",
		Nscr: "𝒩",
		nscr: "𝓃",
		nshortmid: "∤",
		nshortparallel: "∦",
		nsim: "≁",
		nsime: "≄",
		nsimeq: "≄",
		nsmid: "∤",
		nspar: "∦",
		nsqsube: "⋢",
		nsqsupe: "⋣",
		nsub: "⊄",
		nsubE: "⫅̸",
		nsube: "⊈",
		nsubset: "⊂⃒",
		nsubseteq: "⊈",
		nsubseteqq: "⫅̸",
		nsucc: "⊁",
		nsucceq: "⪰̸",
		nsup: "⊅",
		nsupE: "⫆̸",
		nsupe: "⊉",
		nsupset: "⊃⃒",
		nsupseteq: "⊉",
		nsupseteqq: "⫆̸",
		ntgl: "≹",
		Ntilde: "Ñ",
		ntilde: "ñ",
		ntlg: "≸",
		ntriangleleft: "⋪",
		ntrianglelefteq: "⋬",
		ntriangleright: "⋫",
		ntrianglerighteq: "⋭",
		Nu: "Ν",
		nu: "ν",
		num: "#",
		numero: "№",
		numsp: " ",
		nvap: "≍⃒",
		nVDash: "⊯",
		nVdash: "⊮",
		nvDash: "⊭",
		nvdash: "⊬",
		nvge: "≥⃒",
		nvgt: ">⃒",
		nvHarr: "⤄",
		nvinfin: "⧞",
		nvlArr: "⤂",
		nvle: "≤⃒",
		nvlt: "<⃒",
		nvltrie: "⊴⃒",
		nvrArr: "⤃",
		nvrtrie: "⊵⃒",
		nvsim: "∼⃒",
		nwarhk: "⤣",
		nwArr: "⇖",
		nwarr: "↖",
		nwarrow: "↖",
		nwnear: "⤧",
		Oacute: "Ó",
		oacute: "ó",
		oast: "⊛",
		ocir: "⊚",
		Ocirc: "Ô",
		ocirc: "ô",
		Ocy: "О",
		ocy: "о",
		odash: "⊝",
		Odblac: "Ő",
		odblac: "ő",
		odiv: "⨸",
		odot: "⊙",
		odsold: "⦼",
		OElig: "Œ",
		oelig: "œ",
		ofcir: "⦿",
		Ofr: "𝔒",
		ofr: "𝔬",
		ogon: "˛",
		Ograve: "Ò",
		ograve: "ò",
		ogt: "⧁",
		ohbar: "⦵",
		ohm: "Ω",
		oint: "∮",
		olarr: "↺",
		olcir: "⦾",
		olcross: "⦻",
		oline: "‾",
		olt: "⧀",
		Omacr: "Ō",
		omacr: "ō",
		Omega: "Ω",
		omega: "ω",
		Omicron: "Ο",
		omicron: "ο",
		omid: "⦶",
		ominus: "⊖",
		Oopf: "𝕆",
		oopf: "𝕠",
		opar: "⦷",
		OpenCurlyDoubleQuote: "“",
		OpenCurlyQuote: "‘",
		operp: "⦹",
		oplus: "⊕",
		Or: "⩔",
		or: "∨",
		orarr: "↻",
		ord: "⩝",
		order: "ℴ",
		orderof: "ℴ",
		ordf: "ª",
		ordm: "º",
		origof: "⊶",
		oror: "⩖",
		orslope: "⩗",
		orv: "⩛",
		oS: "Ⓢ",
		Oscr: "𝒪",
		oscr: "ℴ",
		Oslash: "Ø",
		oslash: "ø",
		osol: "⊘",
		Otilde: "Õ",
		otilde: "õ",
		Otimes: "⨷",
		otimes: "⊗",
		otimesas: "⨶",
		Ouml: "Ö",
		ouml: "ö",
		ovbar: "⌽",
		OverBar: "‾",
		OverBrace: "⏞",
		OverBracket: "⎴",
		OverParenthesis: "⏜",
		par: "∥",
		para: "¶",
		parallel: "∥",
		parsim: "⫳",
		parsl: "⫽",
		part: "∂",
		PartialD: "∂",
		Pcy: "П",
		pcy: "п",
		percnt: "%",
		period: ".",
		permil: "‰",
		perp: "⊥",
		pertenk: "‱",
		Pfr: "𝔓",
		pfr: "𝔭",
		Phi: "Φ",
		phi: "φ",
		phiv: "ϕ",
		phmmat: "ℳ",
		phone: "☎",
		Pi: "Π",
		pi: "π",
		pitchfork: "⋔",
		piv: "ϖ",
		planck: "ℏ",
		planckh: "ℎ",
		plankv: "ℏ",
		plus: "+",
		plusacir: "⨣",
		plusb: "⊞",
		pluscir: "⨢",
		plusdo: "∔",
		plusdu: "⨥",
		pluse: "⩲",
		PlusMinus: "±",
		plusmn: "±",
		plussim: "⨦",
		plustwo: "⨧",
		pm: "±",
		Poincareplane: "ℌ",
		pointint: "⨕",
		Popf: "ℙ",
		popf: "𝕡",
		pound: "£",
		Pr: "⪻",
		pr: "≺",
		prap: "⪷",
		prcue: "≼",
		prE: "⪳",
		pre: "⪯",
		prec: "≺",
		precapprox: "⪷",
		preccurlyeq: "≼",
		Precedes: "≺",
		PrecedesEqual: "⪯",
		PrecedesSlantEqual: "≼",
		PrecedesTilde: "≾",
		preceq: "⪯",
		precnapprox: "⪹",
		precneqq: "⪵",
		precnsim: "⋨",
		precsim: "≾",
		Prime: "″",
		prime: "′",
		primes: "ℙ",
		prnap: "⪹",
		prnE: "⪵",
		prnsim: "⋨",
		prod: "∏",
		Product: "∏",
		profalar: "⌮",
		profline: "⌒",
		profsurf: "⌓",
		prop: "∝",
		Proportion: "∷",
		Proportional: "∝",
		propto: "∝",
		prsim: "≾",
		prurel: "⊰",
		Pscr: "𝒫",
		pscr: "𝓅",
		Psi: "Ψ",
		psi: "ψ",
		puncsp: " ",
		Qfr: "𝔔",
		qfr: "𝔮",
		qint: "⨌",
		Qopf: "ℚ",
		qopf: "𝕢",
		qprime: "⁗",
		Qscr: "𝒬",
		qscr: "𝓆",
		quaternions: "ℍ",
		quatint: "⨖",
		quest: "?",
		questeq: "≟",
		QUOT: "\"",
		quot: "\"",
		rAarr: "⇛",
		race: "∽̱",
		Racute: "Ŕ",
		racute: "ŕ",
		radic: "√",
		raemptyv: "⦳",
		Rang: "⟫",
		rang: "⟩",
		rangd: "⦒",
		range: "⦥",
		rangle: "⟩",
		raquo: "»",
		Rarr: "↠",
		rArr: "⇒",
		rarr: "→",
		rarrap: "⥵",
		rarrb: "⇥",
		rarrbfs: "⤠",
		rarrc: "⤳",
		rarrfs: "⤞",
		rarrhk: "↪",
		rarrlp: "↬",
		rarrpl: "⥅",
		rarrsim: "⥴",
		Rarrtl: "⤖",
		rarrtl: "↣",
		rarrw: "↝",
		rAtail: "⤜",
		ratail: "⤚",
		ratio: "∶",
		rationals: "ℚ",
		RBarr: "⤐",
		rBarr: "⤏",
		rbarr: "⤍",
		rbbrk: "❳",
		rbrace: "}",
		rbrack: "]",
		rbrke: "⦌",
		rbrksld: "⦎",
		rbrkslu: "⦐",
		Rcaron: "Ř",
		rcaron: "ř",
		Rcedil: "Ŗ",
		rcedil: "ŗ",
		rceil: "⌉",
		rcub: "}",
		Rcy: "Р",
		rcy: "р",
		rdca: "⤷",
		rdldhar: "⥩",
		rdquo: "”",
		rdquor: "”",
		rdsh: "↳",
		Re: "ℜ",
		real: "ℜ",
		realine: "ℛ",
		realpart: "ℜ",
		reals: "ℝ",
		rect: "▭",
		REG: "®",
		reg: "®",
		ReverseElement: "∋",
		ReverseEquilibrium: "⇋",
		ReverseUpEquilibrium: "⥯",
		rfisht: "⥽",
		rfloor: "⌋",
		Rfr: "ℜ",
		rfr: "𝔯",
		rHar: "⥤",
		rhard: "⇁",
		rharu: "⇀",
		rharul: "⥬",
		Rho: "Ρ",
		rho: "ρ",
		rhov: "ϱ",
		RightAngleBracket: "⟩",
		RightArrow: "→",
		Rightarrow: "⇒",
		rightarrow: "→",
		RightArrowBar: "⇥",
		RightArrowLeftArrow: "⇄",
		rightarrowtail: "↣",
		RightCeiling: "⌉",
		RightDoubleBracket: "⟧",
		RightDownTeeVector: "⥝",
		RightDownVector: "⇂",
		RightDownVectorBar: "⥕",
		RightFloor: "⌋",
		rightharpoondown: "⇁",
		rightharpoonup: "⇀",
		rightleftarrows: "⇄",
		rightleftharpoons: "⇌",
		rightrightarrows: "⇉",
		rightsquigarrow: "↝",
		RightTee: "⊢",
		RightTeeArrow: "↦",
		RightTeeVector: "⥛",
		rightthreetimes: "⋌",
		RightTriangle: "⊳",
		RightTriangleBar: "⧐",
		RightTriangleEqual: "⊵",
		RightUpDownVector: "⥏",
		RightUpTeeVector: "⥜",
		RightUpVector: "↾",
		RightUpVectorBar: "⥔",
		RightVector: "⇀",
		RightVectorBar: "⥓",
		ring: "˚",
		risingdotseq: "≓",
		rlarr: "⇄",
		rlhar: "⇌",
		rlm: "‏",
		rmoust: "⎱",
		rmoustache: "⎱",
		rnmid: "⫮",
		roang: "⟭",
		roarr: "⇾",
		robrk: "⟧",
		ropar: "⦆",
		Ropf: "ℝ",
		ropf: "𝕣",
		roplus: "⨮",
		rotimes: "⨵",
		RoundImplies: "⥰",
		rpar: ")",
		rpargt: "⦔",
		rppolint: "⨒",
		rrarr: "⇉",
		Rrightarrow: "⇛",
		rsaquo: "›",
		Rscr: "ℛ",
		rscr: "𝓇",
		Rsh: "↱",
		rsh: "↱",
		rsqb: "]",
		rsquo: "’",
		rsquor: "’",
		rthree: "⋌",
		rtimes: "⋊",
		rtri: "▹",
		rtrie: "⊵",
		rtrif: "▸",
		rtriltri: "⧎",
		RuleDelayed: "⧴",
		ruluhar: "⥨",
		rx: "℞",
		Sacute: "Ś",
		sacute: "ś",
		sbquo: "‚",
		Sc: "⪼",
		sc: "≻",
		scap: "⪸",
		Scaron: "Š",
		scaron: "š",
		sccue: "≽",
		scE: "⪴",
		sce: "⪰",
		Scedil: "Ş",
		scedil: "ş",
		Scirc: "Ŝ",
		scirc: "ŝ",
		scnap: "⪺",
		scnE: "⪶",
		scnsim: "⋩",
		scpolint: "⨓",
		scsim: "≿",
		Scy: "С",
		scy: "с",
		sdot: "⋅",
		sdotb: "⊡",
		sdote: "⩦",
		searhk: "⤥",
		seArr: "⇘",
		searr: "↘",
		searrow: "↘",
		sect: "§",
		semi: ";",
		seswar: "⤩",
		setminus: "∖",
		setmn: "∖",
		sext: "✶",
		Sfr: "𝔖",
		sfr: "𝔰",
		sfrown: "⌢",
		sharp: "♯",
		SHCHcy: "Щ",
		shchcy: "щ",
		SHcy: "Ш",
		shcy: "ш",
		ShortDownArrow: "↓",
		ShortLeftArrow: "←",
		shortmid: "∣",
		shortparallel: "∥",
		ShortRightArrow: "→",
		ShortUpArrow: "↑",
		shy: "­",
		Sigma: "Σ",
		sigma: "σ",
		sigmaf: "ς",
		sigmav: "ς",
		sim: "∼",
		simdot: "⩪",
		sime: "≃",
		simeq: "≃",
		simg: "⪞",
		simgE: "⪠",
		siml: "⪝",
		simlE: "⪟",
		simne: "≆",
		simplus: "⨤",
		simrarr: "⥲",
		slarr: "←",
		SmallCircle: "∘",
		smallsetminus: "∖",
		smashp: "⨳",
		smeparsl: "⧤",
		smid: "∣",
		smile: "⌣",
		smt: "⪪",
		smte: "⪬",
		smtes: "⪬︀",
		SOFTcy: "Ь",
		softcy: "ь",
		sol: "/",
		solb: "⧄",
		solbar: "⌿",
		Sopf: "𝕊",
		sopf: "𝕤",
		spades: "♠",
		spadesuit: "♠",
		spar: "∥",
		sqcap: "⊓",
		sqcaps: "⊓︀",
		sqcup: "⊔",
		sqcups: "⊔︀",
		Sqrt: "√",
		sqsub: "⊏",
		sqsube: "⊑",
		sqsubset: "⊏",
		sqsubseteq: "⊑",
		sqsup: "⊐",
		sqsupe: "⊒",
		sqsupset: "⊐",
		sqsupseteq: "⊒",
		squ: "□",
		Square: "□",
		square: "□",
		SquareIntersection: "⊓",
		SquareSubset: "⊏",
		SquareSubsetEqual: "⊑",
		SquareSuperset: "⊐",
		SquareSupersetEqual: "⊒",
		SquareUnion: "⊔",
		squarf: "▪",
		squf: "▪",
		srarr: "→",
		Sscr: "𝒮",
		sscr: "𝓈",
		ssetmn: "∖",
		ssmile: "⌣",
		sstarf: "⋆",
		Star: "⋆",
		star: "☆",
		starf: "★",
		straightepsilon: "ϵ",
		straightphi: "ϕ",
		strns: "¯",
		Sub: "⋐",
		sub: "⊂",
		subdot: "⪽",
		subE: "⫅",
		sube: "⊆",
		subedot: "⫃",
		submult: "⫁",
		subnE: "⫋",
		subne: "⊊",
		subplus: "⪿",
		subrarr: "⥹",
		Subset: "⋐",
		subset: "⊂",
		subseteq: "⊆",
		subseteqq: "⫅",
		SubsetEqual: "⊆",
		subsetneq: "⊊",
		subsetneqq: "⫋",
		subsim: "⫇",
		subsub: "⫕",
		subsup: "⫓",
		succ: "≻",
		succapprox: "⪸",
		succcurlyeq: "≽",
		Succeeds: "≻",
		SucceedsEqual: "⪰",
		SucceedsSlantEqual: "≽",
		SucceedsTilde: "≿",
		succeq: "⪰",
		succnapprox: "⪺",
		succneqq: "⪶",
		succnsim: "⋩",
		succsim: "≿",
		SuchThat: "∋",
		Sum: "∑",
		sum: "∑",
		sung: "♪",
		Sup: "⋑",
		sup: "⊃",
		sup1: "¹",
		sup2: "²",
		sup3: "³",
		supdot: "⪾",
		supdsub: "⫘",
		supE: "⫆",
		supe: "⊇",
		supedot: "⫄",
		Superset: "⊃",
		SupersetEqual: "⊇",
		suphsol: "⟉",
		suphsub: "⫗",
		suplarr: "⥻",
		supmult: "⫂",
		supnE: "⫌",
		supne: "⊋",
		supplus: "⫀",
		Supset: "⋑",
		supset: "⊃",
		supseteq: "⊇",
		supseteqq: "⫆",
		supsetneq: "⊋",
		supsetneqq: "⫌",
		supsim: "⫈",
		supsub: "⫔",
		supsup: "⫖",
		swarhk: "⤦",
		swArr: "⇙",
		swarr: "↙",
		swarrow: "↙",
		swnwar: "⤪",
		szlig: "ß",
		Tab: "	",
		target: "⌖",
		Tau: "Τ",
		tau: "τ",
		tbrk: "⎴",
		Tcaron: "Ť",
		tcaron: "ť",
		Tcedil: "Ţ",
		tcedil: "ţ",
		Tcy: "Т",
		tcy: "т",
		tdot: "⃛",
		telrec: "⌕",
		Tfr: "𝔗",
		tfr: "𝔱",
		there4: "∴",
		Therefore: "∴",
		therefore: "∴",
		Theta: "Θ",
		theta: "θ",
		thetasym: "ϑ",
		thetav: "ϑ",
		thickapprox: "≈",
		thicksim: "∼",
		ThickSpace: "  ",
		thinsp: " ",
		ThinSpace: " ",
		thkap: "≈",
		thksim: "∼",
		THORN: "Þ",
		thorn: "þ",
		Tilde: "∼",
		tilde: "˜",
		TildeEqual: "≃",
		TildeFullEqual: "≅",
		TildeTilde: "≈",
		times: "×",
		timesb: "⊠",
		timesbar: "⨱",
		timesd: "⨰",
		tint: "∭",
		toea: "⤨",
		top: "⊤",
		topbot: "⌶",
		topcir: "⫱",
		Topf: "𝕋",
		topf: "𝕥",
		topfork: "⫚",
		tosa: "⤩",
		tprime: "‴",
		TRADE: "™",
		trade: "™",
		triangle: "▵",
		triangledown: "▿",
		triangleleft: "◃",
		trianglelefteq: "⊴",
		triangleq: "≜",
		triangleright: "▹",
		trianglerighteq: "⊵",
		tridot: "◬",
		trie: "≜",
		triminus: "⨺",
		TripleDot: "⃛",
		triplus: "⨹",
		trisb: "⧍",
		tritime: "⨻",
		trpezium: "⏢",
		Tscr: "𝒯",
		tscr: "𝓉",
		TScy: "Ц",
		tscy: "ц",
		TSHcy: "Ћ",
		tshcy: "ћ",
		Tstrok: "Ŧ",
		tstrok: "ŧ",
		twixt: "≬",
		twoheadleftarrow: "↞",
		twoheadrightarrow: "↠",
		Uacute: "Ú",
		uacute: "ú",
		Uarr: "↟",
		uArr: "⇑",
		uarr: "↑",
		Uarrocir: "⥉",
		Ubrcy: "Ў",
		ubrcy: "ў",
		Ubreve: "Ŭ",
		ubreve: "ŭ",
		Ucirc: "Û",
		ucirc: "û",
		Ucy: "У",
		ucy: "у",
		udarr: "⇅",
		Udblac: "Ű",
		udblac: "ű",
		udhar: "⥮",
		ufisht: "⥾",
		Ufr: "𝔘",
		ufr: "𝔲",
		Ugrave: "Ù",
		ugrave: "ù",
		uHar: "⥣",
		uharl: "↿",
		uharr: "↾",
		uhblk: "▀",
		ulcorn: "⌜",
		ulcorner: "⌜",
		ulcrop: "⌏",
		ultri: "◸",
		Umacr: "Ū",
		umacr: "ū",
		uml: "¨",
		UnderBar: "_",
		UnderBrace: "⏟",
		UnderBracket: "⎵",
		UnderParenthesis: "⏝",
		Union: "⋃",
		UnionPlus: "⊎",
		Uogon: "Ų",
		uogon: "ų",
		Uopf: "𝕌",
		uopf: "𝕦",
		UpArrow: "↑",
		Uparrow: "⇑",
		uparrow: "↑",
		UpArrowBar: "⤒",
		UpArrowDownArrow: "⇅",
		UpDownArrow: "↕",
		Updownarrow: "⇕",
		updownarrow: "↕",
		UpEquilibrium: "⥮",
		upharpoonleft: "↿",
		upharpoonright: "↾",
		uplus: "⊎",
		UpperLeftArrow: "↖",
		UpperRightArrow: "↗",
		Upsi: "ϒ",
		upsi: "υ",
		upsih: "ϒ",
		Upsilon: "Υ",
		upsilon: "υ",
		UpTee: "⊥",
		UpTeeArrow: "↥",
		upuparrows: "⇈",
		urcorn: "⌝",
		urcorner: "⌝",
		urcrop: "⌎",
		Uring: "Ů",
		uring: "ů",
		urtri: "◹",
		Uscr: "𝒰",
		uscr: "𝓊",
		utdot: "⋰",
		Utilde: "Ũ",
		utilde: "ũ",
		utri: "▵",
		utrif: "▴",
		uuarr: "⇈",
		Uuml: "Ü",
		uuml: "ü",
		uwangle: "⦧",
		vangrt: "⦜",
		varepsilon: "ϵ",
		varkappa: "ϰ",
		varnothing: "∅",
		varphi: "ϕ",
		varpi: "ϖ",
		varpropto: "∝",
		vArr: "⇕",
		varr: "↕",
		varrho: "ϱ",
		varsigma: "ς",
		varsubsetneq: "⊊︀",
		varsubsetneqq: "⫋︀",
		varsupsetneq: "⊋︀",
		varsupsetneqq: "⫌︀",
		vartheta: "ϑ",
		vartriangleleft: "⊲",
		vartriangleright: "⊳",
		Vbar: "⫫",
		vBar: "⫨",
		vBarv: "⫩",
		Vcy: "В",
		vcy: "в",
		VDash: "⊫",
		Vdash: "⊩",
		vDash: "⊨",
		vdash: "⊢",
		Vdashl: "⫦",
		Vee: "⋁",
		vee: "∨",
		veebar: "⊻",
		veeeq: "≚",
		vellip: "⋮",
		Verbar: "‖",
		verbar: "|",
		Vert: "‖",
		vert: "|",
		VerticalBar: "∣",
		VerticalLine: "|",
		VerticalSeparator: "❘",
		VerticalTilde: "≀",
		VeryThinSpace: " ",
		Vfr: "𝔙",
		vfr: "𝔳",
		vltri: "⊲",
		vnsub: "⊂⃒",
		vnsup: "⊃⃒",
		Vopf: "𝕍",
		vopf: "𝕧",
		vprop: "∝",
		vrtri: "⊳",
		Vscr: "𝒱",
		vscr: "𝓋",
		vsubnE: "⫋︀",
		vsubne: "⊊︀",
		vsupnE: "⫌︀",
		vsupne: "⊋︀",
		Vvdash: "⊪",
		vzigzag: "⦚",
		Wcirc: "Ŵ",
		wcirc: "ŵ",
		wedbar: "⩟",
		Wedge: "⋀",
		wedge: "∧",
		wedgeq: "≙",
		weierp: "℘",
		Wfr: "𝔚",
		wfr: "𝔴",
		Wopf: "𝕎",
		wopf: "𝕨",
		wp: "℘",
		wr: "≀",
		wreath: "≀",
		Wscr: "𝒲",
		wscr: "𝓌",
		xcap: "⋂",
		xcirc: "◯",
		xcup: "⋃",
		xdtri: "▽",
		Xfr: "𝔛",
		xfr: "𝔵",
		xhArr: "⟺",
		xharr: "⟷",
		Xi: "Ξ",
		xi: "ξ",
		xlArr: "⟸",
		xlarr: "⟵",
		xmap: "⟼",
		xnis: "⋻",
		xodot: "⨀",
		Xopf: "𝕏",
		xopf: "𝕩",
		xoplus: "⨁",
		xotime: "⨂",
		xrArr: "⟹",
		xrarr: "⟶",
		Xscr: "𝒳",
		xscr: "𝓍",
		xsqcup: "⨆",
		xuplus: "⨄",
		xutri: "△",
		xvee: "⋁",
		xwedge: "⋀",
		Yacute: "Ý",
		yacute: "ý",
		YAcy: "Я",
		yacy: "я",
		Ycirc: "Ŷ",
		ycirc: "ŷ",
		Ycy: "Ы",
		ycy: "ы",
		yen: "¥",
		Yfr: "𝔜",
		yfr: "𝔶",
		YIcy: "Ї",
		yicy: "ї",
		Yopf: "𝕐",
		yopf: "𝕪",
		Yscr: "𝒴",
		yscr: "𝓎",
		YUcy: "Ю",
		yucy: "ю",
		Yuml: "Ÿ",
		yuml: "ÿ",
		Zacute: "Ź",
		zacute: "ź",
		Zcaron: "Ž",
		zcaron: "ž",
		Zcy: "З",
		zcy: "з",
		Zdot: "Ż",
		zdot: "ż",
		zeetrf: "ℨ",
		ZeroWidthSpace: "​",
		Zeta: "Ζ",
		zeta: "ζ",
		Zfr: "ℨ",
		zfr: "𝔷",
		ZHcy: "Ж",
		zhcy: "ж",
		zigrarr: "⇝",
		Zopf: "ℤ",
		zopf: "𝕫",
		Zscr: "𝒵",
		zscr: "𝓏",
		zwj: "‍",
		zwnj: "‌"
	}), e.entityMap = e.HTML_ENTITIES;
})), 
// node_modules/@xmldom/xmldom/lib/sax.js
cn = /* @__PURE__ */ e(((e) => {
	var t = nn(), n = an(), r = rn(), i = t.isHTMLEscapableRawTextElement, a = t.isHTMLMimeType, o = t.isHTMLRawTextElement, s = t.hasOwn, c = t.NAMESPACE, l = r.ParseError, u = r.DOMException, d = 0, f = 1, p = 2, m = 3, h = 4, g = 5, _ = 6, v = 7;
	function y() {}
	y.prototype = { parse: function(e, r, i) {
		var o = this.domBuilder;
		o.startDocument(), function(e, t) {
			for (var n in e) s(e, n) && (t[n] = e[n]);
		}(r, r = Object.create(null)), function(e, r, i, o, c) {
			var d = a(o.mimeType);
			e.indexOf(n.UNICODE_REPLACEMENT_CHARACTER) >= 0 && c.warning("Unicode replacement character detected, source encoding issues?");
			function f(e) {
				var t = e[e.length - 1] === ";" ? e : e + ";";
				if (!d && t !== e) return c.error("EntityRef: expecting ;"), e;
				var r = n.Reference.exec(t);
				if (!r || r[0].length !== t.length) return c.error("entity not matching Reference production: " + e), e;
				var a = t.slice(1, -1);
				return s(i, a) ? i[a] : a.charAt(0) === "#" ? function(e) {
					if (e > 65535) {
						e -= 65536;
						var t = 55296 + (e >> 10), n = 56320 + (e & 1023);
						return String.fromCharCode(t, n);
					}
					return String.fromCharCode(e);
				}(parseInt(a.substring(1).replace("x", "0x"))) : (c.error("entity not found:" + e), e);
			}
			function p(t) {
				if (t > E) {
					var n = e.substring(E, t).replace(b, f);
					_ && v(E), o.characters(n, 0, t - E), E = t;
				}
			}
			var m = 0, h = 0, g = /\r\n?|\n|$/g, _ = o.locator;
			function v(t, n) {
				for (; t >= h && (n = g.exec(e));) m = h, h = n.index + n[0].length, _.lineNumber++;
				_.columnNumber = t - m + 1;
			}
			for (var y = [{ currentNSMap: r }], T = [], E = 0;;) {
				try {
					var D = e.indexOf("<", E);
					if (D < 0) {
						if (!d && T.length > 0) return c.fatalError("unclosed xml tag(s): " + T.join(", "));
						if (!e.substring(E).match(/^\s*$/)) {
							var O = o.doc, re = O.createTextNode(e.substring(E));
							if (O.documentElement) return c.error("Extra content at the end of the document");
							O.appendChild(re), o.currentElement = re;
						}
						return;
					}
					if (D > E) {
						var ie = e.substring(E, D);
						!d && T.length === 0 && (ie = ie.replace(new RegExp(n.S_OPT.source, "g"), "")) && c.error("Unexpected content outside root element: '" + ie + "'"), p(D);
					}
					switch (e.charAt(D + 1)) {
						case "/":
							var k = e.indexOf(">", D + 2), A = e.substring(D + 2, k > 0 ? k : void 0);
							if (!A) return c.fatalError("end tag name missing");
							var j = n.reg("^", n.QName_group, n.S_OPT, "$"), ae = k > 0 && j.exec(A);
							if (!ae) {
								var oe = k > 0 && n.reg("^", n.QName_group).exec(A);
								if (d && oe) c.warning("end tag name contains invalid trailing characters: \"" + A + "\""), ae = oe;
								else if (oe && new RegExp(j.source, j.flags + "m").test(A)) c.error("end tag name is followed by a line break and trailing content: \"" + A + "\""), ae = oe;
								else return c.fatalError("end tag name contains invalid characters: \"" + A + "\"");
							}
							if (!o.currentElement && !o.doc.documentElement) return;
							var M = T[T.length - 1] || o.currentElement.tagName || o.doc.documentElement.tagName || "";
							if (M !== ae[1]) {
								var N = ae[1].toLowerCase();
								if (!d || M.toLowerCase() !== N) return c.fatalError("Opening and ending tag mismatch: \"" + M + "\" != \"" + A + "\"");
							}
							var se = y.pop();
							T.pop();
							var P = se.localNSMap;
							if (o.endElement(se.uri, se.localName, M), P) for (var ce in P) s(P, ce) && o.endPrefixMapping(ce);
							k++;
							break;
						case "?":
							_ && v(D), k = te(e, D, o, c);
							break;
						case "!":
							_ && v(D), k = ee(e, D, o, c, d);
							break;
						default:
							_ && v(D);
							var F = new ne(), le = y[y.length - 1].currentNSMap, k = S(e, D, F, le, f, c, d), ue = F.length;
							if (F.closed || (d && t.isHTMLVoidElement(F.tagName) ? F.closed = !0 : T.push(F.tagName)), _ && ue) {
								for (var I = x(_, {}), L = 0; L < ue; L++) {
									var de = F[L];
									v(de.offset), de.locator = x(_, {});
								}
								o.locator = I, C(F, o, le) && y.push(F), o.locator = _;
							} else C(F, o, le) && y.push(F);
							d && !F.closed ? k = w(e, k, F.tagName, f, o) : k++;
					}
				} catch (e) {
					if (e instanceof l) throw e;
					if (e instanceof u) return c.fatalError("Error constructing the DOM: " + e.name + ": " + e.message, e);
					c.error("element parse error: " + e), k = -1;
				}
				k > E ? E = k : p(Math.max(D, E) + 1);
			}
		}(e, r, i, o, this.errorHandler), o.endDocument();
	} };
	var b = /&#?\w+;?/g;
	function x(e, t) {
		return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
	}
	function S(e, t, n, r, i, a, o) {
		function c(e, t, r) {
			if (s(n.attributeNames, e)) return a.fatalError("Attribute " + e + " redefined");
			if (!o && t.indexOf("<") >= 0) return a.fatalError("Unescaped '<' not allowed in attributes values");
			n.addValue(e, t.replace(/[\t\n\r]/g, " ").replace(b, i), r);
		}
		for (var l, u, y = ++t, x = d;;) {
			var S = e.charAt(y);
			if (x === d && S === "<") throw Error("unexpected < in tag name: " + e.slice(t, y));
			switch (S) {
				case "=":
					if (x === f) l = e.slice(t, y), x = m;
					else if (x === p) x = m;
					else throw Error("attribute equal must after attrName");
					break;
				case "'":
				case "\"":
					if (x === m || x === f) {
						if (x === f && (a.warning("attribute value must after \"=\""), l = e.slice(t, y)), t = y + 1, (y = e.indexOf(S, t)) > 0) u = e.slice(t, y), c(l, u, t - 1), x = g;
						else throw Error("attribute value no end '" + S + "' match");
					} else if (x == h) u = e.slice(t, y), c(l, u, t), a.warning("attribute \"" + l + "\" missed start quot(" + S + ")!!"), t = y + 1, x = g;
					else throw Error("attribute value must after \"=\"");
					break;
				case "/":
					switch (x) {
						case d: n.setTagName(e.slice(t, y));
						case g:
						case _:
						case v: x = v, n.closed = !0;
						case h:
						case f: break;
						case p:
							n.closed = !0;
							break;
						default: throw Error("attribute invalid close char('/')");
					}
					break;
				case "": return a.error("unexpected end of input"), x == d && n.setTagName(e.slice(t, y)), y;
				case ">":
					switch (x) {
						case d: n.setTagName(e.slice(t, y));
						case g:
						case _:
						case v: break;
						case h:
						case f: (u = e.slice(t, y)).slice(-1) === "/" && (n.closed = !0, u = u.slice(0, -1));
						case p:
							x === p && (u = l), x == h ? (a.warning("attribute \"" + u + "\" missed quot(\")!"), c(l, u, t)) : (o || a.warning("attribute \"" + u + "\" missed value!! \"" + u + "\" instead!!"), c(u, u, t));
							break;
						case m: if (!o) return a.fatalError("AttValue: ' or \" expected");
					}
					return y;
				case "": S = " ";
				default: if (S <= " ") switch (x) {
					case d:
						n.setTagName(e.slice(t, y)), x = _;
						break;
					case f:
						l = e.slice(t, y), x = p;
						break;
					case h:
						var u = e.slice(t, y);
						a.warning("attribute \"" + u + "\" missed quot(\")!!"), c(l, u, t);
					case g: x = _;
				}
				else switch (x) {
					case p:
						o || a.warning("attribute \"" + l + "\" missed value!! \"" + l + "\" instead2!!"), c(l, l, t), t = y, x = f;
						break;
					case g: a.warning("attribute space is required\"" + l + "\"!!");
					case _:
						x = f, t = y;
						break;
					case m:
						x = h, t = y;
						break;
					case v: throw Error("elements closed character '/' and '>' must be connected to");
				}
			}
			y++;
		}
	}
	function C(e, t, n) {
		for (var r = e.tagName, i = null, a = e.length; a--;) {
			var o = e[a], l = o.qName, u = o.value, d = l.indexOf(":");
			if (d > 0) var f = o.prefix = l.slice(0, d), p = l.slice(d + 1), m = f === "xmlns" && p;
			else p = l, f = null, m = l === "xmlns" && "";
			o.localName = p, m !== !1 && (i ?? (i = Object.create(null), n = Object.create(n)), n[m] = i[m] = u, o.uri = c.XMLNS, t.startPrefixMapping(m, u));
		}
		for (var a = e.length; a--;) (o = e[a]).prefix && (o.prefix === "xml" && (o.uri = c.XML), o.prefix !== "xmlns" && (o.uri = n[o.prefix]));
		var d = r.indexOf(":");
		d > 0 ? (f = e.prefix = r.slice(0, d), p = e.localName = r.slice(d + 1)) : (f = null, p = e.localName = r);
		var h = e.uri = n[f || ""];
		if (t.startElement(h, p, r, e), e.closed) {
			if (t.endElement(h, p, r), i) for (f in i) s(i, f) && t.endPrefixMapping(f);
		} else return e.currentNSMap = n, e.localNSMap = i, !0;
	}
	function w(e, t, n, r, a) {
		var s = i(n);
		if (s || o(n)) {
			var c = RegExp("</" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ">", "ig");
			c.lastIndex = t;
			var l = c.exec(e), u = l ? l.index : -1;
			if (u < 0) return t + 1;
			var d = e.substring(t + 1, u);
			return s && (d = d.replace(b, r)), a.characters(d, 0, d.length), u;
		}
		return t + 1;
	}
	function T(e, t) {
		var r = t;
		function i(t) {
			return t ||= 0, e.charAt(r + t);
		}
		function a(e) {
			e ||= 1, r += e;
		}
		function o() {
			return e.substring(r);
		}
		return {
			char: i,
			getIndex: function() {
				return r;
			},
			getMatch: function(e) {
				var t = n.reg("^", e).exec(o());
				return t ? (a(t[0].length), t[0]) : null;
			},
			getSource: function() {
				return e;
			},
			skip: a,
			skipBlanks: function() {
				for (var t = 0; r < e.length;) {
					var n = i();
					if (n !== " " && n !== "\n" && n !== "	" && n !== "\r") return t;
					t++, a();
				}
				return -1;
			},
			substringFromIndex: o,
			substringStartsWith: function(t) {
				return e.substring(r, r + t.length) === t;
			},
			substringStartsWithCaseInsensitive: function(t) {
				return e.substring(r, r + t.length).toUpperCase() === t.toUpperCase();
			}
		};
	}
	function E(e, t) {
		function r(e, t) {
			var r = n.PI.exec(e.substringFromIndex());
			return r ? r[1].toLowerCase() === "xml" ? t.fatalError("xml declaration is only allowed at the start of the document, but found at position " + e.getIndex()) : (e.skip(r[0].length), r[0]) : t.fatalError("processing instruction is not well-formed at position " + e.getIndex());
		}
		var i = e.getSource();
		if (e.char() === "[") {
			e.skip(1);
			for (var a = e.getIndex(); e.getIndex() < i.length;) {
				if (e.skipBlanks(), e.char() === "]") {
					var o = i.substring(a, e.getIndex());
					return e.skip(1), o;
				}
				var s = null;
				if (e.char() === "<" && e.char(1) === "!") switch (e.char(2)) {
					case "E":
						e.char(3) === "L" ? s = e.getMatch(n.elementdecl) : e.char(3) === "N" && (s = e.getMatch(n.EntityDecl));
						break;
					case "A":
						s = e.getMatch(n.AttlistDecl);
						break;
					case "N":
						s = e.getMatch(n.NotationDecl);
						break;
					case "-": s = e.getMatch(n.Comment);
				}
				else if (e.char() === "<" && e.char(1) === "?") s = r(e, t);
				else if (e.char() === "%") s = e.getMatch(n.PEReference);
				else return t.fatalError("Error detected in Markup declaration");
				if (!s) return t.fatalError("Error in internal subset at position " + e.getIndex());
			}
			return t.fatalError("doctype internal subset is not well-formed, missing ]");
		}
	}
	function ee(e, t, r, i, a) {
		var o = T(e, t);
		switch (a ? o.char(2).toUpperCase() : o.char(2)) {
			case "-":
				var s = o.getMatch(n.Comment);
				return s ? (r.comment(s, n.COMMENT_START.length, s.length - n.COMMENT_START.length - n.COMMENT_END.length), o.getIndex()) : i.fatalError("comment is not well-formed at position " + o.getIndex());
			case "[":
				var c = o.getMatch(n.CDSect);
				return c ? !a && !r.currentElement ? i.fatalError("CDATA outside of element") : (r.startCDATA(), r.characters(c, n.CDATA_START.length, c.length - n.CDATA_START.length - n.CDATA_END.length), r.endCDATA(), o.getIndex()) : i.fatalError("Invalid CDATA starting at position " + t);
			case "D":
				if (r.doc && r.doc.documentElement) return i.fatalError("Doctype not allowed inside or after documentElement at position " + o.getIndex());
				if (a ? !o.substringStartsWithCaseInsensitive(n.DOCTYPE_DECL_START) : !o.substringStartsWith(n.DOCTYPE_DECL_START)) return i.fatalError("Expected " + n.DOCTYPE_DECL_START + " at position " + o.getIndex());
				if (o.skip(n.DOCTYPE_DECL_START.length), o.skipBlanks() < 1) return i.fatalError("Expected whitespace after " + n.DOCTYPE_DECL_START + " at position " + o.getIndex());
				var l = {
					name: void 0,
					publicId: void 0,
					systemId: void 0,
					internalSubset: void 0
				};
				if (l.name = o.getMatch(n.Name), !l.name) return i.fatalError("doctype name missing or contains unexpected characters at position " + o.getIndex());
				if (a && l.name.toLowerCase() !== "html" && i.warning("Unexpected DOCTYPE in HTML document at position " + o.getIndex()), o.skipBlanks(), o.substringStartsWith(n.PUBLIC) || o.substringStartsWith(n.SYSTEM)) {
					var u = n.ExternalID_match.exec(o.substringFromIndex());
					if (!u) return i.fatalError("doctype external id is not well-formed at position " + o.getIndex());
					u.groups.SystemLiteralOnly === void 0 ? (l.systemId = u.groups.SystemLiteral, l.publicId = u.groups.PubidLiteral) : l.systemId = u.groups.SystemLiteralOnly, o.skip(u[0].length);
				} else if (a && o.substringStartsWithCaseInsensitive(n.SYSTEM)) {
					if (o.skip(n.SYSTEM.length), o.skipBlanks() < 1) return i.fatalError("Expected whitespace after " + n.SYSTEM + " at position " + o.getIndex());
					if (l.systemId = o.getMatch(n.ABOUT_LEGACY_COMPAT_SystemLiteral), !l.systemId) return i.fatalError("Expected " + n.ABOUT_LEGACY_COMPAT + " in single or double quotes after " + n.SYSTEM + " at position " + o.getIndex());
				}
				return a && l.systemId && !n.ABOUT_LEGACY_COMPAT_SystemLiteral.test(l.systemId) && i.warning("Unexpected doctype.systemId in HTML document at position " + o.getIndex()), a || (o.skipBlanks(), l.internalSubset = E(o, i)), o.skipBlanks(), o.char() === ">" ? (o.skip(1), r.startDTD(l.name, l.publicId, l.systemId, l.internalSubset), r.endDTD(), o.getIndex()) : i.fatalError("doctype not terminated with > at position " + o.getIndex());
			default: return i.fatalError("Not well-formed XML starting with \"<!\" at position " + t);
		}
	}
	function te(e, t, r, i) {
		var a = e.substring(t).match(n.PI);
		if (!a) return i.fatalError("Invalid processing instruction starting at position " + t);
		if (a[1].toLowerCase() === "xml") {
			if (t > 0) return i.fatalError("processing instruction at position " + t + " is an xml declaration which is only at the start of the document");
			if (!n.XMLDecl.test(e.substring(t))) return i.fatalError("xml declaration is not well-formed");
		}
		return r.processingInstruction(a[1], a[2]), t + a[0].length;
	}
	function ne() {
		this.attributeNames = Object.create(null);
	}
	ne.prototype = {
		setTagName: function(e) {
			if (!n.QName_exact.test(e)) throw Error("invalid tagName:" + e);
			this.tagName = e;
		},
		addValue: function(e, t, r) {
			if (!n.QName_exact.test(e)) throw Error("invalid attribute:" + e);
			this.attributeNames[e] = this.length, this[this.length++] = {
				qName: e,
				value: t,
				offset: r
			};
		},
		length: 0,
		getLocalName: function(e) {
			return this[e].localName;
		},
		getLocator: function(e) {
			return this[e].locator;
		},
		getQName: function(e) {
			return this[e].qName;
		},
		getURI: function(e) {
			return this[e].uri;
		},
		getValue: function(e) {
			return this[e].value;
		}
	}, e.XMLReader = y, e.parseUtils = T, e.parseDoctypeCommentOrCData = ee;
})), 
// node_modules/@xmldom/xmldom/lib/dom-parser.js
ln = /* @__PURE__ */ e(((e) => {
	var t = nn(), n = on(), r = rn(), i = sn(), a = cn(), o = n.DOMImplementation, s = t.hasDefaultHTMLNamespace, c = t.isHTMLMimeType, l = t.isValidMimeType, u = t.MIME_TYPE, d = t.NAMESPACE, f = r.ParseError, p = a.XMLReader;
	function m(e) {
		return e.replace(/\r[\n\u0085]/g, "\n").replace(/[\r\u0085\u2028\u2029]/g, "\n");
	}
	function h(e) {
		if ((e ||= {}).locator === void 0 && (e.locator = !0), this.assign = e.assign || t.assign, this.domHandler = e.domHandler || g, this.onError = e.onError || e.errorHandler, e.errorHandler && typeof e.errorHandler != "function") throw TypeError("errorHandler object is no longer supported, switch to onError!");
		e.errorHandler && e.errorHandler("warning", "The `errorHandler` option has been deprecated, use `onError` instead!", this), this.normalizeLineEndings = e.normalizeLineEndings || m, this.locator = !!e.locator, this.xmlns = this.assign(Object.create(null), e.xmlns);
	}
	function g(e) {
		var t = e || {};
		this.mimeType = t.mimeType || u.XML_APPLICATION, this.defaultNamespace = t.defaultNamespace || null, this.cdata = !1, this.currentElement = void 0, this.doc = void 0, this.locator = void 0, this.onError = t.onError;
	}
	function _(e, t) {
		t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber;
	}
	function v(e, t, n) {
		return typeof e == "string" ? e.substr(t, n) : e.length >= t + n || t ? new java.lang.String(e, t, n) + "" : e;
	}
	function y(e, t) {
		e.currentElement ? e.currentElement.appendChild(t) : e.doc.appendChild(t);
	}
	h.prototype.parseFromString = function(e, n) {
		if (!l(n)) throw TypeError("DOMParser.parseFromString: the provided mimeType \"" + n + "\" is not valid.");
		var r = this.assign(Object.create(null), this.xmlns), a = i.XML_ENTITIES, o = r[""] || null;
		s(n) ? (a = i.HTML_ENTITIES, o = d.HTML) : n === u.XML_SVG_IMAGE && (o = d.SVG), r[""] = o, r.xml = r.xml || d.XML;
		var c = new this.domHandler({
			mimeType: n,
			defaultNamespace: o,
			onError: this.onError
		}), f = this.locator ? {} : void 0;
		this.locator && c.setDocumentLocator(f);
		var m = new p();
		return m.errorHandler = c, m.domBuilder = c, !t.isHTMLMimeType(n) && typeof e != "string" && m.errorHandler.fatalError("source is not a string"), m.parse(this.normalizeLineEndings(String(e)), r, a), c.doc.documentElement || m.errorHandler.fatalError("missing root element"), c.doc;
	}, g.prototype = {
		startDocument: function() {
			var e = new o();
			this.doc = c(this.mimeType) ? e.createHTMLDocument(!1) : e.createDocument(this.defaultNamespace, "");
		},
		startElement: function(e, t, n, r) {
			var i = this.doc, a = i.createElementNS(e, n || t), o = r.length;
			y(this, a), this.currentElement = a, this.locator && _(this.locator, a);
			for (var s = 0; s < o; s++) {
				var e = r.getURI(s), c = r.getValue(s), n = r.getQName(s), l = i.createAttributeNS(e, n);
				this.locator && _(r.getLocator(s), l), l.value = l.nodeValue = c, a.setAttributeNode(l);
			}
		},
		endElement: function(e, t, n) {
			this.currentElement = this.currentElement.parentNode;
		},
		startPrefixMapping: function(e, t) {},
		endPrefixMapping: function(e) {},
		processingInstruction: function(e, t) {
			var n = this.doc.createProcessingInstruction(e, t);
			this.locator && _(this.locator, n), y(this, n);
		},
		ignorableWhitespace: function(e, t, n) {},
		characters: function(e, t, n) {
			if (e = v.apply(this, arguments)) {
				if (this.cdata) var r = this.doc.createCDATASection(e);
				else var r = this.doc.createTextNode(e);
				this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator && _(this.locator, r);
			}
		},
		skippedEntity: function(e) {},
		endDocument: function() {
			this.doc.normalize();
		},
		setDocumentLocator: function(e) {
			e && (e.lineNumber = 0), this.locator = e;
		},
		comment: function(e, t, n) {
			e = v.apply(this, arguments);
			var r = this.doc.createComment(e);
			this.locator && _(this.locator, r), y(this, r);
		},
		startCDATA: function() {
			this.cdata = !0;
		},
		endCDATA: function() {
			this.cdata = !1;
		},
		startDTD: function(e, t, n, r) {
			var i = this.doc.implementation;
			if (i && i.createDocumentType) {
				var a = i.createDocumentType(e, t, n, r);
				this.locator && _(this.locator, a), y(this, a), this.doc.doctype = a;
			}
		},
		reportError: function(e, t) {
			if (typeof this.onError == "function") try {
				this.onError(e, t, this);
			} catch (n) {
				throw new f("Reporting " + e + " \"" + t + "\" caused " + n, this.locator);
			}
			else console.error("[xmldom " + e + "]	" + t, function(e) {
				if (e) return "\n@#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]";
			}(this.locator));
		},
		warning: function(e) {
			this.reportError("warning", e);
		},
		error: function(e) {
			this.reportError("error", e);
		},
		fatalError: function(e, t) {
			throw this.reportError("fatalError", e), new f(e, this.locator, t);
		}
	}, "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(e) {
		g.prototype[e] = function() {
			return null;
		};
	}), e.__DOMHandler = g, e.DOMParser = h, e.normalizeLineEndings = m, e.onErrorStopParsing = function(e) {
		if (e === "error") throw "onErrorStopParsing";
	}, e.onWarningStopParsing = function() {
		throw "onWarningStopParsing";
	};
})), 
// node_modules/@xmldom/xmldom/lib/index.js
un = /* @__PURE__ */ e(((e) => {
	var t = nn();
	e.assign = t.assign, e.hasDefaultHTMLNamespace = t.hasDefaultHTMLNamespace, e.isHTMLMimeType = t.isHTMLMimeType, e.isValidMimeType = t.isValidMimeType, e.MIME_TYPE = t.MIME_TYPE, e.NAMESPACE = t.NAMESPACE;
	var n = rn();
	e.DOMException = n.DOMException, e.DOMExceptionName = n.DOMExceptionName, e.ExceptionCode = n.ExceptionCode, e.ParseError = n.ParseError;
	var r = on();
	e.Attr = r.Attr, e.CDATASection = r.CDATASection, e.CharacterData = r.CharacterData, e.Comment = r.Comment, e.Document = r.Document, e.DocumentFragment = r.DocumentFragment, e.DocumentType = r.DocumentType, e.DOMImplementation = r.DOMImplementation, e.Element = r.Element, e.Entity = r.Entity, e.EntityReference = r.EntityReference, e.LiveNodeList = r.LiveNodeList, e.NamedNodeMap = r.NamedNodeMap, e.Node = r.Node, e.NodeList = r.NodeList, e.Notation = r.Notation, e.ProcessingInstruction = r.ProcessingInstruction, e.Text = r.Text, e.XMLSerializer = r.XMLSerializer;
	var i = ln();
	e.DOMParser = i.DOMParser, e.normalizeLineEndings = i.normalizeLineEndings, e.onErrorStopParsing = i.onErrorStopParsing, e.onWarningStopParsing = i.onWarningStopParsing;
})), 
// node_modules/rdflib/esm/utils-js.js
dn = /* @__PURE__ */ l(n()), fn = /* @__PURE__ */ l(tn()), pn = /* @__PURE__ */ t({
	DOMParserFactory: () => tr,
	RDFArrayRemove: () => lr,
	callbackify: () => er,
	domToString: () => nr,
	dtstamp: () => ir,
	dumpNode: () => rr,
	heavyCompare: () => ar,
	heavyCompareSPO: () => or,
	linkRelationProperty: () => _n,
	log: () => B,
	mediaTypeClass: () => gn,
	output: () => sr,
	parseXML: () => cr,
	stackString: () => dr,
	string: () => hn,
	string_startswith: () => ur,
	uri: () => ot
}), mn = un(), hn = { template: function(e, t) {
	for (var n = e.split("%s"), r = "", i = 0; i < t.length; i++) t[i] += "", r += n[i] + t[i];
	return r + n.slice(t.length).join();
} };
function gn(e) {
	return e = e.split(";")[0].trim(), new z("http://www.w3.org/ns/iana/media-types/" + e + "#Resource");
}
function _n(e) {
	return new z("http://www.w3.org/ns/iana/link-relations/relation#" + e.trim());
}
function er(e, t) {
	e.callbacks = {};
	for (var n = t.length - 1; n >= 0; n--) e.callbacks[t[n]] = [];
	e.addHook = function(t) {
		e.callbacks[t] || (e.callbacks[t] = []);
	}, e.addCallback = function(t, n) {
		e.callbacks[t].push(n);
	}, e.removeCallback = function(t, n) {
		for (var r = 0; r < e.callbacks[t].length; r++) if (e.callbacks[t][r].name === n) return e.callbacks[t].splice(r, 1), !0;
		return !1;
	}, e.insertCallback = function(t, n) {
		e.callbacks[t].unshift(n);
	}, e.fireCallbacks = function(t, n) {
		var r = [], i = [], a = e.callbacks[t].length, o;
		let s;
		for (o = a - 1; o >= 0; o--) (s = e.callbacks[t][o]) && s.apply(e, n) && r.push(s);
		for (o = r.length - 1; o >= 0; o--) i.push(r[o]);
		for (o = a; o < e.callbacks[t].length; o++) i.push(e.callbacks[t][o]);
		e.callbacks[t] = i;
	};
}
function tr() {
	return window.DOMParser ? new mn.DOMParser() : window.ActiveXObject ? new ActiveXObject("Microsoft.XMLDOM") : !1;
}
function nr(e, t) {
	t ||= {};
	var n = [];
	t && t.selfClosing && t.selfClosing.split(" ").forEach(function(e) {
		n[e] = !0;
	});
	var r = [];
	return t && t.skipAttributes && t.skipAttributes.split(" ").forEach(function(e) {
		r[e] = !0;
	}), rr(e, t, n, r);
}
function rr(e, t, n, r) {
	var i, a = "", o = [!1];
	if (e.nodeType === void 0) return a;
	if (e.nodeType === 1) {
		if (e.hasAttribute("class") && t && t.classWithChildText && e.matches(t.classWithChildText.class)) a += e.querySelector(t.classWithChildText.element).textContent;
		else if (!(t && t.skipNodeWithClass && e.matches("." + t.skipNodeWithClass))) {
			var s = e.nodeName.toLowerCase();
			a += "<" + s;
			var c = [];
			for (i = e.attributes.length - 1; i >= 0; i--) {
				var l = e.attributes[i];
				if (!(r && r.length > 0 && r[l.name]) && !/^\d+$/.test(l.name)) {
					if (l.name === "class" && t && t.replaceClassItemWith && l.value.split(" ").indexOf(t.replaceClassItemWith.source) > -1) {
						var u = new RegExp(t.replaceClassItemWith.source, "g");
						l.value = l.value.replace(u, t.replaceClassItemWith.target).trim();
					}
					l.name === "class" && t && t.skipClassWithValue && t.skipClassWithValue === l.value || c.push(l.name + "='" + l.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&quot;") + "'");
				}
			}
			if (c.length > 0 && (t && t.sortAttributes && c.sort(function(e, t) {
				return e.toLowerCase().localeCompare(t.toLowerCase());
			}), a += " " + c.join(" ")), n && n.ename) a += " />";
			else {
				for (a += ">", a += s === "html" ? "\n  " : "", o.push(s === "style" || s === "script"), i = 0; i < e.childNodes.length; i++) a += rr(e.childNodes[i]);
				o.pop(), a += s === "body" ? "</" + s + ">\n" : "</" + s + ">";
			}
		}
	} else if (e.nodeType === 8) a += "<!--" + e.nodeValue + "-->";
	else if (e.nodeType === 3 || e.nodeType === 4) {
		var d = e.nodeValue.replace(/\n+$/, "");
		a += o[o.length - 1] ? d : d.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	} else console.log("Warning; Cannot handle serialising nodes of type: " + e.nodeType), console.log(e);
	return a;
}
function ir() {
	var e = /* @__PURE__ */ new Date(), t = e.getYear() + 1900, n = e.getMonth() + 1, r = e.getDate(), i = e.getUTCHours(), a = e.getUTCMinutes(), o = e.getSeconds();
	return n < 10 && (n = "0" + n), r < 10 && (r = "0" + r), i < 10 && (i = "0" + i), a < 10 && (a = "0" + a), o < 10 && (o = "0" + o), t + "-" + n + "-" + r + "T" + i + ":" + a + ":" + o + "Z";
}
function ar(e, t, n, r) {
	var i = function(e) {
		return e.termType === "BlankNode" ? null : e;
	}, a = function(e) {
		var t = n.statementsMatching(e).map(function(e) {
			return "" + i(e.subject) + " " + i(e.predicate) + " " + i(e.object);
		}).concat(n.statementsMatching(void 0, void 0, e).map(function(e) {
			return "" + i(e.subject) + " " + i(e.predicate) + " " + i(e.object);
		}));
		return t.sort(), t.join("\n");
	};
	let o = Object.prototype.hasOwnProperty.call(n, "compareTerms") ? n.compareTerms(e, t) : e.compareTerm(t);
	return e.termType === "BlankNode" && t.termType === "BlankNode" ? o === 0 ? 0 : a(e) > a(t) ? 1 : a(e) < a(t) ? -1 : o : r && e.uri && t.uri ? (r[e.uri] || e.uri).localeCompare(r[t.uri] || t.uri) : o;
}
function or(e, t, n, r) {
	return ar(e.subject, t.subject, n, r) || ar(e.predicate, t.predicate, n, r) || ar(e.object, t.object, n, r);
}
function sr(e) {
	var t = document.createElement("div");
	t.textContent = e, document.body.appendChild(t);
}
function cr(e, t) {
	return t ||= {}, typeof module < "u" && module && module.exports ? new mn.DOMParser().parseFromString(e, t.contentType || "application/xhtml+xml") : (typeof window < "u" && window.DOMParser ? new window.DOMParser() : new mn.DOMParser()).parseFromString(e, "application/xml");
}
function lr(e, t) {
	for (var n = 0; n < e.length; n++) if (e[n].subject.equals(t.subject) && e[n].predicate.equals(t.predicate) && e[n].object.equals(t.object) && e[n].why.equals(t.why)) {
		e.splice(n, 1);
		return;
	}
	throw Error("RDFArrayRemove: Array did not contain " + t + " " + t.why);
}
function ur(e, t) {
	return e.slice(0, t.length) === t;
}
function dr(e) {
	var t = "" + e + "\n";
	if (!e.stack) return t + "No stack available.\n";
	for (var n = e.stack.toString().split("\n"), r = [], i = 0; i < n.length; i++) {
		var a = n[i];
		if (a.indexOf("ecmaunit.js") > -1) break;
		a.charAt(0) == "(" && (a = "function" + a);
		var o = a.split("@");
		r.push(o);
	}
	for (var i = 0; i < r.length; i++) t += "  " + r[i][1] + "\n    " + r[i][0];
	return t;
}
// node_modules/rdflib/esm/xsd.js
function fr(e = _t) {
	return {
		boolean: e.namedNode("http://www.w3.org/2001/XMLSchema#boolean"),
		dateTime: e.namedNode("http://www.w3.org/2001/XMLSchema#dateTime"),
		decimal: e.namedNode("http://www.w3.org/2001/XMLSchema#decimal"),
		double: e.namedNode("http://www.w3.org/2001/XMLSchema#double"),
		integer: e.namedNode("http://www.w3.org/2001/XMLSchema#integer"),
		langString: e.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"),
		string: e.namedNode("http://www.w3.org/2001/XMLSchema#string")
	};
}
fr(_t);
// node_modules/rdflib/esm/serializer.js
var pr = /^[+-]?[0-9]+$/, mr = /^[+-]?[0-9]*\.[0-9]+$/, hr = /^[+-]?(?:[0-9]+\.[0-9]*|\.[0-9]+|[0-9]+)[eE][+-]?[0-9]+$/, gr = "http://www.w3.org/2001/XMLSchema#integer", _r = "http://www.w3.org/2001/XMLSchema#double";
function ei(e, t = []) {
	return e && (typeof e.value == "string" && t.push(e.value), e.termType === "Collection" ? e.elements.forEach((e) => ei(e, t)) : e.termType === "Graph" && e.statements.forEach((e) => ei(e.object, t))), t;
}
var ti = [
	"@id",
	"@type",
	"@context",
	"@language",
	"@index",
	"@direction"
];
function ni(e, t) {
	if (typeof e == "string") {
		let n = t.get(e);
		return n ? {
			"@value": n.value,
			"@type": n.datatype.value
		} : e;
	}
	if (Array.isArray(e)) return e.map((e) => ni(e, t));
	if (typeof e != "object" || !e) return e;
	let n = {};
	for (let r of Object.keys(e)) n[r] = ti.includes(r) ? e[r] : ni(e[r], t);
	return n;
}
function ri(e) {
	return new ii(e);
}
var ii = class e {
	constructor(e) {
		p(this, "_notQNameChars", "	\r\n !\"#$%&'()*,+/;<=>?@[\\]^`{|}~"), p(this, "_notNameChars", this._notQNameChars + ":"), p(this, "validPrefix", /* @__PURE__ */ new RegExp(/^[a-zA-Z][a-zA-Z0-9]*$/)), p(this, "forbidden1", /* @__PURE__ */ new RegExp(/[\\"\b\f\r\v\t\n\u0080-\uffff]/gm)), p(this, "forbidden3", /* @__PURE__ */ new RegExp(/[\\"\b\f\r\v\u0080-\uffff]/gm)), this.flags = "", this.base = null, this.prefixes = [], this.namespaces = [];
		let t = Object.keys((0, dn.default)());
		for (let e in t) {
			let n = (0, dn.default)()[t[e]](""), r = t[e];
			this.prefixes[n] = r, this.namespaces[r] = n;
		}
		this.suggestPrefix("rdf", "http://www.w3.org/1999/02/22-rdf-syntax-ns#"), this.suggestPrefix("xml", "reserved:reservedForFutureUse"), this.namespacesUsed = [], this.keywords = ["a"], this.prefixchars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", this.incoming = null, this.formulas = [], this.store = e, this.rdfFactory = e.rdfFactory || _t, this.xsd = fr(this.rdfFactory);
	}
	setBase(e) {
		return this.base = e, this;
	}
	setFlags(e) {
		return this.flags = e || "", this;
	}
	toStr(e) {
		var t = e.toNT();
		return e.termType === "Graph" && (this.formulas[t] = e), t;
	}
	fromStr(e) {
		if (e[0] === "{") {
			var t = this.formulas[e];
			return t || console.log("No formula object for " + e), t;
		}
		return this.store.fromNT(e);
	}
	setNamespaces(e) {
		for (var t in e) this.setPrefix(t, e[t]);
		return this;
	}
	setPrefix(e, t) {
		if (e.slice(0, 7) !== "default" && e.slice(0, 2) !== "ns" && e && t) {
			for (let t in this.prefixes) this.prefixes[t] == e && delete this.prefixes[t];
			this.prefixes[t] = e, this.namespaces[e] = t;
		}
	}
	suggestPrefix(e, t) {
		e.slice(0, 7) !== "default" && e.slice(0, 2) !== "ns" && e && t && (e in this.namespaces || t in this.prefixes || (this.prefixes[t] = e, this.namespaces[e] = t));
	}
	suggestNamespaces(e) {
		for (var t in e) this.suggestPrefix(t, e[t]);
		return this;
	}
	checkIntegrity() {
		var e, t;
		for (e in this.namespaces) if (this.prefixes[this.namespaces[e]] !== e) throw Error("Serializer integity error 1: " + e + ", " + this.namespaces[e] + ", " + this.prefixes[this.namespaces[e]] + "!");
		for (t in this.prefixes) if (this.namespaces[this.prefixes[t]] !== t) throw Error("Serializer integity error 2: " + t + ", " + this.prefixs[t] + ", " + this.namespaces[this.prefixes[t]] + "!");
	}
	makeUpPrefix(e) {
		var t = e, n = function(t) {
			return !this.validPrefix.test(t) || t === "ns" || t in this.namespaces ? !1 : (this.prefixes[e] = t, this.namespaces[t] = e, t);
		}.bind(this);
		"#/".indexOf(t[t.length - 1]) >= 0 && (t = t.slice(0, -1));
		var r = t.lastIndexOf("/");
		r >= 0 && (t = t.slice(r + 1));
		for (var i = 0; i < t.length && this.prefixchars.indexOf(t[i]) >= 0;) i++;
		if ((t = t.slice(0, i)).length < 6 && n(t)) return t;
		if (n(t.slice(0, 3))) return t.slice(0, 3);
		if (n(t.slice(0, 2))) return t.slice(0, 2);
		if (n(t.slice(0, 4))) return t.slice(0, 4);
		if (n(t.slice(0, 1))) return t.slice(0, 1);
		if (n(t.slice(0, 5))) return t.slice(0, 5);
		this.validPrefix.test(t) || (t = "n");
		for (var a = 0;; a++) if (n(t.slice(0, 3) + a)) return t.slice(0, 3) + a;
	}
	rootSubjects(e) {
		for (var t = {}, n = {}, r = {}, i = 0; i < e.length; i++) {
			var a = e[i], o = function(e) {
				t.hasOwnProperty(e) || (t[e] = []), t[e].push(a.subject);
			};
			[
				a.subject,
				a.predicate,
				a.object
			].map(function(e) {
				e.termType === "BlankNode" ? r[e.toNT()] = !0 : e.termType === "Collection" && e.elements.forEach(function(e) {
					o(e);
				});
			}), o(e[i].object);
			var s = n[this.toStr(a.subject)];
			(s ||= []).push(a), n[this.toStr(a.subject)] = s;
		}
		var c = [];
		for (var l in n) if (n.hasOwnProperty(l)) {
			var u = this.fromStr(l);
			u.termType === "BlankNode" && t[u] && t[u].length === 1 || c.push(u);
		}
		this.incoming = t;
		for (var d = {}, f = 0; f < c.length; f++) d[c[f].toNT()] = !0;
		return {
			roots: c,
			subjects: n,
			rootsHash: d,
			incoming: t
		};
	}
	toN3(e) {
		return this.statementsToN3(e.statements);
	}
	isValidPNLocal(e) {
		if (e.length === 0) return !0;
		if (e[e.length - 1] === ".") return !1;
		for (var t = 0; t < e.length; t++) {
			var n = e[t];
			if (n !== "." && this._notNameChars.indexOf(n) >= 0) return !1;
		}
		return !0;
	}
	explicitURI(e) {
		return e = this.flags.indexOf("r") < 0 && this.base ? pt(this.base, e) : this.flags.indexOf("u") >= 0 ? function(e) {
			for (var t = "", n, r = 0; r < e.length; r++) n = e.charCodeAt(r), t += n > 65535 ? "\\U" + ("00000000" + n.toString(16)).slice(-8) : n > 126 ? "\\u" + ("0000" + n.toString(16)).slice(-4) : e[r];
			return t;
		}(e) : function(e) {
			return encodeURI(e);
		}(decodeURI(e)), "<" + e + ">";
	}
	statementsToNTriples(e) {
		var t = e.slice();
		t.sort();
		for (var n = "", r = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", i = this, a = this.store, o = this.rdfFactory, s = function(e) {
			if (e.termType !== "Collection") return i.atomicTermToN3(e);
			for (var t = e.elements, c = a.sym(r + "nil"), l = t.length - 1; l >= 0; l--) {
				var u = o.blankNode();
				n += s(u) + " " + s(a.sym(r + "first")) + " " + s(t[l]) + ".\n", n += s(u) + " " + s(a.sym(r + "rest")) + " " + s(c) + ".\n", c = u;
			}
			return i.atomicTermToN3(c);
		}, c = 0; c < t.length; c++) {
			var l = t[c], u = "";
			u += s(l.subject) + " ", u += s(l.predicate) + " ", u += s(l.object) + " ", this.flags.indexOf("q") >= 0 && (u += s(l.why) + " "), u += ".\n", n += u;
		}
		return n;
	}
	statementsToN3(t) {
		var n = this.store, r = { "http://www.w3.org/1999/02/22-rdf-syntax-ns#type": "aaa:00" };
		t.sort(function(e, t) {
			return or(e, t, n, r);
		}), this.base && !this.defaultNamespace && (this.defaultNamespace = this.base + "#");
		var i = {};
		this.flags.indexOf("s") < 0 && (i["http://www.w3.org/2002/07/owl#sameAs"] = "="), this.flags.indexOf("t") < 0 && (i["http://www.w3.org/1999/02/22-rdf-syntax-ns#type"] = "a"), this.flags.indexOf("i") < 0 && (i["http://www.w3.org/2000/10/swap/log#implies"] = "=>");
		var a = function(e) {
			for (var t = "", n = 0; n < e; n++) t += " ";
			return t;
		}, o = function(e) {
			for (var t = "", n = 0; n < e.length; n++) {
				var r = e[n], i = typeof r == "string" ? r : o(r);
				if (n !== 0) {
					var a = t.slice(-1) || " ";
					i === "," || i === ";" || i === "." && !"0123456789.:".includes(a) || (t += " ");
				}
				t += i;
			}
			return t;
		}, s = function(e, t) {
			var n = "", r = 1e5;
			t === void 0 && (t = -1);
			for (var i = 0; i < e.length; i++) {
				var c = e[i];
				if (typeof c != "string") {
					var l = s(c, t + 1);
					if (l.length < 10 * (80 - 4 * t) && l.indexOf("\"\"\"") < 0) {
						var u = o(c);
						u.length < 80 - 4 * t && (c = u, l = "");
					}
					l && (r = 1e4), n += l;
				}
				if (typeof c == "string") {
					if (c.length === 1 && n.slice(-1) === "\n" && ",.;".indexOf(c) >= 0) {
						n = n.slice(0, -1), c == "." && "0123456789.:".includes(n.charAt(n.length - 1)) && (n += " ", r += 1), n += c + "\n", r += 1;
						continue;
					}
					if (r < 4 * t + 4 || r + c.length + 1 < 80 && ";.".indexOf(n[n.length - 2]) < 0) n = n.slice(0, -1) + " " + c + "\n", r += c.length + 1;
					else {
						let e = a(4 * t) + c;
						n += e + "\n", r = e.length, t < 0 && (n += "\n", r = 1e5);
					}
				}
			}
			return n;
		}, c = function(e) {
			for (var t = this.rootSubjects(e), n = t.roots, r = [], i = 0; i < n.length; i++) {
				var a = n[i];
				r.push(l(a, t));
			}
			return r;
		}.bind(this);
		function l(e, t) {
			return e.termType === "BlankNode" && !t.incoming[e] ? d(e, t, !0).concat(["."]) : [
				f(e, t),
				u(e, t),
				"."
			];
		}
		var u = function(e, t) {
			var n = [], r = null, a = t.subjects[this.toStr(e)] || [];
			if (a === void 0) throw Error("Cant find statements for " + e);
			for (var o = [], s = 0; s < a.length; s++) {
				var c = a[s];
				c.predicate.uri === r ? o.push(",") : (r && (n = n.concat([o]).concat([";"]), o = []), n.push(i[c.predicate.uri] ? i[c.predicate.uri] : f(c.predicate, t))), r = c.predicate.uri, o.push(d(c.object, t));
			}
			return n = n.concat([o]);
		}.bind(this), d = function(e, t, n) {
			return e.termType === "BlankNode" && (n || t.rootsHash[e.toNT()] === void 0) ? t.subjects[this.toStr(e)] ? [
				"[",
				u(e, t),
				"]"
			] : "[]" : f(e, t);
		}.bind(this);
		e.prototype.termToN3 = f;
		var f = function(e, t) {
			var n, r;
			switch (e.termType) {
				case "Graph": return r = ["{"], (r = r.concat(c(e.statements))).concat(["}"]);
				case "Collection":
					for (r = ["("], n = 0; n < e.elements.length; n++) r.push([d(e.elements[n], t)]);
					return r.push(")"), r;
				default: return this.atomicTermToN3(e);
			}
		}.bind(this), p = function() {
			var e = "";
			for (var t in this.flags.indexOf("d") < 0 && this.defaultNamespace && (e += "@prefix : " + this.explicitURI(this.defaultNamespace) + ".\n"), this.prefixes) this.prefixes.hasOwnProperty(t) && this.namespacesUsed[t] && (e += "@prefix " + this.prefixes[t] + ": " + this.explicitURI(t) + ".\n");
			return e + "\n";
		}.bind(this), m = c(t);
		return p() + s(m);
	}
	atomicTermToN3(e, t) {
		switch (e.termType) {
			case "BlankNode":
			case "Variable": return e.toNT();
			case "Literal":
				var n = e.value;
				if (typeof n != "string") throw TypeError("Value of RDF literal node must be a string");
				if (e.datatype && this.flags.indexOf("x") < 0) switch (e.datatype.uri) {
					case "http://www.w3.org/2001/XMLSchema#integer":
						if (!pr.test(n)) break;
						return n;
					case "http://www.w3.org/2001/XMLSchema#decimal":
						if (!mr.test(n)) break;
						return n;
					case "http://www.w3.org/2001/XMLSchema#double":
						if (!hr.test(n)) break;
						return n;
					case "http://www.w3.org/2001/XMLSchema#boolean":
						if (n === "true") return "true";
						if (n === "false") return "false";
				}
				var r = this.stringToN3(e.value, this.flags);
				return e.language ? r += "@" + e.language : e.datatype.equals(this.xsd.string) || (r += "^^" + this.atomicTermToN3(e.datatype, t)), r;
			case "NamedNode": return this.symbolToN3(e);
			case "DefaultGraph": return "";
			default: throw Error("Internal: atomicTermToN3 cannot handle " + e + " of termType: " + e.termType);
		}
	}
	stringToN3(e, t) {
		t ||= "e";
		var n = "", r, i, a, o, s;
		for (e.length > 20 && e.slice(-1) !== "\"" && t.indexOf("n") < 0 && (e.indexOf("\n") > 0 || e.indexOf("\"") > 0) ? (o = "\"\"\"", s = this.forbidden3) : (o = "\"", s = this.forbidden1), r = 0; r < e.length && (s.lastIndex = 0, s.exec(e.slice(r)) != null);) {
			i = r + s.lastIndex - 1, n += e.slice(r, i);
			var c = e[i];
			c === "\"" && o === "\"\"\"" && e.slice(i, i + 3) !== "\"\"\"" ? n += c : (a = "\b\f\r	\v\n\\\"".indexOf(c)) >= 0 ? n += "\\" + "bfrtvn\\\""[a] : t.indexOf("e") >= 0 ? n += "\\u" + ("000" + c.charCodeAt(0).toString(16).toLowerCase()).slice(-4) : n += c, r = i + 1;
		}
		return o + n + e.slice(r) + o;
	}
	symbolToN3(e) {
		var t = e.uri, n = t.indexOf("#");
		if (n < 0 && this.flags.indexOf("/") < 0 && (n = t.lastIndexOf("/")), n >= 0 && this.flags.indexOf("p") < 0 && (t.indexOf("http") === 0 || t.indexOf("ws") === 0 || t.indexOf("file") === 0)) {
			var r = t.slice(n + 1), i = t.slice(0, n + 1), a = t.indexOf("://") + 4, o = this.base ? this.base.slice(0, Math.max(this.base.lastIndexOf("/"), this.base.lastIndexOf("#")) + 1) : null, s = o && i === o, c = this.flags.indexOf("o") >= 0 && r.indexOf(".") >= 0;
			if (!s && !c && i.length > a && this.isValidPNLocal(r)) {
				if (this.defaultNamespace && this.defaultNamespace === i && this.flags.indexOf("d") < 0) return this.flags.indexOf("k") >= 0 && this.keywords.indexOf(r) < 0 ? r : ":" + r;
				var l = this.prefixes[i];
				if (l ||= this.makeUpPrefix(i)) return this.namespacesUsed[i] = !0, l + ":" + r;
			}
		}
		return this.explicitURI(t);
	}
	writeStore(e) {
		var t = this.store, n = t.fetcher, r = n && n.appNode;
		for (var i in this.store.index[3]) {
			var a = t.fromNT(i);
			r && a.equals(r) || e("\n" + this.atomicTermToN3(a) + " " + this.atomicTermToN3(t.sym("http://www.w3.org/2000/10/swap/log#semantics")) + " { " + this.statementsToN3(t.statementsMatching(void 0, void 0, void 0, a)) + " }.\n");
		}
		t.statementsMatching(void 0, t.sym("http://www.w3.org/2007/ont/link#requestedURI")).map(function(n) {
			e("\n<" + n.object.value + "> log:metadata {\n");
			var r = t.statementsMatching(void 0, void 0, void 0, n.subject);
			e(this.statementsToN3(this.statementsToN3(r))), e("}.\n");
		});
		var o = [];
		r && o.push(r);
		var s = [];
		o.map(function(e) {
			s = s.concat(t.statementsMatching(void 0, void 0, void 0, e));
		}), e(this.statementsToN3(s));
	}
	statementsToXML(e) {
		var t = [];
		t["http://www.w3.org/1999/02/22-rdf-syntax-ns#"] = !0;
		var n = "http://www.w3.org/1999/02/22-rdf-syntax-ns#_", r = function(e) {
			for (var t = "", n = 0; n < e; n++) t += " ";
			return t;
		}, i = function(e) {
			for (var t = "", n = 0; n < e.length; n++) {
				var r = e[n], a = typeof r == "string" ? r : i(r);
				t += a;
			}
			return t;
		}, a = function(e, t) {
			var n = "", o, s = 1e5;
			t ||= 0;
			for (var c = 0; c < e.length; c++) {
				var l = e[c];
				if (typeof l != "string") {
					var u = a(l, t + 1);
					u.length < 10 * (80 - 4 * t) && u.indexOf("\"\"\"") < 0 && (o = i(l)).length < 80 - 4 * t && (l = "   " + o, u = ""), u && (s = 1e4), n += u;
				}
				typeof l == "string" && (s < 4 * t + 4 ? (n = n.slice(0, -1) + " " + l + "\n", s += l.length + 1) : (o = r(4 * t) + l, n += o + "\n", s = o.length));
			}
			return n;
		}, o = function(e) {
			this.suggestPrefix("rdf", "http://www.w3.org/1999/02/22-rdf-syntax-ns#");
			for (var t = this.rootSubjects(e), n = t.roots, r = [], i = 0; i < n.length; i++) {
				var a = n[i];
				r.push(l(a, t));
			}
			return r;
		}.bind(this);
		function s(e) {
			return e === void 0 ? "@@@undefined@@@@" : e.replace(/[&<"]/g, function(e) {
				switch (e[0]) {
					case "&": return "&amp;";
					case "<": return "&lt;";
					case "\"": return "&quot;";
				}
			});
		}
		var c = function(e) {
			return s(this.base ? pt(this.base, e.uri) : e.uri);
		}.bind(this), l = function(e, t) {
			var r = [], i, a, o, p, m = t.subjects[this.toStr(e)];
			if (m === void 0) return d(e, t);
			m.sort(function(e, t) {
				var r = e.predicate.uri, i = t.predicate.uri;
				if (r.substring(0, n.length) === n || i.substring(0, n.length) === n) return r.localeCompare(i);
				var a = r.substring(n.length), o = i.substring(n.length), s = parseInt(a, 10), c = parseInt(o, 10);
				return isNaN(s) || isNaN(c) || s !== a || c !== o ? r.localeCompare(i) : s - c;
			});
			for (var h = 0; h < m.length; h++) if ((o = m[h]).predicate.uri === "http://www.w3.org/1999/02/22-rdf-syntax-ns#type" && !i && o.object.termType === "NamedNode") i = o.object;
			else {
				if ((p = o.predicate).uri.substr(0, n.length) === n) {
					var g = p.uri.substr(n.length);
					g === parseInt(g, 10).toString() && (p = this.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#li"));
				}
				switch (a = f(p), o.object.termType) {
					case "BlankNode":
						r = t.incoming[o.object].length === 1 ? r.concat([
							"<" + a + " rdf:parseType=\"Resource\">",
							l(o.object, t),
							"</" + a + ">"
						]) : r.concat(["<" + a + " rdf:nodeID=\"" + o.object.toNT().slice(2) + "\"/>"]);
						break;
					case "NamedNode":
						r = r.concat(["<" + a + " rdf:resource=\"" + c(o.object) + "\"/>"]);
						break;
					case "Literal":
						r = r.concat(["<" + a + (o.object.language ? " xml:lang=\"" + o.object.language + "\"" : o.object.datatype.equals(this.xsd.string) ? "" : " rdf:datatype=\"" + s(o.object.datatype.uri) + "\"") + ">" + s(o.object.value) + "</" + a + ">"]);
						break;
					case "Collection":
						r = r.concat([
							"<" + a + " rdf:parseType=\"Collection\">",
							u(o.object, t),
							"</" + a + ">"
						]);
						break;
					default: throw Error("Can't serialize object of type " + o.object.termType + " into XML");
				}
			}
			var _ = i ? f(i) : "rdf:Description", v = "";
			return e.termType === "BlankNode" ? t.incoming[e] && t.incoming[e].length === 1 || (v = " rdf:nodeID=\"" + e.toNT().slice(2) + "\"") : v = " rdf:about=\"" + c(e) + "\"", [
				"<" + _ + v + ">",
				r,
				"</" + _ + ">"
			];
		}.bind(this);
		function u(e, t) {
			for (var n = [], r = 0; r < e.elements.length; r++) n.push(l(e.elements[r], t));
			return n;
		}
		var d = function(e, t) {
			var n = [], r = t.subjects[this.toStr(e)];
			if (!r) return n;
			r.sort();
			for (var i = 0; i < r.length; i++) {
				var a = r[i];
				switch (a.object.termType) {
					case "BlankNode":
						n = t.rootsHash[a.object.toNT()] ? n.concat(["<" + f(a.predicate) + " rdf:nodeID=\"" + a.object.toNT().slice(2) + "\">", "</" + f(a.predicate) + ">"]) : n.concat([
							"<" + f(a.predicate) + " rdf:parseType=\"Resource\">",
							d(a.object, t),
							"</" + f(a.predicate) + ">"
						]);
						break;
					case "NamedNode":
						n = n.concat(["<" + f(a.predicate) + " rdf:resource=\"" + c(a.object) + "\"/>"]);
						break;
					case "Literal":
						n = n.concat(["<" + f(a.predicate) + (a.object.language ? " xml:lang=\"" + a.object.language + "\"" : a.object.datatype.equals(this.xsd.string) ? "" : " rdf:datatype=\"" + s(a.object.datatype.value) + "\"") + ">" + s(a.object.value) + "</" + f(a.predicate) + ">"]);
						break;
					case "Collection":
						n = n.concat([
							"<" + f(a.predicate) + " rdf:parseType=\"Collection\">",
							u(a.object, t),
							"</" + f(a.predicate) + ">"
						]);
						break;
					default: throw Error("Can't serialize object of type " + a.object.termType + " into XML");
				}
			}
			return n;
		}.bind(this), f = function(e) {
			var n = e.uri, r = n.indexOf("#");
			if (r < 0 && this.flags.indexOf("/") < 0 && (r = n.lastIndexOf("/")), r < 0) throw Error("Cannot make qname out of <" + n + ">");
			for (var i = r + 1; i < n.length; i++) if (this._notNameChars.indexOf(n[i]) >= 0) throw Error("Invalid character \"" + n[i] + "\" cannot be in XML qname for URI: " + n);
			var a = n.slice(r + 1), o = n.slice(0, r + 1);
			if (this.defaultNamespace && this.defaultNamespace === o && this.flags.indexOf("d") < 0) return a;
			var s = this.prefixes[o];
			return s ||= this.makeUpPrefix(o), t[o] = !0, s + ":" + a;
		}.bind(this), p = o(e), m = "<rdf:RDF";
		for (var h in this.defaultNamespace && (m += " xmlns=\"" + s(this.defaultNamespace) + "\""), t) if (t.hasOwnProperty(h)) {
			var g = this.base && this.flags.includes("z") ? pt(this.base, h) : h;
			m += "\n xmlns:" + this.prefixes[h] + "=\"" + s(g) + "\"";
		}
		return m += ">", a([
			m,
			p,
			"</rdf:RDF>"
		], -1);
	}
	statementsToJsonld(e) {
		let t = /* @__PURE__ */ new Map(), n = function(e) {
			let t = "rdflib-jsonld-literal-", n = e.flatMap((e) => ei(e.object));
			for (; n.some((e) => e.startsWith(t));) t += "x";
			return t;
		}(e), r = (e) => {
			if (e.termType === "Collection") {
				let t = e.elements.map(r);
				if (t.every((t, n) => t === e.elements[n])) return e;
				let n = Object.assign(Object.create(Object.getPrototypeOf(e)), e);
				return n.elements = t, n;
			}
			if (e.termType === "Graph") {
				let t = i(e.statements);
				if (t === e.statements) return e;
				let n = Object.assign(Object.create(Object.getPrototypeOf(e)), e);
				return n.statements = t, n;
			}
			if (!function(e) {
				if (e.termType !== "Literal" || !e.datatype) return !1;
				let t = e.datatype.value;
				if (t === gr) {
					let t = parseInt(e.value, 10);
					return !Number.isSafeInteger(t) || String(t) !== e.value;
				}
				return t === _r && !hr.test(e.value);
			}(e)) return e;
			let a = n + t.size;
			return t.set(a, e), this.rdfFactory.literal(a);
		}, i = (e) => {
			let t = !1, n = e.map((e) => {
				let n = r(e.object);
				if (n === e.object) return e;
				t = !0;
				let i = Object.assign(Object.create(Object.getPrototypeOf(e)), e);
				return i.object = n, i;
			});
			return t ? n : e;
		}, a = this.statementsToN3(i(e)), o = fn.parse(a), s = t.size ? ni(o, t) : o;
		return JSON.stringify(s, null, 2);
	}
};
// node_modules/rdflib/esm/serialize.js
function ai(e, t, n, r, i, a) {
	n ||= e?.value;
	let o = a || {};
	r ||= "text/turtle";
	var s = void 0;
	try {
		var c = ri(t);
		o.flags && c.setFlags(o.flags);
		var l = t.statementsMatching(void 0, void 0, void 0, e);
		switch ("namespaces" in t && c.suggestNamespaces(t.namespaces), o.namespaces && c.setNamespaces(o.namespaces), c.setBase(n), r) {
			case O: return s = c.statementsToXML(l), u(null, s);
			case E:
			case ee: return s = c.statementsToN3(l), u(null, s);
			case re:
			case ie: return c.setFlags("si" + (o.flags ? " " + o.flags : "")), s = c.statementsToN3(l), u(null, s);
			case D: return c.setFlags("deinprstux"), s = c.statementsToNTriples(l), u(null, s);
			case T: return c.setFlags("si dr" + (o.flags ? " " + o.flags : "")), s = c.statementsToJsonld(l), u(null, s);
			case ne:
			case te: return c.setFlags("deinprstux q"), s = c.statementsToNTriples(l), u(null, s);
			default: throw Error("Serialize: Content-type " + r + " not supported for data write.");
		}
	} catch (e) {
		if (i) return i(e, void 0);
		throw e;
	}
	function u(e, t) {
		if (i) i(e, t);
		else return t;
	}
}
// node_modules/rdflib/esm/utils.js
var oi = [
	"blankNode",
	"defaultGraph",
	"literal",
	"namedNode",
	"quad",
	"variable",
	"supports"
], si = {
	first: "http://www.w3.org/1999/02/22-rdf-syntax-ns#first",
	rest: "http://www.w3.org/1999/02/22-rdf-syntax-ns#rest",
	nil: "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil"
};
function ci(e, t, n) {
	let r = [];
	return n.reduce((t, n, i, a) => {
		r.push(e.quad(t, e.namedNode(si.first), a[i]));
		let o;
		return i < a.length - 1 ? (o = e.blankNode(), r.push(e.quad(t, e.namedNode(si.rest), o))) : r.push(e.quad(t, e.namedNode(si.rest), e.namedNode(si.nil))), o;
	}, t), r;
}
function li(e, t, n = 0) {
	var r = e.length;
	for (n < 0 && (n = r + n); n < r; n++) if (e[n] === t) return n;
	return -1;
}
// node_modules/rdflib/esm/formula.js
var ui = class e extends h {
	constructor(e = [], t = [], n = [], r = [], i = {}) {
		super(""), this.statements = e, this.constraints = t, this.initBindings = n, this.optional = r, p(this, "termType", C), p(this, "classOrder", m.Graph), p(this, "fetcher", void 0), p(this, "isVar", 0), p(this, "ns", en), p(this, "rdfFactory", void 0), this.rdfFactory = i && i.rdfFactory || _t;
		for (let e of oi) this[e] = (...t) => this.rdfFactory[e](...t);
	}
	add(e, t, n, r) {
		return arguments.length === 1 && e.forEach((e) => this.add(e.subject, e.predicate, e.object, e.graph)), this.statements.push(this.rdfFactory.quad(e, t, n, r));
	}
	addStatement(e) {
		return this.add(e);
	}
	bnode(e) {
		return this.rdfFactory.blankNode(e);
	}
	addAll(e) {
		e.forEach((e) => {
			this.add(e.subject, e.predicate, e.object, e.graph);
		});
	}
	any(e, t, n, r) {
		let i = this.anyStatementMatching(e, t, n, r);
		return i == null ? null : e == null ? i.subject : t == null ? i.predicate : n == null ? i.object : null;
	}
	anyValue(e, t, n, r) {
		let i = this.any(e, t, n, r);
		return i ? i.value : void 0;
	}
	anyJS(e, t, n, r) {
		let i = this.any(e, t, n, r);
		return i ? h.toJS(i) : void 0;
	}
	anyStatementMatching(e, t, n, r) {
		let i = this.statementsMatching(e, t, n, r, !0);
		if (i && i.length !== 0) return i[0];
	}
	id(e) {
		return this.rdfFactory.id(e);
	}
	statementsMatching(e, t, n, r, i) {
		let a = this.statements.filter((i) => (!e || e.equals(i.subject)) && (!t || t.equals(i.predicate)) && (!n || n.equals(i.object)) && (!r || r.equals(i.graph)));
		return i ? a.length === 0 ? [] : [a[0]] : a;
	}
	bottomTypeURIs(e) {
		let t, n, r, i, a, o;
		t = [];
		for (let s in e) if (e.hasOwnProperty(s)) {
			for (o = e[s], a = this.each(void 0, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), this.rdfFactory.namedNode(s)), n = !0, r = 0, i = a.length; r < i; r++) if (a[r].uri in e) {
				n = !1;
				break;
			}
			n && (t[s] = o);
		}
		return t;
	}
	collection() {
		return new _e();
	}
	each(e, t, n, r) {
		let i = [], a = this.statementsMatching(e, t, n, r, !1);
		if (e == null) for (let e = 0, t = a.length; e < t; e++) i.push(a[e].subject);
		else if (t == null) for (let e = 0, t = a.length; e < t; e++) i.push(a[e].predicate);
		else if (n == null) for (let e = 0, t = a.length; e < t; e++) i.push(a[e].object);
		else if (r == null) for (let e = 0, t = a.length; e < t; e++) i.push(new z(a[e].graph.value));
		return i;
	}
	equals(e) {
		return e ? this.hashString() === e.hashString() : !1;
	}
	findMembersNT(e) {
		let t, n, r, i, a, o, s, c, l, u, d, f, p, m;
		f = {}, f[e.toNT()] = !0, i = {}, o = this.transitiveClosure(f, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), !0);
		for (let e in o) if (o.hasOwnProperty(e)) {
			s = this.statementsMatching(void 0, this.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), this.fromNT(e));
			for (let e = 0, t = s.length; e < t; e++) p = s[e], i[p.subject.toNT()] = p;
			c = this.each(void 0, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#domain"), this.fromNT(e));
			for (let e = 0, n = c.length; e < n; e++) for (a = c[e], l = this.statementsMatching(void 0, a), r = 0, t = l.length; r < t; r++) p = l[r], i[p.subject.toNT()] = p;
			u = this.each(void 0, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#range"), this.fromNT(e));
			for (let e = 0, t = u.length; e < t; e++) for (a = u[e], d = this.statementsMatching(void 0, a), m = 0, n = d.length; m < n; m++) p = d[m], i[p.object.toNT()] = p;
		}
		return i;
	}
	findMemberURIs(e) {
		return this.NTtoURI(this.findMembersNT(e));
	}
	findSubClassesNT(e) {
		let t = {};
		return t[e.toNT()] = !0, this.transitiveClosure(t, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), !0);
	}
	findSuperClassesNT(e) {
		let t = {};
		return t[e.toNT()] = !0, this.transitiveClosure(t, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), !1);
	}
	findTypesNT(e) {
		let t, n, r, i, a, o, s, c, l;
		r = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", l = [], i = this.statementsMatching(e, void 0, void 0);
		for (let e = 0, t = i.length; e < t; e++) if ((c = i[e]).predicate.uri === r) l[c.object.toNT()] = c;
		else {
			a = this.each(c.predicate, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#domain"));
			for (let e = 0, t = a.length; e < t; e++) n = a[e], l[n.toNT()] = c;
		}
		o = this.statementsMatching(void 0, void 0, e);
		for (let e = 0, n = o.length; e < n; e++) {
			c = o[e], s = this.each(c.predicate, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#range"));
			for (let e = 0, n = s.length; e < n; e++) t = s[e], l[t.toNT()] = c;
		}
		return this.transitiveClosure(l, this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), !1);
	}
	findTypeURIs(e) {
		return this.NTtoURI(this.findTypesNT(e));
	}
	connectedStatements(e, t, n) {
		n ||= [];
		let r = [e], i = {}, a = {}, o = [], s = this, c = function(e) {
			let c = function(e) {
				e.termType === "BlankNode" && !i[e.value] && (i[e.value] = !0, r.push(e));
			}, l = s.statementsMatching(null, null, e, t).concat(s.statementsMatching(e, null, null, t));
			(l = l.filter(function(e) {
				if (n[e.predicate.value]) return !1;
				let t = e.toNT();
				return !a[t] && (a[t] = !0, !0);
			})).forEach(function(e) {
				c(e.subject), c(e.object);
			}), o = o.concat(l);
		};
		for (; r.length;) c(r.shift());
		return o;
	}
	formula(t) {
		return new e();
	}
	fromNT(e) {
		let t, n, r;
		switch (e[0]) {
			case "<": return this.sym(e.slice(1, -1));
			case "\"":
				if (t = r = void 0, (n = e.lastIndexOf("\"")) < e.length - 1) {
					if (e[n + 1] === "@") r = e.slice(n + 2);
					else if (e.slice(n + 1, n + 3) === "^^") t = this.fromNT(e.slice(n + 3));
					else throw Error("Can't convert string from NT: " + e);
				}
				return e = e.slice(1, n), e = e.replace(/\\"/g, "\""), e = e.replace(/\\n/g, "\n"), e = e.replace(/\\\\/g, "\\"), this.rdfFactory.literal(e, r || t);
			case "_": return this.rdfFactory.blankNode(e.slice(2));
			case "?": return new mt(e.slice(1));
		}
		throw Error("Can't convert from NT: " + e);
	}
	holds(e, t, n, r) {
		let i;
		if (arguments.length === 1) {
			if (!e) return !0;
			if (e instanceof Array) {
				for (i = 0; i < e.length; i++) if (!this.holds(e[i])) return !1;
				return !0;
			}
			if (ae(e)) return this.holds(e.subject, e.predicate, e.object, e.graph);
			if (e.statements) return this.holds(e.statements);
		}
		return this.anyStatementMatching(e, t, n, r) != null;
	}
	holdsStatement(e) {
		return this.holds(e.subject, e.predicate, e.object, e.graph);
	}
	list(e, t) {
		if (t.rdfFactory.supports.COLLECTIONS) {
			let n = t.rdfFactory.collection();
			return e.forEach(function(e) {
				n.append(e);
			}), n;
		}
		{
			let n = t.rdfFactory.blankNode(), r = ci(t.rdfFactory, n, e);
			return t.addAll(r), n;
		}
	}
	NTtoURI(e) {
		let t, n, r = {};
		for (t in e) e.hasOwnProperty(t) && (n = e[t], t[0] === "<" && (r[t.slice(1, -1)] = n));
		return r;
	}
	serialize(e, t, n, r) {
		return ai(n, this, e, t, void 0, r);
	}
	substitute(t) {
		let n = this.statements.map(function(e) {
			return e.substitute(t);
		}), r = new e();
		return r.addAll(n), r;
	}
	sym(e, t) {
		if (t) throw Error("This feature (kb.sym with 2 args) is removed. Do not assume prefix mappings.");
		return this.rdfFactory.namedNode(e);
	}
	the(e, t, n, r) {
		let i = this.any(e, t, n, r);
		return i ?? B.error("No value found for the() {" + e + " " + t + " " + n + "}."), i;
	}
	transitiveClosure(e, t, n) {
		let r, i, a, o, s, c, l = {};
		Object.assign(l, e);
		let u = {};
		for (;;) {
			if ((c = function() {
				for (let e in l) if (l.hasOwnProperty(e)) return e;
			}()) == null) return u;
			for (s = n ? this.each(void 0, t, this.fromNT(c)) : this.each(this.fromNT(c), t), i = 0, a = s.length; i < a; i++) r = s[i], (o = r.toNT()) in u || o in l || (l[o] = l[c]);
			u[c] = l[c], delete l[c];
		}
	}
	topTypeURIs(e) {
		let t, n, r, i, a, o, s;
		for (n in o = [], e) if (e.hasOwnProperty(n)) {
			for (s = e[n], i = 0, a = this.each(this.rdfFactory.namedNode(n), this.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf")), t = 0, r = a.length; t < r; t++) if (a[t].uri !== "http://www.w3.org/2000/01/rdf-schema#Resource") {
				i++;
				break;
			}
			i || (o[n] = s);
		}
		return o["http://www.w3.org/2000/01/rdf-schema#Resource"] && delete o["http://www.w3.org/2000/01/rdf-schema#Resource"], o["http://www.w3.org/2002/07/owl#Thing"] && delete o["http://www.w3.org/2002/07/owl#Thing"], o;
	}
	toString() {
		return "{" + this.statements.join("\n") + "}";
	}
	variable(e) {
		return new mt(e);
	}
	whether(e, t, n, r) {
		return this.statementsMatching(e, t, n, r, !1).length;
	}
};
// node_modules/rdflib/esm/node.js
h.fromValue = ge;
var di = h, fi = { xsd: en("http://www.w3.org/2001/XMLSchema#") };
h.toJS = function(e) {
	return M(e) ? e.elements.map(h.toJS) : le(e) ? e.datatype.equals(fi.xsd("boolean")) ? e.value === "1" || e.value === "true" : e.datatype.equals(fi.xsd("dateTime")) || e.datatype.equals(fi.xsd("date")) ? new Date(e.value) : e.datatype.equals(fi.xsd("integer")) || e.datatype.equals(fi.xsd("float")) || e.datatype.equals(fi.xsd("decimal")) ? Number(e.value) : e.value : e;
};
// node_modules/rdflib/esm/query.js
var pi = class {
	constructor(e, t) {
		this.pat = new ta(), this.vars = [], this.name = e, this.id = t;
	}
};
function mi(e, t, n, r) {
	function i(e) {
		var t = "", n;
		for (n in e) e.hasOwnProperty(n) && (t += "    " + n + " -> " + e[n]);
		return t;
	}
	function a(e) {
		var t = "Bindings: ", n, r = e.length;
		for (n = 0; n < r; n++) t += i(e[n][0]) + ";\n	";
		return t;
	}
	function o(e, t, n, r) {
		var i;
		if (e.length !== t.length) return [];
		if (!e.length) return [[[], null]];
		var a = function(e, t, n, r) {
			var i = n[e];
			if (i === void 0) {
				if (e.isVar) {
					var a = [];
					return a[e] = t, [[a, null]];
				}
				i = e;
			}
			if (!i.complexType) return r.redirections[i] && (i = r.redirections[i]), r.redirections[t] && (t = r.redirections[t]), i.equals(t) || i.uri && i.uri === "chrome:theSession" ? [[[], null]] : [];
			if (e instanceof Array) return t instanceof Array ? o(e, t, n) : [];
			throw Error("query.js: oops - code not written yet");
		}(e[0], t[0], n, r);
		if (a.length === 0) return a;
		var s = [], c, l = a.length, u, d, f, p, m, h;
		for (c = 0; c < l; c++) {
			for (p in u = a[c][0], h = [], u) u.hasOwnProperty(p) && (h[p] = u[p]);
			for (p in n) n.hasOwnProperty(p) && (h[p] = n[p]);
			for (i = o(e.slice(1), t.slice(1), h, r), f = i.length, d = 0; d < f; d++) {
				for (p in m = i[d][0], u) u.hasOwnProperty(p) && (m[p] = u[p]);
				s.push([m, null]);
			}
		}
		return s;
	}
	function s(e, t) {
		var n = t[e];
		return n === void 0 ? e : n;
	}
	function c(e, t) {
		var n = {}, r;
		for (r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
		for (r in t) t.hasOwnProperty(r) && (n[r] = t[r]);
		return n;
	}
	function l(e, t) {
		return this.trunkBindings = t, this.originalCallback = e, this.branches = [], this;
	}
	function u(e, t) {
		return this.count = 0, this.success = !1, this.done = !1, this.callback = e, this.onDone = t, this;
	}
	l.prototype.checkAllDone = function() {
		for (var e = 0; e < this.branches.length; e++) if (!this.branches[e].done) return;
		B.debug("OPTIONAL BIDNINGS ALL DONE:"), this.doCallBacks(this.branches.length - 1, this.trunkBindings);
	}, l.prototype.doCallBacks = function(e, t) {
		var n;
		if (e < 0) return this.originalCallback(t);
		for (n = 0; n < this.branches[e].results.length; n++) this.doCallBacks(e - 1, c(t, this.branches[e].results[n]));
	}, u.prototype.reportMatch = function(e) {
		this.callback(e), this.success = !0;
	}, u.prototype.reportDone = function() {
		this.done = !0, B.info("Mandatory query branch finished.***"), this.onDone !== void 0 && this.onDone();
	};
	var d = function(e) {
		return this.count = 0, this.done = !1, this.results = [], this.junction = e, e.branches.push(this), this;
	};
	d.prototype.reportMatch = function(e) {
		this.results.push(e);
	}, d.prototype.reportDone = function() {
		B.debug("Optional branch finished - results.length = " + this.results.length), this.results.length === 0 && (this.results.push({}), B.debug("Optional branch FAILED - that's OK.")), this.done = !0, this.junction.checkAllDone();
	};
	function f(e, t, n) {
		var r, i, a, o;
		for (t.nvars = 0, t.index = null, r = [
			t.subject,
			t.predicate,
			t.object,
			t.why
		], o = [
			e.subjectIndex,
			e.predicateIndex,
			e.objectIndex,
			e.whyIndex
		], a = 0; a < 4; a++) {
			let c = r[a];
			if (!(c.uri && c.uri === "chrome:theSession")) {
				if (c.isVar && n[c] === void 0) t.nvars++;
				else {
					if (c = s(r[a], n), e.redirections[e.id(c)] && (c = e.redirections[e.id(c)]), !(i = o[a][e.id(c)])) return t.index = [], !1;
					(t.index === null || t.index.length > i.length) && (t.index = i);
				}
			}
		}
		return t.index === null && (t.index = e.statements), !0;
	}
	function p(e, t) {
		return e.nvars === t.nvars ? e.index.length - t.index.length : e.nvars - t.nvars;
	}
	var m = 0, h = function(e, n, r, a, o, s, c) {
		B.debug("Match begins, Branch count now: " + c.count + " for " + c.pattern_debug);
		var u = n.statements;
		if (u.length === 0) {
			if (B.debug("FOUND MATCH WITH BINDINGS:" + i(r)), n.optional.length === 0) c.reportMatch(r);
			else {
				B.debug("OPTIONAL: " + n.optional);
				for (var f = new l(t, r), p = [], g = 0; g < n.optional.length; g++) p[g] = new d(f), p[g].pattern_debug = n.optional[g];
				for (g = 0; g < n.optional.length; g++) p[g].count = p[g].count + 1, h(e, n.optional[g], r, "", o, t, p[g]);
			}
			c.count--, B.debug("Match ends -- success , Branch count now: " + c.count + " for " + c.pattern_debug);
		} else {
			var v, y, b = u.length;
			if (o) {
				var x = "match" + m++, S = function(t, i) {
					var l = t.uri.split("#")[0];
					o.nowOrWhenFetched(l, void 0, function(i, l, u) {
						i || console.log("Error following link to <" + t.uri + "> in query: " + l), h(e, n, r, a, o, s, c);
					});
				};
				for (y = 0; y < b; y++) {
					if (v = u[y], r[v.subject] !== void 0 && r[v.subject].uri && o && o.getState(ct(r[v.subject].uri)) === "unrequested") {
						S(r[v.subject], x);
						return;
					}
					if (r[v.object] !== void 0 && r[v.object].uri && o && o.getState(ct(r[v.object].uri)) === "unrequested") {
						S(r[v.object], x);
						return;
					}
				}
			}
			_(e, n, r, a, o, s, c);
		}
	}, g = function(e, t) {
		var n = !0, r, i;
		for (r in e) e.hasOwnProperty(r) && t[r] && (i = t[r].test) && !i(e[r]) && (n = !1);
		return n;
	}, _ = function(e, t, n, r, s, c, l) {
		for (var u = t.statements, d = u.length, m = 0, _, v, y, b, x, S; m < d; m++) S = u[m], f(e, S, n);
		u.sort(p), S = u[0];
		var C = e.formula();
		C.optional = t.optional, C.constraints = t.constraints, C.statements = u.slice(1), B.debug(r + "match2 searching " + S.index.length + " for " + S + "; bindings so far=" + i(n));
		var w, T = S.index.length, E, ee, te = 0;
		for (w = 0; w < T; w++) for (ee = S.index[w], E = o([
			S.subject,
			S.predicate,
			S.object,
			S.why
		], [
			ee.subject,
			ee.predicate,
			ee.object,
			ee.why
		], n, e), B.info(r + " From first: " + E.length + ": " + a(E)), v = E.length, _ = 0; _ < v; _++) if (b = [], x = E[_][0], !g(x, t.constraints)) B.debug("Branch count CS: " + l.count);
		else {
			for (y in x) x.hasOwnProperty(y) && (b[y] = x[y]);
			for (y in n) n.hasOwnProperty(y) && (b[y] = n[y]);
			l.count++, te++, h(e, C, b, r + "  ", s, c, l);
		}
		l.count--, te === 0 && B.debug("Match2 fails completely on " + S), B.debug("Match2 ends, Branch count: " + l.count + " for " + l.pattern_debug), l.count === 0 && (B.debug("Branch finished."), l.reportDone());
	}, v = this;
	B.debug("Query on " + this.statements.length);
	var y = new u(t, r);
	y.count++, e.sync ? h(v, e.pat, e.pat.initBindings, "", n, t, y) : setTimeout(function() {
		h(v, e.pat, e.pat.initBindings, "", n, t, y);
	}, 0);
}
// node_modules/rdflib/esm/store.js
var hi = "http://www.w3.org/2002/07/owl#";
function gi(e, t, n, r) {
	var i = e.any(t, n, void 0);
	return i ? (e.equate(i, r), !0) : !1;
}
function _i(e, t, n, r) {
	var i = e.any(void 0, n, r);
	return i ? (e.equate(i, t), !0) : !1;
}
function ea(e, t, n, r, i) {
	e.typeCallback && e.typeCallback(e, r, i);
	var a = e.classActions[e.id(r)], o = !1;
	if (a) for (var s = 0; s < a.length; s++) o ||= a[s](e, t, n, r, i);
	return o;
}
var ta = class e extends ui {
	constructor(e, t = {}) {
		super(void 0, void 0, void 0, void 0, t), p(this, "updater", void 0), p(this, "namespaces", void 0), p(this, "classActions", void 0), p(this, "propertyActions", void 0), p(this, "redirections", void 0), p(this, "aliases", void 0), p(this, "HTTPRedirects", void 0), p(this, "subjectIndex", void 0), p(this, "predicateIndex", void 0), p(this, "objectIndex", void 0), p(this, "whyIndex", void 0), p(this, "index", void 0), p(this, "features", void 0), p(this, "_universalVariables", void 0), p(this, "_existentialVariables", void 0), p(this, "rdfArrayRemove", void 0), p(this, "dataCallbacks", []), p(this, "dataRemovalCallbacks", []), this.propertyActions = {}, this.classActions = {}, this.redirections = [], this.aliases = [], this.HTTPRedirects = [], this.subjectIndex = [], this.predicateIndex = [], this.objectIndex = [], this.whyIndex = [], this.index = [
			this.subjectIndex,
			this.predicateIndex,
			this.objectIndex,
			this.whyIndex
		], this.namespaces = {}, this.features = e || [], this.rdfArrayRemove = t.rdfArrayRemove || lr, t.dataCallback && (this.dataCallbacks = [t.dataCallback]), t.dataRemovalCallback && (this.dataRemovalCallbacks = [t.dataRemovalCallback]), this.initPropertyActions(this.features);
	}
	static get defaultGraphURI() {
		return tt;
	}
	substitute(t) {
		var n = this.statements.map(function(e) {
			return e.substitute(t);
		}), r = new e();
		return r.add(n), r;
	}
	addDataCallback(e) {
		this.dataCallbacks.push(e);
	}
	addDataRemovalCallback(e) {
		this.dataRemovalCallbacks.push(e);
	}
	applyPatch(e, t, n) {
		var r = this, i, a = null;
		function o(o) {
			if (e.delete) {
				i = e.delete, a && (i = i.substitute(a)), i = i.statements;
				var s = [], c = i.map(function(e) {
					var n = r.statementsMatching(e.subject, e.predicate, e.object, t);
					return n.length === 0 ? (s.push(e), null) : n[0];
				});
				if (s.length) return n("Could not find to delete: " + s.join("\n or "));
				c.map(function(e) {
					r.remove(e);
				});
			}
			e.insert && (i = e.insert, a && (i = i.substitute(a)), (i = i.statements).map(function(e) {
				e.graph = t, r.add(e.subject, e.predicate, e.object, e.graph);
			})), o();
		}
		if (e.where) {
			var s = new pi("patch");
			s.pat = e.where, s.pat.statements.map(function(e) {
				e.graph = new z(t.value);
			}), s.sync = !0;
			var c = [];
			r.query(s, function(e) {
				c.push(e);
			}, r.fetcher, function() {
				if (c.length === 0) return n("No match found to be patched:" + e.where);
				if (c.length > 1) return n("Patch ambiguous. No patch done.");
				a = c[0], o(n);
			});
		} else o(n);
	}
	declareExistential(e) {
		return this._existentialVariables ||= [], this._existentialVariables.push(e), e;
	}
	initPropertyActions(e) {
		this.propertyActions[this.rdfFactory.id(this.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"))] = [ea], li(e, "sameAs") >= 0 && (this.propertyActions[this.rdfFactory.id(this.rdfFactory.namedNode(`${hi}sameAs`))] = [function(e, t, n, r, i) {
			return e.equate(t, r), !0;
		}]), li(e, "InverseFunctionalProperty") >= 0 && (this.classActions[this.rdfFactory.id(this.rdfFactory.namedNode(`${hi}InverseFunctionalProperty`))] = [function(e, t, n, r, i) {
			return e.newPropertyAction(t, _i);
		}]), li(e, "FunctionalProperty") >= 0 && (this.classActions[this.rdfFactory.id(this.rdfFactory.namedNode(`${hi}FunctionalProperty`))] = [function(e, t, n, r, i) {
			return e.newPropertyAction(t, gi);
		}]);
	}
	addStatement(e) {
		return this.add(e.subject, e.predicate, e.object, e.graph), this.statements.length;
	}
	add(e, t, n, r) {
		var i;
		if (arguments.length === 1) {
			if (e instanceof Array) for (i = 0; i < e.length; i++) this.add(e[i]);
			else ue(e) ? this.add(e.subject, e.predicate, e.object, e.graph) : oe(e) && this.add(e.statements);
			return this;
		}
		var a, o;
		r ||= this.fetcher ? this.fetcher.appNode : this.rdfFactory.defaultGraph(), typeof e == "string" && (e = this.rdfFactory.namedNode(e)), t = di.fromValue(t);
		let s = di.fromValue(n);
		if (r = di.fromValue(r), !se(e)) throw Error("Subject is not a subject type");
		if (!P(t)) throw Error(`Predicate ${t} is not a predicate type`);
		if (!N(s)) throw Error(`Object ${s} is not an object type`);
		if (!pe(r)) throw Error("Why is not a graph type");
		this.predicateCallback && this.predicateCallback(this, t, r);
		var c = this.id(this.canon(t));
		a = this.propertyActions[c];
		var l = !1;
		if (a) for (i = 0; i < a.length; i++) l ||= a[i](this, e, t, s, r);
		if (this.holds(e, t, s, r)) return null;
		var u = [
			this.id(this.canon(e)),
			c,
			this.id(this.canon(s)),
			this.id(this.canon(r))
		];
		for (o = this.rdfFactory.quad(e, t, s, r), i = 0; i < 4; i++) {
			var d = this.index[i], f = u[i];
			d[f] || (d[f] = []), d[f].push(o);
		}
		this.statements.push(o);
		for (let e of this.dataCallbacks) e(o);
		return o;
	}
	canon(e) {
		if (!e) return e;
		let t = this.redirections[this.id(e)];
		if (t) return t;
		switch (e.termType) {
			case _: return new A(e.value);
			case x: return e;
			case b: return new nt();
			case S:
			case C: return e;
			case v: return new he(e.value, e.language, e.datatype);
			case g: return new z(e.value);
			case y: return new mt(e.value);
			default: throw Error(`Term Type not recognized for canonization: ${e.termType}`);
		}
	}
	check() {
		this.checkStatementList(this.statements);
		for (var e = 0; e < 4; e++) {
			var t = this.index[e];
			for (var n in t) t.hasOwnProperty(n) && this.checkStatementList(t[n], e);
		}
	}
	checkStatementList(e, t) {
		t === void 0 && (t = 0);
		for (var n = " found in " + [
			"subject",
			"predicate",
			"object",
			"why"
		][t] + " index.", r, i = 0; i < e.length; i++) {
			r = e[i];
			for (var a = [
				r.subject,
				r.predicate,
				r.object,
				r.graph
			], o = function(e, t) {
				for (var n = 0; n < e.length; n++) if (e[n].subject.equals(t.subject) && e[n].predicate.equals(t.predicate) && e[n].object.equals(t.object) && e[n].why.equals(t.graph)) return !0;
			}, s = 0; s < 4; s++) {
				var c = this.canon(a[s]), l = this.id(c);
				this.index[s][l] && o(this.index[s][l], r);
			}
			if (!o(this.statements, r)) throw Error("Statement list does not statement " + r + "@" + r.graph + n);
		}
	}
	close() {
		return this;
	}
	compareTerms(e, t) {
		return Object.prototype.hasOwnProperty.call(e, "compareTerm") ? e.compareTerm(t) : m[e.termType] < m[t.termType] ? -1 : m[e.termType] > m[t.termType] ? 1 : e.value < t.value ? -1 : +(e.value > t.value);
	}
	copyTo(e, t, n) {
		n ||= [];
		var r = this.statementsMatching(e);
		li(n, "two-direction") !== -1 && r.concat(this.statementsMatching(void 0, void 0, e));
		for (var i = 0; i < r.length; i++) {
			var a = r[i];
			switch (a.object.termType) {
				case "NamedNode":
					this.add(t, a.predicate, a.object);
					break;
				case "Literal":
				case "BlankNode":
				case "Collection": this.add(t, a.predicate, a.object.copy(this));
			}
			li(n, "delete") !== -1 && this.remove(a);
		}
	}
	equate(e, t) {
		let n = this.canon(e), r = this.canon(t);
		var i = this.compareTerms(n, r);
		return i ? i < 0 ? this.replaceWith(r, n) : this.replaceWith(n, r) : !0;
	}
	formula(t) {
		return new e(t);
	}
	get length() {
		return this.statements.length;
	}
	match(e, t, n, r) {
		return this.statementsMatching(di.fromValue(e), di.fromValue(t), di.fromValue(n), di.fromValue(r));
	}
	mentionsURI(e) {
		var t = "<" + e + ">";
		return !!this.subjectIndex[t] || !!this.objectIndex[t] || !!this.predicateIndex[t];
	}
	newExistential(e) {
		if (!e) return this.bnode();
		var t = this.sym(e);
		return this.declareExistential(t);
	}
	newPropertyAction(e, t) {
		var n = this.id(e);
		this.propertyActions[n] || (this.propertyActions[n] = []), this.propertyActions[n].push(t);
		for (var r = this.statementsMatching(void 0, e, void 0), i = !1, a = 0; a < r.length; a++) i ||= t(this, r[a].subject, e, r[a].object);
		return i;
	}
	newUniversal(e) {
		var t = this.sym(e);
		return this._universalVariables ||= [], this._universalVariables.push(t), t;
	}
	variable(e) {
		return new mt(e);
	}
	nextSymbol(e) {
		for (var t = 0;; t++) {
			var n = e.value + "#n" + t;
			if (!this.mentionsURI(n)) return this.sym(n);
		}
	}
	query(e, t, n, r) {
		return mi.call(this, e, t, n, r);
	}
	querySync(e) {
		var t = [], n = !1;
		if (e.sync = !0, mi.call(this, e, function(e) {
			t.push(e);
		}, null, function() {
			n = !0;
		}), !n) throw Error("Sync query should have called done function");
		return t;
	}
	remove(e) {
		if (e instanceof Array) {
			for (var t = 0; t < e.length; t++) this.remove(e[t]);
			return this;
		}
		if (oe(e)) return this.remove(e.statements);
		var n = this.statementsMatching(e.subject, e.predicate, e.object, e.graph);
		if (!n.length) throw Error("Statement to be removed is not on store: " + e);
		return this.removeStatement(n[0]), this;
	}
	removeDocument(e) {
		this.removeMetadata(e);
		for (var t = this.statementsMatching(void 0, void 0, void 0, e).slice(), n = 0; n < t.length; n++) this.removeStatement(t[n]);
		return this.removeMatches(e, null, null), this;
	}
	removeMetadata(e) {
		let t = this.sym("chrome://TheCurrentSession"), n = "http://www.w3.org/2007/ont/link#", r = this.statementsMatching(void 0, this.sym(`${n}requestedURI`), this.rdfFactory.literal(e.value), t).map((e) => e.subject);
		for (var i = 0; i < r.length; i++) {
			let e = r[i];
			if (e != null) {
				let r, i = this.any(e, this.sym(`${n}status`), null, t);
				if (i != null) {
					r = this.statementsMatching(i, this.sym(`${n}status`), null, t).slice();
					for (var a = 0; a < r.length; a++) this.removeStatement(r[a]);
				}
				let o = this.any(e, this.sym(`${n}response`), null, t);
				if (o != null) {
					r = this.statementsMatching(o, null, null, t).slice();
					for (var a = 0; a < r.length; a++) this.removeStatement(r[a]);
				}
				r = this.statementsMatching(e, null, null, t).slice();
				for (var a = 0; a < r.length; a++) this.removeStatement(r[a]);
			}
		}
		return this.removeMatches(this.sym(e.value), null, null, t), this;
	}
	removeMany(e, t, n, r, i) {
		for (var a = this.statementsMatching(e, t, n, r, !1), o = [], s = 0; s < a.length; s++) o.push(a[s]);
		for (i && (o = o.slice(0, i)), s = 0; s < o.length; s++) this.remove(o[s]);
	}
	removeMatches(e, t, n, r) {
		return this.removeMany(e, t, n, r), this;
	}
	removeStatement(e) {
		for (var t = [
			e.subject,
			e.predicate,
			e.object,
			e.graph
		], n = 0; n < 4; n++) {
			var r = this.canon(t[n]), i = this.id(r);
			this.index[n][i] && this.rdfArrayRemove(this.index[n][i], e);
		}
		this.rdfArrayRemove(this.statements, e);
		for (let t of this.dataRemovalCallbacks) t(e);
		return this;
	}
	removeStatements(e) {
		for (var t = 0; t < e.length; t++) this.remove(e[t]);
		return this;
	}
	replaceWith(e, t) {
		for (var n = this.id(e), r = this.id(t), i = function(e) {
			var t = e[n];
			if (t) {
				var i = e[r];
				e[r] = i ? t.concat(i) : t, delete e[n];
			}
		}, a = 0; a < 4; a++) i(this.index[a]);
		if (this.redirections[n] = t, e.value) {
			if (this.aliases[r] || (this.aliases[r] = []), this.aliases[r].push(e), this.aliases[n]) for (a = 0; a < this.aliases[n].length; a++) this.redirections[this.id(this.aliases[n][a])] = t, this.aliases[r].push(this.aliases[n][a]);
			this.add(t, this.sym("http://www.w3.org/2007/ont/link#uri"), e), this.fetcher && this.fetcher.nowKnownAs(e, t);
		}
		return i(this.classActions), i(this.propertyActions), !0;
	}
	allAliases(e) {
		var t = this.aliases[this.id(this.canon(e))] || [];
		return t.push(this.canon(e)), t;
	}
	sameThings(e, t) {
		if (e.equals(t)) return !0;
		var n = this.canon(e);
		if (!n) return !1;
		var r = this.canon(t);
		return r ? n.value === r.value : !1;
	}
	setPrefixForURI(e, t) {
		if (!(e === "tab" && this.namespaces.tab) && e.slice(0, 2) !== "ns" && e.slice(0, 7) !== "default") {
			for (let e in this.namespaces) this.namespaces[e] == t && delete this.namespaces[e];
			this.namespaces[e] = t;
		}
	}
	statementsMatching(e, t, n, r, i) {
		for (var a = [
			e,
			t,
			n,
			r
		], o = [], s = [], c = [], l = [], u = 0, d; u < 4; u++) o[u] = this.canon(di.fromValue(a[u])), o[u] ? (l.push(u), s[u] = this.id(o[u])) : c.push(u);
		if (l.length === 0) return this.statements;
		if (l.length === 1) return u = l[0], (d = this.index[u][s[u]]) && i && d.length > 1 && (d = d.slice(0, 1)), d ||= [];
		for (var f = 1e10, p, m = 0; m < l.length; m++) {
			if (u = l[m], !(d = this.index[u][s[u]])) return [];
			d.length < f && (f = d.length, p = m);
		}
		for (var h = l[p], g = this.index[h][s[h]], _ = l.slice(0, p).concat(l.slice(p + 1)), v = [], y = [
			"subject",
			"predicate",
			"object",
			"why"
		], b = 0; b < g.length; b++) {
			var x = g[b];
			for (m = 0; m < _.length; m++) if (u = _[m], !this.canon(x[y[u]]).equals(o[u])) {
				x = null;
				break;
			}
			if (x != null && (v.push(x), i)) break;
		}
		return v;
	}
	uris(e) {
		var t = this.canon(e), n = this.aliases[this.id(t)];
		if (!t.value) return [];
		var r = [t.value];
		if (n) for (var i = 0; i < n.length; i++) r.push(n[i].uri);
		return r;
	}
	serialize(e, t, n, r) {
		let i = r?.namespaces ? {
			...this.namespaces,
			...r.namespaces
		} : { ...this.namespaces };
		return r = {
			...r || {},
			namespaces: i
		}, ai(n, this, e, t, void 0, r);
	}
};
p(ta, "handleRDFType", void 0), ta.handleRDFType = ea;
// node_modules/rdflib/esm/lists.js
var na = en("http://www.w3.org/1999/02/22-rdf-syntax-ns#"), ra = {
	encode: function(e) {
		e = e.replace(/\r\n/g, "\n");
		for (var t = "", n = 0; n < e.length; n++) {
			var r = e.charCodeAt(n);
			r < 128 ? t += String.fromCharCode(r) : (r > 127 && r < 2048 ? t += String.fromCharCode(r >> 6 | 192) : (t += String.fromCharCode(r >> 12 | 224), t += String.fromCharCode(r >> 6 & 63 | 128)), t += String.fromCharCode(r & 63 | 128));
		}
		return t;
	},
	decode: function(e) {
		for (var t = "", n = 0; n < e.length;) {
			var r = e.charCodeAt(n);
			r < 128 ? (t += String.fromCharCode(r), n++) : r > 191 && r < 224 ? (t += String.fromCharCode((r & 31) << 6 | e.charCodeAt(n + 1) & 63), n += 2) : (t += String.fromCharCode((r & 15) << 12 | (e.charCodeAt(n + 1) & 63) << 6 | e.charCodeAt(n + 2) & 63), n += 3);
		}
		return t;
	}
}, ia = "http://www.w3.org/2000/10/swap/log#", aa = function(e) {
	return e;
}, oa = function(e) {
	return e;
}, sa = function(e) {
	if (e.length > 0) throw "missing.js: oops nnonempty dict not imp";
	return [];
}, ca = function(e) {
	return e.length;
}, la = function(e, t, n) {
	if (e.slice === void 0) throw "@@ mising.js: No .slice function for " + e + " of type " + typeof e;
	return n === void 0 || n == null ? e.slice(t) : e.slice(t, n);
}, ua = Error("dummy error stop iteration"), da = function(e) {
	return this.last = 0, this.li = e, this.next = function() {
		if (this.last == this.li.length) throw ua;
		return this.li[this.last++];
	}, this;
}, fa = function(e, t) {
	return e.indexOf(t);
}, pa = function(e, t) {
	if (!e) throw t ? "python Assertion failed: " + t : "(python) Assertion failed.";
};
String.prototype.encode = function(e) {
	if (e != "utf-8") throw "UTF8_converter: can only do utf-8";
	return ra.encode(this);
}, String.prototype.decode = function(e) {
	if (e != "utf-8") throw "UTF8_converter: can only do utf-8";
	return this;
};
var ma = function(e, t) {
	return dt(t, e);
}, ha = null, ga = 0, _a = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", eo = "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil", to = "http://www.w3.org/2002/07/owl#sameAs", no = "#", ro = "http://www.w3.org/2001/XMLSchema#integer", io = "http://www.w3.org/2001/XMLSchema#double", ao = "http://www.w3.org/2001/XMLSchema#decimal", oo = "http://www.w3.org/2001/XMLSchema#date", so = "http://www.w3.org/2001/XMLSchema#dateTime", co = "http://www.w3.org/2001/XMLSchema#boolean", lo = "	\r\n !\"#$%&'()*.,+/;<=>?@[\\]^`{|}~", uo = lo + ":", fo = /* @__PURE__ */ RegExp("^([-+]?(?:[0-9]+\\.[0-9]*|\\.[0-9]+|[0-9]+)[eE][-+]?[0-9]+|[-+]?[0-9]*\\.[0-9]+|[-+]?[0-9]+)", "g"), po = /* @__PURE__ */ RegExp("^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9](T[0-9][0-9]:[0-9][0-9](:[0-9][0-9](\\.[0-9]*)?)?)?Z?"), mo = /* @__PURE__ */ RegExp("[\\s#]"), ho = /* @__PURE__ */ RegExp("[\\\\\\r\\n\\\"]", "g"), go = /* @__PURE__ */ RegExp("^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*", "g");
function _o(e, t) {
	var n = e.charAt(t + 1);
	return n === "" || mo.test(n);
}
function es(e, t, n, r, i, a, o, s) {
	return new ts(e, t, n, r, i, a, o, s);
}
var ts = class {
	constructor(e, t, n, r, i, a, o, s) {
		t === void 0 && (t = null), n === void 0 && (n = ""), r === void 0 && (r = null), i === void 0 && (i = ""), a === void 0 && (a = null), o === void 0 && (o = ""), s === void 0 && (s = null), this._bindings = new sa([]), this._flags = o, n != "" && (pa(n.indexOf(":") >= 0, "Document URI not absolute: " + n), this._bindings[""] = n + "#"), this._store = e, i && e.setGenPrefix(i), this._thisDoc = n, this.source = e.sym(n), this.lines = 0, this.statementCount = 0, this.hasNil = !1, this.startOfLine = 0, this.previousLine = 0, this._genPrefix = i, this.keywords = new oa([
			"a",
			"this",
			"bind",
			"has",
			"is",
			"of",
			"true",
			"false"
		]), this.keywordsSet = 0, this._anonymousNodes = new sa([]), this._variables = new sa([]), this._parentVariables = new sa([]), this._reason = s, this._reason2 = null, this._baseURI = r || n || null, pa(!this._baseURI || this._baseURI.indexOf(":") >= 0), this._genPrefix ||= this._thisDoc ? this._thisDoc + "#_g" : RDFSink_uniqueURI(), this._formula = t ?? (this._thisDoc ? e.formula(n + "#_formula") : e.formula()), this._context = this._formula, this._parentContext = null;
	}
	here(e) {
		return this._genPrefix + "_L" + this.lines + "C" + (e - this.startOfLine + 1);
	}
	formula() {
		return this._formula;
	}
	loadStream(e) {
		return this.loadBuf(e.read());
	}
	loadBuf(e) {
		return this.startDoc(), this.feed(e), this.endDoc();
	}
	feed(e) {
		for (var t = e.decode("utf-8"), n = 0; n >= 0;) {
			var r = this.skipSpace(t, n);
			if (r < 0) return;
			var n = this.directiveOrStatement(t, r);
			if (n < 0) throw V(this._thisDoc, this.lines, t, r, "expected directive or statement");
		}
	}
	directiveOrStatement(e, t) {
		var n = this.skipSpace(e, t);
		if (n < 0) return n;
		var r = this.sparqlDirective(e, n);
		if (r >= 0) return r;
		var r = this.directive(e, n);
		if (r >= 0) return this.checkDot(e, r);
		var r = this.statement(e, n);
		return r >= 0 ? this.checkDot(e, r) : r;
	}
	tok(e, t, n) {
		if (t.slice(n, n + 1) == "@") var n = n + 1;
		else if (li(this.keywords, e) < 0) return -1;
		var r = n + ca(e);
		return t.slice(n, r) == e && lo.indexOf(t.charAt(r)) >= 0 ? r : -1;
	}
	directive(e, t) {
		var n = this.skipSpace(e, t);
		if (n < 0) return n;
		var r = new oa([]), n = this.tok("bind", e, t);
		if (n > 0) throw V(this._thisDoc, this.lines, e, t, "keyword bind is obsolete: use @prefix");
		var n = this.tok("keywords", e, t);
		if (n > 0) {
			var t = this.commaSeparatedList(e, n, r, !1);
			if (t < 0) throw V(this._thisDoc, this.lines, e, t, "'@keywords' needs comma separated list of words");
			return this.setKeywords(la(r, null, null)), ga > 80 && this.keywords, t;
		}
		var n = this.tok("forAll", e, t);
		if (n > 0) {
			var t = this.commaSeparatedList(e, n, r, !0);
			if (t < 0) throw V(this._thisDoc, this.lines, e, t, "Bad variable list after @forAll");
			var i = new da(r);
			try {
				for (;;) {
					var a = i.next();
					(li(this._variables, a) < 0 || li(this._parentVariables, a) >= 0) && (this._variables[a] = this._context.newUniversal(a));
				}
			} catch (e) {
				if (e != ua) throw e;
			}
			return t;
		}
		var n = this.tok("forSome", e, t);
		if (n > 0) {
			var t = this.commaSeparatedList(e, n, r, this.uri_ref2);
			if (t < 0) throw V(this._thisDoc, this.lines, e, t, "Bad variable list after @forSome");
			var i = new da(r);
			try {
				for (;;) {
					var a = i.next();
					this._context.declareExistential(a);
				}
			} catch (e) {
				if (e != ua) throw e;
			}
			return t;
		}
		var n = this.tok("prefix", e, t);
		if (n >= 0) return this.prefixDirectiveBody(e, n);
		var n = this.tok("base", e, t);
		return n >= 0 ? this.baseDirectiveBody(e, n) : -1;
	}
	sparqlDirective(e, t) {
		for (var n = ["prefix", "base"], r = 0; r < n.length; r++) {
			var i = n[r], a = t + i.length;
			if (e.slice(t, a).toLowerCase() === i && a < e.length && "	\n\v\f\r ".indexOf(e.charAt(a)) >= 0) return i === "prefix" ? this.prefixDirectiveBody(e, a) : this.baseDirectiveBody(e, a);
		}
		return -1;
	}
	prefixDirectiveBody(e, t) {
		var n = new oa([]), r = this.qname(e, t, n);
		if (r < 0) throw V(this._thisDoc, this.lines, e, t, "expected qname after @prefix");
		var t = this.uri_ref2(e, r, n);
		if (t < 0) throw V(this._thisDoc, this.lines, e, r, "expected <uriref> after @prefix _qname_");
		var i = n[1].uri;
		if (this._baseURI) var i = ma(this._baseURI, i);
		else pa(i.indexOf(":") >= 0, "With no base URI, cannot handle relative URI for NS");
		return pa(i.indexOf(":") >= 0), this._bindings[n[0][0]] = i, this.bind(n[0][0], (
		// node_modules/rdflib/esm/n3parser.js
		function(e) {
			return encodeURI(e);
		})(i)), t;
	}
	baseDirectiveBody(e, t) {
		var n = new oa([]), r = this.uri_ref2(e, t, n);
		if (r < 0) throw V(this._thisDoc, this.lines, e, t, "expected <uri> after @base ");
		var i = n[0].uri;
		if (this._baseURI) var i = ma(this._baseURI, i);
		else throw V(this._thisDoc, this.lines, e, t, "With no previous base URI, cannot use relative URI in @base  <" + i + ">");
		return pa(i.indexOf(":") >= 0), this._baseURI = i, r;
	}
	bind(e, t) {
		e == "" || this._store.setPrefixForURI(e, t);
	}
	setKeywords(e) {
		e == null ? this.keywordsSet = 0 : (this.keywords = e, this.keywordsSet = 1);
	}
	startDoc() {}
	endDoc() {
		return this.hasNil && this._store.rdfFactory.supports.COLLECTIONS && function(e, t) {
			function n(r, i, a) {
				let o = e.statementsMatching(r, na("rest"), null, t);
				if (o.length !== 1) throw Error(`Bad list structure: no rest at ${r}`);
				let s = e.statementsMatching(r, na("first"), null, t);
				if (s.length !== 1) throw Error(`Bad list structure: rest but ${s.length} firsts at ${r}`);
				let c = [s[0].object].concat(i), l = a.concat(o).concat(s), u = e.statementsMatching(null, na("rest"), r, t);
				if (u.length === 0) {
					let n = new _e(c);
					e.remove(l), function(e, t, n, r) {
						for (let i of e.statementsMatching(n, null, null, r)) {
							let n = new at(t, i.predicate, i.object, r);
							e.remove(i), e.add(n);
						}
						for (let i of e.statementsMatching(null, n, null, r)) e.remove(i), e.add(new at(i.subject, t, i.object, r));
						for (let i of e.statementsMatching(null, null, n, r)) e.remove(i), e.add(new at(i.subject, i.predicate, t, r));
					}(e, n, r, t);
					return;
				}
				if (u.length !== 1) throw Error(`Bad list structure: ${u.length} pres at ${r}`);
				let d = u[0].subject;
				if (d.termType !== "BlankNode") throw Error(`Bad list element node ${d} type: ${d.termType} `);
				n(d, c, l);
			}
			(function(e, t) {
				let n = na("nil");
				for (let r of e.statementsMatching(n, null, null, t)) {
					e.remove(r);
					let n = new _e();
					e.add(new at(n, r.predicate, r.object, t));
				}
				for (let r of e.statementsMatching(null, null, n, t)) if (!r.predicate.sameTerm(na("rest"))) {
					e.remove(r);
					let n = new _e();
					e.add(new at(r.subject, r.predicate, n, t));
				}
			})(e, t), e.statementsMatching(null, na("rest"), na("nil"), t).forEach((e) => {
				if (e.subject.termType !== "BlankNode") throw Error(`Bad list element node ${e.subject} type: ${e.subject.termType} `);
				n(e.subject, [], []);
			});
		}(this._store, this.source), this._formula;
	}
	makeStatement(e) {
		e[0].add(e[2], e[1], e[3], this.source), (e[2].uri && e[2].uri === eo || e[3].uri && e[3].uri === eo) && (this.hasNil = !0), this.statementCount += 1;
	}
	statement(e, t) {
		var n = new oa([]), t = this.object(e, t, n);
		if (t < 0) return t;
		var r = this.property_list(e, t, n[0]);
		if (r < 0) throw V(this._thisDoc, this.lines, e, t, "expected propertylist");
		return r;
	}
	subject(e, t, n) {
		return this.item(e, t, n);
	}
	verb(e, t, n) {
		var r = this.skipSpace(e, t);
		if (r < 0) return r;
		var i = new oa([]), r = this.tok("has", e, t);
		if (r >= 0) {
			var t = this.prop(e, r, i);
			if (t < 0) throw V(this._thisDoc, this.lines, e, r, "expected property after 'has'");
			return n.push(new aa(["->", i[0]])), t;
		}
		var r = this.tok("is", e, t);
		if (r >= 0) {
			var t = this.prop(e, r, i);
			if (t < 0) throw V(this._thisDoc, this.lines, e, r, "expected <property> after 'is'");
			var r = this.skipSpace(e, t);
			if (r < 0) throw V(this._thisDoc, this.lines, e, t, "End of file found, expected property after 'is'");
			var t = r, r = this.tok("of", e, t);
			if (r < 0) throw V(this._thisDoc, this.lines, e, t, "expected 'of' after 'is' <prop>");
			return n.push(new aa(["<-", i[0]])), r;
		}
		var r = this.tok("a", e, t);
		if (r >= 0) return n.push(new aa(["->", this._store.sym(_a)])), r;
		if (e.slice(t, t + 2) == "<=") return n.push(new aa(["<-", this._store.sym(ia + "implies")])), t + 2;
		if (e.slice(t, t + 1) == "=") return e.slice(t + 1, t + 2) == ">" ? (n.push(new aa(["->", this._store.sym(ia + "implies")])), t + 2) : (n.push(new aa(["->", this._store.sym(to)])), t + 1);
		if (e.slice(t, t + 2) == ":=") return n.push(new aa(["->", ia + "becomes"])), t + 2;
		var r = this.prop(e, t, i);
		if (r >= 0) return n.push(new aa(["->", i[0]])), r;
		if (e.slice(t, t + 2) == ">-" || e.slice(t, t + 2) == "<-") throw V(this._thisDoc, this.lines, e, r, ">- ... -> syntax is obsolete.");
		return -1;
	}
	prop(e, t, n) {
		return this.item(e, t, n);
	}
	item(e, t, n) {
		return this.path(e, t, n);
	}
	blankNode(e) {
		return this._context.bnode(e, this._reason2);
	}
	path(e, t, n) {
		var r = this.nodeOrLiteral(e, t, n);
		if (r < 0) return r;
		for (; "!^.".indexOf(e.slice(r, r + 1)) >= 0;) {
			var i = e.slice(r, r + 1);
			if (i == "." && _o(e, r)) break;
			var a = n.pop(), o = this.blankNode(this.here(r)), r = this.node(e, r + 1, n);
			if (r < 0) throw V(this._thisDoc, this.lines, e, r, "EOF found in middle of path syntax");
			var s = n.pop();
			i == "^" ? this.makeStatement(new aa([
				this._context,
				s,
				o,
				a
			])) : this.makeStatement(new aa([
				this._context,
				s,
				a,
				o
			])), n.push(o);
		}
		return r;
	}
	anonymousNode(e) {
		var t = this._anonymousNodes[e];
		if (t) return t;
		var t = this._store.bnode(e);
		return this._anonymousNodes[e] = t, t;
	}
	node(e, t, n, r) {
		r === void 0 && (r = null);
		var i = r, a = this.skipSpace(e, t);
		if (a < 0) return a;
		var t = a, o = e.slice(t, t + 1);
		if (o == "[") {
			var s = this.here(t), a = this.skipSpace(e, t + 1);
			if (a < 0) throw V(this._thisDoc, this.lines, e, t, "EOF after '['");
			if (e.slice(a, a + 1) == "=") {
				var t = a + 1, c = new oa([]), a = this.objectList(e, t, c);
				if (a >= 0) {
					var i = c[0];
					if (ca(c) > 1) {
						var l = new da(c);
						try {
							for (;;) {
								var u = l.next();
								this.makeStatement(new aa([
									this._context,
									this._store.sym(to),
									i,
									u
								]));
							}
						} catch (e) {
							if (e != ua) throw e;
						}
					}
					var a = this.skipSpace(e, a);
					if (a < 0) throw V(this._thisDoc, this.lines, e, t, "EOF when objectList expected after [ = ");
					if (e.slice(a, a + 1) == ";") var a = a + 1;
				} else throw V(this._thisDoc, this.lines, e, t, "objectList expected after [= ");
			}
			if (i == null) var i = this.blankNode(s);
			var t = this.property_list(e, a, i);
			if (t < 0) throw V(this._thisDoc, this.lines, e, a, "property_list expected");
			var a = this.skipSpace(e, t);
			if (a < 0) throw V(this._thisDoc, this.lines, e, t, "EOF when ']' expected after [ <propertyList>");
			if (e.slice(a, a + 1) == ".") return n.push(i), a;
			if (e.slice(a, a + 1) != "]") throw V(this._thisDoc, this.lines, e, a, "']' expected");
			return n.push(i), a + 1;
		}
		if (o == "{") {
			var d = e.slice(t + 1, t + 2);
			if (d == "$") {
				t += 1;
				for (var a = t + 1, f = new oa([]), p = !0;;) {
					var t = this.skipSpace(e, a);
					if (t < 0) throw V(this._thisDoc, this.lines, e, t, "needed '$}', found end.");
					if (e.slice(t, t + 2) == "$}") {
						var a = t + 2;
						break;
					}
					if (p) var p = !1;
					else if (e.slice(t, t + 1) == ",") t += 1;
					else throw V(this._thisDoc, this.lines, e, t, "expected: ','");
					var m = new oa([]), a = this.item(e, t, m);
					if (a < 0) throw V(this._thisDoc, this.lines, e, t, "expected item in set or '$}'");
					f.push(m[0]);
				}
				return n.push(this._store.newSet(f, this._context)), a;
			}
			var a = t + 1, h = this._parentContext;
			this._parentContext = this._context;
			var g = this._anonymousNodes, _ = this._parentVariables;
			this._parentVariables = this._variables, this._anonymousNodes = new sa([]), this._variables = this._variables.slice();
			var v = this._reason2;
			if (this._reason2 = ha, i == null) var i = this._store.formula();
			for (this._context = i;;) {
				var t = this.skipSpace(e, a);
				if (t < 0) throw V(this._thisDoc, this.lines, e, t, "needed '}', found end.");
				if (e.slice(t, t + 1) == "}") {
					var a = t + 1;
					break;
				}
				var a = this.directiveOrStatement(e, t);
				if (a < 0) throw V(this._thisDoc, this.lines, e, t, "expected statement or '}'");
			}
			return this._anonymousNodes = g, this._variables = this._parentVariables, this._parentVariables = _, this._context = this._parentContext, this._reason2 = v, this._parentContext = h, n.push(i.close()), a;
		}
		if (o == "(") {
			var y = this._store.list, d = e.slice(t + 1, t + 2);
			if (d == "$") {
				var y = this._store.newSet;
				t += 1;
			}
			for (var a = t + 1, f = new oa([]);;) {
				var t = this.skipSpace(e, a);
				if (t < 0) throw V(this._thisDoc, this.lines, e, t, "needed ')', found end.");
				if (e.slice(t, t + 1) == ")") {
					var a = t + 1;
					break;
				}
				var m = new oa([]), a = this.item(e, t, m);
				if (a < 0) throw V(this._thisDoc, this.lines, e, t, "expected item in list or ')'");
				f.push(m[0]);
			}
			return n.push(y(f, this._context)), a;
		}
		var a = this.tok("this", e, t);
		if (a >= 0) throw V(this._thisDoc, this.lines, e, t, "Keyword 'this' was ancient N3. Now use @forSome and @forAll keywords.");
		var a = this.tok("true", e, t);
		if (a >= 0) return n.push(this._store.literal("true", this._store.sym(co))), a;
		var a = this.tok("false", e, t);
		if (a >= 0) return n.push(this._store.literal("false", this._store.sym(co))), a;
		if (i == null) {
			var a = this.uri_ref2(e, t, n);
			if (a >= 0) return a;
		}
		return -1;
	}
	property_list(e, t, n) {
		for (;;) {
			var r = this.skipSpace(e, t);
			if (r < 0) throw V(this._thisDoc, this.lines, e, t, "EOF found when expected verb in property list");
			if (e.slice(r, r + 2) == ":-") {
				var t = r + 2, i = new oa([]), r = this.node(e, t, i, n);
				if (r < 0) throw V(this._thisDoc, this.lines, e, t, "bad {} or () or [] node after :- ");
				var t = r;
			} else {
				var t = r, a = new oa([]), r = this.verb(e, t, a);
				if (r <= 0) return t;
				var o = new oa([]), t = this.objectList(e, r, o);
				if (t < 0) throw V(this._thisDoc, this.lines, e, r, "objectList expected");
				var s = new da(o);
				try {
					for (;;) {
						var c = s.next(), l = a[0], u = l[0], d = l[1];
						u == "->" ? this.makeStatement(new aa([
							this._context,
							d,
							n,
							c
						])) : this.makeStatement(new aa([
							this._context,
							d,
							c,
							n
						]));
					}
				} catch (e) {
					if (e != ua) throw e;
				}
				var r = this.skipSpace(e, t);
				if (r < 0) throw V(this._thisDoc, this.lines, e, r, "EOF found in list of objects");
				if (e.slice(t, t + 1) != ";") return t;
				var t = t + 1;
			}
		}
	}
	commaSeparatedList(e, t, n, r) {
		var i = this.skipSpace(e, t);
		if (i < 0) throw V(this._thisDoc, this.lines, e, i, "EOF found expecting comma sep list");
		if (e.charAt(i) == ".") return t;
		if (r) var i = this.uri_ref2(e, i, n);
		else var i = this.bareWord(e, i, n);
		if (i < 0) return -1;
		for (;;) {
			var t = this.skipSpace(e, i);
			if (t < 0) return t;
			var a = e.slice(t, t + 1);
			if (a != ",") return a == "." ? t : -1;
			if (r) var i = this.uri_ref2(e, t + 1, n);
			else var i = this.bareWord(e, t + 1, n);
			if (i < 0) throw V(this._thisDoc, this.lines, e, i, "bad list content");
		}
	}
	objectList(e, t, n) {
		var t = this.object(e, t, n);
		if (t < 0) return -1;
		for (;;) {
			var r = this.skipSpace(e, t);
			if (r < 0) throw V(this._thisDoc, this.lines, e, r, "EOF found after object");
			if (e.slice(r, r + 1) != ",") return r;
			var t = this.object(e, r + 1, n);
			if (t < 0) return t;
		}
	}
	checkDot(e, t) {
		var n = this.skipSpace(e, t);
		if (n < 0) return n;
		if (e.slice(n, n + 1) == ".") return n + 1;
		if (e.slice(n, n + 1) == "}" || e.slice(n, n + 1) == "]") return n;
		throw V(this._thisDoc, this.lines, e, n, "expected '.' or '}' or ']' at end of statement");
	}
	uri_ref2(e, t, n) {
		var r = new oa([]), i = this.qname(e, t, r);
		if (i >= 0) {
			var a = r[0], o = a[0], s = a[1];
			if (o == null) {
				pa(0, "not used?");
				var c = this._baseURI + no;
			} else {
				var c = this._bindings[o];
				if (!c) {
					if (o == "_") return n.push(this.anonymousNode(s)), i;
					throw V(this._thisDoc, this.lines, e, t, "Prefix " + o + " not bound.");
				}
			}
			var l = this._store.sym(c + s);
			return li(this._variables, l) >= 0 ? n.push(this._variables[l]) : n.push(l), i;
		}
		var t = this.skipSpace(e, t);
		if (t < 0) return -1;
		if (e.charAt(t) == "?") {
			var u = new oa([]), i = this.variable(e, t, u);
			return i > 0 ? (n.push(u[0]), i) : -1;
		}
		if (e.charAt(t) == "<") {
			for (var t = t + 1, d = t; t < ca(e);) {
				if (e.charAt(t) == ">") {
					var f = e.slice(d, t);
					if (this._baseURI) var f = ma(this._baseURI, f);
					else pa(f.indexOf(":") >= 0, "With no base URI, cannot deal with relative URIs");
					if (e.slice(t - 1, t) == "#" && la(f, -1, null) != "#") var f = f + "#";
					var l = this._store.sym(f);
					return li(this._variables, l) >= 0 ? n.push(this._variables[l]) : n.push(l), t + 1;
				}
				var t = t + 1;
			}
			throw V(this._thisDoc, this.lines, e, i, "unterminated URI reference");
		}
		if (this.keywordsSet) {
			var u = new oa([]), i = this.bareWord(e, t, u);
			if (i < 0) return -1;
			if (li(this.keywords, u[0]) >= 0) throw V(this._thisDoc, this.lines, e, t, "Keyword \"" + u[0] + "\" not allowed here.");
			return n.push(this._store.sym(this._bindings[""] + u[0])), i;
		}
		return -1;
	}
	skipSpace(e, t) {
		for (var n = t || 0; n < e.length; n++) {
			var r = e.charAt(n);
			if (" \n\r	\f\v\xA0           ​\u2028\u2029　".indexOf(r) < 0) {
				if (e.charAt(n) === "#") for (;; n++) {
					if (n === e.length) return -1;
					if (e.charAt(n) === "\n") {
						this.lines += 1;
						break;
					}
				}
				else return n;
			} else e.charAt(n) === "\n" && (this.lines += 1);
		}
		return -1;
	}
	variable(e, t, n) {
		var r = this.skipSpace(e, t);
		if (r < 0 || e.slice(r, r + 1) != "?") return -1;
		var r = r + 1, t = r;
		if ("0123456789-".indexOf(e.charAt(r)) >= 0) throw V(this._thisDoc, this.lines, e, r, "Varible name can't start with '" + e.charAt(r) + "s'");
		for (; t < ca(e) && uo.indexOf(e.charAt(t)) < 0;) var t = t + 1;
		if (this._parentContext == null) throw V(this._thisDoc, this.lines, e, r, "Can't use ?xxx syntax for variable in outermost level: " + e.slice(r - 1, t));
		return n.push(this._store.variable(e.slice(r, t))), t;
	}
	bareWord(e, t, n) {
		var r = this.skipSpace(e, t);
		if (r < 0) return -1;
		var i = e.charAt(r);
		if ("0123456789-".indexOf(i) >= 0 || uo.indexOf(i) >= 0) return -1;
		for (var t = r; t < ca(e);) {
			var a = e.charAt(t);
			if (a === ".") {
				if (_o(e, t)) break;
			} else if (uo.indexOf(a) >= 0) break;
			var t = t + 1;
		}
		return n.push(e.slice(r, t)), t;
	}
	qname(e, t, n) {
		var t = this.skipSpace(e, t);
		if (t < 0) return -1;
		var r = e.charAt(t);
		if ("0123456789-+".indexOf(r) >= 0) return -1;
		if (uo.indexOf(r) < 0) for (var i = r, t = t + 1; t < ca(e);) {
			var r = e.charAt(t);
			if (r === ".") {
				if (_o(e, t)) break;
			} else if (uo.indexOf(r) >= 0) break;
			var i = i + r, t = t + 1;
		}
		else var i = "";
		if (t < ca(e) && e.charAt(t) == ":") {
			for (var a = i, t = t + 1, i = ""; t < ca(e);) {
				var r = e.charAt(t);
				if (r === ".") {
					if (_o(e, t)) break;
				} else if (uo.indexOf(r) >= 0) break;
				var i = i + r, t = t + 1;
			}
			return n.push(new aa([a, i])), t;
		}
		return i && this.keywordsSet && li(this.keywords, i) < 0 ? (n.push(new aa(["", i])), t) : -1;
	}
	object(e, t, n) {
		var r = this.subject(e, t, n);
		if (r >= 0) return r;
		{
			var r = this.skipSpace(e, t);
			if (r < 0) return -1;
			var t = r, i = null;
			let s = e.charAt(t);
			if (s == "\"" || s == "'") {
				i = e.slice(t, t + 3 == s + s) ? s + s + s : s;
				var t = t + ca(i), a = this.strconst(e, t, i), r = a[0], o = a[1];
				return n.push(this._store.literal(o)), r;
			}
			return -1;
		}
	}
	nodeOrLiteral(e, t, n) {
		var r = this.node(e, t, n);
		if (r >= 0) return r;
		var r = this.skipSpace(e, t);
		if (r < 0) return -1;
		var t = r, i = e.charAt(t);
		if ("-+0987654321".indexOf(i) >= 0 || i == "." && function(e, t) {
			return /[0-9]/.test(e.charAt(t + 1));
		}(e, t)) {
			po.lastIndex = 0;
			var a = po.exec(e.slice(t));
			if (a != null) {
				var o = a[0];
				r = t + o.length, o.indexOf("T") >= 0 ? n.push(this._store.literal(o, this._store.sym(so))) : n.push(this._store.literal(o, this._store.sym(oo)));
			} else {
				fo.lastIndex = 0;
				var a = fo.exec(e.slice(t));
				if (a == null) throw V(this._thisDoc, this.lines, e, t, "Bad number or date syntax");
				r = t + fo.lastIndex;
				var o = e.slice(t, r);
				/[eE]/.test(o) ? n.push(this._store.literal(o, this._store.sym(io))) : o.indexOf(".") >= 0 ? n.push(this._store.literal(o, this._store.sym(ao))) : n.push(this._store.literal(o, this._store.sym(ro)));
			}
			return r;
		}
		if (e.charAt(t) == "\"") {
			if (e.slice(t, t + 3) == "\"\"\"") var s = "\"\"\"";
			else var s = "\"";
			var t = t + ca(s), c = null, l = this.strconst(e, t, s), r = l[0], u = l[1], d = null;
			if (e.slice(r, r + 1) == "@") {
				go.lastIndex = 0;
				var a = go.exec(e.slice(r + 1));
				if (a == null) throw V(this._thisDoc, startline, e, t, "Bad language code syntax on string literal, after @");
				var t = go.lastIndex + r + 1, d = e.slice(r + 1, t), r = t;
			}
			if (e.slice(r, r + 2) == "^^") var f = new oa([]), r = this.uri_ref2(e, r + 2, f), c = f[0];
			return n.push(this._store.literal(u, d || c)), r;
		}
		return -1;
	}
	strconst(e, t, n) {
		for (var r = t, i = "", a = this.lines; r < ca(e);) {
			var t = r + ca(n);
			if (e.slice(r, t) == n) return new aa([t, i]);
			if (e.charAt(r) == "\"") var i = i + "\"", r = r + 1;
			else {
				if (ho.lastIndex = 0, !ho.exec(e.slice(r))) throw V(this._thisDoc, a, e, r, "Closing quote missing in string at ^ in " + e.slice(r - 20, r) + "^" + e.slice(r, r + 20));
				var t = r + ho.lastIndex - 1, i = i + e.slice(r, t), o = e.charAt(t);
				if (o == "\"") var r = t;
				else if (o == "\r") var r = t + 1;
				else if (o == "\n") {
					if (n == "\"") throw V(this._thisDoc, a, e, t, "newline found in string literal");
					this.lines += 1;
					var i = i + o, r = t + 1;
					this.previousLine = this.startOfLine, this.startOfLine = r;
				} else if (o == "\\") {
					var r = t + 1, o = e.slice(r, r + 1);
					if (!o) throw V(this._thisDoc, a, e, t, "unterminated string literal (2)");
					var s = fa("abfrtvn\\\"", o);
					if (s >= 0) var i = i + "a\b\f\r	\v\n\\\"".charAt(s), r = r + 1;
					else if (o == "u") var c = this.uEscape(e, r + 1, a), r = c[0], o = c[1], i = i + o;
					else if (o == "U") var c = this.UEscape(e, r + 1, a), r = c[0], o = c[1], i = i + o;
					else throw V(this._thisDoc, this.lines, e, t, "bad escape");
				}
			}
		}
		throw V(this._thisDoc, this.lines, e, t, "unterminated string literal");
	}
	uEscape(e, t, n) {
		for (var r = t, i = 0, a = 0; i < 4;) {
			var o = e.slice(r, r + 1).toLowerCase(), r = r + 1;
			if (o == "") throw V(this._thisDoc, n, e, t, "unterminated string literal(3)");
			var s = fa("0123456789abcdef", o);
			if (s < 0) throw V(this._thisDoc, n, e, t, "bad string literal hex escape");
			var a = a * 16 + s, i = i + 1;
		}
		return new aa([r, String.fromCharCode(a)]);
	}
	UEscape(e, t, n) {
		for (var r = t, i = 0, a = "\\U"; i < 8;) {
			var o = e.slice(r, r + 1).toLowerCase(), r = r + 1;
			if (o == "") throw V(this._thisDoc, n, e, t, "unterminated string literal(3)");
			if (fa("0123456789abcdef", o) < 0) throw V(this._thisDoc, n, e, t, "bad string literal hex escape");
			var a = a + o, i = i + 1;
		}
		return new aa([r, function(e) {
			return String.fromCharCode(e);
		}("0x" + la(a, 2, 10) - 0)]);
	}
};
(function(e, t, n, r, i) {
	this._str = n.encode("utf-8"), this._str = n, this._i = r, this._why = i, this.lines = t, this._uri = e;
}).prototype.toString = function() {
	var e = this._str, t = this._i, n = 0;
	if (t > 60) var r = "...", n = t - 60;
	else var r = "";
	if (ca(e) - t > 60) var i = "...";
	else var i = "";
	return "Line %i of <%s>: Bad syntax (%s) at ^ in:\n\"%s%s^%s%s\"" % new aa([
		this.lines + 1,
		this._uri,
		this._why,
		r,
		e.slice(n, t),
		e.slice(t, t + 60),
		i
	]);
};
function V(e, t, n, r, i) {
	let a = t + 1, o = "Line " + a + " of <" + e + ">: Bad syntax: " + i + "\nat: \"" + n.slice(r, r + 30) + "\"", s = SyntaxError(o, e, a);
	return s.lineNo = a, s.characterInFile = r, s.syntaxProblem = i, s;
}
// node_modules/rdflib/esm/factories/extended-term-factory.js
var ns = {
	..._t,
	supports: {
		[r.collections]: !0,
		[r.defaultGraphType]: !1,
		[r.equalsMethod]: !0,
		[r.identity]: !1,
		[r.id]: !0,
		[r.reversibleId]: !1,
		[r.variableType]: !0
	},
	collection(e) {
		return new _e(e);
	},
	id(e) {
		return M(e) ? _e.toNT(e) : ce(e) ? mt.toString(e) : _t.id(e);
	},
	termToNQ(e) {
		return e.termType === "Collection" ? _e.toNT(e) : _t.termToNQ(e);
	}
};
// node_modules/rdflib/esm/jsonldparser.js
function rs(e, t) {
	return typeof t == "string" ? e.rdfFactory.literal(t) : Object.prototype.hasOwnProperty.call(t, "@list") ? e.rdfFactory.supports.COLLECTIONS === !0 ? function(e, t) {
		if (!Array.isArray(t)) throw TypeError("Object must be an array");
		return e.rdfFactory.collection(t.map((t) => rs(e, t)));
	}(e, t["@list"]) : function(e, t) {
		let n = t["@id"] ? as(e, t) : e.rdfFactory.blankNode(), r = t["@list"].map((t) => rs(e, t)), i = ci(e.rdfFactory, n, r);
		return e.addAll(i), n;
	}(e, t) : Object.prototype.hasOwnProperty.call(t, "@id") ? as(e, t) : Object.prototype.hasOwnProperty.call(t, "@language") ? e.rdfFactory.literal(t["@value"], t["@language"]) : Object.prototype.hasOwnProperty.call(t, "@type") ? e.rdfFactory.literal(t["@value"], e.rdfFactory.namedNode(t["@type"])) : Object.prototype.hasOwnProperty.call(t, "@value") ? e.rdfFactory.literal(t["@value"]) : e.rdfFactory.literal(t);
}
async function is(e, t, n) {
	let r = n && Object.prototype.hasOwnProperty.call(n, "termType") ? n.value : n, i = await import("./jsonld-LjiBX2Dv.js").then((e) => /* @__PURE__ */ l(e.default));
	return (await (i.default || i).flatten(JSON.parse(e), null, { base: r })).reduce((e, t) => os(e, n, t), t);
}
function as(e, t) {
	return t["@id"].startsWith("_:") ? e.rdfFactory.blankNode(t["@id"].substring(2)) : e.rdfFactory.namedNode(t["@id"]);
}
function os(e, t, n) {
	let r = n["@id"] ? as(e, n) : e.rdfFactory.blankNode();
	for (let i of Object.keys(n)) {
		if (i === "@id") continue;
		if (i == "@graph") {
			let t = n[i];
			for (let n = 0; n < t.length; n++) e = os(e, r, t[n]);
		}
		let a = n[i];
		if (Array.isArray(a)) for (let n = 0; n < a.length; n++) e.addStatement(ss(e, r, i, a[n], t));
		else e.addStatement(ss(e, r, i, a, t));
	}
	return e;
}
function ss(e, t, n, r, i) {
	let a, o;
	return n === "@type" ? (a = e.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), o = e.rdfFactory.namedNode(r)) : (a = e.rdfFactory.namedNode(n), o = rs(e, r)), e.rdfFactory.quad(t, a, o, e.rdfFactory.namedNode(i));
}
// node_modules/n3/src/IRIs.js
var cs = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", ls = "http://www.w3.org/2001/XMLSchema#", us = "http://www.w3.org/2000/10/swap/", ds = {
	xsd: {
		decimal: `${ls}decimal`,
		boolean: `${ls}boolean`,
		dateTime: `${ls}dateTime`,
		double: `${ls}double`,
		integer: `${ls}integer`,
		string: `${ls}string`
	},
	rdf: {
		type: `${cs}type`,
		nil: `${cs}nil`,
		first: `${cs}first`,
		rest: `${cs}rest`,
		langString: `${cs}langString`,
		dirLangString: `${cs}dirLangString`,
		reifies: `${cs}reifies`
	},
	owl: { sameAs: "http://www.w3.org/2002/07/owl#sameAs" },
	r: {
		forSome: `${us}reify#forSome`,
		forAll: `${us}reify#forAll`
	},
	log: {
		implies: `${us}log#implies`,
		isImpliedBy: `${us}log#isImpliedBy`
	}
}, 
// node_modules/n3/src/N3Lexer.js
{ xsd: fs } = ds, ps = 32, ms = 9, hs = 10, gs = 13, _s = 35, ec = 46, tc = 58, nc = 48, rc = 57, ic = 37, ac = 92;
function oc(e) {
	return e === ps || e >= ms && e <= gs || e >= 160 && (e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279);
}
var sc = /* @__PURE__ */ new Uint8Array(128);
for (let e of ",;!^#()[]{}\"'<> 	\n\v\f\r") sc[e.charCodeAt(0)] = 1;
var cc = {
	"\\": "\\",
	"'": "'",
	"\"": "\"",
	n: "\n",
	r: "\r",
	t: "	",
	f: "\f",
	b: "\b"
}, lc = {
	_: "_",
	"~": "~",
	".": ".",
	"-": "-",
	"!": "!",
	$: "$",
	"&": "&",
	"'": "'",
	"(": "(",
	")": ")",
	"*": "*",
	"+": "+",
	",": ",",
	";": ";",
	"=": "=",
	"/": "/",
	"?": "?",
	"#": "#",
	"@": "@",
	"%": "%"
}, uc = /[\x00-\x20<>\\"\{\}\|\^\`]/, dc = 1, fc = 2, H = 4, U = 8, pc = 16, mc = /* @__PURE__ */ new Uint8Array(128);
for (let e = 0; e < 128; e++) {
	let t = String.fromCharCode(e), n = t >= "A" && t <= "Z" || t >= "a" && t <= "z", r = n || t === "_" || t === "-" || t >= "0" && t <= "9";
	mc[e] = (n ? dc : 0) | (r && t !== "-" || t === ":" ? fc : 0) | (r ? H : 0) | (r || t === ":" ? U : 0) | (t in lc ? pc : 0);
}
function hc(e, t, n) {
	let r = e.charCodeAt(t);
	if (r < 128) return (mc[r] & n) === 0 ? 0 : 1;
	if (r >= 55296 && r <= 56191) {
		let n = e.charCodeAt(t + 1);
		return n >= 56320 && n <= 57343 ? 2 : 0;
	}
	return n >= H && (r === 183 || r >= 768 && r <= 879 || r === 8255 || r === 8256) ? 1 : +(r >= 192 && r <= 8191 && r !== 215 && r !== 247 && (r < 768 || r >= 880 && r !== 894) || r >= 8204 && r <= 8205 || r >= 8304 && r <= 8591 || r >= 11264 && r <= 12271 || r >= 12289 && r <= 55295 || r >= 63744 && r <= 64975 || r >= 65008 && r <= 65533);
}
function W(e) {
	return e < 128 && (mc[e] & pc) !== 0;
}
function gc(e) {
	return e >= nc && e <= rc || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function _c(e, t) {
	let n = hc(e, t, dc);
	for (; n !== 0;) {
		t += n;
		let r = e.charCodeAt(t) === ec ? t + 1 : t, i = e.charCodeAt(r);
		(n = i < 128 ? (mc[i] & H) === 0 ? 0 : 1 : hc(e, r, H)) !== 0 && (t = r);
	}
	return t;
}
function G(e, t, n) {
	let r = _c(e, t);
	if (e.charCodeAt(r) !== tc) return -1;
	let i = function(e, t) {
		let n = t, r = fc;
		for (;;) {
			let i = e.charCodeAt(t), a = i < 128 ? (mc[i] & r) === 0 ? 0 : 1 : hc(e, t, r);
			if (a === 0 && i === ic && gc(e.charCodeAt(t + 1)) && gc(e.charCodeAt(t + 2)) ? a = 3 : a === 0 && i === ac && W(e.charCodeAt(t + 1)) && (a = 2), a !== 0) n = t += a, r = U;
			else if (i === ec && r === U) t++;
			else return n;
		}
	}(e, r + 1);
	return function(e, t, n) {
		var r;
		let i = e.charCodeAt(t);
		return i === ec && (i = e.charCodeAt(++t)), t >= e.length ? n : (r = i) < 128 ? sc[r] === 1 : oc(r);
	}(e, i, n) ? i : -1;
}
function K(e) {
	return e <= 1114111 && (e < 55296 || e > 57343);
}
var el = {
	_iri: !0,
	_unescapedIri: !0,
	_simpleQuotedString: !0,
	_langcode: !0,
	_blank: !0,
	_commentLine: !0,
	_whitespace: !0
}, tl = /$0^/, q = /\S*/y;
function nl(e, t, n) {
	return e.lastIndex = n, e.exec(t);
}
function rl(e, t, n) {
	return e.lastIndex = n, e.test(t);
}
function il(e, t, n) {
	return e.lastIndex = 0, e.exec(`${t.slice(n)} `);
}
function J(e) {
	return e === ps || e === ms || e === hs || e === gs || e === _s;
}
var al = /^(?:prefix|base|version|graph|forsome|forall|iri|a|true|false|has|is|of|id)$/i, ol = 1024, sl = class {
	constructor(e) {
		if (this._iri = /<((?:[^ <>{}\\]|\\[uU])+)>[ \t]*/y, this._unescapedIri = /<([^\x00-\x20<>\\"\{\}\|\^\`]*)>[ \t]*/y, this._simpleQuotedString = /"([^"\\\r\n]*)"(?=[^"])/y, this._simpleApostropheString = /'([^'\\\r\n]*)'(?=[^'])/y, this._langcode = /@([a-z]+(?:-[a-z0-9]+)*)(?=[^a-z0-9])/iy, this._variable = /\?(?:(?:[A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:[\-0-9:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?=[.,;!\^\s#()\[\]\{\}"'<>])/y, this._blank = /_:((?:[0-9A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?:[ \t]+|(?=\.?[,;:!\^\s#()\[\]\{\}"'<>]))/y, this._number = /[\-+]?(?:(\d+\.\d*|\.?\d+)[eE][\-+]?\d+|(?=\.?\d)\d*(?:(\.)\d+)?)(?=\.?[,;:!\^\s#()\[\]\{\}"'<>])/y, this._boolean = /(?:true|false)(?=[.,;!\^\s#()\[\]\{\}"'<>])/y, this._atKeyword = /@[a-z]+(?=[\s#<:"'.])/iy, this._keyword = /(?:PREFIX|BASE|VERSION|GRAPH)(?=[\s#<"'])/iy, this._n3Verb = /(?:has|is|of)(?=[\s#()\[\]\{\}"'<>?_+\-0-9])/y, this._n3Id = /id(?=[\s#<])/y, this._shortPredicates = /a(?=[\s#()\[\]\{\}"'<>])/y, this._commentLine = /[ \t]*#([^\n\r]*)(?:\r\n|\n|\r)([ \t]*)/y, this._whitespace = /[ \t]+/y, e ||= {}, this._isImpliedBy = e.isImpliedBy, this._lineMode = !!e.lineMode) {
			this._n3Mode = !1;
			for (let e in this) !(e in el) && this[e] instanceof RegExp && (this[e] = tl);
			this._keyword = /VERSION(?=[\s#<"])/y;
		} else this._n3Mode = e.n3 !== !1;
		if (this._directive = null, e.directives && e.directives.length !== 0) {
			for (let t of e.directives) if (!/^[a-z]+$/i.test(t) || al.test(t)) throw Error(`Invalid directive name: "${t}"`);
			this._directive = RegExp(`(?:${e.directives.join("|")})(?=[\\s#<])`, "iy"), this._directiveMaxLength = Math.max(...e.directives.map((e) => e.length)), this._directiveStarts = e.directives.map((e) => e[0].toLowerCase() + e[0].toUpperCase()).join("");
		}
		this.comments = !!e.comments, this._literalClosingPos = 0;
	}
	_tokenizeToEnd(e, t) {
		let n = this._input, r = 0, i = this._linePosition + n.length;
		for (;;) {
			for (;;) {
				let e = n.charCodeAt(r), o = 0;
				if (e === ps || e === ms) {
					let t = n.charCodeAt(r + 1);
					o = t === ps || t === ms ? nl(this._whitespace, n, r)[0].length : 1, e = n.charCodeAt(r + o);
				}
				if (e === _s) {
					let e = nl(this._commentLine, n, r);
					if (e) {
						let s = e[0].length;
						if (!t && r + s === n.length && n.charCodeAt(n.length - 1) === gs) return this._suspend(n, r, i);
						this.comments && a(e[1], this._line, i - (n.length - r) + o), r += s, i = n.length - r + e[2].length, this._line++;
					} else {
						if (r += o, !t) return this._suspend(n, r, i);
						this.comments && a(n.slice(r + 1), this._line, i - (n.length - r)), r = n.length;
						break;
					}
				} else if (e === hs || e === gs) {
					if (!t && e === gs && r + o + 1 === n.length) return this._suspend(n, r, i);
					o += e === gs && n.charCodeAt(r + o + 1) === hs ? 2 : 1;
					let a = 0, s = n.charCodeAt(r + o);
					if (s === ps || s === ms) {
						let e = n.charCodeAt(r + o + 1);
						a = e === ps || e === ms ? nl(this._whitespace, n, r + o)[0].length : 1;
					}
					r += o + a, i = n.length - r + a, this._line++;
				} else {
					r += o;
					break;
				}
			}
			if (r >= n.length) return t && this._previousMarker === "^^" ? s(this, n, r) : (this._linePosition = i, t ? (o("eof", "", "", this._line, i, 0), this._input = null) : this._input = "");
			let c = this._line, l = n[r], u = "", d = "", f = "", p = null, m = 0, h = 0, g = 0, _ = !1, v = !1;
			switch (l) {
				case "^":
					if (this._previousMarker === "^^") return s(this, n, r);
					if (n.length - r < 3) break;
					if (n[r + 1] === "^") {
						if (this._previousMarker = "^^", r += 2, n[r] !== "<") {
							if (J(n.charCodeAt(r))) continue;
							_ = !0;
							break;
						}
					} else {
						this._n3Mode && (m = 1, u = "^");
						break;
					}
				case "<":
					if (p = nl(this._unescapedIri, n, r)) u = "IRI", d = p[1], h = p[1].length + 2;
					else if (p = nl(this._iri, n, r)) {
						if ((d = this._unescape(p[1], cc)) === null || uc.test(d)) return s(this, n, r);
						u = "IRI", h = p[1].length + 2;
					} else n.length - r > 2 && n[r + 1] === "<" && n[r + 2] === "(" ? (u = "<<(", m = 3) : !this._lineMode && n.length - r > (t ? 1 : 2) && n[r + 1] === "<" ? (u = "<<", m = 2) : this._n3Mode && n.length - r > 1 && n[r + 1] === "=" ? (m = 2, this._isImpliedBy ? (u = "abbreviation", d = "<") : (u = "inverse", d = ">")) : this._n3Mode && n.length - r > 1 && n[r + 1] === "-" && (u = "inversePredicate", m = 2);
					break;
				case ">":
					n.length - r > 1 && n[r + 1] === ">" && (u = ">>", m = 2);
					break;
				case "_":
					((p = nl(this._blank, n, r)) || t && (p = il(this._blank, n, r))) && (u = "blank", f = "_", d = p[1], h = p[1].length + 2);
					break;
				case "\"":
					if (p = nl(this._simpleQuotedString, n, r)) d = p[1];
					else if ({value: d, matchLength: m, finalLineLength: g, tripleQuoted: v} = this._parseLiteral(n, r), d === null) return s(this, n, r);
					(p !== null || m !== 0) && (u = "literal", this._literalClosingPos = 0);
					break;
				case "'":
					if (!this._lineMode) {
						if (p = nl(this._simpleApostropheString, n, r)) d = p[1];
						else if ({value: d, matchLength: m, finalLineLength: g, tripleQuoted: v} = this._parseLiteral(n, r), d === null) return s(this, n, r);
						(p !== null || m !== 0) && (u = "literal", this._literalClosingPos = 0);
					}
					break;
				case "?":
					this._n3Mode && (p = nl(this._variable, n, r)) && (u = "var", d = p[0]);
					break;
				case "@":
					if (this._previousMarker === "literal" && (p = nl(this._langcode, n, r)) && p[1] !== "version") {
						let e = r + p[0].length;
						!t && n[e] === "-" && n[e + 1] !== "-" ? p = null : (u = "langcode", d = p[1]);
					} else (p = nl(this._atKeyword, n, r)) && (u = p[0]);
					break;
				case ".": if (n.length - r === 1 ? t : n[r + 1] < "0" || n[r + 1] > "9") {
					u = ".", m = 1;
					break;
				}
				case "0":
				case "1":
				case "2":
				case "3":
				case "4":
				case "5":
				case "6":
				case "7":
				case "8":
				case "9":
				case "+":
				case "-":
					if (n[r + 1] === "-") {
						this._previousMarker === "langcode" && (n.startsWith("--ltr", r) ? (u = "dircode", d = "ltr", m = 5) : n.startsWith("--rtl", r) && (u = "dircode", d = "rtl", m = 5));
						break;
					}
					(p = nl(this._number, n, r) || t && (p = il(this._number, n, r))) && (u = "literal", d = p[0], f = typeof p[1] == "string" ? fs.double : typeof p[2] == "string" ? fs.decimal : fs.integer);
					break;
				case "B":
				case "b":
				case "p":
				case "P":
				case "G":
				case "g":
				case "V":
				case "v":
					(p = nl(this._keyword, n, r)) ? u = p[0].toUpperCase() : _ = !0;
					break;
				case "f":
				case "t":
					rl(this._boolean, n, r) ? (u = "literal", d = l === "t" ? "true" : "false", f = fs.boolean, m = d.length) : _ = !0;
					break;
				case "a":
					rl(this._shortPredicates, n, r) ? (u = "abbreviation", d = "a", m = 1) : _ = !0;
					break;
				case "h":
				case "o":
					this._n3Mode && (p = this._matchN3Verb(n, r, t)) ? u = p[0] : _ = !0;
					break;
				case "i":
					this._n3Mode && rl(this._n3Id, n, r) ? (u = "id", m = 2) : this._n3Mode && (p = this._matchN3Verb(n, r, t)) ? u = p[0] : _ = !0;
					break;
				case "=":
					this._n3Mode && n.length - r > 1 && (u = "abbreviation", n[r + 1] === ">" ? (m = 2, d = ">") : (m = 1, d = "="));
					break;
				case "!": if (!this._n3Mode) break;
				case ")":
					if (!t && (n.length - r === 1 || n.length - r === 2 && n[r + 1] === ">")) break;
					if (n.length - r > 2 && n[r + 1] === ">" && n[r + 2] === ">") {
						u = ")>>", m = 3;
						break;
					}
				case ",":
				case ";":
				case "[":
				case "]":
				case "(":
				case "}":
				case "~":
					this._lineMode || (m = 1, u = l);
					break;
				case "{":
					!this._lineMode && n.length - r >= 2 && (n[r + 1] === "|" ? (u = "{|", m = 2) : (u = l, m = 1));
					break;
				case "|":
					n.length - r >= 2 && n[r + 1] === "}" && (u = "|}", m = 2);
					break;
				default: _ = !0;
			}
			if (_) {
				let e;
				if ((this._previousMarker === "@prefix" || this._previousMarker === "PREFIX") && n.charCodeAt(e = _c(n, r)) === tc && e + 1 < n.length && (n[e + 1] === "#" || n[e + 1] === "<" || oc(n.charCodeAt(e + 1)))) u = "prefix", d = n.slice(r, e), m = e + 1 - r;
				else if (this._directive !== null && this._directiveStarts.includes(l) && ((p = nl(this._directive, n, r)) || t && n.length - r <= this._directiveMaxLength && (p = il(this._directive, n, r)))) u = p[0].toUpperCase();
				else if (!this._lineMode && (e = G(n, r, t)) >= 0) {
					let t = n.indexOf(":", r);
					u = "prefixed", f = n.slice(r, t), d = this._unescape(n.slice(t + 1, e), lc), m = e - r;
				}
			}
			if (this._previousMarker === "^^") switch (u) {
				case "prefixed":
					u = "type";
					break;
				case "IRI":
					u = "typeIRI";
					break;
				default: u = "";
			}
			if (!u) return t || !n.startsWith("'''", r) && !n.startsWith("\"\"\"", r) && /\n|\r/.test(n.slice(r)) ? s(this, n, r) : this._suspend(n, r, i);
			let y = m || p[0].length, b = i - (n.length - r), x;
			g ? (x = {
				type: u,
				value: d,
				prefix: f,
				line: c,
				start: b,
				end: g,
				endLine: this._line,
				tripleQuoted: v
			}, e(null, x)) : v ? (x = {
				type: u,
				value: d,
				prefix: f,
				line: c,
				start: b,
				end: b + y,
				tripleQuoted: v
			}, e(null, x)) : x = o(u, d, f, c, b, h || y), this.previousToken = x, this._previousMarker = u === "literal" && (this._previousMarker === "VERSION" || this._previousMarker === "@version") ? "version" : u, r = Math.min(r + y, n.length), g && (i = n.length - r + g);
		}
		function a(t, n, r) {
			e(null, {
				type: "comment",
				value: t,
				prefix: "",
				line: n,
				start: r,
				end: r + t.length + 1
			});
		}
		function o(t, n, r, i, a, o) {
			let s = {
				type: t,
				value: n,
				prefix: r,
				line: i,
				start: a,
				end: a + o
			};
			return e(null, s), s;
		}
		function s(t, n, r) {
			e(t._syntaxError(nl(q, n, r)[0]));
		}
	}
	_suspend(e, t, n) {
		return this._linePosition = n - (e.length - t), this._input = e.slice(t);
	}
	_matchN3Verb(e, t, n) {
		let r = nl(this._n3Verb, e, t);
		if (!r) return null;
		let i = e[t + r[0].length];
		return i !== "-" && i !== "_" && (i < "0" || i > "9") && i !== " " && i !== "﻿" ? r : G(e, t, !0) >= 0 || !n && _c(e, t) === e.length ? null : r;
	}
	_unescape(e, t) {
		let n = e.indexOf("\\");
		if (n < 0) return e;
		let r = "", i = 0;
		for (; n >= 0 && n + 1 < e.length;) {
			let a = e[n + 1], o = n + 2, s;
			if (a === "u" || a === "U") {
				if ((o += a === "u" ? 4 : 8) > e.length) return null;
				let t = 0;
				for (let r = n + 2; r < o; r++) {
					let n = e.charCodeAt(r);
					if (n >= 48 && n <= 57) n -= 48;
					else if (n >= 65 && n <= 70) n -= 55;
					else if (n >= 97 && n <= 102) n -= 87;
					else return null;
					t = t * 16 + n;
				}
				if (!K(t)) return null;
				s = String.fromCodePoint(t);
			} else {
				if (!(a in t)) return null;
				s = t[a];
			}
			r += e.slice(i, n) + s, i = o, n = e.indexOf("\\", i);
		}
		return r + e.slice(i);
	}
	_parseLiteral(e, t) {
		if (e.length - t >= 3) {
			let n = e[t], r = e[t + 1] === n && e[t + 2] === n ? 3 : 1, i = n;
			r === 3 && (i = n === "\"" ? "\"\"\"" : "'''");
			let a = t + Math.max(this._literalClosingPos, r);
			for (; (a = e.indexOf(i, a)) > t;) {
				let n = 0;
				for (; e[a - n - 1] === "\\";) n++;
				if (n % 2 == 0) {
					let n = e.substring(t + r, a), i = n.split(/\r\n|\r|\n/), o = i.length - 1, s = a - t + r;
					if (r === 1 && o !== 0 || r === 3 && this._lineMode) break;
					this._line += o;
					let c = o === 0 ? 0 : i[i.length - 1].length + r;
					return {
						value: this._unescape(n, cc),
						matchLength: s,
						finalLineLength: c,
						tripleQuoted: r === 3
					};
				}
				a++;
			}
			this._literalClosingPos = e.length - t - r + 1;
		}
		return {
			value: "",
			matchLength: 0,
			finalLineLength: 0,
			tripleQuoted: !1
		};
	}
	_tryTokenizeToEnd(e, t) {
		let n;
		try {
			this._tokenizeToEnd((t, r) => {
				try {
					return e(t, r);
				} catch (e) {
					throw n = e;
				}
			}, t);
		} catch (t) {
			if (t === n || !(t instanceof RangeError)) throw t;
			e(this._syntaxError(null, `Token too long on line ${this._line}.`));
		}
	}
	_syntaxError(e, t = `Unexpected "${e}" on line ${this._line}.`) {
		this._input = null;
		let n = Error(t);
		return n.context = {
			token: void 0,
			line: this._line,
			previousToken: this.previousToken
		}, n;
	}
	_startTokenization() {
		return this._line = 1, this._linePosition = 0, this._previousMarker = void 0, this.previousToken = void 0, this._literalClosingPos = 0, this._input = void 0, this._tokenization = {};
	}
	_tokenizeString(e, t) {
		this._startTokenization(), this._input = this._readStartingBom(e), this._tryTokenizeToEnd(t, !0);
	}
	_readStartingBom(e) {
		return e.startsWith("﻿") ? (this._linePosition = 1, e.slice(1)) : e;
	}
	tokenize(e, t) {
		let n = this._startTokenization();
		if (typeof e == "string") {
			if (this._input = this._readStartingBom(e), typeof t == "function") queueMicrotask(() => {
				this._tokenization === n && this._tryTokenizeToEnd(t, !0);
			});
			else {
				let e = [], t;
				if (this._tryTokenizeToEnd((n, r) => n ? t = n : e.push(r), !0), t) throw t;
				return e;
			}
		} else {
			let r, i = 0;
			typeof e.setEncoding == "function" && e.setEncoding("utf8"), e.on("data", (e) => {
				if (this._tokenization === n && this._input !== null && e.length !== 0) {
					if (typeof e != "string" && (r ||= new TextDecoder("utf-8", { ignoreBOM: !0 }), !(e = r.decode(e, { stream: !0 })))) return;
					this._input === void 0 ? this._input = this._readStartingBom(e) : this._input += e, this._input.length >= i && (this._tryTokenizeToEnd(t, !1), i = this._input !== null && this._input.length > ol ? 2 * this._input.length : 0);
				}
			}), e.on("end", () => {
				if (this._tokenization === n && this._input !== null) {
					let e = r ? r.decode() : "";
					e && (this._input = typeof this._input == "string" ? this._input + e : e), typeof this._input == "string" && this._tryTokenizeToEnd(t, !0);
				}
			}), e.on("error", (e) => {
				this._tokenization === n && t(e);
			});
		}
	}
}, 
// node_modules/n3/src/N3DataFactory.js
{ rdf: cl, xsd: ll } = ds, ul, dl = 0, fl = "<>", pl = {
	namedNode: nu,
	blankNode: ru,
	variable: au,
	literal: iu,
	defaultGraph: function() {
		return ul;
	},
	quad: ou,
	triple: ou,
	fromTerm: su,
	fromQuad: cu
}, ml = class e {
	constructor(e) {
		this.id = e;
	}
	get value() {
		return this.id;
	}
	equals(t) {
		return t instanceof e ? this.id === t.id && this.termType === t.termType : !!t && this.termType === t.termType && this.value === t.value;
	}
	hashCode() {
		return 0;
	}
	toJSON() {
		return {
			termType: this.termType,
			value: this.value
		};
	}
}, hl = class extends ml {
	constructor(e) {
		e === "" ? (super(fl), Object.defineProperty(this, "value", { value: "" })) : super(e);
	}
	get termType() {
		return "NamedNode";
	}
}, gl = class e extends ml {
	constructor(e) {
		super(e);
	}
	get termType() {
		return "Literal";
	}
	get value() {
		return this.id.substring(1, this.id.lastIndexOf("\""));
	}
	get language() {
		let e = this.id, t = e.lastIndexOf("\"") + 1, n = e.lastIndexOf("--");
		return t < e.length && e[t++] === "@" ? (n > t ? e.substr(0, n) : e).substr(t).toLowerCase() : "";
	}
	get direction() {
		let e = this.id, t = e.lastIndexOf("\""), n = e[t + 1] === "@" ? e.lastIndexOf("--") : -1;
		return n > t && n + 2 < e.length ? e.substr(n + 2).toLowerCase() : "";
	}
	get datatype() {
		return new hl(this.datatypeString);
	}
	get datatypeString() {
		let e = this.id, t = e.lastIndexOf("\"") + 1, n = t < e.length ? e[t] : "";
		return n === "^" ? e.substr(t + 2) : n === "@" ? e.indexOf("--", t) > 0 ? cl.dirLangString : cl.langString : ll.string;
	}
	equals(t) {
		return t instanceof e ? this.id === t.id : !!t && !!t.datatype && this.termType === t.termType && this.value === t.value && this.language === t.language && (this.direction === t.direction || this.direction === "" && !t.direction) && this.datatype.value === t.datatype.value;
	}
	toJSON() {
		return {
			termType: this.termType,
			value: this.value,
			language: this.language,
			direction: this.direction,
			datatype: {
				termType: "NamedNode",
				value: this.datatypeString
			}
		};
	}
}, _l = class extends ml {
	constructor(e) {
		super(`_:${e}`);
	}
	get termType() {
		return "BlankNode";
	}
	get value() {
		return this.id.substr(2);
	}
}, eu = class extends ml {
	constructor(e) {
		super(`?${e}`);
	}
	get termType() {
		return "Variable";
	}
	get value() {
		return this.id.substr(1);
	}
};
ul = new class extends ml {
	constructor() {
		return super(""), ul || this;
	}
	get termType() {
		return "DefaultGraph";
	}
	equals(e) {
		return this === e || !!e && this.termType === e.termType;
	}
}();
var tu = class extends ml {
	constructor(e, t, n, r) {
		super(""), this._subject = e, this._predicate = t, this._object = n, this._graph = r || ul;
	}
	get termType() {
		return "Quad";
	}
	get subject() {
		return this._subject;
	}
	get predicate() {
		return this._predicate;
	}
	get object() {
		return this._object;
	}
	get graph() {
		return this._graph;
	}
	toJSON() {
		return {
			termType: this.termType,
			subject: this._subject.toJSON(),
			predicate: this._predicate.toJSON(),
			object: this._object.toJSON(),
			graph: this._graph.toJSON()
		};
	}
	equals(e) {
		return !!e && this._subject.equals(e.subject) && this._predicate.equals(e.predicate) && this._object.equals(e.object) && this._graph.equals(e.graph);
	}
};
function nu(e) {
	return new hl(e);
}
function ru(e) {
	return new _l(e || `n3-${dl++}`);
}
function iu(e, t) {
	if (typeof t == "string") return new gl(`"${e}"@${t.toLowerCase()}`);
	if (t !== void 0 && !("termType" in t)) return new gl(`"${e}"@${t.language.toLowerCase()}${t.direction ? `--${t.direction.toLowerCase()}` : ""}`);
	let n = t ? t.value : "";
	return n === "" && (typeof e == "boolean" ? n = ll.boolean : typeof e == "number" ? Number.isFinite(e) ? n = Number.isInteger(e) && Math.abs(e) < 1e21 ? ll.integer : ll.double : (n = ll.double, Number.isNaN(e) || (e = e > 0 ? "INF" : "-INF")) : typeof e == "bigint" ? n = ll.integer : e instanceof Date && !Number.isNaN(e.getTime()) && (n = ll.dateTime, e = e.toISOString())), n === "" || n === ll.string ? new gl(`"${e}"`) : new gl(`"${e}"^^${n}`);
}
function au(e) {
	return new eu(e);
}
function ou(e, t, n, r) {
	return new tu(e, t, n, r);
}
function su(e) {
	if (e instanceof ml) return e;
	switch (e.termType) {
		case "NamedNode": return nu(e.value);
		case "BlankNode": return ru(e.value);
		case "Variable": return au(e.value);
		case "DefaultGraph": return ul;
		case "Literal": return iu(e.value, e.language ? e.direction ? {
			language: e.language,
			direction: e.direction
		} : e.language : e.datatype);
		case "Quad": return cu(e);
		default: throw Error(`Unexpected termType: ${e.termType}`);
	}
}
function cu(e) {
	if (e instanceof tu) return e;
	if (e.termType !== "Quad") throw Error(`Unexpected termType: ${e.termType}`);
	return ou(su(e.subject), su(e.predicate), su(e.object), su(e.graph));
}
// node_modules/n3/src/N3Parser.js
var Y = 0, lu = /(^|\/)\.\.?($|[/#?])/, uu = /^[^?#]*(?:^|\/)\.\.?(?:$|[/#?])/, du = class e {
	constructor(e) {
		this._contextStack = [], this._graph = null, e ||= {}, this._setBase(e.baseIRI), e.factory && mu(this, e.factory);
		let t = typeof e.format == "string" ? e.format.match(/(?:^|\W)(\w*)$/)[1].toLowerCase() : "", n = /turtle/.test(t), r = /trig/.test(t), i = /triple/.test(t), a = /quad/.test(t), o = this._n3Mode = /n3/.test(t), s = i || a;
		if (this._emitCurrent = this._emit, o && (this._createQuad = this._createQuadInDirection, this._emit = this._emitInDirection, this._emitCurrent = this._emitCurrentInDirection), (this._supportsNamedGraphs = !(n || o)) || (this._readPredicateOrNamedGraph = this._readPredicate), this._supportsQuads = !(n || r || i || o), this._isImpliedBy = e.isImpliedBy, this._implicitEmptyPrefix = !!e.implicitEmptyPrefix, this._emptyFormulaAsTrue = !!e.emptyFormulaAsTrue, s && (this._resolveRelativeIRI = (e) => null), this._blankNodePrefix = typeof e.blankNodePrefix == "string" ? e.blankNodePrefix.replace(/^(?!_:)/, "_:") : "", this._directives = null, e.directives) {
			this._directives = Object.create(null);
			for (let t of e.directives) this._directives[`@${t.toLowerCase()}`] = this._directives[t.toUpperCase()] = t;
		}
		this._lexer = e.lexer || new sl({
			lineMode: s,
			n3: o,
			isImpliedBy: this._isImpliedBy,
			directives: e.directives
		}), this._explicitQuantifiers = !!e.explicitQuantifiers, this._formulaScopedBlankNodes = !!e.formulaScopedBlankNodes, this._parseUnsupportedVersions = !!e.parseUnsupportedVersions, this._version = e.version;
		let c = e.maxTripleTermDepth;
		this._maxTripleTermDepth = c === 1e400 || Number.isInteger(c) && c >= 0 ? c : 1024;
	}
	static _resetBlankNodePrefix() {
		Y = 0;
	}
	_setBase(e) {
		if (!e) this._base = "", this._basePath = "", this._basePathHasDotSegments = !1;
		else {
			let t = e.indexOf("#");
			t >= 0 && (e = e.substr(0, t)), this._base = e;
			let n = e.indexOf("?"), r = n < 0 ? e : e.substr(0, n);
			this._basePath = e.indexOf("/") < 0 ? e : r.substr(0, r.lastIndexOf("/") + 1);
			let i = e;
			e = e.match(/^(?:([a-z][a-z0-9+.-]*:))?(\/\/[^\/?#]*)?/i), this._baseRoot = e[0], this._baseScheme = e[1], e[2] !== void 0 && (i.length === this._baseRoot.length || i[this._baseRoot.length] === "?") && (this._basePath = `${this._baseRoot}/`), this._basePathHasDotSegments = lu.test(this._basePath);
		}
	}
	_enterTripleTerm(e, t, n, r) {
		return this._tripleTermDepth >= this._maxTripleTermDepth ? (this._error(`Triple terms nested deeper than ${this._maxTripleTermDepth} level${this._maxTripleTermDepth === 1 ? "" : "s"}`, r), !1) : (this._tripleTermDepth++, this._saveContext(e, this._graph, t, n, null), this._graph = null, !0);
	}
	_saveContext(e, t, n, r, i) {
		if (!this._n3Mode) {
			this._contextStack.push({
				type: e,
				subject: n,
				predicate: r,
				object: i,
				graph: t
			});
			return;
		}
		let a = {
			type: e,
			subject: n,
			predicate: r,
			object: i,
			graph: t,
			inverse: this._inversePredicate,
			expectOf: this._expectOf,
			blankPrefix: this._prefixes._,
			prefixChanges: this._prefixChanges,
			quantifiedChanges: this._quantifiedChanges,
			emptyFormula: this._emptyFormula
		};
		e === "formula" && (a.base = [
			this._base,
			this._basePath,
			this._baseRoot,
			this._baseScheme,
			this._basePathHasDotSegments
		], this._prefixChanges = []), this._contextStack.push(a), this._inversePredicate = !1, this._expectOf = !1, this._formulaScopedBlankNodes && e !== "formula" || (this._prefixes._ = this._graph ? `${this._graph.value}.` : ".", this._quantifiedChanges = []), e === "formula" && (this._subject = null, this._emptyFormula = !0);
	}
	_restoreContext(e, t) {
		let n = this._contextStack.pop();
		if (!n || n.type !== e) return this._error(`Unexpected ${t.type}`, t);
		this._subject = n.subject, this._predicate = n.predicate, this._object = n.object, this._graph = n.graph, this._n3Mode && (this._inversePredicate = n.inverse, this._expectOf = n.expectOf, e === "formula" && ([this._base, this._basePath, this._baseRoot, this._baseScheme, this._basePathHasDotSegments] = n.base), this._prefixChanges !== n.prefixChanges && (fu(this._prefixes, this._prefixChanges), this._prefixChanges = n.prefixChanges), this._prefixes._ = n.blankPrefix, this._quantifiedChanges !== n.quantifiedChanges && (fu(this._quantified, this._quantifiedChanges), this._quantifiedChanges = n.quantifiedChanges), this._emptyFormula = n.emptyFormula);
	}
	_readBeforeTopContext(e) {
		return this._version && !this._isValidVersion(this._version) ? this._error(`Detected unsupported version as media type parameter: "${this._version}"`, e) : this._readInTopContext(e);
	}
	_readInTopContext(e) {
		switch (e.type) {
			case "eof": return this._graph === null ? (delete this._prefixes._, this._callback(null, null, this._prefixes)) : this._error("Unclosed graph", e);
			case "PREFIX": this._sparqlStyle = !0;
			case "@prefix": return this._readPrefix;
			case "BASE": this._sparqlStyle = !0;
			case "@base": return this._readBaseIRI;
			case "VERSION": this._sparqlStyle = !0;
			case "@version": return this._readVersion;
			case "{": if (this._supportsNamedGraphs) return this._graph = "", this._subject = null, this._readSubject;
			case "GRAPH": if (this._supportsNamedGraphs) return this._readNamedGraphLabel;
			default: return this._directives !== null && e.type in this._directives && this._graph === null ? (this._sparqlStyle = e.type[0] !== "@", this._directiveCallback(this._directives[e.type]), this._readDeclarationPunctuation) : this._readSubject(e);
		}
	}
	_readInFormulaContext(e) {
		switch (e.type) {
			case "PREFIX": this._sparqlStyle = !0;
			case "@prefix": return this._readPrefix;
			case "BASE": this._sparqlStyle = !0;
			case "@base": return this._readBaseIRI;
			default: return this._readSubject(e);
		}
	}
	_getStatementReader() {
		let e = this._contextStack[this._contextStack.length - 1];
		return e && e.type === "formula" ? this._readInFormulaContext : this._readInTopContext;
	}
	_readEntity(e, t) {
		let n;
		switch (e.type) {
			case "IRI":
			case "typeIRI":
				let t = this._resolveIRI(e.value);
				if (t === null) return this._error("Invalid IRI", e);
				n = this._factory.namedNode(t);
				break;
			case "type":
			case "prefixed":
				let r = this._prefixes[e.prefix];
				if (r === void 0) return this._error(`Undefined prefix "${e.prefix}:"`, e);
				n = this._factory.namedNode(r + e.value);
				break;
			case "blank":
				n = this._factory.blankNode(this._prefixes[e.prefix] + e.value);
				break;
			case "var":
				n = this._factory.variable(e.value.substr(1));
				break;
			default: return this._error(`Expected entity but got ${e.type}`, e);
		}
		return !t && this._n3Mode && n.id in this._quantified && (n = this._quantified[n.id]), n;
	}
	_readList(e, t, n, r) {
		let i = this._contextStack;
		return (i.length && i[i.length - 1]).type === "<<" ? this._error("Unexpected list in reified triple", e) : (this._saveContext("list", this._graph, t, n, r), this._subject = null, this._readListItem);
	}
	_readSubject(e) {
		switch (this._predicate = null, e.type !== "}" && (this._emptyFormula = !1), e.type) {
			case "[": return this._saveContext("blank", this._graph, this._subject = this._factory.blankNode(), null, null), this._readBlankNodeHead;
			case "(": return this._readList(e, this.RDF_NIL, null, null);
			case "{": return this._n3Mode ? (this._saveContext("formula", this._graph, this._graph = this._factory.blankNode(), null, null), this._readInFormulaContext) : this._error("Unexpected graph", e);
			case "}": return this._readPunctuation(e);
			case "@forSome": return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORSOME, this._quantifier = "blankNode", this._readQuantifierList) : this._error("Unexpected \"@forSome\"", e);
			case "@forAll": return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORALL, this._quantifier = "variable", this._readQuantifierList) : this._error("Unexpected \"@forAll\"", e);
			case "literal": return this._n3Mode ? e.prefix.length === 0 ? (this._literalValue = e.value, this._completeSubjectLiteral) : (this._subject = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), this._getPathReader(this._readPredicateOrNamedGraph)) : this._error("Unexpected literal", e);
			case "<<(": return this._n3Mode ? this._enterTripleTerm("<<(", null, null, e) && this._readSubject : this._error("Disallowed triple term as subject", e);
			case "<<": return this._enterTripleTerm("<<", null, null, e) && this._readSubject;
			default:
				if ((this._subject = this._readEntity(e)) === void 0) return;
				if (this._n3Mode) return this._getPathReader(this._readPredicateOrNamedGraph);
		}
		return this._readPredicateOrNamedGraph;
	}
	_readPredicate(e) {
		let t = e.type, n = !1;
		switch (t) {
			case "inverse": this._inversePredicate = !0;
			case "abbreviation":
				this._predicate = this.ABBREVIATIONS[e.value];
				break;
			case "has": return this._readPredicateAfterVerb;
			case "is": return this._inversePredicate = !0, this._expectOf = !0, this._readPredicateAfterVerb;
			case "inversePredicate": return this._inversePredicate = !0, this._readPredicateAfterVerb;
			case "|}": return this._subject = null, this._readAnnotationBlockPunctuation(e);
			case ".":
			case "]":
			case "}": return this._predicate === null && !this._n3Mode ? this._error(`Unexpected ${t}`, e) : (this._subject = null, t === "]" ? this._readBlankNodeTail(e) : this._readPunctuation(e));
			case ";": return this._predicate === null ? this._error("Expected predicate but got ;", e) : this._readPredicate;
			case "literal":
				if (!this._n3Mode) return this._error("Unexpected literal", e);
				if (e.prefix.length === 0) return this._literalValue = e.value, this._completePredicateLiteral;
				this._predicate = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), n = !0;
				break;
			case "(": return this._n3Mode ? this._readList(e, this._subject, this.RDF_NIL, null) : this._error(`Expected entity but got ${t}`, e);
			case "[": return this._n3Mode ? (this._saveContext("blank", this._graph, this._subject, this._subject = this._factory.blankNode(), null), this._readBlankNodeHead) : this._error("Disallowed blank node as predicate", e);
			case "{": return this._n3Mode ? (this._saveContext("formula", this._graph, this._subject, this._graph = this._factory.blankNode(), null), this._readSubject) : this._readEntity(e);
			case "blank": if (!this._n3Mode) return this._error("Disallowed blank node as predicate", e);
			default:
				if ((this._predicate = this._readEntity(e)) === void 0) return;
				n = this._n3Mode;
		}
		return this._validAnnotation = !0, n ? this._getPathReader(this._readObject, "predicate") : this._readObject;
	}
	_readPredicateAfterVerb(e) {
		return e.type === "has" || e.type === "is" || e.type === "of" || e.type === "inversePredicate" ? this._error(`Expected expression but got ${e.type}`, e) : this._readPredicate(e);
	}
	_readObject(e) {
		if (this._expectOf) return e.type === "of" ? (this._expectOf = !1, this._readObject) : this._error(`Expected of but got ${e.type}`, e);
		switch (e.type) {
			case "literal":
				if (e.prefix.length === 0) return this._literalValue = e.value, this._readDataTypeOrLang;
				if (this._object = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), this._n3Mode) return this._getPathReader(this._getContextEndReader());
				break;
			case "[": return this._saveContext("blank", this._graph, this._subject, this._predicate, this._subject = this._factory.blankNode()), this._readBlankNodeHead;
			case "(": return this._readList(e, this._subject, this._predicate, this.RDF_NIL);
			case "{": return this._n3Mode ? (this._saveContext("formula", this._graph, this._subject, this._predicate, this._graph = this._factory.blankNode()), this._readInFormulaContext) : this._error("Unexpected graph", e);
			case "<<(": return this._enterTripleTerm("<<(", this._subject, this._predicate, e) && this._readSubject;
			case "<<": return this._enterTripleTerm("<<", this._subject, this._predicate, e) && this._readSubject;
			default:
				if ((this._object = this._readEntity(e)) === void 0) return;
				if (this._n3Mode) return this._getPathReader(this._getContextEndReader());
		}
		return this._getContextEndReader();
	}
	_readPredicateOrNamedGraph(e) {
		return e.type === "{" ? this._readGraph(e) : this._readPredicate(e);
	}
	_readGraph(e) {
		return e.type === "{" ? (this._graph = this._subject, this._subject = null, this._readSubject) : this._error(`Expected graph but got ${e.type}`, e);
	}
	_readBlankNodeHead(e) {
		if (e.type === "]") return this._subject = null, this._readBlankNodeTail(e);
		{
			let t = this._contextStack;
			return (t.length > 1 && t[t.length - 2]).type === "<<" ? this._error("Unexpected compound blank node expression in reified triple", e) : e.type === "id" ? this._readIriPropertyListId : (this._predicate = null, this._readPredicate(e));
		}
	}
	_readIriPropertyListId(e) {
		let t = this._readEntity(e);
		if (t === void 0) return;
		if (t.termType !== "NamedNode") return this._error(`Expected IRI after id but got ${e.type}`, e);
		let n = this._subject;
		this._subject = t;
		let r = this._contextStack[this._contextStack.length - 1];
		return r.subject === n && (r.subject = t), r.predicate === n && (r.predicate = t), r.object === n && (r.object = t), this._predicate = null, this._readIriPropertyListPredicate;
	}
	_readIriPropertyListPredicate(e) {
		return e.type === ";" || e.type === "]" || e.type === "." || e.type === "}" ? this._error(`Expected predicate but got ${e.type}`, e) : this._readPredicate(e);
	}
	_readBlankNodeTail(e) {
		if (e.type !== "]") return this._readBlankNodePunctuation(e);
		this._subject !== null && this._emitCurrent(this._subject, this._predicate, this._object, this._graph);
		let t = this._predicate === null;
		return this._restoreContext("blank", e), this._object === null ? this._predicate === null ? t ? this._readPredicateOrNamedGraph : this._readPredicateAfterBlank : this._getPathReader(this._readObject, "predicate") : this._getContextEndReader();
	}
	_readPredicateAfterBlank(e) {
		switch (e.type) {
			case ".":
			case "}": return this._subject = null, this._readPunctuation(e);
			default: return this._readPredicate(e);
		}
	}
	_readListItem(e) {
		let t = null, n = null, r = this._readListItem, i = this._subject, a = this._contextStack, o = a[a.length - 1];
		switch (e.type) {
			case "[":
				this._saveContext("blank", this._graph, n = this._factory.blankNode(), this.RDF_FIRST, this._subject = t = this._factory.blankNode()), r = this._readBlankNodeHead;
				break;
			case "(":
				this._saveContext("list", this._graph, n = this._factory.blankNode(), this.RDF_FIRST, this.RDF_NIL), this._subject = null;
				break;
			case ")":
				if (this._restoreContext("list", e), a.length !== 0 && a[a.length - 1].type === "list") {
					if (this._n3Mode) return i !== null && this._emit(i, this.RDF_REST, this.RDF_NIL, this._graph), this._saveContext("item", this._graph, this._subject, this._predicate, this._object), this._subject = this._object, this._predicate = null, this._getPathReader(this._readListItem);
					this._emit(this._subject, this._predicate, this._object, this._graph);
				}
				if (this._predicate === null) {
					if (r = this._n3Mode ? this._getPathReader(this._readPredicate) : this._readPredicate, this._subject === this.RDF_NIL) return r;
				} else if (this._object === null) {
					if (r = this._getPathReader(this._readObject, "predicate"), this._predicate === this.RDF_NIL) return r;
				} else if (r = this._getContextEndReader(), this._n3Mode && (r = this._getPathReader(r)), this._object === this.RDF_NIL) return r;
				n = this.RDF_NIL;
				break;
			case "literal":
				e.prefix.length === 0 ? (this._literalValue = e.value, r = this._readListItemDataTypeOrLang) : (t = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), r = this._getContextEndReader());
				break;
			case "{": return this._n3Mode ? (n = this._factory.blankNode(), t = this._factory.blankNode(), i === null ? o.predicate === null ? o.subject = n : o.object = n : this._emit(i, this.RDF_REST, n, this._graph), this._emit(n, this.RDF_FIRST, t, this._graph), this._saveContext("formula", this._graph, n, this.RDF_FIRST, this._graph = t), this._subject = null, this._readInFormulaContext) : this._error("Unexpected graph", e);
			case "<<(":
			case "<<":
				if (!this._enterTripleTerm(e.type, null, null, e)) return;
				r = this._readSubject;
				break;
			default: if ((t = this._readEntity(e)) === void 0) return;
		}
		if (n === null && (this._subject = n = this._factory.blankNode()), (e.type === "<<" || e.type === "<<(") && (a[a.length - 1].subject = this._subject), i === null ? o.predicate === null ? o.subject = n : o.object === null ? o.predicate = n : o.object = n : this._emit(i, this.RDF_REST, n, this._graph), t !== null) {
			if (this._n3Mode && (e.type === "IRI" || e.type === "prefixed" || e.type === "var" || e.type === "blank" || e.type === "literal")) return this._saveContext("item", this._graph, n, this.RDF_FIRST, t), this._subject = t, this._predicate = null, this._getPathReader(this._readListItem);
			this._emit(n, this.RDF_FIRST, t, this._graph);
		}
		return r;
	}
	_readDataTypeOrLang(e) {
		return this._completeObjectLiteral(e, !1);
	}
	_readListItemDataTypeOrLang(e) {
		return this._completeObjectLiteral(e, !0);
	}
	_completeLiteral(e, t) {
		let n, r = !1;
		switch (e.type) {
			case "type":
			case "typeIRI":
				let i = this._readEntity(e);
				if (i === void 0) return;
				if (i.value === ds.rdf.langString || i.value === ds.rdf.dirLangString) return this._error("Detected illegal (directional) languaged-tagged string with explicit datatype", e);
				n = this._factory.literal(this._literalValue, i), e = null;
				break;
			case "langcode":
				if (e.value.split("-").some((e) => e.length > 8)) return this._error("Detected language tag with subtag longer than 8 characters", e);
				n = this._factory.literal(this._literalValue, e.value), this._literalLanguage = e.value, e = null, this._literalComponent = t, r = !0;
				break;
			default: n = this._factory.literal(this._literalValue);
		}
		return {
			token: e,
			literal: n,
			readCb: r
		};
	}
	_readDirCode(e) {
		let t = this._literalComponent, n = this._literalListItem;
		if (e.type === "dircode") {
			let n = this._factory.literal(this._literalValue, {
				language: this._literalLanguage,
				direction: e.value
			});
			t === "subject" ? this._subject = n : t === "predicate" ? this._predicate = n : this._object = n, this._literalLanguage = void 0, e = null;
		}
		if (t === "subject" || t === "predicate") {
			let n = t === "subject" ? this._readPredicateOrNamedGraph : this._readObject;
			return this._getPathEndReader(e, n, t) || n.call(this, e);
		}
		return this._completeObjectLiteralPost(e, n);
	}
	_completeTermLiteral(e, t) {
		let n = this._completeLiteral(e, t), r;
		return n ? (t === "subject" ? (this._subject = n.literal, r = this._readPredicateOrNamedGraph) : (this._predicate = n.literal, this._validAnnotation = !0, r = this._readObject), n.readCb ? (this._literalListItem = !1, this._readDirCode) : this._getPathEndReader(n.token, r, t) || r.call(this, n.token)) : void 0;
	}
	_completeSubjectLiteral(e) {
		return this._completeTermLiteral(e, "subject");
	}
	_completePredicateLiteral(e) {
		return this._completeTermLiteral(e, "predicate");
	}
	_completeObjectLiteral(e, t) {
		let n = this._completeLiteral(e, "object");
		if (n) return this._object = n.literal, n.readCb ? (this._literalListItem = t, this._readDirCode) : this._completeObjectLiteralPost(n.token, t);
	}
	_completeObjectLiteralPost(e, t) {
		return this._n3Mode && (e === null || e.type === "!" || e.type === "^") ? t ? (this._saveContext("item", this._graph, this._subject, this.RDF_FIRST, this._object), this._subject = this._object, this._predicate = null, this._getPathEndReader(e, this._readListItem)) : this._getPathEndReader(e, this._getContextEndReader()) : (t && this._emit(this._subject, this.RDF_FIRST, this._object, this._graph), e === null ? this._getContextEndReader() : (this._readCallback = this._getContextEndReader(), this._readCallback(e)));
	}
	_readFormulaTail(e) {
		if (e.type !== "}") return this._readPunctuation(e);
		this._subject !== null && this._emitCurrent(this._subject, this._predicate, this._object, this._graph);
		let t = this._graph, n = this._emptyFormula;
		return this._restoreContext("formula", e), n && this._emptyFormulaAsTrue && (this._subject === t ? this._subject = this.N3_TRUE : this._predicate === t ? this._predicate = this.N3_TRUE : this._object = this.N3_TRUE), this._object === null ? this._predicate === null ? this._getPathReader(this._readPredicate, "subject") : this._getPathReader(this._readObject, "predicate") : this._getPathReader(this._getContextEndReader(), "object");
	}
	_readPunctuation(e) {
		let t, n = this._graph, r = this._subject, i = this._inversePredicate;
		switch (e.type) {
			case "}":
				if (this._graph === null) return this._error("Unexpected graph closing", e);
				if (this._n3Mode) return this._readFormulaTail(e);
				this._graph = null;
			case ".":
				this._subject = null, this._tripleTerm = null, t = this._getStatementReader(), i && (this._inversePredicate = !1);
				break;
			case ";":
				i && (this._inversePredicate = !1), t = this._readPredicate;
				break;
			case ",":
				t = this._readObject;
				break;
			case "~":
			case "{|": return this._readAnnotationStart(e);
			case "|}": return this._error("Unexpected annotation syntax closing", e);
			default:
				if (this._supportsQuads && this._graph === null && (n = this._readEntity(e)) !== void 0) {
					t = this._readQuadPunctuation;
					break;
				}
				return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
		}
		if (r !== null) {
			let e = this._predicate, t = this._object;
			this._emit(r, e, t, n, i);
		}
		return t;
	}
	_readBlankNodePunctuation(e) {
		let t, n = !1;
		switch (e.type) {
			case ";":
				n = this._inversePredicate, t = this._readPredicate;
				break;
			case ",":
				t = this._readObject;
				break;
			case "~":
			case "{|": return this._readAnnotationStart(e);
			case "|}": return this._error("Unexpected annotation syntax closing", e);
			default: return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
		}
		return this._emitCurrent(this._subject, this._predicate, this._object, this._graph), n && (this._inversePredicate = !1), t;
	}
	_readQuadPunctuation(e) {
		return e.type === "." ? this._readInTopContext : this._error("Expected dot to follow quad", e);
	}
	_readPrefix(e) {
		return e.type === "prefix" ? (this._prefix = e.value, this._readPrefixIRI) : this._error("Expected prefix to follow @prefix", e);
	}
	_readPrefixIRI(e) {
		if (e.type !== "IRI") return this._error(`Expected IRI to follow prefix "${this._prefix}:"`, e);
		let t = this._readEntity(e);
		return this._prefixChanges !== null && this._prefixChanges.push(this._prefix, this._prefixes[this._prefix]), this._prefixes[this._prefix] = t.value, this._prefixCallback(this._prefix, t), this._readDeclarationPunctuation;
	}
	_readBaseIRI(e) {
		let t = e.type === "IRI" && this._resolveIRI(e.value);
		return t ? (this._setBase(t), this._readDeclarationPunctuation) : this._error("Expected valid IRI to follow base declaration", e);
	}
	_isValidVersion(t) {
		return this._parseUnsupportedVersions || e.SUPPORTED_VERSIONS.includes(t);
	}
	_readVersion(e) {
		return e.type === "literal" ? e.prefix !== "" || e.tripleQuoted ? this._error("Version declarations must use single quotes", e) : (this._versionCallback(e.value), this._isValidVersion(e.value) ? this._readDeclarationPunctuation : this._error(`Detected unsupported version: "${e.value}"`, e)) : this._error("Expected literal to follow version declaration", e);
	}
	_readNamedGraphLabel(e) {
		switch (e.type) {
			case "IRI":
			case "blank":
			case "prefixed": return this._readSubject(e), this._readGraph;
			case "[": return this._readNamedGraphBlankLabel;
			default: return this._error("Invalid graph label", e);
		}
	}
	_readNamedGraphBlankLabel(e) {
		return e.type === "]" ? (this._subject = this._factory.blankNode(), this._readGraph) : this._error("Invalid graph label", e);
	}
	_readDeclarationPunctuation(e) {
		return this._sparqlStyle ? (this._sparqlStyle = !1, this._getStatementReader().call(this, e)) : e.type === "." ? this._getStatementReader() : this._error("Expected declaration to end with a dot", e);
	}
	_readQuantifierList(e) {
		let t;
		switch (e.type) {
			case "IRI":
			case "prefixed": if ((t = this._readEntity(e, !0)) !== void 0) break;
			default: return this._error(`Unexpected ${e.type}`, e);
		}
		return this._explicitQuantifiers ? (this._subject === null ? this._emit(this._graph || this.DEFAULTGRAPH, this._predicate, this._subject = this._factory.blankNode(), this.QUANTIFIERS_GRAPH) : this._emit(this._subject, this.RDF_REST, this._subject = this._factory.blankNode(), this.QUANTIFIERS_GRAPH), this._emit(this._subject, this.RDF_FIRST, t, this.QUANTIFIERS_GRAPH)) : (this._quantifiedChanges !== null && this._quantifiedChanges.push(t.id, this._quantified[t.id]), this._quantified[t.id] = this._factory[this._quantifier](this._factory.blankNode().value)), this._readQuantifierPunctuation;
	}
	_readQuantifierPunctuation(e) {
		return e.type === "," ? this._readQuantifierList : (this._explicitQuantifiers && (this._emit(this._subject, this.RDF_REST, this.RDF_NIL, this.QUANTIFIERS_GRAPH), this._subject = null), this._readCallback = this._getContextEndReader(), this._readCallback(e));
	}
	_getPathReader(e, t) {
		return this._afterPath = e, this._pathPosition = t || (this._predicate === null ? "subject" : "object"), this._readPath;
	}
	_getPathEndReader(e, t, n) {
		if (e !== null && e.type !== "!" && e.type !== "^") return null;
		let r = this._getPathReader(t, n);
		return e === null ? r : r.call(this, e);
	}
	_readPath(e) {
		switch (e.type) {
			case "!": return this._readForwardPath;
			case "^": return this._readBackwardPath;
			default:
				let t = this._afterPath, n = this._contextStack, r = n.length && n[n.length - 1];
				if (r && r.type === "item") {
					let t = this._subject;
					this._restoreContext("item", e), this._emit(this._subject, this.RDF_FIRST, t, this._graph);
				}
				return this._afterPath = null, this._pathPosition = null, t.call(this, e);
		}
	}
	_readForwardPath(e) {
		let t, n, r = this._factory.blankNode();
		if ((n = this._readEntity(e)) !== void 0) return this._pathPosition === "subject" ? (t = this._subject, this._subject = r) : this._pathPosition === "predicate" ? (t = this._predicate, this._predicate = r) : (t = this._object, this._object = r), this._emit(t, n, r, this._graph), this._readPath;
	}
	_readBackwardPath(e) {
		let t = this._factory.blankNode(), n, r;
		if ((n = this._readEntity(e)) !== void 0) return this._pathPosition === "subject" ? (r = this._subject, this._subject = t) : this._pathPosition === "predicate" ? (r = this._predicate, this._predicate = t) : (r = this._object, this._object = t), this._emit(t, n, r, this._graph), this._readPath;
	}
	_readTripleTermTail(e) {
		if (e.type !== ")>>") return this._error(`Expected )>> but got ${e.type}`, e);
		let t = this._createQuad(this._subject, this._predicate, this._object, this._graph, this._inversePredicate);
		this._restoreContext("<<(", e), this._tripleTermDepth--;
		let n = this._contextStack, r = n.length && n[n.length - 1];
		return r && r.type === "list" ? (this._emit(this._subject, this.RDF_FIRST, t, this._graph), this._getContextEndReader()) : this._subject === null ? (this._subject = t, this._readPredicate) : (this._object = t, this._getContextEndReader());
	}
	_readReifiedTripleTailOrReifier(e) {
		return e.type === "~" ? this._readReifier : this._readReifiedTripleTail(e);
	}
	_readReifiedTripleTail(e) {
		if (e.type !== ">>") return this._error(`Expected >> but got ${e.type}`, e);
		this._tripleTerm = null;
		let t = this._readTripleTerm();
		this._restoreContext("<<", e), this._tripleTermDepth--;
		let n = this._contextStack, r = n.length && n[n.length - 1];
		return r && r.type === "list" ? (this._emit(this._subject, this.RDF_FIRST, t, this._graph), this._getContextEndReader()) : this._subject === null ? (this._subject = t, this._readPredicateOrReifierTripleEnd) : (this._object = t, this._getContextEndReader());
	}
	_readPredicateOrReifierTripleEnd(e) {
		return e.type === "." ? (this._subject = null, this._readPunctuation(e)) : this._readPredicate(e);
	}
	_readReifier(e) {
		return e.type === ">>" ? this._readReifiedTripleTail(e) : (this._reifier = this._readEntity(e), this._readReifiedTripleTail);
	}
	_readAnnotationStart(e) {
		return this._emitCurrent(this._subject, this._predicate, this._object, this._graph), this._tripleTerm = null, this._readAnnotation(e);
	}
	_readAnnotation(e) {
		switch (e.type) {
			case "~": return this._readReifierInAnnotation;
			case "{|": return this._readAnnotationBlockHead(e);
		}
		switch (this._tripleTerm = null, e.type) {
			case ";": return this._inversePredicate = !1, this._readPredicate;
			case ",": return this._readObject;
			default: return this._subject = null, this._getContextEndReader().call(this, e);
		}
	}
	_readReifierInAnnotation(e) {
		switch (e.type) {
			case "IRI":
			case "typeIRI":
			case "type":
			case "prefixed":
			case "blank":
			case "var": return this._reifier = this._readEntity(e), this._readAnnotationBlockOrReifier;
		}
		return this._reifier = this._factory.blankNode(), this._readAnnotationBlockOrReifier(e);
	}
	_readAnnotationBlockOrReifier(e) {
		return e.type === "{|" ? this._readAnnotationBlockHead(e) : (this._readTripleTerm(), this._readAnnotation(e));
	}
	_readAnnotationBlockHead(e) {
		let t = this._readTripleTerm();
		return this._saveContext("annotation", this._graph, this._subject, this._predicate, this._object), this._contextStack[this._contextStack.length - 1].tripleTerm = this._tripleTerm, this._subject = t, this._predicate = this._object = this._tripleTerm = null, this._inversePredicate = !1, this._validAnnotation = !1, this._readPredicate;
	}
	_readAnnotationBlockPunctuation(e) {
		let t = this._contextStack;
		if (e.type === "|}") {
			if (!t.length || t[t.length - 1].type !== "annotation") return this._error("Unexpected annotation syntax closing", e);
			if (!this._validAnnotation) return this._error("Annotation block can not be empty", e);
			this._subject !== null && this._emitCurrent(this._subject, this._predicate, this._object, this._graph);
			let { tripleTerm: n } = t[t.length - 1];
			return this._restoreContext("annotation", e), this._tripleTerm = n, this._readAnnotation;
		}
		return this._readBlankNodePunctuation(e);
	}
	_readTripleTerm() {
		let e = this._contextStack, t = e.length && e[e.length - 1], n = t ? t.graph : void 0, r = this._reifier || this._factory.blankNode();
		return this._reifier = null, this._tripleTerm = this._tripleTerm || this._createQuad(this._subject, this._predicate, this._object, null, this._inversePredicate), this._emit(r, this.RDF_REIFIES, this._tripleTerm, n || this._graph || this.DEFAULTGRAPH), r;
	}
	_getContextEndReader() {
		let e = this._contextStack;
		if (!e.length) return this._readPunctuation;
		switch (e[e.length - 1].type) {
			case "blank": return this._readBlankNodeTail;
			case "list": return this._readListItem;
			case "formula": return this._readFormulaTail;
			case "<<(": return this._readTripleTermTail;
			case "<<": return this._readReifiedTripleTailOrReifier;
			case "annotation": return this._readAnnotationBlockPunctuation;
		}
	}
	_createQuad(e, t, n, r) {
		return this._factory.quad(e, t, n, r || this.DEFAULTGRAPH);
	}
	_createQuadInDirection(e, t, n, r, i) {
		return i ? this._factory.quad(n, t, e, r || this.DEFAULTGRAPH) : this._factory.quad(e, t, n, r || this.DEFAULTGRAPH);
	}
	_emitInDirection(e, t, n, r, i) {
		this._callback(null, this._createQuad(e, t, n, r, i));
	}
	_emitCurrentInDirection(e, t, n, r) {
		this._callback(null, this._createQuad(e, t, n, r, this._inversePredicate));
	}
	_emit(e, t, n, r) {
		this._callback(null, this._factory.quad(e, t, n, r || this.DEFAULTGRAPH));
	}
	_error(e, t) {
		let n = ` on line ${t.line}.`;
		e.length + n.length > 200 && (e = `${e.slice(0, 199 - n.length)}…`);
		let r = /* @__PURE__ */ Error(`${e}${n}`);
		r.context = {
			token: t,
			line: t.line,
			previousToken: this._lexer.previousToken
		}, this._callback(r), this._callback = pu;
	}
	_resolveIRI(e) {
		return /^[a-z][a-z0-9+.-]*:/i.test(e) ? e : this._resolveRelativeIRI(e);
	}
	_resolveRelativeIRI(e) {
		if (!e.length) return this._base;
		switch (e[0]) {
			case "#": return this._base + e;
			case "?": {
				let t = this._base.indexOf("?");
				return (t < 0 ? this._base : this._base.substr(0, t)) + e;
			}
			case "/": return e[1] === "/" ? this._baseScheme ? this._removeDotSegments(this._baseScheme + e) : this._removeDotSegments(`:${e}`).substr(1) : this._baseRoot + this._removeDotSegments(e);
			default: return /^[^/:]*:/.test(e) ? null : this._basePathHasDotSegments || uu.test(e) ? this._removeDotSegments(this._basePath + e) : this._basePath + e;
		}
	}
	_removeDotSegments(e) {
		if (!lu.test(e)) return e;
		let t = e.length, n = "", r = -1, i = -1, a = 0, o = "/";
		for (; r < t;) {
			switch (o) {
				case ":":
					if (i < 0 && e[++r] === "/" && e[++r] === "/") for (; (i = r + 1) < t && e[i] !== "/" && e[i] !== "?" && e[i] !== "#";) r = i;
					break;
				case "?":
				case "#":
					r = t;
					break;
				case "/": if (e[r + 1] === ".") switch (o = e[++r + 1]) {
					case "/":
						n += e.substring(a, r - 1), a = r + 1;
						break;
					case void 0:
					case "?":
					case "#": return n + e.substring(a, r) + e.substr(r + 1);
					case ".": if ((o = e[++r + 1]) === void 0 || o === "/" || o === "?" || o === "#") {
						if (n += e.substring(a, r - 2), (a = n.lastIndexOf("/")) >= i && (n = n.substr(0, a)), o !== "/") return `${n}/${e.substr(r + 1)}`;
						a = r + 1;
					}
				}
			}
			o = e[++r];
		}
		return n + e.substring(a);
	}
	parse(e, t, n, r) {
		let i, a, o, s, c, l, u;
		t && (t.onQuad || t.onPrefix || t.onComment || t.onVersion || t.onDirective || t.onToken || t.onTokenEnd) ? (i = t.onQuad, a = t.onPrefix, o = t.onComment, s = t.onVersion, c = t.onDirective, l = t.onToken, u = t.onTokenEnd) : (i = t, a = n, s = r), this._readCallback = this._readBeforeTopContext, this._contextStack = [], this._graph = this._subject = this._predicate = this._object = null, this._tripleTerm = this._reifier = null, this._sparqlStyle = !1, this._prefixes = Object.create(null), this._prefixes._ = this._blankNodePrefix ? this._blankNodePrefix.substr(2) : `b${Y++}_`, this._n3Mode && this._implicitEmptyPrefix && this._base && (this._prefixes[""] = this._resolveIRI("#")), this._prefixCallback = a || pu, this._versionCallback = s || pu, this._directiveCallback = c || pu, this._inversePredicate = !1, this._expectOf = !1, this._quantified = Object.create(null), this._prefixChanges = null, this._quantifiedChanges = null, this._emptyFormula = !1, this._tripleTermDepth = 0;
		let d = (e) => this._readCallback = this._readCallback(e), f = d;
		if ((o || this._lexer.comments) && (this._lexer.comments = !0, f = (e) => e.type === "comment" ? (o && o(e.value), this._readCallback) : d(e)), l || u) {
			let e = f;
			f = (t) => {
				try {
					try {
						return l && l(t), e(t);
					} finally {
						u && u(t);
					}
				} catch (e) {
					throw this._readCallback = null, e;
				}
			};
		}
		if (!i) {
			let t = [], n;
			this._callback = (e, r) => {
				e ? n = e : r && t.push(r);
			};
			let r = this._lexer;
			if (!a && !s && !c && !o && !l && !u && r.tokenize === sl.prototype.tokenize && typeof r._tokenizeString == "function") {
				let t = [
					this._base,
					this._basePath,
					this._baseRoot,
					this._baseScheme
				];
				r._tokenizeString(e, (e, n) => {
					e ? ([this._base, this._basePath, this._baseRoot, this._baseScheme] = t, this._callback(e), this._callback = pu) : this._readCallback && f(n);
				});
			} else r.tokenize(e).every(f);
			if (n) throw n;
			return t;
		}
		let p = (e, t) => {
			e === null ? this._readCallback && f(t) : (this._callback(e), this._callback = pu);
		};
		this._callback = i, this._lexer.tokenize(e, p);
	}
};
function fu(e, t) {
	for (let n = t.length - 2; n >= 0; n -= 2) t[n + 1] === void 0 ? delete e[t[n]] : e[t[n]] = t[n + 1];
}
function pu() {}
function mu(e, t) {
	e._factory = t, e.DEFAULTGRAPH = t.defaultGraph(), e.RDF_FIRST = t.namedNode(ds.rdf.first), e.RDF_REST = t.namedNode(ds.rdf.rest), e.RDF_NIL = t.namedNode(ds.rdf.nil), e.RDF_REIFIES = t.namedNode(ds.rdf.reifies), e.N3_FORALL = t.namedNode(ds.r.forAll), e.N3_FORSOME = t.namedNode(ds.r.forSome), e.N3_TRUE = t.literal("true", t.namedNode(ds.xsd.boolean)), e.ABBREVIATIONS = {
		a: t.namedNode(ds.rdf.type),
		"=": t.namedNode(ds.owl.sameAs),
		">": t.namedNode(ds.log.implies),
		"<": t.namedNode(ds.log.isImpliedBy)
	}, e.QUANTIFIERS_GRAPH = t.namedNode("urn:n3:quantifiers");
}
// node_modules/rdflib/esm/rdfaparser.js
if (du.SUPPORTED_VERSIONS = [
	"1.2",
	"1.2-basic",
	"1.1"
], mu(du.prototype, pl), hu === void 0) var hu = {
	ELEMENT_NODE: 1,
	ATTRIBUTE_NODE: 2,
	TEXT_NODE: 3,
	CDATA_SECTION_NODE: 4,
	ENTITY_REFERENCE_NODE: 5,
	ENTITY_NODE: 6,
	PROCESSING_INSTRUCTION_NODE: 7,
	COMMENT_NODE: 8,
	DOCUMENT_NODE: 9,
	DOCUMENT_TYPE_NODE: 10,
	DOCUMENT_FRAGMENT_NODE: 11,
	NOTATION_NODE: 12
};
var gu = class e {
	constructor(e, t) {
		this.options = t || {}, this.kb = e, this.target = t.target || { graph: {
			subjects: {},
			prefixes: {},
			terms: {}
		} }, this.blankNodes = [], this.htmlOptions = { selfClosing: "br img input area base basefont col colgroup source wbr isindex link meta param hr" }, this.theOne = "_:" + (/* @__PURE__ */ new Date()).getTime(), this.language = null, this.vocabulary = null, this.blankCounter = 0, this.langAttributes = [{
			namespaceURI: "http://www.w3.org/XML/1998/namespace",
			localName: "lang"
		}], this.inXHTMLMode = !1, this.absURIRE = /[\w\_\-]+:\S+/, this.finishedHandlers = [], this.init();
	}
	addTriple(e, t, n, r) {
		var i = t === void 0 ? _t.namedNode(this.options.base) : this.toRDFNodeObject(t), a, o = this.toRDFNodeObject(n), s;
		a = this.toRDFNodeObject(r), s = _t.namedNode(this.options.base), this.kb.add(i, o, a, s);
	}
	ancestorPath(e) {
		for (var t = ""; e && e.nodeType !== hu.DOCUMENT_NODE;) t = "/" + e.localName + t, e = e.parentNode;
		return t;
	}
	copyMappings(e) {
		var t = {};
		for (var n in e) t[n] = e[n];
		return t;
	}
	copyProperties() {}
	deriveDateTimeType(t) {
		for (var n = 0; n < e.dateTimeTypes.length; n++) {
			var r = e.dateTimeTypes[n].pattern.exec(t);
			if (r && r[0].length === t.length) return e.dateTimeTypes[n].type;
		}
		return null;
	}
	init() {}
	newBlankNode() {
		return this.blankCounter++, "_:" + this.blankCounter;
	}
	newSubjectOrigin(e, t) {}
	parseCURIE(t, n, r) {
		var i = t.indexOf(":"), a;
		if (i >= 0) {
			var o = t.substring(0, i);
			if (o === "") return (a = n[""]) ? a + t.substring(i + 1) : null;
			if (o === "_") return "_:" + t.substring(i + 1);
			if (e.NCNAME.test(o) && (a = n[o])) return a + t.substring(i + 1);
		}
		return null;
	}
	parseCURIEOrURI(e, t, n) {
		return this.parseCURIE(e, t, n) || this.resolveAndNormalize(n, e);
	}
	parsePredicate(e, t, n, r, i, a) {
		if (e === "") return null;
		var o = this.parseTermOrCURIEOrAbsURI(e, t, a ? null : n, r, i);
		return o && o.indexOf("_:") === 0 ? null : o;
	}
	parsePrefixMappings(e, t) {
		for (var n = this.tokenize(e), r = null, i = 0; i < n.length; i++) n[i][n[i].length - 1] === ":" ? r = n[i].substring(0, n[i].length - 1) : r &&= (t[r] = this.options.base ? dt(n[i], this.options.base) : n[i], null);
	}
	static parseRDFaDOM(t, n, r) {
		var i = new e(n, { base: r });
		t.baseURI ||= r, i.process(t, { baseURI: r });
	}
	parseSafeCURIEOrCURIEOrURI(e, t, n) {
		return (e = this.trim(e)).charAt(0) === "[" && e.charAt(e.length - 1) === "]" ? (e = e.substring(1, e.length - 1), (e = e.trim(e)).length === 0 ? null : e === "_:" ? this.theOne : this.parseCURIE(e, t, n)) : this.parseCURIEOrURI(e, t, n);
	}
	parseTermOrCURIEOrAbsURI(e, t, n, r, i) {
		e = this.trim(e);
		var a = this.parseCURIE(e, r, i);
		if (a) return a;
		if (n) {
			if (t && !this.absURIRE.exec(e)) return t + e;
			var o = n[e];
			if (o ||= n[e.toLowerCase()]) return o;
		}
		return this.absURIRE.exec(e) ? this.resolveAndNormalize(i, e) : null;
	}
	parseTermOrCURIEOrURI(e, t, n, r, i) {
		e = this.trim(e);
		var a = this.parseCURIE(e, r, i);
		if (a) return a;
		var o = n[e];
		return (o ||= n[e.toLowerCase()]) ? o : t && !this.absURIRE.exec(e) ? t + e : this.resolveAndNormalize(i, e);
	}
	parseURI(e) {
		return e;
	}
	process(t, n) {
		n ||= {};
		var r;
		t.nodeType === hu.DOCUMENT_NODE ? (t.baseURI && !n.baseURI && (n.baseURI = t.baseURI), r = t.baseURI, (t = t.documentElement).baseURI || (t.baseURI = r), this.setContext(t)) : t.parentNode.nodeType === hu.DOCUMENT_NODE && this.setContext(t);
		var i = [], a = function(e) {
			if ((!e || e === "about:blank") && n && n.baseURI) return n.baseURI;
			var t = e.indexOf("#");
			return t >= 0 && (e = e.substring(0, t)), n && n.baseURIMap && (e = n.baseURIMap(e)), e;
		};
		for (i.push({
			current: t,
			context: this.push(null, a(t.baseURI))
		}); i.length > 0;) {
			var o = i.shift();
			if (o.parent) {
				if (o.context.parent && o.context.parent.listMapping === o.listMapping) continue;
				for (let t in o.listMapping) {
					var s = o.listMapping[t];
					if (s.length === 0) this.addTriple(o.parent, o.subject, t, {
						type: e.objectURI,
						value: "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil"
					});
					else {
						var c = [];
						for (let e = 0; e < s.length; e++) c.push(this.newBlankNode());
						for (let t = 0; t < c.length; t++) this.addTriple(o.parent, c[t], "http://www.w3.org/1999/02/22-rdf-syntax-ns#first", s[t]), this.addTriple(o.parent, c[t], "http://www.w3.org/1999/02/22-rdf-syntax-ns#rest", {
							type: e.objectURI,
							value: t + 1 < c.length ? c[t + 1] : "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil"
						});
						this.addTriple(o.parent, o.subject, t, {
							type: e.objectURI,
							value: c[0]
						});
					}
				}
			} else {
				var l = o.current, u = o.context, d = !1, f = null, p = null, m = null, h = u.prefixes, g = !1, _ = [], v = u.listMapping, y = !u.parent, b = u.language, x = u.vocabulary;
				r = this.parseURI(a(l.baseURI)), l.item = null;
				var S = l.getAttributeNode("vocab");
				if (S) {
					let t = this.trim(S.value);
					if (t.length > 0) {
						x = t;
						var C = r.spec;
						this.addTriple(l, C, "http://www.w3.org/ns/rdfa#usesVocabulary", {
							type: e.objectURI,
							value: x
						});
					} else x = this.vocabulary;
				}
				for (var w = 0; w < l.attributes.length; w++) {
					var T = l.attributes[w];
					if (T.nodeName.charAt(0) === "x" && T.nodeName.indexOf("xmlns:") === 0) {
						g ||= (h = this.copyMappings(h), !0);
						var E = T.nodeName.substring(6), ee = e.trim(T.value);
						h[E] = this.options.base ? dt(ee, this.options.base) : ee;
					}
				}
				var te = l.getAttributeNode("prefix");
				te && (g ||= (h = this.copyMappings(h), !0), this.parsePrefixMappings(te.value, h));
				var ne = null;
				for (let e = 0; !ne && e < this.langAttributes.length; e++) ne = l.getAttributeNodeNS(this.langAttributes[e].namespaceURI, this.langAttributes[e].localName);
				if (ne) {
					let t = e.trim(ne.value);
					b = t.length > 0 ? t : null;
				}
				var D = l.getAttributeNode("rel"), O = l.getAttributeNode("rev"), re = l.getAttributeNode("typeof"), ie = l.getAttributeNode("property"), k = l.getAttributeNode("datatype"), A = this.inHTMLMode ? l.getAttributeNode("datetime") : null, j = l.getAttributeNode("content"), ae = l.getAttributeNode("about"), oe = l.getAttributeNode("src"), M = l.getAttributeNode("resource"), N = l.getAttributeNode("href"), se = l.getAttributeNode("inlist"), P = [], ce, F;
				if (D) {
					F = this.tokenize(D.value);
					for (let e = 0; e < F.length; e++) (ce = this.parsePredicate(F[e], x, u.terms, h, r, this.inHTMLMode && ie !== null)) && P.push(ce);
				}
				var le = [];
				if (O) {
					F = this.tokenize(O.value);
					for (let e = 0; e < F.length; e++) (ce = this.parsePredicate(F[e], x, u.terms, h, r, this.inHTMLMode && ie)) && le.push(ce);
				}
				if (this.inHTMLMode && (D || O) && ie && (P.length === 0 && (D = null), le.length === 0 && (O = null)), D || O ? (ae && (f = this.parseSafeCURIEOrCURIEOrURI(ae.value, h, r)), re && (m = f), f || (l.parentNode.nodeType === hu.DOCUMENT_NODE ? f = a(l.baseURI) : u.parentObject && (f = a(l.parentNode.baseURI) === u.parentObject ? a(l.baseURI) : u.parentObject)), M && (p = this.parseSafeCURIEOrCURIEOrURI(M.value, h, r)), p || (N ? p = this.resolveAndNormalize(r, encodeURI(N.value)) : oe ? p = this.resolveAndNormalize(r, encodeURI(oe.value)) : re && !ae && (!this.inXHTMLMode || l.localName !== "head" && l.localName !== "body") && (p = this.newBlankNode())), re && !ae && this.inXHTMLMode && (l.localName === "head" || l.localName === "body") ? m = f : re && !ae && (m = p)) : ie && !j && !k ? (ae && (f = this.parseSafeCURIEOrCURIEOrURI(ae.value, h, r), re && (m = f)), !f && l.parentNode.nodeType === hu.DOCUMENT_NODE ? (f = a(l.baseURI), re && (m = f)) : !f && u.parentObject && (f = a(l.parentNode.baseURI) === u.parentObject ? a(l.baseURI) : u.parentObject), re && !m && (M && (m = this.parseSafeCURIEOrCURIEOrURI(M.value, h, r)), !m && N && (m = this.resolveAndNormalize(r, encodeURI(N.value))), !m && oe && (m = this.resolveAndNormalize(r, encodeURI(oe.value))), m || !this.inXHTMLMode && !this.inHTMLMode || l.localName !== "head" && l.localName !== "body" || (m = f), p = m ||= this.newBlankNode())) : (ae && (f = this.parseSafeCURIEOrCURIEOrURI(ae.value, h, r)), !f && M && (f = this.parseSafeCURIEOrCURIEOrURI(M.value, h, r)), !f && N && (f = this.resolveAndNormalize(r, encodeURI(N.value))), !f && oe && (f = this.resolveAndNormalize(r, encodeURI(oe.value))), f || (l.parentNode.nodeType === hu.DOCUMENT_NODE ? f = a(l.baseURI) : (this.inXHTMLMode || this.inHTMLMode) && (l.localName === "head" || l.localName === "body") ? f = a(l.parentNode.baseURI) === u.parentObject ? a(l.baseURI) : u.parentObject : re ? f = this.newBlankNode() : u.parentObject && (f = a(l.parentNode.baseURI) === u.parentObject ? a(l.baseURI) : u.parentObject, ie || (d = !0))), re && (m = f)), f && (ae || M || m)) {
					var ue = f;
					re && !ae && !M && p && (ue = p), this.newSubjectOrigin(l, ue);
				}
				if (m) {
					F = this.tokenize(re.value);
					for (let t = 0; t < F.length; t++) {
						var I = this.parseTermOrCURIEOrAbsURI(F[t], x, u.terms, h, r);
						I && this.addTriple(l, m, e.typeURI, {
							type: e.objectURI,
							value: I
						});
					}
				}
				if (f && f !== u.parentObject && (v = {}, y = !0), p) {
					if (D && se) for (let t = 0; t < P.length; t++) {
						let n = v[P[t]];
						n || (n = [], v[P[t]] = n), n.push({
							type: e.objectURI,
							value: p
						});
					}
					else if (D) for (let t = 0; t < P.length; t++) this.addTriple(l, f, P[t], {
						type: e.objectURI,
						value: p
					});
					if (O) for (let t = 0; t < le.length; t++) this.addTriple(l, p, le[t], {
						type: e.objectURI,
						value: f
					});
				} else {
					if (f && !p && (D || O) && (p = this.newBlankNode()), D && se) for (let e = 0; e < P.length; e++) {
						let t = v[P[e]];
						t || (t = [], v[ce] = t), _.push({
							predicate: P[e],
							list: t
						});
					}
					else if (D) for (let e = 0; e < P.length; e++) _.push({
						predicate: P[e],
						forward: !0
					});
					if (O) for (let e = 0; e < le.length; e++) _.push({
						predicate: le[e],
						forward: !1
					});
				}
				if (ie) {
					var L = null, de = null;
					k ? (L = k.value === "" ? e.PlainLiteralURI : this.parseTermOrCURIEOrAbsURI(k.value, x, u.terms, h, r), de = A && !j ? A.value : L === e.XMLLiteralURI || L === e.HTMLLiteralURI ? null : j ? j.value : l.textContent) : j ? (L = e.PlainLiteralURI, de = j.value) : A ? (de = A.value, L = e.deriveDateTimeType(de), L ||= e.PlainLiteralURI) : !D && !O && (M && (de = this.parseSafeCURIEOrCURIEOrURI(M.value, h, r)), !de && N ? de = this.resolveAndNormalize(r, encodeURI(N.value)) : !de && oe && (de = this.resolveAndNormalize(r, encodeURI(oe.value))), de && (L = e.objectURI)), L || (re && !ae ? (L = e.objectURI, de = m) : (de = l.textContent, this.inHTMLMode && l.localName === "time" && (L = e.deriveDateTimeType(de)), L ||= e.PlainLiteralURI)), F = this.tokenize(ie.value);
					for (let t = 0; t < F.length; t++) {
						let n = this.parsePredicate(F[t], x, u.terms, h, r);
						if (n) {
							if (se) {
								let t = v[n];
								t || (t = [], v[n] = t), t.push(L === e.XMLLiteralURI || L === e.HTMLLiteralURI ? {
									type: L,
									value: l.childNodes
								} : {
									type: L || e.PlainLiteralURI,
									value: de,
									language: b
								});
							} else L === e.XMLLiteralURI || L === e.HTMLLiteralURI ? this.addTriple(l, f, n, {
								type: L,
								value: l.childNodes
							}) : this.addTriple(l, f, n, {
								type: L || e.PlainLiteralURI,
								value: de,
								language: b
							});
						}
					}
				}
				if (f && !d) for (let t = 0; t < u.incomplete.length; t++) u.incomplete[t].list ? u.incomplete[t].list.push({
					type: e.objectURI,
					value: f
				}) : u.incomplete[t].forward ? this.addTriple(l, u.subject, u.incomplete[t].predicate, {
					type: e.objectURI,
					value: f
				}) : this.addTriple(l, f, u.incomplete[t].predicate, {
					type: e.objectURI,
					value: u.subject
				});
				var R = null, fe = f;
				d ? (R = this.push(u, u.subject), R.parentObject = a(l.parentNode.baseURI) === u.parentObject ? a(l.baseURI) : u.parentObject, R.incomplete = u.incomplete, R.language = b, R.prefixes = h) : (R = this.push(u, f), R.parentObject = p || f || u.subject, R.prefixes = h, R.incomplete = _, p && (fe = p, v = {}, y = !0), R.listMapping = v, R.language = b), R.vocabulary = x, y && i.unshift({
					parent: l,
					context: u,
					subject: fe,
					listMapping: v
				});
				for (var pe = l.lastChild; pe; pe = pe.previousSibling) pe.nodeType === hu.ELEMENT_NODE && i.unshift({
					current: pe,
					context: R
				});
			}
		}
		this.inHTMLMode && this.copyProperties();
		for (let e = 0; e < this.finishedHandlers.length; e++) this.finishedHandlers[e](t);
	}
	push(e, t) {
		return {
			parent: e,
			subject: t || (e ? e.subject : null),
			parentObject: null,
			incomplete: [],
			listMapping: e ? e.listMapping : {},
			language: e ? e.language : this.language,
			prefixes: e ? e.prefixes : this.target.graph.prefixes,
			terms: e ? e.terms : this.target.graph.terms,
			vocabulary: e ? e.vocabulary : this.vocabulary
		};
	}
	resolveAndNormalize(e, t) {
		return dt(t, e);
	}
	setContext(e) {
		e.localName === "html" && e.getAttribute("version") === "XHTML+RDFa 1.1" ? this.setXHTMLContext() : e.localName === "html" || e.namespaceURI === "http://www.w3.org/1999/xhtml" ? typeof document < "u" && document.doctype ? document.doctype.publicId === "-//W3C//DTD XHTML+RDFa 1.0//EN" && document.doctype.systemId === "http://www.w3.org/MarkUp/DTD/xhtml-rdfa-1.dtd" ? (console.log("WARNING: RDF 1.0 is not supported.  Defaulting to HTML5 mode."), this.setHTMLContext()) : document.doctype.publicId === "-//W3C//DTD XHTML+RDFa 1.1//EN" && document.doctype.systemId === "http://www.w3.org/MarkUp/DTD/xhtml-rdfa-2.dtd" ? this.setXHTMLContext() : this.setHTMLContext() : this.setHTMLContext() : this.setXMLContext();
	}
	setHTMLContext() {
		this.setInitialContext(), this.langAttributes = [{
			namespaceURI: "http://www.w3.org/XML/1998/namespace",
			localName: "lang"
		}, {
			namespaceURI: null,
			localName: "lang"
		}], this.inXHTMLMode = !1, this.inHTMLMode = !0;
	}
	setInitialContext() {
		this.vocabulary = null, this.langAttributes = [{
			namespaceURI: "http://www.w3.org/XML/1998/namespace",
			localName: "lang"
		}];
	}
	setXHTMLContext() {
		this.setInitialContext(), this.inXHTMLMode = !0, this.inHTMLMode = !1, this.langAttributes = [{
			namespaceURI: "http://www.w3.org/XML/1998/namespace",
			localName: "lang"
		}, {
			namespaceURI: null,
			localName: "lang"
		}], this.target.graph.terms.alternate = "http://www.w3.org/1999/xhtml/vocab#alternate", this.target.graph.terms.appendix = "http://www.w3.org/1999/xhtml/vocab#appendix", this.target.graph.terms.bookmark = "http://www.w3.org/1999/xhtml/vocab#bookmark", this.target.graph.terms.cite = "http://www.w3.org/1999/xhtml/vocab#cite", this.target.graph.terms.chapter = "http://www.w3.org/1999/xhtml/vocab#chapter", this.target.graph.terms.contents = "http://www.w3.org/1999/xhtml/vocab#contents", this.target.graph.terms.copyright = "http://www.w3.org/1999/xhtml/vocab#copyright", this.target.graph.terms.first = "http://www.w3.org/1999/xhtml/vocab#first", this.target.graph.terms.glossary = "http://www.w3.org/1999/xhtml/vocab#glossary", this.target.graph.terms.help = "http://www.w3.org/1999/xhtml/vocab#help", this.target.graph.terms.icon = "http://www.w3.org/1999/xhtml/vocab#icon", this.target.graph.terms.index = "http://www.w3.org/1999/xhtml/vocab#index", this.target.graph.terms.last = "http://www.w3.org/1999/xhtml/vocab#last", this.target.graph.terms.license = "http://www.w3.org/1999/xhtml/vocab#license", this.target.graph.terms.meta = "http://www.w3.org/1999/xhtml/vocab#meta", this.target.graph.terms.next = "http://www.w3.org/1999/xhtml/vocab#next", this.target.graph.terms.prev = "http://www.w3.org/1999/xhtml/vocab#prev", this.target.graph.terms.previous = "http://www.w3.org/1999/xhtml/vocab#previous", this.target.graph.terms.section = "http://www.w3.org/1999/xhtml/vocab#section", this.target.graph.terms.stylesheet = "http://www.w3.org/1999/xhtml/vocab#stylesheet", this.target.graph.terms.subsection = "http://www.w3.org/1999/xhtml/vocab#subsection", this.target.graph.terms.start = "http://www.w3.org/1999/xhtml/vocab#start", this.target.graph.terms.top = "http://www.w3.org/1999/xhtml/vocab#top", this.target.graph.terms.up = "http://www.w3.org/1999/xhtml/vocab#up", this.target.graph.terms.p3pv1 = "http://www.w3.org/1999/xhtml/vocab#p3pv1", this.target.graph.terms.related = "http://www.w3.org/1999/xhtml/vocab#related", this.target.graph.terms.role = "http://www.w3.org/1999/xhtml/vocab#role", this.target.graph.terms.transformation = "http://www.w3.org/1999/xhtml/vocab#transformation";
	}
	setXMLContext() {
		this.setInitialContext(), this.inXHTMLMode = !1, this.inHTMLMode = !1;
	}
	tokenize(e) {
		return this.trim(e).split(/\s+/);
	}
	static tokenize(e) {
		return this.trim(e).split(/\s+/);
	}
	toRDFNodeObject(t) {
		if (t !== void 0) {
			if (typeof t == "string") return t.substring(0, 2) === "_:" ? (this.blankNodes[t.substring(2)] === void 0 && (this.blankNodes[t.substring(2)] = new A(t.substring(2))), this.blankNodes[t.substring(2)]) : _t.namedNode(t);
			switch (t.type) {
				case e.objectURI: return t.value.substring(0, 2) === "_:" ? (this.blankNodes[t.value.substring(2)] === void 0 && (this.blankNodes[t.value.substring(2)] = new A(t.value.substring(2))), this.blankNodes[t.value.substring(2)]) : _t.namedNode(t.value);
				case e.PlainLiteralURI: return new he(t.value, t.language || "");
				case e.XMLLiteralURI:
				case e.HTMLLiteralURI:
					var n = "";
					return Object.keys(t.value).forEach((e) => {
						n += nr(t.value[e], this.htmlOptions);
					}), new he(n, "", new z(t.type));
				default: return new he(t.value, "", new z(t.type));
			}
		}
	}
	trim(e) {
		return e.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
	}
	static trim(e) {
		return e.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
	}
};
gu.XMLLiteralURI = "http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral", gu.HTMLLiteralURI = "http://www.w3.org/1999/02/22-rdf-syntax-ns#HTML", gu.PlainLiteralURI = "http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral", gu.objectURI = "http://www.w3.org/1999/02/22-rdf-syntax-ns#object", gu.typeURI = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", gu.nameChar = "[-A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�က0-F.0-9·̀-ͯ‿-⁀]", gu.nameStartChar = "[A-Za-zÀ-ÖØ-öø-ÿĀ-ıĴ-ľŁ-ňŊ-žƀ-ǃǍ-ǰǴ-ǵǺ-ȗɐ-ʨʻ-ˁΆΈ-ΊΌΎ-ΡΣ-ώϐ-ϖϚϜϞϠϢ-ϳЁ-ЌЎ-яё-ќў-ҁҐ-ӄӇ-ӈӋ-ӌӐ-ӫӮ-ӵӸ-ӹԱ-Ֆՙա-ֆא-תװ-ײء-غف-يٱ-ڷں-ھۀ-ێې-ۓەۥ-ۦअ-हऽक़-ॡঅ-ঌএ-ঐও-নপ-রলশ-হড়-ঢ়য়-ৡৰ-ৱਅ-ਊਏ-ਐਓ-ਨਪ-ਰਲ-ਲ਼ਵ-ਸ਼ਸ-ਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઋઍએ-ઑઓ-નપ-રલ-ળવ-હઽૠଅ-ଌଏ-ଐଓ-ନପ-ରଲ-ଳଶ-ହଽଡ଼-ଢ଼ୟ-ୡஅ-ஊஎ-ஐஒ-கங-சஜஞ-டண-தந-பம-வஷ-ஹఅ-ఌఎ-ఐఒ-నప-ళవ-హౠ-ౡಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹೞೠ-ೡഅ-ഌഎ-ഐഒ-നപ-ഹൠ-ൡก-ฮะา-ำเ-ๅກ-ຂຄງ-ຈຊຍດ-ທນ-ຟມ-ຣລວສ-ຫອ-ຮະາ-ຳຽເ-ໄཀ-ཇཉ-ཀྵႠ-Ⴥა-ჶᄀᄂ-ᄃᄅ-ᄇᄉᄋ-ᄌᄎ-ᄒᄼᄾᅀᅌᅎᅐᅔ-ᅕᅙᅟ-ᅡᅣᅥᅧᅩᅭ-ᅮᅲ-ᅳᅵᆞᆨᆫᆮ-ᆯᆷ-ᆸᆺᆼ-ᇂᇫᇰᇹḀ-ẛẠ-ỹἀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼΩK-Å℮ↀ-ↂぁ-ゔァ-ヺㄅ-ㄬ가-힣一-龥〇〡-〩_]", gu.NCNAME = RegExp("^" + gu.nameStartChar + gu.nameChar + "*$"), gu.dateTimeTypes = [
	{
		pattern: /-?P(?:[0-9]+Y)?(?:[0-9]+M)?(?:[0-9]+D)?(?:T(?:[0-9]+H)?(?:[0-9]+M)?(?:[0-9]+(?:\.[0-9]+)?S)?)?/,
		type: "http://www.w3.org/2001/XMLSchema#duration"
	},
	{
		pattern: /-?(?:[1-9][0-9][0-9][0-9]|0[1-9][0-9][0-9]|00[1-9][0-9]|000[1-9])-[0-9][0-9]-[0-9][0-9]T(?:[0-1][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9](?:\.[0-9]+)?(?:Z|[+\-][0-9][0-9]:[0-9][0-9])?/,
		type: "http://www.w3.org/2001/XMLSchema#dateTime"
	},
	{
		pattern: /-?(?:[1-9][0-9][0-9][0-9]|0[1-9][0-9][0-9]|00[1-9][0-9]|000[1-9])-[0-9][0-9]-[0-9][0-9](?:Z|[+\-][0-9][0-9]:[0-9][0-9])?/,
		type: "http://www.w3.org/2001/XMLSchema#date"
	},
	{
		pattern: /(?:[0-1][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9](?:\.[0-9]+)?(?:Z|[+\-][0-9][0-9]:[0-9][0-9])?/,
		type: "http://www.w3.org/2001/XMLSchema#time"
	},
	{
		pattern: /-?(?:[1-9][0-9][0-9][0-9]|0[1-9][0-9][0-9]|00[1-9][0-9]|000[1-9])-[0-9][0-9]/,
		type: "http://www.w3.org/2001/XMLSchema#gYearMonth"
	},
	{
		pattern: /-?[1-9][0-9][0-9][0-9]|0[1-9][0-9][0-9]|00[1-9][0-9]|000[1-9]/,
		type: "http://www.w3.org/2001/XMLSchema#gYear"
	}
];
var _u = gu.parseRDFaDOM, 
// node_modules/rdflib/esm/rdfxmlparser.js
ed = class e {
	constructor(e) {
		this.store = e, this.bnodes = {}, this.why = null, this.reify = !1;
	}
	frameFactory(t, n, r) {
		return {
			NODE: 1,
			ARC: 2,
			parent: n,
			parser: t,
			store: t.store,
			element: r,
			lastChild: 0,
			base: null,
			lang: null,
			node: null,
			nodeType: null,
			listIndex: 1,
			rdfid: null,
			datatype: null,
			collection: !1,
			terminateFrame: function() {
				this.collection && this.node.close();
			},
			addSymbol: function(e, t) {
				t = dt(t, this.base), this.node = this.store.sym(t), this.nodeType = e;
			},
			loadTriple: function() {
				if (this.parent.parent.collection ? this.parent.parent.node.append(this.node) : this.store.add(this.parent.parent.node, this.parent.node, this.node, this.parser.why), this.parent.rdfid != null) {
					var t = this.store.sym(dt("#" + this.parent.rdfid, this.base));
					this.store.add(t, this.store.sym(e.ns.RDF + "type"), this.store.sym(e.ns.RDF + "Statement"), this.parser.why), this.store.add(t, this.store.sym(e.ns.RDF + "subject"), this.parent.parent.node, this.parser.why), this.store.add(t, this.store.sym(e.ns.RDF + "predicate"), this.parent.node, this.parser.why), this.store.add(t, this.store.sym(e.ns.RDF + "object"), this.node, this.parser.why);
				}
			},
			isTripleToLoad: function() {
				return this.parent != null && this.parent.parent != null && this.nodeType === this.NODE && this.parent.nodeType === this.ARC && this.parent.parent.nodeType === this.NODE;
			},
			addNode: function(e) {
				this.addSymbol(this.NODE, e), this.isTripleToLoad() && this.loadTriple();
			},
			addCollection: function() {
				this.nodeType = this.NODE, this.node = this.store.collection(), this.collection = !0, this.isTripleToLoad() && this.loadTriple();
			},
			addCollectionArc: function() {
				this.nodeType = this.ARC;
			},
			addBNode: function(e) {
				this.node = e == null ? this.store.bnode() : this.parser.bnodes[e] == null ? this.parser.bnodes[e] = this.store.bnode() : this.parser.bnodes[e], this.nodeType = this.NODE, this.isTripleToLoad() && this.loadTriple();
			},
			addArc: function(t) {
				t === e.ns.RDF + "li" && (t = e.ns.RDF + "_" + this.parent.listIndex, this.parent.listIndex++), this.addSymbol(this.ARC, t);
			},
			addLiteral: function(t) {
				this.node = this.parent.datatype && this.parent.datatype !== e.ns.RDF + "langString" ? this.store.literal(t, this.store.sym(this.parent.datatype)) : this.store.literal(t, this.lang), this.nodeType = this.NODE, this.isTripleToLoad() && this.loadTriple();
			}
		};
	}
	getAttributeNodeNS(e, t, n) {
		var r = null;
		if (e.getAttributeNodeNS) r = e.getAttributeNodeNS(t, n);
		else for (var i = e.attributes, a, o, s = 0; s < i.length; ++s) if ((a = i[s]).namespaceURI === t && (a.prefix ? a.prefix + ":" + n : n) === a.nodeName) {
			r = a;
			break;
		}
		return r;
	}
	parse(t, n, r) {
		var i = t.childNodes;
		this.cleanParser();
		var a;
		if (t.nodeType === e.nodeType.DOCUMENT) {
			for (var o = 0; o < i.length; o++) if (i[o].nodeType === e.nodeType.ELEMENT) {
				a = i[o];
				break;
			}
		} else if (t.nodeType === e.nodeType.ELEMENT) a = t;
		else throw Error("RDFParser: can't find root in " + n + ". Halting. ");
		this.why = r;
		var s = this.frameFactory(this);
		return this.base = n, s.base = n, s.lang = null, this.parseDOM(this.buildFrame(s, a)), !0;
	}
	parseDOM(t) {
		for (var n, r = function(e) {
			var t = "";
			if (e.namespaceURI == null) throw Error("RDF/XML syntax error: No namespace for " + e.localName + " in " + this.base);
			return e.namespaceURI && (t += e.namespaceURI), e.localName ? t += e.localName : e.nodeName && (e.nodeName.indexOf(":") >= 0 ? t += e.nodeName.split(":")[1] : t += e.nodeName), t;
		}.bind(this), i = !0; t.parent;) {
			var a = t.element, o = a.attributes;
			if (a.nodeType === e.nodeType.TEXT || a.nodeType === e.nodeType.CDATA_SECTION) t.parent.nodeType === t.NODE && (t.addArc(e.ns.RDF + "value"), t = this.buildFrame(t)), t.addLiteral(a.nodeValue);
			else if (r(a) !== e.ns.RDF + "RDF") {
				if (t.parent && t.parent.collection && (t.addCollectionArc(), t = this.buildFrame(t, t.element), t.parent.element = null), !t.parent || !t.parent.nodeType || t.parent.nodeType === t.ARC) {
					var s = this.getAttributeNodeNS(a, e.ns.RDF, "about");
					if (n = this.getAttributeNodeNS(a, e.ns.RDF, "ID"), s && n) throw Error("RDFParser: " + a.nodeName + " has both rdf:id and rdf:about. Halting. Only one of these properties may be specified on a node.");
					if (!s && n) t.addNode("#" + n.nodeValue), a.removeAttributeNode(n);
					else if (s == null && n == null) {
						var c = this.getAttributeNodeNS(a, e.ns.RDF, "nodeID");
						c ? (t.addBNode(c.nodeValue), a.removeAttributeNode(c)) : t.addBNode();
					} else t.addNode(s.nodeValue), a.removeAttributeNode(s);
					var l = this.getAttributeNodeNS(a, e.ns.RDF, "type");
					e.ns.RDF + "Description" !== r(a) && (l = { nodeValue: r(a) }), l != null && (this.store.add(t.node, this.store.sym(e.ns.RDF + "type"), this.store.sym(dt(l.nodeValue, t.base)), this.why), l.nodeName && a.removeAttributeNode(l));
					for (var u = o.length - 1; u >= 0; u--) this.store.add(t.node, this.store.sym(r(o[u])), this.store.literal(o[u].nodeValue, t.lang), this.why);
				} else {
					t.addArc(r(a)), this.reify && (n = this.getAttributeNodeNS(a, e.ns.RDF, "ID")) && (t.rdfid = n.nodeValue, a.removeAttributeNode(n));
					var d = this.getAttributeNodeNS(a, e.ns.RDF, "parseType"), f = this.getAttributeNodeNS(a, e.ns.RDF, "datatype");
					if (f && (t.datatype = f.nodeValue, a.removeAttributeNode(f)), d) {
						var p = d.nodeValue;
						p === "Literal" ? (t.datatype = e.ns.RDF + "XMLLiteral", (t = this.buildFrame(t)).addLiteral(a.innerHTML || a.childNodes), i = !1) : p === "Resource" ? (t = this.buildFrame(t, t.element), t.parent.element = null, t.addBNode()) : p === "Collection" && (t = this.buildFrame(t, t.element), t.parent.element = null, t.addCollection()), a.removeAttributeNode(d);
					}
					if (o.length !== 0) {
						var m = this.getAttributeNodeNS(a, e.ns.RDF, "resource"), h = this.getAttributeNodeNS(a, e.ns.RDF, "nodeID");
						t = this.buildFrame(t), m ? (t.addNode(m.nodeValue), a.removeAttributeNode(m)) : h ? (t.addBNode(h.nodeValue), a.removeAttributeNode(h)) : t.addBNode();
						for (var g = o.length - 1; g >= 0; g--) {
							var _ = this.buildFrame(t);
							_.addArc(r(o[g])), r(o[g]) === e.ns.RDF + "type" ? this.buildFrame(_).addNode(o[g].nodeValue) : this.buildFrame(_).addLiteral(o[g].nodeValue);
						}
					} else a.childNodes.length === 0 && this.buildFrame(t).addLiteral("");
				}
			}
			for (a = t.element; t.parent;) {
				for (var v = t; a == null;) t = t.parent, a = t.element;
				var y = a.childNodes && a.childNodes[t.lastChild];
				if (!y || !i) {
					if (t.terminateFrame(), !(t = t.parent)) break;
					a = t.element, i = !0;
				} else if (y.nodeType !== e.nodeType.ELEMENT && y.nodeType !== e.nodeType.TEXT && y.nodeType !== e.nodeType.CDATA_SECTION || (y.nodeType === e.nodeType.TEXT || y.nodeType === e.nodeType.CDATA_SECTION) && a.childNodes.length !== 1) t.lastChild++;
				else {
					t.lastChild++, t = this.buildFrame(v, a.childNodes[t.lastChild - 1]);
					break;
				}
			}
		}
	}
	cleanParser() {
		this.bnodes = {}, this.why = null;
	}
	buildFrame(t, n) {
		var r = this.frameFactory(this, t, n);
		if (t && (r.base = t.base, r.lang = t.lang), !n || n.nodeType === e.nodeType.TEXT || n.nodeType === e.nodeType.CDATA_SECTION) return r;
		var i = n.attributes, a = n.getAttributeNode("xml:base");
		a != null && (r.base = a.nodeValue, n.removeAttribute("xml:base"));
		var o = n.getAttributeNode("xml:lang");
		o != null && (r.lang = o.nodeValue, n.removeAttribute("xml:lang"));
		for (var s = i.length - 1; s >= 0; s--) if (i[s].nodeName.substr(0, 3) === "xml") {
			if (i[s].name.slice(0, 6) === "xmlns:") {
				var c = i[s].nodeValue;
				this.base && (c = dt(c, this.base)), this.store.setPrefixForURI(i[s].name.slice(6), c);
			}
			n.removeAttributeNode(i[s]);
		}
		return r;
	}
};
p(ed, "ns", {
	RDF: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
	RDFS: "http://www.w3.org/2000/01/rdf-schema#"
}), p(ed, "nodeType", {
	ELEMENT: 1,
	ATTRIBUTE: 2,
	TEXT: 3,
	CDATA_SECTION: 4,
	ENTITY_REFERENCE: 5,
	ENTITY: 6,
	PROCESSING_INSTRUCTION: 7,
	COMMENT: 8,
	DOCUMENT: 9,
	DOCUMENT_TYPE: 10,
	DOCUMENT_FRAGMENT: 11,
	NOTATION: 12
});
// node_modules/rdflib/esm/patch-parser.js
function td(e, t, n) {
	var r, i, a, o = [
		"INSERT",
		"DELETE",
		"WHERE"
	], s = en("http://www.w3.org/ns/pim/patch#"), c = es(t, t, n, n, null, null, "", null), l = {}, u = function(e, t, n, r, i) {
		return "Line " + (t + 1) + " of <" + e + ">: Bad syntax:\n   " + i + "\n   at: \"" + n.slice(r, r + 30) + "\"";
	};
	r = 0;
	var d = t.sym(n + "#query");
	for (l.query = d;;) {
		if ((i = c.skipSpace(e, r)) < 0) return l;
		if (e[i] === ";") {
			if ((r = c.skipSpace(e, i + 1)) < 0) return l;
			i = r;
		}
		var f = !1;
		for (a = 0; a < o.length; a++) {
			var p = o[a];
			if (e.slice(i, i + p.length) === p) {
				if ((r = c.skipSpace(e, i + p.length)) < 0) throw u(c._thisDoc, c.lines, e, i + p.length, "found EOF, needed {...} after " + p);
				if ((p === "INSERT" || p === "DELETE") && e.slice(r, r + 4) === "DATA") {
					if ((i = c.skipSpace(e, r + 4)) < 0) throw u(c._thisDoc, c.lines, e, r + 4, "needed {...} after INSERT DATA " + p);
					r = i;
				}
				var m = [];
				if ((i = c.node(e, r, m)) < 0) throw u(c._thisDoc, c.lines, e, r, "bad syntax or EOF in {...} after " + p);
				l[p.toLowerCase()] = m[0], t.add(d, s(p.toLowerCase()), m[0]), f = !0, r = i;
			}
		}
		if (!f && e.slice(i, i + 7) === "@prefix") {
			if ((r = c.directive(e, i)) < 0) throw u(c._thisDoc, c.lines, e, r, "bad syntax or EOF after @prefix ");
			r = c.checkDot(e, r), f = !0;
		}
		if (!f) throw u(c._thisDoc, c.lines, e, i, "Unknown syntax at start of statememt: '" + e.slice(i).slice(0, 20) + "'");
	}
}
// node_modules/rdflib/esm/parse.js
function nd(e, t, n, r = "text/turtle", i) {
	r ||= "text/turtle", r = r.split(";")[0];
	try {
		if (r === "text/n3" || r === "text/turtle" || r === "application/n-triples") es(t, t, n, n, null, null, "", null).loadBuf(e), o();
		else if (r === "application/rdf+xml") new ed(t).parse(cr(e), n, t.sym(n)), o();
		else if (r === "application/xhtml+xml") _u(cr(e, { contentType: k }), t, n), o();
		else if (r === "text/html") _u(cr(e, { contentType: w }), t, n), o();
		else if (r === "application/sparql-update" || r === "application/sparql-update-single-match") td(e, t, n), o();
		else if (r === "application/ld+json") is(e, t, n).then(o).catch(s);
		else if (r === "application/n-quads" || r === "application/nquads") {
			var a = new du({ factory: ns });
			c(null, e);
		} else if (r === void 0) throw Error("contentType is undefined");
		else throw Error("Don't know how to parse " + r + " yet");
	} catch (e) {
		s(e);
	}
	nd.handled = {
		"text/n3": !0,
		"text/turtle": !0,
		"application/rdf+xml": !0,
		"application/xhtml+xml": !0,
		"text/html": !0,
		"application/sparql-update": !0,
		"application/sparql-update-single-match": !0,
		"application/ld+json": !0,
		"application/nquads": !0,
		"application/n-quads": !0,
		"application/n-triples": !0
	};
	function o() {
		i && i(null, t);
	}
	function s(e) {
		if (r !== "application/ld+json" || r !== "application/n-quads" || r !== "application/nquads") {
			if (i) i(e, t);
			else {
				let t = /* @__PURE__ */ Error("" + e + " while trying to parse <" + n + "> as " + r);
				throw t.cause = e, t;
			}
		}
	}
	function c(e, n) {
		e && i(e, t);
		try {
			a.parse(n, l);
		} catch (e) {
			i(e, t);
		}
	}
	function l(e, n) {
		n ? t.add(n.subject, n.predicate, n.object, n.graph) : i(e, t);
	}
}
// node_modules/rdflib/esm/fetcher.js
var rd = /* @__PURE__ */ l((/* @__PURE__ */ e(((e, t) => {
	var n = typeof globalThis < "u" && globalThis || typeof self < "u" && self || typeof global < "u" && global, r = (function() {
		function e() {
			this.fetch = !1, this.DOMException = n.DOMException;
		}
		return e.prototype = n, new e();
	})();
	{
		let e = r;
		(function(t) {
			var n = e !== void 0 && e || typeof self < "u" && self || typeof global < "u" && global || {}, r = {
				searchParams: "URLSearchParams" in n,
				iterable: "Symbol" in n && "iterator" in Symbol,
				blob: "FileReader" in n && "Blob" in n && (function() {
					try {
						return new Blob(), !0;
					} catch {
						return !1;
					}
				})(),
				formData: "FormData" in n,
				arrayBuffer: "ArrayBuffer" in n
			};
			if (r.arrayBuffer) var i = [
				"[object Int8Array]",
				"[object Uint8Array]",
				"[object Uint8ClampedArray]",
				"[object Int16Array]",
				"[object Uint16Array]",
				"[object Int32Array]",
				"[object Uint32Array]",
				"[object Float32Array]",
				"[object Float64Array]"
			], a = ArrayBuffer.isView || function(e) {
				return e && i.indexOf(Object.prototype.toString.call(e)) > -1;
			};
			function o(e) {
				if (typeof e != "string" && (e = String(e)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(e) || e === "") throw TypeError("Invalid character in header field name: \"" + e + "\"");
				return e.toLowerCase();
			}
			function s(e) {
				return typeof e != "string" && (e = String(e)), e;
			}
			function c(e) {
				var t = { next: function() {
					var t = e.shift();
					return {
						done: t === void 0,
						value: t
					};
				} };
				return r.iterable && (t[Symbol.iterator] = function() {
					return t;
				}), t;
			}
			function l(e) {
				this.map = {}, e instanceof l ? e.forEach(function(e, t) {
					this.append(t, e);
				}, this) : Array.isArray(e) ? e.forEach(function(e) {
					if (e.length != 2) throw TypeError("Headers constructor: expected name/value pair to be length 2, found" + e.length);
					this.append(e[0], e[1]);
				}, this) : e && Object.getOwnPropertyNames(e).forEach(function(t) {
					this.append(t, e[t]);
				}, this);
			}
			l.prototype.append = function(e, t) {
				e = o(e), t = s(t);
				var n = this.map[e];
				this.map[e] = n ? n + ", " + t : t;
			}, l.prototype.delete = function(e) {
				delete this.map[o(e)];
			}, l.prototype.get = function(e) {
				return e = o(e), this.has(e) ? this.map[e] : null;
			}, l.prototype.has = function(e) {
				return this.map.hasOwnProperty(o(e));
			}, l.prototype.set = function(e, t) {
				this.map[o(e)] = s(t);
			}, l.prototype.forEach = function(e, t) {
				for (var n in this.map) this.map.hasOwnProperty(n) && e.call(t, this.map[n], n, this);
			}, l.prototype.keys = function() {
				var e = [];
				return this.forEach(function(t, n) {
					e.push(n);
				}), c(e);
			}, l.prototype.values = function() {
				var e = [];
				return this.forEach(function(t) {
					e.push(t);
				}), c(e);
			}, l.prototype.entries = function() {
				var e = [];
				return this.forEach(function(t, n) {
					e.push([n, t]);
				}), c(e);
			}, r.iterable && (l.prototype[Symbol.iterator] = l.prototype.entries);
			function u(e) {
				if (!e._noBody) {
					if (e.bodyUsed) return Promise.reject(/* @__PURE__ */ TypeError("Already read"));
					e.bodyUsed = !0;
				}
			}
			function d(e) {
				return new Promise(function(t, n) {
					e.onload = function() {
						t(e.result);
					}, e.onerror = function() {
						n(e.error);
					};
				});
			}
			function f(e) {
				var t = new FileReader(), n = d(t);
				return t.readAsArrayBuffer(e), n;
			}
			function p(e) {
				if (e.slice) return e.slice(0);
				var t = new Uint8Array(e.byteLength);
				return t.set(new Uint8Array(e)), t.buffer;
			}
			function m() {
				return this.bodyUsed = !1, this._initBody = function(e) {
					var t;
					this.bodyUsed = this.bodyUsed, this._bodyInit = e, e ? typeof e == "string" ? this._bodyText = e : r.blob && Blob.prototype.isPrototypeOf(e) ? this._bodyBlob = e : r.formData && FormData.prototype.isPrototypeOf(e) ? this._bodyFormData = e : r.searchParams && URLSearchParams.prototype.isPrototypeOf(e) ? this._bodyText = e.toString() : r.arrayBuffer && r.blob && (t = e) && DataView.prototype.isPrototypeOf(t) ? (this._bodyArrayBuffer = p(e.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(e) || a(e)) ? this._bodyArrayBuffer = p(e) : this._bodyText = e = Object.prototype.toString.call(e) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof e == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(e) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
				}, r.blob && (this.blob = function() {
					var e = u(this);
					if (e) return e;
					if (this._bodyBlob) return Promise.resolve(this._bodyBlob);
					if (this._bodyArrayBuffer) return Promise.resolve(new Blob([this._bodyArrayBuffer]));
					if (this._bodyFormData) throw Error("could not read FormData body as blob");
					return Promise.resolve(new Blob([this._bodyText]));
				}), this.arrayBuffer = function() {
					if (this._bodyArrayBuffer) return u(this) || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength)) : Promise.resolve(this._bodyArrayBuffer));
					if (r.blob) return this.blob().then(f);
					throw Error("could not read as ArrayBuffer");
				}, this.text = function() {
					var e = u(this);
					if (e) return e;
					if (this._bodyBlob) return function(e) {
						var t = new FileReader(), n = d(t), r = /charset=([A-Za-z0-9_-]+)/.exec(e.type), i = r ? r[1] : "utf-8";
						return t.readAsText(e, i), n;
					}(this._bodyBlob);
					if (this._bodyArrayBuffer) return Promise.resolve(function(e) {
						for (var t = new Uint8Array(e), n = Array(t.length), r = 0; r < t.length; r++) n[r] = String.fromCharCode(t[r]);
						return n.join("");
					}(this._bodyArrayBuffer));
					if (this._bodyFormData) throw Error("could not read FormData body as text");
					return Promise.resolve(this._bodyText);
				}, r.formData && (this.formData = function() {
					return this.text().then(_);
				}), this.json = function() {
					return this.text().then(JSON.parse);
				}, this;
			}
			var h = [
				"CONNECT",
				"DELETE",
				"GET",
				"HEAD",
				"OPTIONS",
				"PATCH",
				"POST",
				"PUT",
				"TRACE"
			];
			function g(e, t) {
				if (!(this instanceof g)) throw TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
				t ||= {};
				var r = t.body;
				if (e instanceof g) {
					if (e.bodyUsed) throw TypeError("Already read");
					this.url = e.url, this.credentials = e.credentials, t.headers || (this.headers = new l(e.headers)), this.method = e.method, this.mode = e.mode, this.signal = e.signal, !r && e._bodyInit != null && (r = e._bodyInit, e.bodyUsed = !0);
				} else this.url = String(e);
				if (this.credentials = t.credentials || this.credentials || "same-origin", (t.headers || !this.headers) && (this.headers = new l(t.headers)), this.method = function(e) {
					var t = e.toUpperCase();
					return h.indexOf(t) > -1 ? t : e;
				}(t.method || this.method || "GET"), this.mode = t.mode || this.mode || null, this.signal = t.signal || this.signal || function() {
					if ("AbortController" in n) return new AbortController().signal;
				}(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && r) throw TypeError("Body not allowed for GET or HEAD requests");
				if (this._initBody(r), (this.method === "GET" || this.method === "HEAD") && (t.cache === "no-store" || t.cache === "no-cache")) {
					var i = /([?&])_=[^&]*/;
					if (i.test(this.url)) this.url = this.url.replace(i, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
					else {
						var a = /\?/;
						this.url += (a.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
					}
				}
			}
			function _(e) {
				var t = new FormData();
				return e.trim().split("&").forEach(function(e) {
					if (e) {
						var n = e.split("="), r = n.shift().replace(/\+/g, " "), i = n.join("=").replace(/\+/g, " ");
						t.append(decodeURIComponent(r), decodeURIComponent(i));
					}
				}), t;
			}
			function v(e, t) {
				if (!(this instanceof v)) throw TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
				if (t ||= {}, this.type = "default", this.status = t.status === void 0 ? 200 : t.status, this.status < 200 || this.status > 599) throw RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
				this.ok = this.status >= 200 && this.status < 300, this.statusText = t.statusText === void 0 ? "" : "" + t.statusText, this.headers = new l(t.headers), this.url = t.url || "", this._initBody(e);
			}
			g.prototype.clone = function() {
				return new g(this, { body: this._bodyInit });
			}, m.call(g.prototype), m.call(v.prototype), v.prototype.clone = function() {
				return new v(this._bodyInit, {
					status: this.status,
					statusText: this.statusText,
					headers: new l(this.headers),
					url: this.url
				});
			}, v.error = function() {
				var e = new v(null, {
					status: 200,
					statusText: ""
				});
				return e.ok = !1, e.status = 0, e.type = "error", e;
			};
			var y = [
				301,
				302,
				303,
				307,
				308
			];
			v.redirect = function(e, t) {
				if (y.indexOf(t) === -1) throw RangeError("Invalid status code");
				return new v(null, {
					status: t,
					headers: { location: e }
				});
			}, t.DOMException = n.DOMException;
			try {
				new t.DOMException();
			} catch {
				t.DOMException = function(e, t) {
					this.message = e, this.name = t;
					var n = Error(e);
					this.stack = n.stack;
				}, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
			}
			function b(e, i) {
				return new Promise(function(a, c) {
					var u = new g(e, i);
					if (u.signal && u.signal.aborted) return c(new t.DOMException("Aborted", "AbortError"));
					var d = new XMLHttpRequest();
					function f() {
						d.abort();
					}
					if (d.onload = function() {
						var e = {
							statusText: d.statusText,
							headers: function(e) {
								var t = new l();
								return e.replace(/\r?\n[\t ]+/g, " ").split("\r").map(function(e) {
									return e.indexOf("\n") === 0 ? e.substr(1, e.length) : e;
								}).forEach(function(e) {
									var n = e.split(":"), r = n.shift().trim();
									if (r) {
										var i = n.join(":").trim();
										try {
											t.append(r, i);
										} catch (e) {
											console.warn("Response " + e.message);
										}
									}
								}), t;
							}(d.getAllResponseHeaders() || "")
						};
						e.status = u.url.indexOf("file://") === 0 && (d.status < 200 || d.status > 599) ? 200 : d.status, e.url = "responseURL" in d ? d.responseURL : e.headers.get("X-Request-URL");
						var t = "response" in d ? d.response : d.responseText;
						setTimeout(function() {
							a(new v(t, e));
						}, 0);
					}, d.onerror = function() {
						setTimeout(function() {
							c(/* @__PURE__ */ TypeError("Network request failed"));
						}, 0);
					}, d.ontimeout = function() {
						setTimeout(function() {
							c(/* @__PURE__ */ TypeError("Network request timed out"));
						}, 0);
					}, d.onabort = function() {
						setTimeout(function() {
							c(new t.DOMException("Aborted", "AbortError"));
						}, 0);
					}, d.open(u.method, function(e) {
						try {
							return e === "" && n.location.href ? n.location.href : e;
						} catch {
							return e;
						}
					}(u.url), !0), u.credentials === "include" ? d.withCredentials = !0 : u.credentials === "omit" && (d.withCredentials = !1), "responseType" in d && (r.blob ? d.responseType = "blob" : r.arrayBuffer && (d.responseType = "arraybuffer")), i && typeof i.headers == "object" && !(i.headers instanceof l || n.Headers && i.headers instanceof n.Headers)) {
						var p = [];
						Object.getOwnPropertyNames(i.headers).forEach(function(e) {
							p.push(o(e)), d.setRequestHeader(e, s(i.headers[e]));
						}), u.headers.forEach(function(e, t) {
							p.indexOf(t) === -1 && d.setRequestHeader(t, e);
						});
					} else u.headers.forEach(function(e, t) {
						d.setRequestHeader(t, e);
					});
					u.signal && (u.signal.addEventListener("abort", f), d.onreadystatechange = function() {
						d.readyState === 4 && u.signal.removeEventListener("abort", f);
					}), d.send(u._bodyInit === void 0 ? null : u._bodyInit);
				});
			}
			return b.polyfill = !0, n.fetch || (n.fetch = b, n.Headers = l, n.Request = g, n.Response = v), t.Headers = l, t.Request = g, t.Response = v, t.fetch = b, t;
		})({});
	}
	r.fetch.ponyfill = !0, delete r.fetch.polyfill;
	var i = n.fetch ? n : r;
	e = i.fetch, e.default = i.fetch, e.fetch = i.fetch, e.Headers = i.Headers, e.Request = i.Request, e.Response = i.Response, t.exports = e;
})))()), id = {
	"text/n3": !0,
	"text/turtle": !0,
	"application/rdf+xml": !0,
	"application/xhtml+xml": !0,
	"text/html": !0,
	"application/ld+json": !0
}, ad = {
	rdf: O,
	owl: O,
	n3: "text/n3",
	ttl: "text/turtle",
	nt: "text/n3",
	acl: "text/n3",
	html: "text/html",
	xml: "text/xml"
}, od = (e) => ({
	link: en("http://www.w3.org/2007/ont/link#", e),
	http: en("http://www.w3.org/2007/ont/http#", e),
	httph: en("http://www.w3.org/2007/ont/httph#", e),
	rdf: en("http://www.w3.org/1999/02/22-rdf-syntax-ns#", e),
	rdfs: en("http://www.w3.org/2000/01/rdf-schema#", e),
	dc: en("http://purl.org/dc/elements/1.1/", e),
	ldp: en("http://www.w3.org/ns/ldp#", e)
}), sd = od(), cd = class {
	constructor(e, t) {
		p(this, "response", void 0), p(this, "dom", void 0), this.response = e, this.dom = t;
	}
};
p(cd, "pattern", void 0);
var ld = class extends cd {
	static toString() {
		return "RDFXMLHandler";
	}
	static register(e) {
		e.mediatypes[O] = { q: .9 };
	}
	parse(e, t, n) {
		let r = e.store;
		this.dom ||= cr(t);
		let i = this.dom.documentElement;
		if (i && i.nodeName === "parsererror") return e.failFetch(n, "Badly formed XML in " + n.resource.value, "parse_error");
		let a = new ed(r);
		try {
			a.parse(this.dom, n.original.value, n.original);
		} catch (t) {
			return e.failFetch(n, "Syntax error parsing RDF/XML! " + t, "parse_error");
		}
		return n.noMeta || r.add(n.original, sd.rdf("type"), sd.link("RDFDocument"), e.appNode), e.doneFetch(n, this.response);
	}
};
ld.pattern = /* @__PURE__ */ RegExp("application/rdf\\+xml");
var ud = class extends cd {
	static toString() {
		return "XHTMLHandler";
	}
	static register(e) {
		e.mediatypes[k] = { q: .8 };
	}
	parse(e, t, n) {
		let r, i;
		this.dom ||= cr(t);
		let a = e.store, o = this.dom.getElementsByTagName("title");
		o.length > 0 && a.add(n.resource, sd.dc("title"), a.rdfFactory.literal(o[0].textContent), n.resource);
		let s = this.dom.getElementsByTagName("link");
		for (let t = s.length - 1; t >= 0; t--) r = s[t].getAttribute("rel"), i = !1, r || (r = s[t].getAttribute("rev"), i = !0), r && e.linkData(n.original, r, s[t].getAttribute("href"), n.resource, i);
		let c = this.dom.getElementsByTagName("script");
		for (let e = 0; e < c.length; e++) {
			let t = c[e].getAttribute("type");
			id[t] && (nd(c[e].textContent, a, n.original.value, t), nd(c[e].textContent, a, n.original.value, t));
		}
		if (n.noMeta || a.add(n.resource, sd.rdf("type"), sd.link("WebPage"), e.appNode), !n.noRDFa && _u) try {
			_u(this.dom, a, n.original.value);
		} catch (t) {
			let r = "Error trying to parse " + n.resource + " as RDFa:\n" + t + ":\n" + t.stack;
			return e.failFetch(n, r, "parse_error");
		}
		return e.doneFetch(n, this.response);
	}
};
ud.pattern = /* @__PURE__ */ RegExp("application/xhtml");
var dd = class e extends cd {
	static toString() {
		return "XMLHandler";
	}
	static register(e) {
		e.mediatypes["text/xml"] = { q: .5 }, e.mediatypes["application/xml"] = { q: .5 };
	}
	static isElement(e) {
		return e.nodeType === Node.ELEMENT_NODE;
	}
	parse(t, n, r) {
		let i = cr(n);
		for (let a = 0; a < i.childNodes.length; a++) {
			let o = i.childNodes[a];
			if (e.isElement(o)) {
				let e = o.namespaceURI;
				if (e && e === e.rdf) return t.addStatus(r.req, "Has XML root element in the RDF namespace, so assume RDF/XML."), new ld(this.response, i).parse(t, n, r);
				break;
			}
		}
		if (i.doctype && i.doctype.name === "html" && i.doctype.publicId.match(/^-\/\/W3C\/\/DTD XHTML/) && i.doctype.systemId.match(/http:\/\/www.w3.org\/TR\/xhtml/)) return t.addStatus(r.req, "Has XHTML DOCTYPE. Switching to XHTML Handler.\n"), new ud(this.response, i).parse(t, n, r);
		let a = i.getElementsByTagName("html")[0];
		if (a) {
			let e = a.getAttribute("xmlns");
			if (e && e.match(/^http:\/\/www.w3.org\/1999\/xhtml/)) return t.addStatus(r.req, "Has a default namespace for XHTML. Switching to XHTMLHandler.\n"), new ud(this.response, i).parse(t, n, r);
		}
		return t.failFetch(r, "Unsupported dialect of XML: not RDF or XHTML namespace, etc.\n" + n.slice(0, 80), 901);
	}
};
dd.pattern = /* @__PURE__ */ RegExp("(text|application)/(.*)xml");
var fd = class extends cd {
	static toString() {
		return "HTMLHandler";
	}
	static register(e) {
		e.mediatypes["text/html"] = { q: .8 };
	}
	parse(e, t, n) {
		let r = e.store;
		if (_d(t)) return e.addStatus(n.req, "Has an XML declaration. We'll assume it's XHTML as the content-type was text/html.\n"), new ud(this.response).parse(e, t, n);
		if (function(e) {
			let t = e.indexOf("<!DOCTYPE html"), n = e.indexOf(">");
			return t === -1 || n === -1 || t > n ? !1 : e.substr(t, n - t).indexOf("XHTML") !== -1;
		}(t)) return e.addStatus(n.req, "Has XHTML DOCTYPE. Switching to XHTMLHandler.\n"), new ud(this.response).parse(e, t, n);
		if (t.match(/[^(<html)]*<html\s+[^<]*xmlns=['"]http:\/\/www.w3.org\/1999\/xhtml["'][^<]*>/)) return e.addStatus(n.req, "Has default namespace for XHTML, so switching to XHTMLHandler.\n"), new ud(this.response).parse(e, t, n);
		let i = (/* @__PURE__ */ RegExp("<title>([\\s\\S]+?)</title>", "im")).exec(t);
		return i && r.add(n.resource, sd.dc("title"), r.rdfFactory.literal(i[1]), n.resource), r.add(n.resource, sd.rdf("type"), sd.link("WebPage"), e.appNode), e.addStatus(n.req, "non-XML HTML document, not parsed for data."), e.doneFetch(n, this.response);
	}
};
fd.pattern = /* @__PURE__ */ RegExp("text/html");
var pd = class extends cd {
	static toString() {
		return "JsonLdHandler";
	}
	static register(e) {
		e.mediatypes["application/ld+json"] = { q: .9 };
	}
	async parse(e, t, n, r) {
		let i = e.store;
		try {
			return await is(t, i, n.original.value), e.store.add(n.original, sd.rdf("type"), sd.link("RDFDocument"), e.appNode), e.doneFetch(n, r);
		} catch (t) {
			let i = "Error trying to parse " + n.resource + " as JSON-LD:\n" + t;
			return e.failFetch(n, i, "parse_error", r);
		}
	}
};
pd.pattern = /application\/(ld\+json|activity\+json)/;
var md = class extends cd {
	static toString() {
		return "TextHandler";
	}
	static register(e) {
		e.mediatypes["text/plain"] = { q: .5 };
	}
	parse(e, t, n) {
		return _d(t) ? (e.addStatus(n.req, "Warning: " + n.resource + " has an XML declaration. We'll assume it's XML but its content-type wasn't XML.\n"), new dd(this.response).parse(e, t, n)) : t.slice(0, 500).match(/xmlns:/) ? (e.addStatus(n.req, "May have an XML namespace. We'll assume it's XML but its content-type wasn't XML.\n"), new dd(this.response).parse(e, t, n)) : (e.addStatus(n.req, "Plain text document, no known RDF semantics."), e.doneFetch(n, this.response));
	}
};
md.pattern = /* @__PURE__ */ RegExp("text/plain");
var hd = class extends cd {
	static toString() {
		return "N3Handler";
	}
	static register(e) {
		e.mediatypes["text/n3"] = {}, e.mediatypes["text/turtle"] = {};
	}
	parse(e, t, n, r) {
		let i = e.store, a = es(i, i, n.original.value, n.original.value, null, null, "", null);
		try {
			a.loadBuf(t);
		} catch (t) {
			let i = "Error trying to parse " + n.resource + " as Notation3:\n" + t;
			return e.failFetch(n, i, "parse_error", r);
		}
		return e.addStatus(n.req, "N3 parsed: " + a.statementCount + " triples in " + a.lines + " lines."), e.store.add(n.original, sd.rdf("type"), sd.link("RDFDocument"), e.appNode), e.doneFetch(n, this.response);
	}
};
hd.pattern = /* @__PURE__ */ RegExp("(application|text)/(x-)?(rdf\\+)?(n3|turtle)");
var gd = {
	RDFXMLHandler: ld,
	XHTMLHandler: ud,
	XMLHandler: dd,
	HTMLHandler: fd,
	TextHandler: md,
	N3Handler: hd,
	JsonLdHandler: pd
};
function _d(e) {
	return !!e.match(/\s*<\?xml\s+version\s*=[^<>]+\?>/);
}
var ef = class e {
	constructor(e, t = {}) {
		p(this, "store", void 0), p(this, "timeout", void 0), p(this, "_fetch", void 0), p(this, "mediatypes", void 0), p(this, "appNode", void 0), p(this, "requested", void 0), p(this, "timeouts", void 0), p(this, "redirectedTo", void 0), p(this, "fetchQueue", void 0), p(this, "fetchCallbacks", void 0), p(this, "nonexistent", void 0), p(this, "lookedUp", void 0), p(this, "handlers", void 0), p(this, "ns", void 0), p(this, "fireCallbacks", void 0), this.store = e || new ta(), this.ns = od(this.store.rdfFactory), this.timeout = t.timeout || 3e4;
		let n = t.fetch || typeof global < "u" && (global.solidFetcher || global.solidFetch) || typeof window < "u" && (window.solidFetcher || window.solidFetch) || rd.default;
		if (!n) throw Error("No _fetch function available for Fetcher");
		this._fetch = typeof window < "u" && n === window.fetch ? n.bind(window) : typeof global < "u" && n === global.fetch ? n.bind(global) : n, this.appNode = this.store.sym("chrome://TheCurrentSession"), this.store.fetcher = this, this.requested = {}, this.timeouts = {}, this.redirectedTo = {}, this.fetchQueue = {}, this.fetchCallbacks = {}, this.nonexistent = {}, this.lookedUp = {}, this.handlers = [], this.mediatypes = {
			"image/*": { q: .9 },
			"*/*": { q: .1 }
		}, er(this, [
			"request",
			"fail",
			"refresh",
			"retract",
			"done"
		]), Object.keys(t.handlers || gd).map((e) => this.addHandler(gd[e]));
	}
	static crossSiteProxy(t) {
		if (e.crossSiteProxyTemplate) return e.crossSiteProxyTemplate.replace("{uri}", encodeURIComponent(t));
	}
	static offlineOverride(e) {
		let t = e;
		var n;
		return typeof window < "u" && window.panes && (n = window.panes.UI) && n.preferences && n.preferences.get("offlineModeUsingLocalhost") && t.slice(0, 7) === "http://" && t.slice(7, 17) !== "localhost/" && (t = "http://localhost/" + t.slice(7), B.warn("Localhost kludge for offline use: actually getting <" + t + ">")), t;
	}
	static proxyIfNecessary(t) {
		var n;
		if (typeof window < "u" && window.panes && (n = window.panes.UI) && n.isExtension) return t;
		if (typeof $SolidTestEnvironment < "u" && $SolidTestEnvironment.localSiteMap) {
			let e = t.split("/").slice(2), n = (e, t) => {
				let r = t[e.shift()];
				return r ? typeof r == "string" ? r + e.join("/") : e ? n(e, r) : null : null;
			}, r = n(e, $SolidTestEnvironment.localSiteMap);
			if (r) return r;
		}
		return e.crossSiteProxyTemplate && typeof document < "u" && document.location && ("" + document.location).slice(0, 6) === "https:" && t.slice(0, 5) === "http:" ? e.crossSiteProxyTemplate.replace("{uri}", encodeURIComponent(t)) : t;
	}
	static unsupportedProtocol(e) {
		let t = ft(e);
		return t === "tel" || t === "mailto" || t === "urn";
	}
	static setCredentials(e, t = {}) {
		t.credentials === void 0 && (t.credentials = t.withCredentials === void 0 || t.withCredentials ? "include" : "omit");
	}
	load(e, t = {}) {
		if (t = Object.assign({}, t), e instanceof Array) return Promise.all(e.map((e) => this.load(e, Object.assign({}, t))));
		let n = j(e);
		n = n.split("#")[0], t = this.initFetchOptions(n, t);
		let r = this.appNode, i = this.store, a = i.statementsMatching(void 0, this.ns.link("requestedURI"), i.rdfFactory.literal(n), r).map((e) => e.subject), o = !1, s = !1;
		for (let e of a) {
			let t = i.any(e, this.ns.link("response"), null, r);
			if (t != null && (o = !0, !i.anyJS(t, this.ns.link("outOfDate"), null, r))) {
				s = !0;
				break;
			}
		}
		o && !s && (t.force = !0, t.clearPreviousData = !0);
		let c = this.initFetchOptions(n, t);
		return this.pendingFetchPromise(n, c.baseURI, c);
	}
	async pendingFetchPromise(e, t, n) {
		let r;
		return !n.force && await this.fetchQueue[t] ? r = this.fetchQueue[t] : (r = Promise.race([this.setRequestTimeout(e, n), this.fetchUri(e, n)]), this.fetchQueue[t] = r, this.cleanupFetchRequest(t, void 0, this.timeout)), r.then((t) => (e in this.timeouts && (this.timeouts[e].forEach(clearTimeout), delete this.timeouts[e]), t));
	}
	cleanupFetchRequest(e, t, n) {
		t !== void 0 && console.warn("_options is deprecated"), this.timeouts[e] = (this.timeouts[e] || []).concat(setTimeout(() => {
			this.isPending(e) || delete this.fetchQueue[e];
		}, n));
	}
	initFetchOptions(t, n) {
		let r = this.store;
		n.method && n.method.toUpperCase() !== "GET" && (n.force = !0), n.resource = r.rdfFactory.namedNode(t), n.baseURI = n.baseURI || t, n.original = r.rdfFactory.namedNode(n.baseURI), n.req = r.bnode(), n.headers = n.headers || {}, n.contentType && (n.headers["content-type"] = n.contentType), n.force && (n.cache = "no-cache");
		let i = this.acceptString();
		n.headers.accept = i;
		let a = e.offlineOverride(t);
		n.requestedURI = a, e.setCredentials(a, n);
		let o = e.proxyIfNecessary(a);
		return a !== o && (n.proxyUsed = !0), n.actualProxyURI = o, n;
	}
	fetchUri(t, n) {
		if (!t) return Promise.reject(/* @__PURE__ */ Error("Cannot fetch an empty uri"));
		if (e.unsupportedProtocol(t)) return this.failFetch(n, "fetcher: Unsupported protocol", "unsupported_protocol");
		let r = this.getState(t);
		if (n.force) delete this.nonexistent[t];
		else {
			if (r === "fetched") return Promise.resolve(this.doneFetch(n, {
				status: 200,
				ok: !0,
				statusText: "Already loaded into quadstore."
			}));
			if (r === "failed" && this.requested[t] === 404) {
				let e = "Previously failed: " + this.requested[t], r = {
					url: t,
					status: this.requested[t],
					statusText: e,
					responseText: e,
					headers: new rd.Headers(),
					ok: !1,
					body: null,
					bodyUsed: !1,
					size: 0,
					timeout: 0
				};
				return this.failFetch(n, e, this.requested[t], r);
			}
		}
		this.fireCallbacks("request", [t]), this.requested[t] = !0, n.noMeta || this.saveRequestMetadata(t, n);
		let { actualProxyURI: i } = n;
		return this._fetch(i, n).then((e) => this.handleResponse(e, t, n), (e) => {
			let r = {
				url: i,
				status: 999,
				statusText: (e.name || "network failure") + ": " + (e.errno || e.code || e.type),
				responseText: e.message,
				headers: new rd.Headers(),
				ok: !1,
				body: null,
				bodyUsed: !1,
				size: 0,
				timeout: 0
			};
			return this.handleError(r, t, n);
		});
	}
	nowOrWhenFetched(e, t, n, r = {}) {
		let i = j(e);
		typeof t == "function" ? n = t : t === void 0 || (I(t) ? r.referringTerm = t : r = t), this.load(i, r).then((e) => {
			if (n) {
				if (e) {
					if (e.ok) n(!0, "OK", e);
					else {
						let t = "HTTP error: Status " + e.status + " (" + e.statusText + ")";
						e.responseText && (t += " " + e.responseText), n(!1, t, e);
					}
				} else n(!1, "@@ nowOrWhenFetched:  no response object!");
			}
		}, function(e) {
			var t = e.message || e.statusText;
			t = "Failed to load  <" + i + "> " + t, e.response && e.response.status && (t += " status: " + e.response.status), n(!1, t, e.response);
		});
	}
	addStatus(e, t) {
		let n = /* @__PURE__ */ new Date();
		t = "[" + n.getHours() + ":" + n.getMinutes() + ":" + n.getSeconds() + "." + n.getMilliseconds() + "] " + t;
		let r = this.store, i = r.the(e, this.ns.link("status"));
		M(i) ? i.append(r.rdfFactory.literal(t)) : B.warn("web.js: No list to add to: " + i + "," + t);
	}
	failFetch(e, t, n, r) {
		this.addStatus(e.req, t), e.noMeta || this.store.add(e.original, this.ns.link("error"), this.store.rdfFactory.literal(t));
		let i = (e.method || "GET").toUpperCase();
		(i === "GET" || i === "HEAD") && (e.resource.equals(e.original), this.requested[ct(e.original.value)] = n, this.fireCallbacks("fail", [e.original.value, t]));
		var a = /* @__PURE__ */ Error("Fetcher: " + t);
		return a.status = n, a.statusText = t, a.response = r, Promise.reject(a);
	}
	linkData(e, t, n, r, i) {
		if (!n) return;
		let a = this.store, o = a.rdfFactory.namedNode(dt(n, e.value)), s;
		if (t === "alternate" || t === "seeAlso" || t === "meta" || t === "describedby") {
			if (o.value === e.value) return;
			s = [a.rdfFactory.namedNode(this.ianaLinkRelation(t)), this.ns.rdfs("seeAlso")];
		} else s = t === "type" ? [a.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type")] : [a.rdfFactory.namedNode(this.ianaLinkRelation(t))];
		a.addAll(s.map((t) => i ? a.rdfFactory.quad(o, t, e, r) : a.rdfFactory.quad(e, t, o, r)));
	}
	ianaLinkRelation(e) {
		return dt(encodeURIComponent(e), "http://www.iana.org/assignments/link-relations/");
	}
	parseLinkHeader(e, t, n) {
		if (!e) return;
		let r = /<[^>]*>\s*(\s*;\s*[^()<>@,;:"/[\]?={} \t]+=(([^\(\)<>@,;:"\/\[\]\?={} \t]+)|("[^"]*")))*(,|$)/g, i = /[^\(\)<>@,;:"\/\[\]\?={} \t]+=(([^\(\)<>@,;:"\/\[\]\?={} \t]+)|("[^"]*"))/g, a = e.match(r);
		if (a != null) for (let e = 0; e < a.length; e++) {
			let r = a[e].split(">"), o = r[0].substring(1), s = r[1].match(i);
			if (s == null) return;
			for (let e = 0; e < s.length; e++) {
				let r = s[e].split("=")[1].replace(/["']/g, "");
				this.linkData(t, r, o, n);
			}
		}
	}
	doneFetch(e, t) {
		return this.addStatus(e.req, "Done."), this.requested[e.original.value] = "done", this.fireCallbacks("done", [e.original.value]), t.req = e.req, t;
	}
	nowKnownAs(e, t) {
		this.lookedUp[e.value] ? this.lookedUp[t.value] || this.lookUpThing(t, e) : this.lookedUp[t.value] && (this.lookedUp[e.value] || this.lookUpThing(e, t));
	}
	putBack(e, t = {}) {
		let n = j(e), r = new z(n).doc();
		return t.contentType = t["content-type"] || t["Content-Type"] || t.contentType || "text/turtle", t.contentType === "application/ld+json" ? new Promise((n, i) => {
			ai(r, this.store, r.uri, t.contentType, (r, a) => {
				r ? i(r) : (t.data = a, this.webOperation("PUT", e, t).then((e) => n(e)).catch((e) => i(e)));
			});
		}) : (t.data = ai(r, this.store, r.value, t.contentType), this.webOperation("PUT", n, t));
	}
	webCopy(e, t, n) {
		return this.webOperation("GET", e).then((e) => this.webOperation("PUT", t, {
			data: e.responseText,
			contentType: n
		}));
	}
	delete(e, t) {
		return this.webOperation("DELETE", e, t).then((t) => (this.requested[e] = 404, this.nonexistent[e] = !0, this.unload(this.store.rdfFactory.namedNode(e)), t));
	}
	async createIfNotExists(e, t = re, n = "") {
		let r = this;
		try {
			var i = await r.load(e);
		} catch (a) {
			if (a.response.status === 404) {
				try {
					i = await r.webOperation("PUT", e.value, {
						data: n,
						contentType: t
					});
				} catch (e) {
					throw e;
				}
				return delete r.requested[e.value], i;
			}
			throw a;
		}
		return i;
	}
	createContainer(e, t, n) {
		let r = {
			"content-type": re,
			link: this.ns.ldp("BasicContainer") + "; rel=\"type\""
		};
		t && (r.slug = t);
		let i = { headers: r };
		return n && (i.body = n), this.webOperation("POST", e, i);
	}
	invalidateCache(e) {
		let t = j(e), n = this;
		if (n.fetchQueue && n.fetchQueue[t] && (n.fetchQueue[t].PromiseStatus, delete n.fetchQueue[t]), n.requested[t] && n.requested[t] !== "done" && n.requested[t] !== "failed" && n.requested[t] !== 404) {
			let e = `Rdflib: fetcher: Destructive operation on <${n.requested[t]}> file being fetched! ` + t;
			console.error(e);
		} else delete n.requested[t], delete n.nonexistent[t];
	}
	webOperation(t, n, r = {}) {
		let i = j(n);
		r.method = t, r.body = r.data || r.body, r.force = !0;
		let a = this;
		if (r.body && !r.contentType) throw Error("Web operation sending data must have a defined contentType.");
		return r.contentType && (r.headers = r.headers || {}, r.headers["content-type"] = r.contentType), e.setCredentials(i, r), new Promise(function(e, n) {
			a._fetch(i, r).then((r) => {
				if (r.ok) (t === "PUT" || t === "PATCH" || t === "POST" || t === "DELETE") && a.invalidateCache(i), r.text ? r.text().then((t) => {
					r.responseText = t, e(r);
				}) : e(r);
				else {
					let e = "Web error: " + r.status;
					r.statusText && (e += " (" + r.statusText + ")"), e += " on " + t + " of <" + i + ">", r.responseText && (e += ": " + r.responseText);
					let a = Error(e);
					a.response = r, n(a);
				}
			}, (e) => {
				let r = "Fetch error for " + t + " of <" + i + ">:" + e;
				n(Error(r));
			});
		});
	}
	lookUpThing(e, t) {
		let n = this.store.uris(e);
		return (n = n.map((e) => ct(e))).forEach((e) => {
			this.lookedUp[e] = !0;
		}), this.load(n, { referringTerm: t });
	}
	getHeader(e, t) {
		let n = this.store, r = e.value, i = n.each(void 0, this.ns.link("requestedURI"), n.rdfFactory.literal(r));
		for (let e = 0; e < i.length; e++) {
			let r = i[e];
			if (r !== void 0) {
				let e = n.any(r, this.ns.link("response"));
				if (e !== void 0 && n.anyValue(e, this.ns.http("status")) && n.anyValue(e, this.ns.http("status")).startsWith("2")) {
					let r = n.each(e, this.ns.httph(t.toLowerCase()));
					return r.length ? r.map((e) => e.value) : [];
				}
			}
		}
	}
	saveRequestMetadata(e, t) {
		let n = t.req, r = this.store, i = t.referringTerm;
		this.addStatus(t.req, "Accept: " + t.headers.accept), I(i) && r.add(r.rdfFactory.namedNode(e), this.ns.link("requestedBy"), i, this.appNode), t.original && t.original.value !== e && r.add(n, this.ns.link("orginalURI"), r.rdfFactory.literal(t.original.value), this.appNode);
		let a = /* @__PURE__ */ new Date(), o = "[" + a.getHours() + ":" + a.getMinutes() + ":" + a.getSeconds() + "] ";
		r.add(n, this.ns.rdfs("label"), r.rdfFactory.literal(o + " Request for " + e), this.appNode), r.add(n, this.ns.link("requestedURI"), r.rdfFactory.literal(e), this.appNode), r.add(n, this.ns.link("status"), r.collection(), this.appNode);
	}
	saveResponseMetadata(e, t) {
		let n = this.store, r = n.bnode();
		return n.add(t.req, this.ns.link("response"), r, this.appNode), n.add(r, this.ns.http("status"), n.rdfFactory.literal(e.status), this.appNode), n.add(r, this.ns.http("statusText"), n.rdfFactory.literal(e.statusText), this.appNode), e.headers.forEach((e, i) => {
			n.add(r, this.ns.httph(i), this.store.rdfFactory.literal(e), this.appNode), i === "content-type" && n.add(t.resource, this.ns.rdf("type"), n.rdfFactory.namedNode(gn(e).value), this.appNode);
		}), r;
	}
	objectRefresh(e) {
		let t = this.store.uris(e);
		if (t !== void 0) for (let e = 0; e < t.length; e++) this.refresh(this.store.rdfFactory.namedNode(ct(t[e])));
	}
	refresh(e, t) {
		this.fireCallbacks("refresh", arguments), this.nowOrWhenFetched(e, {
			force: !0,
			clearPreviousData: !0
		}, t);
	}
	refreshIfExpired(e, t) {
		let n = this.getHeader(e, "Expires");
		!n || new Date(n[0]).getTime() <= (/* @__PURE__ */ new Date()).getTime() ? this.refresh(e, t) : t(!0, "Not expired", {});
	}
	retract(e) {
		this.store.removeMany(void 0, void 0, void 0, e), e.value && delete this.requested[ct(e.value)], this.fireCallbacks("retract", arguments);
	}
	getState(e) {
		return this.requested[e] === void 0 ? "unrequested" : this.requested[e] === !0 ? "requested" : this.requested[e] === "done" ? "fetched" : this.requested[e] === "redirected" ? this.getState(this.redirectedTo[e]) : "failed";
	}
	isPending(e) {
		return this.requested[e] === !0;
	}
	unload(e) {
		this.store.removeDocument(e), delete this.requested[e.value];
	}
	addHandler(e) {
		this.handlers.push(e), e.register(this);
	}
	retryNoCredentials(e, t) {
		t.retriedWithNoCredentials = !0, delete this.requested[e], delete this.fetchQueue[e];
		let n = Object.assign({}, t, { credentials: "omit" });
		return this.addStatus(t.req, "Abort: Will retry with credentials SUPPRESSED to see if that helps"), this.load(e, n);
	}
	isCrossSite(e) {
		if (typeof document > "u" || !document.location) return !1;
		let t = ut, n = "" + document.location;
		return (t(n) && t(e) && t(n)) !== t(e);
	}
	handleError(t, n, r) {
		if (this.isCrossSite(n)) {
			if (r.credentials && r.credentials === "include" && !r.retriedWithNoCredentials) return this.retryNoCredentials(n, r);
			let t = e.crossSiteProxy(n);
			if (t && !r.proxyUsed) return this.redirectToProxy(t, r);
		}
		var i;
		return t instanceof Error ? i = "Fetch error: " + t.message : (i = t.statusText, t.responseText && (i += ` ${t.responseText}`)), this.failFetch(r, i, t.status || 998, t);
	}
	addType(e, t, n, r) {
		let i = t;
		if (r) {
			var a = n.any(i, this.ns.link("requestedURI"));
			a && a.value !== r && n.add(n.rdfFactory.namedNode(r), this.ns.rdf("type"), e, this.appNode);
		}
		for (;;) {
			let t = n.any(i, this.ns.link("requestedURI"));
			if (t && t.value && n.add(n.rdfFactory.namedNode(t.value), this.ns.rdf("type"), e, this.appNode), !(i = n.any(void 0, n.rdfFactory.namedNode("http://www.w3.org/2007/ont/link#redirectedRequest"), i))) break;
			var o = n.any(i, n.rdfFactory.namedNode("http://www.w3.org/2007/ont/link#response"));
			if (!o) break;
			var s = n.any(o, n.rdfFactory.namedNode("http://www.w3.org/2007/ont/http#status"));
			if (!s || s !== "301" && s !== "302") break;
		}
	}
	handleResponse(e, t, n) {
		let r = this.store, i = e.headers, a = n.req, o = this.saveResponseMetadata(e, n), s = this.normalizedContentType(n, i) || "", c = i.get("content-location");
		if (e.status === 0) return this.handleError(e, t, n);
		if (e.status >= 400) return e.status === 404 && (this.nonexistent[n.original.value] = !0, this.nonexistent[t] = !0), this.saveErrorResponse(e, o).then(() => {
			let t = n.resource + " " + e.statusText;
			return this.failFetch(n, t, e.status, e);
		});
		var l = null, u = null;
		if (c && (u = dt(c, t)) !== t && (l = u), e.status === 200) {
			if (this.addType(this.ns.link("Document"), a, r, t), l && this.addType(this.ns.link("Document"), a, r, l), n.clearPreviousData) {
				let e = r.statementsMatching(void 0, void 0, void 0, n.resource).slice();
				for (let t = 0; t < e.length; t++) r.removeStatement(e[t]);
			}
			let e = s.includes("image/") || s.includes("application/pdf");
			s && e && (this.addType(r.rdfFactory.namedNode("http://purl.org/dc/terms/Image"), a, r, t), l && this.addType(r.rdfFactory.namedNode("http://purl.org/dc/terms/Image"), a, r, l));
		}
		if (c) {
			if (!n.force && l && this.requested[u] === "done") return this.doneFetch(n, e);
			this.requested[u] = !0;
		}
		this.parseLinkHeader(i.get("link"), n.original, a);
		let d = this.handlerForContentType(s, e);
		return d ? e.text().then((t) => (e.responseText = t, d.parse(this, t, n, e))) : (this.addStatus(a, "Fetch over. No data handled."), this.doneFetch(n, e));
	}
	saveErrorResponse(e, t) {
		let n = this.store;
		return e.text().then((e) => {
			e.length > 10 && n.add(t, this.ns.http("content"), n.rdfFactory.literal(e), t);
		});
	}
	handlerForContentType(e, t) {
		if (!e) return null;
		let n = this.handlers.find((t) => e.match(t.pattern));
		return n ? new n(t) : null;
	}
	guessContentType(e) {
		return ad[e.split(".").pop()];
	}
	normalizedContentType(e, t) {
		if (e.forceContentType) return e.forceContentType;
		let n = t.get("content-type");
		if (!n || n.includes("application/octet-stream")) {
			let t = this.guessContentType(e.resource.value);
			if (t) return t;
		}
		let r = ft(e.resource.value);
		return !n && ["file", "chrome"].includes(r) ? "text/xml" : n;
	}
	redirectToProxy(e, t) {
		this.addStatus(t.req, "BLOCKED -> Cross-site Proxy to <" + e + ">"), t.proxyUsed = !0;
		let n = this.store, r = t.req;
		t.noMeta || (n.add(r, this.ns.link("redirectedTo"), n.rdfFactory.namedNode(e), r), this.addStatus(r, "redirected to new request")), this.requested[t.resource.value] = "redirected", this.redirectedTo[t.resource.value] = e;
		let i = Object.assign({}, t);
		return i.baseURI = t.resource.value, this.fetchUri(e, i).then((e) => (i.noMeta || n.add(r, this.ns.link("redirectedRequest"), i.req, this.appNode), e));
	}
	setRequestTimeout(e, t) {
		return new Promise((n) => {
			this.timeouts[e] = (this.timeouts[e] || []).concat(setTimeout(() => {
				this.isPending(e) && !t.retriedWithNoCredentials && !t.proxyUsed && n(this.failFetch(t, `Request to ${e} timed out`, "timeout"));
			}, this.timeout));
		});
	}
	addFetchCallback(e, t) {
		this.fetchCallbacks[e] ? this.fetchCallbacks[e].push(t) : this.fetchCallbacks[e] = [t];
	}
	acceptString() {
		let e = "";
		for (let t in this.mediatypes) {
			e !== "" && (e += ", "), e += t;
			for (let n in this.mediatypes[t]) e += ";" + n + "=" + this.mediatypes[t][n];
		}
		return e;
	}
};
p(ef, "HANDLERS", void 0), p(ef, "CONTENT_TYPE_BY_EXT", void 0), p(ef, "crossSiteProxyTemplate", void 0), ef.HANDLERS = gd, ef.CONTENT_TYPE_BY_EXT = ad;
// node_modules/rdflib/esm/query-to-sparql.js
function tf(e) {
	var t = 0;
	function n(e) {
		var t = "", n = e.statements;
		for (var r in n) B.debug("Found statement: " + n), t += a() + n[r] + "\n";
		return t;
	}
	function r(e) {
		var t = "";
		for (var n in e.constraints) {
			var r = e.constraints[n];
			t += a() + "FILTER ( " + r.describe(n) + " ) \n";
		}
		return t;
	}
	function i(e) {
		for (var o = "", s = 0; s < e.optional.length; s++) B.debug("Found optional query"), o += a() + "OPTIONAL { \n", t++, o += n(e.optional[s]), o += r(e.optional[s]), o += i(e.optional[s]), t--, o += a() + "}\n";
		return o;
	}
	function a() {
		for (var e = "", n = 0; n < t; n++) e += "    ";
		return e;
	}
	return function(e) {
		for (var t = a() + "SELECT ", n = 0; n < e.vars.length; n++) t += e.vars[n] + " ";
		return t += "\n";
	}(e) + function(e) {
		var o = a() + "WHERE \n{ \n";
		return t++, o += n(e), o += r(e), o += i(e), t--, o += "}";
	}(e.pat);
}
// node_modules/rdflib/esm/sparql-to-query.js
function nf(e, t, n) {
	var r = [];
	function i(e) {
		if (r[e]) return r[e];
		var t = n.variable(e);
		return r[e] = t, t;
	}
	function a(e) {
		return typeof e == "string" && e.match(/[^ \n\t]/);
	}
	function o(e) {
		return typeof e == "string" && e.match(/^[\?\$]/);
	}
	function s(e) {
		return typeof e == "string" ? e.replace(/^&lt;/, "<").replace(/&gt;$/, ">") : e;
	}
	function c(e) {
		return typeof e == "string" && e.match(/^<[^>]*>$/);
	}
	function l(e) {
		return typeof e == "string" && (e.match(/^_:/) || e.match(/^$/));
	}
	function u(e) {
		return typeof e == "string" && e.match(/:$/);
	}
	function d(e) {
		return typeof e == "string" && e.match(/^:|^[^_][^:]*:/);
	}
	function f(e) {
		return e.split(":")[0];
	}
	function p(e) {
		return e.split(":")[1];
	}
	function m(e) {
		return c(e) ? e.slice(1, e.length - 1) : e;
	}
	function h(e) {
		var t = e.indexOf("'") === -1 ? null : e.indexOf("'"), r = e.indexOf("\"") === -1 ? null : e.indexOf("\"");
		if (!t && !r) {
			var i = [,];
			return i[0] = e, i;
		}
		var a = [, ,], o, s;
		if (!t || r && r < t) o = "\"", s = r;
		else if (!r || t && t < r) o = "'", s = t;
		else return B.error("SQARQL QUERY OOPS!"), a;
		a[0] = e.slice(0, s);
		var c = e.slice(s + 1).indexOf(o);
		if (c === -1) return B.error("SPARQL parsing error: no matching parentheses in literal " + e), e;
		var l;
		return e.slice(c + s + 2).match(/^\^\^/) ? (l = e.slice(c + s + 2).indexOf(" "), a[1] = n.literal(e.slice(s + 1, s + 1 + c), n.sym(m(e.slice(s + 4 + c, s + 2 + c + l)))), a = a.concat(h(e.slice(c + s + 3 + l)))) : e.slice(c + s + 2).match(/^@/) ? (l = e.slice(c + s + 2).indexOf(" "), a[1] = n.literal(e.slice(s + 1, s + 1 + c), e.slice(s + 3 + c, s + 2 + c + l), null), a = a.concat(h(e.slice(c + s + 2 + l)))) : (a[1] = n.literal(e.slice(s + 1, s + 1 + c)), B.info("Literal found: " + a[1]), a = a.concat(h(e.slice(c + s + 2)))), a;
	}
	function g(e) {
		e = e.replace(/\(/g, " ( ").replace(/\)/g, " ) ").replace(/</g, " <").replace(/>/g, "> ").replace(/{/g, " { ").replace(/}/g, " } ").replace(/[\t\n\r]/g, " ").replace(/; /g, " ; ").replace(/\. /g, " . ").replace(/, /g, " , "), B.info("New str into spaceDelimit: \n" + e);
		var t = [], n = e.split(" ");
		for (var r in n) a(n[r]) && (t = t.concat(n[r]));
		return t;
	}
	function _(e, t) {
		for (var n = 0; n < t.length; n++) if (typeof t[n] == "string" && t[n].toLowerCase() === e.toLowerCase()) return n;
		return null;
	}
	function v(e, t) {
		for (var n = [], r = 0; r < t.length; r++) typeof t[r] == "string" && t[r].toLowerCase() === e.toLowerCase() && n.push(r);
		return n;
	}
	function y(e, t, n) {
		B.info("Looking for a close bracket of type " + n + " in " + e);
		for (var r = 0, i = 0; i < e.length; i++) if (e[i] === t && r++, e[i] === n && r--, r < 0) return i;
		return B.error("Statement had no close parenthesis in SPARQL query"), 0;
	}
	function b(e) {
		return this.describe = function(t) {
			return t + " = " + e.toNT();
		}, this.test = function(t) {
			return e.equals(t);
		}, this;
	}
	function x(e) {
		this.describe = function(t) {
			return "REGEXP( '" + e + "' , " + t + " )";
		}, this.test = function(t) {
			var n = new RegExp(e);
			return t.value ? n.test(t.value) : !1;
		};
	}
	function S(e, t) {
		e.length === 3 && e[0].termType === "Variable" && (e[2].termType === "NamedNode" || e[2].termType === "Literal") ? e[1] === "=" || e[1] === ">" || e[1] === "<" ? (B.debug("Constraint added: " + e), t.constraints[e[0]] = new b(e[2])) : B.warn("I don't know how to handle the constraint: " + e) : e.length === 6 && typeof e[0] == "string" && e[0].toLowerCase() === "regexp" && e[1] === "(" && e[5] === ")" && e[3] === "," && e[4].termType === "Variable" && e[2].termType === "Literal" && (B.debug("Constraint added: " + e), t.constraints[e[4]] = new x(e[2].value));
	}
	function C(e, t) {
		B.debug("Optional query: " + e + " not yet implemented.");
		var r = n.formula();
		w(e, r), t.optional.push(r);
	}
	function w(e, t) {
		var r = function(e) {
			for (var t = [], r = 0; r < e.length; r++) typeof e[r] == "string" ? (e[r] = s(e[r]), o(e[r]) ? t[r] = i(e[r].slice(1)) : l(e[r]) ? (B.info(e[r] + " was identified as a bnode."), t[r] = n.bnode()) : c(e[r]) ? (B.info(e[r] + " was identified as a symbol."), t[r] = n.sym(m(e[r]))) : d(e[r]) ? (B.info(e[r] + " was identified as a prefixed symbol"), ee[f(e[r])] ? t[r] = n.sym(e[r] = ee[f(e[r])] + p(e[r])) : (B.error("SPARQL error: " + e[r] + " with prefix " + f(e[r]) + " does not have a correct prefix entry."), t[r] = e[r])) : t[r] = e[r]) : t[r] = e[r];
			return t;
		}(e), a;
		B.debug("WHERE: " + r);
		for (var u; _("OPTIONAL", r);) u = _("OPTIONAL", r), B.debug("OPT: " + u + " " + r[u] + " in " + r), r[u + 1] !== "{" && B.warn("Bad optional opening bracket in word " + u), (a = y(r.slice(u + 2), "{", "}")) === -1 ? B.error("No matching bracket in word " + u) : (C(r.slice(u + 2, u + 2 + a), t), u = _("OPTIONAL", r), a = y(r.slice(u + 2), "{", "}"), r.splice(u, a + 3));
		for (B.debug("WHERE after optionals: " + r); _("FILTER", r);) {
			var h = _("FILTER", r);
			r[h + 1] !== "(" && B.warn("Bad filter opening bracket in word " + h), (a = y(r.slice(h + 2), "(", ")")) === -1 ? B.error("No matching bracket in word " + h) : (S(r.slice(h + 2, h + 2 + a), t), h = _("FILTER", r), a = y(r.slice(h + 2), "(", ")"), r.splice(h, a + 3));
		}
		B.debug("WHERE after filters and optionals: " + r), function(e, t) {
			var n = [,];
			n[0] = -1;
			for (var r = n.concat(v(".", e)), i = [], a = 0; a < r.length - 1; a++) i[a] = e.slice(r[a] + 1, r[a + 1]);
			for (a in i) {
				B.info("s+p+o " + a + " = " + i[a]);
				var o = i[a][0];
				i[a].splice(0, 1);
				var s = n.concat(v(";", i[a]));
				s.push(i[a].length);
				for (var c = [], l = 0; l < s.length - 1; l++) c[l] = i[a].slice(s[l] + 1, s[l + 1]);
				for (a in c) {
					B.info("p+o " + a + " = " + i[a]);
					var u = c[a][0];
					c[a].splice(0, 1);
					var d = n.concat(v(",", c[a]));
					d.push(c[a].length);
					var f = [];
					for (l = 0; l < d.length - 1; l++) f[l] = c[a].slice(d[l] + 1, d[l + 1]);
					for (a in f) {
						var p = f[a][0];
						B.info("Subj=" + o + " Pred=" + u + " Obj=" + p), t.add(o, u, p);
					}
				}
			}
		}(r, t);
	}
	B.info("SPARQL input: \n" + e);
	var T = new pi(), E = function(e) {
		var t = h(e), n = [];
		for (var r in t) n = typeof t[r] == "string" ? n.concat(g(t[r])) : n.concat(t[r]);
		return n = function(e) {
			for (var t = 0; t < e.length; t++) if (e[t] === "a" && (e[t] = "<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>"), e[t] === "is" && e[t + 2] === "of") {
				e.splice(t, 1), e.splice(t + 1, 1);
				var n = e[t - 1];
				e[t - 1] = e[t + 1], e[t + 1] = n;
			}
			return e;
		}(n), B.info("SPARQL Tokens: " + n), n;
	}(e), ee = function(e) {
		var t = v("PREFIX", e), n = [];
		for (var r in t) {
			var i = e[t[r] + 1], a = e[t[r] + 2];
			if (!u(i)) B.error("Invalid SPARQL prefix: " + i);
			else if (!c(a)) B.error("Invalid SPARQL symbol: " + a);
			else {
				B.info("Prefix found: " + i + " -> " + a);
				var o = f(i);
				n[o] = m(a);
			}
		}
		return n;
	}(E);
	ee.rdf ||= "http://www.w3.org/1999/02/22-rdf-syntax-ns#", ee.rdfs ||= "http://www.w3.org/2000/01/rdf-schema#";
	var te = _("SELECT", E), ne = _("WHERE", E);
	if (te < 0 || ne < 0 || te > ne) return B.error("Invalid or nonexistent SELECT and WHERE tags in SPARQL query"), !1;
	if (function(e, t) {
		for (var n in B.info("SPARQL vars: " + e), e) if (o(e[n])) {
			B.info("Added " + e[n] + " to query variables from SPARQL");
			var r = i(e[n].slice(1));
			t.vars.push(r), r.label = e[n].slice(1);
		} else B.warn("Incorrect SPARQL variable in SELECT: " + e[n]);
	}(E.slice(te + 1, ne), T), w(E.slice(ne + 2, E.length - 1), T.pat), t) return T;
	for (var D in T.pat.statements) {
		var O = T.pat.statements[D];
		O.subject.termType === "NamedNode" && n.fetcher && n.fetcher.lookUpThing(O.subject, "sparql:" + O.subject), O.object.termType === "NamedNode" && n.fetcher && n.fetcher.lookUpThing(O.object, "sparql:" + O.object);
	}
	return T;
}
// node_modules/rdflib/esm/update-manager.js
var rf = class {
	constructor(e) {
		if (p(this, "store", void 0), p(this, "ifps", void 0), p(this, "fps", void 0), p(this, "patchControl", void 0), p(this, "ns", void 0), (e ||= new ta()).updater) throw Error("You can't have two UpdateManagers for the same store");
		e.fetcher || (e.fetcher = new ef(e)), this.store = e, e.updater = this, this.ifps = {}, this.fps = {}, this.ns = {}, this.ns.link = en("http://www.w3.org/2007/ont/link#"), this.ns.http = en("http://www.w3.org/2007/ont/http#"), this.ns.httph = en("http://www.w3.org/2007/ont/httph#"), this.ns.ldp = en("http://www.w3.org/ns/ldp#"), this.ns.rdf = en("http://www.w3.org/1999/02/22-rdf-syntax-ns#"), this.ns.rdfs = en("http://www.w3.org/2000/01/rdf-schema#"), this.ns.rdf = en("http://www.w3.org/1999/02/22-rdf-syntax-ns#"), this.ns.owl = en("http://www.w3.org/2002/07/owl#"), this.patchControl = [];
	}
	patchControlFor(e) {
		return this.patchControl[e.value] || (this.patchControl[e.value] = []), this.patchControl[e.value];
	}
	isHttpUri(e) {
		return e.slice(0, 4) === "http";
	}
	flagAuthorizationMetadata(e) {
		e ||= this.store;
		let t = e.fetcher?.appNode, n = e.statementsMatching(void 0, this.ns.link("requestedURI"), void 0, t).map((e) => e.subject);
		for (let r of n) {
			let n = e.any(r, this.ns.link("response"), null, t);
			n != null && e.add(n, this.ns.link("outOfDate"), !0, t);
		}
	}
	async checkEditable(e, t) {
		if (!e) return !1;
		t ||= this.store;
		let n = this.editable(e, t);
		return n === void 0 ? (await t.fetcher?.load(e), this.editable(e, t)) : n;
	}
	editable(e, t) {
		if (!e) return !1;
		if (t ||= this.store, e = j(e), !this.isHttpUri(e) && t.holds(t.rdfFactory.namedNode(e), t.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), t.rdfFactory.namedNode("http://www.w3.org/2007/ont/link#MachineEditableDocument"))) return "LOCALFILE";
		var n, r = !1;
		let i = t.fetcher?.appNode;
		for (var a = t.each(void 0, this.ns.link("requestedURI"), ct(e), i), o, s = 0; s < a.length; s++) if ((n = a[s]) !== void 0) {
			let a = t.any(n, this.ns.link("response"), null, i);
			if (a !== void 0) {
				if (t.anyJS(a, this.ns.link("outOfDate"), null, i)) continue;
				var c = t.anyValue(a, this.ns.httph("wac-allow"));
				if (c) for (var l of c.split(",")) {
					var u = l.split("=");
					if (u[0].includes("user") && !u[1].includes("write") && !u[1].includes("append")) return !1;
				}
				var d = t.each(a, this.ns.httph("accept-patch"));
				if (d.length) for (let e = 0; e < d.length; e++) {
					if ((o = d[e].value.trim()).indexOf("application/sparql-update") >= 0 || o.indexOf("application/sparql-update-single-match") >= 0) return "SPARQL";
					if (o.indexOf("text/n3") >= 0) return "N3PATCH";
				}
				var f = t.each(a, this.ns.httph("ms-author-via"));
				if (f.length) for (let e = 0; e < f.length; e++) {
					if ((o = f[e].value.trim()).indexOf("SPARQL") >= 0) return "SPARQL";
					if (o.indexOf("DAV") >= 0) return "DAV";
				}
				if (!this.isHttpUri(e)) return c ? "LOCALFILE" : !1;
				var p = t.each(a, this.ns.http("status"));
				if (p.length) for (let e = 0; e < p.length; e++) (p[e] === 200 || p[e] === 404) && (r = !0);
			}
		}
		if (a.length !== 0 && r) return !1;
	}
	anonymize(e) {
		return e.toNT().substr(0, 2) === "_:" && this.mentioned(e) ? "?" + e.toNT().substr(2) : e.toNT();
	}
	anonymizeNT(e) {
		return this.anonymize(e.subject) + " " + this.anonymize(e.predicate) + " " + this.anonymize(e.object) + " .";
	}
	nTriples(e) {
		return `${e.subject.toNT()} ${e.predicate.toNT()} ${e.object.toNT()} .`;
	}
	statementBnodes(e) {
		return [
			e.subject,
			e.predicate,
			e.object
		].filter(function(e) {
			return L(e);
		});
	}
	statementArrayBnodes(e) {
		var t = [];
		for (let n = 0; n < e.length; n++) t = t.concat(this.statementBnodes(e[n]));
		t.sort();
		var n = [];
		for (let e = 0; e < t.length; e++) e !== 0 && t[e].equals(t[e - 1]) || n.push(t[e]);
		return n;
	}
	cacheIfps() {
		this.ifps = {};
		var e = this.store.each(void 0, this.ns.rdf("type"), this.ns.owl("InverseFunctionalProperty"));
		for (let t = 0; t < e.length; t++) this.ifps[e[t].value] = !0;
		this.fps = {}, e = this.store.each(void 0, this.ns.rdf("type"), this.ns.owl("FunctionalProperty"));
		for (let t = 0; t < e.length; t++) this.fps[e[t].value] = !0;
	}
	bnodeContext2(e, t, n) {
		var r = this.store.statementsMatching(void 0, void 0, e, t), i, a;
		for (let e = 0; e < r.length; e++) if (this.fps[r[e].predicate.value]) {
			if (!(i = r[e].subject).isBlank) return [r[e]];
			if (n && (a = this.bnodeContext2(i, t, n - 1))) return a.concat([r[e]]);
		}
		r = this.store.statementsMatching(e, void 0, void 0, t);
		for (let e = 0; e < r.length; e++) if (this.ifps[r[e].predicate.value]) {
			if (!(i = r[e].object).isBlank) return [r[e]];
			if (n && (a = this.bnodeContext2(i, t, n - 1))) return a.concat([r[e]]);
		}
		return null;
	}
	bnodeContext1(e, t) {
		for (var n = 0; n < 3; n++) {
			var r = this.bnodeContext2(e, t, n);
			if (r !== null) return r;
		}
		return this.store.connectedStatements(e, t);
	}
	mentioned(e) {
		return this.store.statementsMatching(e, null, null, null).length !== 0 || this.store.statementsMatching(null, e).length !== 0 || this.store.statementsMatching(null, null, e).length !== 0;
	}
	bnodeContext(e, t) {
		var n = [];
		if (e.length) {
			this.cacheIfps();
			for (let i = 0; i < e.length; i++) {
				var r = e[i];
				this.mentioned(r) && (n = n.concat(this.bnodeContext1(r, t)));
			}
		}
		return n;
	}
	statementContext(e) {
		var t = this.statementBnodes(e);
		return this.bnodeContext(t, e.graph);
	}
	contextWhere(e) {
		var t = this;
		return !e || e.length === 0 ? "" : "WHERE { " + e.map(function(e) {
			return t.anonymizeNT(e);
		}).join("\n") + " }\n";
	}
	fire(e, t, n, r = {}) {
		return Promise.resolve().then(() => {
			if (!e) throw Error("No URI given for remote editing operation: " + t);
			return r.noMeta = !0, r.contentType = r.contentType || "application/sparql-update", r.body = t, this.store.fetcher.webOperation("PATCH", e, r);
		}).then((r) => {
			if (!r.ok) {
				let n = "UpdateManager: update failed for <" + e + "> status=" + r.status + ", " + r.statusText + "\n   for query: " + t;
				throw Error(n);
			}
			n(e, r.ok, r.responseText, r);
		}).catch((t) => {
			n(e, !1, t.message, t);
		});
	}
	update_statement(e) {
		if (!e || e.graph) {
			var t = this, n = this.statementContext(e);
			return {
				statement: e ? [
					e.subject,
					e.predicate,
					e.object,
					e.graph
				] : void 0,
				statementNT: e ? this.anonymizeNT(e) : void 0,
				where: t.contextWhere(n),
				set_object: function(e, n) {
					var r = this.where;
					r += "DELETE DATA { " + this.statementNT + " } ;\n", r += "INSERT DATA { " + this.anonymize(this.statement[0]) + " " + this.anonymize(this.statement[1]) + " " + this.anonymize(e) + "  . }\n", t.fire(this.statement[3].value, r, n);
				}
			};
		}
	}
	insert_statement(e, t) {
		var n = e instanceof Array ? e[0] : e, r = this.contextWhere(this.statementContext(n));
		if (e instanceof Array) {
			var i = "";
			for (let t = 0; t < e.length; t++) i += e[t] + "\n";
			r += "INSERT DATA { " + i + " }\n";
		} else r += "INSERT DATA { " + this.anonymize(e.subject) + " " + this.anonymize(e.predicate) + " " + this.anonymize(e.object) + "  . }\n";
		this.fire(n.graph.value, r, t);
	}
	delete_statement(e, t) {
		var n = e instanceof Array ? e[0] : e, r = this.contextWhere(this.statementContext(n));
		if (e instanceof Array) {
			var i = "";
			for (let t = 0; t < e.length; t++) i += e[t] + "\n";
			r += "DELETE DATA { " + i + " }\n";
		} else r += "DELETE DATA { " + this.anonymize(e.subject) + " " + this.anonymize(e.predicate) + " " + this.anonymize(e.object) + "  . }\n";
		this.fire(n.graph.value, r, t);
	}
	requestDownstreamAction(e, t) {
		var n = this.patchControlFor(e);
		if (!n.pendingUpstream) t(e);
		else if (n.downstreamAction) {
			if ("" + n.downstreamAction != "" + t) throw Error("Can't wait for > 1 different downstream actions");
		} else n.downstreamAction = t;
	}
	clearUpstreamCount(e) {
		var t = this.patchControlFor(e);
		t.upstreamCount = 0;
	}
	getUpdatesVia(e) {
		var t = this.store.fetcher.getHeader(e, "updates-via");
		return !t || !t.length ? null : t[0].trim();
	}
	addDownstreamChangeListener(e, t) {
		var n = this.patchControlFor(e);
		n.downstreamChangeListeners ||= [], n.downstreamChangeListeners.push(t), this.setRefreshHandler(e, (e) => {
			this.reloadAndSync(e);
		});
	}
	reloadAndSync(e) {
		var t = this.patchControlFor(e), n = this;
		if (t.reloading) t.outOfDate = !0;
		else {
			t.reloading = !0;
			var r = 1e3, i = function() {
				n.reload(n.store, e, function(e, n, a) {
					if (e) {
						if (t.downstreamChangeListeners) for (let e = 0; e < t.downstreamChangeListeners.length; e++) t.downstreamChangeListeners[e]();
						t.reloading = !1, t.outOfDate && (t.outOfDate = !1, i());
					} else t.reloading = !1, a && a.status === 0 && (t.reloading = !0, r *= 2, setTimeout(i, r));
				});
			};
			i();
		}
	}
	setRefreshHandler(e, t) {
		let n = this.getUpdatesVia(e);
		var r = t, i = this, a = this, o = 1500, s = 0;
		if (!n) return !1;
		n = dt(n, e.value);
		let c = n.replace(/^http:/, "ws:").replace(/^https:/, "wss:");
		var l = function() {
			var t;
			if (typeof WebSocket < "u") t = new WebSocket(c);
			else if (typeof window < "u" && window.WebSocket) t = window.WebSocket(c);
			else return;
			t.onopen = function() {
				o = 1500, this.send("sub " + e.value), s && a.requestDownstreamAction(e, r);
			};
			var n = i.patchControlFor(e);
			n.upstreamCount = 0, t.onerror = function(e) {}, t.onclose = function(e) {
				o *= 2, s += 1, setTimeout(function() {
					l();
				}, o);
			}, t.onmessage = function(t) {
				if (t.data && t.data.slice(0, 3) === "pub") {
					if ("upstreamCount" in n && (--n.upstreamCount, n.upstreamCount >= 0)) return;
					n.upstreamCount = 0, i.requestDownstreamAction(e, r);
				}
			};
		};
		return l(), !0;
	}
	updateMany(e, t = []) {
		let n = e.concat(t).map((e) => e.why), r = this, i = [];
		n.forEach((e) => {
			i.find((t) => t.equals(e)) || i.push(e);
		});
		let a = i.map((n) => r.update(e.filter((e) => e.why.equals(n)), t.filter((e) => e.why.equals(n))));
		return a.length, Promise.all(a);
	}
	constructSparqlUpdateQuery(e, t, n) {
		var r = this.contextWhere(n), i = "";
		if (r.length) {
			if (e.length) {
				i += "DELETE { ";
				for (let t = 0; t < e.length; t++) i += this.anonymizeNT(e[t]) + "\n";
				i += " }\n";
			}
			if (t.length) {
				i += "INSERT { ";
				for (let e = 0; e < t.length; e++) i += this.anonymizeNT(t[e]) + "\n";
				i += " }\n";
			}
			i += r;
		} else {
			if (e.length) {
				i += "DELETE DATA { ";
				for (let t = 0; t < e.length; t++) i += this.anonymizeNT(e[t]) + "\n";
				i += " } \n";
			}
			if (t.length) {
				e.length && (i += " ; "), i += "INSERT DATA { ";
				for (let e = 0; e < t.length; e++) i += this.nTriples(t[e]) + "\n";
				i += " }\n";
			}
		}
		return i;
	}
	constructN3PatchQuery(e, t, n) {
		var r = "\n@prefix solid: <http://www.w3.org/ns/solid/terms#>.\n@prefix ex: <http://www.example.org/terms#>.\n\n_:patch\n";
		return n && n.length > 0 && (r += `
      solid:where {
        ${n.map((e) => this.anonymizeNT(e)).join("\n        ")}
      };`), e.length > 0 && (r += `
      solid:deletes {
        ${e.map((e) => this.anonymizeNT(e)).join("\n        ")}
      };`), t.length > 0 && (r += `
      solid:inserts {
        ${t.map((e) => this.anonymizeNT(e)).join("\n        ")}
      };`), r += "   a solid:InsertDeletePatch .\n";
	}
	update(e, t, n, r, i = {}) {
		if (!n) {
			var a = this;
			return new Promise(function(n, o) {
				a.update(e, t, function(e, t, r) {
					t ? n() : o(Error(r));
				}, r, i);
			});
		}
		try {
			var o = this.store, s = e ? oe(e) ? e.statements : e instanceof Array ? e : [e] : [], c = t ? oe(t) ? t.statements : t instanceof Array ? t : [t] : [];
			if (!(s instanceof Array)) throw Error("Type Error " + typeof s + ": " + s);
			if (!(c instanceof Array)) throw Error("Type Error " + typeof c + ": " + c);
			if (s.length === 0 && c.length === 0) return n(null, !0);
			var l = s.length ? s[0].graph : c[0].graph;
			if (!l) {
				let e = "Error patching: statement does not specify which document to patch:" + s[0] + ", " + c[0];
				throw Error(e);
			}
			if (l.termType !== "NamedNode") {
				let e = "Error patching: document not a NamedNode:" + s[0] + ", " + c[0];
				throw Error(e);
			}
			var u = this.patchControlFor(l), d = Date.now(), f = [
				"subject",
				"predicate",
				"object",
				"why"
			], p = ["insert", "delete"], m = {
				delete: s,
				insert: c
			};
			p.map(function(e) {
				m[e].map(function(e) {
					if (!l.equals(e.graph)) throw Error("update: destination " + l + " inconsistent with delete quad " + e.graph);
					f.map(function(t) {
						if (e[t] === void 0) throw Error("update: undefined " + t + " of statement.");
					});
				});
			});
			var h = this.editable(l.value, o);
			if (h === !1) throw Error("Update: Can't make changes in uneditable " + l);
			if (h === void 0) {
				if (r) throw Error("Update: Loaded " + l + "but still can't figure out what editing protocol it supports.");
				this.store.fetcher.load(l).then((r) => {
					this.update(e, t, n, !0, i);
				}, (r) => {
					if (r.response.status === 404) this.update(e, t, n, !0, i);
					else throw Error(`Update: Can't get updatability status ${l} before patching: ${r}`);
				});
				return;
			}
			if (h.indexOf("SPARQL") >= 0 || h.indexOf("N3PATCH") >= 0) {
				var g = h.indexOf("SPARQL") >= 0, _ = [];
				s.length && (_ = this.statementArrayBnodes(s)), c.length && (_ = _.concat(this.statementArrayBnodes(c)));
				var v = this.bnodeContext(_, l), y = g ? this.constructSparqlUpdateQuery(s, c, v) : this.constructN3PatchQuery(s, c, v);
				i.contentType = g ? "application/sparql-update" : "text/n3", u.pendingUpstream = u.pendingUpstream ? u.pendingUpstream + 1 : 1, "upstreamCount" in u && (u.upstreamCount += 1), this.fire(l.value, y, (e, t, r, i) => {
					if (i.elapsedTimeMs = Date.now() - d, t) {
						try {
							o.remove(s);
						} catch (e) {
							t = !1, r = "Remote Ok BUT error deleting " + s.length + " from store!!! " + e;
						}
						for (let e = 0; e < c.length; e++) o.add(c[e].subject, c[e].predicate, c[e].object, l);
					}
					if (n(e, t, r, i), --u.pendingUpstream, u.pendingUpstream === 0 && u.downstreamAction) {
						var a = u.downstreamAction;
						delete u.downstreamAction, a(l);
					}
				}, i);
			} else if (h.indexOf("DAV") >= 0) this.updateDav(l, s, c, n, i);
			else if (h.indexOf("LOCALFILE") >= 0) try {
				this.updateLocalFile(l, s, c, n, i);
			} catch {
				n(l.value, !1, "Exception trying to write back file <" + l.value + ">\n");
			}
			else throw Error("Unhandled edit method: '" + h + "' for " + l);
		} catch (e) {
			n(void 0, !1, "Exception in update: " + e + "\n" + dr(e));
		}
	}
	updateDav(e, t, n, r, i = {}) {
		let a = this.store;
		var o = a.any(e, this.ns.link("request"));
		if (!o) throw Error("No record of our HTTP GET request for document: " + e);
		var s = a.any(o, this.ns.link("response"));
		if (!s) return null;
		var c = a.the(s, this.ns.httph("content-type")).value;
		let l = a.statementsMatching(void 0, void 0, void 0, e).slice();
		for (let e = 0; e < t.length; e++) lr(l, t[e]);
		for (let e = 0; e < n.length; e++) l.push(n[e]);
		let u = this.serialize(e.value, l, c);
		var d = a.the(s, this.ns.httph("content-location")), f;
		return d && (f = dt(d.value, f)), i.contentType = c, i.noMeta = !0, i.body = u, a.fetcher.webOperation("PUT", f, i).then((i) => {
			if (!i.ok) throw Error(i.error);
			for (let e = 0; e < t.length; e++) a.remove(t[e]);
			for (let t = 0; t < n.length; t++) a.add(n[t].subject, n[t].predicate, n[t].object, e);
			r(e.value, i.ok, i.responseText, i);
		}).catch((t) => {
			r(e.value, !1, t.message, t);
		});
	}
	updateLocalFile(e, t, n, r, i = {}) {
		let a = this.store, o = a.statementsMatching(void 0, void 0, void 0, e).slice();
		for (let e = 0; e < t.length; e++) lr(o, t[e]);
		for (let e = 0; e < n.length; e++) o.push(n[e]);
		var s = e.value.lastIndexOf(".");
		if (s < 1) throw Error("Rewriting file: No filename extension: " + e.value);
		var c = e.value.slice(s + 1);
		let l = ef.CONTENT_TYPE_BY_EXT[c];
		if (!l) throw Error("File extension ." + c + " not supported for data write");
		i.body = this.serialize(e.value, o, l), i.contentType = l, a.fetcher.webOperation("PUT", e.value, i).then((i) => {
			if (!i.ok) return r(e.value, !1, i.error);
			for (let e = 0; e < t.length; e++) a.remove(t[e]);
			for (let t = 0; t < n.length; t++) a.add(n[t].subject, n[t].predicate, n[t].object, e);
			r(e.value, !0, "");
		});
	}
	serialize(e, t, n) {
		let r = this.store, i;
		if (typeof t == "string") return t;
		var a = ri(r);
		switch (a.suggestNamespaces(r.namespaces), a.setBase(e), n) {
			case "text/xml":
			case "application/rdf+xml":
				i = a.statementsToXML(t);
				break;
			case "text/n3":
			case "text/turtle":
			case "application/x-turtle":
			case "application/n3":
				i = a.statementsToN3(t);
				break;
			default: throw Error("Content-type " + n + " not supported for data serialization");
		}
		return i;
	}
	put(e, t, n, r) {
		let i = this.store, a;
		return Promise.resolve().then(() => (a = this.serialize(e.value, t, n), i.fetcher.webOperation("PUT", e.value, {
			contentType: n,
			body: a
		}))).then((n) => {
			if (!n.ok) return r(e.value, n.ok, n.error, n);
			delete i.fetcher.nonexistent[e.value], delete i.fetcher.requested[e.value], typeof t != "string" && t.map((e) => {
				i.addStatement(e);
			}), r(e.value, n.ok, "", n);
		}).catch((t) => {
			r(e.value, !1, t.message);
		});
	}
	reload(e, t, n) {
		var r = Date.now();
		e.fetcher.nowOrWhenFetched(t.value, {
			force: !0,
			noMeta: !0,
			clearPreviousData: !0
		}, function(e, i, a) {
			if (!e) n(!1, "Error reloading data: " + i, a);
			else if (a.onErrorWasCalled || a.status !== 200) n(!1, "Non-HTTP error reloading data: " + i, a);
			else {
				var o = Date.now() - r;
				t.reloadTimeTotal ||= 0, t.reloadTimeCount ||= 0, t.reloadTimeTotal += o, t.reloadTimeCount += 1, n(!0);
			}
		});
	}
}, 
// node_modules/rdflib/esm/factories/rdflib-data-factory.js
af = {
	...ns,
	fetcher(e, t) {
		return new ef(e, t);
	},
	graph(e = void 0, t = void 0) {
		return new ta(e, t || { rdfFactory: ns });
	},
	lit(e, t, n) {
		return this.literal("" + e, t || n);
	},
	st(e, t, n, r) {
		return this.quad(e, t, n, r);
	}
}, 
// node_modules/rdflib/esm/updates-via.js
of = class {
	constructor(e, t) {
		this.parent = e, this.via = t, this.connected = !1, this.pending = {}, this.subscribed = {}, this.socket = {};
		try {
			this.socket = new WebSocket(t), this.socket.onopen = this.onOpen, this.socket.onclose = this.onClose, this.socket.onmessage = this.onMessage, this.socket.onerror = this.onError;
		} catch (e) {
			this.onError(e);
		}
	}
	_decode(e) {
		var t, n, r, i = {}, a = function() {
			var n, r, i = e.split("&"), a = [];
			for (n = 0, r = i.length; n < r; n++) t = i[n], a.push(t.split("="));
			return a;
		}(), o, s;
		for (n in a) t = a[n], o = [decodeURIComponent(t[0]), decodeURIComponent(t[1])], r = o[0], s = o[1], i[r] ?? (i[r] = []), i[r].push(s);
		return i;
	}
	_send(e, t, n) {
		var r, i = [
			e,
			t,
			n
		].join(" ");
		return typeof (r = this.socket).send == "function" ? r.send(i) : void 0;
	}
	_subscribe(e) {
		return this._send("sub", e, ""), this.subscribed[e] = !0, this.subscribed[e];
	}
	onClose(e) {
		for (var t in this.connected = !1, this.subscribed) this.pending[t] = !0;
		return this.subscribed = {}, this.subscribed;
	}
	onError(e) {
		throw Error("onError" + e);
	}
	onMessage(e) {
		var t, n = e.data.split(" ");
		if (n[0] === "ping") return typeof (t = this.socket).send == "function" ? t.send("pong " + n.slice(1).join(" ")) : void 0;
		if (n[0] === "pub") return this.parent.onUpdate(n[1], this._decode(n[2]));
	}
	onOpen(e) {
		var t, n;
		for (n in this.connected = !0, t = [], this.pending) delete this.pending[n], t.push(this._subscribe(n));
		return t;
	}
	subscribe(e) {
		return this.connected ? this._subscribe(e) : (this.pending[e] = !0, this.pending[e]);
	}
}, sf = class {
	constructor(e) {
		this.fetcher = e, this.graph = {}, this.via = {}, this.fetcher.addCallback("headers", this.onHeaders);
	}
	onHeaders(e) {
		var t, n, r;
		return e.headers == null || typeof WebSocket > "u" || WebSocket === null || (t = e.headers.etag, r = e.headers["updates-via"], n = e.uri, t && r && (this.graph[n] = {
			etag: t,
			via: r
		}, this.register(r, n))), !0;
	}
	onUpdate(e, t) {
		return this.fetcher.refresh(af.namedNode(e));
	}
	register(e, t) {
		return this.via[e] ?? (this.via[e] = new of(this, e)), this.via[e].subscribe(t);
	}
}, 
// node_modules/rdflib/esm/index.js
cf = /* @__PURE__ */ t({
	BlankNode: () => A,
	Collection: () => _e,
	ConnectedStore: () => sp,
	DataFactory: () => af,
	Empty: () => et,
	Fetcher: () => ef,
	Formula: () => ui,
	IndexedFormula: () => ta,
	Literal: () => he,
	LiveStore: () => cp,
	N3Parser: () => es,
	NamedNode: () => z,
	Namespace: () => en,
	NextId: () => op,
	Node: () => di,
	Query: () => pi,
	RDFParser: () => ed,
	RDFaProcessor: () => gu,
	SPARQLToQuery: () => nf,
	Serializer: () => ri,
	Statement: () => at,
	Store: () => ta,
	UpdateManager: () => rf,
	UpdatesSocket: () => of,
	UpdatesVia: () => sf,
	Util: () => pn,
	Variable: () => mt,
	blankNode: () => gf,
	defaultGraph: () => _f,
	fetcher: () => uf,
	fromNT: () => ip,
	graph: () => df,
	isBlankNode: () => L,
	isCollection: () => M,
	isGraph: () => pe,
	isLiteral: () => le,
	isNamedNode: () => I,
	isPredicate: () => R,
	isQuad: () => ue,
	isRDFObject: () => fe,
	isRDFlibObject: () => N,
	isRDFlibPredicate: () => P,
	isRDFlibSubject: () => se,
	isStatement: () => ae,
	isStore: () => oe,
	isSubject: () => de,
	isTerm: () => F,
	isVariable: () => ce,
	lit: () => ff,
	literal: () => ep,
	log: () => B,
	namedNode: () => mf,
	parse: () => nd,
	quad: () => tp,
	queryToSPARQL: () => tf,
	serialize: () => ai,
	sparqlUpdateParser: () => td,
	st: () => pf,
	sym: () => mf,
	term: () => ap,
	termValue: () => j,
	triple: () => np,
	uri: () => ot,
	variable: () => hf
}), lf = {};
for (let e in af) typeof af[e] == "function" && (lf[e] = af[e].bind(af));
var { fetcher: uf, graph: df, lit: ff, st: pf, namedNode: mf, variable: hf, blankNode: gf, defaultGraph: _f, literal: ep, quad: tp, triple: np } = lf, rp = new ui(), ip = (e) => rp.fromNT(e), ap = di.fromValue, op = A.nextId, sp = class extends ta {
	constructor(e) {
		super(e), p(this, "fetcher", void 0), this.fetcher = new ef(this, {});
	}
}, cp = class extends sp {
	constructor(e) {
		super(e), p(this, "updater", void 0), this.updater = new rf(this);
	}
};
// node_modules/solid-logic/dist/util/debug.esm.js
function lp(...e) {
	console.log(...e);
}
function up(...e) {
	console.warn(...e);
}
function dp(...e) {
	console.error(...e);
}
// node_modules/@uvdsl/solid-oidc-client-browser/dist/esm/web/index.js
var fp = crypto, pp = (e) => e instanceof CryptoKey, mp = async (e, t) => {
	let n = `SHA-${e.slice(-3)}`;
	return new Uint8Array(await fp.subtle.digest(n, t));
}, hp = new TextEncoder(), gp = new TextDecoder();
function _p(...e) {
	let t = e.reduce((e, { length: t }) => e + t, 0), n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
var em = (e) => {
	let t = e;
	typeof t == "string" && (t = hp.encode(t));
	let n = [];
	for (let e = 0; e < t.length; e += 32768) n.push(String.fromCharCode.apply(null, t.subarray(e, e + 32768)));
	return btoa(n.join(""));
}, tm = (e) => em(e).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_"), nm = (e) => {
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}, rm = (e) => {
	let t = e;
	t instanceof Uint8Array && (t = gp.decode(t)), t = t.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
	try {
		return nm(t);
	} catch {
		throw TypeError("The input to be decoded is not correctly encoded.");
	}
}, im = class extends Error {
	constructor(e, t) {
		super(e, t), this.code = "ERR_JOSE_GENERIC", this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
	}
};
im.code = "ERR_JOSE_GENERIC";
var am = class extends im {
	constructor(e, t, n = "unspecified", r = "unspecified") {
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), this.code = "ERR_JWT_CLAIM_VALIDATION_FAILED", this.claim = n, this.reason = r, this.payload = t;
	}
};
am.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
var om = class extends im {
	constructor(e, t, n = "unspecified", r = "unspecified") {
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), this.code = "ERR_JWT_EXPIRED", this.claim = n, this.reason = r, this.payload = t;
	}
};
om.code = "ERR_JWT_EXPIRED";
var sm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JOSE_ALG_NOT_ALLOWED";
	}
};
sm.code = "ERR_JOSE_ALG_NOT_ALLOWED";
var cm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JOSE_NOT_SUPPORTED";
	}
};
cm.code = "ERR_JOSE_NOT_SUPPORTED";
var lm = class extends im {
	constructor(e = "decryption operation failed", t) {
		super(e, t), this.code = "ERR_JWE_DECRYPTION_FAILED";
	}
};
lm.code = "ERR_JWE_DECRYPTION_FAILED";
var um = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JWE_INVALID";
	}
};
um.code = "ERR_JWE_INVALID";
var dm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JWS_INVALID";
	}
};
dm.code = "ERR_JWS_INVALID";
var fm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JWT_INVALID";
	}
};
fm.code = "ERR_JWT_INVALID";
var pm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JWK_INVALID";
	}
};
pm.code = "ERR_JWK_INVALID";
var mm = class extends im {
	constructor() {
		super(...arguments), this.code = "ERR_JWKS_INVALID";
	}
};
mm.code = "ERR_JWKS_INVALID";
var hm = class extends im {
	constructor(e = "no applicable key found in the JSON Web Key Set", t) {
		super(e, t), this.code = "ERR_JWKS_NO_MATCHING_KEY";
	}
};
hm.code = "ERR_JWKS_NO_MATCHING_KEY";
var gm = class extends im {
	constructor(e = "multiple matching keys found in the JSON Web Key Set", t) {
		super(e, t), this.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
	}
};
gm.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
var _m = class extends im {
	constructor(e = "request timed out", t) {
		super(e, t), this.code = "ERR_JWKS_TIMEOUT";
	}
};
_m.code = "ERR_JWKS_TIMEOUT";
var eh = class extends im {
	constructor(e = "signature verification failed", t) {
		super(e, t), this.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
	}
};
eh.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
function th(e, t = "algorithm.name") {
	return /* @__PURE__ */ TypeError(`CryptoKey does not support this operation, its ${t} must be ${e}`);
}
function nh(e, t) {
	return e.name === t;
}
function rh(e) {
	return parseInt(e.name.slice(4), 10);
}
function ih(e) {
	switch (e) {
		case "ES256": return "P-256";
		case "ES384": return "P-384";
		case "ES512": return "P-521";
		default: throw Error("unreachable");
	}
}
function ah(e, t, ...n) {
	switch (t) {
		case "HS256":
		case "HS384":
		case "HS512": {
			if (!nh(e.algorithm, "HMAC")) throw th("HMAC");
			let n = parseInt(t.slice(2), 10);
			if (rh(e.algorithm.hash) !== n) throw th(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "RS256":
		case "RS384":
		case "RS512": {
			if (!nh(e.algorithm, "RSASSA-PKCS1-v1_5")) throw th("RSASSA-PKCS1-v1_5");
			let n = parseInt(t.slice(2), 10);
			if (rh(e.algorithm.hash) !== n) throw th(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "PS256":
		case "PS384":
		case "PS512": {
			if (!nh(e.algorithm, "RSA-PSS")) throw th("RSA-PSS");
			let n = parseInt(t.slice(2), 10);
			if (rh(e.algorithm.hash) !== n) throw th(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "EdDSA":
			if (e.algorithm.name !== "Ed25519" && e.algorithm.name !== "Ed448") throw th("Ed25519 or Ed448");
			break;
		case "Ed25519":
			if (!nh(e.algorithm, "Ed25519")) throw th("Ed25519");
			break;
		case "ES256":
		case "ES384":
		case "ES512": {
			if (!nh(e.algorithm, "ECDSA")) throw th("ECDSA");
			let n = ih(t);
			if (e.algorithm.namedCurve !== n) throw th(n, "algorithm.namedCurve");
			break;
		}
		default: throw TypeError("CryptoKey does not support this operation");
	}
	{
		let t = e;
		if (n.length && !n.some((e) => t.usages.includes(e))) {
			let e = "CryptoKey does not support this operation, its usages must include ";
			if (n.length > 2) {
				let t = n.pop();
				e += `one of ${n.join(", ")}, or ${t}.`;
			} else n.length === 2 ? e += `one of ${n[0]} or ${n[1]}.` : e += `${n[0]}.`;
			throw TypeError(e);
		}
	}
}
function oh(e, t, ...n) {
	if ((n = n.filter(Boolean)).length > 2) {
		let t = n.pop();
		e += `one of type ${n.join(", ")}, or ${t}.`;
	} else n.length === 2 ? e += `one of type ${n[0]} or ${n[1]}.` : e += `of type ${n[0]}.`;
	return t == null ? e += ` Received ${t}` : typeof t == "function" && t.name ? e += ` Received function ${t.name}` : typeof t == "object" && t && t.constructor?.name && (e += ` Received an instance of ${t.constructor.name}`), e;
}
var sh = (e, ...t) => oh("Key must be ", e, ...t);
function ch(e, t, ...n) {
	return oh(`Key for the ${e} algorithm must be `, t, ...n);
}
var lh = (e) => pp(e) ? !0 : e?.[Symbol.toStringTag] === "KeyObject", uh = ["CryptoKey"], dh = (...e) => {
	let t = e.filter(Boolean), n;
	if (t.length === 0 || t.length === 1) return !0;
	for (let e of t) {
		let t = Object.keys(e);
		if (!n || n.size === 0) n = new Set(t);
		else for (let e of t) {
			if (n.has(e)) return !1;
			n.add(e);
		}
	}
	return !0;
};
function fh(e) {
	if (!(typeof e == "object" && e) || Object.prototype.toString.call(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
var ph = (e, t) => {
	if (e.startsWith("RS") || e.startsWith("PS")) {
		let { modulusLength: n } = t.algorithm;
		if (typeof n != "number" || n < 2048) throw TypeError(`${e} requires key modulusLength to be 2048 bits or larger`);
	}
};
function mh(e) {
	return fh(e) && typeof e.kty == "string";
}
function hh(e) {
	return e.kty !== "oct" && typeof e.d == "string";
}
function gh(e) {
	return e.kty !== "oct" && e.d === void 0;
}
var _h = async (e) => {
	if (!e.alg) throw TypeError("\"alg\" argument is required when \"jwk.alg\" is not present");
	let { algorithm: t, keyUsages: n } = function(e) {
		let t, n;
		switch (e.kty) {
			case "RSA":
				switch (e.alg) {
					case "PS256":
					case "PS384":
					case "PS512":
						t = {
							name: "RSA-PSS",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RS256":
					case "RS384":
					case "RS512":
						t = {
							name: "RSASSA-PKCS1-v1_5",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RSA-OAEP":
					case "RSA-OAEP-256":
					case "RSA-OAEP-384":
					case "RSA-OAEP-512":
						t = {
							name: "RSA-OAEP",
							hash: `SHA-${parseInt(e.alg.slice(-3), 10) || 1}`
						}, n = e.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
						break;
					default: throw new cm("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			case "EC":
				switch (e.alg) {
					case "ES256":
						t = {
							name: "ECDSA",
							namedCurve: "P-256"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ES384":
						t = {
							name: "ECDSA",
							namedCurve: "P-384"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ES512":
						t = {
							name: "ECDSA",
							namedCurve: "P-521"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = {
							name: "ECDH",
							namedCurve: e.crv
						}, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new cm("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			case "OKP":
				switch (e.alg) {
					case "Ed25519":
						t = { name: "Ed25519" }, n = e.d ? ["sign"] : ["verify"];
						break;
					case "EdDSA":
						t = { name: e.crv }, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = { name: e.crv }, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new cm("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			default: throw new cm("Invalid or unsupported JWK \"kty\" (Key Type) Parameter value");
		}
		return {
			algorithm: t,
			keyUsages: n
		};
	}(e), r = [
		t,
		e.ext ?? !1,
		e.key_ops ?? n
	], i = { ...e };
	return delete i.alg, delete i.use, fp.subtle.importKey("jwk", i, ...r);
}, eg = (e) => rm(e), tg, ng, rg = (e) => e?.[Symbol.toStringTag] === "KeyObject", ig = async (e, t, n, r, i = !1) => {
	let a = e.get(t);
	if (a?.[r]) return a[r];
	let o = await _h({
		...n,
		alg: r
	});
	return i && Object.freeze(t), a ? a[r] = o : e.set(t, { [r]: o }), o;
}, ag = {
	normalizePublicKey: (e, t) => {
		if (rg(e)) {
			let n = e.export({ format: "jwk" });
			return delete n.d, delete n.dp, delete n.dq, delete n.p, delete n.q, delete n.qi, n.k ? eg(n.k) : (ng ||= /* @__PURE__ */ new WeakMap(), ig(ng, e, n, t));
		}
		return mh(e) ? e.k ? rm(e.k) : (ng ||= /* @__PURE__ */ new WeakMap(), ig(ng, e, e, t, !0)) : e;
	},
	normalizePrivateKey: (e, t) => {
		if (rg(e)) {
			let n = e.export({ format: "jwk" });
			return n.k ? eg(n.k) : (tg ||= /* @__PURE__ */ new WeakMap(), ig(tg, e, n, t));
		}
		return mh(e) ? e.k ? rm(e.k) : (tg ||= /* @__PURE__ */ new WeakMap(), ig(tg, e, e, t, !0)) : e;
	}
};
async function og(e, t) {
	if (!fh(e)) throw TypeError("JWK must be an object");
	switch (t ||= e.alg, e.kty) {
		case "oct":
			if (typeof e.k != "string" || !e.k) throw TypeError("missing \"k\" (Key Value) Parameter value");
			return rm(e.k);
		case "RSA": if ("oth" in e && e.oth !== void 0) throw new cm("RSA JWK \"oth\" (Other Primes Info) Parameter value is not supported");
		case "EC":
		case "OKP": return _h({
			...e,
			alg: t
		});
		default: throw new cm("Unsupported \"kty\" (Key Type) Parameter value");
	}
}
var sg = (e) => e?.[Symbol.toStringTag], cg = (e, t, n) => {
	if (t.use !== void 0 && t.use !== "sig") throw TypeError("Invalid key for this operation, when present its use must be sig");
	if (t.key_ops !== void 0 && t.key_ops.includes?.(n) !== !0) throw TypeError(`Invalid key for this operation, when present its key_ops must include ${n}`);
	if (t.alg !== void 0 && t.alg !== e) throw TypeError(`Invalid key for this operation, when present its alg must be ${e}`);
	return !0;
}, lg = (e, t, n, r) => {
	if (!(t instanceof Uint8Array)) {
		if (r && mh(t)) {
			if (function(e) {
				return mh(e) && e.kty === "oct" && typeof e.k == "string";
			}(t) && cg(e, t, n)) return;
			throw TypeError("JSON Web Key for symmetric algorithms must have JWK \"kty\" (Key Type) equal to \"oct\" and the JWK \"k\" (Key Value) present");
		}
		if (!lh(t)) throw TypeError(ch(e, t, ...uh, "Uint8Array", r ? "JSON Web Key" : null));
		if (t.type !== "secret") throw TypeError(`${sg(t)} instances for symmetric algorithms must be of type "secret"`);
	}
}, ug = (e, t, n, r) => {
	if (r && mh(t)) switch (n) {
		case "sign":
			if (hh(t) && cg(e, t, n)) return;
			throw TypeError("JSON Web Key for this operation be a private JWK");
		case "verify":
			if (gh(t) && cg(e, t, n)) return;
			throw TypeError("JSON Web Key for this operation be a public JWK");
	}
	if (!lh(t)) throw TypeError(ch(e, t, ...uh, r ? "JSON Web Key" : null));
	if (t.type === "secret") throw TypeError(`${sg(t)} instances for asymmetric algorithms must not be of type "secret"`);
	if (n === "sign" && t.type === "public") throw TypeError(`${sg(t)} instances for asymmetric algorithm signing must be of type "private"`);
	if (n === "decrypt" && t.type === "public") throw TypeError(`${sg(t)} instances for asymmetric algorithm decryption must be of type "private"`);
	if (t.algorithm && n === "verify" && t.type === "private") throw TypeError(`${sg(t)} instances for asymmetric algorithm verifying must be of type "public"`);
	if (t.algorithm && n === "encrypt" && t.type === "private") throw TypeError(`${sg(t)} instances for asymmetric algorithm encryption must be of type "public"`);
};
function dg(e, t, n, r) {
	t.startsWith("HS") || t === "dir" || t.startsWith("PBES2") || /^A\d{3}(?:GCM)?KW$/.test(t) ? lg(t, n, r, e) : ug(t, n, r, e);
}
dg.bind(void 0, !1);
var fg = dg.bind(void 0, !0);
function pg(e, t, n, r, i) {
	if (i.crit !== void 0 && r?.crit === void 0) throw new e("\"crit\" (Critical) Header Parameter MUST be integrity protected");
	if (!r || r.crit === void 0) return /* @__PURE__ */ new Set();
	if (!Array.isArray(r.crit) || r.crit.length === 0 || r.crit.some((e) => typeof e != "string" || e.length === 0)) throw new e("\"crit\" (Critical) Header Parameter MUST be an array of non-empty strings when present");
	let a;
	a = n === void 0 ? t : new Map([...Object.entries(n), ...t.entries()]);
	for (let t of r.crit) {
		if (!a.has(t)) throw new cm(`Extension Header Parameter "${t}" is not recognized`);
		if (i[t] === void 0) throw new e(`Extension Header Parameter "${t}" is missing`);
		if (a.get(t) && r[t] === void 0) throw new e(`Extension Header Parameter "${t}" MUST be integrity protected`);
	}
	return new Set(r.crit);
}
var mg = (e, t) => {
	if (t !== void 0 && (!Array.isArray(t) || t.some((e) => typeof e != "string"))) throw TypeError(`"${e}" option must be an array of strings`);
	if (t) return new Set(t);
}, hg = async (e) => {
	if (e instanceof Uint8Array) return {
		kty: "oct",
		k: tm(e)
	};
	if (!pp(e)) throw TypeError(sh(e, ...uh, "Uint8Array"));
	if (!e.extractable) throw TypeError("non-extractable CryptoKey cannot be exported as a JWK");
	let { ext: t, key_ops: n, alg: r, use: i, ...a } = await fp.subtle.exportKey("jwk", e);
	return a;
};
async function gg(e) {
	return hg(e);
}
function _g(e, t) {
	let n = `SHA-${e.slice(-3)}`;
	switch (e) {
		case "HS256":
		case "HS384":
		case "HS512": return {
			hash: n,
			name: "HMAC"
		};
		case "PS256":
		case "PS384":
		case "PS512": return {
			hash: n,
			name: "RSA-PSS",
			saltLength: e.slice(-3) >> 3
		};
		case "RS256":
		case "RS384":
		case "RS512": return {
			hash: n,
			name: "RSASSA-PKCS1-v1_5"
		};
		case "ES256":
		case "ES384":
		case "ES512": return {
			hash: n,
			name: "ECDSA",
			namedCurve: t.namedCurve
		};
		case "Ed25519": return { name: "Ed25519" };
		case "EdDSA": return { name: t.name };
		default: throw new cm(`alg ${e} is not supported either by JOSE or your javascript runtime`);
	}
}
async function e_(e, t, n) {
	if (n === "sign" && (t = await ag.normalizePrivateKey(t, e)), n === "verify" && (t = await ag.normalizePublicKey(t, e)), pp(t)) return ah(t, e, n), t;
	if (t instanceof Uint8Array) {
		if (!e.startsWith("HS")) throw TypeError(sh(t, ...uh));
		return fp.subtle.importKey("raw", t, {
			hash: `SHA-${e.slice(-3)}`,
			name: "HMAC"
		}, !1, [n]);
	}
	throw TypeError(sh(t, ...uh, "Uint8Array", "JSON Web Key"));
}
var t_ = async (e, t, n, r) => {
	let i = await e_(e, t, "verify");
	ph(e, i);
	let a = _g(e, i.algorithm);
	try {
		return await fp.subtle.verify(a, i, n, r);
	} catch {
		return !1;
	}
};
async function n_(e, t, n) {
	if (!fh(e)) throw new dm("Flattened JWS must be an object");
	if (e.protected === void 0 && e.header === void 0) throw new dm("Flattened JWS must have either of the \"protected\" or \"header\" members");
	if (e.protected !== void 0 && typeof e.protected != "string") throw new dm("JWS Protected Header incorrect type");
	if (e.payload === void 0) throw new dm("JWS Payload missing");
	if (typeof e.signature != "string") throw new dm("JWS Signature missing or incorrect type");
	if (e.header !== void 0 && !fh(e.header)) throw new dm("JWS Unprotected Header incorrect type");
	let r = {};
	if (e.protected) try {
		let t = rm(e.protected);
		r = JSON.parse(gp.decode(t));
	} catch {
		throw new dm("JWS Protected Header is invalid");
	}
	if (!dh(r, e.header)) throw new dm("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
	let i = {
		...r,
		...e.header
	}, a = pg(dm, /* @__PURE__ */ new Map([["b64", !0]]), n?.crit, r, i), o = !0;
	if (a.has("b64") && typeof (o = r.b64) != "boolean") throw new dm("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
	let { alg: s } = i;
	if (typeof s != "string" || !s) throw new dm("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
	let c = n && mg("algorithms", n.algorithms);
	if (c && !c.has(s)) throw new sm("\"alg\" (Algorithm) Header Parameter value not allowed");
	if (o) {
		if (typeof e.payload != "string") throw new dm("JWS Payload must be a string");
	} else if (typeof e.payload != "string" && !(e.payload instanceof Uint8Array)) throw new dm("JWS Payload must be a string or an Uint8Array instance");
	let l = !1;
	typeof t == "function" ? (t = await t(r, e), l = !0, fg(s, t, "verify"), mh(t) && (t = await og(t, s))) : fg(s, t, "verify");
	let u = _p(hp.encode(e.protected ?? ""), hp.encode("."), typeof e.payload == "string" ? hp.encode(e.payload) : e.payload), d, f;
	try {
		d = rm(e.signature);
	} catch {
		throw new dm("Failed to base64url decode the signature");
	}
	if (!await t_(s, t, d, u)) throw new eh();
	if (o) try {
		f = rm(e.payload);
	} catch {
		throw new dm("Failed to base64url decode the payload");
	}
	else f = typeof e.payload == "string" ? hp.encode(e.payload) : e.payload;
	let p = { payload: f };
	return e.protected !== void 0 && (p.protectedHeader = r), e.header !== void 0 && (p.unprotectedHeader = e.header), l ? {
		...p,
		key: t
	} : p;
}
async function r_(e, t, n) {
	if (e instanceof Uint8Array && (e = gp.decode(e)), typeof e != "string") throw new dm("Compact JWS must be a string or Uint8Array");
	let { 0: r, 1: i, 2: a, length: o } = e.split(".");
	if (o !== 3) throw new dm("Invalid Compact JWS");
	let s = await n_({
		payload: i,
		protected: r,
		signature: a
	}, t, n), c = {
		payload: s.payload,
		protectedHeader: s.protectedHeader
	};
	return typeof t == "function" ? {
		...c,
		key: s.key
	} : c;
}
var i_ = (e) => Math.floor(e.getTime() / 1e3), a_ = 60, o_ = 3600, s_ = o_ * 24, c_ = s_ * 7, l_ = s_ * 365.25, u_ = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i, d_ = (e) => {
	let t = u_.exec(e);
	if (!t || t[4] && t[1]) throw TypeError("Invalid time period format");
	let n = parseFloat(t[2]), r = t[3].toLowerCase(), i;
	switch (r) {
		case "sec":
		case "secs":
		case "second":
		case "seconds":
		case "s":
			i = Math.round(n);
			break;
		case "minute":
		case "minutes":
		case "min":
		case "mins":
		case "m":
			i = Math.round(n * a_);
			break;
		case "hour":
		case "hours":
		case "hr":
		case "hrs":
		case "h":
			i = Math.round(n * o_);
			break;
		case "day":
		case "days":
		case "d":
			i = Math.round(n * s_);
			break;
		case "week":
		case "weeks":
		case "w":
			i = Math.round(n * c_);
			break;
		default: i = Math.round(n * l_);
	}
	return t[1] === "-" || t[4] === "ago" ? -i : i;
}, f_ = (e) => e.toLowerCase().replace(/^application\//, ""), p_ = (e, t, n = {}) => {
	let r;
	try {
		r = JSON.parse(gp.decode(t));
	} catch {}
	if (!fh(r)) throw new fm("JWT Claims Set must be a top-level JSON object");
	let { typ: i } = n;
	if (i && (typeof e.typ != "string" || f_(e.typ) !== f_(i))) throw new am("unexpected \"typ\" JWT header value", r, "typ", "check_failed");
	let { requiredClaims: a = [], issuer: o, subject: s, audience: c, maxTokenAge: l } = n, u = [...a], d;
	l !== void 0 && u.push("iat"), c !== void 0 && u.push("aud"), s !== void 0 && u.push("sub"), o !== void 0 && u.push("iss");
	for (let e of new Set(u.reverse())) if (!(e in r)) throw new am(`missing required "${e}" claim`, r, e, "missing");
	if (o && !(Array.isArray(o) ? o : [o]).includes(r.iss)) throw new am("unexpected \"iss\" claim value", r, "iss", "check_failed");
	if (s && r.sub !== s) throw new am("unexpected \"sub\" claim value", r, "sub", "check_failed");
	if (c && !((e, t) => typeof e == "string" ? t.includes(e) : Array.isArray(e) ? t.some(Set.prototype.has.bind(new Set(e))) : !1)(r.aud, typeof c == "string" ? [c] : c)) throw new am("unexpected \"aud\" claim value", r, "aud", "check_failed");
	switch (typeof n.clockTolerance) {
		case "string":
			d = d_(n.clockTolerance);
			break;
		case "number":
			d = n.clockTolerance;
			break;
		case "undefined":
			d = 0;
			break;
		default: throw TypeError("Invalid clockTolerance option type");
	}
	let { currentDate: f } = n, p = i_(f || /* @__PURE__ */ new Date());
	if ((r.iat !== void 0 || l) && typeof r.iat != "number") throw new am("\"iat\" claim must be a number", r, "iat", "invalid");
	if (r.nbf !== void 0) {
		if (typeof r.nbf != "number") throw new am("\"nbf\" claim must be a number", r, "nbf", "invalid");
		if (r.nbf > p + d) throw new am("\"nbf\" claim timestamp check failed", r, "nbf", "check_failed");
	}
	if (r.exp !== void 0) {
		if (typeof r.exp != "number") throw new am("\"exp\" claim must be a number", r, "exp", "invalid");
		if (r.exp <= p - d) throw new om("\"exp\" claim timestamp check failed", r, "exp", "check_failed");
	}
	if (l) {
		let e = p - r.iat, t = typeof l == "number" ? l : d_(l);
		if (e - d > t) throw new om("\"iat\" claim timestamp check failed (too far in the past)", r, "iat", "check_failed");
		if (e < 0 - d) throw new am("\"iat\" claim timestamp check failed (it should be in the past)", r, "iat", "check_failed");
	}
	return r;
};
async function m_(e, t, n) {
	let r = await r_(e, t, n);
	if (r.protectedHeader.crit?.includes("b64") && r.protectedHeader.b64 === !1) throw new fm("JWTs MUST NOT use unencoded payload");
	let i = {
		payload: p_(r.protectedHeader, r.payload, n),
		protectedHeader: r.protectedHeader
	};
	return typeof t == "function" ? {
		...i,
		key: r.key
	} : i;
}
var h_ = async (e, t, n) => {
	let r = await e_(e, t, "sign");
	ph(e, r);
	let i = await fp.subtle.sign(_g(e, r.algorithm), r, n);
	return new Uint8Array(i);
}, g_ = class {
	constructor(e) {
		if (!(e instanceof Uint8Array)) throw TypeError("payload must be an instance of Uint8Array");
		this._payload = e;
	}
	setProtectedHeader(e) {
		if (this._protectedHeader) throw TypeError("setProtectedHeader can only be called once");
		return this._protectedHeader = e, this;
	}
	setUnprotectedHeader(e) {
		if (this._unprotectedHeader) throw TypeError("setUnprotectedHeader can only be called once");
		return this._unprotectedHeader = e, this;
	}
	async sign(e, t) {
		if (!this._protectedHeader && !this._unprotectedHeader) throw new dm("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
		if (!dh(this._protectedHeader, this._unprotectedHeader)) throw new dm("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
		let n = {
			...this._protectedHeader,
			...this._unprotectedHeader
		}, r = pg(dm, /* @__PURE__ */ new Map([["b64", !0]]), t?.crit, this._protectedHeader, n), i = !0;
		if (r.has("b64") && typeof (i = this._protectedHeader.b64) != "boolean") throw new dm("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
		let { alg: a } = n;
		if (typeof a != "string" || !a) throw new dm("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
		fg(a, e, "sign");
		let o = this._payload, s;
		i && (o = hp.encode(tm(o))), s = this._protectedHeader ? hp.encode(tm(JSON.stringify(this._protectedHeader))) : hp.encode("");
		let c = {
			signature: tm(await h_(a, e, _p(s, hp.encode("."), o))),
			payload: ""
		};
		return i && (c.payload = gp.decode(o)), this._unprotectedHeader && (c.header = this._unprotectedHeader), this._protectedHeader && (c.protected = gp.decode(s)), c;
	}
}, __ = class {
	constructor(e) {
		this._flattened = new g_(e);
	}
	setProtectedHeader(e) {
		return this._flattened.setProtectedHeader(e), this;
	}
	async sign(e, t) {
		let n = await this._flattened.sign(e, t);
		if (n.payload === void 0) throw TypeError("use the flattened module for creating JWS with b64: false");
		return `${n.protected}.${n.payload}.${n.signature}`;
	}
};
function e1(e, t) {
	if (!Number.isFinite(t)) throw TypeError(`Invalid ${e} input`);
	return t;
}
var t1 = class {
	constructor(e = {}) {
		if (!fh(e)) throw TypeError("JWT Claims Set MUST be an object");
		this._payload = e;
	}
	setIssuer(e) {
		return this._payload = {
			...this._payload,
			iss: e
		}, this;
	}
	setSubject(e) {
		return this._payload = {
			...this._payload,
			sub: e
		}, this;
	}
	setAudience(e) {
		return this._payload = {
			...this._payload,
			aud: e
		}, this;
	}
	setJti(e) {
		return this._payload = {
			...this._payload,
			jti: e
		}, this;
	}
	setNotBefore(e) {
		return this._payload = typeof e == "number" ? {
			...this._payload,
			nbf: e1("setNotBefore", e)
		} : e instanceof Date ? {
			...this._payload,
			nbf: e1("setNotBefore", i_(e))
		} : {
			...this._payload,
			nbf: i_(/* @__PURE__ */ new Date()) + d_(e)
		}, this;
	}
	setExpirationTime(e) {
		return this._payload = typeof e == "number" ? {
			...this._payload,
			exp: e1("setExpirationTime", e)
		} : e instanceof Date ? {
			...this._payload,
			exp: e1("setExpirationTime", i_(e))
		} : {
			...this._payload,
			exp: i_(/* @__PURE__ */ new Date()) + d_(e)
		}, this;
	}
	setIssuedAt(e) {
		return this._payload = e === void 0 ? {
			...this._payload,
			iat: i_(/* @__PURE__ */ new Date())
		} : e instanceof Date ? {
			...this._payload,
			iat: e1("setIssuedAt", i_(e))
		} : typeof e == "string" ? {
			...this._payload,
			iat: e1("setIssuedAt", i_(/* @__PURE__ */ new Date()) + d_(e))
		} : {
			...this._payload,
			iat: e1("setIssuedAt", e)
		}, this;
	}
}, n1 = class extends t1 {
	setProtectedHeader(e) {
		return this._protectedHeader = e, this;
	}
	async sign(e, t) {
		let n = new __(hp.encode(JSON.stringify(this._payload)));
		if (n.setProtectedHeader(this._protectedHeader), Array.isArray(this._protectedHeader?.crit) && this._protectedHeader.crit.includes("b64") && this._protectedHeader.b64 === !1) throw new fm("JWTs MUST NOT use unencoded payload");
		return n.sign(e, t);
	}
}, r1 = (e, t) => {
	if (typeof e != "string" || !e) throw new pm(`${t} missing or invalid`);
};
async function i1(e, t) {
	if (!fh(e)) throw TypeError("JWK must be an object");
	if ((t ??= "sha256") !== "sha256" && t !== "sha384" && t !== "sha512") throw TypeError("digestAlgorithm must one of \"sha256\", \"sha384\", or \"sha512\"");
	let n;
	switch (e.kty) {
		case "EC":
			r1(e.crv, "\"crv\" (Curve) Parameter"), r1(e.x, "\"x\" (X Coordinate) Parameter"), r1(e.y, "\"y\" (Y Coordinate) Parameter"), n = {
				crv: e.crv,
				kty: e.kty,
				x: e.x,
				y: e.y
			};
			break;
		case "OKP":
			r1(e.crv, "\"crv\" (Subtype of Key Pair) Parameter"), r1(e.x, "\"x\" (Public Key) Parameter"), n = {
				crv: e.crv,
				kty: e.kty,
				x: e.x
			};
			break;
		case "RSA":
			r1(e.e, "\"e\" (Exponent) Parameter"), r1(e.n, "\"n\" (Modulus) Parameter"), n = {
				e: e.e,
				kty: e.kty,
				n: e.n
			};
			break;
		case "oct":
			r1(e.k, "\"k\" (Key Value) Parameter"), n = {
				k: e.k,
				kty: e.kty
			};
			break;
		default: throw new cm("\"kty\" (Key Type) Parameter missing or unsupported");
	}
	let r = hp.encode(JSON.stringify(n));
	return tm(await mp(t, r));
}
function a1(e) {
	return fh(e);
}
function o1(e) {
	return typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
var s1 = class {
	constructor(e) {
		if (this._cached = /* @__PURE__ */ new WeakMap(), !(e && typeof e == "object" && Array.isArray(e.keys) && e.keys.every(a1))) throw new mm("JSON Web Key Set malformed");
		this._jwks = o1(e);
	}
	async getKey(e, t) {
		let { alg: n, kid: r } = {
			...e,
			...t?.header
		}, i = function(e) {
			switch (typeof e == "string" && e.slice(0, 2)) {
				case "RS":
				case "PS": return "RSA";
				case "ES": return "EC";
				case "Ed": return "OKP";
				default: throw new cm("Unsupported \"alg\" value for a JSON Web Key Set");
			}
		}(n), a = this._jwks.keys.filter((e) => {
			let t = i === e.kty;
			if (t && typeof r == "string" && (t = r === e.kid), t && typeof e.alg == "string" && (t = n === e.alg), t && typeof e.use == "string" && (t = e.use === "sig"), t && Array.isArray(e.key_ops) && (t = e.key_ops.includes("verify")), t) switch (n) {
				case "ES256":
					t = e.crv === "P-256";
					break;
				case "ES256K":
					t = e.crv === "secp256k1";
					break;
				case "ES384":
					t = e.crv === "P-384";
					break;
				case "ES512":
					t = e.crv === "P-521";
					break;
				case "Ed25519":
					t = e.crv === "Ed25519";
					break;
				case "EdDSA": t = e.crv === "Ed25519" || e.crv === "Ed448";
			}
			return t;
		}), { 0: o, length: s } = a;
		if (s === 0) throw new hm();
		if (s !== 1) {
			let e = new gm(), { _cached: t } = this;
			throw e[Symbol.asyncIterator] = async function* () {
				for (let e of a) try {
					yield await c1(t, e, n);
				} catch {}
			}, e;
		}
		return c1(this._cached, o, n);
	}
};
async function c1(e, t, n) {
	let r = e.get(t) || e.set(t, {}).get(t);
	if (r[n] === void 0) {
		let e = await og({
			...t,
			ext: !0
		}, n);
		if (e instanceof Uint8Array || e.type !== "public") throw new mm("JSON Web Key Set members must be public keys");
		r[n] = e;
	}
	return r[n];
}
function l1(e) {
	let t = new s1(e), n = async (e, n) => t.getKey(e, n);
	return Object.defineProperties(n, { jwks: {
		value: () => o1(t._jwks),
		enumerable: !0,
		configurable: !1,
		writable: !1
	} }), n;
}
var u1 = async (e, t, n) => {
	let r, i, a = !1;
	typeof AbortController == "function" && (r = new AbortController(), i = setTimeout(() => {
		a = !0, r.abort();
	}, t));
	let o = await fetch(e.href, {
		signal: r ? r.signal : void 0,
		redirect: "manual",
		headers: n.headers
	}).catch((e) => {
		throw a ? new _m() : e;
	});
	if (i !== void 0 && clearTimeout(i), o.status !== 200) throw new im("Expected 200 OK from the JSON Web Key Set HTTP response");
	try {
		return await o.json();
	} catch {
		throw new im("Failed to parse the JSON Web Key Set HTTP response as JSON");
	}
}, d1;
typeof navigator < "u" && navigator.userAgent?.startsWith?.("Mozilla/5.0 ") || (d1 = "jose/v5.10.0");
var f1 = Symbol(), p1 = class {
	constructor(e, t) {
		if (!(e instanceof URL)) throw TypeError("url must be an instance of URL");
		this._url = new URL(e.href), this._options = {
			agent: t?.agent,
			headers: t?.headers
		}, this._timeoutDuration = typeof t?.timeoutDuration == "number" ? t?.timeoutDuration : 5e3, this._cooldownDuration = typeof t?.cooldownDuration == "number" ? t?.cooldownDuration : 3e4, this._cacheMaxAge = typeof t?.cacheMaxAge == "number" ? t?.cacheMaxAge : 6e5, t?.[f1] !== void 0 && (this._cache = t?.[f1], function(e, t) {
			return !(typeof e != "object" || !e || !("uat" in e) || typeof e.uat != "number" || Date.now() - e.uat >= t || !("jwks" in e) || !fh(e.jwks) || !Array.isArray(e.jwks.keys) || !Array.prototype.every.call(e.jwks.keys, fh));
		}(t?.[f1], this._cacheMaxAge) && (this._jwksTimestamp = this._cache.uat, this._local = l1(this._cache.jwks)));
	}
	coolingDown() {
		return typeof this._jwksTimestamp == "number" && Date.now() < this._jwksTimestamp + this._cooldownDuration;
	}
	fresh() {
		return typeof this._jwksTimestamp == "number" && Date.now() < this._jwksTimestamp + this._cacheMaxAge;
	}
	async getKey(e, t) {
		this._local && this.fresh() || await this.reload();
		try {
			return await this._local(e, t);
		} catch (n) {
			if (n instanceof hm && this.coolingDown() === !1) return await this.reload(), this._local(e, t);
			throw n;
		}
	}
	async reload() {
		this._pendingFetch && (typeof WebSocketPair < "u" || typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel") && (this._pendingFetch = void 0);
		let e = new Headers(this._options.headers);
		d1 && !e.has("User-Agent") && (e.set("User-Agent", d1), this._options.headers = Object.fromEntries(e.entries())), this._pendingFetch ||= u1(this._url, this._timeoutDuration, this._options).then((e) => {
			this._local = l1(e), this._cache && (this._cache.uat = Date.now(), this._cache.jwks = e), this._jwksTimestamp = Date.now(), this._pendingFetch = void 0;
		}).catch((e) => {
			throw this._pendingFetch = void 0, e;
		}), await this._pendingFetch;
	}
};
function m1(e, t) {
	let n = new p1(e, t), r = async (e, t) => n.getKey(e, t);
	return Object.defineProperties(r, {
		coolingDown: {
			get: () => n.coolingDown(),
			enumerable: !0,
			configurable: !1
		},
		fresh: {
			get: () => n.fresh(),
			enumerable: !0,
			configurable: !1
		},
		reload: {
			value: () => n.reload(),
			enumerable: !0,
			configurable: !1,
			writable: !1
		},
		reloading: {
			get: () => !!n._pendingFetch,
			enumerable: !0,
			configurable: !1
		},
		jwks: {
			value: () => n._local?.jwks(),
			enumerable: !0,
			configurable: !1,
			writable: !1
		}
	}), r;
}
var h1 = rm;
function g1(e) {
	if (typeof e != "string") throw new fm("JWTs must use Compact JWS serialization, JWT must be a string");
	let { 1: t, length: n } = e.split("."), r, i;
	if (n === 5) throw new fm("Only JWTs using Compact JWS serialization can be decoded");
	if (n !== 3) throw new fm("Invalid JWT");
	if (!t) throw new fm("JWTs must contain a payload");
	try {
		r = h1(t);
	} catch {
		throw new fm("Failed to base64url decode the payload");
	}
	try {
		i = JSON.parse(gp.decode(r));
	} catch {
		throw new fm("Failed to parse the decoded payload as JSON");
	}
	if (!fh(i)) throw new fm("Invalid JWT Claims Set");
	return i;
}
function _1(e) {
	let t = e?.modulusLength ?? 2048;
	if (typeof t != "number" || t < 2048) throw new cm("Invalid or unsupported modulusLength option provided, 2048 bits or larger keys must be used");
	return t;
}
async function e0(e, t) {
	let n, r;
	switch (e) {
		case "PS256":
		case "PS384":
		case "PS512":
			n = {
				name: "RSA-PSS",
				hash: `SHA-${e.slice(-3)}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: _1(t)
			}, r = ["sign", "verify"];
			break;
		case "RS256":
		case "RS384":
		case "RS512":
			n = {
				name: "RSASSA-PKCS1-v1_5",
				hash: `SHA-${e.slice(-3)}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: _1(t)
			}, r = ["sign", "verify"];
			break;
		case "RSA-OAEP":
		case "RSA-OAEP-256":
		case "RSA-OAEP-384":
		case "RSA-OAEP-512":
			n = {
				name: "RSA-OAEP",
				hash: `SHA-${parseInt(e.slice(-3), 10) || 1}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: _1(t)
			}, r = [
				"decrypt",
				"unwrapKey",
				"encrypt",
				"wrapKey"
			];
			break;
		case "ES256":
			n = {
				name: "ECDSA",
				namedCurve: "P-256"
			}, r = ["sign", "verify"];
			break;
		case "ES384":
			n = {
				name: "ECDSA",
				namedCurve: "P-384"
			}, r = ["sign", "verify"];
			break;
		case "ES512":
			n = {
				name: "ECDSA",
				namedCurve: "P-521"
			}, r = ["sign", "verify"];
			break;
		case "Ed25519":
			n = { name: "Ed25519" }, r = ["sign", "verify"];
			break;
		case "EdDSA": {
			r = ["sign", "verify"];
			let e = t?.crv ?? "Ed25519";
			switch (e) {
				case "Ed25519":
				case "Ed448":
					n = { name: e };
					break;
				default: throw new cm("Invalid or unsupported crv option provided");
			}
			break;
		}
		case "ECDH-ES":
		case "ECDH-ES+A128KW":
		case "ECDH-ES+A192KW":
		case "ECDH-ES+A256KW": {
			r = ["deriveKey", "deriveBits"];
			let e = t?.crv ?? "P-256";
			switch (e) {
				case "P-256":
				case "P-384":
				case "P-521":
					n = {
						name: "ECDH",
						namedCurve: e
					};
					break;
				case "X25519":
				case "X448":
					n = { name: e };
					break;
				default: throw new cm("Invalid or unsupported crv option provided, supported values are P-256, P-384, P-521, X25519, and X448");
			}
			break;
		}
		default: throw new cm("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
	}
	return fp.subtle.generateKey(n, t?.extractable ?? !1, r);
}
async function t0(e, t) {
	return e0(e, t);
}
var n0 = async (e, t) => {
	let n = {
		...t,
		grant_types: ["authorization_code", "refresh_token"],
		token_endpoint_auth_method: "none",
		application_type: "web",
		subject_type: "public"
	};
	return fetch(e, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(n)
	});
}, r0 = async (e, t, n) => {
	let r = new URL(t), i = r.origin + r.pathname + r.search, a = new URL(e).origin, o = await fetch(`${a}/.well-known/openid-configuration`).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	}), s = o.issuer, c = (e) => e.endsWith("/") ? e.slice(0, -1) : e;
	if (c(e) !== c(s)) throw Error("RFC 9207 - iss !== idp - " + s + " !== " + e);
	sessionStorage.setItem("idp", s), sessionStorage.setItem("token_endpoint", o.token_endpoint), sessionStorage.setItem("jwks_uri", o.jwks_uri);
	let l = n?.client_id;
	l ||= (await n0(o.registration_endpoint, n ?? { redirect_uris: [i] }).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	})).client_id;
	try {
		new URL(l);
	} catch {
		sessionStorage.setItem("client_id", l);
	}
	let { pkce_code_verifier: u, pkce_code_challenge: d } = await i0();
	sessionStorage.setItem("pkce_code_verifier", u);
	let f = window.crypto.randomUUID();
	sessionStorage.setItem("csrf_token", f);
	let p = o.authorization_endpoint + `?response_type=code&redirect_uri=${encodeURIComponent(i)}&scope=openid offline_access webid&client_id=${encodeURIComponent(l)}&code_challenge_method=S256&code_challenge=${d}&state=${f}&prompt=consent`;
	window.location.href = p;
}, i0 = async () => {
	let e = window.crypto.randomUUID() + "-" + window.crypto.randomUUID(), t = new Uint8Array(await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
	return {
		pkce_code_verifier: e,
		pkce_code_challenge: btoa(String.fromCharCode(...t)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
	};
}, a0 = async (e, t) => {
	let n = new URL(window.location.href), r = n.searchParams.get("code");
	if (r === null) return { clientDetails: e };
	let i = sessionStorage.getItem("idp");
	if (i === null || n.searchParams.get("iss") !== i) throw Error("RFC 9207 - iss !== idp - " + n.searchParams.get("iss") + " !== " + i);
	if (n.searchParams.get("state") !== sessionStorage.getItem("csrf_token")) throw Error("RFC 6749 - state !== csrf_token - " + n.searchParams.get("state") + " !== " + sessionStorage.getItem("csrf_token"));
	n.searchParams.delete("iss"), n.searchParams.delete("state"), n.searchParams.delete("code"), window.history.pushState({}, document.title, n.toString());
	let a = sessionStorage.getItem("pkce_code_verifier");
	if (a === null) throw Error("Access Token Request preparation - Could not find in sessionStorage: pkce_code_verifier");
	let o = e?.client_id || sessionStorage.getItem("client_id");
	if (!o) throw Error("Access Token Request preparation - Could not find in sessionStorage: client_id (dynamic registration)");
	let s = sessionStorage.getItem("token_endpoint");
	if (s === null) throw Error("Access Token Request preparation - Could not find in sessionStorage: token_endpoint");
	let c = await t0("ES256"), l = await o0(r, a, n.toString(), o, s, c).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	}), u = l.access_token, d = sessionStorage.getItem("jwks_uri");
	if (d === null) throw Error("Access Token validation preparation - Could not find in sessionStorage: jwks_uri");
	let { payload: f } = await m_(u, m1(new URL(d)), {
		issuer: i,
		audience: "solid"
	}), p = await i1(await gg(c.publicKey));
	if (f.cnf.jkt !== p) throw Error("Access Token validation failed on `jkt`: jkt !== DPoP thumbprint - " + f.cnf.jkt + " !== " + p);
	if (f.client_id !== o) throw Error("Access Token validation failed on `client_id`: JWT payload !== client_id - " + f.client_id + " !== " + o);
	let m = {
		...l,
		dpop_key_pair: c
	}, h = {
		idp: i,
		jwks_uri: d,
		token_endpoint: s
	};
	return e ||= { redirect_uris: [n.toString()] }, e.client_id = o, t && (await t.init(), await Promise.all([
		t.setItem("idp", i),
		t.setItem("jwks_uri", d),
		t.setItem("token_endpoint", s),
		t.setItem("client_id", o),
		t.setItem("dpop_keypair", c),
		t.setItem("refresh_token", l.refresh_token)
	]), t.close()), sessionStorage.removeItem("csrf_token"), sessionStorage.removeItem("pkce_code_verifier"), sessionStorage.removeItem("idp"), sessionStorage.removeItem("jwks_uri"), sessionStorage.removeItem("token_endpoint"), sessionStorage.removeItem("client_id"), {
		clientDetails: e,
		idpDetails: h,
		tokenDetails: m
	};
}, o0 = async (e, t, n, r, i, a) => {
	let o = await gg(a.publicKey);
	o.alg = "ES256";
	let s = await new n1({
		htu: i,
		htm: "POST"
	}).setIssuedAt().setJti(window.crypto.randomUUID()).setProtectedHeader({
		alg: "ES256",
		typ: "dpop+jwt",
		jwk: o
	}).sign(a.privateKey);
	return fetch(i, {
		method: "POST",
		headers: {
			dpop: s,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body: new URLSearchParams({
			grant_type: "authorization_code",
			code: e,
			code_verifier: t,
			redirect_uri: n,
			client_id: r
		})
	});
}, s0 = async (e) => {
	try {
		await e.init();
		let t = await e.getItem("client_id"), n = await e.getItem("token_endpoint"), r = await e.getItem("dpop_keypair"), i = await e.getItem("refresh_token");
		if (t === null || n === null || r === null || i === null) throw Error("Could not refresh tokens: details missing from database.");
		let a = await c0(i, t, n, r).then((e) => {
			if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
			return e.json();
		}), o = a.access_token, s = await e.getItem("idp");
		if (s === null) throw Error("Access Token validation preparation - Could not find in sessionDatabase: idp");
		let c = await e.getItem("jwks_uri");
		if (c === null) throw Error("Access Token validation preparation - Could not find in sessionDatabase: jwks_uri");
		let { payload: l } = await m_(o, m1(new URL(c)), {
			issuer: s,
			audience: "solid"
		}), u = await i1(await gg(r.publicKey));
		if (l.cnf.jkt !== u) throw Error("Access Token validation failed on `jkt`: jkt !== DPoP thumbprint - " + l.cnf.jkt + " !== " + u);
		if (l.client_id !== t) throw Error("Access Token validation failed on `client_id`: JWT payload !== client_id - " + l.client_id + " !== " + t);
		return await e.setItem("refresh_token", a.refresh_token), {
			...a,
			dpop_key_pair: r
		};
	} finally {
		e.close();
	}
}, c0 = async (e, t, n, r) => {
	let i = await gg(r.publicKey);
	i.alg = "ES256";
	let a = await new n1({
		htu: n,
		htm: "POST"
	}).setIssuedAt().setJti(self.crypto.randomUUID()).setProtectedHeader({
		alg: "ES256",
		typ: "dpop+jwt",
		jwk: i
	}).sign(r.privateKey);
	return fetch(n, {
		method: "POST",
		headers: {
			dpop: a,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body: new URLSearchParams({
			grant_type: "refresh_token",
			refresh_token: e,
			client_id: t
		})
	});
}, l0;
{
	let e = l0 ||= {};
	e.STATE_CHANGE = "sessionStateChange", e.EXPIRATION_WARNING = "sessionExpirationWarning", e.EXPIRATION = "sessionExpiration";
}
var u0 = class extends EventTarget {
	isActive_ = !1;
	exp_;
	webId_ = void 0;
	currentAth_ = void 0;
	information;
	database;
	refreshPromise;
	resolveRefresh;
	rejectRefresh;
	constructor(e, t) {
		super(), this.authFetch = this.authFetch.bind(this), this.information = { clientDetails: e }, this.database = t?.database, t?.onSessionStateChange && this.addEventListener(l0.STATE_CHANGE, (e) => t.onSessionStateChange?.(e)), t?.onSessionExpirationWarning && this.addEventListener(l0.EXPIRATION_WARNING, (e) => t?.onSessionExpirationWarning?.(e)), t?.onSessionExpiration && this.addEventListener(l0.EXPIRATION, (e) => t?.onSessionExpiration?.(e));
	}
	async login(e, t) {
		await r0(e, t, this.information.clientDetails);
	}
	async handleRedirectFromLogin() {
		let e = await a0(this.information.clientDetails, this.database);
		e.tokenDetails && (this.information.clientDetails = e.clientDetails, this.information.idpDetails = e.idpDetails, await this.setTokenDetails(e.tokenDetails), this.dispatchStateChangeEvent());
	}
	async restore() {
		if (!this.database) throw Error("Could not refresh tokens: missing database. Provide database in sessionOption.");
		if (this.refreshPromise) return this.refreshPromise;
		this.refreshPromise = new Promise((e, t) => {
			this.resolveRefresh = e, this.rejectRefresh = t;
		});
		let e = this.isActive;
		return s0(this.database).then((e) => this.setTokenDetails(e)).then(() => this.resolveRefresh()).catch((e) => {
			this.isActive ? (this.rejectRefresh(Error(e || "Token refresh failed")), this.isExpired() ? this.dispatchExpirationEvent() : this.dispatchExpirationWarningEvent()) : this.rejectRefresh(/* @__PURE__ */ Error("No session to restore."));
		}).finally(() => {
			this.clearRefreshPromise(), e !== this.isActive && this.dispatchStateChangeEvent();
		}), this.refreshPromise;
	}
	async logout() {
		this.isActive_ = !1, this.exp_ = void 0, this.webId_ = void 0, this.currentAth_ = void 0, this.information.idpDetails = void 0, this.information.tokenDetails = void 0, this.refreshPromise && this.rejectRefresh && (this.rejectRefresh(/* @__PURE__ */ Error("Logout during token refresh.")), this.clearRefreshPromise()), this.database && (await this.database.init(), await this.database.clear(), this.database.close()), this.dispatchStateChangeEvent();
	}
	async authFetch(e, t, n) {
		if (!this.isActive) return fetch(e, t);
		let r, i, a;
		e instanceof Request ? (r = new URL(e.url), i = t?.method || e?.method || "GET", a = new Headers(e.headers)) : (t ||= {}, r = new URL(e.toString()), i = t.method || "GET", a = t.headers ? new Headers(t.headers) : new Headers()), await this._renewTokensIfExpired(), n ??= {
			htu: `${r.origin}${r.pathname}`,
			htm: i.toUpperCase()
		};
		let o = await this._createSignedDPoPToken(n);
		return a.set("dpop", o), a.set("authorization", `DPoP ${this.information.tokenDetails.access_token}`), e instanceof Request ? fetch(new Request(e, {
			...t,
			headers: a
		})) : fetch(r, {
			...t,
			headers: a
		});
	}
	async setTokenDetails(e) {
		this.information.tokenDetails = e, await this._updateSessionDetailsFromToken(e.access_token);
	}
	clearRefreshPromise() {
		this.refreshPromise = void 0, this.resolveRefresh = void 0, this.rejectRefresh = void 0;
	}
	get isActive() {
		return this.isActive_;
	}
	get webId() {
		return this.webId_;
	}
	isExpired() {
		return !this.exp_ || this._isTokenExpired(this.exp_);
	}
	getExpiresIn() {
		return this.exp_ ? this._getTokenTTL(this.exp_) : -1;
	}
	getTokenDetails() {
		return this.information.tokenDetails;
	}
	async _renewTokensIfExpired() {
		this.isExpired() && (this.refreshPromise ? await this.refreshPromise : await this.restore());
	}
	async _computeAth(e) {
		let t = new TextEncoder().encode(e), n = await crypto.subtle.digest("SHA-256", t), r = Array.from(new Uint8Array(n));
		return btoa(String.fromCharCode(...r)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	}
	async _createSignedDPoPToken(e) {
		if (!this.information.tokenDetails || !this.currentAth_) throw Error("Session not established.");
		e.ath = this.currentAth_;
		let t = await gg(this.information.tokenDetails.dpop_key_pair.publicKey);
		return new n1(e).setIssuedAt().setJti(window.crypto.randomUUID()).setProtectedHeader({
			alg: "ES256",
			typ: "dpop+jwt",
			jwk: t
		}).sign(this.information.tokenDetails.dpop_key_pair.privateKey);
	}
	async _updateSessionDetailsFromToken(e) {
		if (!e) await this.logout();
		else try {
			let t = g1(e), n = t.webid;
			if (!n) throw Error("Missing webid claim in access token");
			let r = t.exp;
			if (!r) throw Error("Missing exp claim in access token");
			this.currentAth_ = await this._computeAth(e), this.webId_ = n, this.exp_ = r, this.isActive_ = !0;
		} catch {
			await this.logout();
		}
	}
	_isTokenExpired(e, t = 0) {
		return typeof e != "number" || isNaN(e) ? !0 : this._getTokenTTL(e, t) < 0;
	}
	_getTokenTTL(e, t = 0) {
		return e - (Math.floor(Date.now() / 1e3) + t);
	}
	dispatchStateChangeEvent() {
		this.dispatchEvent(new CustomEvent(l0.STATE_CHANGE, { detail: {
			isActive: this.isActive,
			webId: this.webId
		} }));
	}
	dispatchExpirationWarningEvent() {
		this.dispatchEvent(new CustomEvent(l0.EXPIRATION_WARNING, { detail: { expires_in: this.getExpiresIn() } }));
	}
	dispatchExpirationEvent() {
		this.dispatchEvent(new CustomEvent(l0.EXPIRATION));
	}
}, d0;
{
	let e = d0 ||= {};
	e.SCHEDULE = "SCHEDULE", e.REFRESH = "REFRESH", e.STOP = "STOP", e.DISCONNECT = "DISCONNECT", e.TOKEN_DETAILS = "TOKEN_DETAILS", e.ERROR_ON_REFRESH = "ERROR_ON_REFRESH", e.EXPIRED = "EXPIRED";
}
var f0 = class {
	dbName;
	storeName;
	dbVersion;
	db = null;
	constructor(e = "soidc", t = "session", n = 1) {
		this.dbName = e, this.storeName = t, this.dbVersion = n;
	}
	async init() {
		return new Promise((e, t) => {
			let n = indexedDB.open(this.dbName, this.dbVersion);
			n.onerror = (e) => {
				t(/* @__PURE__ */ Error(`Database error: ${e.target.error}`));
			}, n.onsuccess = (t) => {
				this.db = t.target.result, e(this);
			}, n.onupgradeneeded = (e) => {
				let t = e.target.result;
				t.objectStoreNames.contains(this.storeName) || t.createObjectStore(this.storeName);
			};
		});
	}
	async setItem(e, t) {
		return this.db || await this.init(), new Promise((n, r) => {
			let i = this.db.transaction(this.storeName, "readwrite");
			i.oncomplete = () => {
				n();
			}, i.onerror = (t) => {
				r(/* @__PURE__ */ Error(`Transaction error for setItem(${e},...): ${t.target.error}`));
			}, i.onabort = (t) => {
				r(/* @__PURE__ */ Error(`Transaction aborted for setItem(${e},...): ${t.target.error}`));
			}, i.objectStore(this.storeName).put(t, e);
		});
	}
	async getItem(e) {
		return this.db || await this.init(), new Promise((t, n) => {
			let r = this.db.transaction(this.storeName, "readonly");
			r.onerror = (t) => {
				n(/* @__PURE__ */ Error(`Transaction error for getItem(${e}): ${t.target.error}`));
			}, r.onabort = (t) => {
				n(/* @__PURE__ */ Error(`Transaction aborted for getItem(${e}): ${t.target.error}`));
			};
			let i = r.objectStore(this.storeName).get(e);
			i.onsuccess = () => {
				t(i.result || null);
			};
		});
	}
	async deleteItem(e) {
		return this.db || await this.init(), new Promise((t, n) => {
			let r = this.db.transaction(this.storeName, "readwrite");
			r.oncomplete = () => {
				t();
			}, r.onerror = (t) => {
				n(/* @__PURE__ */ Error(`Transaction error for deleteItem(${e}): ${t.target.error}`));
			}, r.onabort = (t) => {
				n(/* @__PURE__ */ Error(`Transaction aborted for deleteItem(${e}): ${t.target.error}`));
			}, r.objectStore(this.storeName).delete(e);
		});
	}
	async clear() {
		return this.db || await this.init(), new Promise((e, t) => {
			let n = this.db.transaction(this.storeName, "readwrite");
			n.oncomplete = () => {
				e();
			}, n.onerror = (e) => {
				t(/* @__PURE__ */ Error(`Transaction error for clear(): ${e.target.error}`));
			}, n.onabort = (e) => {
				t(/* @__PURE__ */ Error(`Transaction aborted for clear(): ${e.target.error}`));
			}, n.objectStore(this.storeName).clear();
		});
	}
	close() {
		this.db &&= (this.db.close(), null);
	}
}, p0 = class extends u0 {
	worker;
	constructor(e, t) {
		let n = new f0(), r = {
			...t,
			database: n
		};
		super(e, r);
		let i = t?.workerUrl ?? new URL("data:text/javascript;base64,dmFyIGNyeXB0byQxID0gY3J5cHRvOwpjb25zdCBpc0NyeXB0b0tleSA9IChrZXkpID0+IGtleSBpbnN0YW5jZW9mIENyeXB0b0tleTsKCmNvbnN0IGRpZ2VzdCA9IGFzeW5jIChhbGdvcml0aG0sIGRhdGEpID0+IHsKICAgIGNvbnN0IHN1YnRsZURpZ2VzdCA9IGBTSEEtJHthbGdvcml0aG0uc2xpY2UoLTMpfWA7CiAgICByZXR1cm4gbmV3IFVpbnQ4QXJyYXkoYXdhaXQgY3J5cHRvJDEuc3VidGxlLmRpZ2VzdChzdWJ0bGVEaWdlc3QsIGRhdGEpKTsKfTsKdmFyIGRpZ2VzdCQxID0gZGlnZXN0OwoKY29uc3QgZW5jb2RlciA9IG5ldyBUZXh0RW5jb2RlcigpOwpjb25zdCBkZWNvZGVyID0gbmV3IFRleHREZWNvZGVyKCk7CmZ1bmN0aW9uIGNvbmNhdCguLi5idWZmZXJzKSB7CiAgICBjb25zdCBzaXplID0gYnVmZmVycy5yZWR1Y2UoKGFjYywgeyBsZW5ndGggfSkgPT4gYWNjICsgbGVuZ3RoLCAwKTsKICAgIGNvbnN0IGJ1ZiA9IG5ldyBVaW50OEFycmF5KHNpemUpOwogICAgbGV0IGkgPSAwOwogICAgZm9yIChjb25zdCBidWZmZXIgb2YgYnVmZmVycykgewogICAgICAgIGJ1Zi5zZXQoYnVmZmVyLCBpKTsKICAgICAgICBpICs9IGJ1ZmZlci5sZW5ndGg7CiAgICB9CiAgICByZXR1cm4gYnVmOwp9Cgpjb25zdCBlbmNvZGVCYXNlNjQgPSAoaW5wdXQpID0+IHsKICAgIGxldCB1bmVuY29kZWQgPSBpbnB1dDsKICAgIGlmICh0eXBlb2YgdW5lbmNvZGVkID09PSAnc3RyaW5nJykgewogICAgICAgIHVuZW5jb2RlZCA9IGVuY29kZXIuZW5jb2RlKHVuZW5jb2RlZCk7CiAgICB9CiAgICBjb25zdCBDSFVOS19TSVpFID0gMHg4MDAwOwogICAgY29uc3QgYXJyID0gW107CiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHVuZW5jb2RlZC5sZW5ndGg7IGkgKz0gQ0hVTktfU0laRSkgewogICAgICAgIGFyci5wdXNoKFN0cmluZy5mcm9tQ2hhckNvZGUuYXBwbHkobnVsbCwgdW5lbmNvZGVkLnN1YmFycmF5KGksIGkgKyBDSFVOS19TSVpFKSkpOwogICAgfQogICAgcmV0dXJuIGJ0b2EoYXJyLmpvaW4oJycpKTsKfTsKY29uc3QgZW5jb2RlID0gKGlucHV0KSA9PiB7CiAgICByZXR1cm4gZW5jb2RlQmFzZTY0KGlucHV0KS5yZXBsYWNlKC89L2csICcnKS5yZXBsYWNlKC9cKy9nLCAnLScpLnJlcGxhY2UoL1wvL2csICdfJyk7Cn07CmNvbnN0IGRlY29kZUJhc2U2NCA9IChlbmNvZGVkKSA9PiB7CiAgICBjb25zdCBiaW5hcnkgPSBhdG9iKGVuY29kZWQpOwogICAgY29uc3QgYnl0ZXMgPSBuZXcgVWludDhBcnJheShiaW5hcnkubGVuZ3RoKTsKICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYmluYXJ5Lmxlbmd0aDsgaSsrKSB7CiAgICAgICAgYnl0ZXNbaV0gPSBiaW5hcnkuY2hhckNvZGVBdChpKTsKICAgIH0KICAgIHJldHVybiBieXRlczsKfTsKY29uc3QgZGVjb2RlJDEgPSAoaW5wdXQpID0+IHsKICAgIGxldCBlbmNvZGVkID0gaW5wdXQ7CiAgICBpZiAoZW5jb2RlZCBpbnN0YW5jZW9mIFVpbnQ4QXJyYXkpIHsKICAgICAgICBlbmNvZGVkID0gZGVjb2Rlci5kZWNvZGUoZW5jb2RlZCk7CiAgICB9CiAgICBlbmNvZGVkID0gZW5jb2RlZC5yZXBsYWNlKC8tL2csICcrJykucmVwbGFjZSgvXy9nLCAnLycpLnJlcGxhY2UoL1xzL2csICcnKTsKICAgIHRyeSB7CiAgICAgICAgcmV0dXJuIGRlY29kZUJhc2U2NChlbmNvZGVkKTsKICAgIH0KICAgIGNhdGNoIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgaW5wdXQgdG8gYmUgZGVjb2RlZCBpcyBub3QgY29ycmVjdGx5IGVuY29kZWQuJyk7CiAgICB9Cn07CgpjbGFzcyBKT1NFRXJyb3IgZXh0ZW5kcyBFcnJvciB7CiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlLCBvcHRpb25zKSB7CiAgICAgICAgc3VwZXIobWVzc2FnZSwgb3B0aW9ucyk7CiAgICAgICAgdGhpcy5jb2RlID0gJ0VSUl9KT1NFX0dFTkVSSUMnOwogICAgICAgIHRoaXMubmFtZSA9IHRoaXMuY29uc3RydWN0b3IubmFtZTsKICAgICAgICBFcnJvci5jYXB0dXJlU3RhY2tUcmFjZT8uKHRoaXMsIHRoaXMuY29uc3RydWN0b3IpOwogICAgfQp9CkpPU0VFcnJvci5jb2RlID0gJ0VSUl9KT1NFX0dFTkVSSUMnOwpjbGFzcyBKV1RDbGFpbVZhbGlkYXRpb25GYWlsZWQgZXh0ZW5kcyBKT1NFRXJyb3IgewogICAgY29uc3RydWN0b3IobWVzc2FnZSwgcGF5bG9hZCwgY2xhaW0gPSAndW5zcGVjaWZpZWQnLCByZWFzb24gPSAndW5zcGVjaWZpZWQnKSB7CiAgICAgICAgc3VwZXIobWVzc2FnZSwgeyBjYXVzZTogeyBjbGFpbSwgcmVhc29uLCBwYXlsb2FkIH0gfSk7CiAgICAgICAgdGhpcy5jb2RlID0gJ0VSUl9KV1RfQ0xBSU1fVkFMSURBVElPTl9GQUlMRUQnOwogICAgICAgIHRoaXMuY2xhaW0gPSBjbGFpbTsKICAgICAgICB0aGlzLnJlYXNvbiA9IHJlYXNvbjsKICAgICAgICB0aGlzLnBheWxvYWQgPSBwYXlsb2FkOwogICAgfQp9CkpXVENsYWltVmFsaWRhdGlvbkZhaWxlZC5jb2RlID0gJ0VSUl9KV1RfQ0xBSU1fVkFMSURBVElPTl9GQUlMRUQnOwpjbGFzcyBKV1RFeHBpcmVkIGV4dGVuZHMgSk9TRUVycm9yIHsKICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UsIHBheWxvYWQsIGNsYWltID0gJ3Vuc3BlY2lmaWVkJywgcmVhc29uID0gJ3Vuc3BlY2lmaWVkJykgewogICAgICAgIHN1cGVyKG1lc3NhZ2UsIHsgY2F1c2U6IHsgY2xhaW0sIHJlYXNvbiwgcGF5bG9hZCB9IH0pOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldUX0VYUElSRUQnOwogICAgICAgIHRoaXMuY2xhaW0gPSBjbGFpbTsKICAgICAgICB0aGlzLnJlYXNvbiA9IHJlYXNvbjsKICAgICAgICB0aGlzLnBheWxvYWQgPSBwYXlsb2FkOwogICAgfQp9CkpXVEV4cGlyZWQuY29kZSA9ICdFUlJfSldUX0VYUElSRUQnOwpjbGFzcyBKT1NFQWxnTm90QWxsb3dlZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcigpIHsKICAgICAgICBzdXBlciguLi5hcmd1bWVudHMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSk9TRV9BTEdfTk9UX0FMTE9XRUQnOwogICAgfQp9CkpPU0VBbGdOb3RBbGxvd2VkLmNvZGUgPSAnRVJSX0pPU0VfQUxHX05PVF9BTExPV0VEJzsKY2xhc3MgSk9TRU5vdFN1cHBvcnRlZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcigpIHsKICAgICAgICBzdXBlciguLi5hcmd1bWVudHMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSk9TRV9OT1RfU1VQUE9SVEVEJzsKICAgIH0KfQpKT1NFTm90U3VwcG9ydGVkLmNvZGUgPSAnRVJSX0pPU0VfTk9UX1NVUFBPUlRFRCc7CmNsYXNzIEpXRURlY3J5cHRpb25GYWlsZWQgZXh0ZW5kcyBKT1NFRXJyb3IgewogICAgY29uc3RydWN0b3IobWVzc2FnZSA9ICdkZWNyeXB0aW9uIG9wZXJhdGlvbiBmYWlsZWQnLCBvcHRpb25zKSB7CiAgICAgICAgc3VwZXIobWVzc2FnZSwgb3B0aW9ucyk7CiAgICAgICAgdGhpcy5jb2RlID0gJ0VSUl9KV0VfREVDUllQVElPTl9GQUlMRUQnOwogICAgfQp9CkpXRURlY3J5cHRpb25GYWlsZWQuY29kZSA9ICdFUlJfSldFX0RFQ1JZUFRJT05fRkFJTEVEJzsKY2xhc3MgSldFSW52YWxpZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcigpIHsKICAgICAgICBzdXBlciguLi5hcmd1bWVudHMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldFX0lOVkFMSUQnOwogICAgfQp9CkpXRUludmFsaWQuY29kZSA9ICdFUlJfSldFX0lOVkFMSUQnOwpjbGFzcyBKV1NJbnZhbGlkIGV4dGVuZHMgSk9TRUVycm9yIHsKICAgIGNvbnN0cnVjdG9yKCkgewogICAgICAgIHN1cGVyKC4uLmFyZ3VtZW50cyk7CiAgICAgICAgdGhpcy5jb2RlID0gJ0VSUl9KV1NfSU5WQUxJRCc7CiAgICB9Cn0KSldTSW52YWxpZC5jb2RlID0gJ0VSUl9KV1NfSU5WQUxJRCc7CmNsYXNzIEpXVEludmFsaWQgZXh0ZW5kcyBKT1NFRXJyb3IgewogICAgY29uc3RydWN0b3IoKSB7CiAgICAgICAgc3VwZXIoLi4uYXJndW1lbnRzKTsKICAgICAgICB0aGlzLmNvZGUgPSAnRVJSX0pXVF9JTlZBTElEJzsKICAgIH0KfQpKV1RJbnZhbGlkLmNvZGUgPSAnRVJSX0pXVF9JTlZBTElEJzsKY2xhc3MgSldLSW52YWxpZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcigpIHsKICAgICAgICBzdXBlciguLi5hcmd1bWVudHMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldLX0lOVkFMSUQnOwogICAgfQp9CkpXS0ludmFsaWQuY29kZSA9ICdFUlJfSldLX0lOVkFMSUQnOwpjbGFzcyBKV0tTSW52YWxpZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcigpIHsKICAgICAgICBzdXBlciguLi5hcmd1bWVudHMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldLU19JTlZBTElEJzsKICAgIH0KfQpKV0tTSW52YWxpZC5jb2RlID0gJ0VSUl9KV0tTX0lOVkFMSUQnOwpjbGFzcyBKV0tTTm9NYXRjaGluZ0tleSBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlID0gJ25vIGFwcGxpY2FibGUga2V5IGZvdW5kIGluIHRoZSBKU09OIFdlYiBLZXkgU2V0Jywgb3B0aW9ucykgewogICAgICAgIHN1cGVyKG1lc3NhZ2UsIG9wdGlvbnMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldLU19OT19NQVRDSElOR19LRVknOwogICAgfQp9CkpXS1NOb01hdGNoaW5nS2V5LmNvZGUgPSAnRVJSX0pXS1NfTk9fTUFUQ0hJTkdfS0VZJzsKY2xhc3MgSldLU011bHRpcGxlTWF0Y2hpbmdLZXlzIGV4dGVuZHMgSk9TRUVycm9yIHsKICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UgPSAnbXVsdGlwbGUgbWF0Y2hpbmcga2V5cyBmb3VuZCBpbiB0aGUgSlNPTiBXZWIgS2V5IFNldCcsIG9wdGlvbnMpIHsKICAgICAgICBzdXBlcihtZXNzYWdlLCBvcHRpb25zKTsKICAgICAgICB0aGlzLmNvZGUgPSAnRVJSX0pXS1NfTVVMVElQTEVfTUFUQ0hJTkdfS0VZUyc7CiAgICB9Cn0KSldLU011bHRpcGxlTWF0Y2hpbmdLZXlzLmNvZGUgPSAnRVJSX0pXS1NfTVVMVElQTEVfTUFUQ0hJTkdfS0VZUyc7CmNsYXNzIEpXS1NUaW1lb3V0IGV4dGVuZHMgSk9TRUVycm9yIHsKICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UgPSAncmVxdWVzdCB0aW1lZCBvdXQnLCBvcHRpb25zKSB7CiAgICAgICAgc3VwZXIobWVzc2FnZSwgb3B0aW9ucyk7CiAgICAgICAgdGhpcy5jb2RlID0gJ0VSUl9KV0tTX1RJTUVPVVQnOwogICAgfQp9CkpXS1NUaW1lb3V0LmNvZGUgPSAnRVJSX0pXS1NfVElNRU9VVCc7CmNsYXNzIEpXU1NpZ25hdHVyZVZlcmlmaWNhdGlvbkZhaWxlZCBleHRlbmRzIEpPU0VFcnJvciB7CiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlID0gJ3NpZ25hdHVyZSB2ZXJpZmljYXRpb24gZmFpbGVkJywgb3B0aW9ucykgewogICAgICAgIHN1cGVyKG1lc3NhZ2UsIG9wdGlvbnMpOwogICAgICAgIHRoaXMuY29kZSA9ICdFUlJfSldTX1NJR05BVFVSRV9WRVJJRklDQVRJT05fRkFJTEVEJzsKICAgIH0KfQpKV1NTaWduYXR1cmVWZXJpZmljYXRpb25GYWlsZWQuY29kZSA9ICdFUlJfSldTX1NJR05BVFVSRV9WRVJJRklDQVRJT05fRkFJTEVEJzsKCmZ1bmN0aW9uIHVudXNhYmxlKG5hbWUsIHByb3AgPSAnYWxnb3JpdGhtLm5hbWUnKSB7CiAgICByZXR1cm4gbmV3IFR5cGVFcnJvcihgQ3J5cHRvS2V5IGRvZXMgbm90IHN1cHBvcnQgdGhpcyBvcGVyYXRpb24sIGl0cyAke3Byb3B9IG11c3QgYmUgJHtuYW1lfWApOwp9CmZ1bmN0aW9uIGlzQWxnb3JpdGhtKGFsZ29yaXRobSwgbmFtZSkgewogICAgcmV0dXJuIGFsZ29yaXRobS5uYW1lID09PSBuYW1lOwp9CmZ1bmN0aW9uIGdldEhhc2hMZW5ndGgoaGFzaCkgewogICAgcmV0dXJuIHBhcnNlSW50KGhhc2gubmFtZS5zbGljZSg0KSwgMTApOwp9CmZ1bmN0aW9uIGdldE5hbWVkQ3VydmUoYWxnKSB7CiAgICBzd2l0Y2ggKGFsZykgewogICAgICAgIGNhc2UgJ0VTMjU2JzoKICAgICAgICAgICAgcmV0dXJuICdQLTI1Nic7CiAgICAgICAgY2FzZSAnRVMzODQnOgogICAgICAgICAgICByZXR1cm4gJ1AtMzg0JzsKICAgICAgICBjYXNlICdFUzUxMic6CiAgICAgICAgICAgIHJldHVybiAnUC01MjEnOwogICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcigndW5yZWFjaGFibGUnKTsKICAgIH0KfQpmdW5jdGlvbiBjaGVja1VzYWdlKGtleSwgdXNhZ2VzKSB7CiAgICBpZiAodXNhZ2VzLmxlbmd0aCAmJiAhdXNhZ2VzLnNvbWUoKGV4cGVjdGVkKSA9PiBrZXkudXNhZ2VzLmluY2x1ZGVzKGV4cGVjdGVkKSkpIHsKICAgICAgICBsZXQgbXNnID0gJ0NyeXB0b0tleSBkb2VzIG5vdCBzdXBwb3J0IHRoaXMgb3BlcmF0aW9uLCBpdHMgdXNhZ2VzIG11c3QgaW5jbHVkZSAnOwogICAgICAgIGlmICh1c2FnZXMubGVuZ3RoID4gMikgewogICAgICAgICAgICBjb25zdCBsYXN0ID0gdXNhZ2VzLnBvcCgpOwogICAgICAgICAgICBtc2cgKz0gYG9uZSBvZiAke3VzYWdlcy5qb2luKCcsICcpfSwgb3IgJHtsYXN0fS5gOwogICAgICAgIH0KICAgICAgICBlbHNlIGlmICh1c2FnZXMubGVuZ3RoID09PSAyKSB7CiAgICAgICAgICAgIG1zZyArPSBgb25lIG9mICR7dXNhZ2VzWzBdfSBvciAke3VzYWdlc1sxXX0uYDsKICAgICAgICB9CiAgICAgICAgZWxzZSB7CiAgICAgICAgICAgIG1zZyArPSBgJHt1c2FnZXNbMF19LmA7CiAgICAgICAgfQogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IobXNnKTsKICAgIH0KfQpmdW5jdGlvbiBjaGVja1NpZ0NyeXB0b0tleShrZXksIGFsZywgLi4udXNhZ2VzKSB7CiAgICBzd2l0Y2ggKGFsZykgewogICAgICAgIGNhc2UgJ0hTMjU2JzoKICAgICAgICBjYXNlICdIUzM4NCc6CiAgICAgICAgY2FzZSAnSFM1MTInOiB7CiAgICAgICAgICAgIGlmICghaXNBbGdvcml0aG0oa2V5LmFsZ29yaXRobSwgJ0hNQUMnKSkKICAgICAgICAgICAgICAgIHRocm93IHVudXNhYmxlKCdITUFDJyk7CiAgICAgICAgICAgIGNvbnN0IGV4cGVjdGVkID0gcGFyc2VJbnQoYWxnLnNsaWNlKDIpLCAxMCk7CiAgICAgICAgICAgIGNvbnN0IGFjdHVhbCA9IGdldEhhc2hMZW5ndGgoa2V5LmFsZ29yaXRobS5oYXNoKTsKICAgICAgICAgICAgaWYgKGFjdHVhbCAhPT0gZXhwZWN0ZWQpCiAgICAgICAgICAgICAgICB0aHJvdyB1bnVzYWJsZShgU0hBLSR7ZXhwZWN0ZWR9YCwgJ2FsZ29yaXRobS5oYXNoJyk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBjYXNlICdSUzI1Nic6CiAgICAgICAgY2FzZSAnUlMzODQnOgogICAgICAgIGNhc2UgJ1JTNTEyJzogewogICAgICAgICAgICBpZiAoIWlzQWxnb3JpdGhtKGtleS5hbGdvcml0aG0sICdSU0FTU0EtUEtDUzEtdjFfNScpKQogICAgICAgICAgICAgICAgdGhyb3cgdW51c2FibGUoJ1JTQVNTQS1QS0NTMS12MV81Jyk7CiAgICAgICAgICAgIGNvbnN0IGV4cGVjdGVkID0gcGFyc2VJbnQoYWxnLnNsaWNlKDIpLCAxMCk7CiAgICAgICAgICAgIGNvbnN0IGFjdHVhbCA9IGdldEhhc2hMZW5ndGgoa2V5LmFsZ29yaXRobS5oYXNoKTsKICAgICAgICAgICAgaWYgKGFjdHVhbCAhPT0gZXhwZWN0ZWQpCiAgICAgICAgICAgICAgICB0aHJvdyB1bnVzYWJsZShgU0hBLSR7ZXhwZWN0ZWR9YCwgJ2FsZ29yaXRobS5oYXNoJyk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBjYXNlICdQUzI1Nic6CiAgICAgICAgY2FzZSAnUFMzODQnOgogICAgICAgIGNhc2UgJ1BTNTEyJzogewogICAgICAgICAgICBpZiAoIWlzQWxnb3JpdGhtKGtleS5hbGdvcml0aG0sICdSU0EtUFNTJykpCiAgICAgICAgICAgICAgICB0aHJvdyB1bnVzYWJsZSgnUlNBLVBTUycpOwogICAgICAgICAgICBjb25zdCBleHBlY3RlZCA9IHBhcnNlSW50KGFsZy5zbGljZSgyKSwgMTApOwogICAgICAgICAgICBjb25zdCBhY3R1YWwgPSBnZXRIYXNoTGVuZ3RoKGtleS5hbGdvcml0aG0uaGFzaCk7CiAgICAgICAgICAgIGlmIChhY3R1YWwgIT09IGV4cGVjdGVkKQogICAgICAgICAgICAgICAgdGhyb3cgdW51c2FibGUoYFNIQS0ke2V4cGVjdGVkfWAsICdhbGdvcml0aG0uaGFzaCcpOwogICAgICAgICAgICBicmVhazsKICAgICAgICB9CiAgICAgICAgY2FzZSAnRWREU0EnOiB7CiAgICAgICAgICAgIGlmIChrZXkuYWxnb3JpdGhtLm5hbWUgIT09ICdFZDI1NTE5JyAmJiBrZXkuYWxnb3JpdGhtLm5hbWUgIT09ICdFZDQ0OCcpIHsKICAgICAgICAgICAgICAgIHRocm93IHVudXNhYmxlKCdFZDI1NTE5IG9yIEVkNDQ4Jyk7CiAgICAgICAgICAgIH0KICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgfQogICAgICAgIGNhc2UgJ0VkMjU1MTknOiB7CiAgICAgICAgICAgIGlmICghaXNBbGdvcml0aG0oa2V5LmFsZ29yaXRobSwgJ0VkMjU1MTknKSkKICAgICAgICAgICAgICAgIHRocm93IHVudXNhYmxlKCdFZDI1NTE5Jyk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBjYXNlICdFUzI1Nic6CiAgICAgICAgY2FzZSAnRVMzODQnOgogICAgICAgIGNhc2UgJ0VTNTEyJzogewogICAgICAgICAgICBpZiAoIWlzQWxnb3JpdGhtKGtleS5hbGdvcml0aG0sICdFQ0RTQScpKQogICAgICAgICAgICAgICAgdGhyb3cgdW51c2FibGUoJ0VDRFNBJyk7CiAgICAgICAgICAgIGNvbnN0IGV4cGVjdGVkID0gZ2V0TmFtZWRDdXJ2ZShhbGcpOwogICAgICAgICAgICBjb25zdCBhY3R1YWwgPSBrZXkuYWxnb3JpdGhtLm5hbWVkQ3VydmU7CiAgICAgICAgICAgIGlmIChhY3R1YWwgIT09IGV4cGVjdGVkKQogICAgICAgICAgICAgICAgdGhyb3cgdW51c2FibGUoZXhwZWN0ZWQsICdhbGdvcml0aG0ubmFtZWRDdXJ2ZScpOwogICAgICAgICAgICBicmVhazsKICAgICAgICB9CiAgICAgICAgZGVmYXVsdDoKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignQ3J5cHRvS2V5IGRvZXMgbm90IHN1cHBvcnQgdGhpcyBvcGVyYXRpb24nKTsKICAgIH0KICAgIGNoZWNrVXNhZ2Uoa2V5LCB1c2FnZXMpOwp9CgpmdW5jdGlvbiBtZXNzYWdlKG1zZywgYWN0dWFsLCAuLi50eXBlcykgewogICAgdHlwZXMgPSB0eXBlcy5maWx0ZXIoQm9vbGVhbik7CiAgICBpZiAodHlwZXMubGVuZ3RoID4gMikgewogICAgICAgIGNvbnN0IGxhc3QgPSB0eXBlcy5wb3AoKTsKICAgICAgICBtc2cgKz0gYG9uZSBvZiB0eXBlICR7dHlwZXMuam9pbignLCAnKX0sIG9yICR7bGFzdH0uYDsKICAgIH0KICAgIGVsc2UgaWYgKHR5cGVzLmxlbmd0aCA9PT0gMikgewogICAgICAgIG1zZyArPSBgb25lIG9mIHR5cGUgJHt0eXBlc1swXX0gb3IgJHt0eXBlc1sxXX0uYDsKICAgIH0KICAgIGVsc2UgewogICAgICAgIG1zZyArPSBgb2YgdHlwZSAke3R5cGVzWzBdfS5gOwogICAgfQogICAgaWYgKGFjdHVhbCA9PSBudWxsKSB7CiAgICAgICAgbXNnICs9IGAgUmVjZWl2ZWQgJHthY3R1YWx9YDsKICAgIH0KICAgIGVsc2UgaWYgKHR5cGVvZiBhY3R1YWwgPT09ICdmdW5jdGlvbicgJiYgYWN0dWFsLm5hbWUpIHsKICAgICAgICBtc2cgKz0gYCBSZWNlaXZlZCBmdW5jdGlvbiAke2FjdHVhbC5uYW1lfWA7CiAgICB9CiAgICBlbHNlIGlmICh0eXBlb2YgYWN0dWFsID09PSAnb2JqZWN0JyAmJiBhY3R1YWwgIT0gbnVsbCkgewogICAgICAgIGlmIChhY3R1YWwuY29uc3RydWN0b3I/Lm5hbWUpIHsKICAgICAgICAgICAgbXNnICs9IGAgUmVjZWl2ZWQgYW4gaW5zdGFuY2Ugb2YgJHthY3R1YWwuY29uc3RydWN0b3IubmFtZX1gOwogICAgICAgIH0KICAgIH0KICAgIHJldHVybiBtc2c7Cn0KdmFyIGludmFsaWRLZXlJbnB1dCA9IChhY3R1YWwsIC4uLnR5cGVzKSA9PiB7CiAgICByZXR1cm4gbWVzc2FnZSgnS2V5IG11c3QgYmUgJywgYWN0dWFsLCAuLi50eXBlcyk7Cn07CmZ1bmN0aW9uIHdpdGhBbGcoYWxnLCBhY3R1YWwsIC4uLnR5cGVzKSB7CiAgICByZXR1cm4gbWVzc2FnZShgS2V5IGZvciB0aGUgJHthbGd9IGFsZ29yaXRobSBtdXN0IGJlIGAsIGFjdHVhbCwgLi4udHlwZXMpOwp9Cgp2YXIgaXNLZXlMaWtlID0gKGtleSkgPT4gewogICAgaWYgKGlzQ3J5cHRvS2V5KGtleSkpIHsKICAgICAgICByZXR1cm4gdHJ1ZTsKICAgIH0KICAgIHJldHVybiBrZXk/LltTeW1ib2wudG9TdHJpbmdUYWddID09PSAnS2V5T2JqZWN0JzsKfTsKY29uc3QgdHlwZXMgPSBbJ0NyeXB0b0tleSddOwoKY29uc3QgaXNEaXNqb2ludCA9ICguLi5oZWFkZXJzKSA9PiB7CiAgICBjb25zdCBzb3VyY2VzID0gaGVhZGVycy5maWx0ZXIoQm9vbGVhbik7CiAgICBpZiAoc291cmNlcy5sZW5ndGggPT09IDAgfHwgc291cmNlcy5sZW5ndGggPT09IDEpIHsKICAgICAgICByZXR1cm4gdHJ1ZTsKICAgIH0KICAgIGxldCBhY2M7CiAgICBmb3IgKGNvbnN0IGhlYWRlciBvZiBzb3VyY2VzKSB7CiAgICAgICAgY29uc3QgcGFyYW1ldGVycyA9IE9iamVjdC5rZXlzKGhlYWRlcik7CiAgICAgICAgaWYgKCFhY2MgfHwgYWNjLnNpemUgPT09IDApIHsKICAgICAgICAgICAgYWNjID0gbmV3IFNldChwYXJhbWV0ZXJzKTsKICAgICAgICAgICAgY29udGludWU7CiAgICAgICAgfQogICAgICAgIGZvciAoY29uc3QgcGFyYW1ldGVyIG9mIHBhcmFtZXRlcnMpIHsKICAgICAgICAgICAgaWYgKGFjYy5oYXMocGFyYW1ldGVyKSkgewogICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGFjYy5hZGQocGFyYW1ldGVyKTsKICAgICAgICB9CiAgICB9CiAgICByZXR1cm4gdHJ1ZTsKfTsKdmFyIGlzRGlzam9pbnQkMSA9IGlzRGlzam9pbnQ7CgpmdW5jdGlvbiBpc09iamVjdExpa2UodmFsdWUpIHsKICAgIHJldHVybiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICE9PSBudWxsOwp9CmZ1bmN0aW9uIGlzT2JqZWN0KGlucHV0KSB7CiAgICBpZiAoIWlzT2JqZWN0TGlrZShpbnB1dCkgfHwgT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKGlucHV0KSAhPT0gJ1tvYmplY3QgT2JqZWN0XScpIHsKICAgICAgICByZXR1cm4gZmFsc2U7CiAgICB9CiAgICBpZiAoT2JqZWN0LmdldFByb3RvdHlwZU9mKGlucHV0KSA9PT0gbnVsbCkgewogICAgICAgIHJldHVybiB0cnVlOwogICAgfQogICAgbGV0IHByb3RvID0gaW5wdXQ7CiAgICB3aGlsZSAoT2JqZWN0LmdldFByb3RvdHlwZU9mKHByb3RvKSAhPT0gbnVsbCkgewogICAgICAgIHByb3RvID0gT2JqZWN0LmdldFByb3RvdHlwZU9mKHByb3RvKTsKICAgIH0KICAgIHJldHVybiBPYmplY3QuZ2V0UHJvdG90eXBlT2YoaW5wdXQpID09PSBwcm90bzsKfQoKdmFyIGNoZWNrS2V5TGVuZ3RoID0gKGFsZywga2V5KSA9PiB7CiAgICBpZiAoYWxnLnN0YXJ0c1dpdGgoJ1JTJykgfHwgYWxnLnN0YXJ0c1dpdGgoJ1BTJykpIHsKICAgICAgICBjb25zdCB7IG1vZHVsdXNMZW5ndGggfSA9IGtleS5hbGdvcml0aG07CiAgICAgICAgaWYgKHR5cGVvZiBtb2R1bHVzTGVuZ3RoICE9PSAnbnVtYmVyJyB8fCBtb2R1bHVzTGVuZ3RoIDwgMjA0OCkgewogICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGAke2FsZ30gcmVxdWlyZXMga2V5IG1vZHVsdXNMZW5ndGggdG8gYmUgMjA0OCBiaXRzIG9yIGxhcmdlcmApOwogICAgICAgIH0KICAgIH0KfTsKCmZ1bmN0aW9uIGlzSldLKGtleSkgewogICAgcmV0dXJuIGlzT2JqZWN0KGtleSkgJiYgdHlwZW9mIGtleS5rdHkgPT09ICdzdHJpbmcnOwp9CmZ1bmN0aW9uIGlzUHJpdmF0ZUpXSyhrZXkpIHsKICAgIHJldHVybiBrZXkua3R5ICE9PSAnb2N0JyAmJiB0eXBlb2Yga2V5LmQgPT09ICdzdHJpbmcnOwp9CmZ1bmN0aW9uIGlzUHVibGljSldLKGtleSkgewogICAgcmV0dXJuIGtleS5rdHkgIT09ICdvY3QnICYmIHR5cGVvZiBrZXkuZCA9PT0gJ3VuZGVmaW5lZCc7Cn0KZnVuY3Rpb24gaXNTZWNyZXRKV0soa2V5KSB7CiAgICByZXR1cm4gaXNKV0soa2V5KSAmJiBrZXkua3R5ID09PSAnb2N0JyAmJiB0eXBlb2Yga2V5LmsgPT09ICdzdHJpbmcnOwp9CgpmdW5jdGlvbiBzdWJ0bGVNYXBwaW5nKGp3aykgewogICAgbGV0IGFsZ29yaXRobTsKICAgIGxldCBrZXlVc2FnZXM7CiAgICBzd2l0Y2ggKGp3ay5rdHkpIHsKICAgICAgICBjYXNlICdSU0EnOiB7CiAgICAgICAgICAgIHN3aXRjaCAoandrLmFsZykgewogICAgICAgICAgICAgICAgY2FzZSAnUFMyNTYnOgogICAgICAgICAgICAgICAgY2FzZSAnUFMzODQnOgogICAgICAgICAgICAgICAgY2FzZSAnUFM1MTInOgogICAgICAgICAgICAgICAgICAgIGFsZ29yaXRobSA9IHsgbmFtZTogJ1JTQS1QU1MnLCBoYXNoOiBgU0hBLSR7andrLmFsZy5zbGljZSgtMyl9YCB9OwogICAgICAgICAgICAgICAgICAgIGtleVVzYWdlcyA9IGp3ay5kID8gWydzaWduJ10gOiBbJ3ZlcmlmeSddOwogICAgICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICAgICAgY2FzZSAnUlMyNTYnOgogICAgICAgICAgICAgICAgY2FzZSAnUlMzODQnOgogICAgICAgICAgICAgICAgY2FzZSAnUlM1MTInOgogICAgICAgICAgICAgICAgICAgIGFsZ29yaXRobSA9IHsgbmFtZTogJ1JTQVNTQS1QS0NTMS12MV81JywgaGFzaDogYFNIQS0ke2p3ay5hbGcuc2xpY2UoLTMpfWAgfTsKICAgICAgICAgICAgICAgICAgICBrZXlVc2FnZXMgPSBqd2suZCA/IFsnc2lnbiddIDogWyd2ZXJpZnknXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGNhc2UgJ1JTQS1PQUVQJzoKICAgICAgICAgICAgICAgIGNhc2UgJ1JTQS1PQUVQLTI1Nic6CiAgICAgICAgICAgICAgICBjYXNlICdSU0EtT0FFUC0zODQnOgogICAgICAgICAgICAgICAgY2FzZSAnUlNBLU9BRVAtNTEyJzoKICAgICAgICAgICAgICAgICAgICBhbGdvcml0aG0gPSB7CiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU6ICdSU0EtT0FFUCcsCiAgICAgICAgICAgICAgICAgICAgICAgIGhhc2g6IGBTSEEtJHtwYXJzZUludChqd2suYWxnLnNsaWNlKC0zKSwgMTApIHx8IDF9YCwKICAgICAgICAgICAgICAgICAgICB9OwogICAgICAgICAgICAgICAgICAgIGtleVVzYWdlcyA9IGp3ay5kID8gWydkZWNyeXB0JywgJ3Vud3JhcEtleSddIDogWydlbmNyeXB0JywgJ3dyYXBLZXknXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEpPU0VOb3RTdXBwb3J0ZWQoJ0ludmFsaWQgb3IgdW5zdXBwb3J0ZWQgSldLICJhbGciIChBbGdvcml0aG0pIFBhcmFtZXRlciB2YWx1ZScpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBjYXNlICdFQyc6IHsKICAgICAgICAgICAgc3dpdGNoIChqd2suYWxnKSB7CiAgICAgICAgICAgICAgICBjYXNlICdFUzI1Nic6CiAgICAgICAgICAgICAgICAgICAgYWxnb3JpdGhtID0geyBuYW1lOiAnRUNEU0EnLCBuYW1lZEN1cnZlOiAnUC0yNTYnIH07CiAgICAgICAgICAgICAgICAgICAga2V5VXNhZ2VzID0gandrLmQgPyBbJ3NpZ24nXSA6IFsndmVyaWZ5J107CiAgICAgICAgICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgICAgICAgICBjYXNlICdFUzM4NCc6CiAgICAgICAgICAgICAgICAgICAgYWxnb3JpdGhtID0geyBuYW1lOiAnRUNEU0EnLCBuYW1lZEN1cnZlOiAnUC0zODQnIH07CiAgICAgICAgICAgICAgICAgICAga2V5VXNhZ2VzID0gandrLmQgPyBbJ3NpZ24nXSA6IFsndmVyaWZ5J107CiAgICAgICAgICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgICAgICAgICBjYXNlICdFUzUxMic6CiAgICAgICAgICAgICAgICAgICAgYWxnb3JpdGhtID0geyBuYW1lOiAnRUNEU0EnLCBuYW1lZEN1cnZlOiAnUC01MjEnIH07CiAgICAgICAgICAgICAgICAgICAga2V5VXNhZ2VzID0gandrLmQgPyBbJ3NpZ24nXSA6IFsndmVyaWZ5J107CiAgICAgICAgICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgICAgICAgICBjYXNlICdFQ0RILUVTJzoKICAgICAgICAgICAgICAgIGNhc2UgJ0VDREgtRVMrQTEyOEtXJzoKICAgICAgICAgICAgICAgIGNhc2UgJ0VDREgtRVMrQTE5MktXJzoKICAgICAgICAgICAgICAgIGNhc2UgJ0VDREgtRVMrQTI1NktXJzoKICAgICAgICAgICAgICAgICAgICBhbGdvcml0aG0gPSB7IG5hbWU6ICdFQ0RIJywgbmFtZWRDdXJ2ZTogandrLmNydiB9OwogICAgICAgICAgICAgICAgICAgIGtleVVzYWdlcyA9IGp3ay5kID8gWydkZXJpdmVCaXRzJ10gOiBbXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEpPU0VOb3RTdXBwb3J0ZWQoJ0ludmFsaWQgb3IgdW5zdXBwb3J0ZWQgSldLICJhbGciIChBbGdvcml0aG0pIFBhcmFtZXRlciB2YWx1ZScpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBjYXNlICdPS1AnOiB7CiAgICAgICAgICAgIHN3aXRjaCAoandrLmFsZykgewogICAgICAgICAgICAgICAgY2FzZSAnRWQyNTUxOSc6CiAgICAgICAgICAgICAgICAgICAgYWxnb3JpdGhtID0geyBuYW1lOiAnRWQyNTUxOScgfTsKICAgICAgICAgICAgICAgICAgICBrZXlVc2FnZXMgPSBqd2suZCA/IFsnc2lnbiddIDogWyd2ZXJpZnknXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGNhc2UgJ0VkRFNBJzoKICAgICAgICAgICAgICAgICAgICBhbGdvcml0aG0gPSB7IG5hbWU6IGp3ay5jcnYgfTsKICAgICAgICAgICAgICAgICAgICBrZXlVc2FnZXMgPSBqd2suZCA/IFsnc2lnbiddIDogWyd2ZXJpZnknXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGNhc2UgJ0VDREgtRVMnOgogICAgICAgICAgICAgICAgY2FzZSAnRUNESC1FUytBMTI4S1cnOgogICAgICAgICAgICAgICAgY2FzZSAnRUNESC1FUytBMTkyS1cnOgogICAgICAgICAgICAgICAgY2FzZSAnRUNESC1FUytBMjU2S1cnOgogICAgICAgICAgICAgICAgICAgIGFsZ29yaXRobSA9IHsgbmFtZTogandrLmNydiB9OwogICAgICAgICAgICAgICAgICAgIGtleVVzYWdlcyA9IGp3ay5kID8gWydkZXJpdmVCaXRzJ10gOiBbXTsKICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEpPU0VOb3RTdXBwb3J0ZWQoJ0ludmFsaWQgb3IgdW5zdXBwb3J0ZWQgSldLICJhbGciIChBbGdvcml0aG0pIFBhcmFtZXRlciB2YWx1ZScpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgICBkZWZhdWx0OgogICAgICAgICAgICB0aHJvdyBuZXcgSk9TRU5vdFN1cHBvcnRlZCgnSW52YWxpZCBvciB1bnN1cHBvcnRlZCBKV0sgImt0eSIgKEtleSBUeXBlKSBQYXJhbWV0ZXIgdmFsdWUnKTsKICAgIH0KICAgIHJldHVybiB7IGFsZ29yaXRobSwga2V5VXNhZ2VzIH07Cn0KY29uc3QgcGFyc2UgPSBhc3luYyAoandrKSA9PiB7CiAgICBpZiAoIWp3ay5hbGcpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCciYWxnIiBhcmd1bWVudCBpcyByZXF1aXJlZCB3aGVuICJqd2suYWxnIiBpcyBub3QgcHJlc2VudCcpOwogICAgfQogICAgY29uc3QgeyBhbGdvcml0aG0sIGtleVVzYWdlcyB9ID0gc3VidGxlTWFwcGluZyhqd2spOwogICAgY29uc3QgcmVzdCA9IFsKICAgICAgICBhbGdvcml0aG0sCiAgICAgICAgandrLmV4dCA/PyBmYWxzZSwKICAgICAgICBqd2sua2V5X29wcyA/PyBrZXlVc2FnZXMsCiAgICBdOwogICAgY29uc3Qga2V5RGF0YSA9IHsgLi4uandrIH07CiAgICBkZWxldGUga2V5RGF0YS5hbGc7CiAgICBkZWxldGUga2V5RGF0YS51c2U7CiAgICByZXR1cm4gY3J5cHRvJDEuc3VidGxlLmltcG9ydEtleSgnandrJywga2V5RGF0YSwgLi4ucmVzdCk7Cn07CnZhciBhc0tleU9iamVjdCA9IHBhcnNlOwoKY29uc3QgZXhwb3J0S2V5VmFsdWUgPSAoaykgPT4gZGVjb2RlJDEoayk7CmxldCBwcml2Q2FjaGU7CmxldCBwdWJDYWNoZTsKY29uc3QgaXNLZXlPYmplY3QgPSAoa2V5KSA9PiB7CiAgICByZXR1cm4ga2V5Py5bU3ltYm9sLnRvU3RyaW5nVGFnXSA9PT0gJ0tleU9iamVjdCc7Cn07CmNvbnN0IGltcG9ydEFuZENhY2hlID0gYXN5bmMgKGNhY2hlLCBrZXksIGp3aywgYWxnLCBmcmVlemUgPSBmYWxzZSkgPT4gewogICAgbGV0IGNhY2hlZCA9IGNhY2hlLmdldChrZXkpOwogICAgaWYgKGNhY2hlZD8uW2FsZ10pIHsKICAgICAgICByZXR1cm4gY2FjaGVkW2FsZ107CiAgICB9CiAgICBjb25zdCBjcnlwdG9LZXkgPSBhd2FpdCBhc0tleU9iamVjdCh7IC4uLmp3aywgYWxnIH0pOwogICAgaWYgKGZyZWV6ZSkKICAgICAgICBPYmplY3QuZnJlZXplKGtleSk7CiAgICBpZiAoIWNhY2hlZCkgewogICAgICAgIGNhY2hlLnNldChrZXksIHsgW2FsZ106IGNyeXB0b0tleSB9KTsKICAgIH0KICAgIGVsc2UgewogICAgICAgIGNhY2hlZFthbGddID0gY3J5cHRvS2V5OwogICAgfQogICAgcmV0dXJuIGNyeXB0b0tleTsKfTsKY29uc3Qgbm9ybWFsaXplUHVibGljS2V5ID0gKGtleSwgYWxnKSA9PiB7CiAgICBpZiAoaXNLZXlPYmplY3Qoa2V5KSkgewogICAgICAgIGxldCBqd2sgPSBrZXkuZXhwb3J0KHsgZm9ybWF0OiAnandrJyB9KTsKICAgICAgICBkZWxldGUgandrLmQ7CiAgICAgICAgZGVsZXRlIGp3ay5kcDsKICAgICAgICBkZWxldGUgandrLmRxOwogICAgICAgIGRlbGV0ZSBqd2sucDsKICAgICAgICBkZWxldGUgandrLnE7CiAgICAgICAgZGVsZXRlIGp3ay5xaTsKICAgICAgICBpZiAoandrLmspIHsKICAgICAgICAgICAgcmV0dXJuIGV4cG9ydEtleVZhbHVlKGp3ay5rKTsKICAgICAgICB9CiAgICAgICAgcHViQ2FjaGUgfHwgKHB1YkNhY2hlID0gbmV3IFdlYWtNYXAoKSk7CiAgICAgICAgcmV0dXJuIGltcG9ydEFuZENhY2hlKHB1YkNhY2hlLCBrZXksIGp3aywgYWxnKTsKICAgIH0KICAgIGlmIChpc0pXSyhrZXkpKSB7CiAgICAgICAgaWYgKGtleS5rKQogICAgICAgICAgICByZXR1cm4gZGVjb2RlJDEoa2V5LmspOwogICAgICAgIHB1YkNhY2hlIHx8IChwdWJDYWNoZSA9IG5ldyBXZWFrTWFwKCkpOwogICAgICAgIGNvbnN0IGNyeXB0b0tleSA9IGltcG9ydEFuZENhY2hlKHB1YkNhY2hlLCBrZXksIGtleSwgYWxnLCB0cnVlKTsKICAgICAgICByZXR1cm4gY3J5cHRvS2V5OwogICAgfQogICAgcmV0dXJuIGtleTsKfTsKY29uc3Qgbm9ybWFsaXplUHJpdmF0ZUtleSA9IChrZXksIGFsZykgPT4gewogICAgaWYgKGlzS2V5T2JqZWN0KGtleSkpIHsKICAgICAgICBsZXQgandrID0ga2V5LmV4cG9ydCh7IGZvcm1hdDogJ2p3aycgfSk7CiAgICAgICAgaWYgKGp3ay5rKSB7CiAgICAgICAgICAgIHJldHVybiBleHBvcnRLZXlWYWx1ZShqd2suayk7CiAgICAgICAgfQogICAgICAgIHByaXZDYWNoZSB8fCAocHJpdkNhY2hlID0gbmV3IFdlYWtNYXAoKSk7CiAgICAgICAgcmV0dXJuIGltcG9ydEFuZENhY2hlKHByaXZDYWNoZSwga2V5LCBqd2ssIGFsZyk7CiAgICB9CiAgICBpZiAoaXNKV0soa2V5KSkgewogICAgICAgIGlmIChrZXkuaykKICAgICAgICAgICAgcmV0dXJuIGRlY29kZSQxKGtleS5rKTsKICAgICAgICBwcml2Q2FjaGUgfHwgKHByaXZDYWNoZSA9IG5ldyBXZWFrTWFwKCkpOwogICAgICAgIGNvbnN0IGNyeXB0b0tleSA9IGltcG9ydEFuZENhY2hlKHByaXZDYWNoZSwga2V5LCBrZXksIGFsZywgdHJ1ZSk7CiAgICAgICAgcmV0dXJuIGNyeXB0b0tleTsKICAgIH0KICAgIHJldHVybiBrZXk7Cn07CnZhciBub3JtYWxpemUgPSB7IG5vcm1hbGl6ZVB1YmxpY0tleSwgbm9ybWFsaXplUHJpdmF0ZUtleSB9OwoKYXN5bmMgZnVuY3Rpb24gaW1wb3J0SldLKGp3aywgYWxnKSB7CiAgICBpZiAoIWlzT2JqZWN0KGp3aykpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdKV0sgbXVzdCBiZSBhbiBvYmplY3QnKTsKICAgIH0KICAgIGFsZyB8fCAoYWxnID0gandrLmFsZyk7CiAgICBzd2l0Y2ggKGp3ay5rdHkpIHsKICAgICAgICBjYXNlICdvY3QnOgogICAgICAgICAgICBpZiAodHlwZW9mIGp3ay5rICE9PSAnc3RyaW5nJyB8fCAhandrLmspIHsKICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ21pc3NpbmcgImsiIChLZXkgVmFsdWUpIFBhcmFtZXRlciB2YWx1ZScpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIHJldHVybiBkZWNvZGUkMShqd2suayk7CiAgICAgICAgY2FzZSAnUlNBJzoKICAgICAgICAgICAgaWYgKCdvdGgnIGluIGp3ayAmJiBqd2sub3RoICE9PSB1bmRlZmluZWQpIHsKICAgICAgICAgICAgICAgIHRocm93IG5ldyBKT1NFTm90U3VwcG9ydGVkKCdSU0EgSldLICJvdGgiIChPdGhlciBQcmltZXMgSW5mbykgUGFyYW1ldGVyIHZhbHVlIGlzIG5vdCBzdXBwb3J0ZWQnKTsKICAgICAgICAgICAgfQogICAgICAgIGNhc2UgJ0VDJzoKICAgICAgICBjYXNlICdPS1AnOgogICAgICAgICAgICByZXR1cm4gYXNLZXlPYmplY3QoeyAuLi5qd2ssIGFsZyB9KTsKICAgICAgICBkZWZhdWx0OgogICAgICAgICAgICB0aHJvdyBuZXcgSk9TRU5vdFN1cHBvcnRlZCgnVW5zdXBwb3J0ZWQgImt0eSIgKEtleSBUeXBlKSBQYXJhbWV0ZXIgdmFsdWUnKTsKICAgIH0KfQoKY29uc3QgdGFnID0gKGtleSkgPT4ga2V5Py5bU3ltYm9sLnRvU3RyaW5nVGFnXTsKY29uc3QgandrTWF0Y2hlc09wID0gKGFsZywga2V5LCB1c2FnZSkgPT4gewogICAgaWYgKGtleS51c2UgIT09IHVuZGVmaW5lZCAmJiBrZXkudXNlICE9PSAnc2lnJykgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0ludmFsaWQga2V5IGZvciB0aGlzIG9wZXJhdGlvbiwgd2hlbiBwcmVzZW50IGl0cyB1c2UgbXVzdCBiZSBzaWcnKTsKICAgIH0KICAgIGlmIChrZXkua2V5X29wcyAhPT0gdW5kZWZpbmVkICYmIGtleS5rZXlfb3BzLmluY2x1ZGVzPy4odXNhZ2UpICE9PSB0cnVlKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSW52YWxpZCBrZXkgZm9yIHRoaXMgb3BlcmF0aW9uLCB3aGVuIHByZXNlbnQgaXRzIGtleV9vcHMgbXVzdCBpbmNsdWRlICR7dXNhZ2V9YCk7CiAgICB9CiAgICBpZiAoa2V5LmFsZyAhPT0gdW5kZWZpbmVkICYmIGtleS5hbGcgIT09IGFsZykgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQga2V5IGZvciB0aGlzIG9wZXJhdGlvbiwgd2hlbiBwcmVzZW50IGl0cyBhbGcgbXVzdCBiZSAke2FsZ31gKTsKICAgIH0KICAgIHJldHVybiB0cnVlOwp9Owpjb25zdCBzeW1tZXRyaWNUeXBlQ2hlY2sgPSAoYWxnLCBrZXksIHVzYWdlLCBhbGxvd0p3aykgPT4gewogICAgaWYgKGtleSBpbnN0YW5jZW9mIFVpbnQ4QXJyYXkpCiAgICAgICAgcmV0dXJuOwogICAgaWYgKGFsbG93SndrICYmIGlzSldLKGtleSkpIHsKICAgICAgICBpZiAoaXNTZWNyZXRKV0soa2V5KSAmJiBqd2tNYXRjaGVzT3AoYWxnLCBrZXksIHVzYWdlKSkKICAgICAgICAgICAgcmV0dXJuOwogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEpTT04gV2ViIEtleSBmb3Igc3ltbWV0cmljIGFsZ29yaXRobXMgbXVzdCBoYXZlIEpXSyAia3R5IiAoS2V5IFR5cGUpIGVxdWFsIHRvICJvY3QiIGFuZCB0aGUgSldLICJrIiAoS2V5IFZhbHVlKSBwcmVzZW50YCk7CiAgICB9CiAgICBpZiAoIWlzS2V5TGlrZShrZXkpKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcih3aXRoQWxnKGFsZywga2V5LCAuLi50eXBlcywgJ1VpbnQ4QXJyYXknLCBhbGxvd0p3ayA/ICdKU09OIFdlYiBLZXknIDogbnVsbCkpOwogICAgfQogICAgaWYgKGtleS50eXBlICE9PSAnc2VjcmV0JykgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYCR7dGFnKGtleSl9IGluc3RhbmNlcyBmb3Igc3ltbWV0cmljIGFsZ29yaXRobXMgbXVzdCBiZSBvZiB0eXBlICJzZWNyZXQiYCk7CiAgICB9Cn07CmNvbnN0IGFzeW1tZXRyaWNUeXBlQ2hlY2sgPSAoYWxnLCBrZXksIHVzYWdlLCBhbGxvd0p3aykgPT4gewogICAgaWYgKGFsbG93SndrICYmIGlzSldLKGtleSkpIHsKICAgICAgICBzd2l0Y2ggKHVzYWdlKSB7CiAgICAgICAgICAgIGNhc2UgJ3NpZ24nOgogICAgICAgICAgICAgICAgaWYgKGlzUHJpdmF0ZUpXSyhrZXkpICYmIGp3a01hdGNoZXNPcChhbGcsIGtleSwgdXNhZ2UpKQogICAgICAgICAgICAgICAgICAgIHJldHVybjsKICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEpTT04gV2ViIEtleSBmb3IgdGhpcyBvcGVyYXRpb24gYmUgYSBwcml2YXRlIEpXS2ApOwogICAgICAgICAgICBjYXNlICd2ZXJpZnknOgogICAgICAgICAgICAgICAgaWYgKGlzUHVibGljSldLKGtleSkgJiYgandrTWF0Y2hlc09wKGFsZywga2V5LCB1c2FnZSkpCiAgICAgICAgICAgICAgICAgICAgcmV0dXJuOwogICAgICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSlNPTiBXZWIgS2V5IGZvciB0aGlzIG9wZXJhdGlvbiBiZSBhIHB1YmxpYyBKV0tgKTsKICAgICAgICB9CiAgICB9CiAgICBpZiAoIWlzS2V5TGlrZShrZXkpKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcih3aXRoQWxnKGFsZywga2V5LCAuLi50eXBlcywgYWxsb3dKd2sgPyAnSlNPTiBXZWIgS2V5JyA6IG51bGwpKTsKICAgIH0KICAgIGlmIChrZXkudHlwZSA9PT0gJ3NlY3JldCcpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGAke3RhZyhrZXkpfSBpbnN0YW5jZXMgZm9yIGFzeW1tZXRyaWMgYWxnb3JpdGhtcyBtdXN0IG5vdCBiZSBvZiB0eXBlICJzZWNyZXQiYCk7CiAgICB9CiAgICBpZiAodXNhZ2UgPT09ICdzaWduJyAmJiBrZXkudHlwZSA9PT0gJ3B1YmxpYycpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGAke3RhZyhrZXkpfSBpbnN0YW5jZXMgZm9yIGFzeW1tZXRyaWMgYWxnb3JpdGhtIHNpZ25pbmcgbXVzdCBiZSBvZiB0eXBlICJwcml2YXRlImApOwogICAgfQogICAgaWYgKHVzYWdlID09PSAnZGVjcnlwdCcgJiYga2V5LnR5cGUgPT09ICdwdWJsaWMnKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgJHt0YWcoa2V5KX0gaW5zdGFuY2VzIGZvciBhc3ltbWV0cmljIGFsZ29yaXRobSBkZWNyeXB0aW9uIG11c3QgYmUgb2YgdHlwZSAicHJpdmF0ZSJgKTsKICAgIH0KICAgIGlmIChrZXkuYWxnb3JpdGhtICYmIHVzYWdlID09PSAndmVyaWZ5JyAmJiBrZXkudHlwZSA9PT0gJ3ByaXZhdGUnKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgJHt0YWcoa2V5KX0gaW5zdGFuY2VzIGZvciBhc3ltbWV0cmljIGFsZ29yaXRobSB2ZXJpZnlpbmcgbXVzdCBiZSBvZiB0eXBlICJwdWJsaWMiYCk7CiAgICB9CiAgICBpZiAoa2V5LmFsZ29yaXRobSAmJiB1c2FnZSA9PT0gJ2VuY3J5cHQnICYmIGtleS50eXBlID09PSAncHJpdmF0ZScpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGAke3RhZyhrZXkpfSBpbnN0YW5jZXMgZm9yIGFzeW1tZXRyaWMgYWxnb3JpdGhtIGVuY3J5cHRpb24gbXVzdCBiZSBvZiB0eXBlICJwdWJsaWMiYCk7CiAgICB9Cn07CmZ1bmN0aW9uIGNoZWNrS2V5VHlwZShhbGxvd0p3aywgYWxnLCBrZXksIHVzYWdlKSB7CiAgICBjb25zdCBzeW1tZXRyaWMgPSBhbGcuc3RhcnRzV2l0aCgnSFMnKSB8fAogICAgICAgIGFsZyA9PT0gJ2RpcicgfHwKICAgICAgICBhbGcuc3RhcnRzV2l0aCgnUEJFUzInKSB8fAogICAgICAgIC9eQVxkezN9KD86R0NNKT9LVyQvLnRlc3QoYWxnKTsKICAgIGlmIChzeW1tZXRyaWMpIHsKICAgICAgICBzeW1tZXRyaWNUeXBlQ2hlY2soYWxnLCBrZXksIHVzYWdlLCBhbGxvd0p3ayk7CiAgICB9CiAgICBlbHNlIHsKICAgICAgICBhc3ltbWV0cmljVHlwZUNoZWNrKGFsZywga2V5LCB1c2FnZSwgYWxsb3dKd2spOwogICAgfQp9CmNoZWNrS2V5VHlwZS5iaW5kKHVuZGVmaW5lZCwgZmFsc2UpOwpjb25zdCBjaGVja0tleVR5cGVXaXRoSndrID0gY2hlY2tLZXlUeXBlLmJpbmQodW5kZWZpbmVkLCB0cnVlKTsKCmZ1bmN0aW9uIHZhbGlkYXRlQ3JpdChFcnIsIHJlY29nbml6ZWREZWZhdWx0LCByZWNvZ25pemVkT3B0aW9uLCBwcm90ZWN0ZWRIZWFkZXIsIGpvc2VIZWFkZXIpIHsKICAgIGlmIChqb3NlSGVhZGVyLmNyaXQgIT09IHVuZGVmaW5lZCAmJiBwcm90ZWN0ZWRIZWFkZXI/LmNyaXQgPT09IHVuZGVmaW5lZCkgewogICAgICAgIHRocm93IG5ldyBFcnIoJyJjcml0IiAoQ3JpdGljYWwpIEhlYWRlciBQYXJhbWV0ZXIgTVVTVCBiZSBpbnRlZ3JpdHkgcHJvdGVjdGVkJyk7CiAgICB9CiAgICBpZiAoIXByb3RlY3RlZEhlYWRlciB8fCBwcm90ZWN0ZWRIZWFkZXIuY3JpdCA9PT0gdW5kZWZpbmVkKSB7CiAgICAgICAgcmV0dXJuIG5ldyBTZXQoKTsKICAgIH0KICAgIGlmICghQXJyYXkuaXNBcnJheShwcm90ZWN0ZWRIZWFkZXIuY3JpdCkgfHwKICAgICAgICBwcm90ZWN0ZWRIZWFkZXIuY3JpdC5sZW5ndGggPT09IDAgfHwKICAgICAgICBwcm90ZWN0ZWRIZWFkZXIuY3JpdC5zb21lKChpbnB1dCkgPT4gdHlwZW9mIGlucHV0ICE9PSAnc3RyaW5nJyB8fCBpbnB1dC5sZW5ndGggPT09IDApKSB7CiAgICAgICAgdGhyb3cgbmV3IEVycignImNyaXQiIChDcml0aWNhbCkgSGVhZGVyIFBhcmFtZXRlciBNVVNUIGJlIGFuIGFycmF5IG9mIG5vbi1lbXB0eSBzdHJpbmdzIHdoZW4gcHJlc2VudCcpOwogICAgfQogICAgbGV0IHJlY29nbml6ZWQ7CiAgICBpZiAocmVjb2duaXplZE9wdGlvbiAhPT0gdW5kZWZpbmVkKSB7CiAgICAgICAgcmVjb2duaXplZCA9IG5ldyBNYXAoWy4uLk9iamVjdC5lbnRyaWVzKHJlY29nbml6ZWRPcHRpb24pLCAuLi5yZWNvZ25pemVkRGVmYXVsdC5lbnRyaWVzKCldKTsKICAgIH0KICAgIGVsc2UgewogICAgICAgIHJlY29nbml6ZWQgPSByZWNvZ25pemVkRGVmYXVsdDsKICAgIH0KICAgIGZvciAoY29uc3QgcGFyYW1ldGVyIG9mIHByb3RlY3RlZEhlYWRlci5jcml0KSB7CiAgICAgICAgaWYgKCFyZWNvZ25pemVkLmhhcyhwYXJhbWV0ZXIpKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKT1NFTm90U3VwcG9ydGVkKGBFeHRlbnNpb24gSGVhZGVyIFBhcmFtZXRlciAiJHtwYXJhbWV0ZXJ9IiBpcyBub3QgcmVjb2duaXplZGApOwogICAgICAgIH0KICAgICAgICBpZiAoam9zZUhlYWRlcltwYXJhbWV0ZXJdID09PSB1bmRlZmluZWQpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEVycihgRXh0ZW5zaW9uIEhlYWRlciBQYXJhbWV0ZXIgIiR7cGFyYW1ldGVyfSIgaXMgbWlzc2luZ2ApOwogICAgICAgIH0KICAgICAgICBpZiAocmVjb2duaXplZC5nZXQocGFyYW1ldGVyKSAmJiBwcm90ZWN0ZWRIZWFkZXJbcGFyYW1ldGVyXSA9PT0gdW5kZWZpbmVkKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBFcnIoYEV4dGVuc2lvbiBIZWFkZXIgUGFyYW1ldGVyICIke3BhcmFtZXRlcn0iIE1VU1QgYmUgaW50ZWdyaXR5IHByb3RlY3RlZGApOwogICAgICAgIH0KICAgIH0KICAgIHJldHVybiBuZXcgU2V0KHByb3RlY3RlZEhlYWRlci5jcml0KTsKfQoKY29uc3QgdmFsaWRhdGVBbGdvcml0aG1zID0gKG9wdGlvbiwgYWxnb3JpdGhtcykgPT4gewogICAgaWYgKGFsZ29yaXRobXMgIT09IHVuZGVmaW5lZCAmJgogICAgICAgICghQXJyYXkuaXNBcnJheShhbGdvcml0aG1zKSB8fCBhbGdvcml0aG1zLnNvbWUoKHMpID0+IHR5cGVvZiBzICE9PSAnc3RyaW5nJykpKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgIiR7b3B0aW9ufSIgb3B0aW9uIG11c3QgYmUgYW4gYXJyYXkgb2Ygc3RyaW5nc2ApOwogICAgfQogICAgaWYgKCFhbGdvcml0aG1zKSB7CiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDsKICAgIH0KICAgIHJldHVybiBuZXcgU2V0KGFsZ29yaXRobXMpOwp9Owp2YXIgdmFsaWRhdGVBbGdvcml0aG1zJDEgPSB2YWxpZGF0ZUFsZ29yaXRobXM7Cgpjb25zdCBrZXlUb0pXSyA9IGFzeW5jIChrZXkpID0+IHsKICAgIGlmIChrZXkgaW5zdGFuY2VvZiBVaW50OEFycmF5KSB7CiAgICAgICAgcmV0dXJuIHsKICAgICAgICAgICAga3R5OiAnb2N0JywKICAgICAgICAgICAgazogZW5jb2RlKGtleSksCiAgICAgICAgfTsKICAgIH0KICAgIGlmICghaXNDcnlwdG9LZXkoa2V5KSkgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoaW52YWxpZEtleUlucHV0KGtleSwgLi4udHlwZXMsICdVaW50OEFycmF5JykpOwogICAgfQogICAgaWYgKCFrZXkuZXh0cmFjdGFibGUpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdub24tZXh0cmFjdGFibGUgQ3J5cHRvS2V5IGNhbm5vdCBiZSBleHBvcnRlZCBhcyBhIEpXSycpOwogICAgfQogICAgY29uc3QgeyBleHQsIGtleV9vcHMsIGFsZywgdXNlLCAuLi5qd2sgfSA9IGF3YWl0IGNyeXB0byQxLnN1YnRsZS5leHBvcnRLZXkoJ2p3aycsIGtleSk7CiAgICByZXR1cm4gandrOwp9Owp2YXIga2V5VG9KV0skMSA9IGtleVRvSldLOwoKYXN5bmMgZnVuY3Rpb24gZXhwb3J0SldLKGtleSkgewogICAgcmV0dXJuIGtleVRvSldLJDEoa2V5KTsKfQoKZnVuY3Rpb24gc3VidGxlRHNhKGFsZywgYWxnb3JpdGhtKSB7CiAgICBjb25zdCBoYXNoID0gYFNIQS0ke2FsZy5zbGljZSgtMyl9YDsKICAgIHN3aXRjaCAoYWxnKSB7CiAgICAgICAgY2FzZSAnSFMyNTYnOgogICAgICAgIGNhc2UgJ0hTMzg0JzoKICAgICAgICBjYXNlICdIUzUxMic6CiAgICAgICAgICAgIHJldHVybiB7IGhhc2gsIG5hbWU6ICdITUFDJyB9OwogICAgICAgIGNhc2UgJ1BTMjU2JzoKICAgICAgICBjYXNlICdQUzM4NCc6CiAgICAgICAgY2FzZSAnUFM1MTInOgogICAgICAgICAgICByZXR1cm4geyBoYXNoLCBuYW1lOiAnUlNBLVBTUycsIHNhbHRMZW5ndGg6IGFsZy5zbGljZSgtMykgPj4gMyB9OwogICAgICAgIGNhc2UgJ1JTMjU2JzoKICAgICAgICBjYXNlICdSUzM4NCc6CiAgICAgICAgY2FzZSAnUlM1MTInOgogICAgICAgICAgICByZXR1cm4geyBoYXNoLCBuYW1lOiAnUlNBU1NBLVBLQ1MxLXYxXzUnIH07CiAgICAgICAgY2FzZSAnRVMyNTYnOgogICAgICAgIGNhc2UgJ0VTMzg0JzoKICAgICAgICBjYXNlICdFUzUxMic6CiAgICAgICAgICAgIHJldHVybiB7IGhhc2gsIG5hbWU6ICdFQ0RTQScsIG5hbWVkQ3VydmU6IGFsZ29yaXRobS5uYW1lZEN1cnZlIH07CiAgICAgICAgY2FzZSAnRWQyNTUxOSc6CiAgICAgICAgICAgIHJldHVybiB7IG5hbWU6ICdFZDI1NTE5JyB9OwogICAgICAgIGNhc2UgJ0VkRFNBJzoKICAgICAgICAgICAgcmV0dXJuIHsgbmFtZTogYWxnb3JpdGhtLm5hbWUgfTsKICAgICAgICBkZWZhdWx0OgogICAgICAgICAgICB0aHJvdyBuZXcgSk9TRU5vdFN1cHBvcnRlZChgYWxnICR7YWxnfSBpcyBub3Qgc3VwcG9ydGVkIGVpdGhlciBieSBKT1NFIG9yIHlvdXIgamF2YXNjcmlwdCBydW50aW1lYCk7CiAgICB9Cn0KCmFzeW5jIGZ1bmN0aW9uIGdldENyeXB0b0tleShhbGcsIGtleSwgdXNhZ2UpIHsKICAgIGlmICh1c2FnZSA9PT0gJ3NpZ24nKSB7CiAgICAgICAga2V5ID0gYXdhaXQgbm9ybWFsaXplLm5vcm1hbGl6ZVByaXZhdGVLZXkoa2V5LCBhbGcpOwogICAgfQogICAgaWYgKHVzYWdlID09PSAndmVyaWZ5JykgewogICAgICAgIGtleSA9IGF3YWl0IG5vcm1hbGl6ZS5ub3JtYWxpemVQdWJsaWNLZXkoa2V5LCBhbGcpOwogICAgfQogICAgaWYgKGlzQ3J5cHRvS2V5KGtleSkpIHsKICAgICAgICBjaGVja1NpZ0NyeXB0b0tleShrZXksIGFsZywgdXNhZ2UpOwogICAgICAgIHJldHVybiBrZXk7CiAgICB9CiAgICBpZiAoa2V5IGluc3RhbmNlb2YgVWludDhBcnJheSkgewogICAgICAgIGlmICghYWxnLnN0YXJ0c1dpdGgoJ0hTJykpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihpbnZhbGlkS2V5SW5wdXQoa2V5LCAuLi50eXBlcykpOwogICAgICAgIH0KICAgICAgICByZXR1cm4gY3J5cHRvJDEuc3VidGxlLmltcG9ydEtleSgncmF3Jywga2V5LCB7IGhhc2g6IGBTSEEtJHthbGcuc2xpY2UoLTMpfWAsIG5hbWU6ICdITUFDJyB9LCBmYWxzZSwgW3VzYWdlXSk7CiAgICB9CiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGludmFsaWRLZXlJbnB1dChrZXksIC4uLnR5cGVzLCAnVWludDhBcnJheScsICdKU09OIFdlYiBLZXknKSk7Cn0KCmNvbnN0IHZlcmlmeSA9IGFzeW5jIChhbGcsIGtleSwgc2lnbmF0dXJlLCBkYXRhKSA9PiB7CiAgICBjb25zdCBjcnlwdG9LZXkgPSBhd2FpdCBnZXRDcnlwdG9LZXkoYWxnLCBrZXksICd2ZXJpZnknKTsKICAgIGNoZWNrS2V5TGVuZ3RoKGFsZywgY3J5cHRvS2V5KTsKICAgIGNvbnN0IGFsZ29yaXRobSA9IHN1YnRsZURzYShhbGcsIGNyeXB0b0tleS5hbGdvcml0aG0pOwogICAgdHJ5IHsKICAgICAgICByZXR1cm4gYXdhaXQgY3J5cHRvJDEuc3VidGxlLnZlcmlmeShhbGdvcml0aG0sIGNyeXB0b0tleSwgc2lnbmF0dXJlLCBkYXRhKTsKICAgIH0KICAgIGNhdGNoIHsKICAgICAgICByZXR1cm4gZmFsc2U7CiAgICB9Cn07CnZhciB2ZXJpZnkkMSA9IHZlcmlmeTsKCmFzeW5jIGZ1bmN0aW9uIGZsYXR0ZW5lZFZlcmlmeShqd3MsIGtleSwgb3B0aW9ucykgewogICAgaWYgKCFpc09iamVjdChqd3MpKSB7CiAgICAgICAgdGhyb3cgbmV3IEpXU0ludmFsaWQoJ0ZsYXR0ZW5lZCBKV1MgbXVzdCBiZSBhbiBvYmplY3QnKTsKICAgIH0KICAgIGlmIChqd3MucHJvdGVjdGVkID09PSB1bmRlZmluZWQgJiYgandzLmhlYWRlciA9PT0gdW5kZWZpbmVkKSB7CiAgICAgICAgdGhyb3cgbmV3IEpXU0ludmFsaWQoJ0ZsYXR0ZW5lZCBKV1MgbXVzdCBoYXZlIGVpdGhlciBvZiB0aGUgInByb3RlY3RlZCIgb3IgImhlYWRlciIgbWVtYmVycycpOwogICAgfQogICAgaWYgKGp3cy5wcm90ZWN0ZWQgIT09IHVuZGVmaW5lZCAmJiB0eXBlb2YgandzLnByb3RlY3RlZCAhPT0gJ3N0cmluZycpIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnSldTIFByb3RlY3RlZCBIZWFkZXIgaW5jb3JyZWN0IHR5cGUnKTsKICAgIH0KICAgIGlmIChqd3MucGF5bG9hZCA9PT0gdW5kZWZpbmVkKSB7CiAgICAgICAgdGhyb3cgbmV3IEpXU0ludmFsaWQoJ0pXUyBQYXlsb2FkIG1pc3NpbmcnKTsKICAgIH0KICAgIGlmICh0eXBlb2YgandzLnNpZ25hdHVyZSAhPT0gJ3N0cmluZycpIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnSldTIFNpZ25hdHVyZSBtaXNzaW5nIG9yIGluY29ycmVjdCB0eXBlJyk7CiAgICB9CiAgICBpZiAoandzLmhlYWRlciAhPT0gdW5kZWZpbmVkICYmICFpc09iamVjdChqd3MuaGVhZGVyKSkgewogICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdKV1MgVW5wcm90ZWN0ZWQgSGVhZGVyIGluY29ycmVjdCB0eXBlJyk7CiAgICB9CiAgICBsZXQgcGFyc2VkUHJvdCA9IHt9OwogICAgaWYgKGp3cy5wcm90ZWN0ZWQpIHsKICAgICAgICB0cnkgewogICAgICAgICAgICBjb25zdCBwcm90ZWN0ZWRIZWFkZXIgPSBkZWNvZGUkMShqd3MucHJvdGVjdGVkKTsKICAgICAgICAgICAgcGFyc2VkUHJvdCA9IEpTT04ucGFyc2UoZGVjb2Rlci5kZWNvZGUocHJvdGVjdGVkSGVhZGVyKSk7CiAgICAgICAgfQogICAgICAgIGNhdGNoIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXU0ludmFsaWQoJ0pXUyBQcm90ZWN0ZWQgSGVhZGVyIGlzIGludmFsaWQnKTsKICAgICAgICB9CiAgICB9CiAgICBpZiAoIWlzRGlzam9pbnQkMShwYXJzZWRQcm90LCBqd3MuaGVhZGVyKSkgewogICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdKV1MgUHJvdGVjdGVkIGFuZCBKV1MgVW5wcm90ZWN0ZWQgSGVhZGVyIFBhcmFtZXRlciBuYW1lcyBtdXN0IGJlIGRpc2pvaW50Jyk7CiAgICB9CiAgICBjb25zdCBqb3NlSGVhZGVyID0gewogICAgICAgIC4uLnBhcnNlZFByb3QsCiAgICAgICAgLi4uandzLmhlYWRlciwKICAgIH07CiAgICBjb25zdCBleHRlbnNpb25zID0gdmFsaWRhdGVDcml0KEpXU0ludmFsaWQsIG5ldyBNYXAoW1snYjY0JywgdHJ1ZV1dKSwgb3B0aW9ucz8uY3JpdCwgcGFyc2VkUHJvdCwgam9zZUhlYWRlcik7CiAgICBsZXQgYjY0ID0gdHJ1ZTsKICAgIGlmIChleHRlbnNpb25zLmhhcygnYjY0JykpIHsKICAgICAgICBiNjQgPSBwYXJzZWRQcm90LmI2NDsKICAgICAgICBpZiAodHlwZW9mIGI2NCAhPT0gJ2Jvb2xlYW4nKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdUaGUgImI2NCIgKGJhc2U2NHVybC1lbmNvZGUgcGF5bG9hZCkgSGVhZGVyIFBhcmFtZXRlciBtdXN0IGJlIGEgYm9vbGVhbicpOwogICAgICAgIH0KICAgIH0KICAgIGNvbnN0IHsgYWxnIH0gPSBqb3NlSGVhZGVyOwogICAgaWYgKHR5cGVvZiBhbGcgIT09ICdzdHJpbmcnIHx8ICFhbGcpIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnSldTICJhbGciIChBbGdvcml0aG0pIEhlYWRlciBQYXJhbWV0ZXIgbWlzc2luZyBvciBpbnZhbGlkJyk7CiAgICB9CiAgICBjb25zdCBhbGdvcml0aG1zID0gb3B0aW9ucyAmJiB2YWxpZGF0ZUFsZ29yaXRobXMkMSgnYWxnb3JpdGhtcycsIG9wdGlvbnMuYWxnb3JpdGhtcyk7CiAgICBpZiAoYWxnb3JpdGhtcyAmJiAhYWxnb3JpdGhtcy5oYXMoYWxnKSkgewogICAgICAgIHRocm93IG5ldyBKT1NFQWxnTm90QWxsb3dlZCgnImFsZyIgKEFsZ29yaXRobSkgSGVhZGVyIFBhcmFtZXRlciB2YWx1ZSBub3QgYWxsb3dlZCcpOwogICAgfQogICAgaWYgKGI2NCkgewogICAgICAgIGlmICh0eXBlb2YgandzLnBheWxvYWQgIT09ICdzdHJpbmcnKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdKV1MgUGF5bG9hZCBtdXN0IGJlIGEgc3RyaW5nJyk7CiAgICAgICAgfQogICAgfQogICAgZWxzZSBpZiAodHlwZW9mIGp3cy5wYXlsb2FkICE9PSAnc3RyaW5nJyAmJiAhKGp3cy5wYXlsb2FkIGluc3RhbmNlb2YgVWludDhBcnJheSkpIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnSldTIFBheWxvYWQgbXVzdCBiZSBhIHN0cmluZyBvciBhbiBVaW50OEFycmF5IGluc3RhbmNlJyk7CiAgICB9CiAgICBsZXQgcmVzb2x2ZWRLZXkgPSBmYWxzZTsKICAgIGlmICh0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSB7CiAgICAgICAga2V5ID0gYXdhaXQga2V5KHBhcnNlZFByb3QsIGp3cyk7CiAgICAgICAgcmVzb2x2ZWRLZXkgPSB0cnVlOwogICAgICAgIGNoZWNrS2V5VHlwZVdpdGhKd2soYWxnLCBrZXksICd2ZXJpZnknKTsKICAgICAgICBpZiAoaXNKV0soa2V5KSkgewogICAgICAgICAgICBrZXkgPSBhd2FpdCBpbXBvcnRKV0soa2V5LCBhbGcpOwogICAgICAgIH0KICAgIH0KICAgIGVsc2UgewogICAgICAgIGNoZWNrS2V5VHlwZVdpdGhKd2soYWxnLCBrZXksICd2ZXJpZnknKTsKICAgIH0KICAgIGNvbnN0IGRhdGEgPSBjb25jYXQoZW5jb2Rlci5lbmNvZGUoandzLnByb3RlY3RlZCA/PyAnJyksIGVuY29kZXIuZW5jb2RlKCcuJyksIHR5cGVvZiBqd3MucGF5bG9hZCA9PT0gJ3N0cmluZycgPyBlbmNvZGVyLmVuY29kZShqd3MucGF5bG9hZCkgOiBqd3MucGF5bG9hZCk7CiAgICBsZXQgc2lnbmF0dXJlOwogICAgdHJ5IHsKICAgICAgICBzaWduYXR1cmUgPSBkZWNvZGUkMShqd3Muc2lnbmF0dXJlKTsKICAgIH0KICAgIGNhdGNoIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnRmFpbGVkIHRvIGJhc2U2NHVybCBkZWNvZGUgdGhlIHNpZ25hdHVyZScpOwogICAgfQogICAgY29uc3QgdmVyaWZpZWQgPSBhd2FpdCB2ZXJpZnkkMShhbGcsIGtleSwgc2lnbmF0dXJlLCBkYXRhKTsKICAgIGlmICghdmVyaWZpZWQpIHsKICAgICAgICB0aHJvdyBuZXcgSldTU2lnbmF0dXJlVmVyaWZpY2F0aW9uRmFpbGVkKCk7CiAgICB9CiAgICBsZXQgcGF5bG9hZDsKICAgIGlmIChiNjQpIHsKICAgICAgICB0cnkgewogICAgICAgICAgICBwYXlsb2FkID0gZGVjb2RlJDEoandzLnBheWxvYWQpOwogICAgICAgIH0KICAgICAgICBjYXRjaCB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdGYWlsZWQgdG8gYmFzZTY0dXJsIGRlY29kZSB0aGUgcGF5bG9hZCcpOwogICAgICAgIH0KICAgIH0KICAgIGVsc2UgaWYgKHR5cGVvZiBqd3MucGF5bG9hZCA9PT0gJ3N0cmluZycpIHsKICAgICAgICBwYXlsb2FkID0gZW5jb2Rlci5lbmNvZGUoandzLnBheWxvYWQpOwogICAgfQogICAgZWxzZSB7CiAgICAgICAgcGF5bG9hZCA9IGp3cy5wYXlsb2FkOwogICAgfQogICAgY29uc3QgcmVzdWx0ID0geyBwYXlsb2FkIH07CiAgICBpZiAoandzLnByb3RlY3RlZCAhPT0gdW5kZWZpbmVkKSB7CiAgICAgICAgcmVzdWx0LnByb3RlY3RlZEhlYWRlciA9IHBhcnNlZFByb3Q7CiAgICB9CiAgICBpZiAoandzLmhlYWRlciAhPT0gdW5kZWZpbmVkKSB7CiAgICAgICAgcmVzdWx0LnVucHJvdGVjdGVkSGVhZGVyID0gandzLmhlYWRlcjsKICAgIH0KICAgIGlmIChyZXNvbHZlZEtleSkgewogICAgICAgIHJldHVybiB7IC4uLnJlc3VsdCwga2V5IH07CiAgICB9CiAgICByZXR1cm4gcmVzdWx0Owp9Cgphc3luYyBmdW5jdGlvbiBjb21wYWN0VmVyaWZ5KGp3cywga2V5LCBvcHRpb25zKSB7CiAgICBpZiAoandzIGluc3RhbmNlb2YgVWludDhBcnJheSkgewogICAgICAgIGp3cyA9IGRlY29kZXIuZGVjb2RlKGp3cyk7CiAgICB9CiAgICBpZiAodHlwZW9mIGp3cyAhPT0gJ3N0cmluZycpIHsKICAgICAgICB0aHJvdyBuZXcgSldTSW52YWxpZCgnQ29tcGFjdCBKV1MgbXVzdCBiZSBhIHN0cmluZyBvciBVaW50OEFycmF5Jyk7CiAgICB9CiAgICBjb25zdCB7IDA6IHByb3RlY3RlZEhlYWRlciwgMTogcGF5bG9hZCwgMjogc2lnbmF0dXJlLCBsZW5ndGggfSA9IGp3cy5zcGxpdCgnLicpOwogICAgaWYgKGxlbmd0aCAhPT0gMykgewogICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdJbnZhbGlkIENvbXBhY3QgSldTJyk7CiAgICB9CiAgICBjb25zdCB2ZXJpZmllZCA9IGF3YWl0IGZsYXR0ZW5lZFZlcmlmeSh7IHBheWxvYWQsIHByb3RlY3RlZDogcHJvdGVjdGVkSGVhZGVyLCBzaWduYXR1cmUgfSwga2V5LCBvcHRpb25zKTsKICAgIGNvbnN0IHJlc3VsdCA9IHsgcGF5bG9hZDogdmVyaWZpZWQucGF5bG9hZCwgcHJvdGVjdGVkSGVhZGVyOiB2ZXJpZmllZC5wcm90ZWN0ZWRIZWFkZXIgfTsKICAgIGlmICh0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSB7CiAgICAgICAgcmV0dXJuIHsgLi4ucmVzdWx0LCBrZXk6IHZlcmlmaWVkLmtleSB9OwogICAgfQogICAgcmV0dXJuIHJlc3VsdDsKfQoKdmFyIGVwb2NoID0gKGRhdGUpID0+IE1hdGguZmxvb3IoZGF0ZS5nZXRUaW1lKCkgLyAxMDAwKTsKCmNvbnN0IG1pbnV0ZSA9IDYwOwpjb25zdCBob3VyID0gbWludXRlICogNjA7CmNvbnN0IGRheSA9IGhvdXIgKiAyNDsKY29uc3Qgd2VlayA9IGRheSAqIDc7CmNvbnN0IHllYXIgPSBkYXkgKiAzNjUuMjU7CmNvbnN0IFJFR0VYID0gL14oXCt8XC0pPyA/KFxkK3xcZCtcLlxkKykgPyhzZWNvbmRzP3xzZWNzP3xzfG1pbnV0ZXM/fG1pbnM/fG18aG91cnM/fGhycz98aHxkYXlzP3xkfHdlZWtzP3x3fHllYXJzP3x5cnM/fHkpKD86IChhZ298ZnJvbSBub3cpKT8kL2k7CnZhciBzZWNzID0gKHN0cikgPT4gewogICAgY29uc3QgbWF0Y2hlZCA9IFJFR0VYLmV4ZWMoc3RyKTsKICAgIGlmICghbWF0Y2hlZCB8fCAobWF0Y2hlZFs0XSAmJiBtYXRjaGVkWzFdKSkgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0ludmFsaWQgdGltZSBwZXJpb2QgZm9ybWF0Jyk7CiAgICB9CiAgICBjb25zdCB2YWx1ZSA9IHBhcnNlRmxvYXQobWF0Y2hlZFsyXSk7CiAgICBjb25zdCB1bml0ID0gbWF0Y2hlZFszXS50b0xvd2VyQ2FzZSgpOwogICAgbGV0IG51bWVyaWNEYXRlOwogICAgc3dpdGNoICh1bml0KSB7CiAgICAgICAgY2FzZSAnc2VjJzoKICAgICAgICBjYXNlICdzZWNzJzoKICAgICAgICBjYXNlICdzZWNvbmQnOgogICAgICAgIGNhc2UgJ3NlY29uZHMnOgogICAgICAgIGNhc2UgJ3MnOgogICAgICAgICAgICBudW1lcmljRGF0ZSA9IE1hdGgucm91bmQodmFsdWUpOwogICAgICAgICAgICBicmVhazsKICAgICAgICBjYXNlICdtaW51dGUnOgogICAgICAgIGNhc2UgJ21pbnV0ZXMnOgogICAgICAgIGNhc2UgJ21pbic6CiAgICAgICAgY2FzZSAnbWlucyc6CiAgICAgICAgY2FzZSAnbSc6CiAgICAgICAgICAgIG51bWVyaWNEYXRlID0gTWF0aC5yb3VuZCh2YWx1ZSAqIG1pbnV0ZSk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGNhc2UgJ2hvdXInOgogICAgICAgIGNhc2UgJ2hvdXJzJzoKICAgICAgICBjYXNlICdocic6CiAgICAgICAgY2FzZSAnaHJzJzoKICAgICAgICBjYXNlICdoJzoKICAgICAgICAgICAgbnVtZXJpY0RhdGUgPSBNYXRoLnJvdW5kKHZhbHVlICogaG91cik7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGNhc2UgJ2RheSc6CiAgICAgICAgY2FzZSAnZGF5cyc6CiAgICAgICAgY2FzZSAnZCc6CiAgICAgICAgICAgIG51bWVyaWNEYXRlID0gTWF0aC5yb3VuZCh2YWx1ZSAqIGRheSk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGNhc2UgJ3dlZWsnOgogICAgICAgIGNhc2UgJ3dlZWtzJzoKICAgICAgICBjYXNlICd3JzoKICAgICAgICAgICAgbnVtZXJpY0RhdGUgPSBNYXRoLnJvdW5kKHZhbHVlICogd2Vlayk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgIG51bWVyaWNEYXRlID0gTWF0aC5yb3VuZCh2YWx1ZSAqIHllYXIpOwogICAgICAgICAgICBicmVhazsKICAgIH0KICAgIGlmIChtYXRjaGVkWzFdID09PSAnLScgfHwgbWF0Y2hlZFs0XSA9PT0gJ2FnbycpIHsKICAgICAgICByZXR1cm4gLW51bWVyaWNEYXRlOwogICAgfQogICAgcmV0dXJuIG51bWVyaWNEYXRlOwp9OwoKY29uc3Qgbm9ybWFsaXplVHlwID0gKHZhbHVlKSA9PiB2YWx1ZS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL15hcHBsaWNhdGlvblwvLywgJycpOwpjb25zdCBjaGVja0F1ZGllbmNlUHJlc2VuY2UgPSAoYXVkUGF5bG9hZCwgYXVkT3B0aW9uKSA9PiB7CiAgICBpZiAodHlwZW9mIGF1ZFBheWxvYWQgPT09ICdzdHJpbmcnKSB7CiAgICAgICAgcmV0dXJuIGF1ZE9wdGlvbi5pbmNsdWRlcyhhdWRQYXlsb2FkKTsKICAgIH0KICAgIGlmIChBcnJheS5pc0FycmF5KGF1ZFBheWxvYWQpKSB7CiAgICAgICAgcmV0dXJuIGF1ZE9wdGlvbi5zb21lKFNldC5wcm90b3R5cGUuaGFzLmJpbmQobmV3IFNldChhdWRQYXlsb2FkKSkpOwogICAgfQogICAgcmV0dXJuIGZhbHNlOwp9Owp2YXIgand0UGF5bG9hZCA9IChwcm90ZWN0ZWRIZWFkZXIsIGVuY29kZWRQYXlsb2FkLCBvcHRpb25zID0ge30pID0+IHsKICAgIGxldCBwYXlsb2FkOwogICAgdHJ5IHsKICAgICAgICBwYXlsb2FkID0gSlNPTi5wYXJzZShkZWNvZGVyLmRlY29kZShlbmNvZGVkUGF5bG9hZCkpOwogICAgfQogICAgY2F0Y2ggewogICAgfQogICAgaWYgKCFpc09iamVjdChwYXlsb2FkKSkgewogICAgICAgIHRocm93IG5ldyBKV1RJbnZhbGlkKCdKV1QgQ2xhaW1zIFNldCBtdXN0IGJlIGEgdG9wLWxldmVsIEpTT04gb2JqZWN0Jyk7CiAgICB9CiAgICBjb25zdCB7IHR5cCB9ID0gb3B0aW9uczsKICAgIGlmICh0eXAgJiYKICAgICAgICAodHlwZW9mIHByb3RlY3RlZEhlYWRlci50eXAgIT09ICdzdHJpbmcnIHx8CiAgICAgICAgICAgIG5vcm1hbGl6ZVR5cChwcm90ZWN0ZWRIZWFkZXIudHlwKSAhPT0gbm9ybWFsaXplVHlwKHR5cCkpKSB7CiAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZCgndW5leHBlY3RlZCAidHlwIiBKV1QgaGVhZGVyIHZhbHVlJywgcGF5bG9hZCwgJ3R5cCcsICdjaGVja19mYWlsZWQnKTsKICAgIH0KICAgIGNvbnN0IHsgcmVxdWlyZWRDbGFpbXMgPSBbXSwgaXNzdWVyLCBzdWJqZWN0LCBhdWRpZW5jZSwgbWF4VG9rZW5BZ2UgfSA9IG9wdGlvbnM7CiAgICBjb25zdCBwcmVzZW5jZUNoZWNrID0gWy4uLnJlcXVpcmVkQ2xhaW1zXTsKICAgIGlmIChtYXhUb2tlbkFnZSAhPT0gdW5kZWZpbmVkKQogICAgICAgIHByZXNlbmNlQ2hlY2sucHVzaCgnaWF0Jyk7CiAgICBpZiAoYXVkaWVuY2UgIT09IHVuZGVmaW5lZCkKICAgICAgICBwcmVzZW5jZUNoZWNrLnB1c2goJ2F1ZCcpOwogICAgaWYgKHN1YmplY3QgIT09IHVuZGVmaW5lZCkKICAgICAgICBwcmVzZW5jZUNoZWNrLnB1c2goJ3N1YicpOwogICAgaWYgKGlzc3VlciAhPT0gdW5kZWZpbmVkKQogICAgICAgIHByZXNlbmNlQ2hlY2sucHVzaCgnaXNzJyk7CiAgICBmb3IgKGNvbnN0IGNsYWltIG9mIG5ldyBTZXQocHJlc2VuY2VDaGVjay5yZXZlcnNlKCkpKSB7CiAgICAgICAgaWYgKCEoY2xhaW0gaW4gcGF5bG9hZCkpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZChgbWlzc2luZyByZXF1aXJlZCAiJHtjbGFpbX0iIGNsYWltYCwgcGF5bG9hZCwgY2xhaW0sICdtaXNzaW5nJyk7CiAgICAgICAgfQogICAgfQogICAgaWYgKGlzc3VlciAmJgogICAgICAgICEoQXJyYXkuaXNBcnJheShpc3N1ZXIpID8gaXNzdWVyIDogW2lzc3Vlcl0pLmluY2x1ZGVzKHBheWxvYWQuaXNzKSkgewogICAgICAgIHRocm93IG5ldyBKV1RDbGFpbVZhbGlkYXRpb25GYWlsZWQoJ3VuZXhwZWN0ZWQgImlzcyIgY2xhaW0gdmFsdWUnLCBwYXlsb2FkLCAnaXNzJywgJ2NoZWNrX2ZhaWxlZCcpOwogICAgfQogICAgaWYgKHN1YmplY3QgJiYgcGF5bG9hZC5zdWIgIT09IHN1YmplY3QpIHsKICAgICAgICB0aHJvdyBuZXcgSldUQ2xhaW1WYWxpZGF0aW9uRmFpbGVkKCd1bmV4cGVjdGVkICJzdWIiIGNsYWltIHZhbHVlJywgcGF5bG9hZCwgJ3N1YicsICdjaGVja19mYWlsZWQnKTsKICAgIH0KICAgIGlmIChhdWRpZW5jZSAmJgogICAgICAgICFjaGVja0F1ZGllbmNlUHJlc2VuY2UocGF5bG9hZC5hdWQsIHR5cGVvZiBhdWRpZW5jZSA9PT0gJ3N0cmluZycgPyBbYXVkaWVuY2VdIDogYXVkaWVuY2UpKSB7CiAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZCgndW5leHBlY3RlZCAiYXVkIiBjbGFpbSB2YWx1ZScsIHBheWxvYWQsICdhdWQnLCAnY2hlY2tfZmFpbGVkJyk7CiAgICB9CiAgICBsZXQgdG9sZXJhbmNlOwogICAgc3dpdGNoICh0eXBlb2Ygb3B0aW9ucy5jbG9ja1RvbGVyYW5jZSkgewogICAgICAgIGNhc2UgJ3N0cmluZyc6CiAgICAgICAgICAgIHRvbGVyYW5jZSA9IHNlY3Mob3B0aW9ucy5jbG9ja1RvbGVyYW5jZSk7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGNhc2UgJ251bWJlcic6CiAgICAgICAgICAgIHRvbGVyYW5jZSA9IG9wdGlvbnMuY2xvY2tUb2xlcmFuY2U7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGNhc2UgJ3VuZGVmaW5lZCc6CiAgICAgICAgICAgIHRvbGVyYW5jZSA9IDA7CiAgICAgICAgICAgIGJyZWFrOwogICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0ludmFsaWQgY2xvY2tUb2xlcmFuY2Ugb3B0aW9uIHR5cGUnKTsKICAgIH0KICAgIGNvbnN0IHsgY3VycmVudERhdGUgfSA9IG9wdGlvbnM7CiAgICBjb25zdCBub3cgPSBlcG9jaChjdXJyZW50RGF0ZSB8fCBuZXcgRGF0ZSgpKTsKICAgIGlmICgocGF5bG9hZC5pYXQgIT09IHVuZGVmaW5lZCB8fCBtYXhUb2tlbkFnZSkgJiYgdHlwZW9mIHBheWxvYWQuaWF0ICE9PSAnbnVtYmVyJykgewogICAgICAgIHRocm93IG5ldyBKV1RDbGFpbVZhbGlkYXRpb25GYWlsZWQoJyJpYXQiIGNsYWltIG11c3QgYmUgYSBudW1iZXInLCBwYXlsb2FkLCAnaWF0JywgJ2ludmFsaWQnKTsKICAgIH0KICAgIGlmIChwYXlsb2FkLm5iZiAhPT0gdW5kZWZpbmVkKSB7CiAgICAgICAgaWYgKHR5cGVvZiBwYXlsb2FkLm5iZiAhPT0gJ251bWJlcicpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZCgnIm5iZiIgY2xhaW0gbXVzdCBiZSBhIG51bWJlcicsIHBheWxvYWQsICduYmYnLCAnaW52YWxpZCcpOwogICAgICAgIH0KICAgICAgICBpZiAocGF5bG9hZC5uYmYgPiBub3cgKyB0b2xlcmFuY2UpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZCgnIm5iZiIgY2xhaW0gdGltZXN0YW1wIGNoZWNrIGZhaWxlZCcsIHBheWxvYWQsICduYmYnLCAnY2hlY2tfZmFpbGVkJyk7CiAgICAgICAgfQogICAgfQogICAgaWYgKHBheWxvYWQuZXhwICE9PSB1bmRlZmluZWQpIHsKICAgICAgICBpZiAodHlwZW9mIHBheWxvYWQuZXhwICE9PSAnbnVtYmVyJykgewogICAgICAgICAgICB0aHJvdyBuZXcgSldUQ2xhaW1WYWxpZGF0aW9uRmFpbGVkKCciZXhwIiBjbGFpbSBtdXN0IGJlIGEgbnVtYmVyJywgcGF5bG9hZCwgJ2V4cCcsICdpbnZhbGlkJyk7CiAgICAgICAgfQogICAgICAgIGlmIChwYXlsb2FkLmV4cCA8PSBub3cgLSB0b2xlcmFuY2UpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVEV4cGlyZWQoJyJleHAiIGNsYWltIHRpbWVzdGFtcCBjaGVjayBmYWlsZWQnLCBwYXlsb2FkLCAnZXhwJywgJ2NoZWNrX2ZhaWxlZCcpOwogICAgICAgIH0KICAgIH0KICAgIGlmIChtYXhUb2tlbkFnZSkgewogICAgICAgIGNvbnN0IGFnZSA9IG5vdyAtIHBheWxvYWQuaWF0OwogICAgICAgIGNvbnN0IG1heCA9IHR5cGVvZiBtYXhUb2tlbkFnZSA9PT0gJ251bWJlcicgPyBtYXhUb2tlbkFnZSA6IHNlY3MobWF4VG9rZW5BZ2UpOwogICAgICAgIGlmIChhZ2UgLSB0b2xlcmFuY2UgPiBtYXgpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVEV4cGlyZWQoJyJpYXQiIGNsYWltIHRpbWVzdGFtcCBjaGVjayBmYWlsZWQgKHRvbyBmYXIgaW4gdGhlIHBhc3QpJywgcGF5bG9hZCwgJ2lhdCcsICdjaGVja19mYWlsZWQnKTsKICAgICAgICB9CiAgICAgICAgaWYgKGFnZSA8IDAgLSB0b2xlcmFuY2UpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVENsYWltVmFsaWRhdGlvbkZhaWxlZCgnImlhdCIgY2xhaW0gdGltZXN0YW1wIGNoZWNrIGZhaWxlZCAoaXQgc2hvdWxkIGJlIGluIHRoZSBwYXN0KScsIHBheWxvYWQsICdpYXQnLCAnY2hlY2tfZmFpbGVkJyk7CiAgICAgICAgfQogICAgfQogICAgcmV0dXJuIHBheWxvYWQ7Cn07Cgphc3luYyBmdW5jdGlvbiBqd3RWZXJpZnkoand0LCBrZXksIG9wdGlvbnMpIHsKICAgIGNvbnN0IHZlcmlmaWVkID0gYXdhaXQgY29tcGFjdFZlcmlmeShqd3QsIGtleSwgb3B0aW9ucyk7CiAgICBpZiAodmVyaWZpZWQucHJvdGVjdGVkSGVhZGVyLmNyaXQ/LmluY2x1ZGVzKCdiNjQnKSAmJiB2ZXJpZmllZC5wcm90ZWN0ZWRIZWFkZXIuYjY0ID09PSBmYWxzZSkgewogICAgICAgIHRocm93IG5ldyBKV1RJbnZhbGlkKCdKV1RzIE1VU1QgTk9UIHVzZSB1bmVuY29kZWQgcGF5bG9hZCcpOwogICAgfQogICAgY29uc3QgcGF5bG9hZCA9IGp3dFBheWxvYWQodmVyaWZpZWQucHJvdGVjdGVkSGVhZGVyLCB2ZXJpZmllZC5wYXlsb2FkLCBvcHRpb25zKTsKICAgIGNvbnN0IHJlc3VsdCA9IHsgcGF5bG9hZCwgcHJvdGVjdGVkSGVhZGVyOiB2ZXJpZmllZC5wcm90ZWN0ZWRIZWFkZXIgfTsKICAgIGlmICh0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSB7CiAgICAgICAgcmV0dXJuIHsgLi4ucmVzdWx0LCBrZXk6IHZlcmlmaWVkLmtleSB9OwogICAgfQogICAgcmV0dXJuIHJlc3VsdDsKfQoKY29uc3Qgc2lnbiA9IGFzeW5jIChhbGcsIGtleSwgZGF0YSkgPT4gewogICAgY29uc3QgY3J5cHRvS2V5ID0gYXdhaXQgZ2V0Q3J5cHRvS2V5KGFsZywga2V5LCAnc2lnbicpOwogICAgY2hlY2tLZXlMZW5ndGgoYWxnLCBjcnlwdG9LZXkpOwogICAgY29uc3Qgc2lnbmF0dXJlID0gYXdhaXQgY3J5cHRvJDEuc3VidGxlLnNpZ24oc3VidGxlRHNhKGFsZywgY3J5cHRvS2V5LmFsZ29yaXRobSksIGNyeXB0b0tleSwgZGF0YSk7CiAgICByZXR1cm4gbmV3IFVpbnQ4QXJyYXkoc2lnbmF0dXJlKTsKfTsKdmFyIHNpZ24kMSA9IHNpZ247CgpjbGFzcyBGbGF0dGVuZWRTaWduIHsKICAgIGNvbnN0cnVjdG9yKHBheWxvYWQpIHsKICAgICAgICBpZiAoIShwYXlsb2FkIGluc3RhbmNlb2YgVWludDhBcnJheSkpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcigncGF5bG9hZCBtdXN0IGJlIGFuIGluc3RhbmNlIG9mIFVpbnQ4QXJyYXknKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fcGF5bG9hZCA9IHBheWxvYWQ7CiAgICB9CiAgICBzZXRQcm90ZWN0ZWRIZWFkZXIocHJvdGVjdGVkSGVhZGVyKSB7CiAgICAgICAgaWYgKHRoaXMuX3Byb3RlY3RlZEhlYWRlcikgewogICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdzZXRQcm90ZWN0ZWRIZWFkZXIgY2FuIG9ubHkgYmUgY2FsbGVkIG9uY2UnKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fcHJvdGVjdGVkSGVhZGVyID0gcHJvdGVjdGVkSGVhZGVyOwogICAgICAgIHJldHVybiB0aGlzOwogICAgfQogICAgc2V0VW5wcm90ZWN0ZWRIZWFkZXIodW5wcm90ZWN0ZWRIZWFkZXIpIHsKICAgICAgICBpZiAodGhpcy5fdW5wcm90ZWN0ZWRIZWFkZXIpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignc2V0VW5wcm90ZWN0ZWRIZWFkZXIgY2FuIG9ubHkgYmUgY2FsbGVkIG9uY2UnKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fdW5wcm90ZWN0ZWRIZWFkZXIgPSB1bnByb3RlY3RlZEhlYWRlcjsKICAgICAgICByZXR1cm4gdGhpczsKICAgIH0KICAgIGFzeW5jIHNpZ24oa2V5LCBvcHRpb25zKSB7CiAgICAgICAgaWYgKCF0aGlzLl9wcm90ZWN0ZWRIZWFkZXIgJiYgIXRoaXMuX3VucHJvdGVjdGVkSGVhZGVyKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdlaXRoZXIgc2V0UHJvdGVjdGVkSGVhZGVyIG9yIHNldFVucHJvdGVjdGVkSGVhZGVyIG11c3QgYmUgY2FsbGVkIGJlZm9yZSAjc2lnbigpJyk7CiAgICAgICAgfQogICAgICAgIGlmICghaXNEaXNqb2ludCQxKHRoaXMuX3Byb3RlY3RlZEhlYWRlciwgdGhpcy5fdW5wcm90ZWN0ZWRIZWFkZXIpKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdKV1MgUHJvdGVjdGVkIGFuZCBKV1MgVW5wcm90ZWN0ZWQgSGVhZGVyIFBhcmFtZXRlciBuYW1lcyBtdXN0IGJlIGRpc2pvaW50Jyk7CiAgICAgICAgfQogICAgICAgIGNvbnN0IGpvc2VIZWFkZXIgPSB7CiAgICAgICAgICAgIC4uLnRoaXMuX3Byb3RlY3RlZEhlYWRlciwKICAgICAgICAgICAgLi4udGhpcy5fdW5wcm90ZWN0ZWRIZWFkZXIsCiAgICAgICAgfTsKICAgICAgICBjb25zdCBleHRlbnNpb25zID0gdmFsaWRhdGVDcml0KEpXU0ludmFsaWQsIG5ldyBNYXAoW1snYjY0JywgdHJ1ZV1dKSwgb3B0aW9ucz8uY3JpdCwgdGhpcy5fcHJvdGVjdGVkSGVhZGVyLCBqb3NlSGVhZGVyKTsKICAgICAgICBsZXQgYjY0ID0gdHJ1ZTsKICAgICAgICBpZiAoZXh0ZW5zaW9ucy5oYXMoJ2I2NCcpKSB7CiAgICAgICAgICAgIGI2NCA9IHRoaXMuX3Byb3RlY3RlZEhlYWRlci5iNjQ7CiAgICAgICAgICAgIGlmICh0eXBlb2YgYjY0ICE9PSAnYm9vbGVhbicpIHsKICAgICAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdUaGUgImI2NCIgKGJhc2U2NHVybC1lbmNvZGUgcGF5bG9hZCkgSGVhZGVyIFBhcmFtZXRlciBtdXN0IGJlIGEgYm9vbGVhbicpOwogICAgICAgICAgICB9CiAgICAgICAgfQogICAgICAgIGNvbnN0IHsgYWxnIH0gPSBqb3NlSGVhZGVyOwogICAgICAgIGlmICh0eXBlb2YgYWxnICE9PSAnc3RyaW5nJyB8fCAhYWxnKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV1NJbnZhbGlkKCdKV1MgImFsZyIgKEFsZ29yaXRobSkgSGVhZGVyIFBhcmFtZXRlciBtaXNzaW5nIG9yIGludmFsaWQnKTsKICAgICAgICB9CiAgICAgICAgY2hlY2tLZXlUeXBlV2l0aEp3ayhhbGcsIGtleSwgJ3NpZ24nKTsKICAgICAgICBsZXQgcGF5bG9hZCA9IHRoaXMuX3BheWxvYWQ7CiAgICAgICAgaWYgKGI2NCkgewogICAgICAgICAgICBwYXlsb2FkID0gZW5jb2Rlci5lbmNvZGUoZW5jb2RlKHBheWxvYWQpKTsKICAgICAgICB9CiAgICAgICAgbGV0IHByb3RlY3RlZEhlYWRlcjsKICAgICAgICBpZiAodGhpcy5fcHJvdGVjdGVkSGVhZGVyKSB7CiAgICAgICAgICAgIHByb3RlY3RlZEhlYWRlciA9IGVuY29kZXIuZW5jb2RlKGVuY29kZShKU09OLnN0cmluZ2lmeSh0aGlzLl9wcm90ZWN0ZWRIZWFkZXIpKSk7CiAgICAgICAgfQogICAgICAgIGVsc2UgewogICAgICAgICAgICBwcm90ZWN0ZWRIZWFkZXIgPSBlbmNvZGVyLmVuY29kZSgnJyk7CiAgICAgICAgfQogICAgICAgIGNvbnN0IGRhdGEgPSBjb25jYXQocHJvdGVjdGVkSGVhZGVyLCBlbmNvZGVyLmVuY29kZSgnLicpLCBwYXlsb2FkKTsKICAgICAgICBjb25zdCBzaWduYXR1cmUgPSBhd2FpdCBzaWduJDEoYWxnLCBrZXksIGRhdGEpOwogICAgICAgIGNvbnN0IGp3cyA9IHsKICAgICAgICAgICAgc2lnbmF0dXJlOiBlbmNvZGUoc2lnbmF0dXJlKSwKICAgICAgICAgICAgcGF5bG9hZDogJycsCiAgICAgICAgfTsKICAgICAgICBpZiAoYjY0KSB7CiAgICAgICAgICAgIGp3cy5wYXlsb2FkID0gZGVjb2Rlci5kZWNvZGUocGF5bG9hZCk7CiAgICAgICAgfQogICAgICAgIGlmICh0aGlzLl91bnByb3RlY3RlZEhlYWRlcikgewogICAgICAgICAgICBqd3MuaGVhZGVyID0gdGhpcy5fdW5wcm90ZWN0ZWRIZWFkZXI7CiAgICAgICAgfQogICAgICAgIGlmICh0aGlzLl9wcm90ZWN0ZWRIZWFkZXIpIHsKICAgICAgICAgICAgandzLnByb3RlY3RlZCA9IGRlY29kZXIuZGVjb2RlKHByb3RlY3RlZEhlYWRlcik7CiAgICAgICAgfQogICAgICAgIHJldHVybiBqd3M7CiAgICB9Cn0KCmNsYXNzIENvbXBhY3RTaWduIHsKICAgIGNvbnN0cnVjdG9yKHBheWxvYWQpIHsKICAgICAgICB0aGlzLl9mbGF0dGVuZWQgPSBuZXcgRmxhdHRlbmVkU2lnbihwYXlsb2FkKTsKICAgIH0KICAgIHNldFByb3RlY3RlZEhlYWRlcihwcm90ZWN0ZWRIZWFkZXIpIHsKICAgICAgICB0aGlzLl9mbGF0dGVuZWQuc2V0UHJvdGVjdGVkSGVhZGVyKHByb3RlY3RlZEhlYWRlcik7CiAgICAgICAgcmV0dXJuIHRoaXM7CiAgICB9CiAgICBhc3luYyBzaWduKGtleSwgb3B0aW9ucykgewogICAgICAgIGNvbnN0IGp3cyA9IGF3YWl0IHRoaXMuX2ZsYXR0ZW5lZC5zaWduKGtleSwgb3B0aW9ucyk7CiAgICAgICAgaWYgKGp3cy5wYXlsb2FkID09PSB1bmRlZmluZWQpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcigndXNlIHRoZSBmbGF0dGVuZWQgbW9kdWxlIGZvciBjcmVhdGluZyBKV1Mgd2l0aCBiNjQ6IGZhbHNlJyk7CiAgICAgICAgfQogICAgICAgIHJldHVybiBgJHtqd3MucHJvdGVjdGVkfS4ke2p3cy5wYXlsb2FkfS4ke2p3cy5zaWduYXR1cmV9YDsKICAgIH0KfQoKZnVuY3Rpb24gdmFsaWRhdGVJbnB1dChsYWJlbCwgaW5wdXQpIHsKICAgIGlmICghTnVtYmVyLmlzRmluaXRlKGlucHV0KSkgewogICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEludmFsaWQgJHtsYWJlbH0gaW5wdXRgKTsKICAgIH0KICAgIHJldHVybiBpbnB1dDsKfQpjbGFzcyBQcm9kdWNlSldUIHsKICAgIGNvbnN0cnVjdG9yKHBheWxvYWQgPSB7fSkgewogICAgICAgIGlmICghaXNPYmplY3QocGF5bG9hZCkpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignSldUIENsYWltcyBTZXQgTVVTVCBiZSBhbiBvYmplY3QnKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fcGF5bG9hZCA9IHBheWxvYWQ7CiAgICB9CiAgICBzZXRJc3N1ZXIoaXNzdWVyKSB7CiAgICAgICAgdGhpcy5fcGF5bG9hZCA9IHsgLi4udGhpcy5fcGF5bG9hZCwgaXNzOiBpc3N1ZXIgfTsKICAgICAgICByZXR1cm4gdGhpczsKICAgIH0KICAgIHNldFN1YmplY3Qoc3ViamVjdCkgewogICAgICAgIHRoaXMuX3BheWxvYWQgPSB7IC4uLnRoaXMuX3BheWxvYWQsIHN1Yjogc3ViamVjdCB9OwogICAgICAgIHJldHVybiB0aGlzOwogICAgfQogICAgc2V0QXVkaWVuY2UoYXVkaWVuY2UpIHsKICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBhdWQ6IGF1ZGllbmNlIH07CiAgICAgICAgcmV0dXJuIHRoaXM7CiAgICB9CiAgICBzZXRKdGkoand0SWQpIHsKICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBqdGk6IGp3dElkIH07CiAgICAgICAgcmV0dXJuIHRoaXM7CiAgICB9CiAgICBzZXROb3RCZWZvcmUoaW5wdXQpIHsKICAgICAgICBpZiAodHlwZW9mIGlucHV0ID09PSAnbnVtYmVyJykgewogICAgICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBuYmY6IHZhbGlkYXRlSW5wdXQoJ3NldE5vdEJlZm9yZScsIGlucHV0KSB9OwogICAgICAgIH0KICAgICAgICBlbHNlIGlmIChpbnB1dCBpbnN0YW5jZW9mIERhdGUpIHsKICAgICAgICAgICAgdGhpcy5fcGF5bG9hZCA9IHsgLi4udGhpcy5fcGF5bG9hZCwgbmJmOiB2YWxpZGF0ZUlucHV0KCdzZXROb3RCZWZvcmUnLCBlcG9jaChpbnB1dCkpIH07CiAgICAgICAgfQogICAgICAgIGVsc2UgewogICAgICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBuYmY6IGVwb2NoKG5ldyBEYXRlKCkpICsgc2VjcyhpbnB1dCkgfTsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIHRoaXM7CiAgICB9CiAgICBzZXRFeHBpcmF0aW9uVGltZShpbnB1dCkgewogICAgICAgIGlmICh0eXBlb2YgaW5wdXQgPT09ICdudW1iZXInKSB7CiAgICAgICAgICAgIHRoaXMuX3BheWxvYWQgPSB7IC4uLnRoaXMuX3BheWxvYWQsIGV4cDogdmFsaWRhdGVJbnB1dCgnc2V0RXhwaXJhdGlvblRpbWUnLCBpbnB1dCkgfTsKICAgICAgICB9CiAgICAgICAgZWxzZSBpZiAoaW5wdXQgaW5zdGFuY2VvZiBEYXRlKSB7CiAgICAgICAgICAgIHRoaXMuX3BheWxvYWQgPSB7IC4uLnRoaXMuX3BheWxvYWQsIGV4cDogdmFsaWRhdGVJbnB1dCgnc2V0RXhwaXJhdGlvblRpbWUnLCBlcG9jaChpbnB1dCkpIH07CiAgICAgICAgfQogICAgICAgIGVsc2UgewogICAgICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBleHA6IGVwb2NoKG5ldyBEYXRlKCkpICsgc2VjcyhpbnB1dCkgfTsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIHRoaXM7CiAgICB9CiAgICBzZXRJc3N1ZWRBdChpbnB1dCkgewogICAgICAgIGlmICh0eXBlb2YgaW5wdXQgPT09ICd1bmRlZmluZWQnKSB7CiAgICAgICAgICAgIHRoaXMuX3BheWxvYWQgPSB7IC4uLnRoaXMuX3BheWxvYWQsIGlhdDogZXBvY2gobmV3IERhdGUoKSkgfTsKICAgICAgICB9CiAgICAgICAgZWxzZSBpZiAoaW5wdXQgaW5zdGFuY2VvZiBEYXRlKSB7CiAgICAgICAgICAgIHRoaXMuX3BheWxvYWQgPSB7IC4uLnRoaXMuX3BheWxvYWQsIGlhdDogdmFsaWRhdGVJbnB1dCgnc2V0SXNzdWVkQXQnLCBlcG9jaChpbnB1dCkpIH07CiAgICAgICAgfQogICAgICAgIGVsc2UgaWYgKHR5cGVvZiBpbnB1dCA9PT0gJ3N0cmluZycpIHsKICAgICAgICAgICAgdGhpcy5fcGF5bG9hZCA9IHsKICAgICAgICAgICAgICAgIC4uLnRoaXMuX3BheWxvYWQsCiAgICAgICAgICAgICAgICBpYXQ6IHZhbGlkYXRlSW5wdXQoJ3NldElzc3VlZEF0JywgZXBvY2gobmV3IERhdGUoKSkgKyBzZWNzKGlucHV0KSksCiAgICAgICAgICAgIH07CiAgICAgICAgfQogICAgICAgIGVsc2UgewogICAgICAgICAgICB0aGlzLl9wYXlsb2FkID0geyAuLi50aGlzLl9wYXlsb2FkLCBpYXQ6IHZhbGlkYXRlSW5wdXQoJ3NldElzc3VlZEF0JywgaW5wdXQpIH07CiAgICAgICAgfQogICAgICAgIHJldHVybiB0aGlzOwogICAgfQp9CgpjbGFzcyBTaWduSldUIGV4dGVuZHMgUHJvZHVjZUpXVCB7CiAgICBzZXRQcm90ZWN0ZWRIZWFkZXIocHJvdGVjdGVkSGVhZGVyKSB7CiAgICAgICAgdGhpcy5fcHJvdGVjdGVkSGVhZGVyID0gcHJvdGVjdGVkSGVhZGVyOwogICAgICAgIHJldHVybiB0aGlzOwogICAgfQogICAgYXN5bmMgc2lnbihrZXksIG9wdGlvbnMpIHsKICAgICAgICBjb25zdCBzaWcgPSBuZXcgQ29tcGFjdFNpZ24oZW5jb2Rlci5lbmNvZGUoSlNPTi5zdHJpbmdpZnkodGhpcy5fcGF5bG9hZCkpKTsKICAgICAgICBzaWcuc2V0UHJvdGVjdGVkSGVhZGVyKHRoaXMuX3Byb3RlY3RlZEhlYWRlcik7CiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy5fcHJvdGVjdGVkSGVhZGVyPy5jcml0KSAmJgogICAgICAgICAgICB0aGlzLl9wcm90ZWN0ZWRIZWFkZXIuY3JpdC5pbmNsdWRlcygnYjY0JykgJiYKICAgICAgICAgICAgdGhpcy5fcHJvdGVjdGVkSGVhZGVyLmI2NCA9PT0gZmFsc2UpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXVEludmFsaWQoJ0pXVHMgTVVTVCBOT1QgdXNlIHVuZW5jb2RlZCBwYXlsb2FkJyk7CiAgICAgICAgfQogICAgICAgIHJldHVybiBzaWcuc2lnbihrZXksIG9wdGlvbnMpOwogICAgfQp9Cgpjb25zdCBjaGVjayA9ICh2YWx1ZSwgZGVzY3JpcHRpb24pID0+IHsKICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdzdHJpbmcnIHx8ICF2YWx1ZSkgewogICAgICAgIHRocm93IG5ldyBKV0tJbnZhbGlkKGAke2Rlc2NyaXB0aW9ufSBtaXNzaW5nIG9yIGludmFsaWRgKTsKICAgIH0KfTsKYXN5bmMgZnVuY3Rpb24gY2FsY3VsYXRlSndrVGh1bWJwcmludChqd2ssIGRpZ2VzdEFsZ29yaXRobSkgewogICAgaWYgKCFpc09iamVjdChqd2spKSB7CiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignSldLIG11c3QgYmUgYW4gb2JqZWN0Jyk7CiAgICB9CiAgICBkaWdlc3RBbGdvcml0aG0gPz8gKGRpZ2VzdEFsZ29yaXRobSA9ICdzaGEyNTYnKTsKICAgIGlmIChkaWdlc3RBbGdvcml0aG0gIT09ICdzaGEyNTYnICYmCiAgICAgICAgZGlnZXN0QWxnb3JpdGhtICE9PSAnc2hhMzg0JyAmJgogICAgICAgIGRpZ2VzdEFsZ29yaXRobSAhPT0gJ3NoYTUxMicpIHsKICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdkaWdlc3RBbGdvcml0aG0gbXVzdCBvbmUgb2YgInNoYTI1NiIsICJzaGEzODQiLCBvciAic2hhNTEyIicpOwogICAgfQogICAgbGV0IGNvbXBvbmVudHM7CiAgICBzd2l0Y2ggKGp3ay5rdHkpIHsKICAgICAgICBjYXNlICdFQyc6CiAgICAgICAgICAgIGNoZWNrKGp3ay5jcnYsICciY3J2IiAoQ3VydmUpIFBhcmFtZXRlcicpOwogICAgICAgICAgICBjaGVjayhqd2sueCwgJyJ4IiAoWCBDb29yZGluYXRlKSBQYXJhbWV0ZXInKTsKICAgICAgICAgICAgY2hlY2soandrLnksICcieSIgKFkgQ29vcmRpbmF0ZSkgUGFyYW1ldGVyJyk7CiAgICAgICAgICAgIGNvbXBvbmVudHMgPSB7IGNydjogandrLmNydiwga3R5OiBqd2sua3R5LCB4OiBqd2sueCwgeTogandrLnkgfTsKICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgY2FzZSAnT0tQJzoKICAgICAgICAgICAgY2hlY2soandrLmNydiwgJyJjcnYiIChTdWJ0eXBlIG9mIEtleSBQYWlyKSBQYXJhbWV0ZXInKTsKICAgICAgICAgICAgY2hlY2soandrLngsICcieCIgKFB1YmxpYyBLZXkpIFBhcmFtZXRlcicpOwogICAgICAgICAgICBjb21wb25lbnRzID0geyBjcnY6IGp3ay5jcnYsIGt0eTogandrLmt0eSwgeDogandrLnggfTsKICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgY2FzZSAnUlNBJzoKICAgICAgICAgICAgY2hlY2soandrLmUsICciZSIgKEV4cG9uZW50KSBQYXJhbWV0ZXInKTsKICAgICAgICAgICAgY2hlY2soandrLm4sICcibiIgKE1vZHVsdXMpIFBhcmFtZXRlcicpOwogICAgICAgICAgICBjb21wb25lbnRzID0geyBlOiBqd2suZSwga3R5OiBqd2sua3R5LCBuOiBqd2subiB9OwogICAgICAgICAgICBicmVhazsKICAgICAgICBjYXNlICdvY3QnOgogICAgICAgICAgICBjaGVjayhqd2suaywgJyJrIiAoS2V5IFZhbHVlKSBQYXJhbWV0ZXInKTsKICAgICAgICAgICAgY29tcG9uZW50cyA9IHsgazogandrLmssIGt0eTogandrLmt0eSB9OwogICAgICAgICAgICBicmVhazsKICAgICAgICBkZWZhdWx0OgogICAgICAgICAgICB0aHJvdyBuZXcgSk9TRU5vdFN1cHBvcnRlZCgnImt0eSIgKEtleSBUeXBlKSBQYXJhbWV0ZXIgbWlzc2luZyBvciB1bnN1cHBvcnRlZCcpOwogICAgfQogICAgY29uc3QgZGF0YSA9IGVuY29kZXIuZW5jb2RlKEpTT04uc3RyaW5naWZ5KGNvbXBvbmVudHMpKTsKICAgIHJldHVybiBlbmNvZGUoYXdhaXQgZGlnZXN0JDEoZGlnZXN0QWxnb3JpdGhtLCBkYXRhKSk7Cn0KCmZ1bmN0aW9uIGdldEt0eUZyb21BbGcoYWxnKSB7CiAgICBzd2l0Y2ggKHR5cGVvZiBhbGcgPT09ICdzdHJpbmcnICYmIGFsZy5zbGljZSgwLCAyKSkgewogICAgICAgIGNhc2UgJ1JTJzoKICAgICAgICBjYXNlICdQUyc6CiAgICAgICAgICAgIHJldHVybiAnUlNBJzsKICAgICAgICBjYXNlICdFUyc6CiAgICAgICAgICAgIHJldHVybiAnRUMnOwogICAgICAgIGNhc2UgJ0VkJzoKICAgICAgICAgICAgcmV0dXJuICdPS1AnOwogICAgICAgIGRlZmF1bHQ6CiAgICAgICAgICAgIHRocm93IG5ldyBKT1NFTm90U3VwcG9ydGVkKCdVbnN1cHBvcnRlZCAiYWxnIiB2YWx1ZSBmb3IgYSBKU09OIFdlYiBLZXkgU2V0Jyk7CiAgICB9Cn0KZnVuY3Rpb24gaXNKV0tTTGlrZShqd2tzKSB7CiAgICByZXR1cm4gKGp3a3MgJiYKICAgICAgICB0eXBlb2YgandrcyA9PT0gJ29iamVjdCcgJiYKICAgICAgICBBcnJheS5pc0FycmF5KGp3a3Mua2V5cykgJiYKICAgICAgICBqd2tzLmtleXMuZXZlcnkoaXNKV0tMaWtlKSk7Cn0KZnVuY3Rpb24gaXNKV0tMaWtlKGtleSkgewogICAgcmV0dXJuIGlzT2JqZWN0KGtleSk7Cn0KZnVuY3Rpb24gY2xvbmUob2JqKSB7CiAgICBpZiAodHlwZW9mIHN0cnVjdHVyZWRDbG9uZSA9PT0gJ2Z1bmN0aW9uJykgewogICAgICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUob2JqKTsKICAgIH0KICAgIHJldHVybiBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KG9iaikpOwp9CmNsYXNzIExvY2FsSldLU2V0IHsKICAgIGNvbnN0cnVjdG9yKGp3a3MpIHsKICAgICAgICB0aGlzLl9jYWNoZWQgPSBuZXcgV2Vha01hcCgpOwogICAgICAgIGlmICghaXNKV0tTTGlrZShqd2tzKSkgewogICAgICAgICAgICB0aHJvdyBuZXcgSldLU0ludmFsaWQoJ0pTT04gV2ViIEtleSBTZXQgbWFsZm9ybWVkJyk7CiAgICAgICAgfQogICAgICAgIHRoaXMuX2p3a3MgPSBjbG9uZShqd2tzKTsKICAgIH0KICAgIGFzeW5jIGdldEtleShwcm90ZWN0ZWRIZWFkZXIsIHRva2VuKSB7CiAgICAgICAgY29uc3QgeyBhbGcsIGtpZCB9ID0geyAuLi5wcm90ZWN0ZWRIZWFkZXIsIC4uLnRva2VuPy5oZWFkZXIgfTsKICAgICAgICBjb25zdCBrdHkgPSBnZXRLdHlGcm9tQWxnKGFsZyk7CiAgICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IHRoaXMuX2p3a3Mua2V5cy5maWx0ZXIoKGp3aykgPT4gewogICAgICAgICAgICBsZXQgY2FuZGlkYXRlID0ga3R5ID09PSBqd2sua3R5OwogICAgICAgICAgICBpZiAoY2FuZGlkYXRlICYmIHR5cGVvZiBraWQgPT09ICdzdHJpbmcnKSB7CiAgICAgICAgICAgICAgICBjYW5kaWRhdGUgPSBraWQgPT09IGp3ay5raWQ7CiAgICAgICAgICAgIH0KICAgICAgICAgICAgaWYgKGNhbmRpZGF0ZSAmJiB0eXBlb2YgandrLmFsZyA9PT0gJ3N0cmluZycpIHsKICAgICAgICAgICAgICAgIGNhbmRpZGF0ZSA9IGFsZyA9PT0gandrLmFsZzsKICAgICAgICAgICAgfQogICAgICAgICAgICBpZiAoY2FuZGlkYXRlICYmIHR5cGVvZiBqd2sudXNlID09PSAnc3RyaW5nJykgewogICAgICAgICAgICAgICAgY2FuZGlkYXRlID0gandrLnVzZSA9PT0gJ3NpZyc7CiAgICAgICAgICAgIH0KICAgICAgICAgICAgaWYgKGNhbmRpZGF0ZSAmJiBBcnJheS5pc0FycmF5KGp3ay5rZXlfb3BzKSkgewogICAgICAgICAgICAgICAgY2FuZGlkYXRlID0gandrLmtleV9vcHMuaW5jbHVkZXMoJ3ZlcmlmeScpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGlmIChjYW5kaWRhdGUpIHsKICAgICAgICAgICAgICAgIHN3aXRjaCAoYWxnKSB7CiAgICAgICAgICAgICAgICAgICAgY2FzZSAnRVMyNTYnOgogICAgICAgICAgICAgICAgICAgICAgICBjYW5kaWRhdGUgPSBqd2suY3J2ID09PSAnUC0yNTYnOwogICAgICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgICAgICBjYXNlICdFUzI1NksnOgogICAgICAgICAgICAgICAgICAgICAgICBjYW5kaWRhdGUgPSBqd2suY3J2ID09PSAnc2VjcDI1NmsxJzsKICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgICAgICAgICAgICAgY2FzZSAnRVMzODQnOgogICAgICAgICAgICAgICAgICAgICAgICBjYW5kaWRhdGUgPSBqd2suY3J2ID09PSAnUC0zODQnOwogICAgICAgICAgICAgICAgICAgICAgICBicmVhazsKICAgICAgICAgICAgICAgICAgICBjYXNlICdFUzUxMic6CiAgICAgICAgICAgICAgICAgICAgICAgIGNhbmRpZGF0ZSA9IGp3ay5jcnYgPT09ICdQLTUyMSc7CiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICAgICAgICAgIGNhc2UgJ0VkMjU1MTknOgogICAgICAgICAgICAgICAgICAgICAgICBjYW5kaWRhdGUgPSBqd2suY3J2ID09PSAnRWQyNTUxOSc7CiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICAgICAgICAgIGNhc2UgJ0VkRFNBJzoKICAgICAgICAgICAgICAgICAgICAgICAgY2FuZGlkYXRlID0gandrLmNydiA9PT0gJ0VkMjU1MTknIHx8IGp3ay5jcnYgPT09ICdFZDQ0OCc7CiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICAgICAgfQogICAgICAgICAgICB9CiAgICAgICAgICAgIHJldHVybiBjYW5kaWRhdGU7CiAgICAgICAgfSk7CiAgICAgICAgY29uc3QgeyAwOiBqd2ssIGxlbmd0aCB9ID0gY2FuZGlkYXRlczsKICAgICAgICBpZiAobGVuZ3RoID09PSAwKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBKV0tTTm9NYXRjaGluZ0tleSgpOwogICAgICAgIH0KICAgICAgICBpZiAobGVuZ3RoICE9PSAxKSB7CiAgICAgICAgICAgIGNvbnN0IGVycm9yID0gbmV3IEpXS1NNdWx0aXBsZU1hdGNoaW5nS2V5cygpOwogICAgICAgICAgICBjb25zdCB7IF9jYWNoZWQgfSA9IHRoaXM7CiAgICAgICAgICAgIGVycm9yW1N5bWJvbC5hc3luY0l0ZXJhdG9yXSA9IGFzeW5jIGZ1bmN0aW9uKiAoKSB7CiAgICAgICAgICAgICAgICBmb3IgKGNvbnN0IGp3ayBvZiBjYW5kaWRhdGVzKSB7CiAgICAgICAgICAgICAgICAgICAgdHJ5IHsKICAgICAgICAgICAgICAgICAgICAgICAgeWllbGQgYXdhaXQgaW1wb3J0V2l0aEFsZ0NhY2hlKF9jYWNoZWQsIGp3aywgYWxnKTsKICAgICAgICAgICAgICAgICAgICB9CiAgICAgICAgICAgICAgICAgICAgY2F0Y2ggeyB9CiAgICAgICAgICAgICAgICB9CiAgICAgICAgICAgIH07CiAgICAgICAgICAgIHRocm93IGVycm9yOwogICAgICAgIH0KICAgICAgICByZXR1cm4gaW1wb3J0V2l0aEFsZ0NhY2hlKHRoaXMuX2NhY2hlZCwgandrLCBhbGcpOwogICAgfQp9CmFzeW5jIGZ1bmN0aW9uIGltcG9ydFdpdGhBbGdDYWNoZShjYWNoZSwgandrLCBhbGcpIHsKICAgIGNvbnN0IGNhY2hlZCA9IGNhY2hlLmdldChqd2spIHx8IGNhY2hlLnNldChqd2ssIHt9KS5nZXQoandrKTsKICAgIGlmIChjYWNoZWRbYWxnXSA9PT0gdW5kZWZpbmVkKSB7CiAgICAgICAgY29uc3Qga2V5ID0gYXdhaXQgaW1wb3J0SldLKHsgLi4uandrLCBleHQ6IHRydWUgfSwgYWxnKTsKICAgICAgICBpZiAoa2V5IGluc3RhbmNlb2YgVWludDhBcnJheSB8fCBrZXkudHlwZSAhPT0gJ3B1YmxpYycpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEpXS1NJbnZhbGlkKCdKU09OIFdlYiBLZXkgU2V0IG1lbWJlcnMgbXVzdCBiZSBwdWJsaWMga2V5cycpOwogICAgICAgIH0KICAgICAgICBjYWNoZWRbYWxnXSA9IGtleTsKICAgIH0KICAgIHJldHVybiBjYWNoZWRbYWxnXTsKfQpmdW5jdGlvbiBjcmVhdGVMb2NhbEpXS1NldChqd2tzKSB7CiAgICBjb25zdCBzZXQgPSBuZXcgTG9jYWxKV0tTZXQoandrcyk7CiAgICBjb25zdCBsb2NhbEpXS1NldCA9IGFzeW5jIChwcm90ZWN0ZWRIZWFkZXIsIHRva2VuKSA9PiBzZXQuZ2V0S2V5KHByb3RlY3RlZEhlYWRlciwgdG9rZW4pOwogICAgT2JqZWN0LmRlZmluZVByb3BlcnRpZXMobG9jYWxKV0tTZXQsIHsKICAgICAgICBqd2tzOiB7CiAgICAgICAgICAgIHZhbHVlOiAoKSA9PiBjbG9uZShzZXQuX2p3a3MpLAogICAgICAgICAgICBlbnVtZXJhYmxlOiB0cnVlLAogICAgICAgICAgICBjb25maWd1cmFibGU6IGZhbHNlLAogICAgICAgICAgICB3cml0YWJsZTogZmFsc2UsCiAgICAgICAgfSwKICAgIH0pOwogICAgcmV0dXJuIGxvY2FsSldLU2V0Owp9Cgpjb25zdCBmZXRjaEp3a3MgPSBhc3luYyAodXJsLCB0aW1lb3V0LCBvcHRpb25zKSA9PiB7CiAgICBsZXQgY29udHJvbGxlcjsKICAgIGxldCBpZDsKICAgIGxldCB0aW1lZE91dCA9IGZhbHNlOwogICAgaWYgKHR5cGVvZiBBYm9ydENvbnRyb2xsZXIgPT09ICdmdW5jdGlvbicpIHsKICAgICAgICBjb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpOwogICAgICAgIGlkID0gc2V0VGltZW91dCgoKSA9PiB7CiAgICAgICAgICAgIHRpbWVkT3V0ID0gdHJ1ZTsKICAgICAgICAgICAgY29udHJvbGxlci5hYm9ydCgpOwogICAgICAgIH0sIHRpbWVvdXQpOwogICAgfQogICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwuaHJlZiwgewogICAgICAgIHNpZ25hbDogY29udHJvbGxlciA/IGNvbnRyb2xsZXIuc2lnbmFsIDogdW5kZWZpbmVkLAogICAgICAgIHJlZGlyZWN0OiAnbWFudWFsJywKICAgICAgICBoZWFkZXJzOiBvcHRpb25zLmhlYWRlcnMsCiAgICB9KS5jYXRjaCgoZXJyKSA9PiB7CiAgICAgICAgaWYgKHRpbWVkT3V0KQogICAgICAgICAgICB0aHJvdyBuZXcgSldLU1RpbWVvdXQoKTsKICAgICAgICB0aHJvdyBlcnI7CiAgICB9KTsKICAgIGlmIChpZCAhPT0gdW5kZWZpbmVkKQogICAgICAgIGNsZWFyVGltZW91dChpZCk7CiAgICBpZiAocmVzcG9uc2Uuc3RhdHVzICE9PSAyMDApIHsKICAgICAgICB0aHJvdyBuZXcgSk9TRUVycm9yKCdFeHBlY3RlZCAyMDAgT0sgZnJvbSB0aGUgSlNPTiBXZWIgS2V5IFNldCBIVFRQIHJlc3BvbnNlJyk7CiAgICB9CiAgICB0cnkgewogICAgICAgIHJldHVybiBhd2FpdCByZXNwb25zZS5qc29uKCk7CiAgICB9CiAgICBjYXRjaCB7CiAgICAgICAgdGhyb3cgbmV3IEpPU0VFcnJvcignRmFpbGVkIHRvIHBhcnNlIHRoZSBKU09OIFdlYiBLZXkgU2V0IEhUVFAgcmVzcG9uc2UgYXMgSlNPTicpOwogICAgfQp9Owp2YXIgZmV0Y2hKd2tzJDEgPSBmZXRjaEp3a3M7CgpmdW5jdGlvbiBpc0Nsb3VkZmxhcmVXb3JrZXJzKCkgewogICAgcmV0dXJuICh0eXBlb2YgV2ViU29ja2V0UGFpciAhPT0gJ3VuZGVmaW5lZCcgfHwKICAgICAgICAodHlwZW9mIG5hdmlnYXRvciAhPT0gJ3VuZGVmaW5lZCcgJiYgbmF2aWdhdG9yLnVzZXJBZ2VudCA9PT0gJ0Nsb3VkZmxhcmUtV29ya2VycycpIHx8CiAgICAgICAgKHR5cGVvZiBFZGdlUnVudGltZSAhPT0gJ3VuZGVmaW5lZCcgJiYgRWRnZVJ1bnRpbWUgPT09ICd2ZXJjZWwnKSk7Cn0KbGV0IFVTRVJfQUdFTlQ7CmlmICh0eXBlb2YgbmF2aWdhdG9yID09PSAndW5kZWZpbmVkJyB8fCAhbmF2aWdhdG9yLnVzZXJBZ2VudD8uc3RhcnRzV2l0aD8uKCdNb3ppbGxhLzUuMCAnKSkgewogICAgY29uc3QgTkFNRSA9ICdqb3NlJzsKICAgIGNvbnN0IFZFUlNJT04gPSAndjUuMTAuMCc7CiAgICBVU0VSX0FHRU5UID0gYCR7TkFNRX0vJHtWRVJTSU9OfWA7Cn0KY29uc3Qgandrc0NhY2hlID0gU3ltYm9sKCk7CmZ1bmN0aW9uIGlzRnJlc2hKd2tzQ2FjaGUoaW5wdXQsIGNhY2hlTWF4QWdlKSB7CiAgICBpZiAodHlwZW9mIGlucHV0ICE9PSAnb2JqZWN0JyB8fCBpbnB1dCA9PT0gbnVsbCkgewogICAgICAgIHJldHVybiBmYWxzZTsKICAgIH0KICAgIGlmICghKCd1YXQnIGluIGlucHV0KSB8fCB0eXBlb2YgaW5wdXQudWF0ICE9PSAnbnVtYmVyJyB8fCBEYXRlLm5vdygpIC0gaW5wdXQudWF0ID49IGNhY2hlTWF4QWdlKSB7CiAgICAgICAgcmV0dXJuIGZhbHNlOwogICAgfQogICAgaWYgKCEoJ2p3a3MnIGluIGlucHV0KSB8fAogICAgICAgICFpc09iamVjdChpbnB1dC5qd2tzKSB8fAogICAgICAgICFBcnJheS5pc0FycmF5KGlucHV0Lmp3a3Mua2V5cykgfHwKICAgICAgICAhQXJyYXkucHJvdG90eXBlLmV2ZXJ5LmNhbGwoaW5wdXQuandrcy5rZXlzLCBpc09iamVjdCkpIHsKICAgICAgICByZXR1cm4gZmFsc2U7CiAgICB9CiAgICByZXR1cm4gdHJ1ZTsKfQpjbGFzcyBSZW1vdGVKV0tTZXQgewogICAgY29uc3RydWN0b3IodXJsLCBvcHRpb25zKSB7CiAgICAgICAgaWYgKCEodXJsIGluc3RhbmNlb2YgVVJMKSkgewogICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCd1cmwgbXVzdCBiZSBhbiBpbnN0YW5jZSBvZiBVUkwnKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fdXJsID0gbmV3IFVSTCh1cmwuaHJlZik7CiAgICAgICAgdGhpcy5fb3B0aW9ucyA9IHsgYWdlbnQ6IG9wdGlvbnM/LmFnZW50LCBoZWFkZXJzOiBvcHRpb25zPy5oZWFkZXJzIH07CiAgICAgICAgdGhpcy5fdGltZW91dER1cmF0aW9uID0KICAgICAgICAgICAgdHlwZW9mIG9wdGlvbnM/LnRpbWVvdXREdXJhdGlvbiA9PT0gJ251bWJlcicgPyBvcHRpb25zPy50aW1lb3V0RHVyYXRpb24gOiA1MDAwOwogICAgICAgIHRoaXMuX2Nvb2xkb3duRHVyYXRpb24gPQogICAgICAgICAgICB0eXBlb2Ygb3B0aW9ucz8uY29vbGRvd25EdXJhdGlvbiA9PT0gJ251bWJlcicgPyBvcHRpb25zPy5jb29sZG93bkR1cmF0aW9uIDogMzAwMDA7CiAgICAgICAgdGhpcy5fY2FjaGVNYXhBZ2UgPSB0eXBlb2Ygb3B0aW9ucz8uY2FjaGVNYXhBZ2UgPT09ICdudW1iZXInID8gb3B0aW9ucz8uY2FjaGVNYXhBZ2UgOiA2MDAwMDA7CiAgICAgICAgaWYgKG9wdGlvbnM/Lltqd2tzQ2FjaGVdICE9PSB1bmRlZmluZWQpIHsKICAgICAgICAgICAgdGhpcy5fY2FjaGUgPSBvcHRpb25zPy5bandrc0NhY2hlXTsKICAgICAgICAgICAgaWYgKGlzRnJlc2hKd2tzQ2FjaGUob3B0aW9ucz8uW2p3a3NDYWNoZV0sIHRoaXMuX2NhY2hlTWF4QWdlKSkgewogICAgICAgICAgICAgICAgdGhpcy5fandrc1RpbWVzdGFtcCA9IHRoaXMuX2NhY2hlLnVhdDsKICAgICAgICAgICAgICAgIHRoaXMuX2xvY2FsID0gY3JlYXRlTG9jYWxKV0tTZXQodGhpcy5fY2FjaGUuandrcyk7CiAgICAgICAgICAgIH0KICAgICAgICB9CiAgICB9CiAgICBjb29saW5nRG93bigpIHsKICAgICAgICByZXR1cm4gdHlwZW9mIHRoaXMuX2p3a3NUaW1lc3RhbXAgPT09ICdudW1iZXInCiAgICAgICAgICAgID8gRGF0ZS5ub3coKSA8IHRoaXMuX2p3a3NUaW1lc3RhbXAgKyB0aGlzLl9jb29sZG93bkR1cmF0aW9uCiAgICAgICAgICAgIDogZmFsc2U7CiAgICB9CiAgICBmcmVzaCgpIHsKICAgICAgICByZXR1cm4gdHlwZW9mIHRoaXMuX2p3a3NUaW1lc3RhbXAgPT09ICdudW1iZXInCiAgICAgICAgICAgID8gRGF0ZS5ub3coKSA8IHRoaXMuX2p3a3NUaW1lc3RhbXAgKyB0aGlzLl9jYWNoZU1heEFnZQogICAgICAgICAgICA6IGZhbHNlOwogICAgfQogICAgYXN5bmMgZ2V0S2V5KHByb3RlY3RlZEhlYWRlciwgdG9rZW4pIHsKICAgICAgICBpZiAoIXRoaXMuX2xvY2FsIHx8ICF0aGlzLmZyZXNoKCkpIHsKICAgICAgICAgICAgYXdhaXQgdGhpcy5yZWxvYWQoKTsKICAgICAgICB9CiAgICAgICAgdHJ5IHsKICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHRoaXMuX2xvY2FsKHByb3RlY3RlZEhlYWRlciwgdG9rZW4pOwogICAgICAgIH0KICAgICAgICBjYXRjaCAoZXJyKSB7CiAgICAgICAgICAgIGlmIChlcnIgaW5zdGFuY2VvZiBKV0tTTm9NYXRjaGluZ0tleSkgewogICAgICAgICAgICAgICAgaWYgKHRoaXMuY29vbGluZ0Rvd24oKSA9PT0gZmFsc2UpIHsKICAgICAgICAgICAgICAgICAgICBhd2FpdCB0aGlzLnJlbG9hZCgpOwogICAgICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLl9sb2NhbChwcm90ZWN0ZWRIZWFkZXIsIHRva2VuKTsKICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgfQogICAgICAgICAgICB0aHJvdyBlcnI7CiAgICAgICAgfQogICAgfQogICAgYXN5bmMgcmVsb2FkKCkgewogICAgICAgIGlmICh0aGlzLl9wZW5kaW5nRmV0Y2ggJiYgaXNDbG91ZGZsYXJlV29ya2VycygpKSB7CiAgICAgICAgICAgIHRoaXMuX3BlbmRpbmdGZXRjaCA9IHVuZGVmaW5lZDsKICAgICAgICB9CiAgICAgICAgY29uc3QgaGVhZGVycyA9IG5ldyBIZWFkZXJzKHRoaXMuX29wdGlvbnMuaGVhZGVycyk7CiAgICAgICAgaWYgKFVTRVJfQUdFTlQgJiYgIWhlYWRlcnMuaGFzKCdVc2VyLUFnZW50JykpIHsKICAgICAgICAgICAgaGVhZGVycy5zZXQoJ1VzZXItQWdlbnQnLCBVU0VSX0FHRU5UKTsKICAgICAgICAgICAgdGhpcy5fb3B0aW9ucy5oZWFkZXJzID0gT2JqZWN0LmZyb21FbnRyaWVzKGhlYWRlcnMuZW50cmllcygpKTsKICAgICAgICB9CiAgICAgICAgdGhpcy5fcGVuZGluZ0ZldGNoIHx8ICh0aGlzLl9wZW5kaW5nRmV0Y2ggPSBmZXRjaEp3a3MkMSh0aGlzLl91cmwsIHRoaXMuX3RpbWVvdXREdXJhdGlvbiwgdGhpcy5fb3B0aW9ucykKICAgICAgICAgICAgLnRoZW4oKGpzb24pID0+IHsKICAgICAgICAgICAgdGhpcy5fbG9jYWwgPSBjcmVhdGVMb2NhbEpXS1NldChqc29uKTsKICAgICAgICAgICAgaWYgKHRoaXMuX2NhY2hlKSB7CiAgICAgICAgICAgICAgICB0aGlzLl9jYWNoZS51YXQgPSBEYXRlLm5vdygpOwogICAgICAgICAgICAgICAgdGhpcy5fY2FjaGUuandrcyA9IGpzb247CiAgICAgICAgICAgIH0KICAgICAgICAgICAgdGhpcy5fandrc1RpbWVzdGFtcCA9IERhdGUubm93KCk7CiAgICAgICAgICAgIHRoaXMuX3BlbmRpbmdGZXRjaCA9IHVuZGVmaW5lZDsKICAgICAgICB9KQogICAgICAgICAgICAuY2F0Y2goKGVycikgPT4gewogICAgICAgICAgICB0aGlzLl9wZW5kaW5nRmV0Y2ggPSB1bmRlZmluZWQ7CiAgICAgICAgICAgIHRocm93IGVycjsKICAgICAgICB9KSk7CiAgICAgICAgYXdhaXQgdGhpcy5fcGVuZGluZ0ZldGNoOwogICAgfQp9CmZ1bmN0aW9uIGNyZWF0ZVJlbW90ZUpXS1NldCh1cmwsIG9wdGlvbnMpIHsKICAgIGNvbnN0IHNldCA9IG5ldyBSZW1vdGVKV0tTZXQodXJsLCBvcHRpb25zKTsKICAgIGNvbnN0IHJlbW90ZUpXS1NldCA9IGFzeW5jIChwcm90ZWN0ZWRIZWFkZXIsIHRva2VuKSA9PiBzZXQuZ2V0S2V5KHByb3RlY3RlZEhlYWRlciwgdG9rZW4pOwogICAgT2JqZWN0LmRlZmluZVByb3BlcnRpZXMocmVtb3RlSldLU2V0LCB7CiAgICAgICAgY29vbGluZ0Rvd246IHsKICAgICAgICAgICAgZ2V0OiAoKSA9PiBzZXQuY29vbGluZ0Rvd24oKSwKICAgICAgICAgICAgZW51bWVyYWJsZTogdHJ1ZSwKICAgICAgICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSwKICAgICAgICB9LAogICAgICAgIGZyZXNoOiB7CiAgICAgICAgICAgIGdldDogKCkgPT4gc2V0LmZyZXNoKCksCiAgICAgICAgICAgIGVudW1lcmFibGU6IHRydWUsCiAgICAgICAgICAgIGNvbmZpZ3VyYWJsZTogZmFsc2UsCiAgICAgICAgfSwKICAgICAgICByZWxvYWQ6IHsKICAgICAgICAgICAgdmFsdWU6ICgpID0+IHNldC5yZWxvYWQoKSwKICAgICAgICAgICAgZW51bWVyYWJsZTogdHJ1ZSwKICAgICAgICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSwKICAgICAgICAgICAgd3JpdGFibGU6IGZhbHNlLAogICAgICAgIH0sCiAgICAgICAgcmVsb2FkaW5nOiB7CiAgICAgICAgICAgIGdldDogKCkgPT4gISFzZXQuX3BlbmRpbmdGZXRjaCwKICAgICAgICAgICAgZW51bWVyYWJsZTogdHJ1ZSwKICAgICAgICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSwKICAgICAgICB9LAogICAgICAgIGp3a3M6IHsKICAgICAgICAgICAgdmFsdWU6ICgpID0+IHNldC5fbG9jYWw/Lmp3a3MoKSwKICAgICAgICAgICAgZW51bWVyYWJsZTogdHJ1ZSwKICAgICAgICAgICAgY29uZmlndXJhYmxlOiBmYWxzZSwKICAgICAgICAgICAgd3JpdGFibGU6IGZhbHNlLAogICAgICAgIH0sCiAgICB9KTsKICAgIHJldHVybiByZW1vdGVKV0tTZXQ7Cn0KCmNvbnN0IGRlY29kZSA9IGRlY29kZSQxOwoKZnVuY3Rpb24gZGVjb2RlSnd0KGp3dCkgewogICAgaWYgKHR5cGVvZiBqd3QgIT09ICdzdHJpbmcnKQogICAgICAgIHRocm93IG5ldyBKV1RJbnZhbGlkKCdKV1RzIG11c3QgdXNlIENvbXBhY3QgSldTIHNlcmlhbGl6YXRpb24sIEpXVCBtdXN0IGJlIGEgc3RyaW5nJyk7CiAgICBjb25zdCB7IDE6IHBheWxvYWQsIGxlbmd0aCB9ID0gand0LnNwbGl0KCcuJyk7CiAgICBpZiAobGVuZ3RoID09PSA1KQogICAgICAgIHRocm93IG5ldyBKV1RJbnZhbGlkKCdPbmx5IEpXVHMgdXNpbmcgQ29tcGFjdCBKV1Mgc2VyaWFsaXphdGlvbiBjYW4gYmUgZGVjb2RlZCcpOwogICAgaWYgKGxlbmd0aCAhPT0gMykKICAgICAgICB0aHJvdyBuZXcgSldUSW52YWxpZCgnSW52YWxpZCBKV1QnKTsKICAgIGlmICghcGF5bG9hZCkKICAgICAgICB0aHJvdyBuZXcgSldUSW52YWxpZCgnSldUcyBtdXN0IGNvbnRhaW4gYSBwYXlsb2FkJyk7CiAgICBsZXQgZGVjb2RlZDsKICAgIHRyeSB7CiAgICAgICAgZGVjb2RlZCA9IGRlY29kZShwYXlsb2FkKTsKICAgIH0KICAgIGNhdGNoIHsKICAgICAgICB0aHJvdyBuZXcgSldUSW52YWxpZCgnRmFpbGVkIHRvIGJhc2U2NHVybCBkZWNvZGUgdGhlIHBheWxvYWQnKTsKICAgIH0KICAgIGxldCByZXN1bHQ7CiAgICB0cnkgewogICAgICAgIHJlc3VsdCA9IEpTT04ucGFyc2UoZGVjb2Rlci5kZWNvZGUoZGVjb2RlZCkpOwogICAgfQogICAgY2F0Y2ggewogICAgICAgIHRocm93IG5ldyBKV1RJbnZhbGlkKCdGYWlsZWQgdG8gcGFyc2UgdGhlIGRlY29kZWQgcGF5bG9hZCBhcyBKU09OJyk7CiAgICB9CiAgICBpZiAoIWlzT2JqZWN0KHJlc3VsdCkpCiAgICAgICAgdGhyb3cgbmV3IEpXVEludmFsaWQoJ0ludmFsaWQgSldUIENsYWltcyBTZXQnKTsKICAgIHJldHVybiByZXN1bHQ7Cn0KCmNvbnN0IHJlbmV3VG9rZW5zID0gYXN5bmMgKHNlc3Npb25EYXRhYmFzZSkgPT4gewogICAgLy8gcmVtZW1iZXIgc2Vzc2lvbiBkZXRhaWxzCiAgICB0cnkgewogICAgICAgIGF3YWl0IHNlc3Npb25EYXRhYmFzZS5pbml0KCk7CiAgICAgICAgY29uc3QgY2xpZW50X2lkID0gYXdhaXQgc2Vzc2lvbkRhdGFiYXNlLmdldEl0ZW0oImNsaWVudF9pZCIpOwogICAgICAgIGNvbnN0IHRva2VuX2VuZHBvaW50ID0gYXdhaXQgc2Vzc2lvbkRhdGFiYXNlLmdldEl0ZW0oInRva2VuX2VuZHBvaW50Iik7CiAgICAgICAgY29uc3Qga2V5X3BhaXIgPSBhd2FpdCBzZXNzaW9uRGF0YWJhc2UuZ2V0SXRlbSgiZHBvcF9rZXlwYWlyIik7CiAgICAgICAgY29uc3QgcmVmcmVzaF90b2tlbiA9IGF3YWl0IHNlc3Npb25EYXRhYmFzZS5nZXRJdGVtKCJyZWZyZXNoX3Rva2VuIik7CiAgICAgICAgaWYgKGNsaWVudF9pZCA9PT0gbnVsbCB8fCB0b2tlbl9lbmRwb2ludCA9PT0gbnVsbCB8fCBrZXlfcGFpciA9PT0gbnVsbCB8fCByZWZyZXNoX3Rva2VuID09PSBudWxsKSB7CiAgICAgICAgICAgIC8vIHdlIGNhbiBub3QgcmVzdG9yZSB0aGUgb2xkIHNlc3Npb24KICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJDb3VsZCBub3QgcmVmcmVzaCB0b2tlbnM6IGRldGFpbHMgbWlzc2luZyBmcm9tIGRhdGFiYXNlLiIpOwogICAgICAgIH0KICAgICAgICBjb25zdCB0b2tlbl9yZXNwb25zZSA9IGF3YWl0IHJlcXVlc3RGcmVzaFRva2VucyhyZWZyZXNoX3Rva2VuLCBjbGllbnRfaWQsIHRva2VuX2VuZHBvaW50LCBrZXlfcGFpcikKICAgICAgICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiB7CiAgICAgICAgICAgIGlmICghcmVzcG9uc2Uub2spIHsKICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgSFRUUCBlcnJvciEgU3RhdHVzOiAke3Jlc3BvbnNlLnN0YXR1c31gKTsKICAgICAgICAgICAgfQogICAgICAgICAgICByZXR1cm4gcmVzcG9uc2UuanNvbigpOwogICAgICAgIH0pOwogICAgICAgIC8vIHZlcmlmeSBhY2Nlc3NfdG9rZW4gLy8gISBTb2xpZC1PSURDIHNwZWNpZmljYXRpb24gc2F5cyBpdCBzaG91bGQgYmUgYSBkcG9wLWJvdW5kIGBpZCB0b2tlbmAgYnV0IGltcGxlbWVudGF0aW9ucyBwcm92aWRlIGEgZHBvcC1ib3VuZCBgYWNjZXNzIHRva2VuYAogICAgICAgIGNvbnN0IGFjY2Vzc1Rva2VuID0gdG9rZW5fcmVzcG9uc2VbImFjY2Vzc190b2tlbiJdOwogICAgICAgIGNvbnN0IGlkcCA9IGF3YWl0IHNlc3Npb25EYXRhYmFzZS5nZXRJdGVtKCJpZHAiKTsKICAgICAgICBpZiAoaWRwID09PSBudWxsKSB7CiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcigiQWNjZXNzIFRva2VuIHZhbGlkYXRpb24gcHJlcGFyYXRpb24gLSBDb3VsZCBub3QgZmluZCBpbiBzZXNzaW9uRGF0YWJhc2U6IGlkcCIpOwogICAgICAgIH0KICAgICAgICBjb25zdCBqd2tzX3VyaSA9IGF3YWl0IHNlc3Npb25EYXRhYmFzZS5nZXRJdGVtKCJqd2tzX3VyaSIpOwogICAgICAgIGlmIChqd2tzX3VyaSA9PT0gbnVsbCkgewogICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoIkFjY2VzcyBUb2tlbiB2YWxpZGF0aW9uIHByZXBhcmF0aW9uIC0gQ291bGQgbm90IGZpbmQgaW4gc2Vzc2lvbkRhdGFiYXNlOiBqd2tzX3VyaSIpOwogICAgICAgIH0KICAgICAgICBjb25zdCBqd2tzID0gY3JlYXRlUmVtb3RlSldLU2V0KG5ldyBVUkwoandrc191cmkpKTsKICAgICAgICBjb25zdCB7IHBheWxvYWQgfSA9IGF3YWl0IGp3dFZlcmlmeShhY2Nlc3NUb2tlbiwgandrcywgewogICAgICAgICAgICBpc3N1ZXI6IGlkcCwgLy8gUkZDIDkyMDcKICAgICAgICAgICAgYXVkaWVuY2U6ICJzb2xpZCIsIC8vIFJGQyA3NTE5IC8vICEgInNvbGlkIiBhcyBwZXIgaW1wbGVtZW50YXRpb25zIC4uLgogICAgICAgICAgICAvLyBleHAsIG5iZiwgaWF0IC0gaGFuZGxlZCBhdXRvbWF0aWNhbGx5CiAgICAgICAgfSk7CiAgICAgICAgLy8gY2hlY2sgZHBvcCB0aHVtYnByaW50CiAgICAgICAgY29uc3QgZHBvcFRodW1icHJpbnQgPSBhd2FpdCBjYWxjdWxhdGVKd2tUaHVtYnByaW50KGF3YWl0IGV4cG9ydEpXSyhrZXlfcGFpci5wdWJsaWNLZXkpKTsKICAgICAgICBpZiAocGF5bG9hZFsiY25mIl1bImprdCJdICE9PSBkcG9wVGh1bWJwcmludCkgewogICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoIkFjY2VzcyBUb2tlbiB2YWxpZGF0aW9uIGZhaWxlZCBvbiBgamt0YDogamt0ICE9PSBEUG9QIHRodW1icHJpbnQgLSAiICsgcGF5bG9hZFsiY25mIl1bImprdCJdICsgIiAhPT0gIiArIGRwb3BUaHVtYnByaW50KTsKICAgICAgICB9CiAgICAgICAgLy8gY2hlY2sgY2xpZW50X2lkCiAgICAgICAgaWYgKHBheWxvYWRbImNsaWVudF9pZCJdICE9PSBjbGllbnRfaWQpIHsKICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJBY2Nlc3MgVG9rZW4gdmFsaWRhdGlvbiBmYWlsZWQgb24gYGNsaWVudF9pZGA6IEpXVCBwYXlsb2FkICE9PSBjbGllbnRfaWQgLSAiICsgcGF5bG9hZFsiY2xpZW50X2lkIl0gKyAiICE9PSAiICsgY2xpZW50X2lkKTsKICAgICAgICB9CiAgICAgICAgLy8gc2V0IG5ldyByZWZyZXNoIHRva2VuIGZvciB0b2tlbiByb3RhdGlvbgogICAgICAgIGF3YWl0IHNlc3Npb25EYXRhYmFzZS5zZXRJdGVtKCJyZWZyZXNoX3Rva2VuIiwgdG9rZW5fcmVzcG9uc2VbInJlZnJlc2hfdG9rZW4iXSk7CiAgICAgICAgcmV0dXJuIHsKICAgICAgICAgICAgLi4udG9rZW5fcmVzcG9uc2UsCiAgICAgICAgICAgIGRwb3Bfa2V5X3BhaXI6IGtleV9wYWlyLAogICAgICAgIH07CiAgICB9CiAgICBmaW5hbGx5IHsKICAgICAgICBzZXNzaW9uRGF0YWJhc2UuY2xvc2UoKTsKICAgIH0KfTsKLyoqCiAqIFJlcXVlc3QgYW4gZHBvcC1ib3VuZCBhY2Nlc3MgdG9rZW4gZnJvbSBhIHRva2VuIGVuZHBvaW50IHVzaW5nIGEgcmVmcmVzaCB0b2tlbgogKiBAcGFyYW0gYXV0aG9yaXphdGlvbl9jb2RlCiAqIEBwYXJhbSBwa2NlX2NvZGVfdmVyaWZpZXIKICogQHBhcmFtIHJlZGlyZWN0X3VyaQogKiBAcGFyYW0gY2xpZW50X2lkCiAqIEBwYXJhbSB0b2tlbl9lbmRwb2ludAogKiBAcGFyYW0ga2V5X3BhaXIKICogQHJldHVybnMKICovCmNvbnN0IHJlcXVlc3RGcmVzaFRva2VucyA9IGFzeW5jIChyZWZyZXNoX3Rva2VuLCBjbGllbnRfaWQsIHRva2VuX2VuZHBvaW50LCBrZXlfcGFpcikgPT4gewogICAgLy8gcHJlcGFyZSBwdWJsaWMga2V5IHRvIGJpbmQgYWNjZXNzIHRva2VuIHRvCiAgICBjb25zdCBqd2tfcHVibGljX2tleSA9IGF3YWl0IGV4cG9ydEpXSyhrZXlfcGFpci5wdWJsaWNLZXkpOwogICAgandrX3B1YmxpY19rZXkuYWxnID0gIkVTMjU2IjsKICAgIC8vIHNpZ24gdGhlIGFjY2VzcyB0b2tlbiByZXF1ZXN0IERQb1AgdG9rZW4KICAgIGNvbnN0IGRwb3AgPSBhd2FpdCBuZXcgU2lnbkpXVCh7CiAgICAgICAgaHR1OiB0b2tlbl9lbmRwb2ludCwKICAgICAgICBodG06ICJQT1NUIiwKICAgIH0pCiAgICAgICAgLnNldElzc3VlZEF0KCkKICAgICAgICAuc2V0SnRpKHNlbGYuY3J5cHRvLnJhbmRvbVVVSUQoKSkKICAgICAgICAuc2V0UHJvdGVjdGVkSGVhZGVyKHsKICAgICAgICBhbGc6ICJFUzI1NiIsCiAgICAgICAgdHlwOiAiZHBvcCtqd3QiLAogICAgICAgIGp3azogandrX3B1YmxpY19rZXksCiAgICB9KQogICAgICAgIC5zaWduKGtleV9wYWlyLnByaXZhdGVLZXkpOwogICAgcmV0dXJuIGZldGNoKHRva2VuX2VuZHBvaW50LCB7CiAgICAgICAgbWV0aG9kOiAiUE9TVCIsCiAgICAgICAgaGVhZGVyczogewogICAgICAgICAgICBkcG9wLAogICAgICAgICAgICAiQ29udGVudC1UeXBlIjogImFwcGxpY2F0aW9uL3gtd3d3LWZvcm0tdXJsZW5jb2RlZCIsCiAgICAgICAgfSwKICAgICAgICBib2R5OiBuZXcgVVJMU2VhcmNoUGFyYW1zKHsKICAgICAgICAgICAgZ3JhbnRfdHlwZTogInJlZnJlc2hfdG9rZW4iLAogICAgICAgICAgICByZWZyZXNoX3Rva2VuLAogICAgICAgICAgICBjbGllbnRfaWQKICAgICAgICB9KSwKICAgIH0pOwp9OwoKLyoqCiAqIEEgc2ltcGxlIEluZGV4ZWREQiB3cmFwcGVyLgogKi8KY2xhc3MgU2Vzc2lvbklEQiB7CiAgICBkYk5hbWU7CiAgICBzdG9yZU5hbWU7CiAgICBkYlZlcnNpb247CiAgICBkYiA9IG51bGw7CiAgICAvKioKICAgICAqIENyZWF0ZXMgYSBuZXcgaW5zdGFuY2UKICAgICAqIEBwYXJhbSBkYk5hbWUgVGhlIG5hbWUgb2YgdGhlIEluZGV4ZWREQiBkYXRhYmFzZQogICAgICogQHBhcmFtIHN0b3JlTmFtZSBUaGUgbmFtZSBvZiB0aGUgb2JqZWN0IHN0b3JlCiAgICAgKiBAcGFyYW0gZGJWZXJzaW9uIFRoZSBkYXRhYmFzZSB2ZXJzaW9uCiAgICAgKi8KICAgIGNvbnN0cnVjdG9yKGRiTmFtZSA9ICdzb2lkYycsIHN0b3JlTmFtZSA9ICdzZXNzaW9uJywgZGJWZXJzaW9uID0gMSkgewogICAgICAgIHRoaXMuZGJOYW1lID0gZGJOYW1lOwogICAgICAgIHRoaXMuc3RvcmVOYW1lID0gc3RvcmVOYW1lOwogICAgICAgIHRoaXMuZGJWZXJzaW9uID0gZGJWZXJzaW9uOwogICAgfQogICAgLyoqCiAgICAgKiBJbml0aWFsaXplcyB0aGUgSW5kZXhlZERCIGRhdGFiYXNlCiAgICAgKiBAcmV0dXJucyBQcm9taXNlIHRoYXQgcmVzb2x2ZXMgd2hlbiB0aGUgZGF0YWJhc2UgaXMgcmVhZHkKICAgICAqLwogICAgYXN5bmMgaW5pdCgpIHsKICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gewogICAgICAgICAgICBjb25zdCByZXF1ZXN0ID0gaW5kZXhlZERCLm9wZW4odGhpcy5kYk5hbWUsIHRoaXMuZGJWZXJzaW9uKTsKICAgICAgICAgICAgcmVxdWVzdC5vbmVycm9yID0gKGV2ZW50KSA9PiB7CiAgICAgICAgICAgICAgICByZWplY3QobmV3IEVycm9yKGBEYXRhYmFzZSBlcnJvcjogJHtldmVudC50YXJnZXQuZXJyb3J9YCkpOwogICAgICAgICAgICB9OwogICAgICAgICAgICByZXF1ZXN0Lm9uc3VjY2VzcyA9IChldmVudCkgPT4gewogICAgICAgICAgICAgICAgdGhpcy5kYiA9IGV2ZW50LnRhcmdldC5yZXN1bHQ7CiAgICAgICAgICAgICAgICByZXNvbHZlKHRoaXMpOwogICAgICAgICAgICB9OwogICAgICAgICAgICByZXF1ZXN0Lm9udXBncmFkZW5lZWRlZCA9IChldmVudCkgPT4gewogICAgICAgICAgICAgICAgY29uc3QgZGIgPSBldmVudC50YXJnZXQucmVzdWx0OwogICAgICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlIG9iamVjdCBzdG9yZSBhbHJlYWR5IGV4aXN0cywgaWYgbm90IGNyZWF0ZSBpdAogICAgICAgICAgICAgICAgaWYgKCFkYi5vYmplY3RTdG9yZU5hbWVzLmNvbnRhaW5zKHRoaXMuc3RvcmVOYW1lKSkgewogICAgICAgICAgICAgICAgICAgIGRiLmNyZWF0ZU9iamVjdFN0b3JlKHRoaXMuc3RvcmVOYW1lKTsKICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgfTsKICAgICAgICB9KTsKICAgIH0KICAgIC8qKgogICAgICogU3RvcmVzIGFueSB2YWx1ZSBpbiB0aGUgZGF0YWJhc2Ugd2l0aCB0aGUgZ2l2ZW4gSUQgYXMga2V5CiAgICAgKiBAcGFyYW0gaWQgVGhlIGlkZW50aWZpZXIva2V5IGZvciB0aGUgdmFsdWUKICAgICAqIEBwYXJhbSB2YWx1ZSBUaGUgdmFsdWUgdG8gc3RvcmUKICAgICAqLwogICAgYXN5bmMgc2V0SXRlbShpZCwgdmFsdWUpIHsKICAgICAgICBpZiAoIXRoaXMuZGIpIHsKICAgICAgICAgICAgYXdhaXQgdGhpcy5pbml0KCk7CiAgICAgICAgfQogICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7CiAgICAgICAgICAgIGNvbnN0IHRyYW5zYWN0aW9uID0gdGhpcy5kYi50cmFuc2FjdGlvbih0aGlzLnN0b3JlTmFtZSwgJ3JlYWR3cml0ZScpOwogICAgICAgICAgICAvLyBIYW5kbGUgdHJhbnNhdGlvbgogICAgICAgICAgICB0cmFuc2FjdGlvbi5vbmNvbXBsZXRlID0gKCkgPT4gewogICAgICAgICAgICAgICAgcmVzb2x2ZSgpOwogICAgICAgICAgICB9OwogICAgICAgICAgICB0cmFuc2FjdGlvbi5vbmVycm9yID0gKGV2ZW50KSA9PiB7CiAgICAgICAgICAgICAgICByZWplY3QobmV3IEVycm9yKGBUcmFuc2FjdGlvbiBlcnJvciBmb3Igc2V0SXRlbSgke2lkfSwuLi4pOiAke2V2ZW50LnRhcmdldC5lcnJvcn1gKSk7CiAgICAgICAgICAgIH07CiAgICAgICAgICAgIHRyYW5zYWN0aW9uLm9uYWJvcnQgPSAoZXZlbnQpID0+IHsKICAgICAgICAgICAgICAgIHJlamVjdChuZXcgRXJyb3IoYFRyYW5zYWN0aW9uIGFib3J0ZWQgZm9yIHNldEl0ZW0oJHtpZH0sLi4uKTogJHtldmVudC50YXJnZXQuZXJyb3J9YCkpOwogICAgICAgICAgICB9OwogICAgICAgICAgICAvLyBQZXJmb3JtIHRoZSByZXF1ZXN0IHdpdGhpbiB0aGUgdHJhbnNhY3Rpb24KICAgICAgICAgICAgY29uc3Qgc3RvcmUgPSB0cmFuc2FjdGlvbi5vYmplY3RTdG9yZSh0aGlzLnN0b3JlTmFtZSk7CiAgICAgICAgICAgIHN0b3JlLnB1dCh2YWx1ZSwgaWQpOwogICAgICAgIH0pOwogICAgfQogICAgLyoqCiAgICAgICogUmV0cmlldmVzIGEgdmFsdWUgZnJvbSB0aGUgZGF0YWJhc2UgYnkgSUQKICAgICAgKiBAcGFyYW0gaWQgVGhlIGlkZW50aWZpZXIva2V5IGZvciB0aGUgdmFsdWUKICAgICAgKiBAcmV0dXJucyBUaGUgc3RvcmVkIHZhbHVlIG9yIG51bGwgaWYgbm90IGZvdW5kCiAgICAgICovCiAgICBhc3luYyBnZXRJdGVtKGlkKSB7CiAgICAgICAgaWYgKCF0aGlzLmRiKSB7CiAgICAgICAgICAgIGF3YWl0IHRoaXMuaW5pdCgpOwogICAgICAgIH0KICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gewogICAgICAgICAgICBjb25zdCB0cmFuc2FjdGlvbiA9IHRoaXMuZGIudHJhbnNhY3Rpb24odGhpcy5zdG9yZU5hbWUsICdyZWFkb25seScpOwogICAgICAgICAgICAvLyBIYW5kbGUgdHJhbnNhdGlvbgogICAgICAgICAgICB0cmFuc2FjdGlvbi5vbmVycm9yID0gKGV2ZW50KSA9PiB7CiAgICAgICAgICAgICAgICByZWplY3QobmV3IEVycm9yKGBUcmFuc2FjdGlvbiBlcnJvciBmb3IgZ2V0SXRlbSgke2lkfSk6ICR7ZXZlbnQudGFyZ2V0LmVycm9yfWApKTsKICAgICAgICAgICAgfTsKICAgICAgICAgICAgdHJhbnNhY3Rpb24ub25hYm9ydCA9IChldmVudCkgPT4gewogICAgICAgICAgICAgICAgcmVqZWN0KG5ldyBFcnJvcihgVHJhbnNhY3Rpb24gYWJvcnRlZCBmb3IgZ2V0SXRlbSgke2lkfSk6ICR7ZXZlbnQudGFyZ2V0LmVycm9yfWApKTsKICAgICAgICAgICAgfTsKICAgICAgICAgICAgLy8gUGVyZm9ybSB0aGUgcmVxdWVzdCB3aXRoaW4gdGhlIHRyYW5zYWN0aW9uCiAgICAgICAgICAgIGNvbnN0IHN0b3JlID0gdHJhbnNhY3Rpb24ub2JqZWN0U3RvcmUodGhpcy5zdG9yZU5hbWUpOwogICAgICAgICAgICBjb25zdCByZXF1ZXN0ID0gc3RvcmUuZ2V0KGlkKTsKICAgICAgICAgICAgcmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7CiAgICAgICAgICAgICAgICByZXNvbHZlKHJlcXVlc3QucmVzdWx0IHx8IG51bGwpOwogICAgICAgICAgICB9OwogICAgICAgIH0pOwogICAgfQogICAgLyoqCiAgICAgKiBSZW1vdmVzIGFuIGl0ZW0gZnJvbSB0aGUgZGF0YWJhc2UKICAgICAqIEBwYXJhbSBpZCBUaGUgaWRlbnRpZmllciBvZiB0aGUgaXRlbSB0byByZW1vdmUKICAgICAqLwogICAgYXN5bmMgZGVsZXRlSXRlbShpZCkgewogICAgICAgIGlmICghdGhpcy5kYikgewogICAgICAgICAgICBhd2FpdCB0aGlzLmluaXQoKTsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHsKICAgICAgICAgICAgY29uc3QgdHJhbnNhY3Rpb24gPSB0aGlzLmRiLnRyYW5zYWN0aW9uKHRoaXMuc3RvcmVOYW1lLCAncmVhZHdyaXRlJyk7CiAgICAgICAgICAgIC8vIEhhbmRsZSB0cmFuc2F0aW9uCiAgICAgICAgICAgIHRyYW5zYWN0aW9uLm9uY29tcGxldGUgPSAoKSA9PiB7CiAgICAgICAgICAgICAgICByZXNvbHZlKCk7CiAgICAgICAgICAgIH07CiAgICAgICAgICAgIHRyYW5zYWN0aW9uLm9uZXJyb3IgPSAoZXZlbnQpID0+IHsKICAgICAgICAgICAgICAgIHJlamVjdChuZXcgRXJyb3IoYFRyYW5zYWN0aW9uIGVycm9yIGZvciBkZWxldGVJdGVtKCR7aWR9KTogJHtldmVudC50YXJnZXQuZXJyb3J9YCkpOwogICAgICAgICAgICB9OwogICAgICAgICAgICB0cmFuc2FjdGlvbi5vbmFib3J0ID0gKGV2ZW50KSA9PiB7CiAgICAgICAgICAgICAgICByZWplY3QobmV3IEVycm9yKGBUcmFuc2FjdGlvbiBhYm9ydGVkIGZvciBkZWxldGVJdGVtKCR7aWR9KTogJHtldmVudC50YXJnZXQuZXJyb3J9YCkpOwogICAgICAgICAgICB9OwogICAgICAgICAgICAvLyBQZXJmb3JtIHRoZSByZXF1ZXN0IHdpdGhpbiB0aGUgdHJhbnNhY3Rpb24KICAgICAgICAgICAgY29uc3Qgc3RvcmUgPSB0cmFuc2FjdGlvbi5vYmplY3RTdG9yZSh0aGlzLnN0b3JlTmFtZSk7CiAgICAgICAgICAgIHN0b3JlLmRlbGV0ZShpZCk7CiAgICAgICAgfSk7CiAgICB9CiAgICAvKioKICAgICAqIENsZWFycyBhbGwgaXRlbXMgZnJvbSB0aGUgZGF0YWJhc2UKICAgICAqLwogICAgYXN5bmMgY2xlYXIoKSB7CiAgICAgICAgaWYgKCF0aGlzLmRiKSB7CiAgICAgICAgICAgIGF3YWl0IHRoaXMuaW5pdCgpOwogICAgICAgIH0KICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gewogICAgICAgICAgICBjb25zdCB0cmFuc2FjdGlvbiA9IHRoaXMuZGIudHJhbnNhY3Rpb24odGhpcy5zdG9yZU5hbWUsICdyZWFkd3JpdGUnKTsKICAgICAgICAgICAgLy8gSGFuZGxlIHRyYW5zYXRpb24KICAgICAgICAgICAgdHJhbnNhY3Rpb24ub25jb21wbGV0ZSA9ICgpID0+IHsKICAgICAgICAgICAgICAgIHJlc29sdmUoKTsKICAgICAgICAgICAgfTsKICAgICAgICAgICAgdHJhbnNhY3Rpb24ub25lcnJvciA9IChldmVudCkgPT4gewogICAgICAgICAgICAgICAgcmVqZWN0KG5ldyBFcnJvcihgVHJhbnNhY3Rpb24gZXJyb3IgZm9yIGNsZWFyKCk6ICR7ZXZlbnQudGFyZ2V0LmVycm9yfWApKTsKICAgICAgICAgICAgfTsKICAgICAgICAgICAgdHJhbnNhY3Rpb24ub25hYm9ydCA9IChldmVudCkgPT4gewogICAgICAgICAgICAgICAgcmVqZWN0KG5ldyBFcnJvcihgVHJhbnNhY3Rpb24gYWJvcnRlZCBmb3IgY2xlYXIoKTogJHtldmVudC50YXJnZXQuZXJyb3J9YCkpOwogICAgICAgICAgICB9OwogICAgICAgICAgICAvLyBQZXJmb3JtIHRoZSByZXF1ZXN0IHdpdGhpbiB0aGUgdHJhbnNhY3Rpb24KICAgICAgICAgICAgY29uc3Qgc3RvcmUgPSB0cmFuc2FjdGlvbi5vYmplY3RTdG9yZSh0aGlzLnN0b3JlTmFtZSk7CiAgICAgICAgICAgIHN0b3JlLmNsZWFyKCk7CiAgICAgICAgfSk7CiAgICB9CiAgICAvKioKICAgICAqIENsb3NlcyB0aGUgZGF0YWJhc2UgY29ubmVjdGlvbgogICAgICovCiAgICBjbG9zZSgpIHsKICAgICAgICBpZiAodGhpcy5kYikgewogICAgICAgICAgICB0aGlzLmRiLmNsb3NlKCk7CiAgICAgICAgICAgIHRoaXMuZGIgPSBudWxsOwogICAgICAgIH0KICAgIH0KfQoKdmFyIFJlZnJlc2hNZXNzYWdlVHlwZXM7CihmdW5jdGlvbiAoUmVmcmVzaE1lc3NhZ2VUeXBlcykgewogICAgUmVmcmVzaE1lc3NhZ2VUeXBlc1siU0NIRURVTEUiXSA9ICJTQ0hFRFVMRSI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJSRUZSRVNIIl0gPSAiUkVGUkVTSCI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJTVE9QIl0gPSAiU1RPUCI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJESVNDT05ORUNUIl0gPSAiRElTQ09OTkVDVCI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJUT0tFTl9ERVRBSUxTIl0gPSAiVE9LRU5fREVUQUlMUyI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJFUlJPUl9PTl9SRUZSRVNIIl0gPSAiRVJST1JfT05fUkVGUkVTSCI7CiAgICBSZWZyZXNoTWVzc2FnZVR5cGVzWyJFWFBJUkVEIl0gPSAiRVhQSVJFRCI7Cn0pKFJlZnJlc2hNZXNzYWdlVHlwZXMgfHwgKFJlZnJlc2hNZXNzYWdlVHlwZXMgPSB7fSkpOwoKLy8gQSBTZXQgdG8gc3RvcmUgYWxsIGNvbm5lY3RlZCBwb3J0cyAodGFicykKY29uc3QgcG9ydHMgPSBuZXcgU2V0KCk7CmNvbnN0IGJyb2FkY2FzdCA9IChtZXNzYWdlKSA9PiB7CiAgICBmb3IgKGNvbnN0IHAgb2YgcG9ydHMpIHsKICAgICAgICBwLnBvc3RNZXNzYWdlKG1lc3NhZ2UpOwogICAgfQp9OwpsZXQgcmVmcmVzaGVyOwpzZWxmLm9uY29ubmVjdCA9IChldmVudCkgPT4gewogICAgY29uc3QgcG9ydCA9IGV2ZW50LnBvcnRzWzBdOwogICAgcG9ydHMuYWRkKHBvcnQpOwogICAgLy8gbGF6eSBpbml0CiAgICBpZiAoIXJlZnJlc2hlcikgewogICAgICAgIHJlZnJlc2hlciA9IG5ldyBSZWZyZXNoZXIoYnJvYWRjYXN0LCBuZXcgU2Vzc2lvbklEQigpKTsKICAgIH0KICAgIC8vIGhhbmRsZSBtZXNzYWdlcwogICAgcG9ydC5vbm1lc3NhZ2UgPSAoZXZlbnQpID0+IHsKICAgICAgICBjb25zdCB7IHR5cGUsIHBheWxvYWQgfSA9IGV2ZW50LmRhdGE7CiAgICAgICAgc3dpdGNoICh0eXBlKSB7CiAgICAgICAgICAgIGNhc2UgUmVmcmVzaE1lc3NhZ2VUeXBlcy5TQ0hFRFVMRToKICAgICAgICAgICAgICAgIHJlZnJlc2hlci5oYW5kbGVTY2hlZHVsZShwYXlsb2FkKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICBjYXNlIFJlZnJlc2hNZXNzYWdlVHlwZXMuUkVGUkVTSDoKICAgICAgICAgICAgICAgIHJlZnJlc2hlci5oYW5kbGVSZWZyZXNoKHBvcnQpOwogICAgICAgICAgICAgICAgYnJlYWs7CiAgICAgICAgICAgIGNhc2UgUmVmcmVzaE1lc3NhZ2VUeXBlcy5TVE9QOgogICAgICAgICAgICAgICAgcmVmcmVzaGVyLmhhbmRsZVN0b3AoKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICBjYXNlIFJlZnJlc2hNZXNzYWdlVHlwZXMuRElTQ09OTkVDVDoKICAgICAgICAgICAgICAgIHBvcnRzLmRlbGV0ZShwb3J0KTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgIH07CiAgICBwb3J0Lm9ubWVzc2FnZWVycm9yID0gKCkgPT4gcG9ydHMuZGVsZXRlKHBvcnQpOwogICAgcG9ydC5zdGFydCgpOwp9OwpjbGFzcyBSZWZyZXNoZXIgewogICAgdG9rZW5EZXRhaWxzOwogICAgZXhwOwogICAgcmVmcmVzaFRpbWVvdXQ7CiAgICBmaW5hbExvZ291dFRpbWVvdXQ7CiAgICB0aW1lcnNBcmVSdW5uaW5nID0gZmFsc2U7CiAgICBicm9hZGNhc3Q7CiAgICBkYXRhYmFzZTsKICAgIHJlZnJlc2hQcm9taXNlOwogICAgY29uc3RydWN0b3IoYnJvYWRjYXN0LCBkYXRhYmFzZSkgewogICAgICAgIHRoaXMuYnJvYWRjYXN0ID0gYnJvYWRjYXN0OwogICAgICAgIHRoaXMuZGF0YWJhc2UgPSBkYXRhYmFzZTsKICAgIH0KICAgIGFzeW5jIGhhbmRsZVNjaGVkdWxlKHRva2VuRGV0YWlscykgewogICAgICAgIHRoaXMudG9rZW5EZXRhaWxzID0gdG9rZW5EZXRhaWxzOwogICAgICAgIHRoaXMuZXhwID0gZGVjb2RlSnd0KHRoaXMudG9rZW5EZXRhaWxzLmFjY2Vzc190b2tlbikuZXhwOwogICAgICAgIHRoaXMuYnJvYWRjYXN0KHsKICAgICAgICAgICAgdHlwZTogUmVmcmVzaE1lc3NhZ2VUeXBlcy5UT0tFTl9ERVRBSUxTLAogICAgICAgICAgICBwYXlsb2FkOiB7IHRva2VuRGV0YWlsczogdGhpcy50b2tlbkRldGFpbHMgfQogICAgICAgIH0pOwogICAgICAgIGNvbnNvbGUubG9nKGBbUmVmcmVzaFdvcmtlcl0gU2NoZWR1bGluZyB0aW1lcnMsIGV4cGlyeSBpbiAke3RoaXMudG9rZW5EZXRhaWxzLmV4cGlyZXNfaW59c2ApOwogICAgICAgIHRoaXMuc2NoZWR1bGVUaW1lcnModGhpcy50b2tlbkRldGFpbHMuZXhwaXJlc19pbik7CiAgICAgICAgdGhpcy50aW1lcnNBcmVSdW5uaW5nID0gdHJ1ZTsKICAgIH0KICAgIGFzeW5jIGhhbmRsZVJlZnJlc2gocmVxdWVzdGluZ1BvcnQpIHsKICAgICAgICBpZiAodGhpcy50b2tlbkRldGFpbHMgJiYgdGhpcy5leHAgJiYgIXRoaXMuaXNUb2tlbkV4cGlyZWQodGhpcy5leHApKSB7CiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBbUmVmcmVzaFdvcmtlcl0gUHJvdmlkaW5nIGN1cnJlbnQgdG9rZW5zYCk7CiAgICAgICAgICAgIHJlcXVlc3RpbmdQb3J0LnBvc3RNZXNzYWdlKHsKICAgICAgICAgICAgICAgIHR5cGU6IFJlZnJlc2hNZXNzYWdlVHlwZXMuVE9LRU5fREVUQUlMUywKICAgICAgICAgICAgICAgIHBheWxvYWQ6IHsgdG9rZW5EZXRhaWxzOiB0aGlzLnRva2VuRGV0YWlscyB9CiAgICAgICAgICAgIH0pOwogICAgICAgIH0KICAgICAgICBlbHNlIHsKICAgICAgICAgICAgY29uc29sZS5sb2coYFtSZWZyZXNoV29ya2VyXSBSZWZyZXNoaW5nIHRva2Vuc2ApOwogICAgICAgICAgICB0aGlzLnBlcmZvcm1SZWZyZXNoKCk7CiAgICAgICAgfQogICAgfQogICAgaGFuZGxlU3RvcCgpIHsKICAgICAgICBpZiAoIXRoaXMudG9rZW5EZXRhaWxzKSB7CiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbUmVmcmVzaFdvcmtlcl0gUmVjZWl2ZWQgU1RPUCwgYmVpbmcgaWRsZScpOwogICAgICAgICAgICByZXR1cm47CiAgICAgICAgfQogICAgICAgIHRoaXMuYnJvYWRjYXN0KHsgdHlwZTogUmVmcmVzaE1lc3NhZ2VUeXBlcy5FWFBJUkVEIH0pOwogICAgICAgIHRoaXMudG9rZW5EZXRhaWxzID0gdW5kZWZpbmVkOwogICAgICAgIHRoaXMuZXhwID0gdW5kZWZpbmVkOwogICAgICAgIHRoaXMucmVmcmVzaFByb21pc2UgPSB1bmRlZmluZWQ7CiAgICAgICAgY29uc29sZS5sb2coJ1tSZWZyZXNoV29ya2VyXSBSZWNlaXZlZCBTVE9QLCBjbGVhcmluZyB0aW1lcnMnKTsKICAgICAgICB0aGlzLmNsZWFyQWxsVGltZXJzKCk7CiAgICB9CiAgICBhc3luYyBwZXJmb3JtUmVmcmVzaCgpIHsKICAgICAgICBpZiAodGhpcy5yZWZyZXNoUHJvbWlzZSkgewogICAgICAgICAgICBjb25zb2xlLmxvZygnW1JlZnJlc2hXb3JrZXJdIFJlZnJlc2ggYWxyZWFkeSBpbiBwcm9ncmVzcywgd2FpdGluZy4uLicpOwogICAgICAgICAgICByZXR1cm4gdGhpcy5yZWZyZXNoUHJvbWlzZTsKICAgICAgICB9CiAgICAgICAgdGhpcy5yZWZyZXNoUHJvbWlzZSA9IHRoaXMuZG9SZWZyZXNoKCk7CiAgICAgICAgcmV0dXJuIHRoaXMucmVmcmVzaFByb21pc2U7CiAgICB9CiAgICBhc3luYyBkb1JlZnJlc2goKSB7CiAgICAgICAgdHJ5IHsKICAgICAgICAgICAgdGhpcy50b2tlbkRldGFpbHMgPSBhd2FpdCByZW5ld1Rva2Vucyh0aGlzLmRhdGFiYXNlKTsKICAgICAgICAgICAgdGhpcy5leHAgPSBkZWNvZGVKd3QodGhpcy50b2tlbkRldGFpbHMuYWNjZXNzX3Rva2VuKS5leHA7CiAgICAgICAgICAgIHRoaXMuYnJvYWRjYXN0KHsKICAgICAgICAgICAgICAgIHR5cGU6IFJlZnJlc2hNZXNzYWdlVHlwZXMuVE9LRU5fREVUQUlMUywKICAgICAgICAgICAgICAgIHBheWxvYWQ6IHsgdG9rZW5EZXRhaWxzOiB0aGlzLnRva2VuRGV0YWlscyB9CiAgICAgICAgICAgIH0pOwogICAgICAgICAgICBjb25zb2xlLmxvZyhgW1JlZnJlc2hXb3JrZXJdIFRva2VuIHJlZnJlc2hlZGApOwogICAgICAgICAgICBjb25zb2xlLmxvZyhgW1JlZnJlc2hXb3JrZXJdIFNjaGVkdWxpbmcgdGltZXJzLCBleHBpcnkgaW4gJHt0aGlzLnRva2VuRGV0YWlscy5leHBpcmVzX2lufXNgKTsKICAgICAgICAgICAgdGhpcy5zY2hlZHVsZVRpbWVycyh0aGlzLnRva2VuRGV0YWlscy5leHBpcmVzX2luKTsKICAgICAgICB9CiAgICAgICAgY2F0Y2ggKGVycm9yKSB7CiAgICAgICAgICAgIHRoaXMuYnJvYWRjYXN0KHsKICAgICAgICAgICAgICAgIHR5cGU6IFJlZnJlc2hNZXNzYWdlVHlwZXMuRVJST1JfT05fUkVGUkVTSCwKICAgICAgICAgICAgICAgIGVycm9yOiBlcnJvci5tZXNzYWdlCiAgICAgICAgICAgIH0pOwogICAgICAgICAgICBjb25zb2xlLmxvZyhgW1JlZnJlc2hXb3JrZXJdYCwgZXJyb3IubWVzc2FnZSk7CiAgICAgICAgfQogICAgICAgIGZpbmFsbHkgewogICAgICAgICAgICB0aGlzLnJlZnJlc2hQcm9taXNlID0gdW5kZWZpbmVkOwogICAgICAgIH0KICAgIH0KICAgIGNsZWFyQWxsVGltZXJzKCkgewogICAgICAgIGlmICh0aGlzLnJlZnJlc2hUaW1lb3V0KQogICAgICAgICAgICBjbGVhclRpbWVvdXQodGhpcy5yZWZyZXNoVGltZW91dCk7CiAgICAgICAgaWYgKHRoaXMuZmluYWxMb2dvdXRUaW1lb3V0KQogICAgICAgICAgICBjbGVhclRpbWVvdXQodGhpcy5maW5hbExvZ291dFRpbWVvdXQpOwogICAgICAgIHRoaXMudGltZXJzQXJlUnVubmluZyA9IGZhbHNlOwogICAgfQogICAgc2NoZWR1bGVUaW1lcnMoZXhwaXJlc0luKSB7CiAgICAgICAgdGhpcy5jbGVhckFsbFRpbWVycygpOwogICAgICAgIHRoaXMudGltZXJzQXJlUnVubmluZyA9IHRydWU7CiAgICAgICAgY29uc3QgZXhwaXJlc0luTXMgPSBleHBpcmVzSW4gKiAxMDAwOwogICAgICAgIGNvbnN0IFJFRlJFU0hfVEhSRVNIT0xEX1JBVElPID0gMC44OwogICAgICAgIGNvbnN0IE1JTklNVU1fUkVGUkVTSF9CVUZGRVJfTVMgPSAzMCAqIDEwMDA7CiAgICAgICAgY29uc3QgdGltZVVudGlsUmVmcmVzaCA9IFJFRlJFU0hfVEhSRVNIT0xEX1JBVElPICogZXhwaXJlc0luTXM7CiAgICAgICAgaWYgKHRpbWVVbnRpbFJlZnJlc2ggPiBNSU5JTVVNX1JFRlJFU0hfQlVGRkVSX01TKSB7CiAgICAgICAgICAgIHRoaXMucmVmcmVzaFRpbWVvdXQgPSBzZXRUaW1lb3V0KCgpID0+IHRoaXMucGVyZm9ybVJlZnJlc2goKSwgdGltZVVudGlsUmVmcmVzaCk7CiAgICAgICAgfQogICAgICAgIGNvbnN0IExPR09VVF9XQVJOSU5HX0JVRkZFUl9NUyA9IDUgKiAxMDAwOwogICAgICAgIGNvbnN0IHRpbWVVbnRpbExvZ291dCA9IGV4cGlyZXNJbk1zIC0gTE9HT1VUX1dBUk5JTkdfQlVGRkVSX01TOwogICAgICAgIHRoaXMuZmluYWxMb2dvdXRUaW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7CiAgICAgICAgICAgIHRoaXMudG9rZW5EZXRhaWxzID0gdW5kZWZpbmVkOwogICAgICAgICAgICB0aGlzLmJyb2FkY2FzdCh7IHR5cGU6IFJlZnJlc2hNZXNzYWdlVHlwZXMuRVhQSVJFRCB9KTsKICAgICAgICB9LCB0aW1lVW50aWxMb2dvdXQpOwogICAgfQogICAgaXNUb2tlbkV4cGlyZWQoZXhwLCBidWZmZXJTZWNvbmRzID0gMCkgewogICAgICAgIGlmICh0eXBlb2YgZXhwICE9PSAnbnVtYmVyJyB8fCBpc05hTihleHApKSB7CiAgICAgICAgICAgIHJldHVybiB0cnVlOwogICAgICAgIH0KICAgICAgICBjb25zdCBjdXJyZW50VGltZVNlY29uZHMgPSBNYXRoLmZsb29yKERhdGUubm93KCkgLyAxMDAwKTsKICAgICAgICByZXR1cm4gZXhwIDwgKGN1cnJlbnRUaW1lU2Vjb25kcyArIGJ1ZmZlclNlY29uZHMpOwogICAgfQogICAgc2V0VG9rZW5EZXRhaWxzKHRva2VuRGV0YWlscykgewogICAgICAgIHRoaXMudG9rZW5EZXRhaWxzID0gdG9rZW5EZXRhaWxzOwogICAgfQogICAgLy8gRm9yIHRlc3RpbmcKICAgIGdldFRpbWVyc0FyZVJ1bm5pbmcoKSB7IHJldHVybiB0aGlzLnRpbWVyc0FyZVJ1bm5pbmc7IH0KICAgIGdldFRva2VuRGV0YWlscygpIHsgcmV0dXJuIHRoaXMudG9rZW5EZXRhaWxzOyB9Cn0KCmV4cG9ydCB7IFJlZnJlc2hlciB9Owo=", "" + import.meta.url);
		this.worker = new SharedWorker(i, { type: "module" }), this.worker.port.onmessage = (e) => {
			this.handleWorkerMessage(e.data).catch(console.error);
		}, window.addEventListener("beforeunload", () => {
			this.worker.port.postMessage({ type: d0.DISCONNECT });
		});
	}
	async handleWorkerMessage(e) {
		let { type: t, payload: n, error: r } = e;
		switch (t) {
			case d0.TOKEN_DETAILS:
				let e = this.isActive;
				await this.setTokenDetails(n.tokenDetails), e !== this.isActive && this.dispatchStateChangeEvent(), this.refreshPromise && this.resolveRefresh && (this.resolveRefresh(), this.clearRefreshPromise());
				break;
			case d0.ERROR_ON_REFRESH:
				this.isActive && this.dispatchExpirationWarningEvent(), this.refreshPromise && this.rejectRefresh && (this.isActive ? this.rejectRefresh(Error(r || "Token refresh failed")) : this.rejectRefresh(/* @__PURE__ */ Error("No session to restore")), this.clearRefreshPromise());
				break;
			case d0.EXPIRED: this.isActive && (this.dispatchExpirationEvent(), await this.logout()), this.refreshPromise && this.rejectRefresh && (this.rejectRefresh(Error(r || "Token refresh failed")), this.clearRefreshPromise());
		}
	}
	async handleRedirectFromLogin() {
		await super.handleRedirectFromLogin(), this.isActive && this.worker.port.postMessage({
			type: d0.SCHEDULE,
			payload: {
				...this.getTokenDetails(),
				expires_in: this.getExpiresIn()
			}
		});
	}
	async restore() {
		return this.refreshPromise || (this.refreshPromise = new Promise((e, t) => {
			this.resolveRefresh = e, this.rejectRefresh = t;
		}), this.worker.port.postMessage({ type: d0.REFRESH })), this.refreshPromise;
	}
	async logout() {
		this.worker.port.postMessage({ type: d0.STOP }), await super.logout();
	}
}, 
// node_modules/@uvdsl/solid-oidc-client-browser/dist/esm/core/index.js
m0 = /* @__PURE__ */ t({
	SessionCore: () => p6,
	SessionEvents: () => f6
}), h0 = crypto, g0 = (e) => e instanceof CryptoKey, _0 = async (e, t) => {
	let n = `SHA-${e.slice(-3)}`;
	return new Uint8Array(await h0.subtle.digest(n, t));
}, ev = new TextEncoder(), tv = new TextDecoder();
function nv(...e) {
	let t = e.reduce((e, { length: t }) => e + t, 0), n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
var rv = (e) => {
	let t = e;
	typeof t == "string" && (t = ev.encode(t));
	let n = [];
	for (let e = 0; e < t.length; e += 32768) n.push(String.fromCharCode.apply(null, t.subarray(e, e + 32768)));
	return btoa(n.join(""));
}, iv = (e) => rv(e).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_"), av = (e) => {
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}, ov = (e) => {
	let t = e;
	t instanceof Uint8Array && (t = tv.decode(t)), t = t.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
	try {
		return av(t);
	} catch {
		throw TypeError("The input to be decoded is not correctly encoded.");
	}
}, sv = class extends Error {
	constructor(e, t) {
		super(e, t), this.code = "ERR_JOSE_GENERIC", this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
	}
};
sv.code = "ERR_JOSE_GENERIC";
var cv = class extends sv {
	constructor(e, t, n = "unspecified", r = "unspecified") {
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), this.code = "ERR_JWT_CLAIM_VALIDATION_FAILED", this.claim = n, this.reason = r, this.payload = t;
	}
};
cv.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
var lv = class extends sv {
	constructor(e, t, n = "unspecified", r = "unspecified") {
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), this.code = "ERR_JWT_EXPIRED", this.claim = n, this.reason = r, this.payload = t;
	}
};
lv.code = "ERR_JWT_EXPIRED";
var uv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JOSE_ALG_NOT_ALLOWED";
	}
};
uv.code = "ERR_JOSE_ALG_NOT_ALLOWED";
var dv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JOSE_NOT_SUPPORTED";
	}
};
dv.code = "ERR_JOSE_NOT_SUPPORTED";
var fv = class extends sv {
	constructor(e = "decryption operation failed", t) {
		super(e, t), this.code = "ERR_JWE_DECRYPTION_FAILED";
	}
};
fv.code = "ERR_JWE_DECRYPTION_FAILED";
var pv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JWE_INVALID";
	}
};
pv.code = "ERR_JWE_INVALID";
var mv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JWS_INVALID";
	}
};
mv.code = "ERR_JWS_INVALID";
var hv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JWT_INVALID";
	}
};
hv.code = "ERR_JWT_INVALID";
var gv = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JWK_INVALID";
	}
};
gv.code = "ERR_JWK_INVALID";
var _v = class extends sv {
	constructor() {
		super(...arguments), this.code = "ERR_JWKS_INVALID";
	}
};
_v.code = "ERR_JWKS_INVALID";
var ey = class extends sv {
	constructor(e = "no applicable key found in the JSON Web Key Set", t) {
		super(e, t), this.code = "ERR_JWKS_NO_MATCHING_KEY";
	}
};
ey.code = "ERR_JWKS_NO_MATCHING_KEY";
var ty = class extends sv {
	constructor(e = "multiple matching keys found in the JSON Web Key Set", t) {
		super(e, t), this.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
	}
};
ty.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
var ny = class extends sv {
	constructor(e = "request timed out", t) {
		super(e, t), this.code = "ERR_JWKS_TIMEOUT";
	}
};
ny.code = "ERR_JWKS_TIMEOUT";
var ry = class extends sv {
	constructor(e = "signature verification failed", t) {
		super(e, t), this.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
	}
};
ry.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
function iy(e, t = "algorithm.name") {
	return /* @__PURE__ */ TypeError(`CryptoKey does not support this operation, its ${t} must be ${e}`);
}
function ay(e, t) {
	return e.name === t;
}
function oy(e) {
	return parseInt(e.name.slice(4), 10);
}
function sy(e) {
	switch (e) {
		case "ES256": return "P-256";
		case "ES384": return "P-384";
		case "ES512": return "P-521";
		default: throw Error("unreachable");
	}
}
function cy(e, t, ...n) {
	switch (t) {
		case "HS256":
		case "HS384":
		case "HS512": {
			if (!ay(e.algorithm, "HMAC")) throw iy("HMAC");
			let n = parseInt(t.slice(2), 10);
			if (oy(e.algorithm.hash) !== n) throw iy(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "RS256":
		case "RS384":
		case "RS512": {
			if (!ay(e.algorithm, "RSASSA-PKCS1-v1_5")) throw iy("RSASSA-PKCS1-v1_5");
			let n = parseInt(t.slice(2), 10);
			if (oy(e.algorithm.hash) !== n) throw iy(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "PS256":
		case "PS384":
		case "PS512": {
			if (!ay(e.algorithm, "RSA-PSS")) throw iy("RSA-PSS");
			let n = parseInt(t.slice(2), 10);
			if (oy(e.algorithm.hash) !== n) throw iy(`SHA-${n}`, "algorithm.hash");
			break;
		}
		case "EdDSA":
			if (e.algorithm.name !== "Ed25519" && e.algorithm.name !== "Ed448") throw iy("Ed25519 or Ed448");
			break;
		case "Ed25519":
			if (!ay(e.algorithm, "Ed25519")) throw iy("Ed25519");
			break;
		case "ES256":
		case "ES384":
		case "ES512": {
			if (!ay(e.algorithm, "ECDSA")) throw iy("ECDSA");
			let n = sy(t);
			if (e.algorithm.namedCurve !== n) throw iy(n, "algorithm.namedCurve");
			break;
		}
		default: throw TypeError("CryptoKey does not support this operation");
	}
	{
		let t = e;
		if (n.length && !n.some((e) => t.usages.includes(e))) {
			let e = "CryptoKey does not support this operation, its usages must include ";
			if (n.length > 2) {
				let t = n.pop();
				e += `one of ${n.join(", ")}, or ${t}.`;
			} else n.length === 2 ? e += `one of ${n[0]} or ${n[1]}.` : e += `${n[0]}.`;
			throw TypeError(e);
		}
	}
}
function ly(e, t, ...n) {
	if ((n = n.filter(Boolean)).length > 2) {
		let t = n.pop();
		e += `one of type ${n.join(", ")}, or ${t}.`;
	} else n.length === 2 ? e += `one of type ${n[0]} or ${n[1]}.` : e += `of type ${n[0]}.`;
	return t == null ? e += ` Received ${t}` : typeof t == "function" && t.name ? e += ` Received function ${t.name}` : typeof t == "object" && t && t.constructor?.name && (e += ` Received an instance of ${t.constructor.name}`), e;
}
var uy = (e, ...t) => ly("Key must be ", e, ...t);
function dy(e, t, ...n) {
	return ly(`Key for the ${e} algorithm must be `, t, ...n);
}
var fy = (e) => g0(e) ? !0 : e?.[Symbol.toStringTag] === "KeyObject", py = ["CryptoKey"], my = (...e) => {
	let t = e.filter(Boolean), n;
	if (t.length === 0 || t.length === 1) return !0;
	for (let e of t) {
		let t = Object.keys(e);
		if (!n || n.size === 0) n = new Set(t);
		else for (let e of t) {
			if (n.has(e)) return !1;
			n.add(e);
		}
	}
	return !0;
};
function hy(e) {
	if (!(typeof e == "object" && e) || Object.prototype.toString.call(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
var gy = (e, t) => {
	if (e.startsWith("RS") || e.startsWith("PS")) {
		let { modulusLength: n } = t.algorithm;
		if (typeof n != "number" || n < 2048) throw TypeError(`${e} requires key modulusLength to be 2048 bits or larger`);
	}
};
function _y(e) {
	return hy(e) && typeof e.kty == "string";
}
function e2(e) {
	return e.kty !== "oct" && typeof e.d == "string";
}
function t2(e) {
	return e.kty !== "oct" && e.d === void 0;
}
var n2 = async (e) => {
	if (!e.alg) throw TypeError("\"alg\" argument is required when \"jwk.alg\" is not present");
	let { algorithm: t, keyUsages: n } = function(e) {
		let t, n;
		switch (e.kty) {
			case "RSA":
				switch (e.alg) {
					case "PS256":
					case "PS384":
					case "PS512":
						t = {
							name: "RSA-PSS",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RS256":
					case "RS384":
					case "RS512":
						t = {
							name: "RSASSA-PKCS1-v1_5",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RSA-OAEP":
					case "RSA-OAEP-256":
					case "RSA-OAEP-384":
					case "RSA-OAEP-512":
						t = {
							name: "RSA-OAEP",
							hash: `SHA-${parseInt(e.alg.slice(-3), 10) || 1}`
						}, n = e.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
						break;
					default: throw new dv("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			case "EC":
				switch (e.alg) {
					case "ES256":
						t = {
							name: "ECDSA",
							namedCurve: "P-256"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ES384":
						t = {
							name: "ECDSA",
							namedCurve: "P-384"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ES512":
						t = {
							name: "ECDSA",
							namedCurve: "P-521"
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = {
							name: "ECDH",
							namedCurve: e.crv
						}, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new dv("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			case "OKP":
				switch (e.alg) {
					case "Ed25519":
						t = { name: "Ed25519" }, n = e.d ? ["sign"] : ["verify"];
						break;
					case "EdDSA":
						t = { name: e.crv }, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = { name: e.crv }, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new dv("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
				}
				break;
			default: throw new dv("Invalid or unsupported JWK \"kty\" (Key Type) Parameter value");
		}
		return {
			algorithm: t,
			keyUsages: n
		};
	}(e), r = [
		t,
		e.ext ?? !1,
		e.key_ops ?? n
	], i = { ...e };
	return delete i.alg, delete i.use, h0.subtle.importKey("jwk", i, ...r);
}, r2 = (e) => ov(e), i2, a2, o2 = (e) => e?.[Symbol.toStringTag] === "KeyObject", s2 = async (e, t, n, r, i = !1) => {
	let a = e.get(t);
	if (a?.[r]) return a[r];
	let o = await n2({
		...n,
		alg: r
	});
	return i && Object.freeze(t), a ? a[r] = o : e.set(t, { [r]: o }), o;
}, c2 = {
	normalizePublicKey: (e, t) => {
		if (o2(e)) {
			let n = e.export({ format: "jwk" });
			return delete n.d, delete n.dp, delete n.dq, delete n.p, delete n.q, delete n.qi, n.k ? r2(n.k) : (a2 ||= /* @__PURE__ */ new WeakMap(), s2(a2, e, n, t));
		}
		return _y(e) ? e.k ? ov(e.k) : (a2 ||= /* @__PURE__ */ new WeakMap(), s2(a2, e, e, t, !0)) : e;
	},
	normalizePrivateKey: (e, t) => {
		if (o2(e)) {
			let n = e.export({ format: "jwk" });
			return n.k ? r2(n.k) : (i2 ||= /* @__PURE__ */ new WeakMap(), s2(i2, e, n, t));
		}
		return _y(e) ? e.k ? ov(e.k) : (i2 ||= /* @__PURE__ */ new WeakMap(), s2(i2, e, e, t, !0)) : e;
	}
};
async function l2(e, t) {
	if (!hy(e)) throw TypeError("JWK must be an object");
	switch (t ||= e.alg, e.kty) {
		case "oct":
			if (typeof e.k != "string" || !e.k) throw TypeError("missing \"k\" (Key Value) Parameter value");
			return ov(e.k);
		case "RSA": if ("oth" in e && e.oth !== void 0) throw new dv("RSA JWK \"oth\" (Other Primes Info) Parameter value is not supported");
		case "EC":
		case "OKP": return n2({
			...e,
			alg: t
		});
		default: throw new dv("Unsupported \"kty\" (Key Type) Parameter value");
	}
}
var u2 = (e) => e?.[Symbol.toStringTag], d2 = (e, t, n) => {
	if (t.use !== void 0 && t.use !== "sig") throw TypeError("Invalid key for this operation, when present its use must be sig");
	if (t.key_ops !== void 0 && t.key_ops.includes?.(n) !== !0) throw TypeError(`Invalid key for this operation, when present its key_ops must include ${n}`);
	if (t.alg !== void 0 && t.alg !== e) throw TypeError(`Invalid key for this operation, when present its alg must be ${e}`);
	return !0;
}, f2 = (e, t, n, r) => {
	if (!(t instanceof Uint8Array)) {
		if (r && _y(t)) {
			if (function(e) {
				return _y(e) && e.kty === "oct" && typeof e.k == "string";
			}(t) && d2(e, t, n)) return;
			throw TypeError("JSON Web Key for symmetric algorithms must have JWK \"kty\" (Key Type) equal to \"oct\" and the JWK \"k\" (Key Value) present");
		}
		if (!fy(t)) throw TypeError(dy(e, t, ...py, "Uint8Array", r ? "JSON Web Key" : null));
		if (t.type !== "secret") throw TypeError(`${u2(t)} instances for symmetric algorithms must be of type "secret"`);
	}
}, p2 = (e, t, n, r) => {
	if (r && _y(t)) switch (n) {
		case "sign":
			if (e2(t) && d2(e, t, n)) return;
			throw TypeError("JSON Web Key for this operation be a private JWK");
		case "verify":
			if (t2(t) && d2(e, t, n)) return;
			throw TypeError("JSON Web Key for this operation be a public JWK");
	}
	if (!fy(t)) throw TypeError(dy(e, t, ...py, r ? "JSON Web Key" : null));
	if (t.type === "secret") throw TypeError(`${u2(t)} instances for asymmetric algorithms must not be of type "secret"`);
	if (n === "sign" && t.type === "public") throw TypeError(`${u2(t)} instances for asymmetric algorithm signing must be of type "private"`);
	if (n === "decrypt" && t.type === "public") throw TypeError(`${u2(t)} instances for asymmetric algorithm decryption must be of type "private"`);
	if (t.algorithm && n === "verify" && t.type === "private") throw TypeError(`${u2(t)} instances for asymmetric algorithm verifying must be of type "public"`);
	if (t.algorithm && n === "encrypt" && t.type === "private") throw TypeError(`${u2(t)} instances for asymmetric algorithm encryption must be of type "public"`);
};
function m2(e, t, n, r) {
	t.startsWith("HS") || t === "dir" || t.startsWith("PBES2") || /^A\d{3}(?:GCM)?KW$/.test(t) ? f2(t, n, r, e) : p2(t, n, r, e);
}
m2.bind(void 0, !1);
var h2 = m2.bind(void 0, !0);
function g2(e, t, n, r, i) {
	if (i.crit !== void 0 && r?.crit === void 0) throw new e("\"crit\" (Critical) Header Parameter MUST be integrity protected");
	if (!r || r.crit === void 0) return /* @__PURE__ */ new Set();
	if (!Array.isArray(r.crit) || r.crit.length === 0 || r.crit.some((e) => typeof e != "string" || e.length === 0)) throw new e("\"crit\" (Critical) Header Parameter MUST be an array of non-empty strings when present");
	let a;
	a = n === void 0 ? t : new Map([...Object.entries(n), ...t.entries()]);
	for (let t of r.crit) {
		if (!a.has(t)) throw new dv(`Extension Header Parameter "${t}" is not recognized`);
		if (i[t] === void 0) throw new e(`Extension Header Parameter "${t}" is missing`);
		if (a.get(t) && r[t] === void 0) throw new e(`Extension Header Parameter "${t}" MUST be integrity protected`);
	}
	return new Set(r.crit);
}
var _2 = (e, t) => {
	if (t !== void 0 && (!Array.isArray(t) || t.some((e) => typeof e != "string"))) throw TypeError(`"${e}" option must be an array of strings`);
	if (t) return new Set(t);
}, e4 = async (e) => {
	if (e instanceof Uint8Array) return {
		kty: "oct",
		k: iv(e)
	};
	if (!g0(e)) throw TypeError(uy(e, ...py, "Uint8Array"));
	if (!e.extractable) throw TypeError("non-extractable CryptoKey cannot be exported as a JWK");
	let { ext: t, key_ops: n, alg: r, use: i, ...a } = await h0.subtle.exportKey("jwk", e);
	return a;
};
async function t4(e) {
	return e4(e);
}
function n4(e, t) {
	let n = `SHA-${e.slice(-3)}`;
	switch (e) {
		case "HS256":
		case "HS384":
		case "HS512": return {
			hash: n,
			name: "HMAC"
		};
		case "PS256":
		case "PS384":
		case "PS512": return {
			hash: n,
			name: "RSA-PSS",
			saltLength: e.slice(-3) >> 3
		};
		case "RS256":
		case "RS384":
		case "RS512": return {
			hash: n,
			name: "RSASSA-PKCS1-v1_5"
		};
		case "ES256":
		case "ES384":
		case "ES512": return {
			hash: n,
			name: "ECDSA",
			namedCurve: t.namedCurve
		};
		case "Ed25519": return { name: "Ed25519" };
		case "EdDSA": return { name: t.name };
		default: throw new dv(`alg ${e} is not supported either by JOSE or your javascript runtime`);
	}
}
async function r4(e, t, n) {
	if (n === "sign" && (t = await c2.normalizePrivateKey(t, e)), n === "verify" && (t = await c2.normalizePublicKey(t, e)), g0(t)) return cy(t, e, n), t;
	if (t instanceof Uint8Array) {
		if (!e.startsWith("HS")) throw TypeError(uy(t, ...py));
		return h0.subtle.importKey("raw", t, {
			hash: `SHA-${e.slice(-3)}`,
			name: "HMAC"
		}, !1, [n]);
	}
	throw TypeError(uy(t, ...py, "Uint8Array", "JSON Web Key"));
}
var i4 = async (e, t, n, r) => {
	let i = await r4(e, t, "verify");
	gy(e, i);
	let a = n4(e, i.algorithm);
	try {
		return await h0.subtle.verify(a, i, n, r);
	} catch {
		return !1;
	}
};
async function a4(e, t, n) {
	if (!hy(e)) throw new mv("Flattened JWS must be an object");
	if (e.protected === void 0 && e.header === void 0) throw new mv("Flattened JWS must have either of the \"protected\" or \"header\" members");
	if (e.protected !== void 0 && typeof e.protected != "string") throw new mv("JWS Protected Header incorrect type");
	if (e.payload === void 0) throw new mv("JWS Payload missing");
	if (typeof e.signature != "string") throw new mv("JWS Signature missing or incorrect type");
	if (e.header !== void 0 && !hy(e.header)) throw new mv("JWS Unprotected Header incorrect type");
	let r = {};
	if (e.protected) try {
		let t = ov(e.protected);
		r = JSON.parse(tv.decode(t));
	} catch {
		throw new mv("JWS Protected Header is invalid");
	}
	if (!my(r, e.header)) throw new mv("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
	let i = {
		...r,
		...e.header
	}, a = g2(mv, /* @__PURE__ */ new Map([["b64", !0]]), n?.crit, r, i), o = !0;
	if (a.has("b64") && typeof (o = r.b64) != "boolean") throw new mv("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
	let { alg: s } = i;
	if (typeof s != "string" || !s) throw new mv("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
	let c = n && _2("algorithms", n.algorithms);
	if (c && !c.has(s)) throw new uv("\"alg\" (Algorithm) Header Parameter value not allowed");
	if (o) {
		if (typeof e.payload != "string") throw new mv("JWS Payload must be a string");
	} else if (typeof e.payload != "string" && !(e.payload instanceof Uint8Array)) throw new mv("JWS Payload must be a string or an Uint8Array instance");
	let l = !1;
	typeof t == "function" ? (t = await t(r, e), l = !0, h2(s, t, "verify"), _y(t) && (t = await l2(t, s))) : h2(s, t, "verify");
	let u = nv(ev.encode(e.protected ?? ""), ev.encode("."), typeof e.payload == "string" ? ev.encode(e.payload) : e.payload), d, f;
	try {
		d = ov(e.signature);
	} catch {
		throw new mv("Failed to base64url decode the signature");
	}
	if (!await i4(s, t, d, u)) throw new ry();
	if (o) try {
		f = ov(e.payload);
	} catch {
		throw new mv("Failed to base64url decode the payload");
	}
	else f = typeof e.payload == "string" ? ev.encode(e.payload) : e.payload;
	let p = { payload: f };
	return e.protected !== void 0 && (p.protectedHeader = r), e.header !== void 0 && (p.unprotectedHeader = e.header), l ? {
		...p,
		key: t
	} : p;
}
async function o4(e, t, n) {
	if (e instanceof Uint8Array && (e = tv.decode(e)), typeof e != "string") throw new mv("Compact JWS must be a string or Uint8Array");
	let { 0: r, 1: i, 2: a, length: o } = e.split(".");
	if (o !== 3) throw new mv("Invalid Compact JWS");
	let s = await a4({
		payload: i,
		protected: r,
		signature: a
	}, t, n), c = {
		payload: s.payload,
		protectedHeader: s.protectedHeader
	};
	return typeof t == "function" ? {
		...c,
		key: s.key
	} : c;
}
var s4 = (e) => Math.floor(e.getTime() / 1e3), c4 = 60, l4 = 3600, u4 = l4 * 24, d4 = u4 * 7, f4 = u4 * 365.25, p4 = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i, m4 = (e) => {
	let t = p4.exec(e);
	if (!t || t[4] && t[1]) throw TypeError("Invalid time period format");
	let n = parseFloat(t[2]), r = t[3].toLowerCase(), i;
	switch (r) {
		case "sec":
		case "secs":
		case "second":
		case "seconds":
		case "s":
			i = Math.round(n);
			break;
		case "minute":
		case "minutes":
		case "min":
		case "mins":
		case "m":
			i = Math.round(n * c4);
			break;
		case "hour":
		case "hours":
		case "hr":
		case "hrs":
		case "h":
			i = Math.round(n * l4);
			break;
		case "day":
		case "days":
		case "d":
			i = Math.round(n * u4);
			break;
		case "week":
		case "weeks":
		case "w":
			i = Math.round(n * d4);
			break;
		default: i = Math.round(n * f4);
	}
	return t[1] === "-" || t[4] === "ago" ? -i : i;
}, h4 = (e) => e.toLowerCase().replace(/^application\//, ""), g4 = (e, t, n = {}) => {
	let r;
	try {
		r = JSON.parse(tv.decode(t));
	} catch {}
	if (!hy(r)) throw new hv("JWT Claims Set must be a top-level JSON object");
	let { typ: i } = n;
	if (i && (typeof e.typ != "string" || h4(e.typ) !== h4(i))) throw new cv("unexpected \"typ\" JWT header value", r, "typ", "check_failed");
	let { requiredClaims: a = [], issuer: o, subject: s, audience: c, maxTokenAge: l } = n, u = [...a], d;
	l !== void 0 && u.push("iat"), c !== void 0 && u.push("aud"), s !== void 0 && u.push("sub"), o !== void 0 && u.push("iss");
	for (let e of new Set(u.reverse())) if (!(e in r)) throw new cv(`missing required "${e}" claim`, r, e, "missing");
	if (o && !(Array.isArray(o) ? o : [o]).includes(r.iss)) throw new cv("unexpected \"iss\" claim value", r, "iss", "check_failed");
	if (s && r.sub !== s) throw new cv("unexpected \"sub\" claim value", r, "sub", "check_failed");
	if (c && !((e, t) => typeof e == "string" ? t.includes(e) : Array.isArray(e) ? t.some(Set.prototype.has.bind(new Set(e))) : !1)(r.aud, typeof c == "string" ? [c] : c)) throw new cv("unexpected \"aud\" claim value", r, "aud", "check_failed");
	switch (typeof n.clockTolerance) {
		case "string":
			d = m4(n.clockTolerance);
			break;
		case "number":
			d = n.clockTolerance;
			break;
		case "undefined":
			d = 0;
			break;
		default: throw TypeError("Invalid clockTolerance option type");
	}
	let { currentDate: f } = n, p = s4(f || /* @__PURE__ */ new Date());
	if ((r.iat !== void 0 || l) && typeof r.iat != "number") throw new cv("\"iat\" claim must be a number", r, "iat", "invalid");
	if (r.nbf !== void 0) {
		if (typeof r.nbf != "number") throw new cv("\"nbf\" claim must be a number", r, "nbf", "invalid");
		if (r.nbf > p + d) throw new cv("\"nbf\" claim timestamp check failed", r, "nbf", "check_failed");
	}
	if (r.exp !== void 0) {
		if (typeof r.exp != "number") throw new cv("\"exp\" claim must be a number", r, "exp", "invalid");
		if (r.exp <= p - d) throw new lv("\"exp\" claim timestamp check failed", r, "exp", "check_failed");
	}
	if (l) {
		let e = p - r.iat, t = typeof l == "number" ? l : m4(l);
		if (e - d > t) throw new lv("\"iat\" claim timestamp check failed (too far in the past)", r, "iat", "check_failed");
		if (e < 0 - d) throw new cv("\"iat\" claim timestamp check failed (it should be in the past)", r, "iat", "check_failed");
	}
	return r;
};
async function _4(e, t, n) {
	let r = await o4(e, t, n);
	if (r.protectedHeader.crit?.includes("b64") && r.protectedHeader.b64 === !1) throw new hv("JWTs MUST NOT use unencoded payload");
	let i = {
		payload: g4(r.protectedHeader, r.payload, n),
		protectedHeader: r.protectedHeader
	};
	return typeof t == "function" ? {
		...i,
		key: r.key
	} : i;
}
var e3 = async (e, t, n) => {
	let r = await r4(e, t, "sign");
	gy(e, r);
	let i = await h0.subtle.sign(n4(e, r.algorithm), r, n);
	return new Uint8Array(i);
}, t3 = class {
	constructor(e) {
		if (!(e instanceof Uint8Array)) throw TypeError("payload must be an instance of Uint8Array");
		this._payload = e;
	}
	setProtectedHeader(e) {
		if (this._protectedHeader) throw TypeError("setProtectedHeader can only be called once");
		return this._protectedHeader = e, this;
	}
	setUnprotectedHeader(e) {
		if (this._unprotectedHeader) throw TypeError("setUnprotectedHeader can only be called once");
		return this._unprotectedHeader = e, this;
	}
	async sign(e, t) {
		if (!this._protectedHeader && !this._unprotectedHeader) throw new mv("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
		if (!my(this._protectedHeader, this._unprotectedHeader)) throw new mv("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
		let n = {
			...this._protectedHeader,
			...this._unprotectedHeader
		}, r = g2(mv, /* @__PURE__ */ new Map([["b64", !0]]), t?.crit, this._protectedHeader, n), i = !0;
		if (r.has("b64") && typeof (i = this._protectedHeader.b64) != "boolean") throw new mv("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
		let { alg: a } = n;
		if (typeof a != "string" || !a) throw new mv("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
		h2(a, e, "sign");
		let o = this._payload, s;
		i && (o = ev.encode(iv(o))), s = this._protectedHeader ? ev.encode(iv(JSON.stringify(this._protectedHeader))) : ev.encode("");
		let c = {
			signature: iv(await e3(a, e, nv(s, ev.encode("."), o))),
			payload: ""
		};
		return i && (c.payload = tv.decode(o)), this._unprotectedHeader && (c.header = this._unprotectedHeader), this._protectedHeader && (c.protected = tv.decode(s)), c;
	}
}, n3 = class {
	constructor(e) {
		this._flattened = new t3(e);
	}
	setProtectedHeader(e) {
		return this._flattened.setProtectedHeader(e), this;
	}
	async sign(e, t) {
		let n = await this._flattened.sign(e, t);
		if (n.payload === void 0) throw TypeError("use the flattened module for creating JWS with b64: false");
		return `${n.protected}.${n.payload}.${n.signature}`;
	}
};
function r3(e, t) {
	if (!Number.isFinite(t)) throw TypeError(`Invalid ${e} input`);
	return t;
}
var i3 = class {
	constructor(e = {}) {
		if (!hy(e)) throw TypeError("JWT Claims Set MUST be an object");
		this._payload = e;
	}
	setIssuer(e) {
		return this._payload = {
			...this._payload,
			iss: e
		}, this;
	}
	setSubject(e) {
		return this._payload = {
			...this._payload,
			sub: e
		}, this;
	}
	setAudience(e) {
		return this._payload = {
			...this._payload,
			aud: e
		}, this;
	}
	setJti(e) {
		return this._payload = {
			...this._payload,
			jti: e
		}, this;
	}
	setNotBefore(e) {
		return this._payload = typeof e == "number" ? {
			...this._payload,
			nbf: r3("setNotBefore", e)
		} : e instanceof Date ? {
			...this._payload,
			nbf: r3("setNotBefore", s4(e))
		} : {
			...this._payload,
			nbf: s4(/* @__PURE__ */ new Date()) + m4(e)
		}, this;
	}
	setExpirationTime(e) {
		return this._payload = typeof e == "number" ? {
			...this._payload,
			exp: r3("setExpirationTime", e)
		} : e instanceof Date ? {
			...this._payload,
			exp: r3("setExpirationTime", s4(e))
		} : {
			...this._payload,
			exp: s4(/* @__PURE__ */ new Date()) + m4(e)
		}, this;
	}
	setIssuedAt(e) {
		return this._payload = e === void 0 ? {
			...this._payload,
			iat: s4(/* @__PURE__ */ new Date())
		} : e instanceof Date ? {
			...this._payload,
			iat: r3("setIssuedAt", s4(e))
		} : typeof e == "string" ? {
			...this._payload,
			iat: r3("setIssuedAt", s4(/* @__PURE__ */ new Date()) + m4(e))
		} : {
			...this._payload,
			iat: r3("setIssuedAt", e)
		}, this;
	}
}, a3 = class extends i3 {
	setProtectedHeader(e) {
		return this._protectedHeader = e, this;
	}
	async sign(e, t) {
		let n = new n3(ev.encode(JSON.stringify(this._payload)));
		if (n.setProtectedHeader(this._protectedHeader), Array.isArray(this._protectedHeader?.crit) && this._protectedHeader.crit.includes("b64") && this._protectedHeader.b64 === !1) throw new hv("JWTs MUST NOT use unencoded payload");
		return n.sign(e, t);
	}
}, o3 = (e, t) => {
	if (typeof e != "string" || !e) throw new gv(`${t} missing or invalid`);
};
async function s3(e, t) {
	if (!hy(e)) throw TypeError("JWK must be an object");
	if ((t ??= "sha256") !== "sha256" && t !== "sha384" && t !== "sha512") throw TypeError("digestAlgorithm must one of \"sha256\", \"sha384\", or \"sha512\"");
	let n;
	switch (e.kty) {
		case "EC":
			o3(e.crv, "\"crv\" (Curve) Parameter"), o3(e.x, "\"x\" (X Coordinate) Parameter"), o3(e.y, "\"y\" (Y Coordinate) Parameter"), n = {
				crv: e.crv,
				kty: e.kty,
				x: e.x,
				y: e.y
			};
			break;
		case "OKP":
			o3(e.crv, "\"crv\" (Subtype of Key Pair) Parameter"), o3(e.x, "\"x\" (Public Key) Parameter"), n = {
				crv: e.crv,
				kty: e.kty,
				x: e.x
			};
			break;
		case "RSA":
			o3(e.e, "\"e\" (Exponent) Parameter"), o3(e.n, "\"n\" (Modulus) Parameter"), n = {
				e: e.e,
				kty: e.kty,
				n: e.n
			};
			break;
		case "oct":
			o3(e.k, "\"k\" (Key Value) Parameter"), n = {
				k: e.k,
				kty: e.kty
			};
			break;
		default: throw new dv("\"kty\" (Key Type) Parameter missing or unsupported");
	}
	let r = ev.encode(JSON.stringify(n));
	return iv(await _0(t, r));
}
function c3(e) {
	return hy(e);
}
function l3(e) {
	return typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
var u3 = class {
	constructor(e) {
		if (this._cached = /* @__PURE__ */ new WeakMap(), !(e && typeof e == "object" && Array.isArray(e.keys) && e.keys.every(c3))) throw new _v("JSON Web Key Set malformed");
		this._jwks = l3(e);
	}
	async getKey(e, t) {
		let { alg: n, kid: r } = {
			...e,
			...t?.header
		}, i = function(e) {
			switch (typeof e == "string" && e.slice(0, 2)) {
				case "RS":
				case "PS": return "RSA";
				case "ES": return "EC";
				case "Ed": return "OKP";
				default: throw new dv("Unsupported \"alg\" value for a JSON Web Key Set");
			}
		}(n), a = this._jwks.keys.filter((e) => {
			let t = i === e.kty;
			if (t && typeof r == "string" && (t = r === e.kid), t && typeof e.alg == "string" && (t = n === e.alg), t && typeof e.use == "string" && (t = e.use === "sig"), t && Array.isArray(e.key_ops) && (t = e.key_ops.includes("verify")), t) switch (n) {
				case "ES256":
					t = e.crv === "P-256";
					break;
				case "ES256K":
					t = e.crv === "secp256k1";
					break;
				case "ES384":
					t = e.crv === "P-384";
					break;
				case "ES512":
					t = e.crv === "P-521";
					break;
				case "Ed25519":
					t = e.crv === "Ed25519";
					break;
				case "EdDSA": t = e.crv === "Ed25519" || e.crv === "Ed448";
			}
			return t;
		}), { 0: o, length: s } = a;
		if (s === 0) throw new ey();
		if (s !== 1) {
			let e = new ty(), { _cached: t } = this;
			throw e[Symbol.asyncIterator] = async function* () {
				for (let e of a) try {
					yield await d3(t, e, n);
				} catch {}
			}, e;
		}
		return d3(this._cached, o, n);
	}
};
async function d3(e, t, n) {
	let r = e.get(t) || e.set(t, {}).get(t);
	if (r[n] === void 0) {
		let e = await l2({
			...t,
			ext: !0
		}, n);
		if (e instanceof Uint8Array || e.type !== "public") throw new _v("JSON Web Key Set members must be public keys");
		r[n] = e;
	}
	return r[n];
}
function f3(e) {
	let t = new u3(e), n = async (e, n) => t.getKey(e, n);
	return Object.defineProperties(n, { jwks: {
		value: () => l3(t._jwks),
		enumerable: !0,
		configurable: !1,
		writable: !1
	} }), n;
}
var p3 = async (e, t, n) => {
	let r, i, a = !1;
	typeof AbortController == "function" && (r = new AbortController(), i = setTimeout(() => {
		a = !0, r.abort();
	}, t));
	let o = await fetch(e.href, {
		signal: r ? r.signal : void 0,
		redirect: "manual",
		headers: n.headers
	}).catch((e) => {
		throw a ? new ny() : e;
	});
	if (i !== void 0 && clearTimeout(i), o.status !== 200) throw new sv("Expected 200 OK from the JSON Web Key Set HTTP response");
	try {
		return await o.json();
	} catch {
		throw new sv("Failed to parse the JSON Web Key Set HTTP response as JSON");
	}
}, m3;
typeof navigator < "u" && navigator.userAgent?.startsWith?.("Mozilla/5.0 ") || (m3 = "jose/v5.10.0");
var h3 = Symbol(), g3 = class {
	constructor(e, t) {
		if (!(e instanceof URL)) throw TypeError("url must be an instance of URL");
		this._url = new URL(e.href), this._options = {
			agent: t?.agent,
			headers: t?.headers
		}, this._timeoutDuration = typeof t?.timeoutDuration == "number" ? t?.timeoutDuration : 5e3, this._cooldownDuration = typeof t?.cooldownDuration == "number" ? t?.cooldownDuration : 3e4, this._cacheMaxAge = typeof t?.cacheMaxAge == "number" ? t?.cacheMaxAge : 6e5, t?.[h3] !== void 0 && (this._cache = t?.[h3], function(e, t) {
			return !(typeof e != "object" || !e || !("uat" in e) || typeof e.uat != "number" || Date.now() - e.uat >= t || !("jwks" in e) || !hy(e.jwks) || !Array.isArray(e.jwks.keys) || !Array.prototype.every.call(e.jwks.keys, hy));
		}(t?.[h3], this._cacheMaxAge) && (this._jwksTimestamp = this._cache.uat, this._local = f3(this._cache.jwks)));
	}
	coolingDown() {
		return typeof this._jwksTimestamp == "number" && Date.now() < this._jwksTimestamp + this._cooldownDuration;
	}
	fresh() {
		return typeof this._jwksTimestamp == "number" && Date.now() < this._jwksTimestamp + this._cacheMaxAge;
	}
	async getKey(e, t) {
		this._local && this.fresh() || await this.reload();
		try {
			return await this._local(e, t);
		} catch (n) {
			if (n instanceof ey && this.coolingDown() === !1) return await this.reload(), this._local(e, t);
			throw n;
		}
	}
	async reload() {
		this._pendingFetch && (typeof WebSocketPair < "u" || typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel") && (this._pendingFetch = void 0);
		let e = new Headers(this._options.headers);
		m3 && !e.has("User-Agent") && (e.set("User-Agent", m3), this._options.headers = Object.fromEntries(e.entries())), this._pendingFetch ||= p3(this._url, this._timeoutDuration, this._options).then((e) => {
			this._local = f3(e), this._cache && (this._cache.uat = Date.now(), this._cache.jwks = e), this._jwksTimestamp = Date.now(), this._pendingFetch = void 0;
		}).catch((e) => {
			throw this._pendingFetch = void 0, e;
		}), await this._pendingFetch;
	}
};
function _3(e, t) {
	let n = new g3(e, t), r = async (e, t) => n.getKey(e, t);
	return Object.defineProperties(r, {
		coolingDown: {
			get: () => n.coolingDown(),
			enumerable: !0,
			configurable: !1
		},
		fresh: {
			get: () => n.fresh(),
			enumerable: !0,
			configurable: !1
		},
		reload: {
			value: () => n.reload(),
			enumerable: !0,
			configurable: !1,
			writable: !1
		},
		reloading: {
			get: () => !!n._pendingFetch,
			enumerable: !0,
			configurable: !1
		},
		jwks: {
			value: () => n._local?.jwks(),
			enumerable: !0,
			configurable: !1,
			writable: !1
		}
	}), r;
}
var e6 = ov;
function t6(e) {
	if (typeof e != "string") throw new hv("JWTs must use Compact JWS serialization, JWT must be a string");
	let { 1: t, length: n } = e.split("."), r, i;
	if (n === 5) throw new hv("Only JWTs using Compact JWS serialization can be decoded");
	if (n !== 3) throw new hv("Invalid JWT");
	if (!t) throw new hv("JWTs must contain a payload");
	try {
		r = e6(t);
	} catch {
		throw new hv("Failed to base64url decode the payload");
	}
	try {
		i = JSON.parse(tv.decode(r));
	} catch {
		throw new hv("Failed to parse the decoded payload as JSON");
	}
	if (!hy(i)) throw new hv("Invalid JWT Claims Set");
	return i;
}
function n6(e) {
	let t = e?.modulusLength ?? 2048;
	if (typeof t != "number" || t < 2048) throw new dv("Invalid or unsupported modulusLength option provided, 2048 bits or larger keys must be used");
	return t;
}
async function r6(e, t) {
	let n, r;
	switch (e) {
		case "PS256":
		case "PS384":
		case "PS512":
			n = {
				name: "RSA-PSS",
				hash: `SHA-${e.slice(-3)}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: n6(t)
			}, r = ["sign", "verify"];
			break;
		case "RS256":
		case "RS384":
		case "RS512":
			n = {
				name: "RSASSA-PKCS1-v1_5",
				hash: `SHA-${e.slice(-3)}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: n6(t)
			}, r = ["sign", "verify"];
			break;
		case "RSA-OAEP":
		case "RSA-OAEP-256":
		case "RSA-OAEP-384":
		case "RSA-OAEP-512":
			n = {
				name: "RSA-OAEP",
				hash: `SHA-${parseInt(e.slice(-3), 10) || 1}`,
				publicExponent: new Uint8Array([
					1,
					0,
					1
				]),
				modulusLength: n6(t)
			}, r = [
				"decrypt",
				"unwrapKey",
				"encrypt",
				"wrapKey"
			];
			break;
		case "ES256":
			n = {
				name: "ECDSA",
				namedCurve: "P-256"
			}, r = ["sign", "verify"];
			break;
		case "ES384":
			n = {
				name: "ECDSA",
				namedCurve: "P-384"
			}, r = ["sign", "verify"];
			break;
		case "ES512":
			n = {
				name: "ECDSA",
				namedCurve: "P-521"
			}, r = ["sign", "verify"];
			break;
		case "Ed25519":
			n = { name: "Ed25519" }, r = ["sign", "verify"];
			break;
		case "EdDSA": {
			r = ["sign", "verify"];
			let e = t?.crv ?? "Ed25519";
			switch (e) {
				case "Ed25519":
				case "Ed448":
					n = { name: e };
					break;
				default: throw new dv("Invalid or unsupported crv option provided");
			}
			break;
		}
		case "ECDH-ES":
		case "ECDH-ES+A128KW":
		case "ECDH-ES+A192KW":
		case "ECDH-ES+A256KW": {
			r = ["deriveKey", "deriveBits"];
			let e = t?.crv ?? "P-256";
			switch (e) {
				case "P-256":
				case "P-384":
				case "P-521":
					n = {
						name: "ECDH",
						namedCurve: e
					};
					break;
				case "X25519":
				case "X448":
					n = { name: e };
					break;
				default: throw new dv("Invalid or unsupported crv option provided, supported values are P-256, P-384, P-521, X25519, and X448");
			}
			break;
		}
		default: throw new dv("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
	}
	return h0.subtle.generateKey(n, t?.extractable ?? !1, r);
}
async function i6(e, t) {
	return r6(e, t);
}
var a6 = async (e, t) => {
	let n = {
		...t,
		grant_types: ["authorization_code", "refresh_token"],
		token_endpoint_auth_method: "none",
		application_type: "web",
		subject_type: "public"
	};
	return fetch(e, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(n)
	});
}, o6 = async (e, t, n) => {
	let r = new URL(t), i = r.origin + r.pathname + r.search, a = new URL(e).origin, o = await fetch(`${a}/.well-known/openid-configuration`).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	}), s = o.issuer, c = (e) => e.endsWith("/") ? e.slice(0, -1) : e;
	if (c(e) !== c(s)) throw Error("RFC 9207 - iss !== idp - " + s + " !== " + e);
	sessionStorage.setItem("idp", s), sessionStorage.setItem("token_endpoint", o.token_endpoint), sessionStorage.setItem("jwks_uri", o.jwks_uri);
	let l = n?.client_id;
	l ||= (await a6(o.registration_endpoint, n ?? { redirect_uris: [i] }).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	})).client_id;
	try {
		new URL(l);
	} catch {
		sessionStorage.setItem("client_id", l);
	}
	let { pkce_code_verifier: u, pkce_code_challenge: d } = await s6();
	sessionStorage.setItem("pkce_code_verifier", u);
	let f = window.crypto.randomUUID();
	sessionStorage.setItem("csrf_token", f);
	let p = o.authorization_endpoint + `?response_type=code&redirect_uri=${encodeURIComponent(i)}&scope=openid offline_access webid&client_id=${encodeURIComponent(l)}&code_challenge_method=S256&code_challenge=${d}&state=${f}&prompt=consent`;
	window.location.href = p;
}, s6 = async () => {
	let e = window.crypto.randomUUID() + "-" + window.crypto.randomUUID(), t = new Uint8Array(await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
	return {
		pkce_code_verifier: e,
		pkce_code_challenge: btoa(String.fromCharCode(...t)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
	};
}, c6 = async (e, t) => {
	let n = new URL(window.location.href), r = n.searchParams.get("code");
	if (r === null) return { clientDetails: e };
	let i = sessionStorage.getItem("idp");
	if (i === null || n.searchParams.get("iss") !== i) throw Error("RFC 9207 - iss !== idp - " + n.searchParams.get("iss") + " !== " + i);
	if (n.searchParams.get("state") !== sessionStorage.getItem("csrf_token")) throw Error("RFC 6749 - state !== csrf_token - " + n.searchParams.get("state") + " !== " + sessionStorage.getItem("csrf_token"));
	n.searchParams.delete("iss"), n.searchParams.delete("state"), n.searchParams.delete("code"), window.history.pushState({}, document.title, n.toString());
	let a = sessionStorage.getItem("pkce_code_verifier");
	if (a === null) throw Error("Access Token Request preparation - Could not find in sessionStorage: pkce_code_verifier");
	let o = e?.client_id || sessionStorage.getItem("client_id");
	if (!o) throw Error("Access Token Request preparation - Could not find in sessionStorage: client_id (dynamic registration)");
	let s = sessionStorage.getItem("token_endpoint");
	if (s === null) throw Error("Access Token Request preparation - Could not find in sessionStorage: token_endpoint");
	let c = await i6("ES256"), l = await l6(r, a, n.toString(), o, s, c).then((e) => {
		if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
		return e.json();
	}), u = l.access_token, d = sessionStorage.getItem("jwks_uri");
	if (d === null) throw Error("Access Token validation preparation - Could not find in sessionStorage: jwks_uri");
	let { payload: f } = await _4(u, _3(new URL(d)), {
		issuer: i,
		audience: "solid"
	}), p = await s3(await t4(c.publicKey));
	if (f.cnf.jkt !== p) throw Error("Access Token validation failed on `jkt`: jkt !== DPoP thumbprint - " + f.cnf.jkt + " !== " + p);
	if (f.client_id !== o) throw Error("Access Token validation failed on `client_id`: JWT payload !== client_id - " + f.client_id + " !== " + o);
	let m = {
		...l,
		dpop_key_pair: c
	}, h = {
		idp: i,
		jwks_uri: d,
		token_endpoint: s
	};
	return e ||= { redirect_uris: [n.toString()] }, e.client_id = o, t && (await t.init(), await Promise.all([
		t.setItem("idp", i),
		t.setItem("jwks_uri", d),
		t.setItem("token_endpoint", s),
		t.setItem("client_id", o),
		t.setItem("dpop_keypair", c),
		t.setItem("refresh_token", l.refresh_token)
	]), t.close()), sessionStorage.removeItem("csrf_token"), sessionStorage.removeItem("pkce_code_verifier"), sessionStorage.removeItem("idp"), sessionStorage.removeItem("jwks_uri"), sessionStorage.removeItem("token_endpoint"), sessionStorage.removeItem("client_id"), {
		clientDetails: e,
		idpDetails: h,
		tokenDetails: m
	};
}, l6 = async (e, t, n, r, i, a) => {
	let o = await t4(a.publicKey);
	o.alg = "ES256";
	let s = await new a3({
		htu: i,
		htm: "POST"
	}).setIssuedAt().setJti(window.crypto.randomUUID()).setProtectedHeader({
		alg: "ES256",
		typ: "dpop+jwt",
		jwk: o
	}).sign(a.privateKey);
	return fetch(i, {
		method: "POST",
		headers: {
			dpop: s,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body: new URLSearchParams({
			grant_type: "authorization_code",
			code: e,
			code_verifier: t,
			redirect_uri: n,
			client_id: r
		})
	});
}, u6 = async (e) => {
	try {
		await e.init();
		let t = await e.getItem("client_id"), n = await e.getItem("token_endpoint"), r = await e.getItem("dpop_keypair"), i = await e.getItem("refresh_token");
		if (t === null || n === null || r === null || i === null) throw Error("Could not refresh tokens: details missing from database.");
		let a = await d6(i, t, n, r).then((e) => {
			if (!e.ok) throw Error(`HTTP error! Status: ${e.status}`);
			return e.json();
		}), o = a.access_token, s = await e.getItem("idp");
		if (s === null) throw Error("Access Token validation preparation - Could not find in sessionDatabase: idp");
		let c = await e.getItem("jwks_uri");
		if (c === null) throw Error("Access Token validation preparation - Could not find in sessionDatabase: jwks_uri");
		let { payload: l } = await _4(o, _3(new URL(c)), {
			issuer: s,
			audience: "solid"
		}), u = await s3(await t4(r.publicKey));
		if (l.cnf.jkt !== u) throw Error("Access Token validation failed on `jkt`: jkt !== DPoP thumbprint - " + l.cnf.jkt + " !== " + u);
		if (l.client_id !== t) throw Error("Access Token validation failed on `client_id`: JWT payload !== client_id - " + l.client_id + " !== " + t);
		return await e.setItem("refresh_token", a.refresh_token), {
			...a,
			dpop_key_pair: r
		};
	} finally {
		e.close();
	}
}, d6 = async (e, t, n, r) => {
	let i = await t4(r.publicKey);
	i.alg = "ES256";
	let a = await new a3({
		htu: n,
		htm: "POST"
	}).setIssuedAt().setJti(self.crypto.randomUUID()).setProtectedHeader({
		alg: "ES256",
		typ: "dpop+jwt",
		jwk: i
	}).sign(r.privateKey);
	return fetch(n, {
		method: "POST",
		headers: {
			dpop: a,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body: new URLSearchParams({
			grant_type: "refresh_token",
			refresh_token: e,
			client_id: t
		})
	});
}, f6;
{
	let e = f6 ||= {};
	e.STATE_CHANGE = "sessionStateChange", e.EXPIRATION_WARNING = "sessionExpirationWarning", e.EXPIRATION = "sessionExpiration";
}
var p6 = class extends EventTarget {
	isActive_ = !1;
	exp_;
	webId_ = void 0;
	currentAth_ = void 0;
	information;
	database;
	refreshPromise;
	resolveRefresh;
	rejectRefresh;
	constructor(e, t) {
		super(), this.authFetch = this.authFetch.bind(this), this.information = { clientDetails: e }, this.database = t?.database, t?.onSessionStateChange && this.addEventListener(f6.STATE_CHANGE, (e) => t.onSessionStateChange?.(e)), t?.onSessionExpirationWarning && this.addEventListener(f6.EXPIRATION_WARNING, (e) => t?.onSessionExpirationWarning?.(e)), t?.onSessionExpiration && this.addEventListener(f6.EXPIRATION, (e) => t?.onSessionExpiration?.(e));
	}
	async login(e, t) {
		await o6(e, t, this.information.clientDetails);
	}
	async handleRedirectFromLogin() {
		let e = await c6(this.information.clientDetails, this.database);
		e.tokenDetails && (this.information.clientDetails = e.clientDetails, this.information.idpDetails = e.idpDetails, await this.setTokenDetails(e.tokenDetails), this.dispatchStateChangeEvent());
	}
	async restore() {
		if (!this.database) throw Error("Could not refresh tokens: missing database. Provide database in sessionOption.");
		if (this.refreshPromise) return this.refreshPromise;
		this.refreshPromise = new Promise((e, t) => {
			this.resolveRefresh = e, this.rejectRefresh = t;
		});
		let e = this.isActive;
		return u6(this.database).then((e) => this.setTokenDetails(e)).then(() => this.resolveRefresh()).catch((e) => {
			this.isActive ? (this.rejectRefresh(Error(e || "Token refresh failed")), this.isExpired() ? this.dispatchExpirationEvent() : this.dispatchExpirationWarningEvent()) : this.rejectRefresh(/* @__PURE__ */ Error("No session to restore."));
		}).finally(() => {
			this.clearRefreshPromise(), e !== this.isActive && this.dispatchStateChangeEvent();
		}), this.refreshPromise;
	}
	async logout() {
		this.isActive_ = !1, this.exp_ = void 0, this.webId_ = void 0, this.currentAth_ = void 0, this.information.idpDetails = void 0, this.information.tokenDetails = void 0, this.refreshPromise && this.rejectRefresh && (this.rejectRefresh(/* @__PURE__ */ Error("Logout during token refresh.")), this.clearRefreshPromise()), this.database && (await this.database.init(), await this.database.clear(), this.database.close()), this.dispatchStateChangeEvent();
	}
	async authFetch(e, t, n) {
		if (!this.isActive) return fetch(e, t);
		let r, i, a;
		e instanceof Request ? (r = new URL(e.url), i = t?.method || e?.method || "GET", a = new Headers(e.headers)) : (t ||= {}, r = new URL(e.toString()), i = t.method || "GET", a = t.headers ? new Headers(t.headers) : new Headers()), await this._renewTokensIfExpired(), n ??= {
			htu: `${r.origin}${r.pathname}`,
			htm: i.toUpperCase()
		};
		let o = await this._createSignedDPoPToken(n);
		return a.set("dpop", o), a.set("authorization", `DPoP ${this.information.tokenDetails.access_token}`), e instanceof Request ? fetch(new Request(e, {
			...t,
			headers: a
		})) : fetch(r, {
			...t,
			headers: a
		});
	}
	async setTokenDetails(e) {
		this.information.tokenDetails = e, await this._updateSessionDetailsFromToken(e.access_token);
	}
	clearRefreshPromise() {
		this.refreshPromise = void 0, this.resolveRefresh = void 0, this.rejectRefresh = void 0;
	}
	get isActive() {
		return this.isActive_;
	}
	get webId() {
		return this.webId_;
	}
	isExpired() {
		return !this.exp_ || this._isTokenExpired(this.exp_);
	}
	getExpiresIn() {
		return this.exp_ ? this._getTokenTTL(this.exp_) : -1;
	}
	getTokenDetails() {
		return this.information.tokenDetails;
	}
	async _renewTokensIfExpired() {
		this.isExpired() && (this.refreshPromise ? await this.refreshPromise : await this.restore());
	}
	async _computeAth(e) {
		let t = new TextEncoder().encode(e), n = await crypto.subtle.digest("SHA-256", t), r = Array.from(new Uint8Array(n));
		return btoa(String.fromCharCode(...r)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	}
	async _createSignedDPoPToken(e) {
		if (!this.information.tokenDetails || !this.currentAth_) throw Error("Session not established.");
		e.ath = this.currentAth_;
		let t = await t4(this.information.tokenDetails.dpop_key_pair.publicKey);
		return new a3(e).setIssuedAt().setJti(window.crypto.randomUUID()).setProtectedHeader({
			alg: "ES256",
			typ: "dpop+jwt",
			jwk: t
		}).sign(this.information.tokenDetails.dpop_key_pair.privateKey);
	}
	async _updateSessionDetailsFromToken(e) {
		if (!e) await this.logout();
		else try {
			let t = t6(e), n = t.webid;
			if (!n) throw Error("Missing webid claim in access token");
			let r = t.exp;
			if (!r) throw Error("Missing exp claim in access token");
			this.currentAth_ = await this._computeAth(e), this.webId_ = n, this.exp_ = r, this.isActive_ = !0;
		} catch {
			await this.logout();
		}
	}
	_isTokenExpired(e, t = 0) {
		return typeof e != "number" || isNaN(e) ? !0 : this._getTokenTTL(e, t) < 0;
	}
	_getTokenTTL(e, t = 0) {
		return e - (Math.floor(Date.now() / 1e3) + t);
	}
	dispatchStateChangeEvent() {
		this.dispatchEvent(new CustomEvent(f6.STATE_CHANGE, { detail: {
			isActive: this.isActive,
			webId: this.webId
		} }));
	}
	dispatchExpirationWarningEvent() {
		this.dispatchEvent(new CustomEvent(f6.EXPIRATION_WARNING, { detail: { expires_in: this.getExpiresIn() } }));
	}
	dispatchExpirationEvent() {
		this.dispatchEvent(new CustomEvent(f6.EXPIRATION));
	}
}, 
// node_modules/solid-logic/dist/authSession/session.esm.js
m6 = class {
	constructor() {
		this.map = /* @__PURE__ */ new Map();
	}
	shouldPreserveExistingRefreshToken(e, t) {
		return e === "refresh_token" && (t == null || t === "") && this.map.has(e);
	}
	async init() {
		return this;
	}
	async setItem(e, t) {
		this.shouldPreserveExistingRefreshToken(e, t) || this.map.set(e, t);
	}
	async getItem(e) {
		return this.map.has(e) ? this.map.get(e) : null;
	}
	async deleteItem(e) {
		this.map.delete(e);
	}
	async clear() {
		this.map.clear();
	}
	close() {}
}, h6 = class {
	constructor() {
		this.db = null, this.dbName = "soidc", this.storeName = "session", this.dbVersion = 1;
	}
	async shouldPreserveExistingRefreshToken(e, t) {
		if (e !== "refresh_token" || t != null && t !== "") return !1;
		let n = await this.getItem(e);
		return n != null && n !== "";
	}
	async init() {
		if (this.db) return this;
		if (typeof indexedDB > "u") throw Error("IndexedDB is not available in this environment");
		return await new Promise((e, t) => {
			let n = indexedDB.open(this.dbName, this.dbVersion);
			n.onerror = () => t(n.error), n.onsuccess = () => {
				this.db = n.result, e();
			}, n.onupgradeneeded = () => {
				let e = n.result;
				e.objectStoreNames.contains(this.storeName) || e.createObjectStore(this.storeName);
			};
		}), this;
	}
	async setItem(e, t) {
		await this.init(), await this.shouldPreserveExistingRefreshToken(e, t) || await this.withStore("readwrite", (n) => n.put(t, e));
	}
	async getItem(e) {
		return await this.init(), this.withStore("readonly", (t) => t.get(e));
	}
	async deleteItem(e) {
		await this.init(), await this.withStore("readwrite", (t) => t.delete(e));
	}
	async clear() {
		await this.init(), await this.withStore("readwrite", (e) => e.clear());
	}
	close() {
		this.db &&= (this.db.close(), null);
	}
	withStore(e, t) {
		return new Promise((n, r) => {
			if (!this.db) {
				r(/* @__PURE__ */ Error("Session database not initialized"));
				return;
			}
			let i = this.db.transaction(this.storeName, e), a = t(i.objectStore(this.storeName)), o = null;
			i.onerror = () => r(i.error ?? a.error), i.onabort = () => r(i.error ?? a.error ?? /* @__PURE__ */ Error("IndexedDB transaction aborted")), i.oncomplete = () => n(o), a.onerror = () => r(a.error), a.onsuccess = () => {
				o = a.result ?? null;
			};
		});
	}
}, g6 = function() {
	let e = m0, t = e.SessionCore ?? e.default?.SessionCore ?? e.default;
	return typeof t == "function" ? t : null;
}(), _6 = function() {
	if (typeof window < "u" && (() => {
		let e = window.location.hostname;
		return e === "localhost" || e === "127.0.0.1" || e.endsWith(".localhost");
	})()) return g6 ? new g6(void 0, { database: new h6() }) : new p0();
	try {
		return new p0();
	} catch (e) {
		console.warn("solid-logic: falling back to non-worker auth session:", e);
		try {
			return g6 ? new g6(void 0, { database: new h6() }) : new p0();
		} catch (e) {
			return console.warn("solid-logic: IndexedDB unavailable, using in-memory session database:", e), g6 ? new g6(void 0, { database: new m6() }) : new p0();
		}
	}
}();
// node_modules/solid-logic/dist/authSession/issuer.esm.js
async function eb(e) {
	try {
		let t = new URL(e), n = new URL("/.well-known/openid-configuration", t.origin), r = await fetch(n.toString(), { credentials: "include" });
		if (!r.ok) return null;
		let i = await r.json();
		return typeof i?.issuer != "string" || !i.issuer ? null : i.issuer.replace(/\/$/, "");
	} catch {
		return null;
	}
}
async function tb(e) {
	return await eb(e) || e;
}
// node_modules/solid-logic/dist/authSession/events.esm.js
var nb = class {
	constructor() {
		this.listeners = /* @__PURE__ */ new Map();
	}
	on(e, t) {
		this.listeners.has(e) || this.listeners.set(e, /* @__PURE__ */ new Set()), this.listeners.get(e).add(t);
	}
	off(e, t) {
		this.listeners.get(e)?.delete(t);
	}
	emit(e, ...t) {
		this.listeners.get(e)?.forEach((e) => e(...t));
	}
}, rb = (e) => e.isActive === !0 || e.isActive === void 0 && !!e.webId, ib = 2e3, ab = /* @__PURE__ */ new WeakMap(), ob = /* @__PURE__ */ new WeakMap(), sb = (e) => {
	if (typeof e != "object" || !e) return;
	let t = ab.get(e);
	return t || (t = {
		session: e,
		raw: { isActive: !1 },
		cleared: !1,
		cookieWebId: null,
		version: 0,
		attemptId: 0,
		subscribers: /* @__PURE__ */ new Set(),
		listenerAttached: !1,
		watchingTokenUpdates: !1
	}, t.raw = db(t), ab.set(e, t)), t;
};
function cb(e) {
	return typeof e != "object" || !e ? !1 : ab.get(e)?.cleared === !0;
}
function lb(e) {
	return cb(e) ? !0 : e?.isActive === !1 || e?.info?.isLoggedIn === !1;
}
function ub(e) {
	return !lb(e) && rb(e);
}
var db = (e) => e.cleared ? { isActive: !1 } : {
	isActive: rb(e.session),
	webId: e.session.webId
};
function fb(e) {
	let t = sb(e);
	return t ? ub(e) ? e.webId === void 0 ? { source: "none" } : {
		webId: e.webId,
		source: "session"
	} : t.cookieWebId === null ? { source: "none" } : {
		webId: t.cookieWebId,
		source: "cookie"
	} : { source: "none" };
}
function pb(e) {
	let t = e?.restore;
	if (typeof t != "function" || typeof e != "object" || !e) return;
	let n = e, r = ob.get(n);
	if (r) return r;
	let i = Promise.resolve().then(() => t.call(e)).finally(() => {
		ob.delete(n);
	});
	return ob.set(n, i), i;
}
var mb = (e, t) => {
	e.subscribers.forEach((e) => e.onTransition?.(t)), e.subscribers.forEach((e) => {
		t.forEach((t) => e.onEvent?.(t));
	});
};
function hb(e) {
	e.cleared && rb(e.session) && (e.cleared = !1), ub(e.session) && (e.cookieWebId = null);
	let t = db(e), n = (
	// node_modules/solid-logic/dist/authSession/identityState.esm.js
	function(e, t) {
		return e.isActive === t.isActive ? t.webId === e.webId ? null : "sessionChange" : t.isActive ? "sessionChange" : "logout";
	})(e.raw, t), r = function(e, t) {
		return e.webId === void 0 || !e.isActive ? !1 : t.webId !== e.webId || !t.isActive;
	}(e.raw, t), i = n !== null || r;
	if (e.raw = t, !i) return;
	e.version += 1;
	let a = [];
	n && a.push(n), r && a.push("identityReplaced"), mb(e, a);
}
async function gb(e) {
	let t = function(e) {
		let t;
		for (let n of e.subscribers) n.resync && (t = n.resync);
		return t;
	}(e);
	if (typeof t != "function") {
		hb(e);
		return;
	}
	let n = t, r = function(e, t) {
		if (e.attempt) return e.attempt;
		let n = {
			id: ++e.attemptId,
			version: e.version,
			raw: {
				isActive: rb(e.session),
				webId: e.session.webId
			},
			promise: Promise.resolve().then(t).finally(() => {
				e.attempt === n && (e.attempt = void 0);
			})
		};
		return e.attempt = n, n;
	}(e, () => n()), i = () => r.id !== e.attemptId || e.version !== r.version, a = () => rb(e.session) === r.raw.isActive && e.session.webId === r.raw.webId, o, s = !1, c = r.promise.then((e) => {
		o = e, s = !0;
	}, () => {
		s = !0;
	}), l = () => {
		i() || (o === "cleared" ? a() && function(e) {
			if (e.cleared) return;
			let t = e.raw.isActive, n = e.raw.webId !== void 0;
			!t || !n ? (e.raw = db(e), t && (e.version += 1, mb(e, ["logout"]))) : (e.cleared = !0, e.raw = db(e), e.version += 1, mb(e, ["logout", "identityReplaced"]));
		}(e) : hb(e));
	}, u, d = new Promise((e) => {
		u = setTimeout(e, ib);
	});
	try {
		await Promise.race([c, d]);
	} finally {
		u !== void 0 && clearTimeout(u);
	}
	s ? l() : (hb(e), c.then(l));
}
function _b(e, t = {}) {
	let n = sb(e);
	if (!n) return {
		reportCookieIdentity: () => void 0,
		unsubscribe: () => void 0
	};
	let r = { ...t };
	n.subscribers.add(r), n.listenerAttached || (n.listenerAttached = !0, typeof e.addEventListener == "function" && e.addEventListener("sessionStateChange", () => hb(n)), function(e) {
		let t = e.session, n = t.setTokenDetails;
		typeof n != "function" || e.watchingTokenUpdates || (e.watchingTokenUpdates = !0, t.setTokenDetails = (...r) => {
			let i = db(e), a = () => {
				let t = db(e);
				return t.webId !== i.webId || t.isActive !== i.isActive;
			}, o;
			try {
				o = n.apply(t, r);
			} catch (t) {
				throw a() && hb(e), t;
			}
			return o && typeof o.then == "function" ? o.then((t) => (a() && hb(e), t), (t) => {
				throw a() && hb(e), t;
			}) : (a() && hb(e), o);
		});
	}(n));
	let i = typeof document > "u" ? void 0 : document;
	if (n.subscribers.size === 1 && i && typeof i.addEventListener == "function") {
		let e = () => {
			i.visibilityState === "visible" && (gb(n), n.subscribers.forEach((e) => {
				e.onRefocus?.();
			}));
		};
		i.addEventListener("visibilitychange", e), n.detachDocument = () => i.removeEventListener?.("visibilitychange", e);
	}
	let a = !1;
	return {
		reportCookieIdentity: (e) => {
			a || function(e, t) {
				if (e.cookieWebId === t || ub(e.session)) return;
				let n = e.cookieWebId !== null;
				e.cookieWebId = t;
				let r = ["sessionChange"];
				n && r.push("identityReplaced"), mb(e, r);
			}(n, e);
		},
		unsubscribe: () => {
			a || (a = !0, n.subscribers.delete(r), n.subscribers.size === 0 && (n.detachDocument?.(), n.detachDocument = void 0));
		}
	};
}
function e8(e, t = () => {
	typeof window < "u" && window.location.reload();
}) {
	e && typeof e.on == "function" && e.on("identityReplaced", t);
}
// node_modules/solid-logic/dist/authSession/authSession.esm.js
var t8 = typeof _6.login == "function" ? _6.login.bind(_6) : void 0;
t8 && (_6.login = async (e, t) => {
	if (e && typeof e == "object" && !Array.isArray(e)) {
		let t = e.oidcIssuer ?? e.idp ?? e.issuer, n = e.redirectUrl ?? e.redirect_uri ?? e.redirectUri;
		if (typeof t == "string" && typeof n == "string") return t8(await tb(t), n);
	}
	return t8(typeof e == "string" ? await tb(e) : e, t);
});
var n8 = new nb();
_b(_6, {
	onEvent: (e) => n8.emit(e),
	resync: () => {
		let e = pb(_6);
		if (e) return e.then(() => "changed", (e) => {
			let t = e instanceof Error ? e.message : String(e);
			return /no session to restore/i.test(t) ? "cleared" : "changed";
		});
	}
});
var r8 = Object.assign(_6, { events: n8 });
Object.defineProperty(r8, "info", {
	enumerable: !0,
	configurable: !0,
	get() {
		var e = _6;
		return cb(e) ? {
			webId: void 0,
			isLoggedIn: !1
		} : {
			webId: e.webId,
			isLoggedIn: rb(e)
		};
	},
	set(e) {}
});
// node_modules/solid-logic/dist/util/ns.esm.js
var X = (0, dn.default)(cf), 
// node_modules/solid-logic/dist/acl/accessControlSubjects.esm.js
i8 = {
	agentClass: [
		X.foaf("Agent"),
		X.acl("AuthenticatedAgent"),
		X.rdf("Resource"),
		X.owl("Thing")
	],
	agent: [
		X.vcard("WebID"),
		X.vcard("Individual"),
		X.foaf("Person"),
		X.foaf("Agent")
	],
	agentGroup: [X.vcard("Group")],
	origin: [X.solid("AppProvider"), X.solid("AppProviderClass")]
};
async function a8(e, t) {
	let n = mf(t), r = e.findTypeURIs(n);
	if (function(e) {
		try {
			let t = new URL(e);
			return (t.protocol === "http:" || t.protocol === "https:") && !!t.hostname && t.pathname === "/" && !t.search && !t.hash && !t.username && !t.password;
		} catch {
			return !1;
		}
	}(t)) return {
		kind: "origin",
		subjectValue: function(e) {
			try {
				let t = new URL(e);
				if ((t.protocol === "http:" || t.protocol === "https:") && t.hostname && t.pathname === "/" && !t.search && !t.hash && !t.username && !t.password) return `${t.protocol}//${t.host}`;
			} catch {}
			return e;
		}(t)
	};
	if (!function(e) {
		return Object.keys(e).length > 0;
	}(r) && (t.startsWith("http://") || t.startsWith("https://"))) {
		try {
			await e.fetcher.load(n.doc());
		} catch (e) {
			dp(`Failed to load access target ${t}`, e);
		}
		r = e.findTypeURIs(n);
	}
	if (i8.origin.some((e) => e.uri in r)) return {
		kind: "origin",
		subjectValue: t
	};
	if (i8.agent.some((e) => e.uri in r)) return {
		kind: "agent",
		subjectValue: e.any(n, X.foaf("preferredURI"))?.value ?? t
	};
	if (i8.agentGroup.some((e) => e.uri in r)) return {
		kind: "agentGroup",
		subjectValue: t
	};
	if (i8.agentClass.some((e) => n.sameTerm(e))) return {
		kind: "agentClass",
		subjectValue: t
	};
}
// node_modules/@rdfjs/data-model/lib/BlankNode.js
var o8 = class {
	constructor(e) {
		this.value = e;
	}
	equals(e) {
		return !!e && e.termType === this.termType && e.value === this.value;
	}
};
o8.prototype.termType = "BlankNode";
// node_modules/@rdfjs/data-model/lib/DefaultGraph.js
var s8 = class {
	equals(e) {
		return !!e && e.termType === this.termType;
	}
};
s8.prototype.termType = "DefaultGraph", s8.prototype.value = "";
// node_modules/@rdfjs/data-model/lib/fromTerm.js
function c8(e, t) {
	if (!t) return null;
	if (t.termType === "BlankNode") return e.blankNode(t.value);
	if (t.termType === "DefaultGraph") return e.defaultGraph();
	if (t.termType === "Literal") return e.literal(t.value, t.language ? {
		language: t.language,
		direction: t.direction
	} : e.namedNode(t.datatype.value));
	if (t.termType === "NamedNode") return e.namedNode(t.value);
	if (t.termType === "Quad") {
		let n = e.fromTerm(t.subject), r = e.fromTerm(t.predicate), i = e.fromTerm(t.object), a = e.fromTerm(t.graph);
		return e.quad(n, r, i, a);
	}
	if (t.termType === "Variable") return e.variable(t.value);
	throw Error(`unknown termType ${t.termType}`);
}
// node_modules/@rdfjs/data-model/lib/Literal.js
var l8 = class {
	constructor(e, t, n, r = "") {
		this.value = e, this.language = t, this.datatype = n, this.direction = r;
	}
	equals(e) {
		return !!e && e.termType === this.termType && e.value === this.value && e.language === this.language && e.datatype.equals(this.datatype) && (e.direction || "") === this.direction;
	}
};
l8.prototype.termType = "Literal";
// node_modules/@rdfjs/data-model/lib/NamedNode.js
var u8 = class {
	constructor(e) {
		this.value = e;
	}
	equals(e) {
		return !!e && e.termType === this.termType && e.value === this.value;
	}
};
u8.prototype.termType = "NamedNode";
// node_modules/@rdfjs/data-model/lib/Quad.js
var d8 = class {
	constructor(e, t, n, r) {
		this.subject = e, this.predicate = t, this.object = n, this.graph = r;
	}
	equals(e) {
		return !!e && (e.termType === "Quad" || !e.termType) && e.subject.equals(this.subject) && e.predicate.equals(this.predicate) && e.object.equals(this.object) && e.graph.equals(this.graph);
	}
};
d8.prototype.termType = "Quad", d8.prototype.value = "";
// node_modules/@rdfjs/data-model/lib/Variable.js
var f8 = class {
	constructor(e) {
		this.value = e;
	}
	equals(e) {
		return !!e && e.termType === this.termType && e.value === this.value;
	}
};
f8.prototype.termType = "Variable";
// node_modules/@rdfjs/data-model/Factory.js
var p8 = new u8("http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString"), m8 = new u8("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"), h8 = new u8("http://www.w3.org/2001/XMLSchema#string"), g8 = class {
	constructor() {
		this.init();
	}
	init() {
		this._data = {
			blankNodeCounter: 0,
			defaultGraph: new s8()
		};
	}
	namedNode(e) {
		return new u8(e);
	}
	blankNode(e) {
		return e ||= "b" + ++this._data.blankNodeCounter, new o8(e);
	}
	literal(e, t) {
		return typeof t == "string" ? new l8(e, t, m8) : typeof t?.language == "string" ? new l8(e, t.language, t.direction ? p8 : m8, t.direction) : new l8(e, "", t || h8);
	}
	variable(e) {
		return new f8(e);
	}
	defaultGraph() {
		return this._data.defaultGraph;
	}
	quad(e, t, n, r = this.defaultGraph()) {
		return new d8(e, t, n, r);
	}
	fromTerm(e) {
		return c8(this, e);
	}
	fromQuad(e) {
		return c8(this, e);
	}
};
g8.exports = [
	"blankNode",
	"defaultGraph",
	"fromQuad",
	"fromTerm",
	"literal",
	"namedNode",
	"quad",
	"variable"
];
// node_modules/@rdfjs/data-model/index.js
var _8 = new g8(), 
// node_modules/@dokieli/web-access-control/dist/terms.js
Z = "http://www.w3.org/ns/auth/acl#", ex = "http://xmlns.com/foaf/0.1/", tx = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", nx = {
	type: "agentClass",
	iri: ex + "Agent"
}, rx = {
	type: "agentClass",
	iri: Z + "AuthenticatedAgent"
}, ix = [
	"Read",
	"Write",
	"Append",
	"Control"
];
function ax(e) {
	return Z + e;
}
function ox(e) {
	if (!e.startsWith("http://www.w3.org/ns/auth/acl#")) return;
	let t = e.slice(30);
	return ix.includes(t) ? t : void 0;
}
function Q(e) {
	return _8.namedNode(e);
}
function $(e, t, n) {
	return _8.quad(e, t, n);
}
// node_modules/@dokieli/web-access-control/dist/errors.js
var sx = class extends Error {
	constructor(e, t) {
		super(e), this.name = "WACError", this.iri = t?.iri, this.cause = t?.cause;
	}
}, cx = class extends sx {
	constructor(e, t) {
		super(e, t), this.name = "ACLNotDeterminedError";
	}
}, lx = class extends sx {
	constructor(e, t) {
		super(e, t), this.status = 403, this.name = "ACLAccessDeniedError", this.iri = t.iri;
	}
}, ux = class extends sx {
	constructor(e, t) {
		super(e, t), this.name = "ACLFetchError", this.iri = t.iri, this.status = t.status;
	}
}, dx = class extends sx {
	constructor(e, t) {
		super(e, t), this.name = "PatchApplyError", this.iri = t.iri, this.status = t.status;
	}
}, 
// node_modules/@dokieli/web-access-control/dist/link.js
fx = /<([^>]*)>((?:\s*;\s*[\w*-]+\s*=\s*(?:"[^"]*"|[^,;]+))*)/g, px = /;\s*([\w*-]+)\s*=\s*(?:"([^"]*)"|([^,;\s]+))/g;
function mx(e) {
	let t = [];
	for (let n of e.matchAll(fx)) {
		let e = {};
		for (let t of n[2].matchAll(px)) {
			let n = t[1].toLowerCase();
			n in e || (e[n] = t[2] ?? t[3] ?? "");
		}
		t.push({
			target: n[1],
			params: e
		});
	}
	return t;
}
function hx(e, t, n) {
	if (!e) return [];
	let r = [], i = t.toLowerCase();
	for (let t of mx(e)) (t.params.rel ?? "").toLowerCase().split(/\s+/).includes(i) && r.push(new URL(t.target, n).href);
	return r;
}
// node_modules/@dokieli/web-access-control/dist/authorizations.js
function gx(e) {
	return e.termType + ":" + e.value;
}
function _x(e, t) {
	return (e?.properties.get(t) ?? []).map((e) => e.value);
}
function e5(e, t) {
	let n = {}, r = e.get(gx(t));
	if (r) for (let [e, t] of r.properties) n[e] = t.map((e) => e.value);
	return {
		id: t.value,
		blankNode: t.termType === "BlankNode",
		properties: n
	};
}
function t5(e, t) {
	let n = function(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = gx(n.subject), r = t.get(e);
			r || (r = {
				term: n.subject,
				properties: /* @__PURE__ */ new Map()
			}, t.set(e, r));
			let i = r.properties.get(n.predicate.value);
			i || (i = [], r.properties.set(n.predicate.value, i)), i.push(n.object);
		}
		return t;
	}(e), r = [];
	for (let e of n.values()) {
		if (!_x(e, "http://www.w3.org/1999/02/22-rdf-syntax-ns#type").includes("http://www.w3.org/ns/auth/acl#Authorization") || !Object.entries(t).every(([t, n]) => n === void 0 || _x(e, "http://www.w3.org/ns/auth/acl#" + t).includes(n))) continue;
		let i = [];
		for (let t of _x(e, Z + "mode")) {
			let e = ox(t);
			e && !i.includes(e) && i.push(e);
		}
		r.push({
			id: e.term.value,
			blankNode: e.term.termType === "BlankNode",
			accessTo: _x(e, Z + "accessTo"),
			default: _x(e, Z + "default"),
			agent: _x(e, Z + "agent"),
			agentClass: _x(e, Z + "agentClass"),
			agentGroup: _x(e, Z + "agentGroup"),
			mode: i,
			origin: _x(e, Z + "origin"),
			condition: (e.properties.get("http://www.w3.org/ns/auth/acl#condition") ?? []).map((e) => e5(n, e))
		});
	}
	return r;
}
function n5(e) {
	let t = e.defaultACLResource !== e.effectiveACLResource;
	if (t && e.effectiveContainer === void 0) throw new sx("effectiveContainer is required when the effective ACL resource is inherited", { iri: e.resource });
	let n = t ? { default: e.effectiveContainer } : { accessTo: e.resource };
	return {
		resource: e.resource,
		defaultACLResource: e.defaultACLResource,
		effectiveACLResource: e.effectiveACLResource,
		effectiveContainer: e.effectiveContainer,
		inherited: t,
		conditions: e.conditions ?? [],
		authorizations: t5(e.dataset, n),
		dataset: e.dataset
	};
}
// node_modules/@dokieli/web-access-control/dist/parse.js
var r5 = [
	"text/turtle",
	"application/trig",
	"application/n-triples",
	"application/n-quads",
	"text/n3"
], i5 = (e, { baseIRI: t, contentType: n }) => {
	let r = n.split(";")[0].trim().toLowerCase();
	if (!function(e) {
		return r5.includes(e);
	}(r)) throw new sx(`The built-in parser reads ${r5.join(", ")}, not ${r}; pass a parse function that does`, { iri: t });
	try {
		return new du({
			baseIRI: t,
			format: r
		}).parse(e);
	} catch (e) {
		throw new sx(`Failed to parse ${r} from ${t}`, {
			iri: t,
			cause: e
		});
	}
}, 
// node_modules/@dokieli/web-access-control/dist/discovery.js
a5 = "Effective ACL resource not determined. https://solidproject.org/TR/wac#effective-acl-resource-algorithm";
async function o5(e, t) {
	let n = {
		targets: [],
		method: "HEAD",
		status: 0
	};
	for (let r of ["HEAD", "GET"]) {
		let i;
		try {
			i = await t(e, { method: r });
		} catch (t) {
			throw new ux(`Failed to ${r} ${e}`, {
				iri: e,
				cause: t
			});
		}
		let a = hx(i.headers.get("Link"), "acl", e);
		if (r === "GET" && i.body?.cancel().catch(() => {}), n = {
			targets: a,
			method: r,
			status: i.status
		}, a.length) return n;
	}
	return n;
}
function s5(e) {
	let t = new URL(e);
	if (t.pathname === "/" || t.pathname === "") return;
	let n = t.pathname.endsWith("/") ? t.pathname.slice(0, -1) : t.pathname;
	return t.origin + n.slice(0, n.lastIndexOf("/") + 1);
}
async function c5(e, t) {
	let { fetch: n = globalThis.fetch, parse: r = i5, accept: i = "text/turtle" } = t, a = new URL(e).href, o = a, s = t.aclResource === void 0 ? void 0 : new URL(t.aclResource, a).href, c, l;
	for (;;) {
		let e, t;
		if (s === void 0) {
			let t = await o5(o, n);
			if (t.targets.length === 0) throw new cx(`No Link rel="acl" on ${o}; neither HEAD nor GET advertised one (${t.method} answered ${t.status}). ${a5}`, { iri: o });
			e = t.targets[0];
		} else e = s, s = void 0;
		c ??= e;
		try {
			t = await n(e, { headers: { Accept: i } });
		} catch (t) {
			throw new ux(`Failed to fetch ${e}`, {
				iri: e,
				cause: t
			});
		}
		if (t.status === 404) {
			let e = s5(o);
			if (e === void 0) throw new cx(a5, { iri: a });
			o = l = e;
			continue;
		}
		if (t.status === 403) throw new lx(`Access to candidate ACL resource ${e} is forbidden. Stopping effective ACL resource search.`, { iri: e });
		if (!t.ok) throw new ux(`Failed to fetch ${e}: ${t.status}`, {
			iri: e,
			status: t.status
		});
		let u = t.headers.get("Content-Type") ?? i, d = await r(await t.text(), {
			baseIRI: e,
			contentType: u
		}), f = hx(t.headers.get("Link"), Z + "condition", e);
		return n5({
			resource: a,
			defaultACLResource: c,
			effectiveACLResource: e,
			effectiveContainer: l,
			conditions: f,
			dataset: d
		});
	}
}
// node_modules/@dokieli/web-access-control/dist/plan.js
var l5 = [
	"agent",
	"agentClass",
	"agentGroup",
	"origin"
], u5 = {
	type: "ClientCondition",
	property: "clientClass",
	iri: ex + "Agent"
};
function d5() {
	return "authorization-" + (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10));
}
function f5(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.dataset) n.subject.termType === "NamedNode" && t.add(n.subject.value);
	return t;
}
function p5(e, t, n) {
	let r = e + "#" + n(), i = 0;
	for (; t.has(r);) i += 1, r = e + "#" + n() + "-" + i;
	return t.add(r), r;
}
function m5(e) {
	return l5.reduce((t, n) => t + e[n].length, 0);
}
function h5(e, t, n) {
	return e.dataset.filter((e) => e.subject.termType === "NamedNode" && e.subject.value === t && (n === void 0 || e.predicate.value === n) && e.object.termType !== "BlankNode");
}
function g5(e) {
	let t = Q(e.id), n = [$(t, Q(tx), Q(Z + "Authorization"))];
	n.push($(t, Q(Z + "accessTo"), Q(e.resource)));
	for (let r of e.modes) n.push($(t, Q(Z + "mode"), Q(ax(r))));
	for (let r of e.agent) n.push($(t, Q(Z + "agent"), Q(r)));
	for (let r of e.agentClass) n.push($(t, Q(Z + "agentClass"), Q(r)));
	for (let r of e.agentGroup) n.push($(t, Q(Z + "agentGroup"), Q(r)));
	for (let r of e.origin) n.push($(t, Q(Z + "origin"), Q(r)));
	return n;
}
function _5(e, t, n) {
	let r = Q(t), i = [$(Q(e), Q(Z + "condition"), r), $(r, Q(tx), Q(Z + n.type))];
	return n.property && n.iri && i.push($(r, Q(Z + n.property), Q(n.iri))), i;
}
function e7(e, t) {
	return t || (e.conditions.length ? [u5] : []);
}
function t7(e, t) {
	let n = h5(e, t.id, Z + "condition");
	for (let r of t.condition) r.blankNode || e.authorizations.some((e) => e.id !== t.id && e.condition.some(({ id: e }) => e === r.id)) || n.push(...h5(e, r.id));
	return n;
}
function n7(e, t, n) {
	let r = Q(t), i = [$(Q(e), Q(Z + "condition"), r)];
	for (let [e, t] of Object.entries(n.properties)) for (let n of t) i.push($(r, Q(e), Q(n)));
	return i;
}
function r7(e) {
	let { ctx: t, taken: n, newId: r, subject: i, modes: a, origin: o } = e, s = p5(t.defaultACLResource, n, r), c = g5({
		id: s,
		resource: t.resource,
		modes: a,
		agent: i.type === "agent" ? [i.iri] : [],
		agentClass: i.type === "agentClass" ? [i.iri] : [],
		agentGroup: i.type === "agentGroup" ? [i.iri] : [],
		origin: i.type === "origin" && !o.includes(i.iri) ? [i.iri, ...o] : o
	});
	for (let i of e7(t, e.conditions)) c.push(..._5(s, p5(t.defaultACLResource, n, r), i));
	return c;
}
function i7(e) {
	let { ctx: t, taken: n, newId: r, authorization: i, modes: a, without: o } = e, s = p5(t.defaultACLResource, n, r), c = {
		agent: [...i.agent],
		agentClass: [...i.agentClass],
		agentGroup: [...i.agentGroup],
		origin: [...i.origin]
	};
	o && (c[o.type] = c[o.type].filter((e) => e !== o.iri));
	let l = g5({
		id: s,
		resource: t.resource,
		modes: a ?? i.mode,
		...c
	});
	if (e.conditions) for (let i of e.conditions) l.push(..._5(s, p5(t.defaultACLResource, n, r), i));
	else for (let e of i.condition) l.push(...n7(s, p5(t.defaultACLResource, n, r), e));
	return l;
}
function a7(e, t, n, r) {
	if (!n.length) throw new sx("planGrant requires at least one mode; use planRevoke to remove access", { iri: e.resource });
	if (t.type === "origin" && !function(e) {
		try {
			return new URL(e).origin === e;
		} catch {
			return !1;
		}
	}(t.iri)) throw new sx(`${t.iri} is not an origin, expected scheme://host[:port]`, { iri: e.resource });
	let i = r?.newId ?? d5, a = r?.origin ?? [], o = r?.conditions;
	if (o?.length && !e.conditions.length) throw new sx("The ACL resource does not advertise condition support (Link rel=acl:condition); a server without it would evaluate the authorization without its conditions", { iri: e.defaultACLResource });
	let s = e.defaultACLResource, c = f5(e), l = [], u = [];
	if (!e.inherited) {
		let r = !1;
		for (let a of e.authorizations) if (a[t.type].includes(t.iri) && !a.blankNode) {
			if (m5(a) === 1) {
				l.push(...h5(e, a.id, Z + "mode"));
				for (let e of n) u.push($(Q(a.id), Q(Z + "mode"), Q(ax(e))));
				if (o) {
					l.push(...t7(e, a));
					for (let e of o) u.push(..._5(a.id, p5(s, c, i), e));
				}
				r = !0;
			} else l.push($(Q(a.id), Q(Z + t.type), Q(t.iri)));
		}
		return r || u.push(...r7({
			ctx: e,
			taken: c,
			newId: i,
			subject: t,
			modes: n,
			origin: a,
			conditions: o
		})), {
			target: s,
			deletes: l,
			inserts: u
		};
	}
	let d = !1;
	for (let r of e.authorizations) {
		let a = r[t.type].includes(t.iri);
		a && m5(r) === 1 ? (u.push(...i7({
			ctx: e,
			taken: c,
			newId: i,
			authorization: r,
			modes: n,
			conditions: o
		})), d = !0) : a ? u.push(...i7({
			ctx: e,
			taken: c,
			newId: i,
			authorization: r,
			without: t
		})) : u.push(...i7({
			ctx: e,
			taken: c,
			newId: i,
			authorization: r
		}));
	}
	return d || u.push(...r7({
		ctx: e,
		taken: c,
		newId: i,
		subject: t,
		modes: n,
		origin: a,
		conditions: o
	})), {
		target: s,
		deletes: [],
		inserts: u
	};
}
function o7(e, t, n) {
	let r = n?.newId ?? d5, i = e.defaultACLResource;
	if (!e.inherited) {
		let n = [];
		for (let r of e.authorizations) if (r[t.type].includes(t.iri) && !r.blankNode) {
			if (m5(r) === 1) {
				n.push(...h5(e, r.id));
				for (let t of r.condition) t.blankNode || n.push(...h5(e, t.id));
			} else n.push($(Q(r.id), Q(Z + t.type), Q(t.iri)));
		}
		if (!n.length) throw new sx(`No authorization found granting access to ${t.iri}`, { iri: e.resource });
		return {
			target: i,
			deletes: n,
			inserts: []
		};
	}
	let a = f5(e), o = [];
	for (let n of e.authorizations) {
		let i = n[t.type].includes(t.iri);
		i && m5(n) === 1 || o.push(...i7({
			ctx: e,
			taken: a,
			newId: r,
			authorization: n,
			without: i ? t : void 0
		}));
	}
	return {
		target: i,
		deletes: [],
		inserts: o
	};
}
function s7(e) {
	switch (e.termType) {
		case "NamedNode": return "<" + e.value + ">";
		case "BlankNode": return "_:" + e.value;
		case "Literal": {
			let t = "\"" + e.value.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\n/g, "\\n").replace(/\r/g, "\\r") + "\"";
			return e.language ? t += "@" + e.language : e.datatype && e.datatype.value !== "http://www.w3.org/2001/XMLSchema#string" && e.datatype.value !== "http://www.w3.org/1999/02/22-rdf-syntax-ns#langString" && (t += "^^<" + e.datatype.value + ">"), t;
		}
		case "Variable": return "?" + e.value;
		default: throw new sx(`Cannot serialize a ${e.termType} term`);
	}
}
function c7(e) {
	return e.map((e) => s7(e.subject) + " " + s7(e.predicate) + " " + s7(e.object) + " .").join("\n");
}
function l7(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of [
		n.subject,
		n.predicate,
		n.object
	]) e.termType === "Variable" && t.add(e.value);
	return t;
}
function u7(e) {
	return e.some((e) => e.subject.termType === "BlankNode" || e.object.termType === "BlankNode");
}
function d7(e) {
	let t = e.where ?? [];
	if (u7(e.deletes)) throw new sx("A patch cannot delete triples containing blank nodes", { iri: e.target });
	if (u7(t)) throw new sx("Use variables rather than blank nodes in a where clause", { iri: e.target });
	let n = l7(t);
	for (let t of l7([...e.deletes, ...e.inserts])) if (!n.has(t)) throw new sx(`Variable ?${t} in the patch does not occur in the where clause`, { iri: e.target });
}
// node_modules/@dokieli/web-access-control/dist/apply.js
async function f7(e, t) {
	let { fetch: n = globalThis.fetch } = t ?? {}, r = null;
	try {
		r = (await n(e, { method: "OPTIONS" })).headers.get("Accept-Patch");
	} catch {
		return "text/n3";
	}
	if (!r) return "text/n3";
	let i = r.split(",").map((e) => e.split(";")[0].trim().toLowerCase());
	if (i.includes("text/n3") || i.includes("*/*")) return "text/n3";
	if (i.includes("application/sparql-update")) return "application/sparql-update";
	throw new dx(`PATCH media type not supported: ${e} accepts ${r}`, { iri: e });
}
async function p7(e, t) {
	let { fetch: n = globalThis.fetch } = t ?? {}, r = t?.contentType ?? await f7(e.target, { fetch: n }), i = r === "text/n3" ? function(e) {
		if (d7(e), u7(e.inserts)) throw new sx("N3 Patch formulae cannot contain blank nodes; use IRIs", { iri: e.target });
		let t = [];
		return e.where?.length && t.push("solid:where {\n" + c7(e.where) + "\n}"), e.deletes.length && t.push("solid:deletes {\n" + c7(e.deletes) + "\n}"), e.inserts.length && t.push("solid:inserts {\n" + c7(e.inserts) + "\n}"), "@prefix solid: <http://www.w3.org/ns/solid/terms#>.\n_:" + (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10)) + " a solid:InsertDeletePatch" + (t.length ? ";\n" + t.join(";\n") : "") + ".\n";
	}(e) : function(e) {
		if (d7(e), e.where?.length) {
			let t = [];
			return e.deletes.length && t.push("DELETE {\n" + c7(e.deletes) + "\n}"), e.inserts.length && t.push("INSERT {\n" + c7(e.inserts) + "\n}"), t.length ? t.join("\n") + "\nWHERE {\n" + c7(e.where) + "\n}" : "";
		}
		let t = [];
		return e.deletes.length && t.push("DELETE DATA {\n" + c7(e.deletes) + "\n}"), e.inserts.length && t.push("INSERT DATA {\n" + c7(e.inserts) + "\n}"), t.join(";\n");
	}(e), a;
	try {
		a = await n(e.target, {
			method: "PATCH",
			headers: { "Content-Type": r },
			body: i
		});
	} catch (t) {
		throw new dx(`Failed to PATCH ${e.target}`, {
			iri: e.target,
			cause: t
		});
	}
	if (!a.ok) throw new dx(`Failed to PATCH ${e.target}: ${a.status}`, {
		iri: e.target,
		status: a.status
	});
	return a;
}
// node_modules/solid-logic/dist/acl/aclLogic.esm.js
var m7 = [
	"Owner",
	"Admin",
	"Editor",
	"No Access",
	"Viewer",
	"Commenter",
	"Appender"
], h7 = [
	"No Access",
	"Viewer",
	"Commenter",
	"Appender",
	"Editor"
];
function g7(e, t, n = !1) {
	let r = n && (t.default?.length ?? 0) > 0, i = r || (t.accessTo?.includes(e) ?? !1), a = r || (t.default?.includes(e) ?? !1);
	if (i && a) return "folder+contents";
	if (i) return "folder";
	if (a) return "contents";
}
var _7 = mf("http://www.iana.org/assignments/link-relations/acl");
function e9(e) {
	let t = X, n = [
		{
			label: "Owner",
			modes: [
				"Read",
				"Write",
				"Control"
			]
		},
		{
			label: "Admin",
			modes: ["Read", "Control"]
		},
		{
			label: "Editor",
			modes: ["Read", "Write"]
		},
		{
			label: "Commenter",
			modes: ["Append", "Read"]
		},
		{
			label: "Appender",
			modes: ["Append"]
		},
		{
			label: "Viewer",
			modes: ["Read"]
		},
		{
			label: "No Access",
			modes: []
		}
	], r = n.filter((e) => h7.some((t) => t === e.label));
	function i() {
		let t = e.fetcher, n = t?._fetch ?? t?.fetch;
		if (!n) throw Error("Cannot find effective ACL, store has no fetcher");
		return n.bind(t);
	}
	async function a(e) {
		let t = await c5(typeof e == "string" ? e : e.value, { fetch: i() });
		if (!t.inherited && new URL(t.resource).pathname.endsWith("/") && t.dataset) {
			let e = new Set(t.authorizations.map((e) => `${e.blankNode}:${e.id}`)), n = t5(t.dataset, { default: t.resource }).filter((t) => !e.has(`${t.blankNode}:${t.id}`));
			return {
				...t,
				authorizations: [...t.authorizations, ...n]
			};
		}
		return t;
	}
	function o(n) {
		let r = mf(typeof n == "string" ? n : n.value);
		return r.value === r.site().value || typeof e.holds == "function" && e.holds(r, t.rdf("type"), t.space("Storage"), r.doc());
	}
	function s(e, t) {
		return t[{
			agent: "agent",
			agentGroup: "agentGroup",
			agentClass: "agentClass",
			origin: "origin"
		}[e.type]]?.includes(e.iri) ?? !1;
	}
	function c(e, t) {
		if (!o(e.resource)) return;
		let n = (e, n, r) => t.deletes.some((t) => t.subject.value === e.id && t.predicate.value === n && t.object.termType !== "Variable" && t.object.value === r), r = /* @__PURE__ */ new Map();
		for (let e of t.inserts) {
			let t = r.get(e.subject.value) ?? {
				modes: [],
				accessTo: []
			};
			e.predicate.value === "http://www.w3.org/ns/auth/acl#mode" ? t.modes.push(e.object.value) : e.predicate.value === "http://www.w3.org/ns/auth/acl#accessTo" && t.accessTo.push(e.object.value), r.set(e.subject.value, t);
		}
		if (!(!e.inherited && e.authorizations.some((t) => {
			let r = d.some((e) => t[e].some((r) => !n(t, "http://www.w3.org/ns/auth/acl#" + e, r))), i = t.mode.some((e) => e === "Control" && !n(t, "http://www.w3.org/ns/auth/acl#mode", "http://www.w3.org/ns/auth/acl#" + e)), a = t.accessTo.some((r) => r === e.resource && !n(t, "http://www.w3.org/ns/auth/acl#accessTo", r));
			return r && i && a;
		}) || [...r.values()].some((t) => t.modes.includes("http://www.w3.org/ns/auth/acl#Control") && t.accessTo.includes(e.resource)))) throw Error("The protected storage resource must retain at least one Control authorization.");
	}
	function l(e) {
		if (!e.length) throw Error("A grant requires at least one mode; use revoke to remove access.");
	}
	async function u(e, t) {
		t && l(t);
		let n = await a(e);
		return function(e) {
			if (!new URL(e.resource).pathname.endsWith("/")) throw Error(`Expected a container URL ending in "/": ${e.resource}`);
		}(n), n;
	}
	let d = [
		"agent",
		"agentClass",
		"agentGroup",
		"origin"
	], f = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", p = /* @__PURE__ */ new Set([
		f,
		Z + "client",
		Z + "clientClass",
		Z + "clientGroup",
		Z + "issuer",
		Z + "issuerClass",
		Z + "issuerGroup",
		Z + "description",
		Z + "ClientCondition",
		Z + "IssuerCondition"
	]), m = /* @__PURE__ */ new Set([Z + "ClientCondition", Z + "IssuerCondition"]);
	function h(e) {
		let t = /* @__PURE__ */ new Set([...(e.dataset ?? []).map((e) => e.subject.value), ...e.authorizations.flatMap((e) => [e.id, ...(e.condition ?? []).map((e) => e.id)])]);
		return (e) => {
			let n = e, r = 1;
			for (; t.has(n);) n = `${e}-${r++}`;
			return t.add(n), n;
		};
	}
	function g(e, t, n, r, i = !1, a = r, o) {
		let s = [], c = t.type, l = h(e);
		for (let t of e.authorizations) for (let e of t.condition ?? []) {
			let t = e.properties[f] ?? [];
			if (t.length > 1 || t.length === 1 && !m.has(t[0])) throw Error(`Unsupported ACL condition type on ${e.id}`);
			for (let t of Object.keys(e.properties)) if (!p.has(t)) throw Error(`Unsupported ACL condition property: ${t}`);
		}
		let u = (t, n, r, i) => {
			let a = d.flatMap((e) => t[e].map((t) => ({
				key: e,
				iri: t
			})));
			if (!a.length || !r.accessTo && !r.default) return;
			let o = l(n), c = Q(o);
			s.push($(c, Q(f), Q(Z + "Authorization")), ...r.accessTo ? [$(c, Q(Z + "accessTo"), Q(e.resource))] : [], ...r.default ? [$(c, Q(Z + "default"), Q(e.resource))] : [], ...(i ?? t.mode).map((e) => $(c, Q(Z + "mode"), Q(`http://www.w3.org/ns/auth/acl#${e}`))), ...a.map(({ key: e, iri: t }) => $(c, Q(Z + e), Q(t))), ...(t.condition ?? []).flatMap((t) => {
				let n = Q(l(`${o}-condition`)), r = e.dataset.filter((e) => e.subject.value === t.id).map((e) => $(n, e.predicate, e.object));
				return [$(c, Q(Z + "condition"), n), ...r];
			}));
		}, g = (e) => ({
			...e,
			agent: [],
			agentClass: [],
			agentGroup: [],
			origin: [],
			[c]: [t.iri]
		}), _ = !1;
		return e.authorizations.forEach((s, l) => {
			let d = `${e.defaultACLResource}#inherited-${l + 1}`, f = (s.default?.length ?? 0) > 0, p = {
				accessTo: f || s.accessTo.includes(e.resource),
				default: f && new URL(e.resource).pathname.endsWith("/")
			};
			(s[c]?.includes(t.iri) ?? !1) && (!o?.length || o.includes(s.id)) ? (_ = !0, u({
				...s,
				[c]: s[c].filter((e) => e !== t.iri)
			}, d, p), u(g(s), `${d}-retained`, {
				accessTo: p.accessTo && r === "contents",
				default: p.default && r === "folder"
			}), i || u(g(s), `${d}-updated`, {
				accessTo: a !== "contents",
				default: a !== "folder"
			}, n)) : u(s, d, p);
		}), !i && !_ && u(g({
			id: `${e.defaultACLResource}#inherited-new-source`,
			blankNode: !1,
			accessTo: [],
			default: [],
			agent: [],
			agentClass: [],
			agentGroup: [],
			origin: [],
			mode: [],
			condition: []
		}), `${e.defaultACLResource}#inherited-new`, {
			accessTo: a !== "contents",
			default: a !== "folder"
		}, n ?? []), {
			target: e.defaultACLResource,
			deletes: [],
			inserts: s
		};
	}
	function _(e, t, n, r) {
		let i = t.type, a = Q(h(e)(`${e.defaultACLResource}#${n}-1`)), o = $(a, Q(Z + i), Q(t.iri)), s = [
			$(a, Q(f), Q(Z + "Authorization")),
			...n === "contents" ? [] : [$(a, Q(Z + "accessTo"), Q(e.resource))],
			...n === "folder" ? [] : [$(a, Q(Z + "default"), Q(e.resource))],
			...r.map((e) => $(a, Q(Z + "mode"), Q(`http://www.w3.org/ns/auth/acl#${e}`))),
			o
		];
		return {
			target: e.defaultACLResource,
			deletes: [],
			inserts: s
		};
	}
	function v(e, t, n) {
		let r = e.authorizations.filter((t) => t.accessTo.includes(e.resource)), i = r.filter((e) => s(t, e)), a = {
			...e,
			authorizations: r
		};
		return i.length && i.some((t) => d.reduce((e, n) => e + t[n].length, 0) > 1 || t.default.length > 0 || t.accessTo.some((t) => t !== e.resource)) ? y(e, i, t, "folder", n) : a7(a, t, n);
	}
	function y(e, t, n, r, i, a = r, o = !1, s = !1, c = h(e), l = 0, u) {
		let f = [], p = [], m = t.some((t) => t.accessTo.includes(e.resource)), g = t.some((t) => t.default.includes(e.resource)), _ = (e, t, n, r, i, a) => {
			t.length && (r.length || i.length) && f.push($(e, Q("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), Q("http://www.w3.org/ns/auth/acl#Authorization")), ...r.map((t) => $(e, Q("http://www.w3.org/ns/auth/acl#accessTo"), Q(t))), ...i.map((t) => $(e, Q("http://www.w3.org/ns/auth/acl#default"), Q(t))), ...n.map((t) => $(e, Q("http://www.w3.org/ns/auth/acl#mode"), Q(`http://www.w3.org/ns/auth/acl#${t}`))), ...a.map((t) => $(e, Q("http://www.w3.org/ns/auth/acl#condition"), t)), ...t.map(({ key: t, iri: n }) => $(e, Q("http://www.w3.org/ns/auth/acl#" + t), Q(n))));
		}, v = [];
		return t.forEach((t, h) => {
			if (t.blankNode) throw Error("Cannot update a blank-node container authorization.");
			let y = d.flatMap((e) => t[e].map((t) => ({
				key: e,
				iri: t
			}))), b = y.filter(({ key: e, iri: t }) => e !== n.type || t !== n.iri), x = `${e.defaultACLResource}#split-${h + 1}`;
			if (!i && !o && y.length === 1 && b.length === 0) {
				let n = t.accessTo.filter((t) => r === "contents" || t !== e.resource), i = t.default.filter((t) => r === "folder" || t !== e.resource), a = n.length || i.length;
				v.push(...e.dataset.filter((n) => n.subject.value === t.id && (a ? (r !== "contents" && n.predicate.value === "http://www.w3.org/ns/auth/acl#accessTo" || r !== "folder" && n.predicate.value === "http://www.w3.org/ns/auth/acl#default") && n.object.value === e.resource : n.object.termType !== "BlankNode")));
				return;
			}
			let S = function(e, t, n, r) {
				let i = [], a = [], o = !1, s = (t.condition ?? []).map((r, a) => {
					if (!r.blankNode) return Q(r.id);
					let s = hf(`condition_${n + 1}_${a + 1}`), c = e.dataset.filter((e) => e.subject.termType === "BlankNode" && e.subject.value === r.id && e.object.termType !== "BlankNode"), l = e.dataset.filter((n) => n.subject.value === t.id && n.predicate.value === "http://www.w3.org/ns/auth/acl#condition" && c.every((t) => e.dataset.some((e) => e.subject.equals(n.object) && e.predicate.equals(t.predicate) && e.object.equals(t.object))));
					return (l.length !== 1 || l[0].object.termType !== "BlankNode" || l[0].object.value !== r.id) && (o = !0), i.push($(Q(t.id), Q(Z + "condition"), s), ...c.map((e) => $(s, e.predicate, e.object))), s;
				});
				if (o) {
					let i = /* @__PURE__ */ new Map(), o = (t) => {
						let s = i.get(t);
						if (s) return s;
						let c = Q(r(`${e.defaultACLResource}#split-${n + 1}-condition`));
						i.set(t, c);
						for (let n of e.dataset.filter((e) => e.subject.termType === "BlankNode" && e.subject.value === t)) a.push($(c, n.predicate, n.object.termType === "BlankNode" ? o(n.object.value) : n.object));
						return c;
					};
					s = (t.condition ?? []).map((e) => e.blankNode ? o(e.id) : Q(e.id));
				}
				return {
					refs: s,
					inserts: a,
					where: o ? [] : i,
					ambiguous: o
				};
			}(e, t, h + l, c), C = S.refs;
			f.push(...S.inserts), p.push(...S.where), S.ambiguous || e.dataset.some((e) => e.subject.value === t.id && e.predicate.value !== "http://www.w3.org/ns/auth/acl#condition" && e.object.termType === "BlankNode") ? v.push($(Q(t.id), Q(Z + n.type), Q(n.iri))) : (v.push(...e.dataset.filter((e) => e.subject.value === t.id).map((e) => {
				if (e.predicate.value !== "http://www.w3.org/ns/auth/acl#condition" || e.object.termType !== "BlankNode") return e;
				let n = (t.condition ?? []).findIndex((t) => t.blankNode && t.id === e.object.value);
				return n >= 0 ? $(Q(t.id), e.predicate, C[n]) : e;
			})), _(Q(c(`${e.defaultACLResource}#retained-${h + 1}`)), b, t.mode, t.accessTo, t.default, C));
			let w = r === "contents" ? t.accessTo : t.accessTo.filter((t) => t !== e.resource), T = r === "folder" ? t.default : t.default.filter((t) => t !== e.resource);
			(w.length || T.length) && _(Q(c(`${x}-retained`)), [{
				key: n.type,
				iri: n.iri
			}], t.mode, w, T, C), (i || o) && _(Q(c(`${x}`)), [{
				key: n.type,
				iri: n.iri
			}], i ?? t.mode, a === "folder" || a === "folder+contents" && (s || !m || t.accessTo.includes(e.resource)) ? [e.resource] : [], a === "contents" || a === "folder+contents" && (s || !g || t.default.includes(e.resource)) ? [e.resource] : [], C), u && _(Q(c(`${x}-additional`)), [{
				key: n.type,
				iri: n.iri
			}], u.modes, u.scope === "contents" ? [] : [e.resource], u.scope === "folder" ? [] : [e.resource], C);
		}), {
			target: e.defaultACLResource,
			deletes: v,
			inserts: f,
			...p.length ? { where: p } : {}
		};
	}
	function b(e, n, r, i = {}) {
		let a = i.public || [], o = df(), s = en("http://www.w3.org/ns/auth/acl#"), c = o.sym(`${r}#a1`), l = o.sym(r), u = o.sym(e);
		if (o.add(c, t.rdf("type"), s("Authorization"), l), o.add(c, s("accessTo"), u, l), i.defaultForNew && o.add(c, s("default"), u, l), o.add(c, s("agent"), n, l), o.add(c, s("mode"), s("Read"), l), o.add(c, s("mode"), s("Write"), l), o.add(c, s("mode"), s("Control"), l), a.length) {
			c = o.sym(`${r}#a2`), o.add(c, t.rdf("type"), s("Authorization"), l), o.add(c, s("accessTo"), u, l), o.add(c, s("agentClass"), t.foaf("Agent"), l);
			for (let e = 0; e < a.length; e++) o.add(c, s("mode"), s(a[e]), l);
		}
		return ai(l, o, r);
	}
	return {
		findAclDocUrl: async function(t) {
			await e.fetcher.load(t);
			let n = e.any(t, _7);
			if (!n) throw Error(`No ACL link discovered for ${t}`);
			return n.value;
		},
		findEffectiveAcl: a,
		findAccessGrants: async function(e) {
			return (await a(e)).authorizations;
		},
		classifyContainerScope: function(e) {
			return function(e) {
				return function(e) {
					let t = /* @__PURE__ */ new Set();
					for (let n of e.authorizations ?? []) {
						let r = g7(e.resource, n, e.inherited);
						r && t.add(r);
					}
					if (!t.size) {
						let n = /* @__PURE__ */ new Map();
						for (let t of e.dataset ?? []) {
							if (t.object.value !== e.resource || t.predicate.value !== "http://www.w3.org/ns/auth/acl#accessTo" && t.predicate.value !== "http://www.w3.org/ns/auth/acl#default") continue;
							let r = n.get(t.subject.value) ?? {
								accessTo: !1,
								default: !1
							};
							r.accessTo ||= t.predicate.value === Z + "accessTo", r.default ||= t.predicate.value === Z + "default", n.set(t.subject.value, r);
						}
						for (let e of n.values()) e.accessTo && e.default ? t.add("folder+contents") : e.accessTo ? t.add("folder") : e.default && t.add("contents");
					}
					let n = [...t];
					return {
						distinctScopes: n,
						primaryScope: n.includes("folder+contents") ? "folder+contents" : n.includes("contents") ? "contents" : n.includes("folder") ? "folder" : "folder+contents",
						mixed: n.length > 1
					};
				}(e).primaryScope;
			}(e);
		},
		isProtectedResource: o,
		roleFromModes: function(e) {
			let t = new Set(e);
			return n.find((e) => e.modes.length === t.size && e.modes.every((e) => t.has(e)))?.label ?? "No Access";
		},
		modesFromRole: function(e) {
			return [...n.find((t) => t.label === e)?.modes ?? []];
		},
		publicRoleFromModes: function(e) {
			let t = new Set(e);
			return r.find((e) => e.label !== "No Access" && e.modes.every((e) => t.has(e)))?.label ?? "No Access";
		},
		modesFromPublicRole: function(e) {
			return [...r.find((t) => t.label === e)?.modes ?? []];
		},
		planGrant: async function(e, t, n) {
			l(n);
			let r = await a(e);
			if (r.inherited && (new URL(r.resource).pathname.endsWith("/") || r.authorizations.some((e) => e.condition.length > 0))) {
				let e = g(r, t, n, "folder");
				return c(r, e), e;
			}
			let i = r.inherited ? a7(r, t, n) : v(r, t, n);
			return c(r, i), i;
		},
		planGrantContainer: async function(e, t, n) {
			let r = await u(e, n), i = r.inherited ? g(r, t, n, "folder") : v(r, t, n);
			return c(r, i), i;
		},
		planGrantContainerAndContents: async function(e, t, n) {
			let r = await u(e, n), i = r.authorizations.filter((e) => (e.accessTo.includes(r.resource) || e.default.includes(r.resource)) && s(t, e)), a = r.inherited ? g(r, t, n, "folder+contents") : i.length ? y(r, i, t, "folder+contents", n) : _(r, t, "folder+contents", n);
			return c(r, a), a;
		},
		planGrantContainerContents: async function(e, t, n) {
			let r = await u(e, n);
			if (o(r.resource)) throw Error("Applying access to the contents of a protected storage resource is not allowed.");
			if (r.inherited) return g(r, t, n, "contents");
			let i = r.authorizations.filter((e) => e.default?.includes(r.resource) && s(t, e));
			if (i.length) return y(r, i, t, "contents", n);
			let a = r.authorizations.filter((e) => e.accessTo.includes(r.resource) && s(t, e));
			return a.length ? y(r, a, t, "contents", n) : _(r, t, "contents", n);
		},
		planChangeContainerAccess: async function(e, t, n) {
			let r = await u(e, n.modes);
			if (o(r.resource) && (n.previousScope !== "folder" || n.scope !== "folder")) throw Error("Changing access to the contents of a protected storage resource is not allowed.");
			let i = r.authorizations.filter((e) => s(t, e) && (!n.authorizationIds?.length || n.authorizationIds.includes(e.id)) && (r.inherited ? e.default.length > 0 : n.previousScope !== "contents" && e.accessTo.includes(r.resource) || n.previousScope !== "folder" && e.default.includes(r.resource)));
			if (!i.length) throw Error(`No ${n.previousScope} authorization found for ${t.iri}`);
			if (!r.inherited && !n.revoke && (n.modes || n.authorizationIds?.length) && n.scope === "folder+contents") for (let e of r.authorizations) !i.includes(e) && (!n.authorizationIds?.length || n.authorizationIds.includes(e.id)) && s(t, e) && (e.accessTo.includes(r.resource) || e.default.includes(r.resource)) && i.push(e);
			let a = n.revoke || n.previousScope === n.scope ? n.previousScope : "folder+contents", [l, d] = i, f = !r.inherited && !n.revoke && (n.authorizationIds?.length ?? 0) > 1 && i.length === 2 && new Set(i.map((e) => g7(r.resource, e))).size === 2 && i.every((e) => g7(r.resource, e) !== "folder+contents") && (n.modes || l.mode.length === d.mode.length && l.mode.every((e) => d.mode.includes(e))) && l.condition.length === d.condition.length && l.condition.every((e) => d.condition.some((t) => e.id === t.id && e.blankNode === t.blankNode));
			if (f && n.previousScope === "folder+contents" && n.scope !== "folder+contents") {
				let e = i.filter((e) => n.scope === "folder" ? e.accessTo.includes(r.resource) : e.default.includes(r.resource)), o = i.filter((t) => !e.includes(t));
				if (e.length && o.length) {
					let i = h(r), s = y(r, e, t, a, n.modes, n.scope, !0, !0, i), l = y(r, o, t, a, void 0, n.scope, !1, !1, i, e.length), u = {
						target: r.defaultACLResource,
						deletes: [...s.deletes, ...l.deletes],
						inserts: [...s.inserts, ...l.inserts],
						where: [...s.where ?? [], ...l.where ?? []]
					};
					return c(r, u), u;
				}
			}
			let p = r.inherited ? g(r, t, n.modes, a, n.revoke, n.scope, n.authorizationIds) : y(r, i, t, a, n.revoke ? void 0 : n.modes, n.scope, !n.revoke, !n.revoke && n.previousScope !== n.scope && !(f && n.scope === "folder+contents"));
			return c(r, p), p;
		},
		planSwapContainerAccess: async function(e, t, n) {
			let [r, i] = n;
			if (r.revoke || i.revoke || !r.modes || !i.modes || !(r.previousScope === "folder" && r.scope === "contents" && i.previousScope === "contents" && i.scope === "folder" || r.previousScope === "contents" && r.scope === "folder" && i.previousScope === "folder" && i.scope === "contents")) throw Error("Expected two opposite folder and contents scope changes.");
			l(r.modes), l(i.modes);
			let a = await u(e);
			if (o(a.resource)) throw Error("Changing access to the contents of a protected storage resource is not allowed.");
			if (a.inherited) throw Error("Cannot swap inherited folder and contents access in one operation.");
			let d = n.map((e) => a.authorizations.filter((n) => s(t, n) && (!e.authorizationIds?.length || e.authorizationIds.includes(n.id)) && (e.previousScope === "folder" ? n.accessTo.includes(a.resource) : n.default.includes(a.resource))));
			if (d.some((e) => !e.length)) throw Error(`Both folder and contents authorizations are required to swap access for ${t.iri}.`);
			let f = h(a), p = 0, m = d[0].filter((e) => d[1].includes(e)), g = [
				{
					authorizations: d[0].filter((e) => !m.includes(e)),
					change: r
				},
				{
					authorizations: d[1].filter((e) => !m.includes(e)),
					change: i
				},
				{
					authorizations: m,
					change: r,
					additional: {
						scope: i.scope,
						modes: i.modes
					}
				}
			].filter((e) => e.authorizations.length).map((e) => {
				let n = y(a, e.authorizations, t, "folder+contents", e.change.modes, e.change.scope, !0, !0, f, p, e.additional);
				return p += e.authorizations.length, n;
			}), _ = {
				target: a.defaultACLResource,
				deletes: g.flatMap((e) => e.deletes),
				inserts: g.flatMap((e) => e.inserts),
				where: g.flatMap((e) => e.where ?? [])
			};
			return c(a, _), _;
		},
		planRevokeContainer: async function(e, t) {
			let n = await u(e), r = n.authorizations.filter((e) => (n.inherited ? e.default.length > 0 : e.accessTo.includes(n.resource)) && s(t, e));
			if (!r.length) throw Error(`No folder authorization found for ${t.iri}`);
			let i = n.inherited ? g(n, t, void 0, "folder", !0) : y(n, r, t, "folder");
			return c(n, i), i;
		},
		planRevokeContainerContents: async function(e, t) {
			let n = await u(e);
			if (o(n.resource)) throw Error("Removing access from the contents of a protected storage resource is not allowed.");
			let r = Z + "default";
			if (!n.inherited) {
				let e = n.authorizations.filter((e) => e.default?.includes(n.resource) && s(t, e));
				if (e.length) return y(n, e, t, "contents");
				let i = n.dataset.filter((e) => e.predicate.value === r && e.object.value === n.resource && n.authorizations.some((n) => n.id === e.subject.value && n[t.type].includes(t.iri)));
				if (!i.length) throw Error(`No default authorization found for ${t.iri}`);
				return {
					target: n.defaultACLResource,
					deletes: i,
					inserts: []
				};
			}
			if (!n.authorizations.some((e) => (e.default?.length ?? 0) > 0 && s(t, e))) throw Error(`No default authorization found for ${t.iri}`);
			return g(n, t, void 0, "contents", !0);
		},
		planRevoke: async function(e, t) {
			let n = await a(e), r = new URL(n.resource).pathname.endsWith("/"), i = n.authorizations.some((e) => e.condition.length > 0);
			if (n.inherited && (r || i)) {
				let e = g(n, t, void 0, r ? "folder+contents" : "folder", !0);
				return c(n, e), e;
			}
			if (!n.inherited && r) {
				let e = n.authorizations.filter((e) => s(t, e) && (e.accessTo.includes(n.resource) || e.default.includes(n.resource))), r = e.some((e) => e.accessTo.length + e.default.length > 1);
				if (e.length && (i || r)) {
					let r = y(n, e, t, "folder+contents");
					return c(n, r), r;
				}
			}
			if (!n.inherited && i) {
				let e = n.authorizations.filter((e) => s(t, e));
				if (!e.length) throw Error(`No authorization found granting access to ${t.iri}`);
				let i = y(n, e, t, r ? "folder+contents" : "folder");
				return c(n, i), i;
			}
			let o = function(e, t) {
				if (!new URL(e.resource).pathname.endsWith("/")) return t;
				let n = t.inserts.filter((t) => t.predicate.value === "http://www.w3.org/ns/auth/acl#accessTo" && t.object.value === e.resource).filter((n) => !t.inserts.some((t) => t.subject.equals(n.subject) && t.predicate.value === "http://www.w3.org/ns/auth/acl#default" && t.object.value === e.resource)).map((e) => $(e.subject, Q(Z + "default"), e.object));
				return {
					...t,
					inserts: [...t.inserts, ...n]
				};
			}(n, o7(n, t));
			return c(n, o), o;
		},
		planPublicRead: async function(e, t) {
			let n = await a(e), r = new URL(n.resource).pathname.endsWith("/");
			if (!t && !n.inherited && r) {
				let e = n.authorizations.filter((e) => s(nx, e) && (e.accessTo.includes(n.resource) || e.default.includes(n.resource))), t = e.some((e) => e.accessTo.length + e.default.length > 1);
				if (e.length && t) {
					let t = y(n, e, nx, "folder+contents");
					return c(n, t), t;
				}
			}
			return !r || n.inherited || !t ? function(e, t, n) {
				return t ? a7(e, nx, ["Read"], n) : o7(e, nx, n);
			}(n, t) : v(n, nx, ["Read"]);
		},
		resetToDefault: async function(e) {
			let t = await a(e);
			if (o(t.resource)) throw Error("The protected storage resource cannot be reset to a default ACL.");
			let n = await i()(t.defaultACLResource, { method: "DELETE" });
			if (!n.ok && n.status !== 404) throw Error(`Unable to remove ACL ${t.defaultACLResource}: HTTP ${n.status}`);
			return n;
		},
		applyPlan: async function(e) {
			return p7(e, { fetch: i() });
		},
		classifyAccessControlSubject: async function(t) {
			return a8(e, t);
		},
		setACLUserPublic: function(t, n, r) {
			let i = e.any(e.sym(t), _7);
			return Promise.resolve().then(() => i || function(t) {
				let n = e.fetcher;
				if (!n) throw Error("Cannot fetch ACL rel, store has no fetcher");
				return n.load(t).then((n) => {
					if (!n.ok) throw Error("fetchACLRel: While loading:" + n.error);
					let r = e.any(e.sym(t), _7);
					if (!r) throw Error("fetchACLRel: No Link rel=ACL header for " + t);
					return r;
				});
			}(t).catch((e) => {
				throw Error(`Error fetching rel=ACL header for ${t}: ${e}`);
			})).then((i) => {
				let a = b(t, n, i.uri, r);
				if (!e.fetcher) throw Error("Cannot PUT this, store has no fetcher");
				return e.fetcher.webOperation("PUT", i.uri, {
					data: a,
					contentType: "text/turtle"
				}).then((e) => {
					if (!e.ok) throw Error("Error writing ACL text: " + e.error);
					return i;
				});
			});
		},
		genACLText: b,
		Authenticated: rx,
		Public: nx,
		PUBLIC_ACCESS_ROLES: h7
	};
}
// node_modules/solid-logic/dist/authn/authUtil.esm.js
var t9 = () => {
	let { SolidAppContext: e } = window;
	if (e ||= {}, e.viewingNoAuthPage = !1, e.noAuth && window.document && window.document.location.href.startsWith(e.noAuth)) {
		e.viewingNoAuthPage = !0;
		let t = new URLSearchParams(window.document.location.search);
		if (t) {
			let n = e.viewedPage = t.get("uri") || null;
			if (n && (n = decodeURI(n), !n.startsWith(e.noAuth))) {
				let t = n.split(/\//);
				e.idp = t[0] + "//" + t[2], e.viewingNoAuthPage = !1;
			}
		}
	}
	return e;
};
function n9() {
	let { $SolidTestEnvironment: e } = window;
	if (e !== void 0 && e.username) return lp("Assuming the user is " + e.username), mf(e.username);
	if (typeof document < "u" && document.location && ("" + document.location).slice(0, 16) === "http://localhost") {
		let e = document.getElementById("appTarget");
		if (!e) return null;
		let t = e.getAttribute("testID");
		return t ? (lp("Assuming user is " + t), mf(t)) : null;
	}
	return null;
}
// node_modules/solid-logic/dist/authn/SolidAuthnLogic.esm.js
var r9 = 5e3;
async function i9(e) {
	if (e === null) return;
	let t, n = new Promise((e) => {
		t = setTimeout(() => e(void 0), r9);
	});
	try {
		return await Promise.race([e, n]);
	} finally {
		t !== void 0 && clearTimeout(t);
	}
}
var a9 = class {
	constructor(e) {
		this.checkUserInFlight = null, this.sessionRestoreHookAttached = !1, this.session = e, this.identity = _b(e, { onRefocus: () => this.refreshCookieBackedFallback() });
	}
	dispose() {
		this.identity.unsubscribe();
	}
	async refreshCookieBackedFallback() {
		ub(this.session) || this.identity.reportCookieIdentity(await this.probeNssCookieBackedWebId());
	}
	get authSession() {
		return this.session;
	}
	currentUser() {
		let e = t9();
		if (e.viewingNoAuthPage) return mf(e.webId);
		let { webId: t } = fb(this.session);
		return t ? mf(t) : n9();
	}
	async checkUser(e) {
		let t = new URL(window.location.href).hash;
		t && window.localStorage.setItem("preLoginRedirectHash", t);
		let n = this.session;
		!this.sessionRestoreHookAttached && typeof n?.events?.on == "function" && (n.events.on("sessionRestore", (e) => {
			lp(`Session restored to ${e}`), document.location.toString() !== e && history.replaceState(null, "", e);
		}), this.sessionRestoreHookAttached = !0), this.checkUserInFlight ||= this.resolveCurrentUser();
		let r = this.checkUserInFlight, i;
		try {
			i = await r;
		} finally {
			this.checkUserInFlight === r && (this.checkUserInFlight = null);
		}
		return Promise.resolve(e ? e(i) : i);
	}
	async resolveCurrentUser() {
		let e = this.session, t = new URL(window.location.href);
		if (t.hash = "", typeof e?.handleIncomingRedirect == "function") await e.handleIncomingRedirect({
			restorePreviousSession: !0,
			url: t.href
		});
		else {
			let t = e?.isActive ?? !!e?.webId, n = pb(e);
			if (n) {
				try {
					await i9(n);
				} catch (t) {
					let n = t instanceof Error ? t.message : String(t);
					if ((e?.isActive ?? !!e?.webId) && !/no session to restore/i.test(n)) throw t;
					lp(`Session restore failed, continuing logged-out: ${n}`);
				}
				let r = e?.isActive ?? !!e?.webId;
				!t && r && e.events?.emit("sessionRestore", window.location.href);
			}
			if (typeof e?.handleRedirectFromLogin == "function") {
				let t = e?.isActive ?? !!e?.webId;
				await e.handleRedirectFromLogin();
				let n = e?.isActive ?? !!e?.webId;
				!t && n && e.events?.emit("login");
			}
		}
		let n = window.localStorage.getItem("preLoginRedirectHash");
		if (n) {
			let e = new URL(window.location.href);
			e.hash !== n && (history.pushState ? history.pushState(null, document.title, n) : location.hash = n, e.hash = n), window.localStorage.setItem("preLoginRedirectHash", "");
		}
		let r = n9();
		if (r) return r;
		let i = this.webIdFromSession(e?.info, e);
		return (i ||= (this.identity.reportCookieIdentity(await this.probeNssCookieBackedWebId()), fb(e).webId ?? null)) && (r = this.saveUser(i)), r && lp(`(Logged in as ${r} by authentication)`), r;
	}
	async probeNssCookieBackedWebId() {
		if (typeof window > "u") return null;
		let { hostname: e, port: t, protocol: n } = window.location;
		if (!e.endsWith(".localhost")) return null;
		let r = e.slice(0, -10);
		if (!r || r === "localhost" || r.includes(".")) return null;
		try {
			return (await fetch("/account/password/change", {
				credentials: "include",
				redirect: "manual",
				cache: "no-store"
			})).status === 403 ? `${n}//${e}${t ? `:${t}` : ""}/profile/card#me` : null;
		} catch {
			return null;
		}
	}
	saveUser(e, t) {
		let n;
		if (e) {
			n = typeof e == "string" ? e : e.uri;
			let r = mf(n);
			return t && (t.me = r), r;
		}
		return null;
	}
	webIdFromSession(e, t) {
		let n = e?.webId || t?.webId;
		if (!n) return null;
		let r = e?.isLoggedIn, i = t?.isLoggedIn, a = t?.isActive;
		return cb(t) || r === !1 || i === !1 || a === !1 ? null : n;
	}
};
// node_modules/solid-logic/dist/authSession/flagAuthorizationOnTransitions.esm.js
function o9(e) {
	try {
		let t = e.updater?.flagAuthorizationMetadata;
		if (typeof t != "function") throw Error("flagAuthorizationMetadata is unavailable");
		return t.call(e.updater), !0;
	} catch (e) {
		return up(`Could not flag authorization metadata: ${String(e)}`), !1;
	}
}
var s9 = /* @__PURE__ */ new WeakMap(), c9 = {
	generation: 0,
	invalidationFailed: !1
};
function l9(e) {
	if (typeof e != "object" || !e) return c9;
	let t = s9.get(e);
	return t || (t = {
		generation: 0,
		invalidationFailed: !1
	}, s9.set(e, t)), t;
}
async function u9(e, t) {
	let n = l9(e), r = e.fetcher?.load;
	if (typeof r == "function") for (let i = 0; i < 3; i++) {
		let i = n.generation;
		if (!o9(e)) return;
		n.invalidationFailed = !1;
		try {
			await r.call(e.fetcher, t);
		} catch (e) {
			up(`Could not reload ${String(t)}: ${String(e)}`);
			return;
		}
		if (i === n.generation) return e.updater?.editable?.(t);
	}
}
async function d9(e, t) {
	return !l9(e).invalidationFailed && e.updater?.editable?.(t) !== void 0 || await u9(e, t) !== void 0;
}
async function f9(e, t) {
	let n = l9(e), r = n.generation, i = e.fetcher?.load;
	if (typeof i != "function") throw Error("fetcher.load is unavailable");
	return await i.call(e.fetcher, t), r === n.generation ? d9(e, t) : await u9(e, t) !== void 0;
}
// node_modules/solid-logic/dist/util/utils.esm.js
function p9(e) {
	return mf(e.uri + "#id" + Date.now());
}
function m9(e) {
	return !e || `${window.location.origin}/` !== new URL(e.value).origin;
}
// node_modules/solid-logic/dist/chat/chatLogic.esm.js
var h9 = "index.ttl#this";
function g9(e) {
	return e === 404 || e === 410;
}
function _9(e, t, n = {}) {
	if (e.ok || n.allowNotFound && g9(e.status)) return;
	let r = e.status === 412 ? "Error: File changed by someone else" : `HTTP error on ${t}! Status: ${e.status}`;
	throw Error(r);
}
function eS(e) {
	if (g9(e?.status ?? e?.response?.status)) return !0;
	let t = `${e?.message || e || ""}`;
	return t.includes("404") || t.includes("Not Found");
}
function tS(e) {
	if (!e) return {
		canEdit: !1,
		canManageAccess: !1,
		isPublic: !1,
		isPublicKnown: !1
	};
	let t = (
	// node_modules/solid-logic/dist/resource/resourceMetadata.esm.js
	function(e) {
		let t = /* @__PURE__ */ new Map();
		if (!e) return t;
		for (let n of e.split(",")) {
			let e = n.trim().match(/^([A-Za-z]+)\s*=\s*"([^"]*)"$/);
			if (e) {
				let [, n, r] = e, i = r.trim().split(/\s+/).filter(Boolean);
				t.set(n.toLowerCase(), new Set(i.map((e) => e.toLowerCase())));
			}
		}
		return t;
	})(e), n = t.get("user") ?? /* @__PURE__ */ new Set(), r = t.get("public") ?? /* @__PURE__ */ new Set();
	return {
		canEdit: n.has("write"),
		canManageAccess: n.has("control"),
		isPublic: r.has("read") || r.has("write"),
		isPublicKnown: !0
	};
}
// node_modules/solid-logic/dist/resource/protectedResource.esm.js
var nS = [
	"profile/",
	"profile/card",
	"profile/card.ttl",
	"profile/publicTypeIndex.ttl",
	"settings/",
	"settings/prefs.ttl",
	"settings/privateTypeIndex.ttl",
	"settings/publicTypeIndex.ttl",
	"settings/serverSide.ttl"
];
function rS(e, t = []) {
	let n = typeof e == "string" ? e : e.uri;
	return (t.length > 0 ? t.map((e) => typeof e == "string" ? e : e.uri) : [mf(n).site().uri]).some((e) => {
		let t = e.endsWith("/") ? e : `${e}/`;
		return n === t || nS.some((e) => n === `${t}${e}`);
	});
}
// node_modules/solid-logic/dist/types.esm.js
var iS = class extends Error {
	constructor(e, t, n) {
		super(e), this.destinationUri = t, this.status = n, this.name = "ResourceUploadError";
	}
}, 
// node_modules/mime-db/db.json
aS = /* @__PURE__ */ t({ default: () => oS }), oS, sS = ((e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
})((() => {
	oS = {
		"application/1d-interleaved-parityfec": { source: "iana" },
		"application/3gpdash-qoe-report+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/3gpp-ims+xml": {
			source: "iana",
			compressible: !0
		},
		"application/3gpphal+json": {
			source: "iana",
			compressible: !0
		},
		"application/3gpphalforms+json": {
			source: "iana",
			compressible: !0
		},
		"application/a2l": { source: "iana" },
		"application/ace+cbor": { source: "iana" },
		"application/ace+json": {
			source: "iana",
			compressible: !0
		},
		"application/ace-groupcomm+cbor": { source: "iana" },
		"application/ace-trl+cbor": { source: "iana" },
		"application/activemessage": { source: "iana" },
		"application/activity+json": {
			source: "iana",
			compressible: !0
		},
		"application/aif+cbor": { source: "iana" },
		"application/aif+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-cdni+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-cdnifilter+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-costmap+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-costmapfilter+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-directory+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-endpointcost+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-endpointcostparams+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-endpointprop+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-endpointpropparams+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-error+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-networkmap+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-networkmapfilter+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-propmap+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-propmapparams+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-tips+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-tipsparams+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-updatestreamcontrol+json": {
			source: "iana",
			compressible: !0
		},
		"application/alto-updatestreamparams+json": {
			source: "iana",
			compressible: !0
		},
		"application/aml": { source: "iana" },
		"application/andrew-inset": {
			source: "iana",
			extensions: ["ez"]
		},
		"application/appinstaller": {
			compressible: !1,
			extensions: ["appinstaller"]
		},
		"application/applefile": { source: "iana" },
		"application/applixware": {
			source: "apache",
			extensions: ["aw"]
		},
		"application/appx": {
			compressible: !1,
			extensions: ["appx"]
		},
		"application/appxbundle": {
			compressible: !1,
			extensions: ["appxbundle"]
		},
		"application/at+jwt": { source: "iana" },
		"application/atf": { source: "iana" },
		"application/atfx": { source: "iana" },
		"application/atom+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["atom"]
		},
		"application/atomcat+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["atomcat"]
		},
		"application/atomdeleted+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["atomdeleted"]
		},
		"application/atomicmail": { source: "iana" },
		"application/atomsvc+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["atomsvc"]
		},
		"application/atsc-dwd+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["dwd"]
		},
		"application/atsc-dynamic-event-message": { source: "iana" },
		"application/atsc-held+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["held"]
		},
		"application/atsc-rdt+json": {
			source: "iana",
			compressible: !0
		},
		"application/atsc-rsat+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rsat"]
		},
		"application/atxml": { source: "iana" },
		"application/auth-policy+xml": {
			source: "iana",
			compressible: !0
		},
		"application/automationml-aml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["aml"]
		},
		"application/automationml-amlx+zip": {
			source: "iana",
			compressible: !1,
			extensions: ["amlx"]
		},
		"application/bacnet-xdd+zip": {
			source: "iana",
			compressible: !1
		},
		"application/batch-smtp": { source: "iana" },
		"application/bdoc": {
			compressible: !1,
			extensions: ["bdoc"]
		},
		"application/beep+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/bufr": { source: "iana" },
		"application/c2pa": { source: "iana" },
		"application/calendar+json": {
			source: "iana",
			compressible: !0
		},
		"application/calendar+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xcs"]
		},
		"application/call-completion": { source: "iana" },
		"application/cals-1840": { source: "iana" },
		"application/captive+json": {
			source: "iana",
			compressible: !0
		},
		"application/cbor": { source: "iana" },
		"application/cbor-seq": { source: "iana" },
		"application/cccex": { source: "iana" },
		"application/ccmp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/ccxml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["ccxml"]
		},
		"application/cda+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/cdfx+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["cdfx"]
		},
		"application/cdmi-capability": {
			source: "iana",
			extensions: ["cdmia"]
		},
		"application/cdmi-container": {
			source: "iana",
			extensions: ["cdmic"]
		},
		"application/cdmi-domain": {
			source: "iana",
			extensions: ["cdmid"]
		},
		"application/cdmi-object": {
			source: "iana",
			extensions: ["cdmio"]
		},
		"application/cdmi-queue": {
			source: "iana",
			extensions: ["cdmiq"]
		},
		"application/cdni": { source: "iana" },
		"application/ce+cbor": { source: "iana" },
		"application/cea": { source: "iana" },
		"application/cea-2018+xml": {
			source: "iana",
			compressible: !0
		},
		"application/cellml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/cfw": { source: "iana" },
		"application/cid-edhoc+cbor-seq": { source: "iana" },
		"application/city+json": {
			source: "iana",
			compressible: !0
		},
		"application/city+json-seq": { source: "iana" },
		"application/clr": { source: "iana" },
		"application/clue+xml": {
			source: "iana",
			compressible: !0
		},
		"application/clue_info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/cms": { source: "iana" },
		"application/cnrp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/coap-eap": { source: "iana" },
		"application/coap-group+json": {
			source: "iana",
			compressible: !0
		},
		"application/coap-payload": { source: "iana" },
		"application/commonground": { source: "iana" },
		"application/concise-problem-details+cbor": { source: "iana" },
		"application/conference-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/cose": { source: "iana" },
		"application/cose-key": { source: "iana" },
		"application/cose-key-set": { source: "iana" },
		"application/cose-x509": { source: "iana" },
		"application/cpl+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["cpl"]
		},
		"application/csrattrs": { source: "iana" },
		"application/csta+xml": {
			source: "iana",
			compressible: !0
		},
		"application/cstadata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/csvm+json": {
			source: "iana",
			compressible: !0
		},
		"application/cu-seeme": {
			source: "apache",
			extensions: ["cu"]
		},
		"application/cwl": {
			source: "iana",
			extensions: ["cwl"]
		},
		"application/cwl+json": {
			source: "iana",
			compressible: !0
		},
		"application/cwl+yaml": { source: "iana" },
		"application/cwt": { source: "iana" },
		"application/cybercash": { source: "iana" },
		"application/dart": { compressible: !0 },
		"application/dash+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mpd"]
		},
		"application/dash-patch+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mpp"]
		},
		"application/dashdelta": { source: "iana" },
		"application/davmount+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["davmount"]
		},
		"application/dca-rft": { source: "iana" },
		"application/dcd": { source: "iana" },
		"application/dec-dx": { source: "iana" },
		"application/dialog-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/dicom": {
			source: "iana",
			extensions: ["dcm"]
		},
		"application/dicom+json": {
			source: "iana",
			compressible: !0
		},
		"application/dicom+xml": {
			source: "iana",
			compressible: !0
		},
		"application/dii": { source: "iana" },
		"application/dit": { source: "iana" },
		"application/dns": { source: "iana" },
		"application/dns+json": {
			source: "iana",
			compressible: !0
		},
		"application/dns-message": { source: "iana" },
		"application/docbook+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["dbk"]
		},
		"application/dots+cbor": { source: "iana" },
		"application/dpop+jwt": { source: "iana" },
		"application/dskpp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/dssc+der": {
			source: "iana",
			extensions: ["dssc"]
		},
		"application/dssc+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xdssc"]
		},
		"application/dvcs": { source: "iana" },
		"application/eat+cwt": { source: "iana" },
		"application/eat+jwt": { source: "iana" },
		"application/eat-bun+cbor": { source: "iana" },
		"application/eat-bun+json": {
			source: "iana",
			compressible: !0
		},
		"application/eat-ucs+cbor": { source: "iana" },
		"application/eat-ucs+json": {
			source: "iana",
			compressible: !0
		},
		"application/ecmascript": {
			source: "apache",
			compressible: !0,
			extensions: ["ecma"]
		},
		"application/edhoc+cbor-seq": { source: "iana" },
		"application/edi-consent": { source: "iana" },
		"application/edi-x12": {
			source: "iana",
			compressible: !1
		},
		"application/edifact": {
			source: "iana",
			compressible: !1
		},
		"application/efi": { source: "iana" },
		"application/elm+json": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/elm+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.cap+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/emergencycalldata.comment+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.control+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.deviceinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.ecall.msd": { source: "iana" },
		"application/emergencycalldata.legacyesn+json": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.providerinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.serviceinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.subscriberinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emergencycalldata.veds+xml": {
			source: "iana",
			compressible: !0
		},
		"application/emma+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["emma"]
		},
		"application/emotionml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["emotionml"]
		},
		"application/encaprtp": { source: "iana" },
		"application/entity-statement+jwt": { source: "iana" },
		"application/epp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/epub+zip": {
			source: "iana",
			compressible: !1,
			extensions: ["epub"]
		},
		"application/eshop": { source: "iana" },
		"application/exi": {
			source: "iana",
			extensions: ["exi"]
		},
		"application/expect-ct-report+json": {
			source: "iana",
			compressible: !0
		},
		"application/express": {
			source: "iana",
			extensions: ["exp"]
		},
		"application/fastinfoset": { source: "iana" },
		"application/fastsoap": { source: "iana" },
		"application/fdf": {
			source: "iana",
			extensions: ["fdf"]
		},
		"application/fdt+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["fdt"]
		},
		"application/fhir+json": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/fhir+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/fido.trusted-apps+json": { compressible: !0 },
		"application/fits": { source: "iana" },
		"application/flexfec": { source: "iana" },
		"application/font-sfnt": { source: "iana" },
		"application/font-tdpfr": {
			source: "iana",
			extensions: ["pfr"]
		},
		"application/font-woff": {
			source: "iana",
			compressible: !1
		},
		"application/framework-attributes+xml": {
			source: "iana",
			compressible: !0
		},
		"application/geo+json": {
			source: "iana",
			compressible: !0,
			extensions: ["geojson"]
		},
		"application/geo+json-seq": { source: "iana" },
		"application/geopackage+sqlite3": { source: "iana" },
		"application/geopose+json": {
			source: "iana",
			compressible: !0
		},
		"application/geoxacml+json": {
			source: "iana",
			compressible: !0
		},
		"application/geoxacml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/gltf-buffer": { source: "iana" },
		"application/gml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["gml"]
		},
		"application/gnap-binding-jws": { source: "iana" },
		"application/gnap-binding-jwsd": { source: "iana" },
		"application/gnap-binding-rotation-jws": { source: "iana" },
		"application/gnap-binding-rotation-jwsd": { source: "iana" },
		"application/gpx+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["gpx"]
		},
		"application/grib": { source: "iana" },
		"application/gxf": {
			source: "apache",
			extensions: ["gxf"]
		},
		"application/gzip": {
			source: "iana",
			compressible: !1,
			extensions: ["gz"]
		},
		"application/h224": { source: "iana" },
		"application/held+xml": {
			source: "iana",
			compressible: !0
		},
		"application/hjson": { extensions: ["hjson"] },
		"application/hl7v2+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/http": { source: "iana" },
		"application/hyperstudio": {
			source: "iana",
			extensions: ["stk"]
		},
		"application/ibe-key-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/ibe-pkg-reply+xml": {
			source: "iana",
			compressible: !0
		},
		"application/ibe-pp-data": { source: "iana" },
		"application/iges": { source: "iana" },
		"application/im-iscomposing+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/index": { source: "iana" },
		"application/index.cmd": { source: "iana" },
		"application/index.obj": { source: "iana" },
		"application/index.response": { source: "iana" },
		"application/index.vnd": { source: "iana" },
		"application/inkml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["ink", "inkml"]
		},
		"application/iotp": { source: "iana" },
		"application/ipfix": {
			source: "iana",
			extensions: ["ipfix"]
		},
		"application/ipp": { source: "iana" },
		"application/isup": { source: "iana" },
		"application/its+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["its"]
		},
		"application/java-archive": {
			source: "iana",
			compressible: !1,
			extensions: [
				"jar",
				"war",
				"ear"
			]
		},
		"application/java-serialized-object": {
			source: "apache",
			compressible: !1,
			extensions: ["ser"]
		},
		"application/java-vm": {
			source: "apache",
			compressible: !1,
			extensions: ["class"]
		},
		"application/javascript": {
			source: "apache",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["js"]
		},
		"application/jf2feed+json": {
			source: "iana",
			compressible: !0
		},
		"application/jose": { source: "iana" },
		"application/jose+json": {
			source: "iana",
			compressible: !0
		},
		"application/jrd+json": {
			source: "iana",
			compressible: !0
		},
		"application/jscalendar+json": {
			source: "iana",
			compressible: !0
		},
		"application/jscontact+json": {
			source: "iana",
			compressible: !0
		},
		"application/json": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["json", "map"]
		},
		"application/json-patch+json": {
			source: "iana",
			compressible: !0
		},
		"application/json-seq": { source: "iana" },
		"application/json5": { extensions: ["json5"] },
		"application/jsonml+json": {
			source: "apache",
			compressible: !0,
			extensions: ["jsonml"]
		},
		"application/jsonpath": { source: "iana" },
		"application/jwk+json": {
			source: "iana",
			compressible: !0
		},
		"application/jwk-set+json": {
			source: "iana",
			compressible: !0
		},
		"application/jwk-set+jwt": { source: "iana" },
		"application/jwt": { source: "iana" },
		"application/kpml-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/kpml-response+xml": {
			source: "iana",
			compressible: !0
		},
		"application/ld+json": {
			source: "iana",
			compressible: !0,
			extensions: ["jsonld"]
		},
		"application/lgr+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["lgr"]
		},
		"application/link-format": { source: "iana" },
		"application/linkset": { source: "iana" },
		"application/linkset+json": {
			source: "iana",
			compressible: !0
		},
		"application/load-control+xml": {
			source: "iana",
			compressible: !0
		},
		"application/logout+jwt": { source: "iana" },
		"application/lost+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["lostxml"]
		},
		"application/lostsync+xml": {
			source: "iana",
			compressible: !0
		},
		"application/lpf+zip": {
			source: "iana",
			compressible: !1
		},
		"application/lxf": { source: "iana" },
		"application/mac-binhex40": {
			source: "iana",
			extensions: ["hqx"]
		},
		"application/mac-compactpro": {
			source: "apache",
			extensions: ["cpt"]
		},
		"application/macwriteii": { source: "iana" },
		"application/mads+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mads"]
		},
		"application/manifest+json": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["webmanifest"]
		},
		"application/marc": {
			source: "iana",
			extensions: ["mrc"]
		},
		"application/marcxml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mrcx"]
		},
		"application/mathematica": {
			source: "iana",
			extensions: [
				"ma",
				"nb",
				"mb"
			]
		},
		"application/mathml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mathml"]
		},
		"application/mathml-content+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mathml-presentation+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-associated-procedure-description+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-deregister+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-envelope+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-msk+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-msk-response+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-protection-description+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-reception-report+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-register+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-register-response+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-schedule+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbms-user-service-description+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mbox": {
			source: "iana",
			extensions: ["mbox"]
		},
		"application/media-policy-dataset+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mpf"]
		},
		"application/media_control+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mediaservercontrol+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mscml"]
		},
		"application/merge-patch+json": {
			source: "iana",
			compressible: !0
		},
		"application/metalink+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["metalink"]
		},
		"application/metalink4+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["meta4"]
		},
		"application/mets+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mets"]
		},
		"application/mf4": { source: "iana" },
		"application/mikey": { source: "iana" },
		"application/mipc": { source: "iana" },
		"application/missing-blocks+cbor-seq": { source: "iana" },
		"application/mmt-aei+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["maei"]
		},
		"application/mmt-usd+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["musd"]
		},
		"application/mods+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mods"]
		},
		"application/moss-keys": { source: "iana" },
		"application/moss-signature": { source: "iana" },
		"application/mosskey-data": { source: "iana" },
		"application/mosskey-request": { source: "iana" },
		"application/mp21": {
			source: "iana",
			extensions: ["m21", "mp21"]
		},
		"application/mp4": {
			source: "iana",
			extensions: [
				"mp4",
				"mpg4",
				"mp4s",
				"m4p"
			]
		},
		"application/mpeg4-generic": { source: "iana" },
		"application/mpeg4-iod": { source: "iana" },
		"application/mpeg4-iod-xmt": { source: "iana" },
		"application/mrb-consumer+xml": {
			source: "iana",
			compressible: !0
		},
		"application/mrb-publish+xml": {
			source: "iana",
			compressible: !0
		},
		"application/msc-ivr+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/msc-mixer+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/msix": {
			compressible: !1,
			extensions: ["msix"]
		},
		"application/msixbundle": {
			compressible: !1,
			extensions: ["msixbundle"]
		},
		"application/msword": {
			source: "iana",
			compressible: !1,
			extensions: ["doc", "dot"]
		},
		"application/mud+json": {
			source: "iana",
			compressible: !0
		},
		"application/multipart-core": { source: "iana" },
		"application/mxf": {
			source: "iana",
			extensions: ["mxf"]
		},
		"application/n-quads": {
			source: "iana",
			extensions: ["nq"]
		},
		"application/n-triples": {
			source: "iana",
			extensions: ["nt"]
		},
		"application/nasdata": { source: "iana" },
		"application/news-checkgroups": {
			source: "iana",
			charset: "US-ASCII"
		},
		"application/news-groupinfo": {
			source: "iana",
			charset: "US-ASCII"
		},
		"application/news-transmission": { source: "iana" },
		"application/nlsml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/node": {
			source: "iana",
			extensions: ["cjs"]
		},
		"application/nss": { source: "iana" },
		"application/oauth-authz-req+jwt": { source: "iana" },
		"application/oblivious-dns-message": { source: "iana" },
		"application/ocsp-request": { source: "iana" },
		"application/ocsp-response": { source: "iana" },
		"application/octet-stream": {
			source: "iana",
			compressible: !0,
			extensions: [
				"bin",
				"dms",
				"lrf",
				"mar",
				"so",
				"dist",
				"distz",
				"pkg",
				"bpk",
				"dump",
				"elc",
				"deploy",
				"exe",
				"dll",
				"deb",
				"dmg",
				"iso",
				"img",
				"msi",
				"msp",
				"msm",
				"buffer"
			]
		},
		"application/oda": {
			source: "iana",
			extensions: ["oda"]
		},
		"application/odm+xml": {
			source: "iana",
			compressible: !0
		},
		"application/odx": { source: "iana" },
		"application/oebps-package+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["opf"]
		},
		"application/ogg": {
			source: "iana",
			compressible: !1,
			extensions: ["ogx"]
		},
		"application/ohttp-keys": { source: "iana" },
		"application/omdoc+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["omdoc"]
		},
		"application/onenote": {
			source: "apache",
			extensions: [
				"onetoc",
				"onetoc2",
				"onetmp",
				"onepkg",
				"one",
				"onea"
			]
		},
		"application/opc-nodeset+xml": {
			source: "iana",
			compressible: !0
		},
		"application/oscore": { source: "iana" },
		"application/oxps": {
			source: "iana",
			extensions: ["oxps"]
		},
		"application/p21": { source: "iana" },
		"application/p21+zip": {
			source: "iana",
			compressible: !1
		},
		"application/p2p-overlay+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["relo"]
		},
		"application/parityfec": { source: "iana" },
		"application/passport": { source: "iana" },
		"application/patch-ops-error+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xer"]
		},
		"application/pdf": {
			source: "iana",
			compressible: !1,
			extensions: ["pdf"]
		},
		"application/pdx": { source: "iana" },
		"application/pem-certificate-chain": { source: "iana" },
		"application/pgp-encrypted": {
			source: "iana",
			compressible: !1,
			extensions: ["pgp"]
		},
		"application/pgp-keys": {
			source: "iana",
			extensions: ["asc"]
		},
		"application/pgp-signature": {
			source: "iana",
			extensions: ["sig", "asc"]
		},
		"application/pics-rules": {
			source: "apache",
			extensions: ["prf"]
		},
		"application/pidf+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/pidf-diff+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/pkcs10": {
			source: "iana",
			extensions: ["p10"]
		},
		"application/pkcs12": { source: "iana" },
		"application/pkcs7-mime": {
			source: "iana",
			extensions: ["p7m", "p7c"]
		},
		"application/pkcs7-signature": {
			source: "iana",
			extensions: ["p7s"]
		},
		"application/pkcs8": {
			source: "iana",
			extensions: ["p8"]
		},
		"application/pkcs8-encrypted": { source: "iana" },
		"application/pkix-attr-cert": {
			source: "iana",
			extensions: ["ac"]
		},
		"application/pkix-cert": {
			source: "iana",
			extensions: ["cer"]
		},
		"application/pkix-crl": {
			source: "iana",
			extensions: ["crl"]
		},
		"application/pkix-pkipath": {
			source: "iana",
			extensions: ["pkipath"]
		},
		"application/pkixcmp": {
			source: "iana",
			extensions: ["pki"]
		},
		"application/pls+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["pls"]
		},
		"application/poc-settings+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/postscript": {
			source: "iana",
			compressible: !0,
			extensions: [
				"ai",
				"eps",
				"ps"
			]
		},
		"application/ppsp-tracker+json": {
			source: "iana",
			compressible: !0
		},
		"application/private-token-issuer-directory": { source: "iana" },
		"application/private-token-request": { source: "iana" },
		"application/private-token-response": { source: "iana" },
		"application/problem+json": {
			source: "iana",
			compressible: !0
		},
		"application/problem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/provenance+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["provx"]
		},
		"application/provided-claims+jwt": { source: "iana" },
		"application/prs.alvestrand.titrax-sheet": { source: "iana" },
		"application/prs.cww": {
			source: "iana",
			extensions: ["cww"]
		},
		"application/prs.cyn": {
			source: "iana",
			charset: "7-BIT"
		},
		"application/prs.hpub+zip": {
			source: "iana",
			compressible: !1
		},
		"application/prs.implied-document+xml": {
			source: "iana",
			compressible: !0
		},
		"application/prs.implied-executable": { source: "iana" },
		"application/prs.implied-object+json": {
			source: "iana",
			compressible: !0
		},
		"application/prs.implied-object+json-seq": { source: "iana" },
		"application/prs.implied-object+yaml": { source: "iana" },
		"application/prs.implied-structure": { source: "iana" },
		"application/prs.mayfile": { source: "iana" },
		"application/prs.nprend": { source: "iana" },
		"application/prs.plucker": { source: "iana" },
		"application/prs.rdf-xml-crypt": { source: "iana" },
		"application/prs.vcfbzip2": { source: "iana" },
		"application/prs.xsf+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xsf"]
		},
		"application/pskc+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["pskcxml"]
		},
		"application/pvd+json": {
			source: "iana",
			compressible: !0
		},
		"application/qsig": { source: "iana" },
		"application/raml+yaml": {
			compressible: !0,
			extensions: ["raml"]
		},
		"application/raptorfec": { source: "iana" },
		"application/rdap+json": {
			source: "iana",
			compressible: !0
		},
		"application/rdf+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rdf", "owl"]
		},
		"application/reginfo+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rif"]
		},
		"application/relax-ng-compact-syntax": {
			source: "iana",
			extensions: ["rnc"]
		},
		"application/remote-printing": { source: "apache" },
		"application/reputon+json": {
			source: "iana",
			compressible: !0
		},
		"application/resolve-response+jwt": { source: "iana" },
		"application/resource-lists+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rl"]
		},
		"application/resource-lists-diff+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rld"]
		},
		"application/rfc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/riscos": { source: "iana" },
		"application/rlmi+xml": {
			source: "iana",
			compressible: !0
		},
		"application/rls-services+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rs"]
		},
		"application/route-apd+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rapd"]
		},
		"application/route-s-tsid+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["sls"]
		},
		"application/route-usd+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rusd"]
		},
		"application/rpki-checklist": { source: "iana" },
		"application/rpki-ghostbusters": {
			source: "iana",
			extensions: ["gbr"]
		},
		"application/rpki-manifest": {
			source: "iana",
			extensions: ["mft"]
		},
		"application/rpki-publication": { source: "iana" },
		"application/rpki-roa": {
			source: "iana",
			extensions: ["roa"]
		},
		"application/rpki-signed-tal": { source: "iana" },
		"application/rpki-updown": { source: "iana" },
		"application/rsd+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["rsd"]
		},
		"application/rss+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["rss"]
		},
		"application/rtf": {
			source: "iana",
			compressible: !0,
			extensions: ["rtf"]
		},
		"application/rtploopback": { source: "iana" },
		"application/rtx": { source: "iana" },
		"application/samlassertion+xml": {
			source: "iana",
			compressible: !0
		},
		"application/samlmetadata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/sarif+json": {
			source: "iana",
			compressible: !0
		},
		"application/sarif-external-properties+json": {
			source: "iana",
			compressible: !0
		},
		"application/sbe": { source: "iana" },
		"application/sbml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["sbml"]
		},
		"application/scaip+xml": {
			source: "iana",
			compressible: !0
		},
		"application/scim+json": {
			source: "iana",
			compressible: !0
		},
		"application/scvp-cv-request": {
			source: "iana",
			extensions: ["scq"]
		},
		"application/scvp-cv-response": {
			source: "iana",
			extensions: ["scs"]
		},
		"application/scvp-vp-request": {
			source: "iana",
			extensions: ["spq"]
		},
		"application/scvp-vp-response": {
			source: "iana",
			extensions: ["spp"]
		},
		"application/sdp": {
			source: "iana",
			extensions: ["sdp"]
		},
		"application/secevent+jwt": { source: "iana" },
		"application/senml+cbor": { source: "iana" },
		"application/senml+json": {
			source: "iana",
			compressible: !0
		},
		"application/senml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["senmlx"]
		},
		"application/senml-etch+cbor": { source: "iana" },
		"application/senml-etch+json": {
			source: "iana",
			compressible: !0
		},
		"application/senml-exi": { source: "iana" },
		"application/sensml+cbor": { source: "iana" },
		"application/sensml+json": {
			source: "iana",
			compressible: !0
		},
		"application/sensml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["sensmlx"]
		},
		"application/sensml-exi": { source: "iana" },
		"application/sep+xml": {
			source: "iana",
			compressible: !0
		},
		"application/sep-exi": { source: "iana" },
		"application/session-info": { source: "iana" },
		"application/set-payment": { source: "iana" },
		"application/set-payment-initiation": {
			source: "iana",
			extensions: ["setpay"]
		},
		"application/set-registration": { source: "iana" },
		"application/set-registration-initiation": {
			source: "iana",
			extensions: ["setreg"]
		},
		"application/sgml": { source: "iana" },
		"application/sgml-open-catalog": { source: "iana" },
		"application/shf+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["shf"]
		},
		"application/sieve": {
			source: "iana",
			extensions: ["siv", "sieve"]
		},
		"application/simple-filter+xml": {
			source: "iana",
			compressible: !0
		},
		"application/simple-message-summary": { source: "iana" },
		"application/simplesymbolcontainer": { source: "iana" },
		"application/sipc": { source: "iana" },
		"application/slate": { source: "iana" },
		"application/smil": { source: "apache" },
		"application/smil+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["smi", "smil"]
		},
		"application/smpte336m": { source: "iana" },
		"application/soap+fastinfoset": { source: "iana" },
		"application/soap+xml": {
			source: "iana",
			compressible: !0
		},
		"application/sparql-query": {
			source: "iana",
			extensions: ["rq"]
		},
		"application/sparql-results+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["srx"]
		},
		"application/spdx+json": {
			source: "iana",
			compressible: !0
		},
		"application/spirits-event+xml": {
			source: "iana",
			compressible: !0
		},
		"application/sql": {
			source: "iana",
			extensions: ["sql"]
		},
		"application/srgs": {
			source: "iana",
			extensions: ["gram"]
		},
		"application/srgs+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["grxml"]
		},
		"application/sru+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["sru"]
		},
		"application/ssdl+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["ssdl"]
		},
		"application/sslkeylogfile": { source: "iana" },
		"application/ssml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["ssml"]
		},
		"application/st2110-41": { source: "iana" },
		"application/stix+json": {
			source: "iana",
			compressible: !0
		},
		"application/stratum": { source: "iana" },
		"application/swid+cbor": { source: "iana" },
		"application/swid+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["swidtag"]
		},
		"application/tamp-apex-update": { source: "iana" },
		"application/tamp-apex-update-confirm": { source: "iana" },
		"application/tamp-community-update": { source: "iana" },
		"application/tamp-community-update-confirm": { source: "iana" },
		"application/tamp-error": { source: "iana" },
		"application/tamp-sequence-adjust": { source: "iana" },
		"application/tamp-sequence-adjust-confirm": { source: "iana" },
		"application/tamp-status-query": { source: "iana" },
		"application/tamp-status-response": { source: "iana" },
		"application/tamp-update": { source: "iana" },
		"application/tamp-update-confirm": { source: "iana" },
		"application/tar": { compressible: !0 },
		"application/taxii+json": {
			source: "iana",
			compressible: !0
		},
		"application/td+json": {
			source: "iana",
			compressible: !0
		},
		"application/tei+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["tei", "teicorpus"]
		},
		"application/tetra_isi": { source: "iana" },
		"application/thraud+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["tfi"]
		},
		"application/timestamp-query": { source: "iana" },
		"application/timestamp-reply": { source: "iana" },
		"application/timestamped-data": {
			source: "iana",
			extensions: ["tsd"]
		},
		"application/tlsrpt+gzip": { source: "iana" },
		"application/tlsrpt+json": {
			source: "iana",
			compressible: !0
		},
		"application/tm+json": {
			source: "iana",
			compressible: !0
		},
		"application/tnauthlist": { source: "iana" },
		"application/toc+cbor": { source: "iana" },
		"application/token-introspection+jwt": { source: "iana" },
		"application/toml": {
			source: "iana",
			compressible: !0,
			extensions: ["toml"]
		},
		"application/trickle-ice-sdpfrag": { source: "iana" },
		"application/trig": {
			source: "iana",
			extensions: ["trig"]
		},
		"application/trust-chain+json": {
			source: "iana",
			compressible: !0
		},
		"application/trust-mark+jwt": { source: "iana" },
		"application/trust-mark-delegation+jwt": { source: "iana" },
		"application/ttml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["ttml"]
		},
		"application/tve-trigger": { source: "iana" },
		"application/tzif": { source: "iana" },
		"application/tzif-leap": { source: "iana" },
		"application/ubjson": {
			compressible: !1,
			extensions: ["ubj"]
		},
		"application/uccs+cbor": { source: "iana" },
		"application/ujcs+json": {
			source: "iana",
			compressible: !0
		},
		"application/ulpfec": { source: "iana" },
		"application/urc-grpsheet+xml": {
			source: "iana",
			compressible: !0
		},
		"application/urc-ressheet+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["rsheet"]
		},
		"application/urc-targetdesc+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["td"]
		},
		"application/urc-uisocketdesc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vc": { source: "iana" },
		"application/vc+cose": { source: "iana" },
		"application/vc+jwt": { source: "iana" },
		"application/vcard+json": {
			source: "iana",
			compressible: !0
		},
		"application/vcard+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vemmi": { source: "iana" },
		"application/vividence.scriptfile": { source: "apache" },
		"application/vnd.1000minds.decision-model+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["1km"]
		},
		"application/vnd.1ob": { source: "iana" },
		"application/vnd.3gpp-prose+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp-prose-pc3a+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp-prose-pc3ach+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp-prose-pc3ch+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp-prose-pc8+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp-v2x-local-service-information": { source: "iana" },
		"application/vnd.3gpp.5gnas": { source: "iana" },
		"application/vnd.3gpp.5gsa2x": { source: "iana" },
		"application/vnd.3gpp.5gsa2x-local-service-information": { source: "iana" },
		"application/vnd.3gpp.5gsv2x": { source: "iana" },
		"application/vnd.3gpp.5gsv2x-local-service-information": { source: "iana" },
		"application/vnd.3gpp.access-transfer-events+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.bsf+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.crs+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.current-location-discovery+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.gmop+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.gtpc": { source: "iana" },
		"application/vnd.3gpp.interworking-data": { source: "iana" },
		"application/vnd.3gpp.lpp": { source: "iana" },
		"application/vnd.3gpp.mc-signalling-ear": { source: "iana" },
		"application/vnd.3gpp.mcdata-affiliation-command+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-msgstore-ctrl-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-payload": { source: "iana" },
		"application/vnd.3gpp.mcdata-regroup+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-service-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-signalling": { source: "iana" },
		"application/vnd.3gpp.mcdata-ue-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcdata-user-profile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-affiliation-command+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-floor-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-location-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-mbms-usage-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-regroup+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-service-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-signed+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-ue-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-ue-init-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcptt-user-profile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-affiliation-command+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-location-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-mbms-usage-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-regroup+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-service-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-transmission-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-ue-config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mcvideo-user-profile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.mid-call+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.ngap": { source: "iana" },
		"application/vnd.3gpp.pfcp": { source: "iana" },
		"application/vnd.3gpp.pic-bw-large": {
			source: "iana",
			extensions: ["plb"]
		},
		"application/vnd.3gpp.pic-bw-small": {
			source: "iana",
			extensions: ["psb"]
		},
		"application/vnd.3gpp.pic-bw-var": {
			source: "iana",
			extensions: ["pvb"]
		},
		"application/vnd.3gpp.pinapp-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.s1ap": { source: "iana" },
		"application/vnd.3gpp.seal-group-doc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-location-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-mbms-usage-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-network-qos-management-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-ue-config-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-unicast-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.seal-user-profile-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.sms": { source: "iana" },
		"application/vnd.3gpp.sms+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.srvcc-ext+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.srvcc-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.state-and-event-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.ussd+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp.v2x": { source: "iana" },
		"application/vnd.3gpp.vae-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp2.bcmcsinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.3gpp2.sms": { source: "iana" },
		"application/vnd.3gpp2.tcap": {
			source: "iana",
			extensions: ["tcap"]
		},
		"application/vnd.3lightssoftware.imagescal": { source: "iana" },
		"application/vnd.3m.post-it-notes": {
			source: "iana",
			extensions: ["pwn"]
		},
		"application/vnd.accpac.simply.aso": {
			source: "iana",
			extensions: ["aso"]
		},
		"application/vnd.accpac.simply.imp": {
			source: "iana",
			extensions: ["imp"]
		},
		"application/vnd.acm.addressxfer+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.acm.chatbot+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.acucobol": {
			source: "iana",
			extensions: ["acu"]
		},
		"application/vnd.acucorp": {
			source: "iana",
			extensions: ["atc", "acutc"]
		},
		"application/vnd.adobe.air-application-installer-package+zip": {
			source: "apache",
			compressible: !1,
			extensions: ["air"]
		},
		"application/vnd.adobe.flash.movie": { source: "iana" },
		"application/vnd.adobe.formscentral.fcdt": {
			source: "iana",
			extensions: ["fcdt"]
		},
		"application/vnd.adobe.fxp": {
			source: "iana",
			extensions: ["fxp", "fxpl"]
		},
		"application/vnd.adobe.partial-upload": { source: "iana" },
		"application/vnd.adobe.xdp+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xdp"]
		},
		"application/vnd.adobe.xfdf": {
			source: "apache",
			extensions: ["xfdf"]
		},
		"application/vnd.aether.imp": { source: "iana" },
		"application/vnd.afpc.afplinedata": { source: "iana" },
		"application/vnd.afpc.afplinedata-pagedef": { source: "iana" },
		"application/vnd.afpc.cmoca-cmresource": { source: "iana" },
		"application/vnd.afpc.foca-charset": { source: "iana" },
		"application/vnd.afpc.foca-codedfont": { source: "iana" },
		"application/vnd.afpc.foca-codepage": { source: "iana" },
		"application/vnd.afpc.modca": { source: "iana" },
		"application/vnd.afpc.modca-cmtable": { source: "iana" },
		"application/vnd.afpc.modca-formdef": { source: "iana" },
		"application/vnd.afpc.modca-mediummap": { source: "iana" },
		"application/vnd.afpc.modca-objectcontainer": { source: "iana" },
		"application/vnd.afpc.modca-overlay": { source: "iana" },
		"application/vnd.afpc.modca-pagesegment": { source: "iana" },
		"application/vnd.age": {
			source: "iana",
			extensions: ["age"]
		},
		"application/vnd.ah-barcode": { source: "apache" },
		"application/vnd.ahead.space": {
			source: "iana",
			extensions: ["ahead"]
		},
		"application/vnd.airzip.filesecure.azf": {
			source: "iana",
			extensions: ["azf"]
		},
		"application/vnd.airzip.filesecure.azs": {
			source: "iana",
			extensions: ["azs"]
		},
		"application/vnd.amadeus+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.amazon.ebook": {
			source: "apache",
			extensions: ["azw"]
		},
		"application/vnd.amazon.mobi8-ebook": { source: "iana" },
		"application/vnd.americandynamics.acc": {
			source: "iana",
			extensions: ["acc"]
		},
		"application/vnd.amiga.ami": {
			source: "iana",
			extensions: ["ami"]
		},
		"application/vnd.amundsen.maze+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.android.ota": { source: "iana" },
		"application/vnd.android.package-archive": {
			source: "apache",
			compressible: !1,
			extensions: ["apk"]
		},
		"application/vnd.anki": { source: "iana" },
		"application/vnd.anser-web-certificate-issue-initiation": {
			source: "iana",
			extensions: ["cii"]
		},
		"application/vnd.anser-web-funds-transfer-initiation": {
			source: "apache",
			extensions: ["fti"]
		},
		"application/vnd.antix.game-component": {
			source: "iana",
			extensions: ["atx"]
		},
		"application/vnd.apache.arrow.file": { source: "iana" },
		"application/vnd.apache.arrow.stream": { source: "iana" },
		"application/vnd.apache.parquet": { source: "iana" },
		"application/vnd.apache.thrift.binary": { source: "iana" },
		"application/vnd.apache.thrift.compact": { source: "iana" },
		"application/vnd.apache.thrift.json": { source: "iana" },
		"application/vnd.apexlang": { source: "iana" },
		"application/vnd.api+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.aplextor.warrp+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.apothekende.reservation+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.apple.installer+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["mpkg"]
		},
		"application/vnd.apple.keynote": {
			source: "iana",
			extensions: ["key"]
		},
		"application/vnd.apple.mpegurl": {
			source: "iana",
			extensions: ["m3u8"]
		},
		"application/vnd.apple.numbers": {
			source: "iana",
			extensions: ["numbers"]
		},
		"application/vnd.apple.pages": {
			source: "iana",
			extensions: ["pages"]
		},
		"application/vnd.apple.pkpass": {
			compressible: !1,
			extensions: ["pkpass"]
		},
		"application/vnd.arastra.swi": { source: "apache" },
		"application/vnd.aristanetworks.swi": {
			source: "iana",
			extensions: ["swi"]
		},
		"application/vnd.artisan+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.artsquare": { source: "iana" },
		"application/vnd.astraea-software.iota": {
			source: "iana",
			extensions: ["iota"]
		},
		"application/vnd.audiograph": {
			source: "iana",
			extensions: ["aep"]
		},
		"application/vnd.autodesk.fbx": { extensions: ["fbx"] },
		"application/vnd.autopackage": { source: "iana" },
		"application/vnd.avalon+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.avistar+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.balsamiq.bmml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["bmml"]
		},
		"application/vnd.balsamiq.bmpr": { source: "iana" },
		"application/vnd.banana-accounting": { source: "iana" },
		"application/vnd.bbf.usp.error": { source: "iana" },
		"application/vnd.bbf.usp.msg": { source: "iana" },
		"application/vnd.bbf.usp.msg+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.bekitzur-stech+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.belightsoft.lhzd+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.belightsoft.lhzl+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.bint.med-content": { source: "iana" },
		"application/vnd.biopax.rdf+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.blink-idb-value-wrapper": { source: "iana" },
		"application/vnd.blueice.multipass": {
			source: "iana",
			extensions: ["mpm"]
		},
		"application/vnd.bluetooth.ep.oob": { source: "iana" },
		"application/vnd.bluetooth.le.oob": { source: "iana" },
		"application/vnd.bmi": {
			source: "iana",
			extensions: ["bmi"]
		},
		"application/vnd.bpf": { source: "iana" },
		"application/vnd.bpf3": { source: "iana" },
		"application/vnd.businessobjects": {
			source: "iana",
			extensions: ["rep"]
		},
		"application/vnd.byu.uapi+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.bzip3": { source: "iana" },
		"application/vnd.c3voc.schedule+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cab-jscript": { source: "iana" },
		"application/vnd.canon-cpdl": { source: "iana" },
		"application/vnd.canon-lips": { source: "iana" },
		"application/vnd.capasystems-pg+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cendio.thinlinc.clientconf": { source: "iana" },
		"application/vnd.century-systems.tcp_stream": { source: "iana" },
		"application/vnd.chemdraw+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["cdxml"]
		},
		"application/vnd.chess-pgn": { source: "iana" },
		"application/vnd.chipnuts.karaoke-mmd": {
			source: "iana",
			extensions: ["mmd"]
		},
		"application/vnd.ciedi": { source: "iana" },
		"application/vnd.cinderella": {
			source: "iana",
			extensions: ["cdy"]
		},
		"application/vnd.cirpack.isdn-ext": { source: "iana" },
		"application/vnd.citationstyles.style+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["csl"]
		},
		"application/vnd.claymore": {
			source: "iana",
			extensions: ["cla"]
		},
		"application/vnd.cloanto.rp9": {
			source: "iana",
			extensions: ["rp9"]
		},
		"application/vnd.clonk.c4group": {
			source: "iana",
			extensions: [
				"c4g",
				"c4d",
				"c4f",
				"c4p",
				"c4u"
			]
		},
		"application/vnd.cluetrust.cartomobile-config": {
			source: "iana",
			extensions: ["c11amc"]
		},
		"application/vnd.cluetrust.cartomobile-config-pkg": {
			source: "iana",
			extensions: ["c11amz"]
		},
		"application/vnd.cncf.helm.chart.content.v1.tar+gzip": { source: "iana" },
		"application/vnd.cncf.helm.chart.provenance.v1.prov": { source: "iana" },
		"application/vnd.cncf.helm.config.v1+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.coffeescript": { source: "iana" },
		"application/vnd.collabio.xodocuments.document": { source: "iana" },
		"application/vnd.collabio.xodocuments.document-template": { source: "iana" },
		"application/vnd.collabio.xodocuments.presentation": { source: "iana" },
		"application/vnd.collabio.xodocuments.presentation-template": { source: "iana" },
		"application/vnd.collabio.xodocuments.spreadsheet": { source: "iana" },
		"application/vnd.collabio.xodocuments.spreadsheet-template": { source: "iana" },
		"application/vnd.collection+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.collection.doc+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.collection.next+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.comicbook+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.comicbook-rar": { source: "iana" },
		"application/vnd.commerce-battelle": { source: "iana" },
		"application/vnd.commonspace": {
			source: "iana",
			extensions: ["csp"]
		},
		"application/vnd.contact.cmsg": {
			source: "iana",
			extensions: ["cdbcmsg"]
		},
		"application/vnd.coreos.ignition+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cosmocaller": {
			source: "iana",
			extensions: ["cmc"]
		},
		"application/vnd.crick.clicker": {
			source: "iana",
			extensions: ["clkx"]
		},
		"application/vnd.crick.clicker.keyboard": {
			source: "iana",
			extensions: ["clkk"]
		},
		"application/vnd.crick.clicker.palette": {
			source: "iana",
			extensions: ["clkp"]
		},
		"application/vnd.crick.clicker.template": {
			source: "iana",
			extensions: ["clkt"]
		},
		"application/vnd.crick.clicker.wordbank": {
			source: "iana",
			extensions: ["clkw"]
		},
		"application/vnd.criticaltools.wbs+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["wbs"]
		},
		"application/vnd.cryptii.pipe+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.crypto-shade-file": { source: "iana" },
		"application/vnd.cryptomator.encrypted": { source: "iana" },
		"application/vnd.cryptomator.vault": { source: "iana" },
		"application/vnd.ctc-posml": {
			source: "iana",
			extensions: ["pml"]
		},
		"application/vnd.ctct.ws+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cups-pdf": { source: "iana" },
		"application/vnd.cups-postscript": { source: "iana" },
		"application/vnd.cups-ppd": {
			source: "iana",
			extensions: ["ppd"]
		},
		"application/vnd.cups-raster": { source: "iana" },
		"application/vnd.cups-raw": { source: "iana" },
		"application/vnd.curl": { source: "iana" },
		"application/vnd.curl.car": {
			source: "apache",
			extensions: ["car"]
		},
		"application/vnd.curl.pcurl": {
			source: "apache",
			extensions: ["pcurl"]
		},
		"application/vnd.cyan.dean.root+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cybank": { source: "iana" },
		"application/vnd.cyclonedx+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.cyclonedx+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.d2l.coursepackage1p0+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.d3m-dataset": { source: "iana" },
		"application/vnd.d3m-problem": { source: "iana" },
		"application/vnd.dart": {
			source: "iana",
			compressible: !0,
			extensions: ["dart"]
		},
		"application/vnd.data-vision.rdz": {
			source: "iana",
			extensions: ["rdz"]
		},
		"application/vnd.datalog": { source: "iana" },
		"application/vnd.datapackage+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dataresource+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dbf": {
			source: "iana",
			extensions: ["dbf"]
		},
		"application/vnd.dcmp+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["dcmp"]
		},
		"application/vnd.debian.binary-package": { source: "iana" },
		"application/vnd.dece.data": {
			source: "iana",
			extensions: [
				"uvf",
				"uvvf",
				"uvd",
				"uvvd"
			]
		},
		"application/vnd.dece.ttml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["uvt", "uvvt"]
		},
		"application/vnd.dece.unspecified": {
			source: "iana",
			extensions: ["uvx", "uvvx"]
		},
		"application/vnd.dece.zip": {
			source: "iana",
			extensions: ["uvz", "uvvz"]
		},
		"application/vnd.denovo.fcselayout-link": {
			source: "iana",
			extensions: ["fe_launch"]
		},
		"application/vnd.desmume.movie": { source: "iana" },
		"application/vnd.dir-bi.plate-dl-nosuffix": { source: "iana" },
		"application/vnd.dm.delegation+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dna": {
			source: "iana",
			extensions: ["dna"]
		},
		"application/vnd.document+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dolby.mlp": {
			source: "apache",
			extensions: ["mlp"]
		},
		"application/vnd.dolby.mobile.1": { source: "iana" },
		"application/vnd.dolby.mobile.2": { source: "iana" },
		"application/vnd.doremir.scorecloud-binary-document": { source: "iana" },
		"application/vnd.dpgraph": {
			source: "iana",
			extensions: ["dpg"]
		},
		"application/vnd.dreamfactory": {
			source: "iana",
			extensions: ["dfac"]
		},
		"application/vnd.drive+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ds-keypoint": {
			source: "apache",
			extensions: ["kpxx"]
		},
		"application/vnd.dtg.local": { source: "iana" },
		"application/vnd.dtg.local.flash": { source: "iana" },
		"application/vnd.dtg.local.html": { source: "iana" },
		"application/vnd.dvb.ait": {
			source: "iana",
			extensions: ["ait"]
		},
		"application/vnd.dvb.dvbisl+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.dvbj": { source: "iana" },
		"application/vnd.dvb.esgcontainer": { source: "iana" },
		"application/vnd.dvb.ipdcdftnotifaccess": { source: "iana" },
		"application/vnd.dvb.ipdcesgaccess": { source: "iana" },
		"application/vnd.dvb.ipdcesgaccess2": { source: "iana" },
		"application/vnd.dvb.ipdcesgpdd": { source: "iana" },
		"application/vnd.dvb.ipdcroaming": { source: "iana" },
		"application/vnd.dvb.iptv.alfec-base": { source: "iana" },
		"application/vnd.dvb.iptv.alfec-enhancement": { source: "iana" },
		"application/vnd.dvb.notif-aggregate-root+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-container+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-generic+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-ia-msglist+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-ia-registration-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-ia-registration-response+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.notif-init+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.dvb.pfr": { source: "iana" },
		"application/vnd.dvb.service": {
			source: "iana",
			extensions: ["svc"]
		},
		"application/vnd.dxr": { source: "iana" },
		"application/vnd.dynageo": {
			source: "iana",
			extensions: ["geo"]
		},
		"application/vnd.dzr": { source: "iana" },
		"application/vnd.easykaraoke.cdgdownload": { source: "iana" },
		"application/vnd.ecdis-update": { source: "iana" },
		"application/vnd.ecip.rlp": { source: "iana" },
		"application/vnd.eclipse.ditto+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ecowin.chart": {
			source: "iana",
			extensions: ["mag"]
		},
		"application/vnd.ecowin.filerequest": { source: "iana" },
		"application/vnd.ecowin.fileupdate": { source: "iana" },
		"application/vnd.ecowin.series": { source: "iana" },
		"application/vnd.ecowin.seriesrequest": { source: "iana" },
		"application/vnd.ecowin.seriesupdate": { source: "iana" },
		"application/vnd.efi.img": { source: "iana" },
		"application/vnd.efi.iso": { source: "iana" },
		"application/vnd.eln+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.emclient.accessrequest+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.enliven": {
			source: "iana",
			extensions: ["nml"]
		},
		"application/vnd.enphase.envoy": { source: "iana" },
		"application/vnd.eprints.data+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.epson.esf": {
			source: "iana",
			extensions: ["esf"]
		},
		"application/vnd.epson.msf": {
			source: "iana",
			extensions: ["msf"]
		},
		"application/vnd.epson.quickanime": {
			source: "iana",
			extensions: ["qam"]
		},
		"application/vnd.epson.salt": {
			source: "iana",
			extensions: ["slt"]
		},
		"application/vnd.epson.ssf": {
			source: "iana",
			extensions: ["ssf"]
		},
		"application/vnd.ericsson.quickcall": { source: "iana" },
		"application/vnd.erofs": { source: "iana" },
		"application/vnd.espass-espass+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.eszigno3+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["es3", "et3"]
		},
		"application/vnd.etsi.aoc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.asic-e+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.etsi.asic-s+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.etsi.cug+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvcommand+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvdiscovery+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvprofile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvsad-bc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvsad-cod+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvsad-npvr+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvservice+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvsync+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.iptvueprofile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.mcid+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.mheg5": { source: "iana" },
		"application/vnd.etsi.overload-control-policy-dataset+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.pstn+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.sci+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.simservs+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.timestamp-token": { source: "iana" },
		"application/vnd.etsi.tsl+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.etsi.tsl.der": { source: "iana" },
		"application/vnd.eu.kasparian.car+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.eudora.data": { source: "iana" },
		"application/vnd.evolv.ecig.profile": { source: "iana" },
		"application/vnd.evolv.ecig.settings": { source: "iana" },
		"application/vnd.evolv.ecig.theme": { source: "iana" },
		"application/vnd.exstream-empower+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.exstream-package": { source: "iana" },
		"application/vnd.ezpix-album": {
			source: "iana",
			extensions: ["ez2"]
		},
		"application/vnd.ezpix-package": {
			source: "iana",
			extensions: ["ez3"]
		},
		"application/vnd.f-secure.mobile": { source: "iana" },
		"application/vnd.familysearch.gedcom+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.fastcopy-disk-image": { source: "iana" },
		"application/vnd.fdf": {
			source: "apache",
			extensions: ["fdf"]
		},
		"application/vnd.fdsn.mseed": {
			source: "iana",
			extensions: ["mseed"]
		},
		"application/vnd.fdsn.seed": {
			source: "iana",
			extensions: ["seed", "dataless"]
		},
		"application/vnd.fdsn.stationxml+xml": {
			source: "iana",
			charset: "XML-BASED",
			compressible: !0
		},
		"application/vnd.ffsns": { source: "iana" },
		"application/vnd.ficlab.flb+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.filmit.zfc": { source: "iana" },
		"application/vnd.fints": { source: "iana" },
		"application/vnd.firemonkeys.cloudcell": { source: "iana" },
		"application/vnd.flographit": {
			source: "iana",
			extensions: ["gph"]
		},
		"application/vnd.fluxtime.clip": {
			source: "iana",
			extensions: ["ftc"]
		},
		"application/vnd.font-fontforge-sfd": { source: "iana" },
		"application/vnd.framemaker": {
			source: "iana",
			extensions: [
				"fm",
				"frame",
				"maker",
				"book"
			]
		},
		"application/vnd.freelog.comic": { source: "iana" },
		"application/vnd.frogans.fnc": {
			source: "apache",
			extensions: ["fnc"]
		},
		"application/vnd.frogans.ltf": {
			source: "apache",
			extensions: ["ltf"]
		},
		"application/vnd.fsc.weblaunch": {
			source: "iana",
			extensions: ["fsc"]
		},
		"application/vnd.fujifilm.fb.docuworks": { source: "iana" },
		"application/vnd.fujifilm.fb.docuworks.binder": { source: "iana" },
		"application/vnd.fujifilm.fb.docuworks.container": { source: "iana" },
		"application/vnd.fujifilm.fb.jfi+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.fujitsu.oasys": {
			source: "iana",
			extensions: ["oas"]
		},
		"application/vnd.fujitsu.oasys2": {
			source: "iana",
			extensions: ["oa2"]
		},
		"application/vnd.fujitsu.oasys3": {
			source: "iana",
			extensions: ["oa3"]
		},
		"application/vnd.fujitsu.oasysgp": {
			source: "iana",
			extensions: ["fg5"]
		},
		"application/vnd.fujitsu.oasysprs": {
			source: "iana",
			extensions: ["bh2"]
		},
		"application/vnd.fujixerox.art-ex": { source: "iana" },
		"application/vnd.fujixerox.art4": { source: "iana" },
		"application/vnd.fujixerox.ddd": {
			source: "iana",
			extensions: ["ddd"]
		},
		"application/vnd.fujixerox.docuworks": {
			source: "iana",
			extensions: ["xdw"]
		},
		"application/vnd.fujixerox.docuworks.binder": {
			source: "iana",
			extensions: ["xbd"]
		},
		"application/vnd.fujixerox.docuworks.container": { source: "iana" },
		"application/vnd.fujixerox.hbpl": { source: "iana" },
		"application/vnd.fut-misnet": { source: "iana" },
		"application/vnd.futoin+cbor": { source: "iana" },
		"application/vnd.futoin+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.fuzzysheet": {
			source: "iana",
			extensions: ["fzs"]
		},
		"application/vnd.ga4gh.passport+jwt": { source: "iana" },
		"application/vnd.genomatix.tuxedo": {
			source: "iana",
			extensions: ["txd"]
		},
		"application/vnd.genozip": { source: "iana" },
		"application/vnd.gentics.grd+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.gentoo.catmetadata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.gentoo.ebuild": { source: "iana" },
		"application/vnd.gentoo.eclass": { source: "iana" },
		"application/vnd.gentoo.gpkg": { source: "iana" },
		"application/vnd.gentoo.manifest": { source: "iana" },
		"application/vnd.gentoo.pkgmetadata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.gentoo.xpak": { source: "iana" },
		"application/vnd.geo+json": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.geocube+xml": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.geogebra.file": {
			source: "iana",
			extensions: ["ggb"]
		},
		"application/vnd.geogebra.pinboard": { source: "iana" },
		"application/vnd.geogebra.slides": {
			source: "iana",
			extensions: ["ggs"]
		},
		"application/vnd.geogebra.tool": {
			source: "iana",
			extensions: ["ggt"]
		},
		"application/vnd.geometry-explorer": {
			source: "iana",
			extensions: ["gex", "gre"]
		},
		"application/vnd.geonext": {
			source: "iana",
			extensions: ["gxt"]
		},
		"application/vnd.geoplan": {
			source: "iana",
			extensions: ["g2w"]
		},
		"application/vnd.geospace": {
			source: "iana",
			extensions: ["g3w"]
		},
		"application/vnd.gerber": { source: "iana" },
		"application/vnd.globalplatform.card-content-mgt": { source: "iana" },
		"application/vnd.globalplatform.card-content-mgt-response": { source: "iana" },
		"application/vnd.gmx": {
			source: "iana",
			extensions: ["gmx"]
		},
		"application/vnd.gnu.taler.exchange+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.gnu.taler.merchant+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.google-apps.audio": {},
		"application/vnd.google-apps.document": {
			compressible: !1,
			extensions: ["gdoc"]
		},
		"application/vnd.google-apps.drawing": {
			compressible: !1,
			extensions: ["gdraw"]
		},
		"application/vnd.google-apps.drive-sdk": { compressible: !1 },
		"application/vnd.google-apps.file": {},
		"application/vnd.google-apps.folder": { compressible: !1 },
		"application/vnd.google-apps.form": {
			compressible: !1,
			extensions: ["gform"]
		},
		"application/vnd.google-apps.fusiontable": {},
		"application/vnd.google-apps.jam": {
			compressible: !1,
			extensions: ["gjam"]
		},
		"application/vnd.google-apps.mail-layout": {},
		"application/vnd.google-apps.map": {
			compressible: !1,
			extensions: ["gmap"]
		},
		"application/vnd.google-apps.photo": {},
		"application/vnd.google-apps.presentation": {
			compressible: !1,
			extensions: ["gslides"]
		},
		"application/vnd.google-apps.script": {
			compressible: !1,
			extensions: ["gscript"]
		},
		"application/vnd.google-apps.shortcut": {},
		"application/vnd.google-apps.site": {
			compressible: !1,
			extensions: ["gsite"]
		},
		"application/vnd.google-apps.spreadsheet": {
			compressible: !1,
			extensions: ["gsheet"]
		},
		"application/vnd.google-apps.unknown": {},
		"application/vnd.google-apps.video": {},
		"application/vnd.google-earth.kml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["kml"]
		},
		"application/vnd.google-earth.kmz": {
			source: "iana",
			compressible: !1,
			extensions: ["kmz"]
		},
		"application/vnd.gov.sk.e-form+xml": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.gov.sk.e-form+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.gov.sk.xmldatacontainer+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xdcf"]
		},
		"application/vnd.gpxsee.map+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.grafeq": {
			source: "iana",
			extensions: ["gqf", "gqs"]
		},
		"application/vnd.gridmp": { source: "iana" },
		"application/vnd.groove-account": {
			source: "iana",
			extensions: ["gac"]
		},
		"application/vnd.groove-help": {
			source: "iana",
			extensions: ["ghf"]
		},
		"application/vnd.groove-identity-message": {
			source: "iana",
			extensions: ["gim"]
		},
		"application/vnd.groove-injector": {
			source: "iana",
			extensions: ["grv"]
		},
		"application/vnd.groove-tool-message": {
			source: "iana",
			extensions: ["gtm"]
		},
		"application/vnd.groove-tool-template": {
			source: "iana",
			extensions: ["tpl"]
		},
		"application/vnd.groove-vcard": {
			source: "iana",
			extensions: ["vcg"]
		},
		"application/vnd.hal+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hal+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["hal"]
		},
		"application/vnd.handheld-entertainment+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["zmm"]
		},
		"application/vnd.hbci": {
			source: "iana",
			extensions: ["hbci"]
		},
		"application/vnd.hc+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hcl-bireports": { source: "iana" },
		"application/vnd.hdt": { source: "iana" },
		"application/vnd.heroku+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hhe.lesson-player": {
			source: "iana",
			extensions: ["les"]
		},
		"application/vnd.hp-hpgl": {
			source: "iana",
			extensions: ["hpgl"]
		},
		"application/vnd.hp-hpid": {
			source: "iana",
			extensions: ["hpid"]
		},
		"application/vnd.hp-hps": {
			source: "iana",
			extensions: ["hps"]
		},
		"application/vnd.hp-jlyt": {
			source: "iana",
			extensions: ["jlt"]
		},
		"application/vnd.hp-pcl": {
			source: "iana",
			extensions: ["pcl"]
		},
		"application/vnd.hp-pclxl": {
			source: "iana",
			extensions: ["pclxl"]
		},
		"application/vnd.hsl": { source: "iana" },
		"application/vnd.httphone": { source: "iana" },
		"application/vnd.hydrostatix.sof-data": {
			source: "iana",
			extensions: ["sfd-hdstx"]
		},
		"application/vnd.hyper+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hyper-item+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hyperdrive+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.hzn-3d-crossword": { source: "iana" },
		"application/vnd.ibm.afplinedata": { source: "apache" },
		"application/vnd.ibm.electronic-media": { source: "iana" },
		"application/vnd.ibm.minipay": {
			source: "iana",
			extensions: ["mpy"]
		},
		"application/vnd.ibm.modcap": {
			source: "apache",
			extensions: [
				"afp",
				"listafp",
				"list3820"
			]
		},
		"application/vnd.ibm.rights-management": {
			source: "iana",
			extensions: ["irm"]
		},
		"application/vnd.ibm.secure-container": {
			source: "iana",
			extensions: ["sc"]
		},
		"application/vnd.iccprofile": {
			source: "iana",
			extensions: ["icc", "icm"]
		},
		"application/vnd.ieee.1905": { source: "iana" },
		"application/vnd.igloader": {
			source: "iana",
			extensions: ["igl"]
		},
		"application/vnd.imagemeter.folder+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.imagemeter.image+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.immervision-ivp": {
			source: "iana",
			extensions: ["ivp"]
		},
		"application/vnd.immervision-ivu": {
			source: "iana",
			extensions: ["ivu"]
		},
		"application/vnd.ims.imsccv1p1": { source: "iana" },
		"application/vnd.ims.imsccv1p2": { source: "iana" },
		"application/vnd.ims.imsccv1p3": { source: "iana" },
		"application/vnd.ims.lis.v2.result+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ims.lti.v2.toolconsumerprofile+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ims.lti.v2.toolproxy+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ims.lti.v2.toolproxy.id+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ims.lti.v2.toolsettings+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ims.lti.v2.toolsettings.simple+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.informedcontrol.rms+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.informix-visionary": { source: "apache" },
		"application/vnd.infotech.project": { source: "iana" },
		"application/vnd.infotech.project+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.innopath.wamp.notification": { source: "iana" },
		"application/vnd.insors.igm": {
			source: "iana",
			extensions: ["igm"]
		},
		"application/vnd.intercon.formnet": {
			source: "iana",
			extensions: ["xpw", "xpx"]
		},
		"application/vnd.intergeo": {
			source: "iana",
			extensions: ["i2g"]
		},
		"application/vnd.intertrust.digibox": { source: "iana" },
		"application/vnd.intertrust.nncp": { source: "iana" },
		"application/vnd.intu.qbo": {
			source: "iana",
			extensions: ["qbo"]
		},
		"application/vnd.intu.qfx": {
			source: "iana",
			extensions: ["qfx"]
		},
		"application/vnd.ipfs.ipns-record": { source: "iana" },
		"application/vnd.ipld.car": { source: "iana" },
		"application/vnd.ipld.dag-cbor": { source: "iana" },
		"application/vnd.ipld.dag-json": { source: "iana" },
		"application/vnd.ipld.raw": { source: "iana" },
		"application/vnd.iptc.g2.catalogitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.conceptitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.knowledgeitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.newsitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.newsmessage+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.packageitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.iptc.g2.planningitem+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ipunplugged.rcprofile": {
			source: "iana",
			extensions: ["rcprofile"]
		},
		"application/vnd.irepository.package+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["irp"]
		},
		"application/vnd.is-xpr": {
			source: "iana",
			extensions: ["xpr"]
		},
		"application/vnd.isac.fcs": {
			source: "iana",
			extensions: ["fcs"]
		},
		"application/vnd.iso11783-10+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.jam": {
			source: "iana",
			extensions: ["jam"]
		},
		"application/vnd.japannet-directory-service": { source: "iana" },
		"application/vnd.japannet-jpnstore-wakeup": { source: "iana" },
		"application/vnd.japannet-payment-wakeup": { source: "iana" },
		"application/vnd.japannet-registration": { source: "iana" },
		"application/vnd.japannet-registration-wakeup": { source: "iana" },
		"application/vnd.japannet-setstore-wakeup": { source: "iana" },
		"application/vnd.japannet-verification": { source: "iana" },
		"application/vnd.japannet-verification-wakeup": { source: "iana" },
		"application/vnd.jcp.javame.midlet-rms": {
			source: "iana",
			extensions: ["rms"]
		},
		"application/vnd.jisp": {
			source: "iana",
			extensions: ["jisp"]
		},
		"application/vnd.joost.joda-archive": {
			source: "iana",
			extensions: ["joda"]
		},
		"application/vnd.jsk.isdn-ngn": { source: "iana" },
		"application/vnd.kahootz": {
			source: "iana",
			extensions: ["ktz", "ktr"]
		},
		"application/vnd.kde.karbon": {
			source: "iana",
			extensions: ["karbon"]
		},
		"application/vnd.kde.kchart": {
			source: "iana",
			extensions: ["chrt"]
		},
		"application/vnd.kde.kformula": {
			source: "iana",
			extensions: ["kfo"]
		},
		"application/vnd.kde.kivio": {
			source: "iana",
			extensions: ["flw"]
		},
		"application/vnd.kde.kontour": {
			source: "iana",
			extensions: ["kon"]
		},
		"application/vnd.kde.kpresenter": {
			source: "iana",
			extensions: ["kpr", "kpt"]
		},
		"application/vnd.kde.kspread": {
			source: "iana",
			extensions: ["ksp"]
		},
		"application/vnd.kde.kword": {
			source: "iana",
			extensions: ["kwd", "kwt"]
		},
		"application/vnd.kdl": { source: "iana" },
		"application/vnd.kenameaapp": {
			source: "iana",
			extensions: ["htke"]
		},
		"application/vnd.keyman.kmp+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.keyman.kmx": { source: "iana" },
		"application/vnd.kidspiration": {
			source: "iana",
			extensions: ["kia"]
		},
		"application/vnd.kinar": {
			source: "iana",
			extensions: ["kne", "knp"]
		},
		"application/vnd.koan": {
			source: "iana",
			extensions: [
				"skp",
				"skd",
				"skt",
				"skm"
			]
		},
		"application/vnd.kodak-descriptor": {
			source: "iana",
			extensions: ["sse"]
		},
		"application/vnd.las": { source: "iana" },
		"application/vnd.las.las+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.las.las+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["lasxml"]
		},
		"application/vnd.laszip": { source: "iana" },
		"application/vnd.ldev.productlicensing": { source: "iana" },
		"application/vnd.leap+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.liberty-request+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.llamagraphics.life-balance.desktop": {
			source: "iana",
			extensions: ["lbd"]
		},
		"application/vnd.llamagraphics.life-balance.exchange+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["lbe"]
		},
		"application/vnd.logipipe.circuit+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.loom": { source: "iana" },
		"application/vnd.lotus-1-2-3": {
			source: "iana",
			extensions: ["123"]
		},
		"application/vnd.lotus-approach": {
			source: "iana",
			extensions: ["apr"]
		},
		"application/vnd.lotus-freelance": {
			source: "iana",
			extensions: ["pre"]
		},
		"application/vnd.lotus-notes": {
			source: "iana",
			extensions: ["nsf"]
		},
		"application/vnd.lotus-organizer": {
			source: "iana",
			extensions: ["org"]
		},
		"application/vnd.lotus-screencam": {
			source: "iana",
			extensions: ["scm"]
		},
		"application/vnd.lotus-wordpro": {
			source: "iana",
			extensions: ["lwp"]
		},
		"application/vnd.macports.portpkg": {
			source: "iana",
			extensions: ["portpkg"]
		},
		"application/vnd.mapbox-vector-tile": {
			source: "iana",
			extensions: ["mvt"]
		},
		"application/vnd.marlin.drm.actiontoken+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.marlin.drm.conftoken+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.marlin.drm.license+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.marlin.drm.mdcf": { source: "iana" },
		"application/vnd.mason+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.maxar.archive.3tz+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.maxmind.maxmind-db": { source: "iana" },
		"application/vnd.mcd": {
			source: "iana",
			extensions: ["mcd"]
		},
		"application/vnd.mdl": { source: "iana" },
		"application/vnd.mdl-mbsdf": { source: "iana" },
		"application/vnd.medcalcdata": {
			source: "iana",
			extensions: ["mc1"]
		},
		"application/vnd.mediastation.cdkey": {
			source: "iana",
			extensions: ["cdkey"]
		},
		"application/vnd.medicalholodeck.recordxr": { source: "iana" },
		"application/vnd.meridian-slingshot": { source: "iana" },
		"application/vnd.mermaid": { source: "iana" },
		"application/vnd.mfer": {
			source: "iana",
			extensions: ["mwf"]
		},
		"application/vnd.mfmp": {
			source: "iana",
			extensions: ["mfm"]
		},
		"application/vnd.micro+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.micrografx.flo": {
			source: "iana",
			extensions: ["flo"]
		},
		"application/vnd.micrografx.igx": {
			source: "iana",
			extensions: ["igx"]
		},
		"application/vnd.microsoft.portable-executable": { source: "iana" },
		"application/vnd.microsoft.windows.thumbnail-cache": { source: "iana" },
		"application/vnd.miele+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.mif": {
			source: "iana",
			extensions: ["mif"]
		},
		"application/vnd.minisoft-hp3000-save": { source: "iana" },
		"application/vnd.mitsubishi.misty-guard.trustweb": { source: "iana" },
		"application/vnd.mobius.daf": {
			source: "iana",
			extensions: ["daf"]
		},
		"application/vnd.mobius.dis": {
			source: "iana",
			extensions: ["dis"]
		},
		"application/vnd.mobius.mbk": {
			source: "iana",
			extensions: ["mbk"]
		},
		"application/vnd.mobius.mqy": {
			source: "iana",
			extensions: ["mqy"]
		},
		"application/vnd.mobius.msl": {
			source: "iana",
			extensions: ["msl"]
		},
		"application/vnd.mobius.plc": {
			source: "iana",
			extensions: ["plc"]
		},
		"application/vnd.mobius.txf": {
			source: "iana",
			extensions: ["txf"]
		},
		"application/vnd.modl": { source: "iana" },
		"application/vnd.mophun.application": {
			source: "iana",
			extensions: ["mpn"]
		},
		"application/vnd.mophun.certificate": {
			source: "iana",
			extensions: ["mpc"]
		},
		"application/vnd.motorola.flexsuite": { source: "iana" },
		"application/vnd.motorola.flexsuite.adsi": { source: "iana" },
		"application/vnd.motorola.flexsuite.fis": { source: "iana" },
		"application/vnd.motorola.flexsuite.gotap": { source: "iana" },
		"application/vnd.motorola.flexsuite.kmr": { source: "iana" },
		"application/vnd.motorola.flexsuite.ttc": { source: "iana" },
		"application/vnd.motorola.flexsuite.wem": { source: "iana" },
		"application/vnd.motorola.iprm": { source: "iana" },
		"application/vnd.mozilla.xul+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xul"]
		},
		"application/vnd.ms-3mfdocument": { source: "iana" },
		"application/vnd.ms-artgalry": {
			source: "iana",
			extensions: ["cil"]
		},
		"application/vnd.ms-asf": { source: "iana" },
		"application/vnd.ms-cab-compressed": {
			source: "iana",
			extensions: ["cab"]
		},
		"application/vnd.ms-color.iccprofile": { source: "apache" },
		"application/vnd.ms-excel": {
			source: "iana",
			compressible: !1,
			extensions: [
				"xls",
				"xlm",
				"xla",
				"xlc",
				"xlt",
				"xlw"
			]
		},
		"application/vnd.ms-excel.addin.macroenabled.12": {
			source: "iana",
			extensions: ["xlam"]
		},
		"application/vnd.ms-excel.sheet.binary.macroenabled.12": {
			source: "iana",
			extensions: ["xlsb"]
		},
		"application/vnd.ms-excel.sheet.macroenabled.12": {
			source: "iana",
			extensions: ["xlsm"]
		},
		"application/vnd.ms-excel.template.macroenabled.12": {
			source: "iana",
			extensions: ["xltm"]
		},
		"application/vnd.ms-fontobject": {
			source: "iana",
			compressible: !0,
			extensions: ["eot"]
		},
		"application/vnd.ms-htmlhelp": {
			source: "iana",
			extensions: ["chm"]
		},
		"application/vnd.ms-ims": {
			source: "iana",
			extensions: ["ims"]
		},
		"application/vnd.ms-lrm": {
			source: "iana",
			extensions: ["lrm"]
		},
		"application/vnd.ms-office.activex+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ms-officetheme": {
			source: "iana",
			extensions: ["thmx"]
		},
		"application/vnd.ms-opentype": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.ms-outlook": {
			compressible: !1,
			extensions: ["msg"]
		},
		"application/vnd.ms-package.obfuscated-opentype": { source: "apache" },
		"application/vnd.ms-pki.seccat": {
			source: "apache",
			extensions: ["cat"]
		},
		"application/vnd.ms-pki.stl": {
			source: "apache",
			extensions: ["stl"]
		},
		"application/vnd.ms-playready.initiator+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ms-powerpoint": {
			source: "iana",
			compressible: !1,
			extensions: [
				"ppt",
				"pps",
				"pot"
			]
		},
		"application/vnd.ms-powerpoint.addin.macroenabled.12": {
			source: "iana",
			extensions: ["ppam"]
		},
		"application/vnd.ms-powerpoint.presentation.macroenabled.12": {
			source: "iana",
			extensions: ["pptm"]
		},
		"application/vnd.ms-powerpoint.slide.macroenabled.12": {
			source: "iana",
			extensions: ["sldm"]
		},
		"application/vnd.ms-powerpoint.slideshow.macroenabled.12": {
			source: "iana",
			extensions: ["ppsm"]
		},
		"application/vnd.ms-powerpoint.template.macroenabled.12": {
			source: "iana",
			extensions: ["potm"]
		},
		"application/vnd.ms-printdevicecapabilities+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ms-printing.printticket+xml": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.ms-printschematicket+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.ms-project": {
			source: "iana",
			extensions: ["mpp", "mpt"]
		},
		"application/vnd.ms-tnef": { source: "iana" },
		"application/vnd.ms-visio.viewer": { extensions: ["vdx"] },
		"application/vnd.ms-windows.devicepairing": { source: "iana" },
		"application/vnd.ms-windows.nwprinting.oob": { source: "iana" },
		"application/vnd.ms-windows.printerpairing": { source: "iana" },
		"application/vnd.ms-windows.wsd.oob": { source: "iana" },
		"application/vnd.ms-wmdrm.lic-chlg-req": { source: "iana" },
		"application/vnd.ms-wmdrm.lic-resp": { source: "iana" },
		"application/vnd.ms-wmdrm.meter-chlg-req": { source: "iana" },
		"application/vnd.ms-wmdrm.meter-resp": { source: "iana" },
		"application/vnd.ms-word.document.macroenabled.12": {
			source: "iana",
			extensions: ["docm"]
		},
		"application/vnd.ms-word.template.macroenabled.12": {
			source: "iana",
			extensions: ["dotm"]
		},
		"application/vnd.ms-works": {
			source: "iana",
			extensions: [
				"wps",
				"wks",
				"wcm",
				"wdb"
			]
		},
		"application/vnd.ms-wpl": {
			source: "iana",
			extensions: ["wpl"]
		},
		"application/vnd.ms-xpsdocument": {
			source: "iana",
			compressible: !1,
			extensions: ["xps"]
		},
		"application/vnd.msa-disk-image": { source: "iana" },
		"application/vnd.mseq": {
			source: "iana",
			extensions: ["mseq"]
		},
		"application/vnd.msgpack": { source: "iana" },
		"application/vnd.msign": { source: "iana" },
		"application/vnd.multiad.creator": { source: "iana" },
		"application/vnd.multiad.creator.cif": { source: "iana" },
		"application/vnd.music-niff": { source: "iana" },
		"application/vnd.musician": {
			source: "iana",
			extensions: ["mus"]
		},
		"application/vnd.muvee.style": {
			source: "iana",
			extensions: ["msty"]
		},
		"application/vnd.mynfc": {
			source: "iana",
			extensions: ["taglet"]
		},
		"application/vnd.nacamar.ybrid+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nato.bindingdataobject+cbor": { source: "iana" },
		"application/vnd.nato.bindingdataobject+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nato.bindingdataobject+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["bdo"]
		},
		"application/vnd.nato.openxmlformats-package.iepd+zip": {
			source: "iana",
			compressible: !1
		},
		"application/vnd.ncd.control": { source: "iana" },
		"application/vnd.ncd.reference": { source: "iana" },
		"application/vnd.nearst.inv+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nebumind.line": { source: "iana" },
		"application/vnd.nervana": { source: "iana" },
		"application/vnd.netfpx": { source: "iana" },
		"application/vnd.neurolanguage.nlu": {
			source: "iana",
			extensions: ["nlu"]
		},
		"application/vnd.nimn": { source: "iana" },
		"application/vnd.nintendo.nitro.rom": { source: "iana" },
		"application/vnd.nintendo.snes.rom": { source: "iana" },
		"application/vnd.nitf": {
			source: "iana",
			extensions: ["ntf", "nitf"]
		},
		"application/vnd.noblenet-directory": {
			source: "iana",
			extensions: ["nnd"]
		},
		"application/vnd.noblenet-sealer": {
			source: "iana",
			extensions: ["nns"]
		},
		"application/vnd.noblenet-web": {
			source: "iana",
			extensions: ["nnw"]
		},
		"application/vnd.nokia.catalogs": { source: "iana" },
		"application/vnd.nokia.conml+wbxml": { source: "iana" },
		"application/vnd.nokia.conml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nokia.iptv.config+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nokia.isds-radio-presets": { source: "iana" },
		"application/vnd.nokia.landmark+wbxml": { source: "iana" },
		"application/vnd.nokia.landmark+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nokia.landmarkcollection+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nokia.n-gage.ac+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["ac"]
		},
		"application/vnd.nokia.n-gage.data": {
			source: "iana",
			extensions: ["ngdat"]
		},
		"application/vnd.nokia.n-gage.symbian.install": {
			source: "apache",
			extensions: ["n-gage"]
		},
		"application/vnd.nokia.ncd": { source: "iana" },
		"application/vnd.nokia.pcd+wbxml": { source: "iana" },
		"application/vnd.nokia.pcd+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.nokia.radio-preset": {
			source: "iana",
			extensions: ["rpst"]
		},
		"application/vnd.nokia.radio-presets": {
			source: "iana",
			extensions: ["rpss"]
		},
		"application/vnd.novadigm.edm": {
			source: "iana",
			extensions: ["edm"]
		},
		"application/vnd.novadigm.edx": {
			source: "iana",
			extensions: ["edx"]
		},
		"application/vnd.novadigm.ext": {
			source: "iana",
			extensions: ["ext"]
		},
		"application/vnd.ntt-local.content-share": { source: "iana" },
		"application/vnd.ntt-local.file-transfer": { source: "iana" },
		"application/vnd.ntt-local.ogw_remote-access": { source: "iana" },
		"application/vnd.ntt-local.sip-ta_remote": { source: "iana" },
		"application/vnd.ntt-local.sip-ta_tcp_stream": { source: "iana" },
		"application/vnd.oai.workflows": { source: "iana" },
		"application/vnd.oai.workflows+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oai.workflows+yaml": { source: "iana" },
		"application/vnd.oasis.opendocument.base": { source: "iana" },
		"application/vnd.oasis.opendocument.chart": {
			source: "iana",
			extensions: ["odc"]
		},
		"application/vnd.oasis.opendocument.chart-template": {
			source: "iana",
			extensions: ["otc"]
		},
		"application/vnd.oasis.opendocument.database": {
			source: "apache",
			extensions: ["odb"]
		},
		"application/vnd.oasis.opendocument.formula": {
			source: "iana",
			extensions: ["odf"]
		},
		"application/vnd.oasis.opendocument.formula-template": {
			source: "iana",
			extensions: ["odft"]
		},
		"application/vnd.oasis.opendocument.graphics": {
			source: "iana",
			compressible: !1,
			extensions: ["odg"]
		},
		"application/vnd.oasis.opendocument.graphics-template": {
			source: "iana",
			extensions: ["otg"]
		},
		"application/vnd.oasis.opendocument.image": {
			source: "iana",
			extensions: ["odi"]
		},
		"application/vnd.oasis.opendocument.image-template": {
			source: "iana",
			extensions: ["oti"]
		},
		"application/vnd.oasis.opendocument.presentation": {
			source: "iana",
			compressible: !1,
			extensions: ["odp"]
		},
		"application/vnd.oasis.opendocument.presentation-template": {
			source: "iana",
			extensions: ["otp"]
		},
		"application/vnd.oasis.opendocument.spreadsheet": {
			source: "iana",
			compressible: !1,
			extensions: ["ods"]
		},
		"application/vnd.oasis.opendocument.spreadsheet-template": {
			source: "iana",
			extensions: ["ots"]
		},
		"application/vnd.oasis.opendocument.text": {
			source: "iana",
			compressible: !1,
			extensions: ["odt"]
		},
		"application/vnd.oasis.opendocument.text-master": {
			source: "iana",
			extensions: ["odm"]
		},
		"application/vnd.oasis.opendocument.text-master-template": { source: "iana" },
		"application/vnd.oasis.opendocument.text-template": {
			source: "iana",
			extensions: ["ott"]
		},
		"application/vnd.oasis.opendocument.text-web": {
			source: "iana",
			extensions: ["oth"]
		},
		"application/vnd.obn": { source: "iana" },
		"application/vnd.ocf+cbor": { source: "iana" },
		"application/vnd.oci.image.manifest.v1+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oftn.l10n+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.contentaccessdownload+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.contentaccessstreaming+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.cspg-hexbinary": { source: "iana" },
		"application/vnd.oipf.dae.svg+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.dae.xhtml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.mippvcontrolmessage+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.pae.gem": { source: "iana" },
		"application/vnd.oipf.spdiscovery+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.spdlist+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.ueprofile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oipf.userprofile+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.olpc-sugar": {
			source: "iana",
			extensions: ["xo"]
		},
		"application/vnd.oma-scws-config": { source: "iana" },
		"application/vnd.oma-scws-http-request": { source: "iana" },
		"application/vnd.oma-scws-http-response": { source: "iana" },
		"application/vnd.oma.bcast.associated-procedure-parameter+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.bcast.drm-trigger+xml": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.oma.bcast.imd+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.bcast.ltkm": { source: "iana" },
		"application/vnd.oma.bcast.notification+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.bcast.provisioningtrigger": { source: "iana" },
		"application/vnd.oma.bcast.sgboot": { source: "iana" },
		"application/vnd.oma.bcast.sgdd+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.bcast.sgdu": { source: "iana" },
		"application/vnd.oma.bcast.simple-symbol-container": { source: "iana" },
		"application/vnd.oma.bcast.smartcard-trigger+xml": {
			source: "apache",
			compressible: !0
		},
		"application/vnd.oma.bcast.sprov+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.bcast.stkm": { source: "iana" },
		"application/vnd.oma.cab-address-book+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.cab-feature-handler+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.cab-pcc+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.cab-subs-invite+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.cab-user-prefs+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.dcd": { source: "iana" },
		"application/vnd.oma.dcdc": { source: "iana" },
		"application/vnd.oma.dd2+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["dd2"]
		},
		"application/vnd.oma.drm.risd+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.group-usage-list+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.lwm2m+cbor": { source: "iana" },
		"application/vnd.oma.lwm2m+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.lwm2m+tlv": { source: "iana" },
		"application/vnd.oma.pal+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.poc.detailed-progress-report+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.poc.final-report+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.poc.groups+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.poc.invocation-descriptor+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.poc.optimized-progress-report+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.push": { source: "iana" },
		"application/vnd.oma.scidm.messages+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oma.xcap-directory+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.omads-email+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/vnd.omads-file+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/vnd.omads-folder+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/vnd.omaloc-supl-init": { source: "iana" },
		"application/vnd.onepager": { source: "iana" },
		"application/vnd.onepagertamp": { source: "iana" },
		"application/vnd.onepagertamx": { source: "iana" },
		"application/vnd.onepagertat": { source: "iana" },
		"application/vnd.onepagertatp": { source: "iana" },
		"application/vnd.onepagertatx": { source: "iana" },
		"application/vnd.onvif.metadata": { source: "iana" },
		"application/vnd.openblox.game+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["obgx"]
		},
		"application/vnd.openblox.game-binary": { source: "iana" },
		"application/vnd.openeye.oeb": { source: "iana" },
		"application/vnd.openofficeorg.extension": {
			source: "apache",
			extensions: ["oxt"]
		},
		"application/vnd.openstreetmap.data+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["osm"]
		},
		"application/vnd.opentimestamps.ots": { source: "iana" },
		"application/vnd.openvpi.dspx+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.custom-properties+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.customxmlproperties+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawing+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.chart+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.diagramcolors+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.diagramdata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.diagramlayout+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.drawingml.diagramstyle+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.extended-properties+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.commentauthors+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.comments+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.handoutmaster+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.notesmaster+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.notesslide+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.presentation": {
			source: "iana",
			compressible: !1,
			extensions: ["pptx"]
		},
		"application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.presprops+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slide": {
			source: "iana",
			extensions: ["sldx"]
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slide+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slidelayout+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slidemaster+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slideshow": {
			source: "iana",
			extensions: ["ppsx"]
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slideshow.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.slideupdateinfo+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.tablestyles+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.tags+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.template": {
			source: "iana",
			extensions: ["potx"]
		},
		"application/vnd.openxmlformats-officedocument.presentationml.template.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.presentationml.viewprops+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.calcchain+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.externallink+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcachedefinition+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcacherecords+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.pivottable+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.querytable+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionheaders+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionlog+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedstrings+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
			source: "iana",
			compressible: !1,
			extensions: ["xlsx"]
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheetmetadata+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.tablesinglecells+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.template": {
			source: "iana",
			extensions: ["xltx"]
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.usernames+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.volatiledependencies+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.theme+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.themeoverride+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.vmldrawing": { source: "iana" },
		"application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
			source: "iana",
			compressible: !1,
			extensions: ["docx"]
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.document.glossary+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.fonttable+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.template": {
			source: "iana",
			extensions: ["dotx"]
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-officedocument.wordprocessingml.websettings+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-package.core-properties+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.openxmlformats-package.relationships+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oracle.resource+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.orange.indata": { source: "iana" },
		"application/vnd.osa.netdeploy": { source: "iana" },
		"application/vnd.osgeo.mapguide.package": {
			source: "iana",
			extensions: ["mgp"]
		},
		"application/vnd.osgi.bundle": { source: "iana" },
		"application/vnd.osgi.dp": {
			source: "iana",
			extensions: ["dp"]
		},
		"application/vnd.osgi.subsystem": {
			source: "iana",
			extensions: ["esa"]
		},
		"application/vnd.otps.ct-kip+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.oxli.countgraph": { source: "iana" },
		"application/vnd.pagerduty+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.palm": {
			source: "iana",
			extensions: [
				"pdb",
				"pqa",
				"oprc"
			]
		},
		"application/vnd.panoply": { source: "iana" },
		"application/vnd.paos.xml": { source: "iana" },
		"application/vnd.patentdive": { source: "iana" },
		"application/vnd.patientecommsdoc": { source: "iana" },
		"application/vnd.pawaafile": {
			source: "iana",
			extensions: ["paw"]
		},
		"application/vnd.pcos": { source: "iana" },
		"application/vnd.pg.format": {
			source: "iana",
			extensions: ["str"]
		},
		"application/vnd.pg.osasli": {
			source: "iana",
			extensions: ["ei6"]
		},
		"application/vnd.piaccess.application-licence": { source: "iana" },
		"application/vnd.picsel": {
			source: "iana",
			extensions: ["efif"]
		},
		"application/vnd.pmi.widget": {
			source: "iana",
			extensions: ["wg"]
		},
		"application/vnd.poc.group-advertisement+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.pocketlearn": {
			source: "iana",
			extensions: ["plf"]
		},
		"application/vnd.powerbuilder6": {
			source: "iana",
			extensions: ["pbd"]
		},
		"application/vnd.powerbuilder6-s": { source: "iana" },
		"application/vnd.powerbuilder7": { source: "iana" },
		"application/vnd.powerbuilder7-s": { source: "iana" },
		"application/vnd.powerbuilder75": { source: "iana" },
		"application/vnd.powerbuilder75-s": { source: "iana" },
		"application/vnd.preminet": { source: "iana" },
		"application/vnd.previewsystems.box": {
			source: "iana",
			extensions: ["box"]
		},
		"application/vnd.procrate.brushset": { extensions: ["brushset"] },
		"application/vnd.procreate.brush": { extensions: ["brush"] },
		"application/vnd.procreate.dream": { extensions: ["drm"] },
		"application/vnd.proteus.magazine": {
			source: "iana",
			extensions: ["mgz"]
		},
		"application/vnd.psfs": { source: "iana" },
		"application/vnd.pt.mundusmundi": { source: "iana" },
		"application/vnd.publishare-delta-tree": {
			source: "iana",
			extensions: ["qps"]
		},
		"application/vnd.pvi.ptid1": {
			source: "iana",
			extensions: ["ptid"]
		},
		"application/vnd.pwg-multiplexed": { source: "iana" },
		"application/vnd.pwg-xhtml-print+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xhtm"]
		},
		"application/vnd.qualcomm.brew-app-res": { source: "iana" },
		"application/vnd.quarantainenet": { source: "iana" },
		"application/vnd.quark.quarkxpress": {
			source: "iana",
			extensions: [
				"qxd",
				"qxt",
				"qwd",
				"qwt",
				"qxl",
				"qxb"
			]
		},
		"application/vnd.quobject-quoxdocument": { source: "iana" },
		"application/vnd.radisys.moml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-audit+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-audit-conf+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-audit-conn+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-audit-dialog+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-audit-stream+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-conf+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-base+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-fax-detect+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-fax-sendrecv+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-group+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-speech+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.radisys.msml-dialog-transform+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.rainstor.data": { source: "iana" },
		"application/vnd.rapid": { source: "iana" },
		"application/vnd.rar": {
			source: "iana",
			extensions: ["rar"]
		},
		"application/vnd.realvnc.bed": {
			source: "iana",
			extensions: ["bed"]
		},
		"application/vnd.recordare.musicxml": {
			source: "iana",
			extensions: ["mxl"]
		},
		"application/vnd.recordare.musicxml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["musicxml"]
		},
		"application/vnd.relpipe": { source: "iana" },
		"application/vnd.renlearn.rlprint": { source: "iana" },
		"application/vnd.resilient.logic": { source: "iana" },
		"application/vnd.restful+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.rig.cryptonote": {
			source: "iana",
			extensions: ["cryptonote"]
		},
		"application/vnd.rim.cod": {
			source: "apache",
			extensions: ["cod"]
		},
		"application/vnd.rn-realmedia": {
			source: "apache",
			extensions: ["rm"]
		},
		"application/vnd.rn-realmedia-vbr": {
			source: "apache",
			extensions: ["rmvb"]
		},
		"application/vnd.route66.link66+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["link66"]
		},
		"application/vnd.rs-274x": { source: "iana" },
		"application/vnd.ruckus.download": { source: "iana" },
		"application/vnd.s3sms": { source: "iana" },
		"application/vnd.sailingtracker.track": {
			source: "iana",
			extensions: ["st"]
		},
		"application/vnd.sar": { source: "iana" },
		"application/vnd.sbm.cid": { source: "iana" },
		"application/vnd.sbm.mid2": { source: "iana" },
		"application/vnd.scribus": { source: "iana" },
		"application/vnd.sealed.3df": { source: "iana" },
		"application/vnd.sealed.csf": { source: "iana" },
		"application/vnd.sealed.doc": { source: "iana" },
		"application/vnd.sealed.eml": { source: "iana" },
		"application/vnd.sealed.mht": { source: "iana" },
		"application/vnd.sealed.net": { source: "iana" },
		"application/vnd.sealed.ppt": { source: "iana" },
		"application/vnd.sealed.tiff": { source: "iana" },
		"application/vnd.sealed.xls": { source: "iana" },
		"application/vnd.sealedmedia.softseal.html": { source: "iana" },
		"application/vnd.sealedmedia.softseal.pdf": { source: "iana" },
		"application/vnd.seemail": {
			source: "iana",
			extensions: ["see"]
		},
		"application/vnd.seis+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.sema": {
			source: "iana",
			extensions: ["sema"]
		},
		"application/vnd.semd": {
			source: "iana",
			extensions: ["semd"]
		},
		"application/vnd.semf": {
			source: "iana",
			extensions: ["semf"]
		},
		"application/vnd.shade-save-file": { source: "iana" },
		"application/vnd.shana.informed.formdata": {
			source: "iana",
			extensions: ["ifm"]
		},
		"application/vnd.shana.informed.formtemplate": {
			source: "iana",
			extensions: ["itp"]
		},
		"application/vnd.shana.informed.interchange": {
			source: "iana",
			extensions: ["iif"]
		},
		"application/vnd.shana.informed.package": {
			source: "iana",
			extensions: ["ipk"]
		},
		"application/vnd.shootproof+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.shopkick+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.shp": { source: "iana" },
		"application/vnd.shx": { source: "iana" },
		"application/vnd.sigrok.session": { source: "iana" },
		"application/vnd.simtech-mindmapper": {
			source: "iana",
			extensions: ["twd", "twds"]
		},
		"application/vnd.siren+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.sketchometry": { source: "iana" },
		"application/vnd.smaf": {
			source: "iana",
			extensions: ["mmf"]
		},
		"application/vnd.smart.notebook": { source: "iana" },
		"application/vnd.smart.teacher": {
			source: "iana",
			extensions: ["teacher"]
		},
		"application/vnd.smintio.portals.archive": { source: "iana" },
		"application/vnd.snesdev-page-table": { source: "iana" },
		"application/vnd.software602.filler.form+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["fo"]
		},
		"application/vnd.software602.filler.form-xml-zip": { source: "iana" },
		"application/vnd.solent.sdkm+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["sdkm", "sdkd"]
		},
		"application/vnd.spotfire.dxp": {
			source: "iana",
			extensions: ["dxp"]
		},
		"application/vnd.spotfire.sfs": {
			source: "iana",
			extensions: ["sfs"]
		},
		"application/vnd.sqlite3": { source: "iana" },
		"application/vnd.sss-cod": { source: "iana" },
		"application/vnd.sss-dtf": { source: "iana" },
		"application/vnd.sss-ntf": { source: "iana" },
		"application/vnd.stardivision.calc": {
			source: "apache",
			extensions: ["sdc"]
		},
		"application/vnd.stardivision.draw": {
			source: "apache",
			extensions: ["sda"]
		},
		"application/vnd.stardivision.impress": {
			source: "apache",
			extensions: ["sdd"]
		},
		"application/vnd.stardivision.math": {
			source: "apache",
			extensions: ["smf"]
		},
		"application/vnd.stardivision.writer": {
			source: "apache",
			extensions: ["sdw", "vor"]
		},
		"application/vnd.stardivision.writer-global": {
			source: "apache",
			extensions: ["sgl"]
		},
		"application/vnd.stepmania.package": {
			source: "iana",
			extensions: ["smzip"]
		},
		"application/vnd.stepmania.stepchart": {
			source: "iana",
			extensions: ["sm"]
		},
		"application/vnd.street-stream": { source: "iana" },
		"application/vnd.sun.wadl+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["wadl"]
		},
		"application/vnd.sun.xml.calc": {
			source: "apache",
			extensions: ["sxc"]
		},
		"application/vnd.sun.xml.calc.template": {
			source: "apache",
			extensions: ["stc"]
		},
		"application/vnd.sun.xml.draw": {
			source: "apache",
			extensions: ["sxd"]
		},
		"application/vnd.sun.xml.draw.template": {
			source: "apache",
			extensions: ["std"]
		},
		"application/vnd.sun.xml.impress": {
			source: "apache",
			extensions: ["sxi"]
		},
		"application/vnd.sun.xml.impress.template": {
			source: "apache",
			extensions: ["sti"]
		},
		"application/vnd.sun.xml.math": {
			source: "apache",
			extensions: ["sxm"]
		},
		"application/vnd.sun.xml.writer": {
			source: "apache",
			extensions: ["sxw"]
		},
		"application/vnd.sun.xml.writer.global": {
			source: "apache",
			extensions: ["sxg"]
		},
		"application/vnd.sun.xml.writer.template": {
			source: "apache",
			extensions: ["stw"]
		},
		"application/vnd.sus-calendar": {
			source: "iana",
			extensions: ["sus", "susp"]
		},
		"application/vnd.svd": {
			source: "iana",
			extensions: ["svd"]
		},
		"application/vnd.swiftview-ics": { source: "iana" },
		"application/vnd.sybyl.mol2": { source: "iana" },
		"application/vnd.sycle+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.syft+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.symbian.install": {
			source: "apache",
			extensions: ["sis", "sisx"]
		},
		"application/vnd.syncml+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["xsm"]
		},
		"application/vnd.syncml.dm+wbxml": {
			source: "iana",
			charset: "UTF-8",
			extensions: ["bdm"]
		},
		"application/vnd.syncml.dm+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["xdm"]
		},
		"application/vnd.syncml.dm.notification": { source: "iana" },
		"application/vnd.syncml.dmddf+wbxml": { source: "iana" },
		"application/vnd.syncml.dmddf+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["ddf"]
		},
		"application/vnd.syncml.dmtnds+wbxml": { source: "iana" },
		"application/vnd.syncml.dmtnds+xml": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0
		},
		"application/vnd.syncml.ds.notification": { source: "iana" },
		"application/vnd.tableschema+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.tao.intent-module-archive": {
			source: "iana",
			extensions: ["tao"]
		},
		"application/vnd.tcpdump.pcap": {
			source: "iana",
			extensions: [
				"pcap",
				"cap",
				"dmp"
			]
		},
		"application/vnd.think-cell.ppttc+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.tmd.mediaflex.api+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.tml": { source: "iana" },
		"application/vnd.tmobile-livetv": {
			source: "iana",
			extensions: ["tmo"]
		},
		"application/vnd.tri.onesource": { source: "iana" },
		"application/vnd.trid.tpt": {
			source: "iana",
			extensions: ["tpt"]
		},
		"application/vnd.triscape.mxs": {
			source: "iana",
			extensions: ["mxs"]
		},
		"application/vnd.trueapp": {
			source: "iana",
			extensions: ["tra"]
		},
		"application/vnd.truedoc": { source: "iana" },
		"application/vnd.ubisoft.webplayer": { source: "iana" },
		"application/vnd.ufdl": {
			source: "iana",
			extensions: ["ufd", "ufdl"]
		},
		"application/vnd.uic.osdm+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.uiq.theme": {
			source: "iana",
			extensions: ["utz"]
		},
		"application/vnd.umajin": {
			source: "iana",
			extensions: ["umj"]
		},
		"application/vnd.unity": {
			source: "iana",
			extensions: ["unityweb"]
		},
		"application/vnd.uoml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["uoml", "uo"]
		},
		"application/vnd.uplanet.alert": { source: "iana" },
		"application/vnd.uplanet.alert-wbxml": { source: "iana" },
		"application/vnd.uplanet.bearer-choice": { source: "iana" },
		"application/vnd.uplanet.bearer-choice-wbxml": { source: "iana" },
		"application/vnd.uplanet.cacheop": { source: "iana" },
		"application/vnd.uplanet.cacheop-wbxml": { source: "iana" },
		"application/vnd.uplanet.channel": { source: "iana" },
		"application/vnd.uplanet.channel-wbxml": { source: "iana" },
		"application/vnd.uplanet.list": { source: "iana" },
		"application/vnd.uplanet.list-wbxml": { source: "iana" },
		"application/vnd.uplanet.listcmd": { source: "iana" },
		"application/vnd.uplanet.listcmd-wbxml": { source: "iana" },
		"application/vnd.uplanet.signal": { source: "iana" },
		"application/vnd.uri-map": { source: "iana" },
		"application/vnd.valve.source.material": { source: "iana" },
		"application/vnd.vcx": {
			source: "iana",
			extensions: ["vcx"]
		},
		"application/vnd.vd-study": { source: "iana" },
		"application/vnd.vectorworks": { source: "iana" },
		"application/vnd.vel+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.veraison.tsm-report+cbor": { source: "iana" },
		"application/vnd.veraison.tsm-report+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.verimatrix.vcas": { source: "iana" },
		"application/vnd.veritone.aion+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.veryant.thin": { source: "iana" },
		"application/vnd.ves.encrypted": { source: "iana" },
		"application/vnd.vidsoft.vidconference": { source: "iana" },
		"application/vnd.visio": {
			source: "iana",
			extensions: [
				"vsd",
				"vst",
				"vss",
				"vsw",
				"vsdx",
				"vtx"
			]
		},
		"application/vnd.visionary": {
			source: "iana",
			extensions: ["vis"]
		},
		"application/vnd.vividence.scriptfile": { source: "iana" },
		"application/vnd.vocalshaper.vsp4": { source: "iana" },
		"application/vnd.vsf": {
			source: "iana",
			extensions: ["vsf"]
		},
		"application/vnd.wap.sic": { source: "iana" },
		"application/vnd.wap.slc": { source: "iana" },
		"application/vnd.wap.wbxml": {
			source: "iana",
			charset: "UTF-8",
			extensions: ["wbxml"]
		},
		"application/vnd.wap.wmlc": {
			source: "iana",
			extensions: ["wmlc"]
		},
		"application/vnd.wap.wmlscriptc": {
			source: "iana",
			extensions: ["wmlsc"]
		},
		"application/vnd.wasmflow.wafl": { source: "iana" },
		"application/vnd.webturbo": {
			source: "iana",
			extensions: ["wtb"]
		},
		"application/vnd.wfa.dpp": { source: "iana" },
		"application/vnd.wfa.p2p": { source: "iana" },
		"application/vnd.wfa.wsc": { source: "iana" },
		"application/vnd.windows.devicepairing": { source: "iana" },
		"application/vnd.wmc": { source: "iana" },
		"application/vnd.wmf.bootstrap": { source: "iana" },
		"application/vnd.wolfram.mathematica": { source: "iana" },
		"application/vnd.wolfram.mathematica.package": { source: "iana" },
		"application/vnd.wolfram.player": {
			source: "iana",
			extensions: ["nbp"]
		},
		"application/vnd.wordlift": { source: "iana" },
		"application/vnd.wordperfect": {
			source: "iana",
			extensions: ["wpd"]
		},
		"application/vnd.wqd": {
			source: "iana",
			extensions: ["wqd"]
		},
		"application/vnd.wrq-hp3000-labelled": { source: "iana" },
		"application/vnd.wt.stf": {
			source: "iana",
			extensions: ["stf"]
		},
		"application/vnd.wv.csp+wbxml": { source: "iana" },
		"application/vnd.wv.csp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.wv.ssp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.xacml+json": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.xara": {
			source: "iana",
			extensions: ["xar"]
		},
		"application/vnd.xarin.cpj": { source: "iana" },
		"application/vnd.xecrets-encrypted": { source: "iana" },
		"application/vnd.xfdl": {
			source: "iana",
			extensions: ["xfdl"]
		},
		"application/vnd.xfdl.webform": { source: "iana" },
		"application/vnd.xmi+xml": {
			source: "iana",
			compressible: !0
		},
		"application/vnd.xmpie.cpkg": { source: "iana" },
		"application/vnd.xmpie.dpkg": { source: "iana" },
		"application/vnd.xmpie.plan": { source: "iana" },
		"application/vnd.xmpie.ppkg": { source: "iana" },
		"application/vnd.xmpie.xlim": { source: "iana" },
		"application/vnd.yamaha.hv-dic": {
			source: "iana",
			extensions: ["hvd"]
		},
		"application/vnd.yamaha.hv-script": {
			source: "iana",
			extensions: ["hvs"]
		},
		"application/vnd.yamaha.hv-voice": {
			source: "iana",
			extensions: ["hvp"]
		},
		"application/vnd.yamaha.openscoreformat": {
			source: "iana",
			extensions: ["osf"]
		},
		"application/vnd.yamaha.openscoreformat.osfpvg+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["osfpvg"]
		},
		"application/vnd.yamaha.remote-setup": { source: "iana" },
		"application/vnd.yamaha.smaf-audio": {
			source: "iana",
			extensions: ["saf"]
		},
		"application/vnd.yamaha.smaf-phrase": {
			source: "iana",
			extensions: ["spf"]
		},
		"application/vnd.yamaha.through-ngn": { source: "iana" },
		"application/vnd.yamaha.tunnel-udpencap": { source: "iana" },
		"application/vnd.yaoweme": { source: "iana" },
		"application/vnd.yellowriver-custom-menu": {
			source: "iana",
			extensions: ["cmp"]
		},
		"application/vnd.zul": {
			source: "iana",
			extensions: ["zir", "zirz"]
		},
		"application/vnd.zzazz.deck+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["zaz"]
		},
		"application/voicexml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["vxml"]
		},
		"application/voucher-cms+json": {
			source: "iana",
			compressible: !0
		},
		"application/voucher-jws+json": {
			source: "iana",
			compressible: !0
		},
		"application/vp": { source: "iana" },
		"application/vp+cose": { source: "iana" },
		"application/vp+jwt": { source: "iana" },
		"application/vq-rtcpxr": { source: "iana" },
		"application/wasm": {
			source: "iana",
			compressible: !0,
			extensions: ["wasm"]
		},
		"application/watcherinfo+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["wif"]
		},
		"application/webpush-options+json": {
			source: "iana",
			compressible: !0
		},
		"application/whoispp-query": { source: "iana" },
		"application/whoispp-response": { source: "iana" },
		"application/widget": {
			source: "iana",
			extensions: ["wgt"]
		},
		"application/winhlp": {
			source: "apache",
			extensions: ["hlp"]
		},
		"application/wita": { source: "iana" },
		"application/wordperfect5.1": { source: "iana" },
		"application/wsdl+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["wsdl"]
		},
		"application/wspolicy+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["wspolicy"]
		},
		"application/x-7z-compressed": {
			source: "apache",
			compressible: !1,
			extensions: ["7z"]
		},
		"application/x-abiword": {
			source: "apache",
			extensions: ["abw"]
		},
		"application/x-ace-compressed": {
			source: "apache",
			extensions: ["ace"]
		},
		"application/x-amf": { source: "apache" },
		"application/x-apple-diskimage": {
			source: "apache",
			extensions: ["dmg"]
		},
		"application/x-arj": {
			compressible: !1,
			extensions: ["arj"]
		},
		"application/x-authorware-bin": {
			source: "apache",
			extensions: [
				"aab",
				"x32",
				"u32",
				"vox"
			]
		},
		"application/x-authorware-map": {
			source: "apache",
			extensions: ["aam"]
		},
		"application/x-authorware-seg": {
			source: "apache",
			extensions: ["aas"]
		},
		"application/x-bcpio": {
			source: "apache",
			extensions: ["bcpio"]
		},
		"application/x-bdoc": {
			compressible: !1,
			extensions: ["bdoc"]
		},
		"application/x-bittorrent": {
			source: "apache",
			extensions: ["torrent"]
		},
		"application/x-blender": { extensions: ["blend"] },
		"application/x-blorb": {
			source: "apache",
			extensions: ["blb", "blorb"]
		},
		"application/x-bzip": {
			source: "apache",
			compressible: !1,
			extensions: ["bz"]
		},
		"application/x-bzip2": {
			source: "apache",
			compressible: !1,
			extensions: ["bz2", "boz"]
		},
		"application/x-cbr": {
			source: "apache",
			extensions: [
				"cbr",
				"cba",
				"cbt",
				"cbz",
				"cb7"
			]
		},
		"application/x-cdlink": {
			source: "apache",
			extensions: ["vcd"]
		},
		"application/x-cfs-compressed": {
			source: "apache",
			extensions: ["cfs"]
		},
		"application/x-chat": {
			source: "apache",
			extensions: ["chat"]
		},
		"application/x-chess-pgn": {
			source: "apache",
			extensions: ["pgn"]
		},
		"application/x-chrome-extension": { extensions: ["crx"] },
		"application/x-cocoa": {
			source: "nginx",
			extensions: ["cco"]
		},
		"application/x-compress": { source: "apache" },
		"application/x-compressed": { extensions: ["rar"] },
		"application/x-conference": {
			source: "apache",
			extensions: ["nsc"]
		},
		"application/x-cpio": {
			source: "apache",
			extensions: ["cpio"]
		},
		"application/x-csh": {
			source: "apache",
			extensions: ["csh"]
		},
		"application/x-deb": { compressible: !1 },
		"application/x-debian-package": {
			source: "apache",
			extensions: ["deb", "udeb"]
		},
		"application/x-dgc-compressed": {
			source: "apache",
			extensions: ["dgc"]
		},
		"application/x-director": {
			source: "apache",
			extensions: [
				"dir",
				"dcr",
				"dxr",
				"cst",
				"cct",
				"cxt",
				"w3d",
				"fgd",
				"swa"
			]
		},
		"application/x-doom": {
			source: "apache",
			extensions: ["wad"]
		},
		"application/x-dtbncx+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["ncx"]
		},
		"application/x-dtbook+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["dtb"]
		},
		"application/x-dtbresource+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["res"]
		},
		"application/x-dvi": {
			source: "apache",
			compressible: !1,
			extensions: ["dvi"]
		},
		"application/x-envoy": {
			source: "apache",
			extensions: ["evy"]
		},
		"application/x-eva": {
			source: "apache",
			extensions: ["eva"]
		},
		"application/x-font-bdf": {
			source: "apache",
			extensions: ["bdf"]
		},
		"application/x-font-dos": { source: "apache" },
		"application/x-font-framemaker": { source: "apache" },
		"application/x-font-ghostscript": {
			source: "apache",
			extensions: ["gsf"]
		},
		"application/x-font-libgrx": { source: "apache" },
		"application/x-font-linux-psf": {
			source: "apache",
			extensions: ["psf"]
		},
		"application/x-font-pcf": {
			source: "apache",
			extensions: ["pcf"]
		},
		"application/x-font-snf": {
			source: "apache",
			extensions: ["snf"]
		},
		"application/x-font-speedo": { source: "apache" },
		"application/x-font-sunos-news": { source: "apache" },
		"application/x-font-type1": {
			source: "apache",
			extensions: [
				"pfa",
				"pfb",
				"pfm",
				"afm"
			]
		},
		"application/x-font-vfont": { source: "apache" },
		"application/x-freearc": {
			source: "apache",
			extensions: ["arc"]
		},
		"application/x-futuresplash": {
			source: "apache",
			extensions: ["spl"]
		},
		"application/x-gca-compressed": {
			source: "apache",
			extensions: ["gca"]
		},
		"application/x-glulx": {
			source: "apache",
			extensions: ["ulx"]
		},
		"application/x-gnumeric": {
			source: "apache",
			extensions: ["gnumeric"]
		},
		"application/x-gramps-xml": {
			source: "apache",
			extensions: ["gramps"]
		},
		"application/x-gtar": {
			source: "apache",
			extensions: ["gtar"]
		},
		"application/x-gzip": { source: "apache" },
		"application/x-hdf": {
			source: "apache",
			extensions: ["hdf"]
		},
		"application/x-httpd-php": {
			compressible: !0,
			extensions: ["php"]
		},
		"application/x-install-instructions": {
			source: "apache",
			extensions: ["install"]
		},
		"application/x-ipynb+json": {
			compressible: !0,
			extensions: ["ipynb"]
		},
		"application/x-iso9660-image": {
			source: "apache",
			extensions: ["iso"]
		},
		"application/x-iwork-keynote-sffkey": { extensions: ["key"] },
		"application/x-iwork-numbers-sffnumbers": { extensions: ["numbers"] },
		"application/x-iwork-pages-sffpages": { extensions: ["pages"] },
		"application/x-java-archive-diff": {
			source: "nginx",
			extensions: ["jardiff"]
		},
		"application/x-java-jnlp-file": {
			source: "apache",
			compressible: !1,
			extensions: ["jnlp"]
		},
		"application/x-javascript": { compressible: !0 },
		"application/x-keepass2": { extensions: ["kdbx"] },
		"application/x-latex": {
			source: "apache",
			compressible: !1,
			extensions: ["latex"]
		},
		"application/x-lua-bytecode": { extensions: ["luac"] },
		"application/x-lzh-compressed": {
			source: "apache",
			extensions: ["lzh", "lha"]
		},
		"application/x-makeself": {
			source: "nginx",
			extensions: ["run"]
		},
		"application/x-mie": {
			source: "apache",
			extensions: ["mie"]
		},
		"application/x-mobipocket-ebook": {
			source: "apache",
			extensions: ["prc", "mobi"]
		},
		"application/x-mpegurl": { compressible: !1 },
		"application/x-ms-application": {
			source: "apache",
			extensions: ["application"]
		},
		"application/x-ms-shortcut": {
			source: "apache",
			extensions: ["lnk"]
		},
		"application/x-ms-wmd": {
			source: "apache",
			extensions: ["wmd"]
		},
		"application/x-ms-wmz": {
			source: "apache",
			extensions: ["wmz"]
		},
		"application/x-ms-xbap": {
			source: "apache",
			extensions: ["xbap"]
		},
		"application/x-msaccess": {
			source: "apache",
			extensions: ["mdb"]
		},
		"application/x-msbinder": {
			source: "apache",
			extensions: ["obd"]
		},
		"application/x-mscardfile": {
			source: "apache",
			extensions: ["crd"]
		},
		"application/x-msclip": {
			source: "apache",
			extensions: ["clp"]
		},
		"application/x-msdos-program": { extensions: ["exe"] },
		"application/x-msdownload": {
			source: "apache",
			extensions: [
				"exe",
				"dll",
				"com",
				"bat",
				"msi"
			]
		},
		"application/x-msmediaview": {
			source: "apache",
			extensions: [
				"mvb",
				"m13",
				"m14"
			]
		},
		"application/x-msmetafile": {
			source: "apache",
			extensions: [
				"wmf",
				"wmz",
				"emf",
				"emz"
			]
		},
		"application/x-msmoney": {
			source: "apache",
			extensions: ["mny"]
		},
		"application/x-mspublisher": {
			source: "apache",
			extensions: ["pub"]
		},
		"application/x-msschedule": {
			source: "apache",
			extensions: ["scd"]
		},
		"application/x-msterminal": {
			source: "apache",
			extensions: ["trm"]
		},
		"application/x-mswrite": {
			source: "apache",
			extensions: ["wri"]
		},
		"application/x-netcdf": {
			source: "apache",
			extensions: ["nc", "cdf"]
		},
		"application/x-ns-proxy-autoconfig": {
			compressible: !0,
			extensions: ["pac"]
		},
		"application/x-nzb": {
			source: "apache",
			extensions: ["nzb"]
		},
		"application/x-perl": {
			source: "nginx",
			extensions: ["pl", "pm"]
		},
		"application/x-pilot": {
			source: "nginx",
			extensions: ["prc", "pdb"]
		},
		"application/x-pkcs12": {
			source: "apache",
			compressible: !1,
			extensions: ["p12", "pfx"]
		},
		"application/x-pkcs7-certificates": {
			source: "apache",
			extensions: ["p7b", "spc"]
		},
		"application/x-pkcs7-certreqresp": {
			source: "apache",
			extensions: ["p7r"]
		},
		"application/x-pki-message": { source: "iana" },
		"application/x-rar-compressed": {
			source: "apache",
			compressible: !1,
			extensions: ["rar"]
		},
		"application/x-redhat-package-manager": {
			source: "nginx",
			extensions: ["rpm"]
		},
		"application/x-research-info-systems": {
			source: "apache",
			extensions: ["ris"]
		},
		"application/x-sea": {
			source: "nginx",
			extensions: ["sea"]
		},
		"application/x-sh": {
			source: "apache",
			compressible: !0,
			extensions: ["sh"]
		},
		"application/x-shar": {
			source: "apache",
			extensions: ["shar"]
		},
		"application/x-shockwave-flash": {
			source: "apache",
			compressible: !1,
			extensions: ["swf"]
		},
		"application/x-silverlight-app": {
			source: "apache",
			extensions: ["xap"]
		},
		"application/x-sql": {
			source: "apache",
			extensions: ["sql"]
		},
		"application/x-stuffit": {
			source: "apache",
			compressible: !1,
			extensions: ["sit"]
		},
		"application/x-stuffitx": {
			source: "apache",
			extensions: ["sitx"]
		},
		"application/x-subrip": {
			source: "apache",
			extensions: ["srt"]
		},
		"application/x-sv4cpio": {
			source: "apache",
			extensions: ["sv4cpio"]
		},
		"application/x-sv4crc": {
			source: "apache",
			extensions: ["sv4crc"]
		},
		"application/x-t3vm-image": {
			source: "apache",
			extensions: ["t3"]
		},
		"application/x-tads": {
			source: "apache",
			extensions: ["gam"]
		},
		"application/x-tar": {
			source: "apache",
			compressible: !0,
			extensions: ["tar"]
		},
		"application/x-tcl": {
			source: "apache",
			extensions: ["tcl", "tk"]
		},
		"application/x-tex": {
			source: "apache",
			extensions: ["tex"]
		},
		"application/x-tex-tfm": {
			source: "apache",
			extensions: ["tfm"]
		},
		"application/x-texinfo": {
			source: "apache",
			extensions: ["texinfo", "texi"]
		},
		"application/x-tgif": {
			source: "apache",
			extensions: ["obj"]
		},
		"application/x-ustar": {
			source: "apache",
			extensions: ["ustar"]
		},
		"application/x-virtualbox-hdd": {
			compressible: !0,
			extensions: ["hdd"]
		},
		"application/x-virtualbox-ova": {
			compressible: !0,
			extensions: ["ova"]
		},
		"application/x-virtualbox-ovf": {
			compressible: !0,
			extensions: ["ovf"]
		},
		"application/x-virtualbox-vbox": {
			compressible: !0,
			extensions: ["vbox"]
		},
		"application/x-virtualbox-vbox-extpack": {
			compressible: !1,
			extensions: ["vbox-extpack"]
		},
		"application/x-virtualbox-vdi": {
			compressible: !0,
			extensions: ["vdi"]
		},
		"application/x-virtualbox-vhd": {
			compressible: !0,
			extensions: ["vhd"]
		},
		"application/x-virtualbox-vmdk": {
			compressible: !0,
			extensions: ["vmdk"]
		},
		"application/x-wais-source": {
			source: "apache",
			extensions: ["src"]
		},
		"application/x-web-app-manifest+json": {
			compressible: !0,
			extensions: ["webapp"]
		},
		"application/x-www-form-urlencoded": {
			source: "iana",
			compressible: !0
		},
		"application/x-x509-ca-cert": {
			source: "iana",
			extensions: [
				"der",
				"crt",
				"pem"
			]
		},
		"application/x-x509-ca-ra-cert": { source: "iana" },
		"application/x-x509-next-ca-cert": { source: "iana" },
		"application/x-xfig": {
			source: "apache",
			extensions: ["fig"]
		},
		"application/x-xliff+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["xlf"]
		},
		"application/x-xpinstall": {
			source: "apache",
			compressible: !1,
			extensions: ["xpi"]
		},
		"application/x-xz": {
			source: "apache",
			extensions: ["xz"]
		},
		"application/x-zip-compressed": { extensions: ["zip"] },
		"application/x-zmachine": {
			source: "apache",
			extensions: [
				"z1",
				"z2",
				"z3",
				"z4",
				"z5",
				"z6",
				"z7",
				"z8"
			]
		},
		"application/x400-bp": { source: "iana" },
		"application/xacml+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xaml+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["xaml"]
		},
		"application/xcap-att+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xav"]
		},
		"application/xcap-caps+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xca"]
		},
		"application/xcap-diff+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xdf"]
		},
		"application/xcap-el+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xel"]
		},
		"application/xcap-error+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xcap-ns+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xns"]
		},
		"application/xcon-conference-info+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xcon-conference-info-diff+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xenc+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xenc"]
		},
		"application/xfdf": {
			source: "iana",
			extensions: ["xfdf"]
		},
		"application/xhtml+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xhtml", "xht"]
		},
		"application/xhtml-voice+xml": {
			source: "apache",
			compressible: !0
		},
		"application/xliff+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xlf"]
		},
		"application/xml": {
			source: "iana",
			compressible: !0,
			extensions: [
				"xml",
				"xsl",
				"xsd",
				"rng"
			]
		},
		"application/xml-dtd": {
			source: "iana",
			compressible: !0,
			extensions: ["dtd"]
		},
		"application/xml-external-parsed-entity": { source: "iana" },
		"application/xml-patch+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xmpp+xml": {
			source: "iana",
			compressible: !0
		},
		"application/xop+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xop"]
		},
		"application/xproc+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["xpl"]
		},
		"application/xslt+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xsl", "xslt"]
		},
		"application/xspf+xml": {
			source: "apache",
			compressible: !0,
			extensions: ["xspf"]
		},
		"application/xv+xml": {
			source: "iana",
			compressible: !0,
			extensions: [
				"mxml",
				"xhvml",
				"xvml",
				"xvm"
			]
		},
		"application/yaml": { source: "iana" },
		"application/yang": {
			source: "iana",
			extensions: ["yang"]
		},
		"application/yang-data+cbor": { source: "iana" },
		"application/yang-data+json": {
			source: "iana",
			compressible: !0
		},
		"application/yang-data+xml": {
			source: "iana",
			compressible: !0
		},
		"application/yang-patch+json": {
			source: "iana",
			compressible: !0
		},
		"application/yang-patch+xml": {
			source: "iana",
			compressible: !0
		},
		"application/yang-sid+json": {
			source: "iana",
			compressible: !0
		},
		"application/yin+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["yin"]
		},
		"application/zip": {
			source: "iana",
			compressible: !1,
			extensions: ["zip"]
		},
		"application/zip+dotlottie": { extensions: ["lottie"] },
		"application/zlib": { source: "iana" },
		"application/zstd": { source: "iana" },
		"audio/1d-interleaved-parityfec": { source: "iana" },
		"audio/32kadpcm": { source: "iana" },
		"audio/3gpp": {
			source: "iana",
			compressible: !1,
			extensions: ["3gpp"]
		},
		"audio/3gpp2": { source: "iana" },
		"audio/aac": {
			source: "iana",
			extensions: ["adts", "aac"]
		},
		"audio/ac3": { source: "iana" },
		"audio/adpcm": {
			source: "apache",
			extensions: ["adp"]
		},
		"audio/amr": {
			source: "iana",
			extensions: ["amr"]
		},
		"audio/amr-wb": { source: "iana" },
		"audio/amr-wb+": { source: "iana" },
		"audio/aptx": { source: "iana" },
		"audio/asc": { source: "iana" },
		"audio/atrac-advanced-lossless": { source: "iana" },
		"audio/atrac-x": { source: "iana" },
		"audio/atrac3": { source: "iana" },
		"audio/basic": {
			source: "iana",
			compressible: !1,
			extensions: ["au", "snd"]
		},
		"audio/bv16": { source: "iana" },
		"audio/bv32": { source: "iana" },
		"audio/clearmode": { source: "iana" },
		"audio/cn": { source: "iana" },
		"audio/dat12": { source: "iana" },
		"audio/dls": { source: "iana" },
		"audio/dsr-es201108": { source: "iana" },
		"audio/dsr-es202050": { source: "iana" },
		"audio/dsr-es202211": { source: "iana" },
		"audio/dsr-es202212": { source: "iana" },
		"audio/dv": { source: "iana" },
		"audio/dvi4": { source: "iana" },
		"audio/eac3": { source: "iana" },
		"audio/encaprtp": { source: "iana" },
		"audio/evrc": { source: "iana" },
		"audio/evrc-qcp": { source: "iana" },
		"audio/evrc0": { source: "iana" },
		"audio/evrc1": { source: "iana" },
		"audio/evrcb": { source: "iana" },
		"audio/evrcb0": { source: "iana" },
		"audio/evrcb1": { source: "iana" },
		"audio/evrcnw": { source: "iana" },
		"audio/evrcnw0": { source: "iana" },
		"audio/evrcnw1": { source: "iana" },
		"audio/evrcwb": { source: "iana" },
		"audio/evrcwb0": { source: "iana" },
		"audio/evrcwb1": { source: "iana" },
		"audio/evs": { source: "iana" },
		"audio/flac": { source: "iana" },
		"audio/flexfec": { source: "iana" },
		"audio/fwdred": { source: "iana" },
		"audio/g711-0": { source: "iana" },
		"audio/g719": { source: "iana" },
		"audio/g722": { source: "iana" },
		"audio/g7221": { source: "iana" },
		"audio/g723": { source: "iana" },
		"audio/g726-16": { source: "iana" },
		"audio/g726-24": { source: "iana" },
		"audio/g726-32": { source: "iana" },
		"audio/g726-40": { source: "iana" },
		"audio/g728": { source: "iana" },
		"audio/g729": { source: "iana" },
		"audio/g7291": { source: "iana" },
		"audio/g729d": { source: "iana" },
		"audio/g729e": { source: "iana" },
		"audio/gsm": { source: "iana" },
		"audio/gsm-efr": { source: "iana" },
		"audio/gsm-hr-08": { source: "iana" },
		"audio/ilbc": { source: "iana" },
		"audio/ip-mr_v2.5": { source: "iana" },
		"audio/isac": { source: "apache" },
		"audio/l16": { source: "iana" },
		"audio/l20": { source: "iana" },
		"audio/l24": {
			source: "iana",
			compressible: !1
		},
		"audio/l8": { source: "iana" },
		"audio/lpc": { source: "iana" },
		"audio/matroska": { source: "iana" },
		"audio/melp": { source: "iana" },
		"audio/melp1200": { source: "iana" },
		"audio/melp2400": { source: "iana" },
		"audio/melp600": { source: "iana" },
		"audio/mhas": { source: "iana" },
		"audio/midi": {
			source: "apache",
			extensions: [
				"mid",
				"midi",
				"kar",
				"rmi"
			]
		},
		"audio/midi-clip": { source: "iana" },
		"audio/mobile-xmf": {
			source: "iana",
			extensions: ["mxmf"]
		},
		"audio/mp3": {
			compressible: !1,
			extensions: ["mp3"]
		},
		"audio/mp4": {
			source: "iana",
			compressible: !1,
			extensions: [
				"m4a",
				"mp4a",
				"m4b"
			]
		},
		"audio/mp4a-latm": { source: "iana" },
		"audio/mpa": { source: "iana" },
		"audio/mpa-robust": { source: "iana" },
		"audio/mpeg": {
			source: "iana",
			compressible: !1,
			extensions: [
				"mpga",
				"mp2",
				"mp2a",
				"mp3",
				"m2a",
				"m3a"
			]
		},
		"audio/mpeg4-generic": { source: "iana" },
		"audio/musepack": { source: "apache" },
		"audio/ogg": {
			source: "iana",
			compressible: !1,
			extensions: [
				"oga",
				"ogg",
				"spx",
				"opus"
			]
		},
		"audio/opus": { source: "iana" },
		"audio/parityfec": { source: "iana" },
		"audio/pcma": { source: "iana" },
		"audio/pcma-wb": { source: "iana" },
		"audio/pcmu": { source: "iana" },
		"audio/pcmu-wb": { source: "iana" },
		"audio/prs.sid": { source: "iana" },
		"audio/qcelp": { source: "iana" },
		"audio/raptorfec": { source: "iana" },
		"audio/red": { source: "iana" },
		"audio/rtp-enc-aescm128": { source: "iana" },
		"audio/rtp-midi": { source: "iana" },
		"audio/rtploopback": { source: "iana" },
		"audio/rtx": { source: "iana" },
		"audio/s3m": {
			source: "apache",
			extensions: ["s3m"]
		},
		"audio/scip": { source: "iana" },
		"audio/silk": {
			source: "apache",
			extensions: ["sil"]
		},
		"audio/smv": { source: "iana" },
		"audio/smv-qcp": { source: "iana" },
		"audio/smv0": { source: "iana" },
		"audio/sofa": { source: "iana" },
		"audio/sp-midi": { source: "iana" },
		"audio/speex": { source: "iana" },
		"audio/t140c": { source: "iana" },
		"audio/t38": { source: "iana" },
		"audio/telephone-event": { source: "iana" },
		"audio/tetra_acelp": { source: "iana" },
		"audio/tetra_acelp_bb": { source: "iana" },
		"audio/tone": { source: "iana" },
		"audio/tsvcis": { source: "iana" },
		"audio/uemclip": { source: "iana" },
		"audio/ulpfec": { source: "iana" },
		"audio/usac": { source: "iana" },
		"audio/vdvi": { source: "iana" },
		"audio/vmr-wb": { source: "iana" },
		"audio/vnd.3gpp.iufp": { source: "iana" },
		"audio/vnd.4sb": { source: "iana" },
		"audio/vnd.audiokoz": { source: "iana" },
		"audio/vnd.celp": { source: "iana" },
		"audio/vnd.cisco.nse": { source: "iana" },
		"audio/vnd.cmles.radio-events": { source: "iana" },
		"audio/vnd.cns.anp1": { source: "iana" },
		"audio/vnd.cns.inf1": { source: "iana" },
		"audio/vnd.dece.audio": {
			source: "iana",
			extensions: ["uva", "uvva"]
		},
		"audio/vnd.digital-winds": {
			source: "iana",
			extensions: ["eol"]
		},
		"audio/vnd.dlna.adts": { source: "iana" },
		"audio/vnd.dolby.heaac.1": { source: "iana" },
		"audio/vnd.dolby.heaac.2": { source: "iana" },
		"audio/vnd.dolby.mlp": { source: "iana" },
		"audio/vnd.dolby.mps": { source: "iana" },
		"audio/vnd.dolby.pl2": { source: "iana" },
		"audio/vnd.dolby.pl2x": { source: "iana" },
		"audio/vnd.dolby.pl2z": { source: "iana" },
		"audio/vnd.dolby.pulse.1": { source: "iana" },
		"audio/vnd.dra": {
			source: "iana",
			extensions: ["dra"]
		},
		"audio/vnd.dts": {
			source: "iana",
			extensions: ["dts"]
		},
		"audio/vnd.dts.hd": {
			source: "iana",
			extensions: ["dtshd"]
		},
		"audio/vnd.dts.uhd": { source: "iana" },
		"audio/vnd.dvb.file": { source: "iana" },
		"audio/vnd.everad.plj": { source: "iana" },
		"audio/vnd.hns.audio": { source: "iana" },
		"audio/vnd.lucent.voice": {
			source: "iana",
			extensions: ["lvp"]
		},
		"audio/vnd.ms-playready.media.pya": {
			source: "iana",
			extensions: ["pya"]
		},
		"audio/vnd.nokia.mobile-xmf": { source: "iana" },
		"audio/vnd.nortel.vbk": { source: "iana" },
		"audio/vnd.nuera.ecelp4800": {
			source: "iana",
			extensions: ["ecelp4800"]
		},
		"audio/vnd.nuera.ecelp7470": {
			source: "iana",
			extensions: ["ecelp7470"]
		},
		"audio/vnd.nuera.ecelp9600": {
			source: "iana",
			extensions: ["ecelp9600"]
		},
		"audio/vnd.octel.sbc": { source: "iana" },
		"audio/vnd.presonus.multitrack": { source: "iana" },
		"audio/vnd.qcelp": { source: "apache" },
		"audio/vnd.rhetorex.32kadpcm": { source: "iana" },
		"audio/vnd.rip": {
			source: "iana",
			extensions: ["rip"]
		},
		"audio/vnd.rn-realaudio": { compressible: !1 },
		"audio/vnd.sealedmedia.softseal.mpeg": { source: "iana" },
		"audio/vnd.vmx.cvsd": { source: "iana" },
		"audio/vnd.wave": { compressible: !1 },
		"audio/vorbis": {
			source: "iana",
			compressible: !1
		},
		"audio/vorbis-config": { source: "iana" },
		"audio/wav": {
			compressible: !1,
			extensions: ["wav"]
		},
		"audio/wave": {
			compressible: !1,
			extensions: ["wav"]
		},
		"audio/webm": {
			source: "apache",
			compressible: !1,
			extensions: ["weba"]
		},
		"audio/x-aac": {
			source: "apache",
			compressible: !1,
			extensions: ["aac"]
		},
		"audio/x-aiff": {
			source: "apache",
			extensions: [
				"aif",
				"aiff",
				"aifc"
			]
		},
		"audio/x-caf": {
			source: "apache",
			compressible: !1,
			extensions: ["caf"]
		},
		"audio/x-flac": {
			source: "apache",
			extensions: ["flac"]
		},
		"audio/x-m4a": {
			source: "nginx",
			extensions: ["m4a"]
		},
		"audio/x-matroska": {
			source: "apache",
			extensions: ["mka"]
		},
		"audio/x-mpegurl": {
			source: "apache",
			extensions: ["m3u"]
		},
		"audio/x-ms-wax": {
			source: "apache",
			extensions: ["wax"]
		},
		"audio/x-ms-wma": {
			source: "apache",
			extensions: ["wma"]
		},
		"audio/x-pn-realaudio": {
			source: "apache",
			extensions: ["ram", "ra"]
		},
		"audio/x-pn-realaudio-plugin": {
			source: "apache",
			extensions: ["rmp"]
		},
		"audio/x-realaudio": {
			source: "nginx",
			extensions: ["ra"]
		},
		"audio/x-tta": { source: "apache" },
		"audio/x-wav": {
			source: "apache",
			extensions: ["wav"]
		},
		"audio/xm": {
			source: "apache",
			extensions: ["xm"]
		},
		"chemical/x-cdx": {
			source: "apache",
			extensions: ["cdx"]
		},
		"chemical/x-cif": {
			source: "apache",
			extensions: ["cif"]
		},
		"chemical/x-cmdf": {
			source: "apache",
			extensions: ["cmdf"]
		},
		"chemical/x-cml": {
			source: "apache",
			extensions: ["cml"]
		},
		"chemical/x-csml": {
			source: "apache",
			extensions: ["csml"]
		},
		"chemical/x-pdb": { source: "apache" },
		"chemical/x-xyz": {
			source: "apache",
			extensions: ["xyz"]
		},
		"font/collection": {
			source: "iana",
			extensions: ["ttc"]
		},
		"font/otf": {
			source: "iana",
			compressible: !0,
			extensions: ["otf"]
		},
		"font/sfnt": { source: "iana" },
		"font/ttf": {
			source: "iana",
			compressible: !0,
			extensions: ["ttf"]
		},
		"font/woff": {
			source: "iana",
			extensions: ["woff"]
		},
		"font/woff2": {
			source: "iana",
			extensions: ["woff2"]
		},
		"image/aces": {
			source: "iana",
			extensions: ["exr"]
		},
		"image/apng": {
			source: "iana",
			compressible: !1,
			extensions: ["apng"]
		},
		"image/avci": {
			source: "iana",
			extensions: ["avci"]
		},
		"image/avcs": {
			source: "iana",
			extensions: ["avcs"]
		},
		"image/avif": {
			source: "iana",
			compressible: !1,
			extensions: ["avif"]
		},
		"image/bmp": {
			source: "iana",
			compressible: !0,
			extensions: ["bmp", "dib"]
		},
		"image/cgm": {
			source: "iana",
			extensions: ["cgm"]
		},
		"image/dicom-rle": {
			source: "iana",
			extensions: ["drle"]
		},
		"image/dpx": {
			source: "iana",
			extensions: ["dpx"]
		},
		"image/emf": {
			source: "iana",
			extensions: ["emf"]
		},
		"image/fits": {
			source: "iana",
			extensions: ["fits"]
		},
		"image/g3fax": {
			source: "iana",
			extensions: ["g3"]
		},
		"image/gif": {
			source: "iana",
			compressible: !1,
			extensions: ["gif"]
		},
		"image/heic": {
			source: "iana",
			extensions: ["heic"]
		},
		"image/heic-sequence": {
			source: "iana",
			extensions: ["heics"]
		},
		"image/heif": {
			source: "iana",
			extensions: ["heif"]
		},
		"image/heif-sequence": {
			source: "iana",
			extensions: ["heifs"]
		},
		"image/hej2k": {
			source: "iana",
			extensions: ["hej2"]
		},
		"image/ief": {
			source: "iana",
			extensions: ["ief"]
		},
		"image/j2c": { source: "iana" },
		"image/jaii": {
			source: "iana",
			extensions: ["jaii"]
		},
		"image/jais": {
			source: "iana",
			extensions: ["jais"]
		},
		"image/jls": {
			source: "iana",
			extensions: ["jls"]
		},
		"image/jp2": {
			source: "iana",
			compressible: !1,
			extensions: ["jp2", "jpg2"]
		},
		"image/jpeg": {
			source: "iana",
			compressible: !1,
			extensions: [
				"jpg",
				"jpeg",
				"jpe"
			]
		},
		"image/jph": {
			source: "iana",
			extensions: ["jph"]
		},
		"image/jphc": {
			source: "iana",
			extensions: ["jhc"]
		},
		"image/jpm": {
			source: "iana",
			compressible: !1,
			extensions: ["jpm", "jpgm"]
		},
		"image/jpx": {
			source: "iana",
			compressible: !1,
			extensions: ["jpx", "jpf"]
		},
		"image/jxl": {
			source: "iana",
			extensions: ["jxl"]
		},
		"image/jxr": {
			source: "iana",
			extensions: ["jxr"]
		},
		"image/jxra": {
			source: "iana",
			extensions: ["jxra"]
		},
		"image/jxrs": {
			source: "iana",
			extensions: ["jxrs"]
		},
		"image/jxs": {
			source: "iana",
			extensions: ["jxs"]
		},
		"image/jxsc": {
			source: "iana",
			extensions: ["jxsc"]
		},
		"image/jxsi": {
			source: "iana",
			extensions: ["jxsi"]
		},
		"image/jxss": {
			source: "iana",
			extensions: ["jxss"]
		},
		"image/ktx": {
			source: "iana",
			extensions: ["ktx"]
		},
		"image/ktx2": {
			source: "iana",
			extensions: ["ktx2"]
		},
		"image/naplps": { source: "iana" },
		"image/pjpeg": {
			compressible: !1,
			extensions: ["jfif"]
		},
		"image/png": {
			source: "iana",
			compressible: !1,
			extensions: ["png"]
		},
		"image/prs.btif": {
			source: "iana",
			extensions: ["btif", "btf"]
		},
		"image/prs.pti": {
			source: "iana",
			extensions: ["pti"]
		},
		"image/pwg-raster": { source: "iana" },
		"image/sgi": {
			source: "apache",
			extensions: ["sgi"]
		},
		"image/svg+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["svg", "svgz"]
		},
		"image/t38": {
			source: "iana",
			extensions: ["t38"]
		},
		"image/tiff": {
			source: "iana",
			compressible: !1,
			extensions: ["tif", "tiff"]
		},
		"image/tiff-fx": {
			source: "iana",
			extensions: ["tfx"]
		},
		"image/vnd.adobe.photoshop": {
			source: "iana",
			compressible: !0,
			extensions: ["psd"]
		},
		"image/vnd.airzip.accelerator.azv": {
			source: "iana",
			extensions: ["azv"]
		},
		"image/vnd.clip": { source: "iana" },
		"image/vnd.cns.inf2": { source: "iana" },
		"image/vnd.dece.graphic": {
			source: "iana",
			extensions: [
				"uvi",
				"uvvi",
				"uvg",
				"uvvg"
			]
		},
		"image/vnd.djvu": {
			source: "iana",
			extensions: ["djvu", "djv"]
		},
		"image/vnd.dvb.subtitle": {
			source: "iana",
			extensions: ["sub"]
		},
		"image/vnd.dwg": {
			source: "iana",
			extensions: ["dwg"]
		},
		"image/vnd.dxf": {
			source: "iana",
			extensions: ["dxf"]
		},
		"image/vnd.fastbidsheet": {
			source: "iana",
			extensions: ["fbs"]
		},
		"image/vnd.fpx": {
			source: "iana",
			extensions: ["fpx"]
		},
		"image/vnd.fst": {
			source: "iana",
			extensions: ["fst"]
		},
		"image/vnd.fujixerox.edmics-mmr": {
			source: "iana",
			extensions: ["mmr"]
		},
		"image/vnd.fujixerox.edmics-rlc": {
			source: "iana",
			extensions: ["rlc"]
		},
		"image/vnd.globalgraphics.pgb": { source: "iana" },
		"image/vnd.microsoft.icon": {
			source: "iana",
			compressible: !0,
			extensions: ["ico"]
		},
		"image/vnd.mix": { source: "iana" },
		"image/vnd.mozilla.apng": { source: "iana" },
		"image/vnd.ms-dds": {
			compressible: !0,
			extensions: ["dds"]
		},
		"image/vnd.ms-modi": {
			source: "iana",
			extensions: ["mdi"]
		},
		"image/vnd.ms-photo": {
			source: "apache",
			extensions: ["wdp"]
		},
		"image/vnd.net-fpx": {
			source: "iana",
			extensions: ["npx"]
		},
		"image/vnd.pco.b16": {
			source: "iana",
			extensions: ["b16"]
		},
		"image/vnd.radiance": { source: "iana" },
		"image/vnd.sealed.png": { source: "iana" },
		"image/vnd.sealedmedia.softseal.gif": { source: "iana" },
		"image/vnd.sealedmedia.softseal.jpg": { source: "iana" },
		"image/vnd.svf": { source: "iana" },
		"image/vnd.tencent.tap": {
			source: "iana",
			extensions: ["tap"]
		},
		"image/vnd.valve.source.texture": {
			source: "iana",
			extensions: ["vtf"]
		},
		"image/vnd.wap.wbmp": {
			source: "iana",
			extensions: ["wbmp"]
		},
		"image/vnd.xiff": {
			source: "iana",
			extensions: ["xif"]
		},
		"image/vnd.zbrush.pcx": {
			source: "iana",
			extensions: ["pcx"]
		},
		"image/webp": {
			source: "iana",
			extensions: ["webp"]
		},
		"image/wmf": {
			source: "iana",
			extensions: ["wmf"]
		},
		"image/x-3ds": {
			source: "apache",
			extensions: ["3ds"]
		},
		"image/x-adobe-dng": { extensions: ["dng"] },
		"image/x-cmu-raster": {
			source: "apache",
			extensions: ["ras"]
		},
		"image/x-cmx": {
			source: "apache",
			extensions: ["cmx"]
		},
		"image/x-emf": { source: "iana" },
		"image/x-freehand": {
			source: "apache",
			extensions: [
				"fh",
				"fhc",
				"fh4",
				"fh5",
				"fh7"
			]
		},
		"image/x-icon": {
			source: "apache",
			compressible: !0,
			extensions: ["ico"]
		},
		"image/x-jng": {
			source: "nginx",
			extensions: ["jng"]
		},
		"image/x-mrsid-image": {
			source: "apache",
			extensions: ["sid"]
		},
		"image/x-ms-bmp": {
			source: "nginx",
			compressible: !0,
			extensions: ["bmp"]
		},
		"image/x-pcx": {
			source: "apache",
			extensions: ["pcx"]
		},
		"image/x-pict": {
			source: "apache",
			extensions: ["pic", "pct"]
		},
		"image/x-portable-anymap": {
			source: "apache",
			extensions: ["pnm"]
		},
		"image/x-portable-bitmap": {
			source: "apache",
			extensions: ["pbm"]
		},
		"image/x-portable-graymap": {
			source: "apache",
			extensions: ["pgm"]
		},
		"image/x-portable-pixmap": {
			source: "apache",
			extensions: ["ppm"]
		},
		"image/x-rgb": {
			source: "apache",
			extensions: ["rgb"]
		},
		"image/x-tga": {
			source: "apache",
			extensions: ["tga"]
		},
		"image/x-wmf": { source: "iana" },
		"image/x-xbitmap": {
			source: "apache",
			extensions: ["xbm"]
		},
		"image/x-xcf": { compressible: !1 },
		"image/x-xpixmap": {
			source: "apache",
			extensions: ["xpm"]
		},
		"image/x-xwindowdump": {
			source: "apache",
			extensions: ["xwd"]
		},
		"message/bhttp": { source: "iana" },
		"message/cpim": { source: "iana" },
		"message/delivery-status": { source: "iana" },
		"message/disposition-notification": {
			source: "iana",
			extensions: ["disposition-notification"]
		},
		"message/external-body": { source: "iana" },
		"message/feedback-report": { source: "iana" },
		"message/global": {
			source: "iana",
			extensions: ["u8msg"]
		},
		"message/global-delivery-status": {
			source: "iana",
			extensions: ["u8dsn"]
		},
		"message/global-disposition-notification": {
			source: "iana",
			extensions: ["u8mdn"]
		},
		"message/global-headers": {
			source: "iana",
			extensions: ["u8hdr"]
		},
		"message/http": {
			source: "iana",
			compressible: !1
		},
		"message/imdn+xml": {
			source: "iana",
			compressible: !0
		},
		"message/mls": { source: "iana" },
		"message/news": { source: "apache" },
		"message/ohttp-req": { source: "iana" },
		"message/ohttp-res": { source: "iana" },
		"message/partial": {
			source: "iana",
			compressible: !1
		},
		"message/rfc822": {
			source: "iana",
			compressible: !0,
			extensions: [
				"eml",
				"mime",
				"mht",
				"mhtml"
			]
		},
		"message/s-http": { source: "apache" },
		"message/sip": { source: "iana" },
		"message/sipfrag": { source: "iana" },
		"message/tracking-status": { source: "iana" },
		"message/vnd.si.simp": { source: "apache" },
		"message/vnd.wfa.wsc": {
			source: "iana",
			extensions: ["wsc"]
		},
		"model/3mf": {
			source: "iana",
			extensions: ["3mf"]
		},
		"model/e57": { source: "iana" },
		"model/gltf+json": {
			source: "iana",
			compressible: !0,
			extensions: ["gltf"]
		},
		"model/gltf-binary": {
			source: "iana",
			compressible: !0,
			extensions: ["glb"]
		},
		"model/iges": {
			source: "iana",
			compressible: !1,
			extensions: ["igs", "iges"]
		},
		"model/jt": {
			source: "iana",
			extensions: ["jt"]
		},
		"model/mesh": {
			source: "iana",
			compressible: !1,
			extensions: [
				"msh",
				"mesh",
				"silo"
			]
		},
		"model/mtl": {
			source: "iana",
			extensions: ["mtl"]
		},
		"model/obj": {
			source: "iana",
			extensions: ["obj"]
		},
		"model/prc": {
			source: "iana",
			extensions: ["prc"]
		},
		"model/step": {
			source: "iana",
			extensions: [
				"step",
				"stp",
				"stpnc",
				"p21",
				"210"
			]
		},
		"model/step+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["stpx"]
		},
		"model/step+zip": {
			source: "iana",
			compressible: !1,
			extensions: ["stpz"]
		},
		"model/step-xml+zip": {
			source: "iana",
			compressible: !1,
			extensions: ["stpxz"]
		},
		"model/stl": {
			source: "iana",
			extensions: ["stl"]
		},
		"model/u3d": {
			source: "iana",
			extensions: ["u3d"]
		},
		"model/vnd.bary": {
			source: "iana",
			extensions: ["bary"]
		},
		"model/vnd.cld": {
			source: "iana",
			extensions: ["cld"]
		},
		"model/vnd.collada+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["dae"]
		},
		"model/vnd.dwf": {
			source: "iana",
			extensions: ["dwf"]
		},
		"model/vnd.flatland.3dml": { source: "iana" },
		"model/vnd.gdl": {
			source: "iana",
			extensions: ["gdl"]
		},
		"model/vnd.gs-gdl": { source: "apache" },
		"model/vnd.gs.gdl": { source: "iana" },
		"model/vnd.gtw": {
			source: "iana",
			extensions: ["gtw"]
		},
		"model/vnd.moml+xml": {
			source: "iana",
			compressible: !0
		},
		"model/vnd.mts": {
			source: "iana",
			extensions: ["mts"]
		},
		"model/vnd.opengex": {
			source: "iana",
			extensions: ["ogex"]
		},
		"model/vnd.parasolid.transmit.binary": {
			source: "iana",
			extensions: ["x_b"]
		},
		"model/vnd.parasolid.transmit.text": {
			source: "iana",
			extensions: ["x_t"]
		},
		"model/vnd.pytha.pyox": {
			source: "iana",
			extensions: ["pyo", "pyox"]
		},
		"model/vnd.rosette.annotated-data-model": { source: "iana" },
		"model/vnd.sap.vds": {
			source: "iana",
			extensions: ["vds"]
		},
		"model/vnd.usda": {
			source: "iana",
			extensions: ["usda"]
		},
		"model/vnd.usdz+zip": {
			source: "iana",
			compressible: !1,
			extensions: ["usdz"]
		},
		"model/vnd.valve.source.compiled-map": {
			source: "iana",
			extensions: ["bsp"]
		},
		"model/vnd.vtu": {
			source: "iana",
			extensions: ["vtu"]
		},
		"model/vrml": {
			source: "iana",
			compressible: !1,
			extensions: ["wrl", "vrml"]
		},
		"model/x3d+binary": {
			source: "apache",
			compressible: !1,
			extensions: ["x3db", "x3dbz"]
		},
		"model/x3d+fastinfoset": {
			source: "iana",
			extensions: ["x3db"]
		},
		"model/x3d+vrml": {
			source: "apache",
			compressible: !1,
			extensions: ["x3dv", "x3dvz"]
		},
		"model/x3d+xml": {
			source: "iana",
			compressible: !0,
			extensions: ["x3d", "x3dz"]
		},
		"model/x3d-vrml": {
			source: "iana",
			extensions: ["x3dv"]
		},
		"multipart/alternative": {
			source: "iana",
			compressible: !1
		},
		"multipart/appledouble": { source: "iana" },
		"multipart/byteranges": { source: "iana" },
		"multipart/digest": { source: "iana" },
		"multipart/encrypted": {
			source: "iana",
			compressible: !1
		},
		"multipart/form-data": {
			source: "iana",
			compressible: !1
		},
		"multipart/header-set": { source: "iana" },
		"multipart/mixed": { source: "iana" },
		"multipart/multilingual": { source: "iana" },
		"multipart/parallel": { source: "iana" },
		"multipart/related": {
			source: "iana",
			compressible: !1
		},
		"multipart/report": { source: "iana" },
		"multipart/signed": {
			source: "iana",
			compressible: !1
		},
		"multipart/vnd.bint.med-plus": { source: "iana" },
		"multipart/voice-message": { source: "iana" },
		"multipart/x-mixed-replace": { source: "iana" },
		"text/1d-interleaved-parityfec": { source: "iana" },
		"text/cache-manifest": {
			source: "iana",
			compressible: !0,
			extensions: ["appcache", "manifest"]
		},
		"text/calendar": {
			source: "iana",
			extensions: ["ics", "ifb"]
		},
		"text/calender": { compressible: !0 },
		"text/cmd": { compressible: !0 },
		"text/coffeescript": { extensions: ["coffee", "litcoffee"] },
		"text/cql": { source: "iana" },
		"text/cql-expression": { source: "iana" },
		"text/cql-identifier": { source: "iana" },
		"text/css": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["css"]
		},
		"text/csv": {
			source: "iana",
			compressible: !0,
			extensions: ["csv"]
		},
		"text/csv-schema": { source: "iana" },
		"text/directory": { source: "iana" },
		"text/dns": { source: "iana" },
		"text/ecmascript": { source: "apache" },
		"text/encaprtp": { source: "iana" },
		"text/enriched": { source: "iana" },
		"text/fhirpath": { source: "iana" },
		"text/flexfec": { source: "iana" },
		"text/fwdred": { source: "iana" },
		"text/gff3": { source: "iana" },
		"text/grammar-ref-list": { source: "iana" },
		"text/hl7v2": { source: "iana" },
		"text/html": {
			source: "iana",
			compressible: !0,
			extensions: [
				"html",
				"htm",
				"shtml"
			]
		},
		"text/jade": { extensions: ["jade"] },
		"text/javascript": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["js", "mjs"]
		},
		"text/jcr-cnd": { source: "iana" },
		"text/jsx": {
			compressible: !0,
			extensions: ["jsx"]
		},
		"text/less": {
			compressible: !0,
			extensions: ["less"]
		},
		"text/markdown": {
			source: "iana",
			compressible: !0,
			extensions: ["md", "markdown"]
		},
		"text/mathml": {
			source: "nginx",
			extensions: ["mml"]
		},
		"text/mdx": {
			compressible: !0,
			extensions: ["mdx"]
		},
		"text/mizar": { source: "iana" },
		"text/n3": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["n3"]
		},
		"text/parameters": {
			source: "iana",
			charset: "UTF-8"
		},
		"text/parityfec": { source: "iana" },
		"text/plain": {
			source: "iana",
			compressible: !0,
			extensions: [
				"txt",
				"text",
				"conf",
				"def",
				"list",
				"log",
				"in",
				"ini"
			]
		},
		"text/provenance-notation": {
			source: "iana",
			charset: "UTF-8"
		},
		"text/prs.fallenstein.rst": { source: "iana" },
		"text/prs.lines.tag": {
			source: "iana",
			extensions: ["dsc"]
		},
		"text/prs.prop.logic": { source: "iana" },
		"text/prs.texi": { source: "iana" },
		"text/raptorfec": { source: "iana" },
		"text/red": { source: "iana" },
		"text/rfc822-headers": { source: "iana" },
		"text/richtext": {
			source: "iana",
			compressible: !0,
			extensions: ["rtx"]
		},
		"text/rtf": {
			source: "iana",
			compressible: !0,
			extensions: ["rtf"]
		},
		"text/rtp-enc-aescm128": { source: "iana" },
		"text/rtploopback": { source: "iana" },
		"text/rtx": { source: "iana" },
		"text/sgml": {
			source: "iana",
			extensions: ["sgml", "sgm"]
		},
		"text/shaclc": { source: "iana" },
		"text/shex": {
			source: "iana",
			extensions: ["shex"]
		},
		"text/slim": { extensions: ["slim", "slm"] },
		"text/spdx": {
			source: "iana",
			extensions: ["spdx"]
		},
		"text/strings": { source: "iana" },
		"text/stylus": { extensions: ["stylus", "styl"] },
		"text/t140": { source: "iana" },
		"text/tab-separated-values": {
			source: "iana",
			compressible: !0,
			extensions: ["tsv"]
		},
		"text/troff": {
			source: "iana",
			extensions: [
				"t",
				"tr",
				"roff",
				"man",
				"me",
				"ms"
			]
		},
		"text/turtle": {
			source: "iana",
			charset: "UTF-8",
			extensions: ["ttl"]
		},
		"text/ulpfec": { source: "iana" },
		"text/uri-list": {
			source: "iana",
			compressible: !0,
			extensions: [
				"uri",
				"uris",
				"urls"
			]
		},
		"text/vcard": {
			source: "iana",
			compressible: !0,
			extensions: ["vcard"]
		},
		"text/vnd.a": { source: "iana" },
		"text/vnd.abc": { source: "iana" },
		"text/vnd.ascii-art": { source: "iana" },
		"text/vnd.curl": {
			source: "iana",
			extensions: ["curl"]
		},
		"text/vnd.curl.dcurl": {
			source: "apache",
			extensions: ["dcurl"]
		},
		"text/vnd.curl.mcurl": {
			source: "apache",
			extensions: ["mcurl"]
		},
		"text/vnd.curl.scurl": {
			source: "apache",
			extensions: ["scurl"]
		},
		"text/vnd.debian.copyright": {
			source: "iana",
			charset: "UTF-8"
		},
		"text/vnd.dmclientscript": { source: "iana" },
		"text/vnd.dvb.subtitle": {
			source: "iana",
			extensions: ["sub"]
		},
		"text/vnd.esmertec.theme-descriptor": {
			source: "iana",
			charset: "UTF-8"
		},
		"text/vnd.exchangeable": { source: "iana" },
		"text/vnd.familysearch.gedcom": {
			source: "iana",
			extensions: ["ged"]
		},
		"text/vnd.ficlab.flt": { source: "iana" },
		"text/vnd.fly": {
			source: "iana",
			extensions: ["fly"]
		},
		"text/vnd.fmi.flexstor": {
			source: "iana",
			extensions: ["flx"]
		},
		"text/vnd.gml": { source: "iana" },
		"text/vnd.graphviz": {
			source: "iana",
			extensions: ["gv"]
		},
		"text/vnd.hans": { source: "iana" },
		"text/vnd.hgl": { source: "iana" },
		"text/vnd.in3d.3dml": {
			source: "iana",
			extensions: ["3dml"]
		},
		"text/vnd.in3d.spot": {
			source: "iana",
			extensions: ["spot"]
		},
		"text/vnd.iptc.newsml": { source: "iana" },
		"text/vnd.iptc.nitf": { source: "iana" },
		"text/vnd.latex-z": { source: "iana" },
		"text/vnd.motorola.reflex": { source: "iana" },
		"text/vnd.ms-mediapackage": { source: "iana" },
		"text/vnd.net2phone.commcenter.command": { source: "iana" },
		"text/vnd.radisys.msml-basic-layout": { source: "iana" },
		"text/vnd.senx.warpscript": { source: "iana" },
		"text/vnd.si.uricatalogue": { source: "apache" },
		"text/vnd.sosi": { source: "iana" },
		"text/vnd.sun.j2me.app-descriptor": {
			source: "iana",
			charset: "UTF-8",
			extensions: ["jad"]
		},
		"text/vnd.trolltech.linguist": {
			source: "iana",
			charset: "UTF-8"
		},
		"text/vnd.vcf": { source: "iana" },
		"text/vnd.wap.si": { source: "iana" },
		"text/vnd.wap.sl": { source: "iana" },
		"text/vnd.wap.wml": {
			source: "iana",
			extensions: ["wml"]
		},
		"text/vnd.wap.wmlscript": {
			source: "iana",
			extensions: ["wmls"]
		},
		"text/vnd.zoo.kcl": { source: "iana" },
		"text/vtt": {
			source: "iana",
			charset: "UTF-8",
			compressible: !0,
			extensions: ["vtt"]
		},
		"text/wgsl": {
			source: "iana",
			extensions: ["wgsl"]
		},
		"text/x-asm": {
			source: "apache",
			extensions: ["s", "asm"]
		},
		"text/x-c": {
			source: "apache",
			extensions: [
				"c",
				"cc",
				"cxx",
				"cpp",
				"h",
				"hh",
				"dic"
			]
		},
		"text/x-component": {
			source: "nginx",
			extensions: ["htc"]
		},
		"text/x-fortran": {
			source: "apache",
			extensions: [
				"f",
				"for",
				"f77",
				"f90"
			]
		},
		"text/x-gwt-rpc": { compressible: !0 },
		"text/x-handlebars-template": { extensions: ["hbs"] },
		"text/x-java-source": {
			source: "apache",
			extensions: ["java"]
		},
		"text/x-jquery-tmpl": { compressible: !0 },
		"text/x-lua": { extensions: ["lua"] },
		"text/x-markdown": {
			compressible: !0,
			extensions: ["mkd"]
		},
		"text/x-nfo": {
			source: "apache",
			extensions: ["nfo"]
		},
		"text/x-opml": {
			source: "apache",
			extensions: ["opml"]
		},
		"text/x-org": {
			compressible: !0,
			extensions: ["org"]
		},
		"text/x-pascal": {
			source: "apache",
			extensions: ["p", "pas"]
		},
		"text/x-processing": {
			compressible: !0,
			extensions: ["pde"]
		},
		"text/x-sass": { extensions: ["sass"] },
		"text/x-scss": { extensions: ["scss"] },
		"text/x-setext": {
			source: "apache",
			extensions: ["etx"]
		},
		"text/x-sfv": {
			source: "apache",
			extensions: ["sfv"]
		},
		"text/x-suse-ymp": {
			compressible: !0,
			extensions: ["ymp"]
		},
		"text/x-uuencode": {
			source: "apache",
			extensions: ["uu"]
		},
		"text/x-vcalendar": {
			source: "apache",
			extensions: ["vcs"]
		},
		"text/x-vcard": {
			source: "apache",
			extensions: ["vcf"]
		},
		"text/xml": {
			source: "iana",
			compressible: !0,
			extensions: ["xml"]
		},
		"text/xml-external-parsed-entity": { source: "iana" },
		"text/yaml": {
			compressible: !0,
			extensions: ["yaml", "yml"]
		},
		"video/1d-interleaved-parityfec": { source: "iana" },
		"video/3gpp": {
			source: "iana",
			extensions: ["3gp", "3gpp"]
		},
		"video/3gpp-tt": { source: "iana" },
		"video/3gpp2": {
			source: "iana",
			extensions: ["3g2"]
		},
		"video/av1": { source: "iana" },
		"video/bmpeg": { source: "iana" },
		"video/bt656": { source: "iana" },
		"video/celb": { source: "iana" },
		"video/dv": { source: "iana" },
		"video/encaprtp": { source: "iana" },
		"video/evc": { source: "iana" },
		"video/ffv1": { source: "iana" },
		"video/flexfec": { source: "iana" },
		"video/h261": {
			source: "iana",
			extensions: ["h261"]
		},
		"video/h263": {
			source: "iana",
			extensions: ["h263"]
		},
		"video/h263-1998": { source: "iana" },
		"video/h263-2000": { source: "iana" },
		"video/h264": {
			source: "iana",
			extensions: ["h264"]
		},
		"video/h264-rcdo": { source: "iana" },
		"video/h264-svc": { source: "iana" },
		"video/h265": { source: "iana" },
		"video/h266": { source: "iana" },
		"video/iso.segment": {
			source: "iana",
			extensions: ["m4s"]
		},
		"video/jpeg": {
			source: "iana",
			extensions: ["jpgv"]
		},
		"video/jpeg2000": { source: "iana" },
		"video/jpm": {
			source: "apache",
			extensions: ["jpm", "jpgm"]
		},
		"video/jxsv": { source: "iana" },
		"video/lottie+json": {
			source: "iana",
			compressible: !0
		},
		"video/matroska": { source: "iana" },
		"video/matroska-3d": { source: "iana" },
		"video/mj2": {
			source: "iana",
			extensions: ["mj2", "mjp2"]
		},
		"video/mp1s": { source: "iana" },
		"video/mp2p": { source: "iana" },
		"video/mp2t": {
			source: "iana",
			extensions: [
				"ts",
				"m2t",
				"m2ts",
				"mts"
			]
		},
		"video/mp4": {
			source: "iana",
			compressible: !1,
			extensions: [
				"mp4",
				"mp4v",
				"mpg4"
			]
		},
		"video/mp4v-es": { source: "iana" },
		"video/mpeg": {
			source: "iana",
			compressible: !1,
			extensions: [
				"mpeg",
				"mpg",
				"mpe",
				"m1v",
				"m2v"
			]
		},
		"video/mpeg4-generic": { source: "iana" },
		"video/mpv": { source: "iana" },
		"video/nv": { source: "iana" },
		"video/ogg": {
			source: "iana",
			compressible: !1,
			extensions: ["ogv"]
		},
		"video/parityfec": { source: "iana" },
		"video/pointer": { source: "iana" },
		"video/quicktime": {
			source: "iana",
			compressible: !1,
			extensions: ["qt", "mov"]
		},
		"video/raptorfec": { source: "iana" },
		"video/raw": { source: "iana" },
		"video/rtp-enc-aescm128": { source: "iana" },
		"video/rtploopback": { source: "iana" },
		"video/rtx": { source: "iana" },
		"video/scip": { source: "iana" },
		"video/smpte291": { source: "iana" },
		"video/smpte292m": { source: "iana" },
		"video/ulpfec": { source: "iana" },
		"video/vc1": { source: "iana" },
		"video/vc2": { source: "iana" },
		"video/vnd.cctv": { source: "iana" },
		"video/vnd.dece.hd": {
			source: "iana",
			extensions: ["uvh", "uvvh"]
		},
		"video/vnd.dece.mobile": {
			source: "iana",
			extensions: ["uvm", "uvvm"]
		},
		"video/vnd.dece.mp4": { source: "iana" },
		"video/vnd.dece.pd": {
			source: "iana",
			extensions: ["uvp", "uvvp"]
		},
		"video/vnd.dece.sd": {
			source: "iana",
			extensions: ["uvs", "uvvs"]
		},
		"video/vnd.dece.video": {
			source: "iana",
			extensions: ["uvv", "uvvv"]
		},
		"video/vnd.directv.mpeg": { source: "iana" },
		"video/vnd.directv.mpeg-tts": { source: "iana" },
		"video/vnd.dlna.mpeg-tts": { source: "iana" },
		"video/vnd.dvb.file": {
			source: "iana",
			extensions: ["dvb"]
		},
		"video/vnd.fvt": {
			source: "iana",
			extensions: ["fvt"]
		},
		"video/vnd.hns.video": { source: "iana" },
		"video/vnd.iptvforum.1dparityfec-1010": { source: "iana" },
		"video/vnd.iptvforum.1dparityfec-2005": { source: "iana" },
		"video/vnd.iptvforum.2dparityfec-1010": { source: "iana" },
		"video/vnd.iptvforum.2dparityfec-2005": { source: "iana" },
		"video/vnd.iptvforum.ttsavc": { source: "iana" },
		"video/vnd.iptvforum.ttsmpeg2": { source: "iana" },
		"video/vnd.motorola.video": { source: "iana" },
		"video/vnd.motorola.videop": { source: "iana" },
		"video/vnd.mpegurl": {
			source: "iana",
			extensions: ["mxu", "m4u"]
		},
		"video/vnd.ms-playready.media.pyv": {
			source: "iana",
			extensions: ["pyv"]
		},
		"video/vnd.nokia.interleaved-multimedia": { source: "iana" },
		"video/vnd.nokia.mp4vr": { source: "iana" },
		"video/vnd.nokia.videovoip": { source: "iana" },
		"video/vnd.objectvideo": { source: "iana" },
		"video/vnd.planar": { source: "iana" },
		"video/vnd.radgamettools.bink": { source: "iana" },
		"video/vnd.radgamettools.smacker": { source: "apache" },
		"video/vnd.sealed.mpeg1": { source: "iana" },
		"video/vnd.sealed.mpeg4": { source: "iana" },
		"video/vnd.sealed.swf": { source: "iana" },
		"video/vnd.sealedmedia.softseal.mov": { source: "iana" },
		"video/vnd.uvvu.mp4": {
			source: "iana",
			extensions: ["uvu", "uvvu"]
		},
		"video/vnd.vivo": {
			source: "iana",
			extensions: ["viv"]
		},
		"video/vnd.youtube.yt": { source: "iana" },
		"video/vp8": { source: "iana" },
		"video/vp9": { source: "iana" },
		"video/webm": {
			source: "apache",
			compressible: !1,
			extensions: ["webm"]
		},
		"video/x-f4v": {
			source: "apache",
			extensions: ["f4v"]
		},
		"video/x-fli": {
			source: "apache",
			extensions: ["fli"]
		},
		"video/x-flv": {
			source: "apache",
			compressible: !1,
			extensions: ["flv"]
		},
		"video/x-m4v": {
			source: "apache",
			extensions: ["m4v"]
		},
		"video/x-matroska": {
			source: "apache",
			compressible: !1,
			extensions: [
				"mkv",
				"mk3d",
				"mks"
			]
		},
		"video/x-mng": {
			source: "apache",
			extensions: ["mng"]
		},
		"video/x-ms-asf": {
			source: "apache",
			extensions: ["asf", "asx"]
		},
		"video/x-ms-vob": {
			source: "apache",
			extensions: ["vob"]
		},
		"video/x-ms-wm": {
			source: "apache",
			extensions: ["wm"]
		},
		"video/x-ms-wmv": {
			source: "apache",
			compressible: !1,
			extensions: ["wmv"]
		},
		"video/x-ms-wmx": {
			source: "apache",
			extensions: ["wmx"]
		},
		"video/x-ms-wvx": {
			source: "apache",
			extensions: ["wvx"]
		},
		"video/x-msvideo": {
			source: "apache",
			extensions: ["avi"]
		},
		"video/x-sgi-movie": {
			source: "apache",
			extensions: ["movie"]
		},
		"video/x-smv": {
			source: "apache",
			extensions: ["smv"]
		},
		"x-conference/x-cooltalk": {
			source: "apache",
			extensions: ["ice"]
		},
		"x-shader/x-fragment": { compressible: !0 },
		"x-shader/x-vertex": { compressible: !0 }
	};
})), 
// node_modules/mime-db/index.js
cS = /* @__PURE__ */ e(((e, t) => {
	t.exports = (sS(), ((e) => a.call(e, "module.exports") ? e["module.exports"] : c(s({}, "__esModule", { value: !0 }), e))(aS).default);
})), 
// node_modules/path-browserify/index.js
lS = /* @__PURE__ */ e(((e, t) => {
	function n(e) {
		if (typeof e != "string") throw TypeError("Path must be a string. Received " + JSON.stringify(e));
	}
	function r(e, t) {
		for (var n = "", r = 0, i = -1, a = 0, o, s = 0; s <= e.length; ++s) {
			if (s < e.length) o = e.charCodeAt(s);
			else if (o === 47) break;
			else o = 47;
			if (o === 47) {
				if (i !== s - 1 && a !== 1) {
					if (i !== s - 1 && a === 2) {
						if (n.length < 2 || r !== 2 || n.charCodeAt(n.length - 1) !== 46 || n.charCodeAt(n.length - 2) !== 46) {
							if (n.length > 2) {
								var c = n.lastIndexOf("/");
								if (c !== n.length - 1) {
									c === -1 ? (n = "", r = 0) : (n = n.slice(0, c), r = n.length - 1 - n.lastIndexOf("/")), i = s, a = 0;
									continue;
								}
							} else if (n.length === 2 || n.length === 1) {
								n = "", r = 0, i = s, a = 0;
								continue;
							}
						}
						t && (n.length > 0 ? n += "/.." : n = "..", r = 2);
					} else n.length > 0 ? n += "/" + e.slice(i + 1, s) : n = e.slice(i + 1, s), r = s - i - 1;
				}
				i = s, a = 0;
			} else o === 46 && a !== -1 ? ++a : a = -1;
		}
		return n;
	}
	var i = {
		resolve: function() {
			for (var e = "", t = !1, i, a = arguments.length - 1; a >= -1 && !t; a--) {
				var o;
				a >= 0 ? o = arguments[a] : (i === void 0 && (i = process.cwd()), o = i), n(o), o.length !== 0 && (e = o + "/" + e, t = o.charCodeAt(0) === 47);
			}
			return e = r(e, !t), t ? e.length > 0 ? "/" + e : "/" : e.length > 0 ? e : ".";
		},
		normalize: function(e) {
			if (n(e), e.length === 0) return ".";
			var t = e.charCodeAt(0) === 47, i = e.charCodeAt(e.length - 1) === 47;
			return (e = r(e, !t)).length === 0 && !t && (e = "."), e.length > 0 && i && (e += "/"), t ? "/" + e : e;
		},
		isAbsolute: function(e) {
			return n(e), e.length > 0 && e.charCodeAt(0) === 47;
		},
		join: function() {
			if (arguments.length === 0) return ".";
			for (var e, t = 0; t < arguments.length; ++t) {
				var r = arguments[t];
				n(r), r.length > 0 && (e === void 0 ? e = r : e += "/" + r);
			}
			return e === void 0 ? "." : i.normalize(e);
		},
		relative: function(e, t) {
			if (n(e), n(t), e === t || (e = i.resolve(e), t = i.resolve(t), e === t)) return "";
			for (var r = 1; r < e.length && e.charCodeAt(r) === 47; ++r);
			for (var a = e.length, o = a - r, s = 1; s < t.length && t.charCodeAt(s) === 47; ++s);
			for (var c = t.length - s, l = o < c ? o : c, u = -1, d = 0; d <= l; ++d) {
				if (d === l) {
					if (c > l) {
						if (t.charCodeAt(s + d) === 47) return t.slice(s + d + 1);
						if (d === 0) return t.slice(s + d);
					} else o > l && (e.charCodeAt(r + d) === 47 ? u = d : d === 0 && (u = 0));
					break;
				}
				var f = e.charCodeAt(r + d);
				if (f !== t.charCodeAt(s + d)) break;
				f === 47 && (u = d);
			}
			var p = "";
			for (d = r + u + 1; d <= a; ++d) (d === a || e.charCodeAt(d) === 47) && (p.length === 0 ? p += ".." : p += "/..");
			return p.length > 0 ? p + t.slice(s + u) : (s += u, t.charCodeAt(s) === 47 && ++s, t.slice(s));
		},
		_makeLong: function(e) {
			return e;
		},
		dirname: function(e) {
			if (n(e), e.length === 0) return ".";
			for (var t = e.charCodeAt(0), r = t === 47, i = -1, a = !0, o = e.length - 1; o >= 1; --o) if ((t = e.charCodeAt(o)) === 47) {
				if (!a) {
					i = o;
					break;
				}
			} else a = !1;
			return i === -1 ? r ? "/" : "." : r && i === 1 ? "//" : e.slice(0, i);
		},
		basename: function(e, t) {
			if (t !== void 0 && typeof t != "string") throw TypeError("\"ext\" argument must be a string");
			n(e);
			var r = 0, i = -1, a = !0, o;
			if (t !== void 0 && t.length > 0 && t.length <= e.length) {
				if (t.length === e.length && t === e) return "";
				var s = t.length - 1, c = -1;
				for (o = e.length - 1; o >= 0; --o) {
					var l = e.charCodeAt(o);
					if (l === 47) {
						if (!a) {
							r = o + 1;
							break;
						}
					} else c === -1 && (a = !1, c = o + 1), s >= 0 && (l === t.charCodeAt(s) ? --s === -1 && (i = o) : (s = -1, i = c));
				}
				return r === i ? i = c : i === -1 && (i = e.length), e.slice(r, i);
			}
			for (o = e.length - 1; o >= 0; --o) if (e.charCodeAt(o) === 47) {
				if (!a) {
					r = o + 1;
					break;
				}
			} else i === -1 && (a = !1, i = o + 1);
			return i === -1 ? "" : e.slice(r, i);
		},
		extname: function(e) {
			n(e);
			for (var t = -1, r = 0, i = -1, a = !0, o = 0, s = e.length - 1; s >= 0; --s) {
				var c = e.charCodeAt(s);
				if (c === 47) {
					if (!a) {
						r = s + 1;
						break;
					}
				} else i === -1 && (a = !1, i = s + 1), c === 46 ? t === -1 ? t = s : o !== 1 && (o = 1) : t !== -1 && (o = -1);
			}
			return t === -1 || i === -1 || o === 0 || o === 1 && t === i - 1 && t === r + 1 ? "" : e.slice(t, i);
		},
		format: function(e) {
			if (typeof e != "object" || !e) throw TypeError("The \"pathObject\" argument must be of type Object. Received type " + typeof e);
			return function(e, t) {
				var n = t.dir || t.root, r = t.base || (t.name || "") + (t.ext || "");
				return n ? n === t.root ? n + r : n + e + r : r;
			}("/", e);
		},
		parse: function(e) {
			n(e);
			var t = {
				root: "",
				dir: "",
				base: "",
				ext: "",
				name: ""
			};
			if (e.length === 0) return t;
			var r = e.charCodeAt(0), i = r === 47, a;
			i ? (t.root = "/", a = 1) : a = 0;
			for (var o = -1, s = 0, c = -1, l = !0, u = e.length - 1, d = 0; u >= a; --u) if ((r = e.charCodeAt(u)) === 47) {
				if (!l) {
					s = u + 1;
					break;
				}
			} else c === -1 && (l = !1, c = u + 1), r === 46 ? o === -1 ? o = u : d !== 1 && (d = 1) : o !== -1 && (d = -1);
			return o === -1 || c === -1 || d === 0 || d === 1 && o === c - 1 && o === s + 1 ? c !== -1 && (t.base = t.name = s === 0 && i ? e.slice(1, c) : e.slice(s, c)) : (s === 0 && i ? (t.name = e.slice(1, o), t.base = e.slice(1, c)) : (t.name = e.slice(s, o), t.base = e.slice(s, c)), t.ext = e.slice(o, c)), s > 0 ? t.dir = e.slice(0, s - 1) : i && (t.dir = "/"), t;
		},
		sep: "/",
		delimiter: ":",
		win32: null,
		posix: null
	};
	i.posix = i, t.exports = i;
})), 
// node_modules/mime-types/mimeScore.js
uS = /* @__PURE__ */ e(((e, t) => {
	var n = {
		"prs.": 100,
		"x-": 200,
		"x.": 300,
		"vnd.": 400,
		default: 900
	}, r = {
		nginx: 10,
		apache: 20,
		iana: 40,
		default: 30
	}, i = {
		application: 1,
		font: 2,
		audio: 2,
		video: 3,
		default: 0
	};
	t.exports = function(e, t = "default") {
		if (e === "application/octet-stream") return 0;
		let [a, o] = e.split("/"), s = n[o.replace(/(\.|x-).*/, "$1")] || n.default, c = r[t] || r.default, l = i[a] || i.default, u = 1 - e.length / 100;
		return s + c + l + u;
	};
})), 
// node_modules/mime-types/index.js
dS = /* @__PURE__ */ e(((e) => {
	var t = cS(), n = lS().extname, r = uS(), i = /^\s*([^;\s]*)(?:;|\s|$)/, a = /^text\//i;
	e.charset = o, e.charsets = { lookup: o }, e.contentType = function(t) {
		if (!t || typeof t != "string") return !1;
		var n = t.indexOf("/") === -1 ? e.lookup(t) : t;
		if (!n) return !1;
		if (n.indexOf("charset") === -1) {
			var r = e.charset(n);
			r && (n += "; charset=" + r.toLowerCase());
		}
		return n;
	}, e.extension = s, e.extensions = Object.create(null), e.lookup = function(t) {
		if (!t || typeof t != "string") return !1;
		var r = n("x." + t).toLowerCase().slice(1);
		return r && e.types[r] || !1;
	}, e.types = Object.create(null), e._extensionConflicts = [], function(n, r) {
		Object.keys(t).forEach(function(i) {
			var a = t[i].extensions;
			if (a && a.length) {
				n[i] = a;
				for (var o = 0; o < a.length; o++) {
					var s = a[o];
					r[s] = c(s, r[s], i);
					let t = l(s, r[s], i);
					t !== r[s] && e._extensionConflicts.push([
						s,
						t,
						r[s]
					]);
				}
			}
		});
	}(e.extensions, e.types);
	function o(e) {
		if (!e || typeof e != "string") return !1;
		var n = i.exec(e), r = n && t[n[1].toLowerCase()];
		return r && r.charset ? r.charset : n && a.test(n[1]) ? "UTF-8" : !1;
	}
	function s(t) {
		if (!t || typeof t != "string") return !1;
		var n = i.exec(t), r = n && e.extensions[n[1].toLowerCase()];
		return !r || !r.length ? !1 : r[0];
	}
	function c(e, n, i) {
		return (n ? r(n, t[n].source) : 0) > (i ? r(i, t[i].source) : 0) ? n : i;
	}
	function l(n, r, i) {
		var a = [
			"nginx",
			"apache",
			void 0,
			"iana"
		], o = r ? a.indexOf(t[r].source) : 0, c = i ? a.indexOf(t[i].source) : 0;
		return e.types[s] !== "application/octet-stream" && (o > c || o === c && e.types[s]?.slice(0, 12) === "application/") || o > c ? r : i;
	}
})), 
// node_modules/solid-logic/dist/resource/resourceLogic.esm.js
fS = /* @__PURE__ */ l(dS());
function pS(e, t, n, r) {
	function i(e) {
		return n.isContainer(e);
	}
	function a(t) {
		let n = t.uri.endsWith("/") ? t.uri : `${t.uri}/`;
		return e.sym(`${n}index.ttl#this`);
	}
	function o(t) {
		return e.holds(t, X.rdf("type"), X.space("Storage"));
	}
	function s(t, n) {
		let r = e.findTypeURIs(t), i = n.toLowerCase(), a = gn(`${i}/*`).uri.split("*")[0];
		return Object.keys(r).some((e) => e.startsWith(a)) || {
			audio: "http://purl.org/dc/dcmitype/Sound",
			image: "http://purl.org/dc/dcmitype/Image",
			video: "http://purl.org/dc/dcmitype/MovingImage"
		}[i] in r ? !0 : (e.fetcher.getHeader(t, "content-type") || []).some((e) => e.split(";", 1)[0].trim().toLowerCase().startsWith(`${i}/`));
	}
	function c(t, n) {
		let r, i = !1, a = !1, o = !1, s = !1, c, l;
		if (n.headers) {
			r = n.headers.get("content-type")?.split(";")[0] ?? void 0;
			let u = tS(n.headers.get("wac-allow"));
			i = u.canEdit, a = u.canManageAccess, o = u.isPublic, s = u.isPublicKnown, c = n.headers.get("etag") ?? void 0, l = e.anyValue(t, X.dct("modified")) || e.anyValue(t, X.dc("modified")) || void 0;
		}
		n.headers && n.headers.get("content-type") || n.headers && n.headers.get("wac-allow") && n.headers.get("etag") || e.each(null, e.sym("http://www.w3.org/2007/ont/link#requestedURI"), t).map((n) => {
			let u = e.any(n, e.sym("http://www.w3.org/2007/ont/link#response"));
			if (u && u.termType === "NamedNode") {
				let n = e.anyValue(u, X.httph("content-type")) || void 0;
				r === void 0 && (r = n);
				let d = tS(e.anyValue(u, X.httph("wac-allow")) || e.anyValue(u, X.httph("WAC-Allow")));
				i ||= d.canEdit, a ||= d.canManageAccess, o ||= d.isPublic, s ||= d.isPublicKnown;
				let f = e.anyValue(u, X.httph("etag")) || void 0;
				c === void 0 && (c = f), l = e.anyValue(t, X.dct("modified")) || e.anyValue(t, X.dc("modified")) || void 0;
			}
		});
		let u = e.any(t, _7)?.value || void 0;
		return {
			contentType: r,
			access: {
				canEdit: i,
				canManageAccess: a,
				isPublic: o,
				isPublicKnown: s
			},
			aclUri: u,
			eTag: c,
			modified: l
		};
	}
	async function l(t) {
		let n = await e.fetcher.webOperation("HEAD", t.uri);
		return _9(n, "HEAD"), c(t, n);
	}
	async function u(e) {
		let t = e.dir();
		if (!t || t.termType !== "NamedNode") return !1;
		try {
			return (await l(t)).access.canEdit;
		} catch {
			return !1;
		}
	}
	function d() {
		let t = e.each(null, X.rdf("type"), X.space("Storage")), n = e.statementsMatching(null, X.space("storage"), null, null).map((e) => e.object);
		return [...t, ...n].filter((e) => e.termType === "NamedNode");
	}
	async function f(t) {
		let n = (typeof t == "string" ? mf(t) : t).doc();
		if (!n.uri.endsWith("/") && !i(n) && !function(e) {
			return nS.some((t) => e.uri.endsWith(`/${t}`));
		}(n)) return !1;
		let r = n.uri.endsWith("/") ? n : n.dir();
		for (; r;) {
			let t = r;
			if (d().some((e) => e.uri === t.uri)) return rS(n, [r]);
			try {
				await e.fetcher.load(r);
			} catch (e) {
				if (up(`Unable to load ancestor ${r.uri} while checking deletion protection for ${n.uri}`, e), rS(n, [r])) return !0;
			}
			if (d().some((e) => e.uri === t.uri)) return rS(n, [r]);
			let i = r.dir();
			r = i?.uri === r.uri ? null : i;
		}
		return up(`Unable to determine storage root for ${n.uri}; deletion is disabled`), !0;
	}
	async function p(t) {
		if (await f(t)) return !1;
		let n = await u(t);
		if (!n) return !1;
		if (!(t.uri.endsWith("/") || i(t))) return n;
		try {
			await e.fetcher.load(t);
		} catch (e) {
			return up("Unable to verify container before deletion", e), !1;
		}
		return !o(t);
	}
	async function m(e, t) {
		if (t) try {
			await r.deleteTypeIndexRegistrationForResource(e, t);
		} catch {}
	}
	async function h(t, r = {}) {
		let a = t.dir(), o;
		if (i(t)) {
			let e = await n.getContainerMembers(t);
			await Promise.all(e.map((e) => h(mf(e), r)));
		}
		try {
			o = await e.fetcher._fetch(t.value, { method: "DELETE" }), _9(o, "DELETE", { allowNotFound: !0 });
		} catch (e) {
			if (!eS(e)) throw e;
		}
		return r.deleteTypeIndexes && await m(t, r.user), a && e.removeMatches(a, X.ldp("contains"), t), e.removeDocument(t), e.fetcher.unload(t.doc()), lp(`Deleted resource: ${t.value}`), o;
	}
	return {
		uploadFiles: function(t, n) {
			let r = (e, t) => {
				let n = typeof t == "object" && t ? t : void 0, r = n?.response?.status, i = n?.status, a = typeof r == "number" ? r : typeof i == "number" ? i : void 0;
				return new iS(t instanceof Error ? t.message : typeof n?.message == "string" ? n.message : typeof t == "string" ? t : "Upload failed", e, a);
			};
			return Promise.all(t.map((t) => new Promise((i) => {
				let a = new FileReader();
				a.onload = (a) => {
					try {
						let o = a.target?.result;
						if (!(o instanceof ArrayBuffer)) {
							i({
								success: !1,
								file: t,
								error: r(void 0, /* @__PURE__ */ Error("Unable to read file as an ArrayBuffer"))
							});
							return;
						}
						let s = "", c = t.type;
						if (c) {
							let e = fS.extension(t.type);
							e && e !== "false" && !t.name.endsWith(`.${e}`) && t.type !== fS.lookup(t.name) && (s = `_.${e}`);
						} else if (!(c = fS.lookup(t.name) || "")) {
							i({
								success: !1,
								file: t,
								error: r(void 0, /* @__PURE__ */ Error("Filename has no recognized content type"))
							});
							return;
						}
						let l = `${n}${n.endsWith("/") ? "" : "/"}${encodeURIComponent(t.name)}${s}`;
						e.fetcher.webOperation("PUT", l, {
							data: o,
							contentType: c
						}).then((e) => i(e.ok ? {
							success: !0,
							file: t,
							uploadedUri: l
						} : {
							success: !1,
							file: t,
							error: new iS(`HTTP error on PUT! Status: ${e.status}`, l, e.status)
						}), (e) => i({
							success: !1,
							file: t,
							error: r(l, e)
						}));
					} catch (e) {
						i({
							success: !1,
							file: t,
							error: r(void 0, e)
						});
					}
				}, a.onerror = () => {
					i({
						success: !1,
						file: t,
						error: r(void 0, /* @__PURE__ */ Error("Unable to read file"))
					});
				}, a.onabort = () => {
					i({
						success: !1,
						file: t,
						error: r(void 0, /* @__PURE__ */ Error("File reading was aborted"))
					});
				};
				try {
					a.readAsArrayBuffer(t);
				} catch (e) {
					i({
						success: !1,
						file: t,
						error: r(void 0, e)
					});
				}
			}).catch((e) => ({
				success: !1,
				file: t,
				error: r(void 0, e)
			}))));
		},
		recursiveDelete: h,
		deleteResourceAndTypeIndexIfExists: async function(e, t) {
			await h(e, {
				deleteTypeIndexes: !0,
				user: t
			});
		},
		fetchMetadata: async function(e) {
			return l(e);
		},
		fetchMetadataWithDelete: async function(e) {
			let t;
			try {
				t = await l(e);
			} catch {
				t = {
					contentType: void 0,
					access: {
						canEdit: !1,
						canManageAccess: !1,
						isPublic: !1
					},
					aclUri: void 0,
					eTag: void 0,
					modified: void 0
				};
			}
			let n = await p(e), r = {
				canEdit: t.access?.canEdit ?? !1,
				canManageAccess: t.access?.canManageAccess ?? !1,
				isPublic: t.access?.isPublic ?? !1,
				isPublicKnown: t.access?.isPublicKnown ?? !1,
				canDelete: n
			};
			return {
				...t,
				access: r
			};
		},
		fetchContentAndMetadata: async function(t) {
			try {
				let n = await e.fetcher.webOperation("GET", t.uri);
				_9(n, "GET");
				let r = n.responseText;
				if (r === void 0) throw Error("No text in response object");
				let i = c(t, n);
				if (!i.contentType) throw Error("No content-type available");
				return {
					content: r,
					metadata: i
				};
			} catch (e) {
				throw Error(`Error reading file: ${e instanceof Error ? e.message : String(e)}`);
			}
		},
		createContainer: function(e) {
			return n.createContainer(e);
		},
		isContainer: i,
		getContainerMembers: function(e) {
			return n.getContainerElements(e);
		},
		getContainerMemberCount: function(e) {
			return n.getContainerMemberCount(e);
		},
		getContainerIndexThing: a,
		containerHasIndexDocument: function(t) {
			return e.holds(t, X.ldp("contains"), a(t).doc());
		},
		isProtectedResource: f,
		isStorageRoot: o,
		isHiddenFile: function(e) {
			let t = e.dir();
			if (!t) return !1;
			let n = e.uri.slice(t.uri.length);
			return n.startsWith(".") || n.endsWith(".acl") || n.endsWith(".meta") || n.endsWith("~");
		},
		isMediaType: s,
		isImage: function(e) {
			return s(e, "image");
		},
		isAudio: function(e) {
			return s(e, "audio");
		},
		isVideo: function(e) {
			return s(e, "video");
		},
		isWebId: function(e) {
			let t = typeof e == "string" ? e : e.value;
			try {
				let e = new URL(t);
				return e.hash === "#me" && /\/profile\/card\.ttl$/.test(e.pathname);
			} catch {
				return !1;
			}
		}
	};
}
// node_modules/solid-logic/dist/logic/CustomError.esm.js
var mS = class extends Error {
	constructor(e) {
		super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = new.target.name;
	}
}, hS = class extends mS {}, gS = class extends mS {}, _S = class extends mS {}, eC = class extends mS {}, tC = class extends mS {}, nC = class extends mS {
	constructor(e, t) {
		super(t), this.status = e;
	}
};
// node_modules/solid-logic/dist/typeIndex/typeIndexDocuments.esm.js
function rC() {
	return "@prefix solid: <http://www.w3.org/ns/solid/terms#>.\n<>\n    a solid:TypeIndex ;\n    a solid:ListedDocument.";
}
function iC() {
	return "@prefix solid: <http://www.w3.org/ns/solid/terms#>.\n<>\n    a solid:TypeIndex ;\n    a solid:UnlistedDocument.";
}
// node_modules/solid-logic/dist/typeIndex/typeIndexAclDocuments.esm.js
function aC(e, t) {
	let n = new URL(t).pathname.split("/").pop() || "publicTypeIndex.ttl";
	return [
		"# ACL resource for the Public Type Index",
		"",
		"@prefix acl: <http://www.w3.org/ns/auth/acl#>.",
		"@prefix foaf: <http://xmlns.com/foaf/0.1/>.",
		"",
		"<#owner>",
		"    a acl:Authorization;",
		"",
		"    acl:agent",
		`        <${e}>;`,
		"",
		`    acl:accessTo <./${n}>;`,
		"",
		"    acl:mode",
		"        acl:Read, acl:Write, acl:Control.",
		"",
		"# Public-readable",
		"<#public>",
		"    a acl:Authorization;",
		"",
		"    acl:agentClass foaf:Agent;",
		"",
		`    acl:accessTo <./${n}>;`,
		"",
		"    acl:mode acl:Read."
	].join("\n");
}
// node_modules/solid-logic/dist/profile/profileDocuments.esm.js
function oC() {
	return "@prefix dct: <http://purl.org/dc/terms/>.\n@prefix pim: <http://www.w3.org/ns/pim/space#>.\n@prefix solid: <http://www.w3.org/ns/solid/terms#>.\n<>\n    a pim:ConfigurationFile ;\n    dct:title \"Preferences file\".";
}
// node_modules/solid-logic/dist/util/containerLogic.esm.js
function sC(e) {
	function t(t) {
		return e.statementsMatching(t, mf("http://www.w3.org/ns/ldp#contains"), void 0).map((e) => e.object);
	}
	function n(t) {
		let n = e.findTypeURIs(t);
		return !!(t.value.charAt(t.value.length - 1) === "/" || n[X.ldp("Container").uri] || n[X.ldp("BasicContainer").uri]);
	}
	return {
		isContainer: n,
		createContainer: async function(t) {
			if (!n(mf(t))) throw Error(`Not a container URL ${t}`);
			let r = await e.fetcher._fetch(t, {
				method: "PUT",
				headers: {
					"Content-Type": "text/turtle",
					"If-None-Match": "*",
					Link: "<http://www.w3.org/ns/ldp#BasicContainer>; rel=\"type\""
				},
				body: " "
			});
			if (r.status !== 409 && r.status.toString()[0] !== "2") throw Error(`Not OK: got ${r.status} response while creating container at ${t}`);
		},
		getContainerElements: t,
		getContainerMembers: async function(n) {
			return await e.fetcher.load(n), t(n);
		},
		getContainerMemberCount: function(e) {
			return t(e).length;
		}
	};
}
// node_modules/solid-logic/dist/profile/profileLogic.esm.js
function cC(e, t, n) {
	let r = X, i = sC(e), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	function s(e) {
		return !!e && (e.startsWith("https://") || e.startsWith("http://"));
	}
	function c(e) {
		let t = e.doc(), n = t.dir();
		if (n?.uri && s(n.uri)) return n.uri;
		let r = t.uri;
		if (!r || !s(r)) return null;
		let i = r.split("#")[0], a = i.lastIndexOf("/");
		return a === -1 ? null : i.slice(0, a + 1);
	}
	function l(e, t) {
		let n = c(e);
		if (!n) throw Error(`Cannot derive directory for preferences file ${e.uri}`);
		return mf(n + t);
	}
	function u(e) {
		if (e?.response?.status === 404) return !0;
		let t = `${e?.message || e || ""}`;
		return t.includes("404") || t.includes("Not Found");
	}
	async function d(t) {
		let n = mf(t);
		try {
			await e.fetcher.load(n);
			return;
		} catch (e) {
			if (!u(e)) throw e;
		}
		await i.createContainer(t);
	}
	async function f(t, n) {
		let r = c(n);
		if (!r) throw Error(`Cannot derive settings directory from ${n.uri}`);
		await d(r);
		let i = mf(r), a;
		try {
			await e.fetcher.load(i), a = e.any(i, _7)?.value;
		} catch (e) {
			if (!u(e)) throw e;
		}
		a ||= `${r}.acl`;
		let o = mf(a);
		try {
			await e.fetcher.load(o);
			return;
		} catch (e) {
			if (!u(e)) throw e;
		}
		await e.fetcher.webOperation("PUT", o.uri, {
			data: (
			// node_modules/solid-logic/dist/profile/profileAclDocuments.esm.js
			function(e) {
				return [
					"@prefix acl: <http://www.w3.org/ns/auth/acl#>.",
					"",
					"<#owner>",
					"a acl:Authorization;",
					`acl:agent <${e}>;`,
					"acl:accessTo <./>;",
					"acl:default <./>;",
					"acl:mode acl:Read, acl:Write, acl:Control."
				].join("\n");
			})(t.uri),
			contentType: "text/turtle"
		});
	}
	async function p(t, r, i = !1) {
		if (!await n.loadOrCreateWithContentOnCreate(r, rC()) && !i) return;
		let a;
		try {
			await e.fetcher.load(r), a = e.any(r, _7)?.value;
		} catch (e) {
			if (!u(e)) throw e;
		}
		a ||= `${r.uri}.acl`;
		let o = mf(a);
		try {
			await e.fetcher.webOperation("PUT", o.uri, {
				data: aC(t.uri, r.uri),
				contentType: "text/turtle",
				headers: { "If-None-Match": "*" }
			});
		} catch (e) {
			if ((e?.response?.status ?? e?.status) !== 412) throw e;
		}
	}
	async function m(e) {
		await n.loadOrCreateWithContentOnCreate(e, iC());
	}
	async function h(t, i) {
		let a = i.doc(), o = t.doc();
		await e.fetcher.load(a);
		let s = e.any(t, r.solid("publicTypeIndex"), null, o), c = e.any(t, r.solid("publicTypeIndex"), null, a), u = s || c || l(i, "publicTypeIndex.ttl"), d = e.any(t, r.solid("privateTypeIndex"), null, a) || l(i, "privateTypeIndex.ttl"), f = !s;
		f && await n.followOrCreateLinkWithContentOnCreate(t, r.solid("publicTypeIndex"), u, o, rC());
		let h = [];
		e.holds(a, r.rdf("type"), r.space("ConfigurationFile"), a) || h.push(pf(a, r.rdf("type"), r.space("ConfigurationFile"), a)), e.holds(a, r.dct("title"), void 0, a) || h.push(pf(a, r.dct("title"), ep("Preferences file"), a)), e.holds(t, r.solid("publicTypeIndex"), u, a) || h.push(pf(t, r.solid("publicTypeIndex"), u, a)), e.holds(t, r.solid("privateTypeIndex"), d, a) || h.push(pf(t, r.solid("privateTypeIndex"), d, a)), h.length > 0 && (await e.updater.update([], h), await e.fetcher.load(a)), await p(t, u, f), await m(d);
	}
	async function g(e) {
		try {
			return !!await n.loadOrCreateWithContentOnCreate(e, oC());
		} catch (t) {
			throw t.response?.status === 401 ? new hS() : t.response?.status === 403 ? m9(e) ? new gS() : new _S() : t;
		}
	}
	async function _(t) {
		let i = o.get(t.uri);
		if (i) return i;
		let s = a.get(t.uri);
		if (s) return s;
		let c = (async () => {
			await v(t);
			let i = function(e) {
				return mf(e.uri.replace("/profile/", "/").replace("/public/", "/").split("/").slice(0, -1).join("/") + "/settings/prefs.ttl");
			}(t), a;
			try {
				a = e.any(t, r.space("preferencesFile"), null, t.doc()) || await n.followOrCreateLink(t, r.space("preferencesFile"), i, t.doc()), await f(t, a), await g(a), await h(t, a);
			} catch (e) {
				throw up(`User ${t} has no pointer in profile to preferences file.`), e instanceof eC || e instanceof tC || e instanceof hS || e instanceof gS || e instanceof _S || e instanceof nC, e;
			}
			try {
				await e.fetcher.load(a);
			} catch (n) {
				let r = `Unable to load preference of user ${t}: ${n}`;
				if (n.response?.status === 404) return await f(t, a), await g(a), await h(t, a), await e.fetcher.load(a), a;
				throw up(r), n.response.status === 401 ? new hS() : n.response.status === 403 ? m9(a) ? new gS() : new _S() : Error(r);
			}
			return o.set(t.uri, a), a;
		})();
		a.set(t.uri, c);
		try {
			return await c;
		} finally {
			a.get(t.uri) === c && a.delete(t.uri);
		}
	}
	async function v(t) {
		if (!t) throw Error("loadProfile: no user given.");
		try {
			await e.fetcher.load(t.doc());
		} catch (e) {
			throw Error(`Unable to load profile of user ${t}: ${e}`);
		}
		return t.doc();
	}
	function y(t) {
		return e.any(t, r.space("storage"), void 0, t.doc());
	}
	return {
		loadMe: async function() {
			let n = t.currentUser();
			if (n === null) throw Error("Current user not found! Not logged in?");
			return await e.fetcher.load(n.doc()), n;
		},
		getPodRoot: function(e) {
			let t = y(e);
			if (!t) throw Error("User pod root not found!");
			return t;
		},
		getMainInbox: async function(t) {
			await e.fetcher.load(t);
			let n = e.any(t, r.ldp("inbox"), void 0, t.doc());
			if (!n) throw Error("User main inbox not found!");
			return n;
		},
		findStorage: y,
		loadPreferences: _,
		loadProfile: v,
		silencedLoadPreferences: async function(e) {
			try {
				return await _(e);
			} catch {}
		}
	};
}
// node_modules/solid-logic/dist/typeIndex/typeIndexLogic.esm.js
function lC(e, t, n, r) {
	let i = X;
	function a(e) {
		return !!e && (e.startsWith("https://") || e.startsWith("http://"));
	}
	async function o(t, a) {
		if (!t) throw Error("loadTypeIndexesFor: No user given");
		let o = await n.loadProfile(t), s = null;
		try {
			let n = e.any(t, i.solid("publicTypeIndex"), void 0, o);
			if (n) s = n;
			else if (a) {
				let e = null;
				try {
					e = p(t);
				} catch {
					up(`User ${t} has no usable profile document directory for publicTypeIndex.`);
				}
				e && (s = await r.followOrCreateLinkWithContentOnCreate(t, i.solid("publicTypeIndex"), e, o, rC()));
			}
		} catch (e) {
			up(`User ${t} has no pointer in profile to publicTypeIndex file: ${e}`);
		}
		let c = s ? [{
			label: "public",
			index: s,
			agent: t
		}] : [], l, u;
		try {
			l = await n.silencedLoadPreferences(t);
		} catch {
			l = null;
		}
		if (l) {
			let n = null;
			if (a) try {
				n = m(l);
			} catch {
				up(`User ${t} has no usable preferences document directory for privateTypeIndex.`);
			}
			let o = null;
			try {
				let s = e.any(t, i.solid("privateTypeIndex"), void 0, l);
				s ? o = s : a && n && (o = await r.followOrCreateLinkWithContentOnCreate(t, i.solid("privateTypeIndex"), n, l, iC()));
			} catch (e) {
				up(`User ${t} has no pointer in preference file to privateTypeIndex file: ${e}`);
			}
			u = o ? [{
				label: "private",
				index: o,
				agent: t
			}] : [];
		} else u = [];
		let d = c.concat(u);
		if (d.length === 0) return d;
		let f = d.map((e) => e.index);
		try {
			await e.fetcher.load(f);
		} catch (e) {
			up("Problems loading type index: ", e);
		}
		return d;
	}
	async function s(e) {
		return o(e, !0);
	}
	async function c(e) {
		return o(e, !1);
	}
	async function l(t) {
		let r;
		try {
			r = await n.silencedLoadPreferences(t);
		} catch {
			up(`User ${t} has no pointer in profile to preferences file.`);
		}
		if (r) {
			let n = e.each(t, i.solid("community"), void 0, r).concat(e.each(t, i.solid("community"), void 0, t.doc())), o = [];
			for (let e of n) if (e.termType !== "NamedNode" || !a(e.uri)) up(`Skipping malformed community node for ${t}: ${e}`);
			else try {
				o = o.concat(await s(e));
			} catch (t) {
				up(`Skipping community type indexes for ${e.uri}: ${t}`);
			}
			return o;
		}
		return [];
	}
	async function u(e) {
		return (await s(e)).concat(await l(e));
	}
	async function d(e, t) {
		let n = await u(t), r = [];
		for (let t of n) {
			let n = await h(t, e);
			r = r.concat(n);
		}
		return r;
	}
	function f(e) {
		let t = e.doc(), n = t.dir();
		if (n?.uri && a(n.uri)) return n.uri;
		let r = t.uri;
		if (!r || !a(r)) return lp(`docDirUri: missing or non-http(s) doc uri for ${e?.uri}`), null;
		let i = r.split("#")[0], o = i.lastIndexOf("/");
		return o === -1 ? (lp(`docDirUri: no slash in doc uri ${r}`), null) : i.slice(0, o + 1);
	}
	function p(e) {
		let t = f(e);
		if (!t) throw Error(`suggestPublicTypeIndex: Cannot derive directory for ${e.uri}`);
		return mf(t + "publicTypeIndex.ttl");
	}
	function m(e) {
		let t = f(e);
		if (!t) throw Error(`suggestPrivateTypeIndex: Cannot derive directory for ${e.uri}`);
		return mf(t + "privateTypeIndex.ttl");
	}
	async function h(t, n) {
		let r = t.index, a = [], o = e.statementsMatching(null, i.solid("instance"), null, r).concat(e.statementsMatching(null, i.solid("instanceContainer"), null, r)).map((e) => e.subject);
		for (let s of o) {
			let o = e.any(s, i.solid("forClass"), null, r);
			if (!n || o.sameTerm(n)) {
				let n = e.each(s, i.solid("instance"), null, r);
				for (let e of n) a.push({
					instance: e,
					type: o,
					scope: t
				});
				let c = e.each(s, i.solid("instanceContainer"), null, r);
				for (let n of c) await e.fetcher.load(n), a.push({
					instance: mf(n.value),
					type: o,
					scope: t
				});
			}
		}
		return a;
	}
	return {
		registerInTypeIndex: async function(t, n, r) {
			let a = p9(n), o = [
				pf(a, i.rdf("type"), i.solid("TypeRegistration"), n),
				pf(a, i.solid("forClass"), r, n),
				pf(a, i.solid("instance"), t, n)
			];
			try {
				await e.updater.update([], o);
			} catch (e) {
				let r = `Unable to register ${t} in index ${n}: ${e}`;
				return console.warn(r), null;
			}
			return a;
		},
		getRegistrations: function(t, n) {
			return e.each(void 0, i.solid("instance"), t).filter((t) => e.holds(t, i.solid("forClass"), n));
		},
		loadTypeIndexesFor: s,
		loadCommunityTypeIndexes: l,
		loadAllTypeIndexes: u,
		getScopedAppInstances: d,
		getAppInstances: async function(e) {
			let n = t.currentUser();
			if (!n) throw Error("getAppInstances: Must be logged in to find apps.");
			return (await d(e, n)).map((e) => e.instance);
		},
		suggestPublicTypeIndex: p,
		suggestPrivateTypeIndex: m,
		deleteTypeIndexRegistration: async function(t) {
			let n = e.the(null, i.solid("instance"), t.instance, t.scope.index);
			if (!n) throw Error(`deleteTypeIndexRegistration: No registration found for ${t.instance}`);
			let r = e.statementsMatching(n, null, null, t.scope.index);
			await e.updater.update(r, []);
		},
		deleteTypeIndexRegistrationForResource: async function(t, n) {
			let r = (await c(n)).flatMap((n) => {
				let r = e.statementsMatching(null, i.solid("instance"), t, n.index).concat(e.statementsMatching(null, i.solid("instanceContainer"), t, n.index)).map((e) => e.subject);
				return [...new Map(r.map((e) => [e.value, e])).values()].flatMap((t) => {
					let r = e.statementsMatching(t, null, null, n.index);
					return r.length ? [{
						scope: n,
						statements: r
					}] : [];
				});
			});
			return await Promise.all(r.map(({ statements: t }) => e.updater.update(t, []))), r.length > 0;
		},
		getScopedAppsFromIndex: h
	};
}
// node_modules/solid-logic/dist/directory/directoryHelpers.esm.js
var uC = [
	"contacts",
	"groups",
	"friends",
	"catalog"
], dC = [
	X.ui("label"),
	X.link("message"),
	X.vcard("fn"),
	X.foaf("name"),
	X.dct("title"),
	X.dc("title"),
	X.rss("title"),
	X.contact("fullName"),
	mf("http://www.w3.org/2001/04/roadmap/org#name"),
	X.cal("summary"),
	X.foaf("nick"),
	X.as("name"),
	X.schema("name"),
	X.rdfs("label"),
	X.skos("prefLabel")
];
function fC(e) {
	return e.toLowerCase().trim().split(/\s+/).filter(Boolean);
}
function pC(e, t) {
	let n = `${t.kind}:${t.uri}`, r = e.get(n);
	if (r) {
		let i = function(e, t) {
			return mC(t) < mC(e) ? t : e;
		}(r, t), a = function(e, t) {
			return function(e) {
				return [...new Set(e)];
			}(t).sort((t, n) => t === e ? -1 : n === e ? 1 : t.localeCompare(n, void 0, { sensitivity: "base" }));
		}(i.label, [...r.searchableLabels ?? [r.label], ...t.searchableLabels ?? [t.label]]), o = {
			...r,
			label: i.label,
			relationshipLabel: function(e, t) {
				return e === "Contact" || t === "Contact" ? "Contact" : e === "Friend" || t === "Friend" ? "Friend" : e === "Group" || t === "Group" ? "Group" : "People";
			}(r.relationshipLabel, t.relationshipLabel),
			sources: hC([...r.sources, ...t.sources]),
			searchableLabels: a
		};
		return e.set(n, o), o;
	}
	let i = {
		...t,
		sources: hC(t.sources),
		searchableLabels: t.searchableLabels ?? [t.label]
	};
	return e.set(n, i), i;
}
function mC(e) {
	let t = e.sources.map((e) => uC.indexOf(e));
	return t.length ? Math.min(...t) : uC.length;
}
function hC(e) {
	return uC.filter((t) => e.includes(t));
}
function gC(e) {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
}
function _C(e) {
	return !!e && (e.startsWith("https://") || e.startsWith("http://"));
}
function ew(e, t) {
	for (let n of dC) {
		let r = e.anyValue(t, n);
		if (r) return r;
	}
	return function(e) {
		let t = e.split("/").map(nw).join("/");
		t = tw(t, "/profile/card.ttl#me"), t = tw(t, "/profile/card#me"), t = tw(t, "#this"), t = tw(t, "#me");
		let n = t.indexOf("#");
		if (n >= 0) return rw(t.slice(n + 1));
		let r = t.lastIndexOf("/", t.length - 2);
		return r >= 0 ? rw(t.slice(r + 1)) : nw(t);
	}(t.value);
}
function tw(e, t) {
	return e.endsWith(t) ? e.slice(0, -t.length) : e;
}
function nw(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
function rw(e) {
	e.endsWith("/") && (e = e.slice(0, -1));
	let t = "";
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n];
		r === "_" || r === "-" ? t += " " : (t += r, n + 1 < e.length && r.toUpperCase() !== r && e[n + 1].toLowerCase() !== e[n + 1] && (t += " "));
	}
	return t.startsWith("has ") ? t.slice(4) : t;
}
async function iw(e, t) {
	try {
		return await e.fetcher.load(t.doc()), !0;
	} catch {
		return !1;
	}
}
function aw(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	async function i(e) {
		let r = n.get(e.value);
		if (r) return r;
		let i = (async () => {
			let n = await t.loadTypeIndexesFor(e), r = [];
			for (let e of n) {
				let n = await t.getScopedAppsFromIndex(e, X.vcard("AddressBook"));
				r = r.concat(n);
			}
			return gC(r.map((e) => e.instance));
		})().catch((t) => {
			throw n.delete(e.value), t;
		});
		return n.set(e.value, i), i;
	}
	async function a(t) {
		let n = r.get(t.value);
		if (n) return n;
		let i = (async () => {
			if (!await iw(e, t)) return null;
			let n = e.each(t, X.vcard("url"), null, t.doc());
			for (let e of n) {
				let n = o(e, t.doc());
				if (n) return n;
			}
			return null;
		})().catch((e) => {
			throw r.delete(t.value), e;
		});
		return r.set(t.value, i), i;
	}
	function o(t, n) {
		if (!e.holds(t, X.rdf("type"), X.vcard("WebID"), n)) return null;
		let r = e.any(t, X.vcard("value"), null, n)?.value || "";
		return _C(r) ? r : null;
	}
	return {
		discoverAddressBookContacts: async function(t, n) {
			let r = await i(t);
			for (let t of r) if (await iw(e, t)) {
				let r = e.any(t, X.vcard("nameEmailIndex"), null, t.doc());
				if (r && await iw(e, r)) {
					let i = e.each(void 0, X.vcard("inAddressBook"), t, r);
					for (let t = 0; t < i.length; t += 8) {
						let o = i.slice(t, t + 8), s = await Promise.all(o.map(async (t) => {
							let n = await a(t);
							return n ? {
								kind: "person",
								uri: n,
								label: e.anyValue(t, X.vcard("fn"), null, r) || ew(e, t),
								subjectType: "agent",
								relationshipLabel: "Contact",
								sources: ["contacts"]
							} : null;
						}));
						for (let e of s.filter((e) => !!e)) await n(e);
					}
				}
			}
		},
		discoverAddressBookGroups: async function(t, n) {
			let r = await i(t);
			for (let t of r) if (await iw(e, t)) {
				let r = e.any(t, X.vcard("groupIndex"), null, t.doc());
				if (r && await iw(e, r)) {
					let i = gC([...e.each(t, X.vcard("includesGroup"), null, r), ...e.each(t, X.vcard("includesGroup"), null, t.doc())]);
					for (let t of i) await iw(e, t), await n({
						kind: "group",
						uri: t.value,
						label: ew(e, t),
						subjectType: "agentGroup",
						relationshipLabel: "Group",
						sources: ["groups"]
					});
				}
			}
		}
	};
}
// node_modules/solid-logic/dist/directory/catalogDirectory.esm.js
var ow = "http://example.org#";
function sw() {
	let e = /* @__PURE__ */ new Map();
	async function t(t) {
		let r = e.get(t);
		if (r) return r;
		let i = n(t).catch((n) => {
			throw e.delete(t), n;
		});
		e.set(t, i);
		try {
			return await i;
		} catch (e) {
			return up("[Directory] Error fetching directory catalog:", e), [];
		}
	}
	async function n(e) {
		if (typeof fetch != "function") throw Error("Fetch API is unavailable");
		let t = await fetch(e, { headers: { accept: "text/turtle" } });
		if (!t.ok) throw Error(`Failed to fetch ${e}: ${t.status}`);
		let n = await t.text(), r = df();
		nd(n, r, e, "text/turtle");
		let i = new z(`${ow}Person`), a = new z(`${ow}webid`), o = new z(`${ow}name`), s = /* @__PURE__ */ new Map(), c = r.statementsMatching(void 0, X.rdf("type"), i);
		for (let e of c) {
			let t = e.subject, n = r.any(t, a);
			if (n && n.termType === "NamedNode") {
				let e = n.value, i = r.anyValue(t, o);
				_C(e) && i && s.set(e, {
					kind: "person",
					uri: e,
					label: i,
					subjectType: "agent",
					relationshipLabel: "People",
					sources: ["catalog"]
				});
			}
		}
		return Array.from(s.values());
	}
	return { discoverCatalogEntries: async function(e, n) {
		let r = await t(e);
		for (let e of r) await n(e);
	} };
}
// node_modules/solid-logic/dist/directory/directoryLogic.esm.js
var cw = [
	"contacts",
	"friends",
	"catalog",
	"groups"
];
function lw(e, t, n) {
	let r = aw(e, n), i = function(e) {
		async function t(t, n, r) {
			let i = ew(e, t);
			await r({
				kind: "person",
				uri: t.value,
				label: i,
				subjectType: "agent",
				relationshipLabel: n === 1 ? "Friend" : "People",
				sources: ["friends"]
			});
		}
		return { discoverFoafPeople: async function(n, r, i) {
			let a = /* @__PURE__ */ new Set([n.value]), o = /* @__PURE__ */ new Set(), s = [{
				person: n,
				depth: 0
			}], c = async (s) => {
				let { person: c, depth: l } = s, u = c.doc().value;
				if (o.has(u) || (o.add(u), await iw(e, c)), c.value !== n.value && await t(c, l, i), l >= r) return [];
				let d = [], f = e.each(c, X.foaf("knows"));
				for (let e of f) e.termType === "NamedNode" && (a.has(e.value) || (a.add(e.value), d.push({
					person: e,
					depth: l + 1
				})));
				return d;
			};
			for (; s.length > 0;) {
				let e = [];
				for (let t = 0; t < s.length; t += 6) {
					let n = s.slice(t, t + 6);
					(await Promise.all(n.map(c))).forEach((t) => e.push(...t));
				}
				s = e;
			}
		} };
	}(e), a = sw();
	async function o(e) {
		let t = /* @__PURE__ */ new Map(), n = [], o = (e) => {
			pC(t, e);
		};
		if (e.sources.includes("catalog") && n.push(a.discoverCatalogEntries(e.catalogUrl, o)), e.user && (e.sources.includes("contacts") && n.push(r.discoverAddressBookContacts(e.user, o)), e.sources.includes("groups") && n.push(r.discoverAddressBookGroups(e.user, o)), e.sources.includes("friends") && n.push(i.discoverFoafPeople(e.user, e.maxFoafDistance, o))), !n.length) return [];
		if ((await Promise.allSettled(n)).every((e) => e.status === "rejected")) throw Error("Unable to load directory entries.");
		return function(e) {
			return Array.from(e).sort((e, t) => e.label.localeCompare(t.label, void 0, { sensitivity: "base" }));
		}(t.values());
	}
	return { search: async function(e = {}) {
		let t = s(e);
		return (await o(t)).filter((e) => function(e, t) {
			let n = fC(t);
			if (n.length === 0) return !0;
			let r = e.flatMap((e) => fC(e)), i = e.join(" ").toLowerCase();
			return n.every((e) => r.some((t) => t.includes(e)) || i.includes(e));
		}([e.label, ...e.searchableLabels ?? []], t.query));
	} };
	function s(e = {}) {
		let n = e.sources === void 0 ? [...cw] : [...e.sources];
		return {
			query: e.query ?? "",
			sources: n,
			catalogUrl: e.catalogUrl ?? "https://raw.githubusercontent.com/solid/catalog/refs/heads/main/catalog-data.ttl",
			user: e.user ?? t.currentUser(),
			maxFoafDistance: e.maxFoafDistance ?? 3
		};
	}
}
// node_modules/solid-logic/dist/logic/solidLogicSingleton.esm.js
var uw = async (e, t) => {
	let n = t && t.credentials && t.credentials == "omit", r = r8;
	if (!lb(r) && (r?.info?.webId || r?.webId) && !n) {
		let n = typeof r.authFetch == "function" ? r.authFetch.bind(r) : typeof r.fetch == "function" ? r.fetch.bind(r) : null;
		return n ? n(e, t) : window.fetch(e, t);
	}
	return window.fetch(e, t);
}, dw = Symbol.for("solid-logic-singleton"), fw = typeof window < "u" ? window : global, pw = (fw[dw] ? lp("SolidLogic: Using existing global singleton instance.") : (lp("SolidLogic: Creating new global singleton instance."), fw[dw] = (
// node_modules/solid-logic/dist/logic/solidLogic.esm.js
function(e, t) {
	lp("SolidLogic: Unique instance created.  There should only be one of these.");
	let n = df();
	uf(n, { fetch: e.fetch }), n.updater = new rf(n), n.features = [];
	let r = function(e, t) {
		let n = _b(t, { onTransition: () => {
			let t = l9(e);
			t.generation += 1, t.invalidationFailed = !o9(e);
		} });
		return () => n.unsubscribe();
	}(n, t), i = new a9(t), a = i.dispose?.bind(i);
	i.dispose = () => {
		r(), a?.();
	};
	let o = e9(n), s = sC(n), c = (
	// node_modules/solid-logic/dist/util/utilityLogic.esm.js
	function(e, t, n) {
		async function r(t) {
			try {
				return await e.fetcher.load(t);
			} catch (n) {
				if (n?.response?.status === 404) {
					try {
						await e.fetcher.webOperation("PUT", t.uri, {
							data: "",
							contentType: "text/turtle",
							headers: { "If-None-Match": "*" }
						});
					} catch (e) {
						if ((e?.response?.status ?? e?.status) !== 412) throw new tC(`createIfNotExists: PUT FAILED: ${t}: ${e}`);
					}
					return await e.fetcher.load(t);
				}
				if (n?.response?.status === 401) throw new hS();
				if (n?.response?.status === 403) throw m9(t) ? new gS() : new _S();
				let r = `createIfNotExists doc load error: ${t}: ${n}`;
				throw new nC(n?.status, `${n?.message || ""}${r}`);
			}
		}
		async function i(t, n) {
			try {
				return await e.fetcher.load(t), !1;
			} catch (e) {
				if ((e?.response?.status ?? e?.status) !== 404) throw e;
			}
			try {
				return await e.fetcher.webOperation("PUT", t.uri, {
					data: n,
					contentType: "text/turtle",
					headers: { "If-None-Match": "*" }
				}), !0;
			} catch (e) {
				if ((e?.response?.status ?? e?.status) === 412) return !1;
				throw e;
			}
		}
		return {
			setSinglePeerAccess: async function(n) {
				let r = [
					"@prefix acl: <http://www.w3.org/ns/auth/acl#>.",
					"",
					"<#alice> a acl:Authorization;\n  acl:agent <" + n.ownerWebId + ">;",
					`  acl:accessTo <${n.target}>;`,
					`  acl:default <${n.target}>;`,
					"  acl:mode acl:Read, acl:Write, acl:Control.",
					""
				].join("\n");
				n.accessToModes && (r += [
					"<#bobAccessTo> a acl:Authorization;",
					`  acl:agent <${n.peerWebId}>;`,
					`  acl:accessTo <${n.target}>;`,
					`  acl:mode ${n.accessToModes}.`,
					""
				].join("\n")), n.defaultModes && (r += [
					"<#bobDefault> a acl:Authorization;",
					`  acl:agent <${n.peerWebId}>;`,
					`  acl:default <${n.target}>;`,
					`  acl:mode ${n.defaultModes}.`,
					""
				].join("\n"));
				let i = await t.findAclDocUrl(mf(n.target));
				return e.fetcher._fetch(i, {
					method: "PUT",
					body: r,
					headers: [["Content-Type", "text/turtle"]]
				});
			},
			createEmptyRdfDoc: async function(t, n) {
				await e.fetcher.webOperation("PUT", t.uri, {
					data: `# ${/* @__PURE__ */ new Date()} ${n}
`,
					contentType: "text/turtle"
				});
			},
			followOrCreateLink: async function(t, n, i, a) {
				if (!await f9(e, a)) {
					let e = `followOrCreateLink: cannot establish the authorization of ${a.value}`;
					throw up(e), new eC(e);
				}
				let o = e.any(t, n, null, a);
				if (o) return o;
				if (!e.updater.editable(a)) {
					let e = `followOrCreateLink: cannot edit ${a.value}`;
					throw up(e), new eC(e);
				}
				try {
					await e.updater.update([], [pf(t, n, i, a)]);
				} catch (e) {
					throw up(`followOrCreateLink: Error making link in ${a} to ${i}: ${e}`), new tC(e);
				}
				try {
					await r(i);
				} catch (e) {
					throw up(`followOrCreateLink: Error loading or saving new linked document: ${i}: ${e}`), e;
				}
				return i;
			},
			followOrCreateLinkWithContentOnCreate: async function(t, n, r, a, o) {
				if (!await f9(e, a)) {
					let e = `followOrCreateLinkWithContentOnCreate: cannot establish the authorization of ${a.value}`;
					throw up(e), new eC(e);
				}
				let s = e.any(t, n, null, a);
				if (s) return s;
				if (!e.updater.editable(a)) {
					let e = `followOrCreateLinkWithContentOnCreate: cannot edit ${a.value}`;
					throw up(e), new eC(e);
				}
				try {
					await e.updater.update([], [pf(t, n, r, a)]);
				} catch (e) {
					let t = `followOrCreateLinkWithContentOnCreate: Error making link in ${a} to ${r}: ${e}`;
					throw up(t), new tC(t);
				}
				try {
					await i(r, o);
				} catch (e) {
					throw up(`followOrCreateLinkWithContentOnCreate: Error loading or saving new linked document: ${r}: ${e}`), e;
				}
				return r;
			},
			loadOrCreateIfNotExists: r,
			loadOrCreateWithContentOnCreate: i
		};
	})(n, o, s), l = cC(n, i, c), u = function(e, t) {
		let n = X;
		async function r(t, n, r) {
			await e.fetcher.load(t);
			let i = e.any(t, new z("http://www.iana.org/assignments/link-relations/acl"));
			if (!i) throw Error("Chat ACL doc not found!");
			let a = `
            @prefix acl: <http://www.w3.org/ns/auth/acl#>.
            <#owner>
            a acl:Authorization;
            acl:agent <${n.value}>;
            acl:accessTo <.>;
            acl:default <.>;
            acl:mode
                acl:Read, acl:Write, acl:Control.
            <#invitee>
            a acl:Authorization;
            acl:agent <${r.value}>;
            acl:accessTo <.>;
            acl:default <.>;
            acl:mode
                acl:Read, acl:Append.
            `;
			await e.fetcher.webOperation("PUT", i.value, {
				data: a,
				contentType: "text/turtle"
			});
		}
		async function i(t, r) {
			let i = e.any(r, n.solid("privateTypeIndex"));
			if (!i) throw Error("Private type index not found!");
			await e.fetcher.load(i);
			let a = p9(i), o = [
				pf(a, n.rdf("type"), n.solid("TypeRegistration"), i.doc()),
				pf(a, n.solid("forClass"), n.meeting("LongChat"), i.doc()),
				pf(a, n.solid("instance"), t, i.doc())
			];
			await new Promise((t, n) => {
				e.updater.update([], o, function(e, r, i) {
					r ? t(null) : n(Error(i));
				});
			});
		}
		async function a(n) {
			let r = await t.loadMe(), i = function(e, t) {
				return new z(new URL(`IndividualChats/${new URL(e.value).host}/`, t.value).toString());
			}(n, await t.getPodRoot(r)), a = !0;
			try {
				await e.fetcher.load(new z(i.value + "index.ttl#this"));
			} catch {
				a = !1;
			}
			return {
				me: r,
				chatContainer: i,
				exists: a
			};
		}
		async function o(e, t) {
			return (await s({
				me: t,
				newBase: e.value
			})).newInstance;
		}
		function s(t) {
			let r = e, i = r.updater;
			if (t.me && !t.me.uri) throw Error("chat mintNew:  Invalid userid " + t.me);
			let a = t.newInstance = t.newInstance || r.sym(t.newBase + h9), o = a.doc();
			return r.add(a, n.rdf("type"), n.meeting("LongChat"), o), r.add(a, n.dc("title"), "Chat channel", o), r.add(a, n.dc("created"), ap(new Date(Date.now())), o), t.me && r.add(a, n.dc("author"), t.me, o), new Promise(function(e, n) {
				i?.put(o, r.statementsMatching(void 0, void 0, void 0, o), "text/turtle", function(r, i, o) {
					i ? e({
						...t,
						newInstance: a
					}) : n(/* @__PURE__ */ Error("FAILED to save new chat channel at: " + r + " : " + o));
				});
			});
		}
		async function c(t, r) {
			await e.fetcher.load(t.doc());
			let i = e.any(t, n.ldp("inbox"), void 0, t.doc());
			if (!i) throw Error(`Invitee inbox not found! ${t.value}`);
			let a = `
        <> a <http://www.w3.org/ns/pim/meeting#LongChatInvite> ;
        ${n.rdf("seeAlso")} <${r.value}> .
        `, o = await e.fetcher?.webOperation("POST", i.value, {
				data: a,
				contentType: "text/turtle"
			});
			if (!o?.headers.get("location")) throw Error(`Invite sending returned a ${o?.status}`);
		}
		return {
			setAcl: r,
			addToPrivateTypeIndex: i,
			findChat: a,
			createChatThing: o,
			getChat: async function(e, t = !0) {
				let { me: n, chatContainer: s, exists: l } = await a(e);
				if (l) return new z(s.value + h9);
				if (t) {
					let t = await o(s, n);
					return await c(e, t), await r(s, n, e), await i(t, n), t;
				}
				return null;
			},
			sendInvite: c,
			mintNew: s
		};
	}(n, l), d = (
	// node_modules/solid-logic/dist/inbox/inboxLogic.esm.js
	function(e, t, n, r, i) {
		return {
			createInboxFor: async function(e, i) {
				let a = await t.loadMe(), o = `${(await t.getPodRoot(a)).value}p2p-inboxes/${encodeURIComponent(i)}/`;
				return await r.createContainer(o), await n.setSinglePeerAccess({
					ownerWebId: a.value,
					peerWebId: e,
					accessToModes: "acl:Append",
					target: o
				}), o;
			},
			getNewMessages: async function(e) {
				e ||= await t.loadMe();
				let n = await t.getMainInbox(e);
				return (await r.getContainerMembers(n)).filter((e) => !r.isContainer(e));
			},
			markAsRead: async function(t, n) {
				let r = await e.fetcher._fetch(t);
				if (r.status !== 200) throw Error(`Not OK! ${t}`);
				let i = function(e, t) {
					let n = t.getUTCFullYear(), r = ("0" + (t.getUTCMonth() + 1)).slice(-2), i = ("0" + t.getUTCDate()).slice(-2), a = e.split("/"), o = a[a.length - 1];
					return new URL(`./archive/${n}/${r}/${i}/${o}`, e).toString();
				}(t, n), a = {
					method: "PUT",
					body: await r.text(),
					headers: [["Content-Type", r.headers.get("Content-Type") || "application/octet-stream"]]
				};
				(await e.fetcher._fetch(i, a)).status.toString()[0] === "2" && await e.fetcher._fetch(t, { method: "DELETE" });
			}
		};
	})(n, l, c, s, o), f = lC(n, i, l, c), p = lw(n, i, f), m = pS(n, o, s, f);
	return lp("SolidAuthnLogic initialized"), {
		store: n,
		authn: i,
		acl: o,
		resource: m,
		inbox: d,
		chat: u,
		profile: l,
		typeIndex: f,
		directory: p,
		load: function(e) {
			return n.fetcher.load(e);
		},
		updatePromise: function(e, t = []) {
			return new Promise((r, i) => {
				n.updater.update(e, t, function(e, t, n) {
					t ? r() : i(Error(n));
				});
			});
		},
		clearStore: function() {
			n.statements.slice().forEach(n.remove.bind(n));
		}
	};
})({ fetch: uw }, r8), lp("Unique quadstore initialized.")), fw[dw]);
export { nd as A, z as B, ep as C, hf as D, ap as E, en as F, l as G, n as H, dt as I, at as L, di as M, ai as N, rf as O, gn as P, _e as R, ff as S, pf as T, e as U, A as V, t as W, e8 as _, tC as a, ip as b, hS as c, _7 as d, g7 as f, nx as g, rx as h, gS as i, pi as j, ef as k, dS as l, h7 as m, lC as n, _S as o, m7 as p, eC as r, nC as s, pw as t, n9 as u, cf as v, mf as w, df as x, uf as y, he as z };

//# sourceMappingURL=solidLogicSingleton.esm-2bni0w7x.js.map