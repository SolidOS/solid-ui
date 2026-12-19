import { log as e, warn as t } from "./debug.esm.js";
import { st as n } from "rdflib";
import r from "./ns.esm.js";
import "../widgets/index.esm.js";
import { syncTableToArray as i } from "../utils/index.esm.js";
import { lightColorHash as a } from "./pad.esm.js";
import { errorMessageBlock as o } from "../widgets/error.esm.js";
import { personTR as s } from "../widgets/buttons.esm.js";
import { newThing as c } from "../widgets/forms.esm.js";
import { style as l } from "./style.esm.js";
import u from "./styleConstants.esm.js";
import { authn as d, solidLogicSingleton as f } from "solid-logic";
// src/lib/participation.ts
var p = f.store;
function m(t, n, a, o, c, d) {
	n.setAttribute("style", l.participantsStyle);
	let f = function(e) {
		let i = p.any(e, r.wf("participant")), a;
		if (!i) return a = t.createElement("tr"), a.textContent = "???", a;
		let o = p.anyValue(e, r.ui("backgroundColor")) || u.participationDefaultBackground, c = t.createElement("div");
		c.setAttribute("style", l.participantsBlock), c.style.backgroundColor = o, a = s(t, null, i, d), n.appendChild(a);
		let f = t.createElement("td");
		return f.setAttribute("style", l.personTableTD), f.appendChild(c), a.insertBefore(f, a.firstChild), a;
	}, m = function() {
		let t = p.each(o, r.wf("participation")).map(function(t) {
			return e("in participants"), [p.anyValue(t, r.cal("dtstart")) || "9999-12-31", t];
		});
		t.sort();
		let a = t.map(function(e) {
			return e[1];
		});
		i(n, a, f);
	};
	return n.refresh = m, m(), n;
}
function h(e, i, o) {
	return new Promise(function(s, l) {
		if (!o) throw Error("No user id");
		let u = p.each(e, r.wf("participation")).filter(function(e) {
			return p.holds(e, r.wf("participant"), o);
		});
		if (u.length > 1) {
			let e = [];
			for (let t of u) {
				let n = p.anyValue(t, r.cal("dtstart"));
				n && e.push([n, t]);
			}
			e.sort(), t("Multiple participation objects, picking earliest, in " + i), s(e[0][1]);
		}
		if (u.length) s(u[0]);
		else {
			let t = c(i), u = [
				n(e, r.wf("participation"), t, i),
				n(t, r.wf("participant"), o, i),
				n(t, r.cal("dtstart"), /* @__PURE__ */ new Date(), i),
				n(t, r.ui("backgroundColor"), a(o), i)
			];
			p.updater.update([], u, function(e, n, r) {
				n ? s(t) : l(/* @__PURE__ */ Error("Error recording your participation: " + r));
			}), s(t);
		}
	});
}
function g(t, i, o) {
	let s = d.currentUser();
	if (!s) return;
	let l = p.each(t, r.wf("participation")).filter(function(e) {
		return p.holds(e, r.wf("participant"), s);
	});
	if (l.length > 1) throw Error("Multiple records of your participation");
	if (l.length) return l[0];
	{
		if (!p.updater.editable(i)) return e("Not recording participation, as no write access as " + s + " to " + i), null;
		let l = c(i), u = [
			n(t, r.wf("participation"), l, i),
			n(l, r.wf("participant"), s, i),
			n(l, r.cal("dtstart"), /* @__PURE__ */ new Date(), i),
			n(l, r.ui("backgroundColor"), a(s), i)
		];
		return p.updater.update([], u, function(e, t, n) {
			if (!t) throw Error("Error recording your participation: " + n);
			o && o.refresh && o.refresh();
		}), l;
	}
}
function _(e, t, n, r, i, a) {
	let s = e.createElement("table");
	t.appendChild(s), m(e, s, n, r, i, a);
	try {
		g(r, n, s);
	} catch (n) {
		t.appendChild(o(e, "Error recording your participation: " + n));
	}
	return s;
}
export { _ as manageParticipation, h as participationObject, g as recordParticipation, m as renderParticipants };

//# sourceMappingURL=participation.esm.js.map