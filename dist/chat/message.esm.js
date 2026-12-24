import { insertMessageIntoTable as e } from "./infinite.esm.js";
import { label as t } from "../utils/label.esm.js";
import { messageToolbar as n, sentimentStripLinked as r } from "./messageTools.esm.js";
import { findBookmarkDocument as i } from "./bookmarks.esm.js";
import { allVersions as a, mostRecentVersion as o, originalVersion as s } from "./chatLogic.esm.js";
import { makeDraggable as c, makeDropTarget as l, uploadFiles as u } from "../widgets/dragAndDrop.esm.js";
import { errorMessageBlock as d } from "../widgets/error.esm.js";
import { log as f, warn as p } from "../lib/debug.esm.js";
import { button as m, cancelButton as h, openHrefInOutlineMode as g, setImage as _, shortDate as v } from "../widgets/buttons.esm.js";
import { icons as y } from "../lib/iconBase.esm.js";
import { authn as b, store as x } from "solid-logic";
import { ensureLoggedIn as S } from "../login/login.esm.js";
import { media as C } from "../media/index.esm.js";
import w from "../lib/ns.esm.js";
import { lightColorHash as T } from "../lib/pad.esm.js";
import { style as E } from "../lib/style.esm.js";
import { recordParticipation as D } from "../lib/participation.esm.js";
import "../utils/index.esm.js";
import "../widgets/index.esm.js";
import { SEC as O, getBlankMsg as k, verifySignature as A } from "./signature.esm.js";
import { getPublicKey as j } from "./keys.esm.js";
// src/chat/message.js
var M = window.document, N = E.messageBodyStyle, P = t;
function F(e, t) {
	let n = M.createElement("img"), r = "10";
	t.inlineImageHeightEms && (r = ("" + t.inlineImageHeightEms).trim()), n.setAttribute("style", "max-height: " + r + "em; border-radius: 1em; margin: 0.7em;"), e && n.setAttribute("src", e);
	let i = M.createElement("a");
	return i.setAttribute("href", e), i.setAttribute("target", "images"), i.appendChild(n), c(n, $rdf.sym(e)), i;
}
var I = function(e, t) {
	let n = M.createElement("a");
	return t && t.uri && (n.setAttribute("href", t.uri), n.addEventListener("click", g, !0), n.setAttribute("style", "color: #3B5998; text-decoration: none; ")), n.textContent = e, n;
};
function L(e) {
	let t = x.any(e, w.foaf("nick"));
	return t ? "" + t.value : "" + P(e);
}
function R(e, t, n, r) {
	let i = e.appendChild(I(L(t), t));
	t.uri && x.fetcher.nowOrWhenFetched(t.doc(), void 0, function(e, n) {
		i.textContent = L(t);
	}), e.appendChild(M.createElement("br")), e.appendChild(I(n, r));
}
function z(e, t, n, r) {
	let i = e.appendChild(I(P(t), t));
	t.uri && x.fetcher.nowOrWhenFetched(t.doc(), void 0, function(e, n) {
		i.textContent = L(t);
	});
	let a = e.appendChild(I(n, r));
	a.style.fontSize = "80%", a.style.marginLeft = "1em", e.appendChild(M.createElement("br"));
}
async function B(e, t, i, c, l) {
	let u = !1, d = c.colorizeByAuthor === "1" || c.colorizeByAuthor === !0, h = x.any(t, w.foaf("maker")), g = x.any(t, w.dct("created")), b = await o(t), S = x.any(b, w.foaf("maker")), C = h.uri === S?.uri ? b : t, E = x.any(C, w.sioc("content")), D = await a(C);
	D.length > 1 && f("renderMessageRow versions: ", D.join(",  "));
	let P = D.map((e) => x.each(e, w.sioc("has_reply"))).flat(), I = null, L = [];
	for (let e of P) x.holds(e, w.rdf("type"), w.sioc("Thread")) ? (I = e, f("renderMessageRow: found thread: " + I)) : L.push(e);
	L.length > 1 && f("renderMessageRow: found normal replies: ", L), I ||= x.any(null, w.sioc("has_member"), t);
	let B = x.any(C, $rdf.sym(`${O}proofValue`)), V = k();
	V.id = C.uri, V.created = x.any(C, w.dct("created")).value, V.content = E.value, V.maker = h.uri, B?.value ? j(h).then((e) => {
		e || p("message is signed but " + h.uri + " is missing publicKey"), e?.match(/[0-9A-Fa-f]{6}/g) ? B?.value && !A(B?.value, V, e) && p("invalid signature\n" + V.id) : p("invalid publicKey hex string\n" + h.uri + "\n" + e);
	}) : (u = !0, p(C.uri + " is unsigned"));
	let H = await s(t), U = !t.sameTerm(H), W = x.the(H, w.dct("created"), null, H.doc()) || x.the(t, w.dct("created"), null, t.doc()), G = M.createElement("tr");
	u && G.setAttribute("style", "background-color: red"), G.AJAR_date = W.value, G.AJAR_subject = t;
	let K = M.createElement("td");
	if (G.appendChild(K), c.authorDateOnLeft) R(K, h, v(W.value), t);
	else {
		let e = M.createElement("img");
		e.setAttribute("style", "max-height: 2.5em; max-width: 2.5em; border-radius: 0.5em; margin: auto;"), _(e, h), K.appendChild(e);
	}
	let q = v(W.value);
	U && (q += " ... " + v(g.value));
	let J = G.appendChild(M.createElement("td"));
	c.authorDateOnLeft || z(J, h, q, t);
	let Y = E ? E.value.trim() : "??? no content?", ee = /^https?:\/[^ <>]*$/i.test(Y), X = null;
	if (ee) {
		if (/\.(gif|jpg|jpeg|tiff|png|svg)$/i.test(Y) && c.expandImagesInline) {
			let e = F(Y, c);
			J.appendChild(e);
		} else {
			let e = J.appendChild(M.createElement("a"));
			X = e.appendChild(M.createElement("p")), e.href = Y, X.textContent = Y, J.appendChild(e);
		}
	} else X = M.createElement("p"), J.appendChild(X), X.textContent = Y;
	if (X) {
		let e = d ? T(h) : i ? "#e8ffe8" : "white";
		X.setAttribute("style", N + "background-color: " + e + ";");
	}
	let Z = await r(t, t.doc());
	Z.children.length && (J.appendChild(M.createElement("br")), J.appendChild(Z));
	let Q = M.createElement("td");
	G.appendChild(Q);
	let $ = m(M, y.iconBase + "noun_243787.svg", "...");
	return Q.appendChild($), $.addEventListener("click", async function(r) {
		if (G.toolTR) {
			G.parentNode.removeChild(G.toolTR), delete G.toolTR;
			return;
		}
		let i = M.createElement("tr"), a = await n(t, G, {
			...l,
			chatOptions: c
		}, e);
		a.style = "border: 0.05em solid #888; border-radius: 0 0 0.7em 0.7em;  border-top: 0; height:3.5em; background-color: #fff;", G.nextSibling ? G.parentElement.insertBefore(i, G.nextSibling) : G.parentElement.appendChild(i), G.toolTR = i, i.appendChild(M.createElement("td"));
		let o = i.appendChild(M.createElement("td"));
		i.appendChild(M.createElement("td")), o.appendChild(a);
	}), I && c.showThread && Q.appendChild(m(M, y.iconBase + "noun_1180164.svg", "see thread", (e) => {
		c.showThread(I, c);
	})), G;
}
async function V(e, t, n, r) {
	let i = e.parentNode, a = H(n, i, r, n.options, await o(t));
	i.insertBefore(a, e), a.originalRow = e, e.style.visibility = "hidden";
}
function H(t, n, r, a, o) {
	async function s(e) {
		await c(j.value, !0);
	}
	async function c(i, s) {
		s && (j.setAttribute("style", N + "color: #bbb;"), j.disabled = !0);
		let c;
		try {
			c = await t.updateMessage(i, o, null, a.thread);
		} catch (e) {
			(r.statusArea || T).appendChild(d(M, "Error writing message: " + e));
			return;
		}
		await async function(i, c) {
			if (await e(t, n, i, !1, a, r), o) {
				let e = T.originalRow;
				e.parentNode ? e.parentNode.removeChild(e) : (p("No parentNode on old message " + e.textContent), e.style.backgroundColor = "#fee", e.style.visibility = "hidden"), T.parentNode.removeChild(T);
			} else s && (j.value = "", j.setAttribute("style", N), j.disabled = !1, j.scrollIntoView(a.newestFirst), j.focus(), j.select());
		}(c, i);
	}
	function f(e) {
		let t = n.chatDocument.dir().uri;
		u(x.fetcher, e, t + "Files", t + "Pictures", async function(e, t) {
			await c(t);
		});
	}
	let g = async function(e) {
		for (let t of e) await c(t);
	}, _, v;
	o ? (_ = x.anyValue(o, w.dct("created"), null, o.doc()), v = y.iconBase + "noun_1180158.svg") : (v = y.iconBase + "noun_383448.svg", _ = "9999-01-01T00:00:00Z");
	let T = M.createElement("tr"), O = M.createElement("td"), k = M.createElement("td"), A = M.createElement("td");
	T.appendChild(O), T.appendChild(k), T.appendChild(A), T.AJAR_date = _;
	let j, P;
	return S({
		div: k,
		dom: M
	}).then((e) => {
		(function() {
			if (a.menuHandler) {
				let e = m(M, y.iconBase + "noun_243787.svg", "More");
				e.setAttribute("style", E.buttonStyle + "float: right;"), A.appendChild(e);
			}
			a.menuHandler;
			let e = b.currentUser();
			if (R(O, e, "", null), j = M.createElement("textarea"), k.innerHTML = "", k.appendChild(j), j.rows = 3, o && (j.value = x.anyValue(o, w.sioc("content"), null, o.doc())), j.setAttribute("style", N + "background-color: #eef;"), j.addEventListener("keydown", async function(e) {
				e.code === "Enter" && (!e.shiftKey && !a.shiftEnterSendsMessage || e.shiftKey && a.shiftEnterSendsMessage) && await s(e);
			}, !1), l(j, g, f), A.innerHTML = "", P = m(M, v, "Send"), P.style.float = "right", P.addEventListener("click", (e) => s(), !1), A.appendChild(P), o) {
				let e = A.appendChild(h(M));
				e.style.float = "left", e.addEventListener("click", (e) => function(e) {
					e.originalRow.style.visibility = "visible", e.parentNode.removeChild(e);
				}(T), !1), A.appendChild(e);
			}
			let n = t.dateFolder.leafDocumentFromDate(/* @__PURE__ */ new Date());
			k.appendChild(C.cameraButton(M, x, function() {
				return $rdf.sym(n.dir().uri + "Image_" + Date.now() + ".png");
			}, async function(e) {
				e && await c(e.uri);
			})), D(t.channel, t.channel.doc());
		})(), Object.assign(e, r), i(e).then((e) => {});
	}), T;
}
export { R as creatorAndDate, z as creatorAndDateHorizontal, F as elementForImageURI, H as renderMessageEditor, B as renderMessageRow, V as switchToEditor };

//# sourceMappingURL=message.esm.js.map