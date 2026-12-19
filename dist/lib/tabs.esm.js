import "../widgets/index.esm.js";
import "../utils/index.esm.js";
import { label as e } from "../utils/label.esm.js";
import { cancelButton as t } from "../widgets/buttons.esm.js";
import { style as n } from "./style.esm.js";
import { store as r } from "solid-logic";
// src/lib/tabs.ts
var i = class extends HTMLElement {
	bodyContainer;
	refresh;
	tabContainer;
}, a = "#ddddcc";
function o(i) {
	let o = i.subject, l = i.dom || document, u = parseInt(i.orientation || "0"), d = i.backgroundColor || a, f = u & 2, p = u & 1, m = i.onClose, [h, g] = c(d) ? [s(d, "#ffffff", .3), "#000000"] : [s(d, "#000000", .3), "#ffffff"], _ = `display: grid; width: auto; height: 100%; border: 0.1em; border-style: solid; border-color: ${h}; padding: 1em;`, v = l.createElement("div");
	v.setAttribute("style", n.tabsRootElement), v.style.flexDirection = (p ? "row" : "column") + (f ? "-reverse" : "");
	let y = v.appendChild(l.createElement("nav"));
	y.setAttribute("style", n.tabsNavElement);
	let b = v.appendChild(l.createElement("div"));
	b.setAttribute("style", n.tabsMainElement);
	let x = y.appendChild(l.createElement("ul"));
	x.setAttribute("style", n.tabContainer), x.style.flexDirection = `${p ? "column" : "row"}`;
	let S = b;
	v.tabContainer = x, v.bodyContainer = S;
	let C = [
		"0.2em",
		"0.2em",
		"0",
		"0"
	], w = `border-radius: ${C.concat(C).slice(u, u + 4).join(" ")};`, T = [
		"0.3em",
		"0.3em",
		"0",
		"0.3em"
	], E = T.concat(T).slice(u, u + 4), D = `margin: ${E.join(" ")};`, O = `padding: ${E.join(" ")};`, k = w + `position: relative; padding: 0.7em; max-width: 20em; color: ${g};`, A = `${k + D} opacity: 50%; background-color: ${d};`, j = `${k + D} background-color: ${h};`, M = "height: 100%; width: 100%;";
	if (v.refresh = F, F(), !i.startEmpty && x.children.length && i.selectedTab) {
		let e = Array.from(x.children).map((e) => e.firstChild).find((e) => e.dataset.name === i.selectedTab), t = i.selectedTab.uri, n = Array.from(x.children).find((e) => e.subject && e.subject.uri && e.subject.uri === t) || e || x.children[0], r = n.firstChild;
		r?.click ? r.click() : n instanceof HTMLElement && n.click();
	} else if (!i.startEmpty) {
		let e = x.children[0], t = e?.firstChild;
		t?.click ? t.click() : e instanceof HTMLElement && e.click();
	}
	return v;
	function N(e) {
		if (e.dataset.onCloseSet) {
			let t = e.querySelector(".unstyled");
			e.removeChild(t);
		}
		let n = l.createElement("li");
		n.classList.add("unstyled");
		let r = t(l, m);
		r.setAttribute("style", r.getAttribute("style") + O), n.appendChild(r), e.appendChild(n), e.dataset.onCloseSet = "true";
	}
	function P(t) {
		let r = l.createElement("li");
		r.setAttribute("style", A), r.subject = t;
		let a = r.appendChild(l.createElement("button"));
		if (a.setAttribute("style", n.makeNewSlot), a.onclick = function() {
			if (I(), L(), r.setAttribute("style", j), !r.bodyTR) return;
			r.bodyTR.setAttribute("style", M);
			let e = o(r);
			i.renderMain && r.subject && e.asSettings !== !1 && (e.innerHTML = "loading item ..." + t, i.renderMain(e, r.subject), e.asSettings = !1);
		}, i.renderTabSettings && r.subject) {
			let e = l.createElement("button");
			e.textContent = "...", e.setAttribute("style", n.ellipsis), e.onclick = function() {
				if (I(), L(), r.setAttribute("style", j), !r.bodyTR) return;
				r.bodyTR.setAttribute("style", M);
				let e = o(r);
				i.renderTabSettings && r.subject && e.asSettings !== !0 && (e.innerHTML = "loading settings ..." + t, i.renderTabSettings(e, r.subject), e.asSettings = !0);
			}, r.appendChild(e);
		}
		return i.renderTab ? i.renderTab(a, t) : a.innerHTML = e(t), r;
		function o(e) {
			let t = e.bodyTR?.children[0];
			if (t) return t;
			let n = e.bodyTR.appendChild(l.createElement("div"));
			return n.setAttribute("style", _), n;
		}
	}
	function F() {
		let e = i.items ? i.items : i.ordered === !1 ? r.each(o, i.predicate) : r.the(o, i.predicate).elements, t, n, a, s, c, u = !1;
		for (s = 0; s < x.children.length; s++) if (t = x.children[s], s >= e.length || t.subject && !t.subject.sameTerm(e[s])) {
			u = !0;
			break;
		}
		if (!u && e.length === x.children.length) return;
		for (c = x.children.length - 1; c >= 0 && (t = x.children[c], a = c - x.children.length + e.length, !t.subject || t.subject.sameTerm(e[a])); c--);
		let d = e.slice(s, c - x.children.length + e.length + 1);
		for (; c >= s;) x.removeChild(x.children[s]), S.removeChild(S.children[s]), --c;
		for (n = 0; n < d.length; n++) {
			let e = P(d[n]), t = l.createElement("div");
			e.bodyTR = t, s === x.children.length ? (x.appendChild(e), S.appendChild(t)) : (x.insertBefore(e, x.children[s + n]), S.insertBefore(t, S.children[s + n]));
		}
		m && N(x);
	}
	function I() {
		for (let e = 0; e < x.children.length; e++) {
			let t = x.children[e];
			t.classList.contains("unstyled") || t.setAttribute("style", A);
		}
	}
	function L() {
		for (let e = 0; e < S.children.length; e++) S.children[e].setAttribute("style", "height: 100%; width: 100%;display: none;");
	}
}
function s(e, t, n) {
	let r, i, a, o = "#", s = "0123456789abcdef";
	for (let c = 0; c < 3; c++) {
		r = parseInt(e.slice(c * 2 + 1, c * 2 + 3), 16), i = parseInt(t.slice(c * 2 + 1, c * 2 + 3), 16), a = r * (1 - n) + i * n;
		let l = parseInt(("" + a).split(".")[0]), u = parseInt(("" + l / 16).split(".")[0]), d = parseInt(("" + l % 16).split(".")[0]);
		o += s[u] + s[d];
	}
	return o;
}
function c(e) {
	let t = 0;
	for (let n = 0; n < 3; n++) t += parseInt(e.slice(n * 2 + 1, n * 2 + 3), 16);
	return t > 384;
}
export { i as TabWidgetElement, o as tabWidget };

//# sourceMappingURL=tabs.esm.js.map