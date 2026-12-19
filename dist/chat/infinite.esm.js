import * as e from "rdflib";
import { store as t } from "solid-logic";
import { log as n, warn as r } from "../lib/debug.esm.js";
import "../lib/iconBase.esm.js";
import { errorMessageBlock as i } from "../widgets/error.esm.js";
import a from "../lib/ns.esm.js";
import { cancelButton as o, refreshTree as s, shortDate as c } from "../widgets/buttons.esm.js";
import "../widgets/index.esm.js";
import { ChatChannel as l, isDeleted as u } from "./chatLogic.esm.js";
import { renderMessageEditor as d, renderMessageRow as f } from "./message.esm.js";
// src/chat/infinite.js
function p(e) {
	"Notification" in window ? Notification.permission === "granted" ? new Notification(e) : Notification.permission !== "denied" && Notification.requestPermission().then(function(t) {
		t === "granted" && new Notification(e);
	}) : r("This browser does no t support desktop notification");
}
async function m(e, t, n, r, i, a) {
	let o = await f(e, n, r, i, a);
	i.selectedMessage && i.selectedMessage.sameTerm(n) && (o.style.backgroundColor = "yellow", i.selectedElement = o, t.selectedElement = o);
	let s = !1;
	for (let e = t.firstChild; e; e = e.nextSibling) {
		let n = i.newestfirst === !0, r = o.AJAR_date;
		if (r > e.AJAR_date && n || r < e.AJAR_date && !n) {
			t.insertBefore(o, e), s = !0;
			break;
		}
	}
	s || t.appendChild(o);
}
async function h(r, f, h, g) {
	async function _(e, n) {
		let r = {}, i, o;
		for (i = n.firstChild; i; i = i.nextSibling) i.AJAR_subject && (r[i.AJAR_subject.uri] = !0);
		let c = t.each(e, a.wf("message"), null, n.chatDocument), l = {};
		for (let e of c) l[e.uri] = !0, r[e.uri] || await v(e, n);
		for (i = n.firstChild; i;) o = i.nextSibling, i.AJAR_subject && !l[i.AJAR_subject.uri] && n.removeChild(i), i = o;
		for (i = n.firstChild; i; i = i.nextSibling) i.AJAR_subject && s(i);
	}
	async function v(e, n) {
		if (u(e) && !g.showDeletedMessages) return;
		let r = t.any(null, a.sioc("has_member"), e, e.doc()), i = t.any(e, a.sioc("id"), null, e.doc());
		if (i && !r && (r = t.any(null, a.sioc("has_member"), i, e.doc())), g.thread) {
			if (!t.holds(e, a.sioc("has_reply"), g.thread) && !(r && r.sameTerm(g.thread))) return;
		} else if (r) return;
		n.fresh || await m(E, n, e, n.fresh, g, A);
	}
	async function y(e) {
		let t = e ? N : P, n = t.messageTable.date;
		if (e && N.limit && n <= N.limit) return j || await C(), !0;
		if ((n = await D.loadPrevious(n, e)) || e || j || await C(), !n) return !0;
		let r = !1;
		if (!e) {
			let e = D.leafDocumentFromDate(/* @__PURE__ */ new Date());
			r = D.leafDocumentFromDate(n).sameTerm(e);
		}
		let i = await b(n, r);
		return t.messageTable = i, (e ? T : !T) ? O.appendChild(i) : O.insertBefore(i, O.firstChild), r;
	}
	async function b(e, a) {
		let o = D.leafDocumentFromDate(e);
		try {
			await t.fetcher.createIfNotExists(o);
		} catch (t) {
			let s = r.createElement("table").appendChild(r.createElement("tr"));
			return t.response && t.response.status && t.response.status === 404 ? await x(e, a) : (n("*** Error NON 404 for chat file " + o), s.appendChild(i(r, t, "pink")), s);
		}
		return await x(e, a);
	}
	async function x(e, n) {
		let i = r.createElement("table");
		i.style.width = "100%", i.extendBackwards = async function() {
			let e = await y(!0);
			return e ? i.initial = !0 : i.extendedBack = !0, e;
		}, i.extendForwards = async function() {
			return await y(!1);
		}, i.date = e;
		let s = D.leafDocumentFromDate(e);
		if (i.chatDocument = s, i.fresh = !1, i.setAttribute("style", "width: 100%;"), n) {
			i.final = !0, j = i, P.messageTable = i;
			let e = d(E, i, A, g);
			T ? i.insertBefore(e, i.firstChild) : i.appendChild(e), i.inputRow = e;
		}
		{
			let t = r.createElement("tr"), n = t.appendChild(r.createElement("td"));
			n.style = "text-align: center; vertical-align: middle; color: #888; font-style: italic;", n.textContent = c(e.toISOString(), !0);
			let a = t.appendChild(r.createElement("td"));
			g.includeRemoveButton && a.appendChild(o(r, (e) => {
				O.parentNode.removeChild(O);
			})), i.extendedForwards = !1, T ? i.appendChild(t) : i.insertBefore(t, i.firstChild);
		}
		let l = t.statementsMatching(null, a.wf("message"), null, s);
		!n && l.length;
		for (let e of l) await v(e.object, i);
		return i.fresh = !0, i;
	}
	async function S() {
		let n = D.leafDocumentFromDate(/* @__PURE__ */ new Date());
		if (!n.sameTerm(P.messageTable.chatDocument)) {
			j.inputRow && (j.removeChild(j.inputRow), delete j.inputRow);
			let r = P.messageTable.chatDocument;
			if (await C(), !t.holds(r, a.rdfs("seeAlso"), n, r)) {
				let i = [e.st(r, a.rdfs("seeAlso"), n, r)];
				try {
					t.updater.update([], i);
				} catch (e) {
					alert("Unable to link old chat file to new one:" + e);
				}
			}
		}
	}
	async function C() {
		let e = /* @__PURE__ */ new Date(), n = D.leafDocumentFromDate(e), r = await b(e, !0);
		return O.appendChild(r), O.refresh = async function() {
			await S(/* @__PURE__ */ new Date()), await _(h, r), p(h);
		}, t.updater.addDownstreamChangeListener(n, O.refresh), j = r, P.messageTable = j, r;
	}
	async function w(e, t) {
		if (F) return;
		F = !0;
		let n = !t, r;
		for (; O.scrollTop < 150 && N.messageTable && !N.messageTable.initial && N.messageTable.extendBackwards;) {
			if (O.scrollHeight === 0) {
				setTimeout(w, 2e3), F = !1;
				return;
			}
			let e = O.scrollHeight - O.scrollTop;
			if (r = await N.messageTable.extendBackwards(), n && (O.scrollTop = O.scrollHeight - e), t && t(), r) break;
		}
		for (; g.selectedMessage && O.scrollHeight - O.scrollTop - O.clientHeight < 150 && P.messageTable && !P.messageTable.final && P.messageTable.extendForwards;) {
			let e = O.scrollTop;
			if (r = await P.messageTable.extendForwards(), n && (O.scrollTop = e), t && t(), r) break;
		}
		F = !1;
	}
	g ||= {}, g.authorDateOnLeft = !1;
	let T = g.newestFirst === "1" || g.newestFirst === !0, E = new l(h, g), D = E.dateFolder, O = r.createElement("div");
	E.div = O;
	let k = O.appendChild(r.createElement("div")), A = {
		dom: r,
		statusArea: k,
		div: k
	}, j, M, N = { messageTable: null }, P = { messageTable: null };
	if (g.thread) {
		let e = g.thread;
		if (M = t.any(null, a.sioc("has_reply"), e, e.doc())) {
			let e = t.any(M, a.dct("created"), null, M.doc());
			e && (N.limit = new Date(e.value));
		}
	}
	let F = !1;
	return await async function() {
		function e() {
			a && a.selectedElement && a.selectedElement.scrollIntoView({ block: "center" });
		}
		let t, n, r;
		g.selectedMessage && (n = g.selectedMessage.doc()), M && (r = M.doc());
		let i = n || r;
		if (i) {
			let e = /* @__PURE__ */ new Date();
			t = D.leafDocumentFromDate(e).sameTerm(i);
		}
		let a;
		i && !t ? (a = await b(D.dateFromLeafDocument(i), t), O.appendChild(a), N.messageTable = a, P.messageTable = a, e(), setTimeout(e, 1e3)) : (await C(), N.messageTable = j, P.messageTable = j), await w(null, function() {
			g.selectedElement ? g.selectedElement.scrollIntoView({ block: "center" }) : j.inputRow.scrollIntoView && j.inputRow.scrollIntoView(T);
		}), O.addEventListener("scroll", w), g.solo && document.body.addEventListener("scroll", w);
	}(), O;
}
export { p as desktopNotification, h as infiniteMessageArea, m as insertMessageIntoTable };

//# sourceMappingURL=infinite.esm.js.map