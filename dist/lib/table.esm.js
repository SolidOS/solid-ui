import { log as e } from "./debug.esm.js";
import { icons as t } from "./iconBase.esm.js";
import { label as n } from "../utils/label.esm.js";
import { store as r } from "solid-logic";
import * as i from "./log.esm.js";
import a from "./ns.esm.js";
import * as o from "rdflib";
import * as s from "../utils/index.esm.js";
import { getTarget as c } from "../utils/index.esm.js";
import * as l from "../widgets/index.esm.js";
// src/lib/table.js
var u = {
	icons: t,
	log: i,
	ns: a,
	utils: s,
	widgets: l
};
function d(t, i) {
	let a = i.sourceDocument, s = i.tableClass, l = i.query, d = u.ns, f = r, p = {}, m = {
		"http://www.w3.org/2002/07/owl#sameAs": !0,
		"http://www.w3.org/1999/02/22-rdf-syntax-ns#type": !0
	}, h = {
		"http://www.w3.org/2001/XMLSchema#decimal": !0,
		"http://www.w3.org/2001/XMLSchema#float": !0,
		"http://www.w3.org/2001/XMLSchema#double": !0,
		"http://www.w3.org/2001/XMLSchema#integer": !0,
		"http://www.w3.org/2001/XMLSchema#nonNegativeInteger": !0,
		"http://www.w3.org/2001/XMLSchema#positiveInteger": !0,
		"http://www.w3.org/2001/XMLSchema#nonPositiveInteger": !0,
		"http://www.w3.org/2001/XMLSchema#negativeInteger": !0,
		"http://www.w3.org/2001/XMLSchema#long": !0,
		"http://www.w3.org/2001/XMLSchema#int": !0,
		"http://www.w3.org/2001/XMLSchema#short": !0,
		"http://www.w3.org/2001/XMLSchema#byte": !0,
		"http://www.w3.org/2001/XMLSchema#unsignedLong": !0,
		"http://www.w3.org/2001/XMLSchema#unsignedInt": !0,
		"http://www.w3.org/2001/XMLSchema#unsignedShort": !0,
		"http://www.w3.org/2001/XMLSchema#unsignedByte": !0
	}, g = {
		"http://www.w3.org/2001/XMLSchema#dateTime": !0,
		"http://www.w3.org/2001/XMLSchema#date": !0
	}, _ = {
		"http://xmlns.com/foaf/0.1/Image": !0,
		"http://purl.org/dc/terms/Image": !0
	}, v = i.keyVariable || "?_row", y = 0, b, x, S, C, w = null, T = null, E = t.createElement("div");
	E.className = "tableViewPane", E.appendChild(function() {
		let e = t.createElement("table");
		e.setAttribute("class", "toolbar");
		let n = t.createElement("tr");
		return S = t.createElement("td"), n.appendChild(S), C = t.createElement("td"), n.appendChild(C), e.appendChild(n), e;
	}());
	let D = t.createElement("div");
	E.appendChild(D), E.refresh = function() {
		Z(O.query, O.logicalRows, O.columns, O);
	};
	let O;
	if (l) O = $(l), D.appendChild(O);
	else {
		let e = function() {
			let e, t, n = function() {
				let e = {}, t = f.statementsMatching(void 0, u.ns.rdf("type"), s, a), n = {};
				for (let r = 0; r < t.length; ++r) {
					let i = t[r].object;
					if (i.termType !== "NamedNode") continue;
					let a = I(e, i);
					i.uri in n || (n[i.uri] = []), n[i.uri].push(t[r].subject), a.addUse();
				}
				return [n, e];
			}();
			e = n[0], t = n[1];
			for (let n in e) {
				let r = e[n];
				R(t[n], r);
			}
			return [new j(null), N(t)];
		}();
		b = e[0], x = e[1], s || S.appendChild(function(e, n) {
			let r = t.createElement("div");
			r.appendChild(t.createTextNode("Select type: "));
			let i = t.createElement("select");
			i.appendChild(P("All types", "null"));
			for (let e in n) i.appendChild(P(n[e].getLabel(), e));
			return i.addEventListener("click", function() {
				let t;
				t = i.value === "null" ? e : n[i.value], function(e) {
					k(e);
				}(t);
			}, !1), r.appendChild(i), r;
		}(b, x)), T = function(e) {
			let t = -1, n = null, r;
			for (r in e) {
				let i = e[r];
				i.useCount > t && (n = i, t = i.useCount);
			}
			return n;
		}(x), k(T || b);
	}
	return E;
	function k(e) {
		var n, r;
		A(C), C.appendChild(function(e) {
			let n = t.createElement("div"), r = e.getUnusedColumns();
			if (r.sort(function(e, t) {
				let n = e.sortKey(), r = t.sortKey();
				return (n > r) - (n < r);
			}), r.length > 0) {
				n.appendChild(t.createTextNode("Add column: "));
				let i = t.createElement("select");
				i.appendChild(P("", "-1"));
				for (let e = 0; e < r.length; ++e) {
					let t = r[e];
					i.appendChild(P(t.getLabel(), "" + e));
				}
				n.appendChild(i), i.addEventListener("click", function() {
					let t = Number(i.value);
					t >= 0 && (e.addColumn(r[t]), k(e));
				}, !1);
			}
			return n;
		}(e)), function(e, t) {
			w && (w.running = !1);
			let n = $(e, t);
			A(D), D.appendChild(n), w = e;
		}((n = new o.Query(), r = f.variable(v.slice(1)), function(e, t) {
			let n = t.getColumns();
			for (let t = 0; t < n.length; ++t) {
				let r = f.variable("_col" + t);
				e.vars.push(r), n[t].setVariable(r);
			}
		}(n, e), function(e, t, n) {
			let r = n.type;
			r ||= f.variable("_any"), e.pat.add(t, u.ns.rdf("type"), r);
		}(n, r, e), function(e, t, n) {
			let r = n.getColumns();
			for (let n = 0; n < r.length; ++n) {
				let i = r[n], a = f.formula();
				a.add(t, i.predicate, i.getVariable()), e.pat.optional.push(a);
			}
		}(n, r, e), n), e);
	}
	function A(e) {
		for (; e.childNodes.length > 0;) e.removeChild(e.childNodes[0]);
	}
	function j(e) {
		this.type = e, this.columns = null, this.allColumns = [], this.useCount = 0, this.getAllColumns = function() {
			return this.allColumns;
		}, this.getColumns = function() {
			if (!this.columns) {
				let e = this.getAllColumns();
				this.columns = e.slice(0, 7);
			}
			return this.columns;
		}, this.getUnusedColumns = function() {
			let e = this.getAllColumns(), t = this.getColumns(), n = [];
			for (let r = 0; r < e.length; ++r) t.indexOf(e[r]) === -1 && n.push(e[r]);
			return n;
		}, this.addColumn = function(e) {
			this.columns.push(e);
		}, this.removeColumn = function(e) {
			this.columns = this.columns.filter(function(t) {
				return t !== e;
			});
		}, this.getLabel = function() {
			return n(this.type);
		}, this.addUse = function() {
			this.useCount += 1;
		};
	}
	function M() {
		this.useCount = 0, this.checkedAnyValues = !1, this.possiblyLiteral = !0, this.possiblyNumber = !0, this.constraints = [], this.checkValue = function(e) {
			let t = e.termType;
			this.possiblyLiteral && t !== "Literal" && t !== "NamedNode" ? (this.possiblyNumber = !1, this.possiblyLiteral = !1) : this.possiblyNumber && (t === "Literal" && e.value.match(/^-?\d+(\.\d*)?$/) || (this.possiblyNumber = !1)), this.checkedAnyValues = !0;
		}, this.getVariable = function() {
			return this.variable;
		}, this.setVariable = function(e) {
			this.variable = e;
		}, this.getKey = function() {
			return this.variable.toString();
		}, this.addUse = function() {
			this.useCount += 1;
		}, this.getHints = function() {
			return i && i.hints && this.variable && i.hints[this.variable.toNT()] ? i.hints[this.variable.toNT()] : {};
		}, this.getLabel = function() {
			return this.getHints().label ? this.getHints().label : this.predicate ? this.predicate.sameTerm(d.rdf("type")) && this.superClass ? n(this.superClass, !0) : n(this.predicate) : this.variable ? this.variable.toString() : "unlabeled column?";
		}, this.setPredicate = function(e, t, n) {
			t ? (this.inverse = e, this.constraints = this.constraints.concat(f.each(e, u.ns.rdfs("domain"))), e.sameTerm(d.rdfs("subClassOf")) && n.termType === "NamedNode" && (this.superClass = n, this.alternatives = f.each(void 0, d.rdfs("subClassOf"), n))) : (this.predicate = e, this.constraints = this.constraints.concat(f.each(e, u.ns.rdfs("range"))));
		}, this.getConstraints = function() {
			return this.constraints;
		}, this.filterFunction = function() {
			return !0;
		}, this.sortKey = function() {
			return this.getLabel().toLowerCase();
		}, this.isImageColumn = function() {
			for (let e = 0; e < this.constraints.length; e++) if (this.constraints[e].uri in _) return !0;
			return !1;
		};
	}
	function N(e, t) {
		let n = [];
		for (let r in e) {
			let i = e[r];
			(!t || t(r, i)) && n.push(i);
		}
		return n;
	}
	function P(e, n) {
		let r = t.createElement("option");
		return r.setAttribute("value", n), r.appendChild(t.createTextNode(e)), r;
	}
	function F(e, t) {
		let n;
		return t.uri in e ? n = e[t.uri] : ((n = new M()).setPredicate(t), e[t.uri] = n), n;
	}
	function I(e, t) {
		let n;
		return t.uri in e ? n = e[t.uri] : (n = new j(t), e[t.uri] = n), n;
	}
	function L(e, t) {
		let n = f.statementsMatching(e, void 0, void 0, a), r = {};
		for (let e = 0; e < n.length; ++e) {
			let i = n[e].predicate;
			if (i.uri in m) continue;
			let a = F(t, i);
			a.checkValue(n[e].object), r[i.uri] = a;
		}
		return r;
	}
	function R(e, t) {
		let n = {};
		for (let e = 0; e < t.length; ++e) {
			let r = L(t[e], n);
			for (let e in r) r[e].addUse();
		}
		let r = N(n);
		r.sort(function(e, t) {
			return (e.useCount < t.useCount) - (e.useCount > t.useCount);
		}), e.allColumns = r;
	}
	function z(e, n) {
		let r = t.createElement("a");
		return r.appendChild(t.createTextNode("[x]")), r.addEventListener("click", function() {
			e.removeColumn(n), k(e);
		}, !1), r;
	}
	function B(e, t) {
		let n = !0;
		for (let r = 0; r < t.length; ++r) {
			let i = t[r], a = i.getKey(), o = null;
			if (a in e.values && (o = e.values[a][0]), !i.filterFunction(o)) {
				n = !1;
				break;
			}
		}
		let r = e._htmlRow;
		n ? r.style.display = "" : r.style.display = "none";
	}
	function V(e, t) {
		for (let n = 0; n < e.length; ++n) B(e[n], t);
	}
	function H(e, t, r) {
		function i(e) {
			return e ? e.termType === "Literal" ? e.value.toLowerCase() : e.termType === "NamedNode" ? n(e).toLowerCase() : e.value.toLowerCase() : "";
		}
		(function(e, t, n, r) {
			let i = t.getKey();
			if (e.sort(function(e, t) {
				let a = null, o = null;
				i in e.values && (a = e.values[i][0]), i in t.values && (o = t.values[i][0]);
				let s = n(a, o);
				return r ? -s : s;
			}), e.length) {
				let t = e[0]._htmlRow.parentNode;
				for (let n = 0; n < e.length; ++n) t.removeChild(e[n]._htmlRow);
				for (let n = 0; n < e.length; ++n) t.appendChild(e[n]._htmlRow);
			}
		})(e, t, function(e, t) {
			let n = i(e), r = i(t);
			return n < r ? -1 : +(n > r);
		}, r);
	}
	function U(e, r, i) {
		let a = t.createElement("div"), o = t.createElement("input");
		o.setAttribute("type", "text"), o.style.width = "70%", a.appendChild(o);
		let s = t.createElement("span");
		s.appendChild(t.createTextNode("▼")), s.addEventListener("click", function() {
			H(e, i, !1);
		}, !1), a.appendChild(s);
		let c = t.createElement("span");
		c.appendChild(t.createTextNode("▲")), c.addEventListener("click", function() {
			H(e, i, !0);
		}, !1), a.appendChild(c);
		let l = null;
		return i.filterFunction = function(e) {
			if (!l) return !0;
			if (e) {
				let t;
				return t = e.termType === "Literal" ? e.value : e.termType === "NamedNode" ? n(e) : "", t.toLowerCase().indexOf(l) >= 0;
			}
			return !1;
		}, o.addEventListener("keyup", function() {
			l = o.value === "" ? null : o.value.toLowerCase(), V(e, r);
		}, !1), a;
	}
	function W(e, r, i, a) {
		let o = t.createElement("div"), s = t.createElement("select"), c = {};
		for (let e = 0; e < a.length; ++e) {
			let t = a[e];
			c[t.uri] = !0;
		}
		let l = J(i).initialSelection;
		l && (c = l), s.setAttribute("multiple", "true");
		for (let e = 0; e < a.length; ++e) {
			let t = a[e], r = P(n(t), e);
			c[t.uri] && (r.selected = !0), s.appendChild(r);
		}
		return o.appendChild(s), i.filterFunction = function(e) {
			return !c || e && c[e.uri];
		}, s.addEventListener("click", function() {
			{
				c = {};
				let e = s.options;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], r = Number(n.value);
					e[t].selected && (c[a[r].uri] = !0);
				}
			}
			V(e, r);
		}, !0), o;
	}
	function G(e, n, r) {
		let i = t.createElement("div"), a = t.createElement("input");
		a.setAttribute("type", "text"), a.style.width = "40px", i.appendChild(a);
		let o = t.createElement("input");
		o.setAttribute("type", "text"), o.style.width = "40px", i.appendChild(o);
		let s = null, c = null;
		function l() {
			s = a.value === "" ? null : Number(a.value), c = o.value === "" ? null : Number(o.value), V(e, n);
		}
		return r.filterFunction = function(e) {
			return e &&= Number(e), !(s && (!e || e < s) || c && (!e || e > c));
		}, a.addEventListener("keyup", l, !1), o.addEventListener("keyup", l, !1), i;
	}
	function K(e, t, n) {
		if (n.superClass && n.alternatives.length > 0) return W(e, t, n, n.alternatives);
		let r = n.getConstraints(), i;
		for (let a = 0; a < r.length; a++) {
			if (i = r[a], n.checkedAnyValues && n.possiblyNumber || i.uri in h) return G(e, t, n);
			if (i.uri === "http://www.w3.org/2000/01/rdf-schema#Literal") return U(e, t, n);
			let o = f.each(i, u.ns.owl("oneOf"));
			if (o.length > 0) return W(e, t, n, o.elements);
		}
		return n.checkedAnyValues && n.possiblyNumber ? G(e, t, n) : n.possiblyLiteral ? U(e, t, n) : null;
	}
	function q(n, r, i) {
		i ||= {};
		let a = t.createElement("a"), o = i.linkFunction;
		return a.setAttribute("href", n), a.appendChild(t.createTextNode(r)), o ? a.addEventListener("click", function(t) {
			t.preventDefault(), t.stopPropagation();
			let n = c(t).getAttribute("href");
			n || e("No href found \n"), o(n);
		}, !0) : a.addEventListener("click", u.widgets.openHrefInOutlineMode, !0), a;
	}
	function J(e) {
		return i && i.hints && e.variable && i.hints[e.variable.toNT()] ? i.hints[e.variable.toNT()] : {};
	}
	function Y(e, r) {
		let i = J(r), a = i.cellFormat;
		if (a) switch (a) {
			case "shortDate": return t.createTextNode(u.widgets.shortDate(e.value));
		}
		else if (e.termType === "Literal") {
			if (e.datatype) {
				if (g[e.datatype.uri]) return t.createTextNode(u.widgets.shortDate(e.value));
				if (h[e.datatype.uri]) {
					let n = t.createElement("span");
					return n.textContent = e.value, n.setAttribute("style", "text-align: right"), n;
				}
			}
			return t.createTextNode(e.value);
		} else if (e.termType === "NamedNode" && r.isImageColumn()) return function(e) {
			let n = t.createElement("img");
			return n.setAttribute("src", e.uri), n.style.height = "40px", n;
		}(e);
		else if (e.termType === "NamedNode" || e.termType === "BlankNode") return function(e, t) {
			let r = !1;
			return e.uri && (r = e.uri.match(/^mailto:(.*)/)), r ? q(e.uri, r[1], t) : q(e.uri, n(e), t);
		}(e, i);
		else if (e.termType === "Collection") {
			let n = t.createElement("span");
			return n.appendChild(t.createTextNode("[")), e.elements.forEach(function(e) {
				n.appendChild(Y(e, r)), n.appendChild(t.createTextNode(", "));
			}), n.removeChild(n.lastChild), n.appendChild(t.createTextNode("]")), n;
		} else return t.createTextNode("unknown termtype '" + e.termType + "'!");
	}
	function ee(e, t) {
		let n = null;
		if (e.termType === "Literal") n = "value";
		else if (e.termType === "NamedNode") n = "uri";
		else return t.indexOf(e) >= 0;
		let r = 0;
		for (; r < t.length; ++r) if (t[r].termType === e.termType && t[r][n] === e[n]) return !0;
		return !1;
	}
	function X(e) {
		if ("uri" in e) return e.uri;
		if ("_subject_id" in e) return e._subject_id;
		{
			let t = "" + y;
			return e._subject_id = t, ++y, t;
		}
	}
	function Z(n, r, a, o) {
		n.running = !0;
		let s = Date.now(), c = t.createElement("tr");
		o.appendChild(c), c.textContent = "Loading ...";
		for (let e = 0; e < r.length; e++) r[e].original = !0, r[e].originalValues || (r[e].originalValues = r[e].values), r[e].values = {};
		f.query(n, function(e) {
			if (!n.running) return;
			c.textContent += ".";
			let i = null, s = null, l;
			if (v in e && (s = e[v], (l = X(s)) in p && (i = p[l])), !i) {
				let e = t.createElement("tr");
				o.appendChild(e), i = {
					_htmlRow: e,
					_subject: s,
					values: {}
				}, r.push(i), s && (p[l] = i);
			}
			delete i.original, function(e, n, r) {
				let i, a = !1;
				for (i in r) {
					let t = r[i];
					i in e.values || (e.values[i] = []), ee(t, e.values[i]) || (e.values[i].push(t), a = !0);
				}
				a && (A(e._htmlRow), function(e, n, r, i) {
					let a = t.createElement("td");
					n._subject && "uri" in n._subject && a.appendChild(q(n._subject.uri, "→")), e.appendChild(a);
					for (let i = 0; i < r.length; ++i) {
						let a = r[i], o = t.createElement("td"), s, c = a.getKey();
						if (c in n.values) {
							let e = n.values[c], r = !1;
							n.originalValues && n.originalValues[c] && e.length !== n.originalValues[c].length && (r = !0);
							for (let i = 0; i < e.length; ++i) {
								let l = e[i];
								n.originalValues && n.originalValues[c] && n.originalValues[c].length > i && (s = n.originalValues[c][i], l.toString() !== s.toString() && (r = !0)), o.appendChild(Y(l, a)), i !== e.length - 1 && o.appendChild(t.createTextNode(",\n")), r && (o.style.background = "#efe");
							}
						}
						e.appendChild(o);
					}
					return n._htmlRow = e, e;
				}(e._htmlRow, e, n)), B(e, n);
			}(i, a, e);
		}, void 0, function() {
			c && c.parentNode && c.parentNode.removeChild && (c.parentNode.removeChild(c), c = null);
			let t = Date.now() - s;
			e("Query done: " + r.length + " rows, " + t + "ms");
			for (let t = r.length - 1; t >= 0; t--) if (r[t].original) {
				e("   deleting row " + r[t]._subject);
				let n = r[t]._htmlRow;
				n.parentNode.removeChild(n), delete p[X(r[t]._subject)], r.splice(t, 1);
			}
			i.sortBy && H(r, function(e, t) {
				for (let n in e) {
					let r = e[n];
					if (r.variable.toNT() === t) return r;
				}
				throw Error(`getColumnForVariable: no column for variable ${t}`);
			}(a, i.sortBy), i.sortReverse), i.onDone && i.onDone(E);
		});
	}
	function Q(e, t) {
		u.log.debug(">> processing formula");
		for (let n = 0; n < t.statements.length; ++n) {
			let r = t.statements[n];
			if (r.predicate.termType === "NamedNode" && r.object.termType === "Variable") {
				let t = r.object.toString();
				t in e && e[t].setPredicate(r.predicate, !1, r.subject);
			}
			if (r.predicate.termType === "NamedNode" && r.subject.termType === "Variable") {
				let t = r.subject.toString();
				t in e && e[t].setPredicate(r.predicate, !0, r.object);
			}
		}
		for (let n = 0; n < t.optional.length; ++n) u.log.debug("recurse to optional subformula " + n), Q(e, t.optional[n]);
		u.log.debug("<< finished processing formula");
	}
	function $(e, n) {
		let r;
		r = l ? function(e) {
			let t = [], n = {};
			for (let r = 0; r < e.vars.length; ++r) {
				let i = new M(), a = e.vars[r];
				u.log.debug("column " + r + " : " + a), i.setVariable(a), n[a] = i, t.push(i);
			}
			return Q(n, e.pat), t;
		}(e) : n.getColumns();
		let i = [], a = t.createElement("table");
		return a.appendChild(function(e, n) {
			let r = t.createElement("tr"), i = t.createElement("th");
			r.appendChild(i);
			for (let i = 0; i < e.length; ++i) {
				let a = t.createElement("th"), o = e[i];
				a.appendChild(t.createTextNode(o.getLabel())), n && a.appendChild(z(n, o)), r.appendChild(a);
			}
			return r;
		}(r, n)), a.appendChild(function(e, n) {
			let r = t.createElement("tr");
			r.className = "selectors", r.appendChild(t.createElement("td"));
			for (let i = 0; i < n.length; ++i) {
				let a = t.createElement("td"), o = K(e, n, n[i]);
				o && a.appendChild(o), r.appendChild(a);
			}
			return r;
		}(i, r)), a.logicalRows = i, a.columns = r, a.query = e, Z(e, i, r, a), a;
	}
}
export { d as renderTableViewPane };

//# sourceMappingURL=table.esm.js.map