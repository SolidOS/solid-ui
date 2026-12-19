import e from "./ns.esm.js";
import { NamedNode as t, Namespace as n, st as r } from "rdflib";
import "../widgets/index.esm.js";
import { beep as i } from "../utils/index.esm.js";
import { log as a } from "./debug.esm.js";
import { errorMessageBlock as o } from "../widgets/error.esm.js";
import { newThing as s } from "../widgets/forms.esm.js";
import { solidLogicSingleton as c } from "solid-logic";
import { style as l } from "./style.esm.js";
import { manageParticipation as u, participationObject as d, recordParticipation as f, renderParticipants as p } from "./participation.esm.js";
// src/lib/pad.ts
var m = c.store, h = n("http://www.w3.org/ns/pim/pad#");
function g(e) {
	return e && e.uri ? "#" + (e.uri.split("").reduce(function(e, t) {
		return (e = (e << 5) - e + t.charCodeAt(0)) & e;
	}, 0) & 0xffffff | 0xc0c0c0).toString(16) : "#ffffff";
}
function _(c, u, d, f, p) {
	p ||= {};
	let h = p.exists, _ = c.createElement("table"), v = m;
	if (f && !f.uri) throw Error("UI.pad.notepad:  Invalid userid");
	let y = m.updater, b = n("http://www.w3.org/ns/pim/pad#");
	_.setAttribute("style", l.notepadStyle);
	let x = null, S = null;
	if (p.statusArea) {
		let e = p.statusArea.appendChild(c.createElement("table")).appendChild(c.createElement("tr"));
		x = e.appendChild(c.createElement("td")), S = e.appendChild(c.createElement("td")), x && x.setAttribute("style", l.upstreamStatus), S && S.setAttribute("style", l.downstreamStatus);
	}
	let C = function(e, t = !1) {
		a(e), p.statusArea && (t ? x : S).appendChild(o(c, e, "pink"));
	}, w = function(e) {
		p.statusArea && (p.statusArea.innerHTML = "");
	}, T = function(t, n, r) {
		let i = t.subject;
		n ||= "";
		let a = l.baseStyle, o = l.headingCore, s = l.headingStyle, c = v.any(i, e.dc("author"));
		if (!n && c) {
			let e = g(c);
			n = "color: " + (r ? "#888" : "black") + "; background-color: " + e + ";";
		}
		let u = v.any(i, b("indent"));
		u = u ? u.value : 0;
		let d = u >= 0 ? a + "text-indent: " + u * 3 + "em;" : o + s[-1 - u];
		t.setAttribute("style", d + n);
	}, E = function(e) {
		let n = e.subject;
		if (!n) throw Error("No chunk for line to be deleted!");
		let o = v.any(void 0, b("next"), n), s = v.any(n, b("next"));
		if (o.sameTerm(d) && s.sameTerm(d)) {
			a("You can't delete the only line.");
			return;
		}
		let c = v.statementsMatching(n, void 0, void 0, u).concat(v.statementsMatching(void 0, void 0, n, u)), l = [r(o, b("next"), s, u)];
		if (n instanceof t) {
			let e = n.uri.slice(-4);
			a("Deleting line " + e);
		}
		if (!y) throw Error("have no updater");
		y.update(c, l, function(t, r, o, s) {
			if (r) {
				let t = e.parentNode;
				if (t) {
					let e = t.previousSibling;
					t.parentNode && t.parentNode.removeChild(t), e && e.firstChild && e.firstChild.focus();
				}
			} else if (s && s.status === 409) T(e, "color: black;  background-color: #ffd;"), e.state = 0, i(.5, 512), setTimeout(function() {
				I();
			}, 1e3);
			else {
				a("    removePart FAILED " + n + ": " + o), a("    removePart was deleting :'" + c), T(e, "color: black;  background-color: #fdd;");
				let t = s ? s.status : " [no response field] ";
				C("Error " + t + " saving changes: " + String(o));
			}
		});
	}, D = function(e, t, n) {
		let i = v.statementsMatching(t, b("indent")), o = i.length ? Number(i[0].object.value) : 0;
		if (o + n < -3) return;
		let s = o + n, c = r(t, b("indent"), s, u);
		if (!y) throw Error("no updater");
		y.update(i, c, function(t, n, r) {
			n ? T(e) : (a("Indent change FAILED '" + s + "' for " + u + ": " + r), T(e, "color: black;  background-color: #fdd;"), y.requestDownstreamAction(u, I));
		});
	}, O = function(t, n) {
		let o = null;
		t.addEventListener("keydown", function(e) {
			if (!y) throw Error("no updater");
			let r, i;
			switch (e.keyCode) {
				case 13: {
					let o = e.shiftKey;
					if (a("enter"), o ? (i = v.any(void 0, b("next"), n), r = "newlinesAfter") : (i = v.any(n, b("next")), r = "newlinesBefore"), i[r] = i[r] || 0, i[r] += 1, i[r] > 1) {
						a("    queueing newline queue = " + i[r]);
						return;
					}
					a("    go ahead line before " + i[r]), A(t, o);
					break;
				}
				case 8:
					if (t.value.length === 0) switch (a("Delete key line " + n.uri.slice(-4) + " state " + t.state), t.state) {
						case 1:
						case 2:
							t.state = 4;
							return;
						case 3:
						case 4: return;
						case void 0:
						case 0:
							t.state = 3, E(t), e.preventDefault();
							break;
						default: throw Error("pad: Unexpected state " + t);
					}
					break;
				case 9: {
					let r = e.shiftKey ? -1 : 1;
					D(t, n, r), e.preventDefault();
					break;
				}
				case 27:
					a("escape"), y.requestDownstreamAction(u, I), e.preventDefault();
					break;
				case 38:
					t.parentNode.previousSibling && (t.parentNode.previousSibling.firstChild.focus(), e.preventDefault());
					break;
				case 40: t.parentNode.nextSibling && (t.parentNode.nextSibling.firstChild.focus(), e.preventDefault());
			}
		});
		let s = function(t) {
			let n = t.subject;
			T(t, void 0, !0);
			let o = v.any(n, e.sioc("content")).value, c = [r(n, e.sioc("content"), o, u)], l;
			t.value && (l = [r(n, e.sioc("content"), t.value, u)]);
			let d = t.value;
			if (t.lastSent && o !== t.lastSent && console.warn("Out of order, last sent expected '" + o + "' but found '" + t.lastSent + "'"), t.lastSent = d, !y) throw Error("no updater");
			y.update(c, l, function(e, n, r, c) {
				if (n) w(!0), T(t), a("    Patch ok '" + o + "' -> '" + d + "' "), t.state === 4 ? (t.state = 3, E(t)) : t.state === 3 || (t.state === 2 ? (t.state = 1, s(t)) : t.state = 0);
				else if (a("    patch FAILED " + c.status + " for '" + o + "' -> '" + d + "': " + r), c.status === 409) T(t, "color: black;  background-color: #fdd;"), t.state = 0, i(.5, 512), setTimeout(function() {
					y.requestDownstreamAction(u, I);
				}, 1e3);
				else {
					T(t, "color: black;  background-color: #fdd;");
					let e = c?.status;
					!e || e === 502 || e === 503 ? (t.lastSent = void 0, t.state = 0, setTimeout(() => {
						(t.state === 0 || t.state === void 0) && (t.state = 1, s(t));
					}, 2e3)) : (t.state = 0, C("    Error " + e + " sending data: " + r, !0), i(1, 128));
				}
			});
		};
		t.addEventListener("input", function(e) {
			switch (T(t, void 0, !0), a("Input event state " + t.state + " value '" + t.value + "'"), t.state) {
				case 3:
				case 4:
				case 2: return;
				case 1:
					t.state = 2;
					return;
				case 0:
				case void 0: o !== null && clearTimeout(o), o = setTimeout(() => {
					o = null, (t.state === 0 || t.state === void 0) && (t.state = 1, s(t));
				}, 400);
			}
		});
	}, k = function(t, n, r) {
		let i = v.any(n, e.sioc("content"));
		i = i ? i.value : "";
		let o = c.createElement("tr");
		r ? _.insertBefore(o, t) : t && t.nextSibling ? _.insertBefore(o, t.nextSibling) : _.appendChild(o);
		let s = o.appendChild(c.createElement("input"));
		return s.subject = n, s.setAttribute("type", "text"), s.value = i, f ? (T(s, ""), O(s, n)) : (T(s, "color: #222; background-color: #fff"), a("Note can't add listeners - not logged in")), s;
	}, A = function(t, n) {
		let i = m, o = 0, c = null, l, p, h, g, _;
		t ? (t.tagName.toLowerCase() !== "input" && a("return pressed when current document is: " + t.tagName), l = t.subject, o = i.any(l, b("indent")), o = o ? Number(o.value) : 0, n ? (p = i.any(void 0, b("next"), l), h = l, g = p, c = "newlinesAfter") : (p = l, g = h = i.any(l, b("next")), c = "newlinesBefore"), _ = t.parentNode) : (h = p = d, _ = void 0);
		let v = s(u), x = v.uri.slice(-4), S = [r(p, b("next"), h, u)], C = [
			r(p, b("next"), v, u),
			r(v, b("next"), h, u),
			r(v, e.dc("author"), f, u),
			r(v, e.sioc("content"), "", u)
		];
		if (o > 0 && C.push(r(v, b("indent"), o, u)), a("    Fresh chunk " + x + " proposed"), !y) throw Error("no updater");
		y.update(S, C, function(e, t, r, i) {
			if (!t) a("    ERROR writing new line " + x + ": " + r);
			else {
				let e = k(_, v, n);
				T(e), e.focus(), c && (a("    Fresh chunk " + x + " updated, queue = " + g[c]), --g[c], g[c] > 0 && (a("    Implementing queued newlines = " + h.newLinesBefore), A(e, n)));
			}
		});
	}, j = function() {
		let t = {}, n = 0;
		function r(e) {
			C(e), n++;
		}
		if (!v.the(d, b("next"))) return r("No initial next pointer"), !1;
		let i = d, a;
		for (; (a = v.the(i, b("next"))) || r("No next pointer from " + i), !a.sameTerm(d);) {
			i = a;
			let n = a.uri.split("#")[1];
			if (t[a.uri]) return r("Loop!"), !1;
			t[a.uri] = !0;
			let o = v.each(a, b("next")).length;
			o !== 1 && r("Should be 1 not " + o + " next pointer for " + n), (o = v.each(a, b("indent")).length) > 1 && r("Should be 0 or 1 not " + o + " indent for " + n), (o = v.each(a, e.sioc("content")).length) !== 1 && r("Should be 1 not " + o + " contents for " + n), (o = v.each(a, e.dc("author")).length) !== 1 && r("Should be 1 not " + o + " author for " + n), v.statementsMatching(void 0, e.sioc("contents")).forEach(function(e) {
				t[e.subject.value] || r("Loose chunk! " + e.subject.value);
			});
		}
		return !n;
	}, M = function() {
		if (v.each(d, b("next")).length !== 1) {
			let e = "Pad: Inconsistent data - NEXT pointers: " + v.each(d, b("next")).length;
			a(e), p.statusArea && (p.statusArea.textContent += e);
			return;
		}
		let t, n = [];
		for (let e = v.the(d, b("next")); !e.sameTerm(d); e = v.the(e, b("next"))) for (let t = 0; t < _.children.length; t++) {
			let r = _.children[t];
			r.firstChild && r.firstChild.subject.sameTerm(e) && (n[e.uri] = r.firstChild);
		}
		for (let e = _.children.length - 1; e >= 0; e--) t = _.children[e], n[t.firstChild.subject.uri] || _.removeChild(t);
		t = _.firstChild;
		for (let r = v.the(d, b("next")); !r.sameTerm(d); r = v.the(r, b("next"))) {
			let i = v.any(r, e.sioc("content")).value;
			if (t && n[r.uri]) {
				let e = t.firstChild;
				i !== e.value && (e.value = i), T(e), e.state = 0, delete e.lastSent, t = t.nextSibling;
			} else k(t, r, !0);
		}
	}, N = function(e) {
		if (e.refresh) e.refresh();
		else for (let t = 0; t < e.children.length; t++) N(e.children[t]);
	}, P = !1, F = function() {
		a("    reloaded OK"), w(), j() ? N(_) : C("CONSISTENCY CHECK FAILED");
	}, I = function() {
		if (P) {
			a("   Already reloading - stop");
			return;
		}
		P = !0;
		let e = 1e3, t = function() {
			if (a("try reload - timeout = " + e), !y) throw Error("no updater");
			y.reload(y.store, u, function(n, r, i) {
				P = !1, n ? F() : i.status === 0 ? (C("Network error refreshing the pad. Retrying in " + e / 1e3), P = !0, e *= 2, setTimeout(t, e)) : C("Error " + i.status + "refreshing the pad:" + r + ". Stopped. " + u);
			});
		};
		t();
	};
	if (_.refresh = M, _.reloadAndSync = I, f || a("Warning: must be logged in for pad to be edited"), h) a("Existing pad."), j() ? (M(), v.holds(d, b("next"), d) && A()) : a(_.textContent = "Inconsistent data. Abort");
	else {
		a("No pad exists - making new one.");
		let t = [
			r(d, e.rdf("type"), b("Notepad"), u),
			r(d, e.dc("author"), f, u),
			r(d, e.dc("created"), /* @__PURE__ */ new Date(), u),
			r(d, b("next"), d, u)
		];
		if (!y) throw Error("no updater");
		y.update([], t, function(e, t, n) {
			t ? (a("Initial pad created"), A()) : C(n || "");
		});
	}
	return _;
}
function v(e, t) {
	let n = [];
	for (let r = t.the(e, h("next")); !r.sameTerm(e); r = t.the(r, h("next"))) n.push(r);
	return n;
}
function y(e) {
	return e.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
}
function b(t, n) {
	let r = v(t, n), i = "<html>\n  <head>\n", a = n.anyValue(t, e.dct("title"));
	a && (i += `    <title>${y(a)}</title>
`), i += "  </head>\n  <body>\n";
	let o = 0;
	function s(e) {
		for (; o > e; o--) i += "</ul>\n";
	}
	return r.forEach((t) => {
		let r = n.anyJS(t, h("indent")), a = n.anyJS(t, e.sioc("content"));
		if (!a) return;
		let c = y(a);
		if (r < 0) {
			s(0);
			let e = r >= -3 ? 4 + r : 1;
			i += `
<h${e}>${c}</h${e}>
`;
		} else r > 0 ? (s(r), function(e) {
			for (; o < e; o++) i += "<ul>\n";
		}(r), i += `<li>${c}</li>
`) : (s(r), i += `<p>${c}</p>
`);
	}), s(0), i += "  </body>\n</html>\n";
}
export { v as getChunks, g as lightColorHash, u as manageParticipation, _ as notepad, b as notepadToHTML, d as participationObject, f as recordParticipation, p as renderParticipants, y as xmlEncode };

//# sourceMappingURL=pad.esm.js.map