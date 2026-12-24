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
	let o = i.subject, c = i.dom || document, l = parseInt(i.orientation || "0"), u = i.backgroundColor || a, d = l & 2, f = l & 1, p = i.onClose, [m, h] = function(e) {
		let t = 0;
		for (let n = 0; n < 3; n++) t += parseInt(e.slice(n * 2 + 1, n * 2 + 3), 16);
		return t > 384;
	}(u) ? [s(u, "#ffffff", .3), "#000000"] : [s(u, "#000000", .3), "#ffffff"], g = `display: grid; width: auto; height: 100%; border: 0.1em; border-style: solid; border-color: ${m}; padding: 1em;`, _ = c.createElement("div");
	_.setAttribute("style", n.tabsRootElement), _.style.flexDirection = (f ? "row" : "column") + (d ? "-reverse" : "");
	let v = _.appendChild(c.createElement("nav"));
	v.setAttribute("style", n.tabsNavElement);
	let y = _.appendChild(c.createElement("div"));
	y.setAttribute("style", n.tabsMainElement);
	let b = v.appendChild(c.createElement("ul"));
	b.setAttribute("style", n.tabContainer), b.style.flexDirection = `${f ? "column" : "row"}`;
	let x = y;
	_.tabContainer = b, _.bodyContainer = x;
	let S = [
		"0.2em",
		"0.2em",
		"0",
		"0"
	], C = `border-radius: ${S.concat(S).slice(l, l + 4).join(" ")};`, w = [
		"0.3em",
		"0.3em",
		"0",
		"0.3em"
	], T = w.concat(w).slice(l, l + 4), E = `margin: ${T.join(" ")};`, D = `padding: ${T.join(" ")};`, O = C + `position: relative; padding: 0.7em; max-width: 20em; color: ${h};`, k = `${O + E} opacity: 50%; background-color: ${u};`, A = `${O + E} background-color: ${m};`, j = "height: 100%; width: 100%;";
	if (_.refresh = N, N(), !i.startEmpty && b.children.length && i.selectedTab) {
		let e = Array.from(b.children).map((e) => e.firstChild).find((e) => e.dataset.name === i.selectedTab), t = i.selectedTab.uri, n = Array.from(b.children).find((e) => e.subject && e.subject.uri && e.subject.uri === t) || e || b.children[0], r = n.firstChild;
		r?.click ? r.click() : n instanceof HTMLElement && n.click();
	} else if (!i.startEmpty) {
		let e = b.children[0], t = e?.firstChild;
		t?.click ? t.click() : e instanceof HTMLElement && e.click();
	}
	return _;
	function M(t) {
		let r = c.createElement("li");
		r.setAttribute("style", k), r.subject = t;
		let a = r.appendChild(c.createElement("button"));
		if (a.setAttribute("style", n.makeNewSlot), a.onclick = function() {
			if (P(), F(), r.setAttribute("style", A), !r.bodyTR) return;
			r.bodyTR.setAttribute("style", j);
			let e = o(r);
			i.renderMain && r.subject && e.asSettings !== !1 && (e.innerHTML = "loading item ..." + t, i.renderMain(e, r.subject), e.asSettings = !1);
		}, i.renderTabSettings && r.subject) {
			let e = c.createElement("button");
			e.textContent = "...", e.setAttribute("style", n.ellipsis), e.onclick = function() {
				if (P(), F(), r.setAttribute("style", A), !r.bodyTR) return;
				r.bodyTR.setAttribute("style", j);
				let e = o(r);
				i.renderTabSettings && r.subject && e.asSettings !== !0 && (e.innerHTML = "loading settings ..." + t, i.renderTabSettings(e, r.subject), e.asSettings = !0);
			}, r.appendChild(e);
		}
		return i.renderTab ? i.renderTab(a, t) : a.innerHTML = e(t), r;
		function o(e) {
			let t = e.bodyTR?.children[0];
			if (t) return t;
			let n = e.bodyTR.appendChild(c.createElement("div"));
			return n.setAttribute("style", g), n;
		}
	}
	function N() {
		let e = i.items ? i.items : i.ordered === !1 ? r.each(o, i.predicate) : r.the(o, i.predicate).elements, n, a, s, l, u, d = !1;
		for (l = 0; l < b.children.length; l++) if (n = b.children[l], l >= e.length || n.subject && !n.subject.sameTerm(e[l])) {
			d = !0;
			break;
		}
		if (!d && e.length === b.children.length) return;
		for (u = b.children.length - 1; u >= 0 && (n = b.children[u], s = u - b.children.length + e.length, !n.subject || n.subject.sameTerm(e[s])); u--);
		let f = e.slice(l, u - b.children.length + e.length + 1);
		for (; u >= l;) b.removeChild(b.children[l]), x.removeChild(x.children[l]), --u;
		for (a = 0; a < f.length; a++) {
			let e = M(f[a]), t = c.createElement("div");
			e.bodyTR = t, l === b.children.length ? (b.appendChild(e), x.appendChild(t)) : (b.insertBefore(e, b.children[l + a]), x.insertBefore(t, x.children[l + a]));
		}
		p && function(e) {
			if (e.dataset.onCloseSet) {
				let t = e.querySelector(".unstyled");
				e.removeChild(t);
			}
			let n = c.createElement("li");
			n.classList.add("unstyled");
			let r = t(c, p);
			r.setAttribute("style", r.getAttribute("style") + D), n.appendChild(r), e.appendChild(n), e.dataset.onCloseSet = "true";
		}(b);
	}
	function P() {
		for (let e = 0; e < b.children.length; e++) {
			let t = b.children[e];
			t.classList.contains("unstyled") || t.setAttribute("style", k);
		}
	}
	function F() {
		for (let e = 0; e < x.children.length; e++) x.children[e].setAttribute("style", "height: 100%; width: 100%;display: none;");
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
export { i as TabWidgetElement, o as tabWidget };

//# sourceMappingURL=tabs.esm.js.map