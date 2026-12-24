import * as e from "rdflib";
import { store as t } from "solid-logic";
import { log as n } from "./debug.esm.js";
import { ensureLoadedPreferences as r } from "../login/login.esm.js";
import { errorMessageBlock as i } from "../widgets/error.esm.js";
import { complain as a } from "../widgets/buttons.esm.js";
import { appendForm as o, newThing as s } from "../widgets/forms.esm.js";
import c from "./ns.esm.js";
import { participationObject as l } from "./participation.esm.js";
import "../widgets/index.esm.js";
// src/lib/preferences.js
var u = t, d = [];
function f(e) {
	return d[e];
}
function p(e, t) {
	if (typeof t != "string") throw n("Non-string value of preference " + e + ": " + t), Error("Non-string value of preference " + e + ": " + t);
	this.value[e] = t;
}
function m(t, r) {
	return new Promise(function(i, a) {
		let o = u.any(t, c.ui("sharedPreferences"));
		if (o) r.sharedPreferences = o, i(r);
		else {
			u.updater.editable(t.doc()) || (n(` Cant make shared preferences, may not change ${t.doc}`), i(r));
			let o = e.sym(t.doc().uri + "#SharedPreferences"), s = [e.st(t, c.ui("sharedPreferences"), o, t.doc())];
			n("Creating shared preferences " + o), u.updater.update([], s, function(e, t, n) {
				t ? (r.sharedPreferences = o, i(r)) : a(/* @__PURE__ */ Error("Error creating shared prefs: " + n));
			});
		}
	});
}
function h(t, i) {
	return new Promise(function(a, o) {
		i.me ? r(i).then((r) => {
			if (!r.preferencesFile) {
				n("Not doing private class preferences as no access to preferences file. " + r.preferencesFileError);
				return;
			}
			let i = u.each(null, c.solid("forClass"), t, r.preferencesFile), l = [], d, f;
			if (i.length) {
				if (i.forEach((e) => {
					d ||= u.any(e, c.solid("personalDefaults"));
				}), d) {
					r.personalDefaults = d, a(r);
					return;
				}
				d = s(r.preferencesFile), f = i[0];
			} else f = s(r.preferencesFile), l = [e.st(f, c.rdf("type"), c.solid("TypeRegistration"), r.preferencesFile), e.st(f, c.solid("forClass"), t, r.preferencesFile)];
			d = s(r.preferencesFile), l.push(e.st(f, c.solid("personalDefaults"), d, r.preferencesFile)), u.updater.update([], l, function(e, n, i) {
				n ? (r.personalDefaults = d, a(r)) : o(/* @__PURE__ */ Error("Setting preferences for " + t + ": " + i));
			});
		}, (e) => {
			o(e);
		}) : a(i);
	});
}
function g(e, t, n, r) {
	let s = r.dom.createElement("div");
	return l(e, e.doc(), r.me).then((i) => {
		let c = r.dom;
		function l(e) {
			s.appendChild(c.createElement("h5")).textContent = e;
		}
		l("My view of this " + r.noun), o(c, s, {}, i, n, e.doc(), (e, t) => {
			e || a(r, t);
		}), l("Everyone's  view of this " + r.noun), m(e, r).then((r) => {
			let i = r.sharedPreferences;
			o(c, s, {}, i, n, e.doc(), (e, t) => {
				e || a(r, t);
			}), l("My default view of any " + r.noun), h(t, r).then((e) => {
				o(c, s, {}, e.personalDefaults, n, e.preferencesFile, (t, n) => {
					t || a(e, n);
				});
			}, (e) => {
				a(r, e);
			});
		});
	}, (e) => {
		s.appendChild(i(r.dom, e));
	}), s;
}
function _(e) {
	return e.datatype ? e.datatype.equals(c.xsd("boolean")) ? e.value === "1" : e.datatype.equals(c.xsd("dateTime")) || e.datatype.equals(c.xsd("date")) ? new Date(e.value) : e.datatype.equals(c.xsd("integer")) || e.datatype.equals(c.xsd("float")) || e.datatype.equals(c.xsd("decimal")) ? Number(e.value) : e.value : e;
}
function v(e, t, n, r) {
	return new Promise(function(i, a) {
		m(e, r).then((r) => {
			let o = r.sharedPreferences;
			if (r.me) l(e, e.doc(), r.me).then((e) => {
				h(t, r).then((t) => {
					let r = [], a = t.personalDefaults;
					n.forEach((t) => {
						let n = u.any(e, t) || u.any(o, t) || u.any(a, t);
						n && (r[t.uri] = _(n));
					}), i(r);
				}, a);
			}, a);
			else {
				let e = [];
				n.forEach((t) => {
					let n = u.any(o, t);
					n && (e[t.uri] = _(n));
				}), i(e);
			}
		});
	});
}
export { f as get, v as getPreferencesForClass, h as recordPersonalDefaults, m as recordSharedPreferences, g as renderPreferencesForm, p as set, d as value };

//# sourceMappingURL=preferences.esm.js.map