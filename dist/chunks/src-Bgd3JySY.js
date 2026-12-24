import { A as f, B as ee, C as ae, D as oe, E as i, F as a, L as o, N as s, O as c, S as l, T as u, V as d, W as e, a as p, b as m, c as h, d as g, i as _, j as v, k as y, n as b, o as x, r as S, s as C, t as w, u as T, v as t, w as E, x as D, y as te } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { t as O } from "./ns-KgEx267v.js";
import { l as ne } from "./auth-B6b1TbiE.js";
import { n as k, r as A, t as j } from "./index.esm-YoE5Pn5i.js";
import { a as re, d as ie, l as n, m as r, n as se, r as ce, s as le, t as M, u as N } from "./style-qNI_xj4o.js";
import { i as ue, n as P, r as de, t as fe } from "./debug-DqaivJV4.js";
import { C as pe, S as me, _ as he, b as F, c as ge, d as _e, f as ve, g as ye, h as be, i as xe, l as Se, m as Ce, n as we, o as Te, p as Ee, r as et, s as tt, t as nt, u as rt, v as it, w as at, x as ot, y as st } from "./widgets-CnVeEDME.js";
import "./components-DQNxlZo8.js";
import "./dialogs-D7ceskeb.js";
import "./context-vZ37C8DX.js";
// src/acl/acl.ts
var I = w.store;
function ct(e, t, n, r) {
	let i = O.acl, a = e.uri.slice(-1) === "/", o = I.each(void 0, i("default"), n, r).concat(I.each(void 0, i("defaultForNew"), n, r)).reduce((t, n) => t.concat(I.statementsMatching(n, O.rdf("type"), i("Authorization"), r)).concat(I.statementsMatching(n, i("agent"), void 0, r)).concat(I.statementsMatching(n, i("agentClass"), void 0, r)).concat(I.statementsMatching(n, i("agentGroup"), void 0, r)).concat(I.statementsMatching(n, i("origin"), void 0, r)).concat(I.statementsMatching(n, i("originClass"), void 0, r)).concat(I.statementsMatching(n, i("mode"), void 0, r)).concat(u(n, i("accessTo"), e, r)).concat(a ? u(n, i("default"), e, r) : []), []), s = D();
	return o.forEach((e) => s.add(c(e.subject), c(e.predicate), c(e.object), E(t.uri))), s;
	function c(e) {
		let n = r.uri.length;
		return E(e.uri.slice(0, n) === r.uri ? t.uri + e.uri.slice(n) : e.uri);
	}
}
function lt(e, t, n = I, r = !1) {
	let i = r ? function(t, n) {
		return t.each(void 0, n.acl("default"), e).concat(t.each(void 0, n.acl("defaultForNew"), e));
	}(n, O) : n.each(void 0, O.acl("accessTo"), e), a = O.acl, o = {
		agent: {},
		agentClass: {},
		agentGroup: {},
		origin: {},
		originClass: {}
	};
	return Object.keys(o).forEach((e) => {
		i.forEach(function(t) {
			n.each(t, a("mode")).forEach(function(r) {
				n.each(t, a(e)).forEach(function(n) {
					o[e][n.uri] = o[e][n.uri] || {}, o[e][n.uri][r.uri] = t;
				});
			});
		});
	}), o;
}
function ut(e, t) {
	let n = function(e, t) {
		for (let n in {
			agent: !0,
			agentClass: !0,
			agentGroup: !0,
			origin: !0,
			originClass: !0
		}) if (e[n]) {
			for (let r in e[n]) for (let i in e[n][r]) if (!t[n][r] || !t[n][r][i]) return !1;
		}
		return !0;
	};
	return n(e, t) && n(t, e);
}
function dt(e) {
	let t = e[0], n, r;
	for (let i = 1; i < e.length; i++) [
		"agent",
		"agentClass",
		"agentGroup",
		"origin",
		"originClass"
	].forEach(function(a) {
		if (n = e[i], n[a]) for (r in n[a]) for (let e in n[a][r]) t[a][r] || (t[a][r] = []), t[a][r][e] = !0;
	});
	return t;
}
function ft(e, t) {
	let n = [], r = function(e) {
		e.length ? bt(e.shift().doc(), function(i, a, o, s, c, l) {
			let u = !a;
			if (!i || !c || !l) return t(i, s);
			let d = u ? lt(c, l) : lt(o, s);
			n.push(d), r(e.slice(1));
		}) : t(!0, dt(n));
	};
	r(e);
}
function pt(e) {
	let t = {};
	return [
		"agent",
		"agentClass",
		"agentGroup",
		"origin",
		"originClass"
	].forEach(function(n) {
		for (let r in e[n]) {
			let i = [];
			for (let t in e[n][r]) i.push(t);
			i.sort();
			let a = i.join("\n");
			t[a] || (t[a] = []), t[a].push([n, r]);
		}
	}), t;
}
function mt(e, t, n, r) {
	return ht(e, t, pt(n), r);
}
function ht(e, t, n, r, i, a) {
	let o = O.acl;
	for (let s in n) {
		let c = n[s];
		if (!c.length) continue;
		let l = s.split("\n"), u = l.map(function(e) {
			return e.split("#")[1];
		}).join("");
		a && !i && (u += "Default");
		let d = e.sym(r.uri + "#" + u);
		e.add(d, O.rdf("type"), o("Authorization"), r), i && e.add(d, o("accessTo"), t, r), a && e.add(d, o("default"), t, r);
		for (let t = 0; t < l.length; t++) e.add(d, o("mode"), e.sym(l[t]), r);
		for (let t = 0; t < c.length; t++) {
			let n = c[t][0], i = c[t][1];
			e.add(d, o(n), e.sym(i), r);
		}
	}
}
function gt(e) {
	let t = "";
	for (let n in e) {
		let r = n.split("\n").map(function(e) {
			return e.split("#")[1][0];
		}).join("");
		t += r + ":";
		let i = e[n];
		for (let e = 0; e < i.length; e++) {
			let n = i[e][0], r = E(i[e][1]);
			t += n === "agent" ? "@" : "", t += r.sameTerm(O.foaf("Agent")) ? "*" : N(r), e < i.length - 1 && (t += ",");
		}
		t += ";";
	}
	return "{" + t.slice(0, -1) + "}";
}
function _t(e, t, n, r, i) {
	return vt(e, t, pt(n), r, i);
}
function vt(e, t, n, r, i) {
	let a = D();
	ht(a, t, n, r, !0), e.updater?.put(r, a.statementsMatching(void 0, void 0, void 0, r), "text/turtle", function(a, o, s) {
		o ? (e.fetcher?.unload(r), ht(e, t, n, r, !0), e.fetcher.requested[r.uri] = "done", i(o)) : i(o, s);
	});
}
function yt(e, t, n, r) {
	n ||= P;
	let i = e.doc();
	bt(i, function(a, o, s, c, l, u) {
		if (!a || !l || !u) return r(!1, c);
		let d = o ? lt(s, c) : lt(l, u);
		ft(t, function(t, a) {
			if (!t) return r(!1, a);
			ut(a, d) ? n("Nice - same ACL. no change " + N(e) + " " + i) : (n("Group ACLs differ for " + N(e) + " " + i), _t(I, s, a, c, r));
		});
	});
}
function bt(e, t) {
	xt(e, function(n, r, i, a) {
		let o = O.acl;
		if (!n) return t(!1, !1, r, a);
		let s = function(n) {
			n.slice(-1) === "/" && (n = n.slice(0, -1));
			let r = n.lastIndexOf("/");
			if (n.indexOf("/", n.indexOf("//") + 2) > r) return t(!1, !0, 404, "Found no ACL resource");
			n = n.slice(0, r + 1);
			let a = E(n);
			xt(a, function(r, c, l) {
				return r ? c === 403 ? t(!1, !0, c, `( default ACL file FORBIDDEN. Stop.${n})`) : c === 404 ? s(n) : c === 200 ? I.each(void 0, o("default"), I.sym(n), l).concat(I.each(void 0, o("defaultForNew"), I.sym(n), l)).length ? t(!0, !1, e, i, I.sym(n), l) : s(n) : t(!1, !0, c, `Error status '${c}' searching for default for ${a}`) : t(!1, !0, c, `( No ACL pointer ${n} ${c})${l}`);
			});
		};
		if (!n) return t(!1, !1, r, `Error accessing Access Control information for ${e}) ${a}`);
		if (r === 404) s(e.uri);
		else if (r === 403) return t(!1, !1, r, `(Sharing not available to you)${a}`);
		else if (r !== 200) return t(!1, !1, r, `Error ${r} accessing Access Control information for ${e}: ${a}`);
		else return t(!0, !0, e, i);
	});
}
function xt(e, t) {
	if (!I.fetcher) throw Error("kb has no fetcher");
	I.fetcher.nowOrWhenFetched(e, void 0, function(n, r) {
		if (!n) return t(n, `Can't get headers to find ACL for ${e}: ${r}`);
		let i = I.any(e, g);
		if (!i) t(!1, 900, `No Link rel=ACL header for ${e}`);
		else {
			if (!I.fetcher) throw Error("kb has no fetcher");
			if (I.fetcher.nonexistent[i.value]) return t(!0, 404, i, `ACL file ${i} does not exist.`);
			I.fetcher.nowOrWhenFetched(i, void 0, function(e, n, r) {
				e ? t(!0, 200, i) : t(!0, r.status, i, `Can't read Access Control File ${i}: ${n}`);
			});
		}
	});
}
async function St(e) {
	return new Promise((t, n) => bt(E(e), (r, i, a, o, s) => r ? t(i ? a : s) : n(/* @__PURE__ */ Error(`Error loading ${e}`))));
}
// src/signup/config-default.js
var Ct = {
	authEndpoint: "",
	fallbackAuthEndpoint: "https://databox.me/",
	signupEndpoint: "https://solidproject.org/get_a_pod",
	signupWindowHeight: 600,
	signupWindowWidth: 1024,
	key: "",
	cert: ""
};
// src/signup/signup.js
function wt(e) {
	this.config = e || Ct;
}
wt.prototype.listen = function() {
	return new Promise(function(e, t) {
		let n = window.addEventListener ? "addEventListener" : "attachEvent";
		(0, window[n])(n === "attachEvent" ? "onmessage" : "message", function(n) {
			let r = n.data;
			if (r.slice(0, 5) === "User:") {
				let n = r.slice(5, r.length);
				return n && n.length > 0 && n.slice(0, 4) === "http" ? e(n) : t(n);
			}
		}, !0);
	});
}, wt.prototype.signup = function(e) {
	e ||= this.config.signupEndpoint;
	let t = this.config.signupWindowWidth, n = this.config.signupWindowHeight, r = window.screen.width / 2 - (t / 2 + 10), i = window.screen.height / 2 - (n / 2 + 50), a = e + "?origin=" + encodeURIComponent(window.location.origin), o = "resizable,scrollbars,status,width=" + t + ",height=" + n + ",left=" + r + ",top=" + i;
	window.open(a, "Solid signup", o);
	let s = this;
	return new Promise(function(e) {
		s.listen().then(function(t) {
			return e(t);
		});
	});
};
// src/login/login.ts
var Tt = /* @__PURE__ */ e({
	ensureLoadedPreferences: () => ln,
	ensureLoadedProfile: () => un,
	ensureLoggedIn: () => cn,
	filterAvailablePanes: () => Sn,
	findAppInstances: () => dn,
	getUserRoles: () => xn,
	loginStatusBox: () => vn,
	newAppInstance: () => bn,
	registrationControl: () => pn,
	registrationList: () => hn,
	renderScopeHeadingRow: () => mn,
	renderSignInPopup: () => _n,
	scopeLabel: () => fn,
	selectWorkspace: () => yn
}), Et = w.store, { loadPreferences: en, loadProfile: tn } = w.profile, { getScopedAppInstances: nn, getRegistrations: rn, loadAllTypeIndexes: an, getScopedAppsFromIndex: on, deleteTypeIndexRegistration: sn } = w.typeIndex;
function cn(e) {
	let t = j.currentUser();
	return t ? (j.saveUser(t, e), Promise.resolve(e)) : new Promise((t) => {
		j.checkUser().then((n) => {
			if (n) return P(`logIn: Already logged in as ${n}`), t(e);
			if (!e.div || !e.dom) return t(e);
			let r = vn(e.dom, (n) => {
				j.saveUser(n, e), t(e);
			});
			e.div.appendChild(r);
		}).catch((n) => {
			if (P(`logIn: session check failed, showing login (${n})`), !e.div || !e.dom) return t(e);
			let r = vn(e.dom, (n) => {
				j.saveUser(n, e), t(e);
			});
			e.div.appendChild(r);
		});
	});
}
async function ln(e) {
	if (e.preferencesFile) return Promise.resolve(e);
	try {
		e = await un(e);
		let t = await en(e.me);
		e.preferencesFile = t;
	} catch (t) {
		let n;
		if (t instanceof h) n = "Oops — you are not authenticated (properly logged in), so SolidOS cannot read your preferences file. Try logging out and then logging back in.", ie(n);
		else if (t instanceof _) return n = `Unauthorized: Assuming preference file blocked for origin ${window.location.origin}`, e.preferencesFileError = n, e;
		else if (t instanceof x) return n = "You are not authorized to read your preference file. This may be because you are using an untrusted web app.", ue(n), e;
		else if (t instanceof S) return n = "You are not authorized to edit your preference file. This may be because you are using an untrusted web app.", ue(n), e;
		else if (t instanceof p) n = "You are not authorized to edit your preference file. This may be because you are using an untrusted web app.", ue(n);
		else if (t instanceof C) n = `Strange: Error ${t.status} trying to read your preference file.${t.message}`, ie(n);
		else throw Error(`(via loadPrefs) ${t}`);
		e.preferencesFileError = n;
	}
	return e;
}
async function un(e) {
	if (e.publicProfile) return e;
	try {
		let t = await cn(e);
		if (!t.me) throw Error("Could not log in");
		e.publicProfile = await tn(t.me);
	} catch (t) {
		throw e.div && e.dom && e.div.appendChild(ot(e.dom, t.message)), Error(`Can't log in: ${t}`);
	}
	return e;
}
async function dn(e, t, n) {
	let r = e.me ? await nn(t, e.me) : [];
	return n === !0 ? r = r.filter((e) => e.scope.label === "public") : n === !1 && (r = r.filter((e) => e.scope.label === "private")), e.instances = r.map((e) => e.instance), e;
}
function fn(e, t) {
	return `${e.me && e.me.sameTerm(t.agent) ? "" : N(t.agent) + " "}${t.label}`;
}
async function pn(e, t, n) {
	function r(r) {
		var i = r.index, a = rn(t, n), o = a.length ? a[0] : xe(i);
		let s = [u(o, O.solid("instance"), t, i), u(o, O.solid("forClass"), n, i)], c = `${fn(e, r)} link to this ${e.noun}`;
		return et(e.dom, w.store, c, null, s, l, r.index);
	}
	let i = e.dom;
	if (!i || !e.div) throw Error("registrationControl: need dom and div");
	let a = i.createElement("div");
	e.div.appendChild(a), e.me = j.currentUser();
	let o = e.me, s;
	if (!o) return a.innerHTML = "<p style=\"margin:2em;\">(Log in to save a link to this)</p>", e;
	try {
		s = await an(o);
	} catch (t) {
		let n;
		return e.div && e.preferencesFileError ? (n = "(Lists of stuff not available)", e.div.appendChild(i.createElement("p")).textContent = n) : e.div && (n = `registrationControl: Type indexes not available: ${t}`, e.div.appendChild(ot(e.dom, t))), P(n), e;
	}
	a.innerHTML = "<table><tbody></tbody></table>", a.setAttribute("style", "font-size: 120%; text-align: right; padding: 1em; border: solid gray 0.05em;");
	let c = a.children[0].children[0], l = new d();
	for (let e of s) c.appendChild(i.createElement("tr")).appendChild(r(e));
	return e;
}
function mn(e, t, n) {
	let r = {
		private: "#fee",
		public: "#efe"
	}, { dom: i } = e, a = fn(e, n), o = i.createElement("tr"), s = o.appendChild(i.createElement("td"));
	s.setAttribute("colspan", "3"), s.style.backgoundColor = r[n.label] || "white";
	let c = s.appendChild(i.createElement("h3"));
	return c.textContent = a + " links", c.style.textAlign = "left", o;
}
async function hn(e, t) {
	let n = e.dom, r = e.div, i = n.createElement("div");
	if (r.appendChild(i), e.me = j.currentUser(), !e.me) return i.innerHTML = "<p style=\"margin:2em;\">(Log in list your stuff)</p>", e;
	let a = await an(e.me);
	i.innerHTML = "<table><tbody></tbody></table>", i.setAttribute("style", "font-size: 120%; text-align: right; padding: 1em; border: solid #eee 0.5em;");
	let o = i.firstChild.firstChild;
	for (let r of a) {
		let i = mn(e, Et, r);
		o.appendChild(i);
		let a = await on(r, t.type || null);
		a.length === 0 && (i.style.display = "none");
		for (let e of a) {
			let t = ye(n, O.solid("instance"), e.instance, { deleteFunction: async () => {
				await sn(e), o.removeChild(t);
			} });
			t.children[0].style.paddingLeft = "3em", o.appendChild(t);
		}
	}
	return e;
}
function gn(e, t, n = {}) {
	n ||= {};
	let r = n.buttonStyle || M.signInAndUpButtonStyle, i = e.createElement("div"), a = "SolidSignInOrSignUpBox";
	P("widgets.signInOrSignUpBox"), i.setUserCallback = t, i.setAttribute("class", a), i.setAttribute("style", "display:flex;");
	let o = e.createElement("input");
	i.appendChild(o), o.setAttribute("type", "button"), o.setAttribute("value", "Log in"), o.setAttribute("style", `${r}${M.headerBannerLoginInput}` + M.signUpBackground), k.events.on("login", () => {
		let t = j.currentUser();
		if (t) {
			let n = t.uri, r = e.getElementsByClassName(a);
			P(`Logged in, ${r.length} panels to be serviced`);
			for (let t = 0; t < r.length; t++) {
				let i = r[t];
				if (i.setUserCallback) try {
					i.setUserCallback(n);
					let e = i.parentNode;
					e && e.removeChild(i);
				} catch (t) {
					P(`## Error satisfying login box: ${t}`), i.appendChild(ot(e, t));
				}
			}
		}
	}), o.addEventListener("click", () => {
		let n = T();
		if (n) return t(n.uri);
		_n(e);
	}, !1);
	let s = e.createElement("input");
	return i.appendChild(s), s.setAttribute("type", "button"), s.setAttribute("value", "Sign Up for Solid"), s.setAttribute("style", `${r}${M.headerBannerLoginInput}` + M.signInBackground), s.addEventListener("click", function(e) {
		new wt().signup().then(function(e) {
			P("signInOrSignUpBox signed up " + e), t(e);
		});
	}, !1), i;
}
function _n(e) {
	let t = e.createElement("div");
	t.setAttribute("style", "position: fixed; top: 0; left: 0; right: 0; bottom: 0; display: flex; justify-content: center; align-items: center;"), e.body.appendChild(t);
	let n = e.createElement("div");
	n.setAttribute("style", "\n      background-color: white;\n      box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.2);\n      -webkit-box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.2);\n      -moz-box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.2);\n      -o-box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.2);\n      border-radius: 4px;\n      min-width: 400px;\n      padding: 10px;\n      z-index : 10;\n    "), t.appendChild(n);
	let r = e.createElement("div");
	r.setAttribute("style", "\n      border-bottom: 1px solid #DDD;\n      display: flex;\n      flex-direction: row;\n      align-items: center;\n      justify-content: space-between;\n    "), n.appendChild(r);
	let i = e.createElement("label");
	i.setAttribute("style", "margin-right: 5px; font-weight: 800"), i.innerText = "Select an identity provider";
	let a = e.createElement("button");
	a.innerHTML = "<img src=\"https://solidos.github.io/solid-ui/src/icons/noun_1180156.svg\" style=\"width: 2em; height: 2em;\" title=\"Cancel\">", a.setAttribute("style", "background-color: transparent; border: none;"), a.addEventListener("click", () => {
		t.remove();
	}), r.appendChild(i), r.appendChild(a);
	let o = async (e) => {
		try {
			w.store.updater.flagAuthorizationMetadata();
			let t = new URL(window.location.href).hash;
			t && window.localStorage.setItem("preLoginRedirectHash", t), window.localStorage.setItem("loginIssuer", e);
			let n = new URL(window.location.href);
			n.hash = "", await k.login(e, n.href);
		} catch (e) {
			ie(e.message);
		}
	}, s = e.createElement("div");
	s.setAttribute("style", "\n      border-bottom: 1px solid #DDD;\n      display: flex;\n      flex-direction: column;\n      padding-top: 10px;\n    ");
	let c = e.createElement("div");
	c.setAttribute("style", "\n      display: flex;\n      flex-direction: row;\n    ");
	let l = e.createElement("label");
	l.innerText = "Enter the URL of your identity provider:", l.setAttribute("style", "color: #888");
	let u = e.createElement("input");
	u.setAttribute("type", "text"), u.setAttribute("style", "margin-left: 0 !important; flex: 1; margin-right: 5px !important"), u.setAttribute("placeholder", "https://example.com"), u.value = typeof localStorage < "u" && localStorage.getItem("loginIssuer") || ne()[0]?.uri || "";
	let d = e.createElement("button");
	d.innerText = "Go", d.setAttribute("style", "margin-top: 12px; margin-bottom: 12px;"), d.addEventListener("click", () => {
		o(u.value);
	}), s.appendChild(l), c.appendChild(u), c.appendChild(d), s.appendChild(c), n.appendChild(s);
	let f = e.createElement("div");
	f.setAttribute("style", "\n      display: flex;\n      flex-direction: column;\n      padding-top: 10px;\n    ");
	let p = e.createElement("label");
	p.innerText = "Or pick an identity provider from the list below:", p.setAttribute("style", "color: #888"), f.appendChild(p), ne().forEach((t) => {
		let n = e.createElement("button");
		n.innerText = t.name, n.setAttribute("style", "height: 38px; margin-top: 10px"), n.addEventListener("click", () => {
			o(t.uri);
		}), f.appendChild(n);
	}), n.appendChild(f);
}
function vn(e, t = null, n = {}) {
	let r = T(), i = e.createElement("div");
	function a(e) {
		e && (r = j.saveUser(e), i.refresh(), t && t(r.uri));
	}
	function o(e) {
		let n = r;
		k.logout().then(function() {
			let e = `Your WebID was ${n}. It has been forgotten.`;
			r = null;
			try {
				ie(e);
			} catch {
				window.alert(e);
			}
			i.refresh(), t && t(null);
		}, (e) => {
			ie("Fail to log out:" + e);
		});
	}
	function s() {
		r = j.currentUser(), i.refresh();
	}
	return i.refresh = function() {
		let t = k.webId;
		((r = t ? w.store.sym(t) : null) && i.me !== r.uri || !r && i.me) && (Se(i), r ? i.appendChild(function(t, n) {
			let r = n.buttonStyle || M.signInAndUpButtonStyle, i = "WebID logout";
			if (t) {
				let e = w.store.any(t, O.foaf("nick")) || w.store.any(t, O.foaf("name"));
				e && (i = "Logout " + e.value);
			}
			let a = e.createElement("input");
			return a.setAttribute("type", "button"), a.setAttribute("value", i), a.setAttribute("style", `${r}`), a.addEventListener("click", o, !1), a;
		}(r, n)) : i.appendChild(gn(e, a, n))), i.me = r ? r.uri : null;
	}, i.refresh(), s(), k.events.on("login", s), k.events.on("logout", s), i.me = "99999", i.refresh(), i;
}
k.events.on("logout", async () => {
	let e = window.localStorage.getItem("loginIssuer");
	if (e) try {
		w.store.updater.flagAuthorizationMetadata();
		let t = new URL(e);
		t.pathname = "/.well-known/openid-configuration";
		let n = await fetch(t.toString());
		if (n.status === 200) {
			let e = await n.json();
			e && e.end_session_endpoint && await fetch(e.end_session_endpoint, { credentials: "include" });
		}
		try {
			await fetch("/.well-known/solid/logout", { credentials: "include" });
		} catch {}
	} catch {}
	window.location.reload();
});
function yn(e, t, n) {
	let r = t.noun, i = t.appPathSegment, a = T(), o = e.createElement("div"), s = {
		me: a,
		dom: e,
		div: o
	};
	function c(t, n) {
		o.appendChild(ot(e, t, n));
	}
	function l(e) {
		let t = w.store.any(e, O.space("uriPrefix")), n;
		return (n = t ? t.value : e.uri.split("#")[0]).slice(-1) !== "/" && (P(`${i}: No / at end of uriPrefix ${n}`), n = `${n}/`), n += `${i}/id${(/* @__PURE__ */ new Date()).getTime()}/`;
	}
	return ln(s).then(function(t) {
		let i = t.me, a = t.preferencesFile, s = null, d = w.store.each(i, O.space("workspace"), void 0, a), f = w.store.each(i, O.space("storage"));
		d.length === 0 && f && (c(`You don't seem to have any workspaces. You have ${f.length} storage spaces.`, "white"), d = f.flatMap((e) => w.store.each(e, O.ldp("contains"))).filter((e) => {
			let t = e.termType === "NamedNode" && new URL(e.value).pathname.replace(/\/+$/, "").split("/").pop() || "";
			return ["public", "private"].includes(t.toLowerCase());
		})), d.length === 1 && (c(`Workspace used: ${d[0].uri}`, "white"), s = l(d[0]));
		let p = e.createElement("table");
		p.setAttribute("style", "border-collapse:separate; border-spacing: 0.5em;"), o.appendChild(p), o.appendChild(e.createElement("hr"));
		let m = o.appendChild(e.createElement("p"));
		m.setAttribute("style", M.commentStyle), m.textContent = `Where would you like to store the data for the ${r}?
    Give the URL of the folder where you would like the data stored.
    It can be anywhere in solid world - this URI is just an idea.`;
		let h = o.appendChild(e.createElement("input"));
		h.setAttribute("type", "text"), h.setAttribute("style", M.textInputStyle), h.size = 80, h.label = "base URL", h.autocomplete = "on", s && (h.value = s), t.baseField = h, o.appendChild(e.createElement("br"));
		let g = o.appendChild(e.createElement("button"));
		g.setAttribute("style", M.buttonStyle), g.textContent = `Start new ${r} at this URI`, g.addEventListener("click", function(e) {
			let t = h.value.replace(" ", "%20");
			t.slice(-1) !== "/" && (t += "/"), n(null, t);
		}), d = d.filter(function(e) {
			return !w.store.holds(e, O.rdf("type"), O.space("MasterWorkspace"));
		});
		let _, v, y, b, x, S, C, T = "height: 3em; margin: 1em; padding: 1em white; border-radius: 0.3em;", ee = `${T}border: 0px;`;
		for (let t = 0; t < d.length; t++) {
			x = d[t], b = e.createElement("tr"), t === 0 && ((_ = e.createElement("td")).setAttribute("rowspan", `${d.length}`), _.textContent = "Choose a workspace for this:", _.setAttribute("style", "vertical-align:middle;"), b.appendChild(_)), v = e.createElement("td"), S = w.store.anyValue(x, O.ui("style")), S ||= `color: black ; background-color: #${(x.uri.split("").reduce(function(e, t) {
				return (e = (e << 5) - e + t.charCodeAt(0)) & e;
			}, 0) & 0xffffff | 0xc0c0c0).toString(16)};`, v.setAttribute("style", ee + S), b.target = x.uri;
			let r = w.store.any(x, O.rdfs("label"));
			r ||= x.uri.split("/").slice(-1)[0] || x.uri.split("/").slice(-2)[0], v.textContent = r || "???", b.appendChild(v), t === 0 && ((y = e.createElement("td")).setAttribute("rowspan", `${d.length}1`), y.setAttribute("style", "width:50%;"), b.appendChild(y)), p.appendChild(b), C = w.store.any(x, O.rdfs("comment")), C = C ? C.value : "Use this workspace", v.addEventListener("click", function(t) {
				y.textContent = C ? C.value : "", y.setAttribute("style", ee + S);
				let r = e.createElement("button");
				r.textContent = "Continue";
				let i = l(x);
				h.value = i, r.addEventListener("click", function(e) {
					r.disabled = !0, n(x, i), r.textContent = "---->";
				}, !0), y.appendChild(r);
			}, !0);
		}
		let E = e.createElement("tr");
		(v = e.createElement("td")).setAttribute("style", T), v.textContent = "+ Make a new workspace", v.addEventListener("click", async function(n) {
			let r = p.appendChild(e.createElement("tr")), i = r.appendChild(e.createElement("td"));
			i.setAttribute("colspan", "3"), i.style.padding = "0.5em";
			let a = await Te(e, w.store, i, O.solid("URL"), O.space("Workspace"), "Workspace");
			if (!a) {
				r.remove();
				return;
			}
			let o = encodeURI(a), s = xe(t.preferencesFile), c = [u(t.me, O.space("workspace"), s, t.preferencesFile), u(s, O.space("uriPrefix"), o, t.preferencesFile)];
			if (!w.store.updater) throw Error("store has no updater");
			await w.store.updater.update([], c);
		}), E.appendChild(v), p.appendChild(E);
	}).catch((e) => {
		o.appendChild(ot(s.dom, e));
	}), o;
}
function bn(e, t, n) {
	let r = function(e, t) {
		n(e, t);
	}, i = e.createElement("div"), a = e.createElement("button");
	return a.setAttribute("type", "button"), i.appendChild(a), a.innerHTML = `Make new ${t.noun}`, a.addEventListener("click", (n) => {
		i.appendChild(yn(e, t, r));
	}, !1), i.appendChild(a), i;
}
async function xn() {
	try {
		let e = j.currentUser();
		if (!e) return [];
		let { preferencesFile: t, preferencesFileError: n } = await ln({});
		if (!t || n) throw Error(n);
		return w.store.each(e, O.rdf("type"), null, t.doc());
	} catch (e) {
		ue("Unable to fetch your preferences - this was the error: ", e);
	}
	return [];
}
async function Sn(e) {
	let t = await xn();
	return e.filter((e) => function(e, t) {
		return (e.audience || []).reduce((e, n) => e && !!t.find((e) => e.equals(n)), !0);
	}(e, t));
}
// src/acl/add-agent-buttons.ts
var Cn = class {
	rootElement;
	barElement;
	isExpanded = !1;
	constructor(e) {
		this.groupList = e, this.rootElement = e.controller.dom.createElement("div"), this.barElement = e.controller.dom.createElement("div");
	}
	render() {
		return this.rootElement.innerHTML = "", this.rootElement.appendChild(this.renderAddButton()), this.rootElement.appendChild(this.barElement), this.rootElement;
	}
	renderAddButton() {
		return tt(this.groupList.controller.dom, `${F.iconBase}noun_34653_green.svg`, "Add ...", () => {
			this.toggleBar(), this.renderBar();
		});
	}
	renderBar() {
		this.barElement.innerHTML = "", this.isExpanded && (this.barElement.appendChild(this.renderPersonButton()), this.barElement.appendChild(this.renderGroupButton()), this.barElement.appendChild(this.renderPublicButton()), this.barElement.appendChild(this.renderAuthenticatedAgentButton()), this.barElement.appendChild(this.renderBotButton()), this.barElement.appendChild(this.renderAppsButton()));
	}
	renderSimplifiedBar(e) {
		Array.from(this.barElement.children).filter((t) => t !== e).forEach((e) => this.barElement.removeChild(e));
	}
	renderPersonButton() {
		return tt(this.groupList.controller.dom, F.iconBase + Ce["vcard:Individual"], "Add Person", (e) => {
			this.renderSimplifiedBar(e.target), this.renderNameForm(O.vcard("Individual"), "person").then((e) => this.addPerson(e)).then(() => this.renderCleanup()).catch((e) => this.groupList.controller.renderStatus(e));
		});
	}
	renderGroupButton() {
		return tt(this.groupList.controller.dom, F.iconBase + Ce["vcard:Group"], "Add Group", (e) => {
			this.renderSimplifiedBar(e.target), this.renderNameForm(O.vcard("Group"), "group").then((e) => this.addGroup(e)).then(() => this.renderCleanup()).catch((e) => this.groupList.controller.renderStatus(e));
		});
	}
	renderNameForm(e, t) {
		return Te(this.groupList.controller.dom, this.groupList.store, this.barElement, O.vcard("URI"), e, t);
	}
	renderPublicButton() {
		let e = tt(this.groupList.controller.dom, F.iconBase + Ce["foaf:Agent"], "Add Everyone: anyone on the web, including people who are not logged in", () => this.addAgent(O.foaf("Agent").uri).then(() => this.groupList.controller.renderTemporaryStatus("Adding the general public to those who can read. Drag the globe to a different level to give them more access.")).then(() => this.renderCleanup()));
		return e.querySelector("img")?.setAttribute("draggable", "false"), me(e, O.foaf("Agent")), e;
	}
	renderAuthenticatedAgentButton() {
		return tt(this.groupList.controller.dom, `${F.iconBase}noun_99101.svg`, "Anyone logged In", () => this.addAgent(O.acl("AuthenticatedAgent").uri).then(() => this.groupList.controller.renderTemporaryStatus("Adding anyone logged in to those who can read. Drag the ID icon to a different level to give them more access.")).then(() => this.renderCleanup()));
	}
	renderBotButton() {
		return tt(this.groupList.controller.dom, F.iconBase + "noun_Robot_849764.svg", "A Software Agent (bot)", (e) => {
			this.renderSimplifiedBar(e.target), this.renderNameForm(O.schema("Application"), "bot").then((e) => this.addBot(e)).then(() => this.renderCleanup());
		});
	}
	renderAppsButton() {
		return tt(this.groupList.controller.dom, `${F.iconBase}noun_15177.svg`, "A Web App (origin)", (e) => {
			this.renderSimplifiedBar(e.target);
			let t = {
				div: this.barElement,
				dom: this.groupList.controller.dom
			}, n = this.renderAppsTable(t).catch((e) => this.groupList.controller.renderStatus(e));
			this.renderAppsView();
			let r = this.renderNameForm(O.schema("WebApplication"), "webapp domain").then((e) => this.getOriginFromName(e));
			Promise.race([n, r]).then((e) => {
				e && this.groupList.addNewURI(e);
			}).then(() => this.renderCleanup());
		});
	}
	renderAppsView() {
		let e = this.groupList.controller.context.session.paneRegistry.byName("trustedApplications");
		if (e) {
			let t = e.render(null, this.groupList.controller.context);
			t.setAttribute("style", M.trustedAppController);
			let n = ge(this.groupList.controller.dom, () => this.renderCleanup());
			n.setAttribute("style", M.trustedAppCancelButton), t.insertBefore(n, t.firstChild), this.barElement.appendChild(t);
		}
	}
	async renderAppsTable(e) {
		await un(e);
		let t = this.groupList.store.each(e.me, O.acl("trustedApp")), n = t.flatMap((e) => this.groupList.store.each(e, O.acl("origin")));
		return this.barElement.appendChild(this.groupList.controller.dom.createElement("p")).textContent = `You have ${n.length} selected web apps.`, new Promise((e, n) => {
			let r = this.barElement.appendChild(this.groupList.controller.dom.createElement("table"));
			r.setAttribute("style", M.trustedAppAddApplicationsTable), t.forEach((t) => {
				let i = this.groupList.store.any(t, O.acl("origin"));
				i || n(/* @__PURE__ */ Error(`Unable to pick app: ${t.value}`));
				let a = ye(this.groupList.controller.dom, O.acl("origin"), i, {}), o = this.groupList.controller.dom.createElement("table"), s = o.appendChild(this.groupList.controller.dom.createElement("tr"));
				s.appendChild(this.groupList.controller.dom.createElement("td")).appendChild(a);
				let c = s.appendChild(this.groupList.controller.dom.createElement("td"));
				c.textContent = `Give access to ${this.groupList.controller.noun} ${N(this.groupList.controller.subject)}?`, s.appendChild(this.groupList.controller.dom.createElement("td")).appendChild(_e(this.groupList.controller.dom, () => e(i.value))), r.appendChild(o);
			});
		});
	}
	renderCleanup() {
		this.renderBar(), this.groupList.render();
	}
	async addPerson(e) {
		if (!e) return this.toggleBar();
		if (!e.match(/^https?:/i)) return Promise.reject(/* @__PURE__ */ Error("Not a http URI"));
		P(`Adding to ACL person: ${e}`), await this.groupList.addNewURI(e), this.toggleBar();
	}
	async addGroup(e) {
		if (!e) return this.toggleBar();
		if (!e.match(/^https?:/i)) return Promise.reject(/* @__PURE__ */ Error("Not a http URI"));
		P("Adding to ACL group: " + e), await this.groupList.addNewURI(e), this.toggleBar();
	}
	async addAgent(e) {
		await this.groupList.addNewURI(e), this.toggleBar();
	}
	async addBot(e) {
		if (!e) return this.toggleBar();
		if (!e.match(/^https?:/i)) return Promise.reject(/* @__PURE__ */ Error("Not a http URI"));
		P("Adding to ACL bot: " + e), await this.groupList.addNewURI(e), this.toggleBar();
	}
	async getOriginFromName(e) {
		if (!e) return Promise.resolve();
		if (!e.match(/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i)) return Promise.reject(/* @__PURE__ */ Error("Not a domain name"));
		let t = "https://" + e;
		return P("Adding to ACL origin: " + t), this.toggleBar(), t;
	}
	toggleBar() {
		this.isExpanded = !this.isExpanded;
	}
}, 
// src/acl/access-groups.ts
wn = O.acl, Tn = {
	13: "Owners",
	9: "Admins",
	5: "Editors",
	3: "Commenters",
	2: "Appenders",
	1: "Viewers"
}, En = {
	13: !0,
	5: !0,
	3: !0,
	2: !0,
	1: !0
}, er = {
	13: "can read, write, and control sharing.",
	9: "can read and control sharing, currently write-locked.",
	5: "can read and change information",
	3: "can add new information, and read but not change existing information",
	2: "can add new information but not read any",
	1: "can read but not change information"
}, tr = class {
	defaults;
	byCombo;
	aclMap;
	addAgentButton;
	rootElement;
	_store;
	constructor(e, t, n, r, i = {}) {
		this.doc = e, this.aclDoc = t, this.controller = n, this._options = i, this.defaults = this._options.defaults || !1, this._store = r, this.aclMap = lt(e, t, r, this.defaults), this.byCombo = pt(this.aclMap), this.addAgentButton = new Cn(this), this.rootElement = this.controller.dom.createElement("div"), this.rootElement.setAttribute("style", M.accessGroupList);
	}
	get store() {
		return this._store;
	}
	set store(e) {
		this._store = e, this.aclMap = lt(this.doc, this.aclDoc, e, this.defaults), this.byCombo = pt(this.aclMap);
	}
	render() {
		return this.rootElement.innerHTML = "", this.renderGroups().forEach((e) => this.rootElement.appendChild(e)), this.controller.isEditable && this.rootElement.appendChild(this.addAgentButton.render()), this.rootElement;
	}
	renderGroups() {
		let e = [];
		for (let t = 15; t > 0; t--) {
			let n = nr(t);
			(this.controller.isEditable && En[t] || this.byCombo[n]) && e.push(this.renderGroup(t, n));
		}
		return e;
	}
	renderGroup(e, t) {
		let n = this.controller.dom.createElement("div");
		return n.setAttribute("style", M.accessGroupListItem), pe(n, (e) => this.handleDroppedUris(e, t).then(() => this.controller.render()).catch((e) => this.controller.renderStatus(e))), this.renderGroupElements(e, t).forEach((e) => n.appendChild(e)), n;
	}
	renderGroupElements(e, t) {
		let n = this.controller.dom.createElement("div");
		if (n.setAttribute("style", M.group), this.controller.isEditable) switch (e) {
			case 1:
				n.setAttribute("style", M.group1);
				break;
			case 2:
				n.setAttribute("style", M.group2);
				break;
			case 3:
				n.setAttribute("style", M.group3);
				break;
			case 5:
				n.setAttribute("style", M.group5);
				break;
			case 9:
				n.setAttribute("style", M.group9);
				break;
			case 13:
				n.setAttribute("style", M.group13);
				break;
			default: n.setAttribute("style", M.group);
		}
		n.innerText = Tn[e] || function(e) {
			let t = "", n = [
				"Read",
				"Append",
				"Write",
				"Control"
			];
			for (let r = 0; r < 4; r++) e & 1 << r && (t += n[r]);
			return t;
		}(e);
		let r = this.controller.dom.createElement("div");
		if (r.setAttribute("style", M.group), this.controller.isEditable) switch (e) {
			case 1:
				r.setAttribute("style", M.group1);
				break;
			case 2:
				r.setAttribute("style", M.group2);
				break;
			case 3:
				r.setAttribute("style", M.group3);
				break;
			case 5:
				r.setAttribute("style", M.group5);
				break;
			case 9:
				r.setAttribute("style", M.group9);
				break;
			case 13:
				r.setAttribute("style", M.group13);
				break;
			default: r.setAttribute("style", M.group);
		}
		let i = r.appendChild(this.controller.dom.createElement("table"));
		(this.byCombo[t] || []).map(([e, n]) => this.renderAgent(i, t, e, n)).forEach((e) => i.appendChild(e));
		let a = this.controller.dom.createElement("div");
		if (a.setAttribute("style", M.group), this.controller.isEditable) switch (e) {
			case 1:
				a.setAttribute("style", M.group1);
				break;
			case 2:
				a.setAttribute("style", M.group2);
				break;
			case 3:
				a.setAttribute("style", M.group3);
				break;
			case 5:
				a.setAttribute("style", M.group5);
				break;
			case 9:
				a.setAttribute("style", M.group9);
				break;
			case 13:
				a.setAttribute("style", M.group13);
				break;
			default: a.setAttribute("style", M.group);
		}
		return a.innerText = er[e] || "Unusual combination", [
			n,
			r,
			a
		];
	}
	renderAgent(e, t, n, r) {
		let i = ye(this.controller.dom, wn(n), E(r), this.controller.isEditable ? { deleteFunction: () => this.deleteAgent(t, n, r).then(() => e.removeChild(i)).catch((e) => this.controller.renderStatus(e)) } : {});
		return i;
	}
	async deleteAgent(e, t, n) {
		let r = this.byCombo[e] || [], i = r.find(([e, r]) => e === t && r === n);
		i && r.splice(r.indexOf(i), 1), await this.controller.save();
	}
	async addNewURI(e) {
		await this.handleDroppedUri(e, nr(1)), await this.controller.save();
	}
	async handleDroppedUris(e, t) {
		try {
			await Promise.all(e.map((e) => this.handleDroppedUri(e, t))), await this.controller.save();
		} catch (e) {
			return Promise.reject(e);
		}
	}
	async handleDroppedUri(e, t, n = !1) {
		let r = function(e, t) {
			let n = E(e), r = t.findTypeURIs(n);
			for (let e in r) P("    drop object type includes: " + e);
			if (e.startsWith("http") && e.split("/").length === 3) return {
				pred: "origin",
				obj: n
			};
			if (e.startsWith("http") && e.split("/").length === 4 && e.endsWith("/")) return P("Assuming final slash on dragged origin URI was unintended!"), {
				pred: "origin",
				obj: E(e.slice(0, -1))
			};
			if (O.vcard("WebID").uri in r) return {
				pred: "agent",
				obj: n
			};
			if (O.vcard("Group").uri in r) return {
				pred: "agentGroup",
				obj: n
			};
			if (n.sameTerm(O.foaf("Agent")) || n.sameTerm(O.acl("AuthenticatedAgent")) || n.sameTerm(O.rdf("Resource")) || n.sameTerm(O.owl("Thing"))) return {
				pred: "agentClass",
				obj: n
			};
			if (O.vcard("Individual").uri in r || O.foaf("Person").uri in r || O.foaf("Agent").uri in r) {
				let e = t.any(n, O.foaf("preferredURI"));
				return e ? {
					pred: "agent",
					obj: E(e)
				} : {
					pred: "agent",
					obj: n
				};
			}
			return O.solid("AppProvider").uri in r ? {
				pred: "origin",
				obj: n
			} : O.solid("AppProviderClass").uri in r ? {
				pred: "originClass",
				obj: n
			} : (P("    Triage fails for " + e), null);
		}(e, this.store), i = E(e);
		if (!r && !n) {
			P(`   Not obvious: looking up dropped thing ${i}`);
			try {
				await this._store?.fetcher?.load(i.doc());
			} catch (e) {
				let t = `Ignore error looking up dropped thing: ${e}`;
				return fe(t), Promise.reject(Error(t));
			}
			return this.handleDroppedUri(e, t, !0);
		}
		if (!r) {
			let t = Object.keys(this.store.findTypeURIs(i)), n = t.length > 0 ? `Detected RDF types: ${t.join(", ")}` : "No RDF type was detected for this URI.", r = `Error: Failed to add access target: ${e} is not a recognized ACL target type. Expected one of: vcard:WebID, vcard:Group, foaf:Person, foaf:Agent, solid:AppProvider, solid:AppProviderClass, or recognized ACL classes. Hint: try dropping a WebID profile URI, a vcard:Group URI, or a web app origin.` + n;
			return fe(r), Promise.reject(Error(r));
		}
		this.setACLCombo(t, e, r, this.controller.subject);
	}
	setACLCombo(e, t, n, r) {
		e in this.byCombo || (this.byCombo[e] = []), this.removeAgentFromCombos(t), this.byCombo[e].push([n.pred, n.obj.uri]), P(`ACL: setting access to ${r} by ${n.pred}: ${n.obj}`);
	}
	removeAgentFromCombos(e) {
		for (let t = 0; t < 16; t++) {
			let n = this.byCombo[nr(t)];
			if (n) for (let t = 0; t < n.length; t++) for (; t < n.length && n[t][1] === e;) n.splice(t, 1);
		}
	}
};
function nr(e) {
	let t = [
		"Read",
		"Append",
		"Write",
		"Control"
	], n = [];
	for (let r = 0; r < 4; r++) e & 1 << r && n.push("http://www.w3.org/ns/auth/acl#" + t[r]);
	return n.sort(), n.join("\n");
}
// src/acl/access-controller.ts
var rr = class {
	mainCombo;
	defaultsCombo;
	isContainer;
	defaultsDiffer;
	rootElement;
	isUsingDefaults;
	constructor(e, t, n, r, i, a, o, s, c, l, u, d) {
		if (this.subject = e, this.noun = t, this.context = n, this.statusElement = r, this.targetIsProtected = i, this.targetDoc = a, this.targetACLDoc = o, this.defaultHolder = s, this.defaultACLDoc = c, this.prospectiveDefaultHolder = l, this.store = u, this.dom = d, this.rootElement = d.createElement("div"), this.rootElement.setAttribute("style", M.aclGroupContent), this.isContainer = a.uri.slice(-1) === "/", s && c) {
			this.isUsingDefaults = !0;
			let e = ct(this.targetDoc, o, s, c);
			this.mainCombo = new tr(a, o, this, e, { defaults: this.isContainer }), this.defaultsCombo = null, this.defaultsDiffer = !1;
		} else this.isUsingDefaults = !1, this.mainCombo = new tr(a, o, this, u), this.defaultsCombo = new tr(a, o, this, u, { defaults: this.isContainer }), this.defaultsDiffer = !ut(this.mainCombo.aclMap, this.defaultsCombo.aclMap);
	}
	get isEditable() {
		return !this.isUsingDefaults;
	}
	render() {
		if (this.rootElement.innerHTML = "", this.isUsingDefaults) {
			if (this.renderStatus(`The sharing for this ${this.noun} is the default for folder `), this.defaultHolder) {
				let e = this.statusElement.appendChild(this.dom.createElement("a"));
				e.href = this.defaultHolder.uri, e.innerText = cr(this.defaultHolder);
			}
		} else !this.defaultsDiffer && this.isContainer ? this.renderStatus("This is also the default for things in this folder.") : this.renderStatus("");
		return this.rootElement.appendChild(this.mainCombo.render()), this.defaultsCombo && this.defaultsDiffer ? (this.rootElement.appendChild(this.renderRemoveDefaultsController()), this.rootElement.appendChild(this.defaultsCombo.render())) : this.isEditable && this.isContainer && this.rootElement.appendChild(this.renderAddDefaultsController()), !this.targetIsProtected && this.isUsingDefaults ? this.rootElement.appendChild(this.renderAddAclsController()) : this.targetIsProtected || this.rootElement.appendChild(this.renderRemoveAclsController()), this.rootElement;
	}
	renderRemoveAclsController() {
		let e = this.dom.createElement("button");
		return e.innerText = `Remove custom sharing settings for this ${this.noun} -- just use default${this.prospectiveDefaultHolder ? ` for ${N(this.prospectiveDefaultHolder)}` : ""}`, e.setAttribute("style", M.bigButton), e.addEventListener("click", () => this.removeAcls().then(() => this.render()).catch((e) => this.renderStatus(e))), e;
	}
	renderAddAclsController() {
		let e = this.dom.createElement("button");
		return e.innerText = `Set specific sharing for this ${this.noun}`, e.setAttribute("style", M.bigButton), e.addEventListener("click", () => this.addAcls().then(() => this.render()).catch((e) => this.renderStatus(e))), e;
	}
	renderAddDefaultsController() {
		let e = this.dom.createElement("div");
		e.setAttribute("style", M.defaultsController);
		let t = e.appendChild(this.dom.createElement("div"));
		t.innerText = "Sharing for things within the folder currently tracks sharing for the folder.", t.setAttribute("style", M.defaultsControllerNotice);
		let n = e.appendChild(this.dom.createElement("button"));
		return n.innerText = "Set the sharing of folder contents separately from the sharing for the folder", n.setAttribute("style", M.bigButton), n.addEventListener("click", () => this.addDefaults().then(() => this.render())), e;
	}
	renderRemoveDefaultsController() {
		let e = this.dom.createElement("div");
		e.setAttribute("style", M.defaultsController);
		let t = e.appendChild(this.dom.createElement("div"));
		t.innerText = "Access to things within this folder:", t.setAttribute("style", M.defaultsControllerNotice);
		let n = e.appendChild(this.dom.createElement("button"));
		return n.innerText = "Set default for folder contents to just track the sharing for the folder", n.setAttribute("style", M.bigButton), n.addEventListener("click", () => this.removeDefaults().then(() => this.render()).catch((e) => this.renderStatus(e))), e;
	}
	renderTemporaryStatus(e) {
		this.statusElement.setAttribute("style", M.aclControlBoxStatusRevealed), this.statusElement.innerText = e, this.statusElement.setAttribute("style", M.temporaryStatusInit), setTimeout(() => {
			this.statusElement.setAttribute("style", M.temporaryStatusEnd);
		}), setTimeout(() => {
			this.statusElement.innerText = "";
		}, 5e3);
	}
	renderStatus(e) {
		e || this.statusElement.setAttribute("style", M.aclControlBoxStatusRevealed), this.statusElement.innerText = e;
	}
	async addAcls() {
		if (!this.defaultHolder || !this.defaultACLDoc) {
			let e = "Unable to find defaults to copy";
			return fe(e), Promise.reject(e);
		}
		ct(this.targetDoc, this.targetACLDoc, this.defaultHolder, this.defaultACLDoc).statements.forEach((e) => this.store.add(e.subject, e.predicate, e.object, this.targetACLDoc));
		try {
			return await this.store.fetcher.putBack(this.targetACLDoc), this.isUsingDefaults = !1, Promise.resolve();
		} catch (e) {
			let t = ` Error writing back access control file! ${e}`;
			return fe(t), Promise.reject(t);
		}
	}
	async addDefaults() {
		this.defaultsCombo = new tr(this.targetDoc, this.targetACLDoc, this, this.store, { defaults: !0 }), this.defaultsDiffer = !0;
	}
	async removeAcls() {
		try {
			await this.store.fetcher.delete(this.targetACLDoc.uri, {}), this.isUsingDefaults = !0;
			try {
				this.prospectiveDefaultHolder = await St(this.targetDoc.uri);
			} catch (e) {
				ue(e);
			}
		} catch (e) {
			let t = `Error deleting access control file: ${this.targetACLDoc}: ${e}`;
			return fe(t), Promise.reject(t);
		}
	}
	async removeDefaults() {
		let e = this.defaultsCombo;
		try {
			this.defaultsCombo = null, this.defaultsDiffer = !1, await this.save();
		} catch (t) {
			return this.defaultsCombo = e, this.defaultsDiffer = !0, fe(t), Promise.reject(t);
		}
	}
	save() {
		let e = D();
		this.isContainer ? this.defaultsCombo && this.defaultsDiffer ? (ht(e, this.targetDoc, this.mainCombo.byCombo, this.targetACLDoc, !0), ht(e, this.targetDoc, this.defaultsCombo.byCombo, this.targetACLDoc, !1, !0)) : ht(e, this.targetDoc, this.mainCombo.byCombo, this.targetACLDoc, !0, !0) : ht(e, this.targetDoc, this.mainCombo.byCombo, this.targetACLDoc, !0), e.fetcher = te(e, { fetch: this.store.fetcher._fetch });
		let t = e.updater || new c(e);
		return new Promise((n, r) => {
			t.put(this.targetACLDoc, e.statementsMatching(void 0, void 0, void 0, this.targetACLDoc), "text/turtle", (t, i, a) => {
				if (!i) return r(/* @__PURE__ */ Error(`ACL file save failed: ${a}`));
				this.store.fetcher.unload(this.targetACLDoc), this.store.add(e.statements), this.store.fetcher.requested[this.targetACLDoc.uri] = "done", this.mainCombo.store = this.store, this.defaultsCombo && (this.defaultsCombo.store = this.store), this.defaultsDiffer = !!this.defaultsCombo && !ut(this.mainCombo.aclMap, this.defaultsCombo.aclMap), P("ACL modification: success!"), n();
			});
		});
	}
}, 
// src/acl/acl-control.ts
ir = window, ar = Symbol("prevent double triggering of drop event");
function or(e) {
	e.stopPropagation(), e.preventDefault();
}
function sr(e) {
	e.dataTransfer.files.length > 0 && (ir.confirm("Are you sure you want to drop this file here? (Cancel opens it in a new tab)") || (e.stopPropagation(), e.preventDefault(), P("@@@@ document-level DROP suppressed: " + e.dataTransfer.dropEffect)));
}
function cr(e) {
	let t = e.uri;
	t.slice(-1) === "/" && (t = t.slice(0, -1));
	let n = t.lastIndexOf("/");
	return n >= 0 && (t = t.slice(n + 1)), t || "/";
}
async function lr(e, t, n, r, i, a, o) {
	return new Promise((s, c) => bt(e, async (e, l, u, d, f, p) => {
		if (!e) return c(/* @__PURE__ */ Error(`Error reading ${l ? "" : " default "}ACL. status ${u}: ${d}`));
		let m = function(e) {
			let t = e.uri.split("#")[0], n = t.slice(0, -1).lastIndexOf("/"), r = t.indexOf("//");
			return r >= 0 && n < r + 2 || n < 0 ? null : t.slice(0, n + 1);
		}(u), h = function(e, t, n) {
			return n.holds(e, O.rdf("type"), O.space("Storage"), t);
		}(u, d, t) || u.uri === u.site().uri;
		if (!h && m) try {
			return s(g(await St(m)));
		} catch (e) {
			ue(e);
		}
		return s(g());
		function g(e) {
			return new rr(n, r, i, o, h, u, d, f, p, e, t, a);
		}
	}));
}
// src/acl/index.ts
var ur = {
	adoptACLDefault: ct,
	readACL: lt,
	sameACL: ut,
	ACLunion: dt,
	loadUnionACL: ft,
	ACLbyCombination: pt,
	makeACLGraph: mt,
	makeACLGraphbyCombo: ht,
	ACLToString: function(e) {
		return gt(pt(e));
	},
	comboToString: gt,
	makeACLString: function(e, t, n) {
		let r = D();
		return mt(r, e, t, n), s(n, r, n.uri, "text/turtle") || "";
	},
	putACLObject: _t,
	putACLbyCombo: vt,
	fixIndividualCardACL: function(e, t, n) {
		let r = I.each(void 0, O.vcard("hasMember"), e);
		r ? yt(e, r, t, n) : (t("This card is in no groups"), n(!0));
	},
	fixIndividualACL: yt,
	setACL: function(e, t, n) {
		let r = I.any(e, g);
		if (!I.fetcher) throw Error("Store has no fetcher");
		r ? I.fetcher.webOperation("PUT", r.value, {
			data: t,
			contentType: "text/turtle"
		}).then((e) => {
			n(e.ok, e.error || "");
		}) : I.fetcher.nowOrWhenFetched(e, void 0, function(r, i) {
			if (!r) return n(r, "Gettting headers for ACL: " + i);
			let a = I.any(e, g);
			if (!a) n(!1, "No Link rel=ACL header for " + e);
			else {
				if (!I.fetcher) throw Error("Store has no fetcher");
				I.fetcher.webOperation("PUT", a.value, {
					data: t,
					contentType: "text/turtle"
				}).then((e) => {
					n(e.ok, e.error || "");
				});
			}
		});
	},
	getACLorDefault: bt,
	getACL: xt
}, dr = {
	preventBrowserDropEvents: function(e) {
		if (P("preventBrowserDropEvents called."), ir !== void 0) {
			if (ir[ar]) return;
			ir[ar] = !0;
		}
		e.addEventListener("drop", sr, !1), e.addEventListener("dragenter", or, !1), e.addEventListener("dragover", or, !1);
	},
	shortNameForFolder: cr,
	ACLControlBox5: function(e, t, n, r) {
		let i = t.dom, a = e.doc(), o = i.createElement("div");
		o.setAttribute("style", M.aclControlBoxContainer);
		let s = o.appendChild(i.createElement("h1"));
		s.textContent = `Sharing for ${n} ${N(e)}`, s.setAttribute("style", M.aclControlBoxHeader);
		let c = o.appendChild(i.createElement("div"));
		c.setAttribute("style", M.aclControlBoxStatus);
		try {
			lr(a, r, e, n, t, i, c).then((e) => o.appendChild(e.render()));
		} catch (e) {
			c.innerText = e;
		}
		return o;
	}
}, 
// src/create/create.ts
fr = w.store, 
// src/create/index.ts
pr = { newThingUI: function(e, t, n) {
	let r = e.dom, i = e.div;
	if (e.me && !e.me.uri) throw Error("newThingUI:  Invalid userid: " + e.me);
	let a = "padding: 0.7em; width: 2em; height: 2em;", o = i.appendChild(r.createElement("img")), s = !1;
	o.setAttribute("src", F.iconBase + "noun_34653_green.svg"), o.setAttribute("style", a), o.setAttribute("title", "Add another tool");
	let c = function(e) {
		let t = i.appendChild(r.createElement("pre"));
		t.setAttribute("style", "background-color: pink"), t.appendChild(r.createTextNode(e));
	};
	function l(e) {
		for (let t = 0; t < d.length; t++) {
			let n = a + e;
			d[t].disabled && (n += "opacity: 0.3;"), d[t].setAttribute("style", n);
		}
	}
	function u(e) {
		s = !s, o.setAttribute("style", a + (s ? "background-color: yellow;" : "")), l(s ? "" : "display: none;");
	}
	o.addEventListener("click", u);
	let d = [], f = Object.values(n).filter((e) => e.mintNew), p = f.reduce((e, t) => (t.mintClass && (e[t.mintClass.uri] = (e[t.mintClass.uri] || 0) + 1), e), {});
	f.forEach((n) => {
		let i = e.div.appendChild(r.createElement("img"));
		i.setAttribute("src", n.icon);
		let o = n.mintClass ? p[n.mintClass.uri] > 1 ? `${N(n.mintClass)} (using ${n.name} pane)` : N(n.mintClass) : n.name + " @@";
		i.setAttribute("title", "Make new " + o), i.setAttribute("style", a + "display: none;"), d.push(i), i.disabled || i.addEventListener("click", function(s) {
			(function(e) {
				l("display: none;"), e.setAttribute("style", a + "background-color: yellow;");
			})(i), function(n) {
				return new Promise(function(i, a) {
					let o;
					function s(i, o) {
						un(e).then((e) => {
							let s = Object.assign({
								newBase: o,
								folder: n.folder || void 0,
								workspace: i
							}, n);
							for (let e in n) s[e] = n[e];
							P(`newThingUI: Minting new ${s.pane.name} at ${s.newBase}`), n.pane.mintNew(t, s).then(function(e) {
								if (!e || !e.newInstance) throw Error("Cannot mint new - missing newInstance");
								if (e.folder) {
									let t = e.newInstance.uri.slice(e.folder.uri.length).includes("/");
									P("  new thing is packge? " + t), t ? fr.add(e.folder, O.ldp("contains"), fr.sym(e.newBase), e.folder.doc()) : fr.add(e.folder, O.ldp("contains"), e.newInstance, e.folder.doc()), e.refreshTarget && e.refreshTarget.refresh && e.refreshTarget.refresh();
								} else {
									let t = n.div.appendChild(r.createElement("p"));
									t.setAttribute("style", "font-size: 120%;"), t.innerHTML = "Your <a target='_blank' href='" + e.newInstance.uri + "'><b>new " + n.noun + "</b></a> is ready to be set up. <br/><br/><a target='_blank' href='" + e.newInstance.uri + "'>Go to your new " + n.noun + ".</a>";
								}
								u();
							}).catch(function(e) {
								c(e), a(e);
							});
						}, (e) => {
							c("Error logging on: " + e);
						});
					}
					let l = n.pane;
					n.noun = l.mintClass ? N(l.mintClass) : l.name, n.appPathSegment = n.noun.slice(0, 1).toUpperCase() + n.noun.slice(1), n.folder ? Te(r, fr, n.div, O.foaf("name"), null, n.noun).then(function(e) {
						if (!e) u();
						else {
							let t = n.folder.uri;
							t.endsWith("/") || (t += "/"), t = t + encodeURIComponent(e) + "/", s(null, t);
						}
					}) : (o = yn(r, {
						noun: n.noun,
						appPathSegment: n.appPathSegment
					}, s), n.div.appendChild(o));
				});
			}({
				event: s,
				folder: e.folder || null,
				iconEle: i,
				pane: n,
				noun: o,
				noIndexHTML: !0,
				div: e.div,
				me: e.me,
				dom: e.dom,
				refreshTarget: e.refreshTarget
			});
		});
	});
} }, 
// src/matrix/matrix.ts
mr = w.store, 
// src/matrix/index.ts
hr = { matrixForQuery: function(e, t, n, r, i, a, o) {
	let s = e.createElement("table"), c = e.createElement("tr");
	c.appendChild(e.createElement("td")).setAttribute("class", "MatrixCorner"), s.appendChild(c), s.lastHeader = c;
	let l = [], u = [], d = function(e, t, n, r) {
		for (; e.firstChild;) e.removeChild(e.firstChild);
		e.setAttribute("style", ""), e.style.textAlign = "center", a.cellFunction ? a.cellFunction(e, t, n, r) : (e.textContent = N(r), e.setAttribute("style", "padding: 0.3em")), delete e.old;
	}, f = function(t) {
		let n = t.toNT();
		if (u[n]) return u[n];
		let r = e.createElement("tr"), i = r.appendChild(e.createElement("td"));
		i.setAttribute("style", "padding: 0.3em;"), i.textContent = N(t), t.termType === "NamedNode" && mr.fetcher.nowOrWhenFetched(t.uri.split("#")[0], void 0, function(e, n, r) {
			e && (i.textContent = N(t));
		});
		for (let n = 0; n < l.length; n++) d(r.appendChild(e.createElement("td")), m(l[n]), t, null);
		r.dataValueNT = n, u[n] = r;
		for (let e = s.lastHeader.nextSibling; e; e = e.nextSibling) if (n > e.dataValueNT && a && a.yDecreasing || n < e.dataValueNT && !(a && a.yDecreasing)) return s.insertBefore(r, e);
		return s.appendChild(r);
	}, p = function(t) {
		let n = t.toNT(), r = null;
		for (let e = 0; e < l.length; e++) {
			if (l[e] === n) return e;
			if (n > l[e] && a.xDecreasing || n < l[e] && !a.xDecreasing) {
				l = l.slice(0, e).concat([n]).concat(l.slice(e)), r = e;
				break;
			}
		}
		r === null && (r = l.length, l.push(n));
		for (let n = s.firstChild; n; n = n.nextSibling) {
			let i = n.dataValueNT, a = e.createElement("td");
			if (a.style.textAlign = "center", n === s.firstChild ? a.textContent = N(t) : d(a, t, m(i), null), r === l.length - 1) n.appendChild(a);
			else {
				let e = n.firstChild;
				for (let t = 0; t < r + 1; t++) e = e.nextSibling;
				n.insertBefore(a, e);
			}
		}
		return r;
	}, h = function() {
		for (let e = 1; e < s.children.length; e++) {
			let t = s.children[e];
			for (let e = 1; e < t.children.length; e++) t.children[e].old = !0;
		}
	}, g = function() {
		let e, t, n = [], r = [];
		if (a.set_y) for (let e = 0; e < a.set_y.length; e++) r[a.set_y[e]] = !0;
		if (a.set_x) for (let e = 0; e < a.set_x.length; e++) n[p(a.set_x[e]) + 1] = !0;
		for (let i = 1; i < s.children.length; i++) {
			e = s.children[i];
			for (let i = 1; i < e.children.length; i++) if ((t = e.children[i]).old) {
				let n = m(e.dataValueNT), r = m(l[i - 1]);
				d(t, r, n, null);
			} else r[e.dataValueNT] = !0, n[i] = !0;
		}
		for (let t = 0; t < s.children.length; t++) if (e = s.children[t], t > 0 && !r[e.dataValueNT]) delete u[e.dataValueNT], s.removeChild(e);
		else for (let t = e.children.length - 1; t > 0; t--) {
			let r = e.children[t];
			n[t] || e.removeChild(r);
		}
		let i = [];
		for (let e = 0; e < l.length; e++) n[e + 1] && i.push(l[e]);
		l = i;
	};
	s.refresh = function() {
		h(), mr.query(t, _, void 0, g);
	};
	let _ = function(e) {
		let t = e[n.toString()], a = e[r.toString()], o = e[i.toString()], s = f(a), c = p(t), l = s.children[c + 1];
		d(l, t, a, o);
	};
	if (a.set_y) for (let e = 0; e < a.set_y.length; e++) f(a.set_y[e]);
	if (a.set_x) for (let e = 0; e < a.set_x.length; e++) p(a.set_x[e]);
	return mr.query(t, _, void 0, o), s;
} }, 
// src/media/media-capture.ts
gr = F.iconBase + "noun_Camera_1618446_000000.svg", _r = F.iconBase + "noun_479395.svg";
function vr(e, t, n, r) {
	let i = e.createElement("div"), a, o, s, c, l = i.appendChild(e.createElement("table")), u = l.appendChild(e.createElement("tr")).appendChild(e.createElement("td"));
	u.setAttribute("colspan", "4");
	let d = l.appendChild(e.createElement("tr"));
	d.appendChild(e.createElement("td")).appendChild(ge(e)).addEventListener("click", (e) => {
		_(), r(null);
	});
	let f = d.appendChild(e.createElement("td")).appendChild(tt(e, _r, "Retake"));
	f.addEventListener("click", (e) => {
		u.removeChild(c), h();
	}), f.style.visibility = "collapse";
	let p = d.appendChild(e.createElement("td")).appendChild(tt(e, F.iconBase + "noun_10636.svg", "Snap"));
	p.addEventListener("click", function() {
		c = e.createElement("canvas"), c.setAttribute("width", M.canvasWidth), c.setAttribute("height", M.canvasHeight), c.setAttribute("style", M.controlStyle), u.appendChild(c), c.getContext("2d").drawImage(s, 0, 0, c.width, c.height), s.parentNode.removeChild(s), c.toBlob((e) => {
			let t = `got blob type ${e.type} size ${e.size}`;
			P(t), a = n(), o = e, m.style.visibility = "visible", f.style.visibility = "visible", p.style.visibility = "collapse";
		}, "image/png");
	}), p.style.visibility = "collapse";
	let m = d.appendChild(e.createElement("td")).appendChild(_e(e));
	m.addEventListener("click", (e) => {
		{
			let e = o, n = a, i = e.type;
			P("Putting " + e.size + " bytes of " + i + " to " + n), t.fetcher.webOperation("PUT", n.uri, {
				data: e,
				contentType: i
			}).then((e) => {
				P("ok saved " + n), _(), r(n);
			}, (e) => {
				_(), alert(e);
			});
		}
	}), m.style.visibility = "collapse";
	function h() {
		if (s = u.appendChild(e.createElement("video")), s.setAttribute("controls", "1"), s.setAttribute("autoplay", "1"), s.setAttribute("style", M.controlStyle), !navigator.mediaDevices) throw Error("navigator.mediaDevices not available");
		navigator.mediaDevices.getUserMedia(g).then((e) => {
			s.srcObject = e, p.style.visibility = "visible", m.style.visibility = "collapse", f.style.visibility = "collapse";
		});
	}
	let g = { video: !0 };
	function _() {
		s && s.srcObject && s.srcObject.getVideoTracks().forEach((e) => e.stop());
	}
	return h(), i;
}
// src/media/index.ts
var yr = {
	cameraCaptureControl: vr,
	cameraButton: function(e, t, n, r) {
		let i = e.createElement("div"), a = tt(e, gr, "Take picture"), o;
		async function s(e) {
			i.removeChild(o), i.appendChild(a), r(e);
		}
		return i.appendChild(a), a.addEventListener("click", (r) => {
			i.removeChild(a), o = vr(e, t, n, s), i.appendChild(o);
		}), i;
	}
}, 
// src/lib/messageArea.js
br = {
	icons: F,
	ns: O,
	rdf: t,
	style: M,
	widgets: nt
};
function xr(e, t, n, r, s) {
	t ||= w.store, r = r.doc();
	let c = br.ns, l = a("http://www.w3.org/2005/01/wf/flow#"), u = a("http://purl.org/dc/terms/");
	s ||= {};
	let d = !!s.newestFirst, f = "white-space: pre-wrap; width: 90%; font-size:100%; border: 0.07em solid #eee; padding: .2em 0.5em; margin: 0.1em 1em 0.1em 1em;", p = e.createElement("div"), m, h, g = w.store.updater, _ = function(t, n) {
		let r = e.createElement("a");
		return n && n.uri && (r.setAttribute("href", n.uri), r.addEventListener("click", br.widgets.openHrefInOutlineMode, !0), r.setAttribute("style", "color: #3B5998; text-decoration: none; ")), r.textContent = t, r;
	}, y = function(t, n) {
		let r = e.createElement("pre");
		return r.setAttribute("style", n || "color: grey"), p.appendChild(r), r.appendChild(e.createTextNode(t)), r;
	}, b = {
		log: function(e) {
			y(e, "color: #111;");
		},
		warn: function(e) {
			y(e, "color: #880;");
		},
		error: function(e) {
			y(e, "color: #800;");
		}
	}, x = function() {
		let a = e.createElement("tr"), s = e.createElement("td"), l = e.createElement("td"), d = e.createElement("td");
		a.appendChild(s), a.appendChild(l), a.appendChild(d), a.AJAR_date = "9999-01-01T00:00:00Z";
		let p = function() {
			m.setAttribute("class", "pendingedit"), m.disabled = !0;
			let s = [], l = /* @__PURE__ */ new Date(), d = "" + l.getTime(), f = i(l), p = t.sym(r.uri + "#Msg" + d);
			s.push(new o(n, c.wf("message"), p, r)), s.push(new o(p, c.sioc("content"), t.literal(m.value), r)), s.push(new o(p, u("created"), f, r)), h && s.push(new o(p, c.foaf("maker"), h, r)), g.update([], s, function(n, r, i) {
				if (!r) a.appendChild(br.widgets.errorMessageBlock(e, "Error writing message: " + i));
				else {
					let e = {
						"?msg": p,
						"?content": t.literal(m.value),
						"?date": f,
						"?creator": h
					};
					D(e, !1), m.value = "", m.setAttribute("class", ""), m.disabled = !1;
				}
			});
		};
		a.appendChild(e.createElement("br"));
		let m, _, v = function() {
			C(s, h, "", null), m = e.createElement("textarea"), l.innerHTML = "", l.appendChild(m), m.rows = 3, m.setAttribute("style", f + "background-color: #eef;"), m.addEventListener("keyup", function(e) {
				e.keyCode === 13 && (e.altKey || p());
			}, !1), d.innerHTML = "", _ = br.widgets.button(e, br.icons.iconBase + "noun_383448.svg", "Send"), _.setAttribute("style", br.style.buttonStyle + "float: right;"), _.addEventListener("click", p, !1), d.appendChild(_);
		};
		return cn({
			div: l,
			dom: e
		}).then((e) => {
			h = e.me, v();
		}), a;
	};
	function S(e) {
		let t = w.store.any(e, br.ns.foaf("nick"));
		return t ? "" + t.value : "" + N(e);
	}
	function C(t, n, r, i) {
		let a = t.appendChild(_(S(n), n));
		n.uri && w.store.fetcher.nowOrWhenFetched(n.doc(), void 0, function(e, t) {
			a.textContent = S(n);
		}), t.appendChild(e.createElement("br")), t.appendChild(_(r, i));
	}
	function T(e, n) {
		let r = {}, i, a;
		for (i = n.firstChild; i; i = i.nextSibling) i.AJAR_subject && (r[i.AJAR_subject.uri] = !0);
		let o = t.each(e, c.wf("message")), s = {};
		for (o.forEach(function(e) {
			s[e.uri] = !0, r[e.uri] || E(e);
		}), i = n.firstChild; i;) a = i.nextSibling, i.AJAR_subject && !s[i.AJAR_subject.uri] && n.removeChild(i), i = a;
	}
	let ee = function(e) {
		let r = t.statementsMatching(e).concat(t.statementsMatching(void 0, void 0, e));
		g.update(r, [], function(e, t, r) {
			t ? T(n, m) : b.error("Cant delete messages:" + r);
		});
	}, E = function(e) {
		let n = {
			"?msg": e,
			"?creator": t.any(e, c.foaf("maker")),
			"?date": t.any(e, u("created")),
			"?content": t.any(e, c.sioc("content"))
		};
		D(n, !0);
	}, D = function(t, n) {
		let r = t["?creator"], i = t["?msg"], a = t["?date"], o = t["?content"], s = a.value, c = e.createElement("tr");
		c.AJAR_date = s, c.AJAR_subject = i;
		let l = !1;
		for (let e = m.firstChild; e; e = e.nextSibling) if (s > e.AJAR_date && d || s < e.AJAR_date && !d) {
			m.insertBefore(c, e), l = !0;
			break;
		}
		l || m.appendChild(c);
		let u = e.createElement("td");
		c.appendChild(u), C(u, r, br.widgets.shortDate(s), i);
		let p = e.createElement("td");
		c.appendChild(p);
		let h = e.createElement("p");
		h.setAttribute("style", f + (n ? "background-color: #e8ffe8;" : "background-color: #white;")), p.appendChild(h), h.textContent = o.value;
		let g = e.createElement("td");
		c.appendChild(g);
		let _ = e.createElement("button");
		g.appendChild(_), _.textContent = "-", c.setAttribute("class", "hoverControl"), _.setAttribute("class", "hoverControlHide"), _.setAttribute("style", "color: red;"), _.addEventListener("click", function(t) {
			g.removeChild(_);
			let n = e.createElement("button");
			n.textContent = "cancel", g.appendChild(n).addEventListener("click", function(e) {
				g.removeChild(r), g.removeChild(n), g.appendChild(_);
			}, !1);
			let r = e.createElement("button");
			r.textContent = "Delete message", g.appendChild(r).addEventListener("click", function(e) {
				g.removeChild(r), g.removeChild(n), ee(i);
			}, !1);
		}, !1);
	};
	m = e.createElement("table"), m.fresh = !1, p.appendChild(m), m.setAttribute("style", "width: 100%;");
	let te = x();
	d ? m.insertBefore(te, m.firstChild) : m.appendChild(te);
	let O;
	if (s.query) O = s.query;
	else {
		O = new v("Messages");
		let e = {};
		[
			"msg",
			"date",
			"creator",
			"content"
		].forEach(function(t) {
			O.vars.push(e[t] = oe(t));
		}), O.pat.add(n, l("message"), e.msg), O.pat.add(e.msg, c.dct("created"), e.date), O.pat.add(e.msg, c.foaf("maker"), e.creator), O.pat.add(e.msg, c.sioc("content"), e.content);
	}
	return t.query(O, D, void 0, function() {
		m.fresh = !0;
	}), p.refresh = function() {
		T(n, m);
	}, p;
}
// src/chat/dateFolder.js
async function Sr(e) {
	return await A.fetcher.load(e), !(A.statementsMatching(null, O.dct("created"), null, e).length > 0);
}
var Cr = class {
	constructor(e, t, n) {
		this.root = e, this.rootFolder = e.dir(), this.leafFileName = t || "index.ttl", this.membershipProperty = n || O.wf("leafObject");
	}
	leafDocumentFromDate(e) {
		let t = e.toISOString().split("T")[0].replace(/-/g, "/");
		return t = this.root.dir().uri + t + "/" + this.leafFileName, A.sym(t);
	}
	dateFromLeafDocument(e) {
		let t = this.rootFolder.uri.length, n = e.uri.slice(t, t + 10).replace(/\//g, "-");
		return new Date(n);
	}
	async loadPrevious(e, t) {
		async function n(e, r) {
			function i(n) {
				return !(t ? n.uri >= e.uri : n.uri <= e.uri);
			}
			function a(e) {
				let t = e.uri.slice(0, -1).split("/").slice(-1)[0];
				return "0123456789".includes(t[0]);
			}
			function o(e) {
				return (e = e.filter(a)).sort(), t || e.reverse(), e.pop();
			}
			let s = e.dir();
			try {
				await A.fetcher.load(s);
				let e = A.each(s, O.ldp("contains"));
				e = e.filter(i);
				let t = o(e);
				if (t) return t;
			} catch (e) {
				if (e.response && e.response.status && e.response.status === 404) P("Error 404 for chat parent file " + s);
				else throw P("*** Error NON 404 for chat parent file " + s), Error(`*** ${e.message} for chat folder ${s}`);
			}
			if (r === 0) return null;
			let c = await n(s, r - 1);
			return c ? (await A.fetcher.load(c), o(A.each(c, O.ldp("contains")))) : null;
		}
		let r = this.leafDocumentFromDate(e).dir();
		for (;;) {
			let t = await n(r, 3);
			if (t) {
				let n = A.sym(t.uri + this.leafFileName), i = this.dateFromLeafDocument(n);
				if (await Sr(n)) e = i, r = this.leafDocumentFromDate(e).dir();
				else return i;
			} else return null;
		}
	}
	async firstLeaf(e) {
		let t = D(), n = new y(t);
		async function r(r) {
			delete n.requested[r.uri], await n.load(r, { force: !0 });
			let i = t.each(r, O.ldp("contains"));
			if ((i = i.filter(function(e) {
				let t = e.uri.slice(0, -1).split("/").slice(-1)[0];
				return "0123456789".includes(t[0]);
			})).length === 0) throw Error(" @@@  No children to         parent2 " + r);
			return i.sort(), e && i.reverse(), i[0];
		}
		let i = await r(await r(await r(this.root.dir()))), a = E(i.uri + "chat.ttl");
		await n.load(a);
		let o = t.each(this.root, this.membershipProperty, null, a);
		if (o.length === 0) {
			let e = "  INCONSISTENCY -- no chat leafObject in file " + a;
			throw de(e), Error(e);
		}
		let s = o.map((e) => [t.any(e, O.dct("created")), e]);
		return s.sort(), e && s.reverse(), s[0][1];
	}
};
// node_modules/@noble/hashes/utils.js
function wr(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var Tr = (e) => e ? `"${e}" ` : "";
function Er(e, t = "") {
	if (typeof e != "number") throw TypeError(Tr(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(Tr(t) + "expected integer >= 0, got " + e);
	return e;
}
function ei(e, t = "") {
	if (typeof e != "boolean") throw TypeError(Tr(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function ti(e, t, n = "") {
	if (wr(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && Er(t, "length");
	let r = wr(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = Tr(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
function ni(e, t = !0) {
	if (t !== !0 && t !== !1) throw TypeError("\"checkFinished\" expected boolean, got type=" + typeof t);
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function ri(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var ii = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", ai = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function oi(e) {
	if (ti(e), ii) return e.toHex();
	let t = [], n = "";
	for (let r of e) t.push(ai[r]), t.length === 4096 && (n += t.join(""), t.length = 0);
	return n + t.join("");
}
function si(e) {
	return e >= 48 && e <= 57 ? e - 48 : e >= 65 && e <= 70 ? e - 55 : e >= 97 && e <= 102 ? e - 87 : void 0;
}
function ci(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	if (ii) try {
		return Uint8Array.fromHex(e);
	} catch (e) {
		throw e instanceof SyntaxError ? RangeError(e.message) : e;
	}
	let t = e.length, n = t / 2;
	if (t % 2) throw RangeError("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = si(e.charCodeAt(i)), a = si(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw RangeError("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function li(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		ti(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function ui(e, t, n, r = !1) {
	let i = Uint8Array.prototype, a = Object.getPrototypeOf, o = ArrayBuffer.isView, s = Object.prototype.hasOwnProperty, c = Object.getOwnPropertyDescriptor(a(i), Symbol.toStringTag).get;
	return Object.freeze(Object.assign((l, u) => r && u !== void 0 || !o(l) || a(l) !== i || c.call(l) !== "Uint8Array" || s.call(l, "length") || s.call(l, "buffer") || s.call(l, "byteOffset") || s.call(l, "byteLength") || l.length > t ? e(l, u) : n(l, l.length), e));
}
function di(e = 32) {
	Er(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
// node_modules/@noble/hashes/_md.js
var fi = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		Er(e, "blockLen"), Er(t, "outputLen"), Er(n, "padOffset"), ei(r, "isLE"), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = ri(this.buffer);
	}
	update(e) {
		ni(this), ti(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				if (i - o < 2 * r && e.byteLength - o >= r) {
					n.set(i === r ? e : e.subarray(o, o + r)), this.process(t, 0), n.fill(0), o += r, a = !0;
					continue;
				}
				let s = ri(e);
				for (; r <= i - o; o += r) this.process(s, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		ni(this), function(e, t) {
			ti(e, void 0, "output");
			let n = t.outputLen;
			if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
		}(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), function(e, t, n, r) {
			let i = n / 2 ** 32 | 0, a = n >>> 0;
			e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
		}(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = this.outputLen, s = o / 4, c = this.get();
		if (o % 4 || s > c.length) throw Error("invalid outputLen");
		for (let t = 0, n = 0; t < s; t++, n += 4) {
			let r = c[t];
			i ? (e[n] = r, e[n + 1] = r >>> 8, e[n + 2] = r >>> 16, e[n + 3] = r >>> 24) : (e[n] = r >>> 24, e[n + 1] = r >>> 16, e[n + 2] = r >>> 8, e[n + 3] = r);
		}
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
};
function pi(e, t, n) {
	let r = 0;
	for (let n = 2, i = 0; i < e.length; n++) {
		let a = 2;
		for (; n % a;) a++;
		if (a === n) {
			let a = t(n) % 1 * 2 ** 32 | 0;
			e[i++] = a, r = (r << 5) - r + a | 0;
		}
	}
	if (r !== n) throw Error("invalid SHA2 constants");
	return e;
}
var mi = /* @__PURE__ */ pi(/* @__PURE__ */ new Uint32Array(8), Math.sqrt, -0x5a65adff), 
// node_modules/@noble/hashes/sha2.js
hi = /* @__PURE__ */ pi(/* @__PURE__ */ new Int32Array(64), Math.cbrt, -366505483), gi = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), _i = !1;
function vi(e, t, n) {
	e[t] = n >>> 24, e[t + 1] = n >>> 16, e[t + 2] = n >>> 8, e[t + 3] = n;
}
var yi = /* @__PURE__ */ new Int32Array(8);
function bi(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = e[4], s = e[5], c = e[6], l = e[7], u = 0, d = 0;
	for (let e = 0; e < 64; e += 2) {
		let f = e & 15, p = t[f];
		if (e >= 16) {
			let e = t[f + 1 & 15], n = t[f + 14 & 15];
			p = (p + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[f + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[f] = p;
		}
		u = ((l + hi[e] | 0) + p | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		let m = e + 1 & 15, h = t[m];
		if (e >= 16) {
			let e = t[m + 1 & 15], n = t[m + 14 & 15];
			h = (h + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[m + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[m] = h;
		}
		u = ((l + hi[e + 1] | 0) + h | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
	}
	e[0] = n + e[0] | 0, e[1] = r + e[1] | 0, e[2] = i + e[2] | 0, e[3] = a + e[3] | 0, e[4] = o + e[4] | 0, e[5] = s + e[5] | 0, e[6] = c + e[6] | 0, e[7] = l + e[7] | 0;
}
function xi(e, t, n, r, i, a) {
	a.set(n);
	for (let n = 0;; n += 64) {
		let r = Math.min(64, Math.max(0, t - n)), o = 0;
		for (; o + 4 <= r; o += 4) {
			let t = n + o;
			i[o >>> 2] = e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
		}
		for (let e = o >>> 2; e < 16; e++) i[e] = 0;
		let s = 0, c = 24;
		for (; o < r; o++, c -= 8) s |= e[n + o] << c;
		t >= n && r < 64 && (i[o >>> 2] = s | 128 << c);
		let l = t - n < 56;
		if (l && (i[15] = t * 8), bi(a, i), l) break;
	}
	let o = new Uint8Array(r);
	for (let e = 0; e < r; e += 4) vi(o, e, a[e >>> 2]);
	return o;
}
var Si = class extends fi {
	S;
	constructor(e, t) {
		super(64, e, 8, !1);
		let n = /* @__PURE__ */ new Int32Array(8);
		n.set(t), this.S = n;
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) gi[n] = e.getInt32(t, !1);
		bi(this.S, gi);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) gi[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0);
		for (let e = 0; e < 8; e++) this.S[e] = 0;
	}
}, Ci = class extends Si {
	constructor() {
		super(32, mi);
	}
}, wi = /* @__PURE__ */ function(e, t) {
	let n = e.outputLen;
	return ui(e, 119, (e, r) => function(e, t, n, r) {
		let i = !_i, a = i ? gi : /* @__PURE__ */ new Int32Array(16), o = i ? yi : /* @__PURE__ */ new Int32Array(8);
		i && (_i = !0);
		try {
			return xi(e, t, n, r, a, o);
		} finally {
			for (let e = 0; e < 16; e++) a[e] = 0;
			for (let e = 0; e < 8; e++) o[e] = 0;
			i && (_i = !1);
		}
	}(e, r, t, n));
}(/* @__PURE__ */ function(e, t) {
	return function(e, t, n) {
		let r = t(void 0);
		return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.canXOF = r.canXOF, e.create = (e) => t(e), n && Object.assign(e, n), Object.freeze(e);
	}((t, n) => {
		let r = e(n);
		try {
			return r.update(t).digest();
		} catch (e) {
			throw r.destroy(), e;
		}
	}, e, t);
}(() => new Ci(), { oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	1
]) }), mi);
// node_modules/@noble/curves/utils.js
function Ti(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
var Ei = (e, t, n) => ti(e, t, n), ea = Er;
function ta(e, t = "object") {
	if (typeof e != "object" || !e || Array.isArray(e) || ArrayBuffer.isView(e) || Object.prototype.toString.call(e) !== "[object Object]") throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
	return e;
}
var na = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
function ra(e, t) {
	if (na(e, t)) return e[t];
	if (t in e) {
		for (let n = Object.getPrototypeOf(e); n !== null; n = Object.getPrototypeOf(n)) if (na(n, t)) {
			if (n === Object.prototype) return;
			throw TypeError(`param "${String(t)}" is invalid: expected own property`);
		}
	}
}
function ia(e, t) {
	if (typeof e != "function") throw TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);
	return e;
}
var aa = oi, oa = (...e) => li(...e), sa = wr, ca = (e) => di(e), la = /* @__PURE__ */ BigInt(0), ua = /* @__PURE__ */ BigInt(1), da = (e) => e ? `"${e}" ` : "";
function fa(e, t = "") {
	if (typeof e != "boolean") throw TypeError(da(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function pa(e, t = "") {
	if (typeof e != "number") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected number, got type=" + typeof e);
	}
	if (!Number.isSafeInteger(e)) {
		let n = t && `"${t}" `;
		throw RangeError(n + "expected safe integer, got " + e);
	}
}
function ma(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	return e === "" ? la : BigInt("0x" + e);
}
function ha(e) {
	return ma(oi(e));
}
function ga(e) {
	return ma(oi(ya(ti(e)).reverse()));
}
function _a(e, t) {
	if (Er(t), t === 0) throw Error("zero output length is invalid");
	e = function(e) {
		if (typeof e == "bigint") {
			if (!ba(e)) throw RangeError("positive bigint expected, got " + e);
		} else ea(e);
		return e;
	}(e);
	let n = t * 2, r = e.toString(16);
	if (r.length > n) throw RangeError("number is too large");
	return ci(r.padStart(n, "0"));
}
function va(e, t) {
	return _a(e, t).reverse();
}
function ya(e) {
	return Uint8Array.from(Ei(e));
}
function ba(e) {
	return typeof e == "bigint" && la <= e;
}
function xa(e, t, n) {
	return ba(e) && ba(t) && ba(n) && t <= e && e < n;
}
function Sa(e) {
	if (e < la) throw Error("expected non-negative bigint, got " + e);
	return e === la ? 0 : e.toString(2).length;
}
var Ca = (e) => (ea(e, "n"), (ua << BigInt(e)) - ua);
function wa(e, t = {}, n = {}, r = "object") {
	ta(e, r), ta(t, "fields"), ta(n, "optFields");
	let i = (t, n) => Object.entries(t).forEach(([t, i]) => function(t, n, i) {
		let a = r === "object" ? `param "${String(t)}"` : `"${r}.${String(t)}"`, o;
		if (!i && n === "function") o = e[t];
		else try {
			o = ra(e, t);
		} catch {
			throw TypeError(`${a} is invalid: expected own property`);
		}
		if (i && o === void 0) return;
		let s = typeof o;
		if (s !== n || o === null) throw TypeError(`${a} is invalid: expected ${n}, got ${s}`);
	}(t, i, n));
	i(t, !1), i(n, !0);
}
// node_modules/@noble/curves/abstract/modular.js
var Ta = /* @__PURE__ */ BigInt(0), L = /* @__PURE__ */ BigInt(1), Ea = /* @__PURE__ */ BigInt(2), eo = /* @__PURE__ */ BigInt(3), to = /* @__PURE__ */ BigInt(4), no = /* @__PURE__ */ BigInt(5), ro = /* @__PURE__ */ BigInt(7), io = /* @__PURE__ */ BigInt(8), ao = /* @__PURE__ */ BigInt(9), oo = /* @__PURE__ */ BigInt(15), so = /* @__PURE__ */ BigInt(16), co = /* @__PURE__ */ BigInt("0x10000000000000000");
function lo(e, t) {
	if (t <= Ta) throw Error("mod: expected positive modulus, got " + t);
	let n = e % t;
	return n >= Ta ? n : t + n;
}
function uo(e, t, n) {
	if (n <= L) throw Error("pow2: expected modulus > 1, got " + n);
	if (t < Ta) throw Error("pow2: expected non-negative exponent, got " + t);
	let r = e;
	for (; t-- > Ta;) r *= r, r %= n;
	return r;
}
function fo(e, t) {
	if (e === Ta) throw Error("invert: expected non-zero number");
	if (t <= L) throw Error("invert: expected modulus > 1, got " + t);
	let n = lo(e, t), r = t, i = Ta, a = L;
	for (; n !== Ta;) {
		let e = r / n, t = r - n * e, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== L) throw Error("invert: does not exist");
	return lo(i, t);
}
function po(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function mo(e, t) {
	if ((e & L) === Ta) throw Error(t + ": expected odd modulus, got " + e);
}
function ho(e, t) {
	let n = (e.ORDER + L) / to, r = e.pow(t, n);
	return po(e, r, t), r;
}
function go(e, t) {
	let n = (e.ORDER - no) / io, r = e.mul(t, Ea), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, Ea), i), s = e.mul(a, e.sub(o, e.ONE));
	return po(e, s, t), s;
}
function _o(e) {
	if (e < eo) throw Error("sqrt is not defined for small field");
	mo(e, "tonelliShanks");
	let t = e - L, n = 0;
	for (; t % Ea === Ta;) t /= Ea, n++;
	let r = Ea, i = wo(e);
	for (; xo(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return ho;
	let a = i.pow(r, t), o = (t + L) / Ea;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (xo(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) throw Error("Cannot find square root: probably non-prime P");
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = L << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
var vo = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function yo(e) {
	if (ta(e, "field"), typeof e.ORDER != "bigint") throw TypeError("param \"ORDER\" is invalid: expected bigint, got " + typeof e.ORDER);
	pa(e.BYTES, "BYTES"), pa(e.BITS, "BITS");
	for (let t of vo) ia(e[t], "field." + t);
	if (e.BYTES < 1 || e.BITS < 1) throw Error("invalid field: expected BYTES/BITS > 0");
	if (e.ORDER <= L) throw Error("invalid field: expected ORDER > 1, got " + e.ORDER);
	return e;
}
function bo(e, t, n = !1) {
	yo(e), Ti(t, "nums"), fa(n, "passZero");
	let r = e, i = Array(t.length).fill(n ? r.ZERO : void 0), a = t.reduce((e, t, n) => r.is0(t) ? e : (i[n] = e, r.mul(e, t)), r.ONE), o = r.inv(a);
	return t.reduceRight((e, t, n) => r.is0(t) ? e : (i[n] = r.mul(e, i[n]), r.mul(e, t)), o), i;
}
function xo(e, t) {
	yo(e), mo(e.ORDER, "FpLegendre");
	let n = (e.ORDER - L) / Ea, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
var So = /* @__PURE__ */ new WeakMap(), Co = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = Ta;
	ONE = L;
	_lengths;
	_mod;
	constructor(e, t = {}) {
		if (e <= L) throw Error("invalid field: expected ORDER > 1, got " + e);
		let n;
		this.isLE = !1, wa(t, {}, {
			BITS: "number",
			sqrt: "function",
			isLE: "boolean",
			allowedLengths: "object",
			modFromBytes: "boolean"
		});
		let r = ra(t, "BITS"), i = ra(t, "sqrt"), a = ra(t, "isLE"), o = ra(t, "allowedLengths"), s = ra(t, "modFromBytes");
		typeof r == "number" && (n = r), typeof i == "function" && Object.defineProperty(this, "sqrt", {
			value: i,
			enumerable: !0
		}), typeof a == "boolean" && (this.isLE = a), o && (this._lengths = Object.freeze(o.slice())), typeof s == "boolean" && (this._mod = s);
		let { nBitLength: c, nByteLength: l } = function(e, t) {
			if (t !== void 0 && ea(t), e <= Ta) throw Error("invalid n length: expected positive n, got " + e);
			if (t !== void 0 && t < 1) throw Error("invalid n length: expected positive bit length, got " + t);
			let n = Sa(e);
			if (t !== void 0 && t < n) throw Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${n})`);
			let r = t === void 0 ? n : t;
			return {
				nBitLength: r,
				nByteLength: Math.ceil(r / 8)
			};
		}(e, n);
		if (l > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = c, this.BYTES = l, Object.freeze(this);
	}
	create(e) {
		return lo(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw TypeError("invalid field element: expected bigint, got " + typeof e);
		return Ta <= e && e < this.ORDER;
	}
	is0(e) {
		return e === Ta;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & L) === L;
	}
	neg(e) {
		return lo(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return lo(e * e, this.ORDER);
	}
	add(e, t) {
		return lo(e + t, this.ORDER);
	}
	sub(e, t) {
		return lo(e - t, this.ORDER);
	}
	mul(e, t) {
		return lo(e * t, this.ORDER);
	}
	pow(e, t) {
		return function(e, t, n) {
			if (n <= L) throw Error("pow: expected modulus > 1, got " + n);
			if (typeof t != "bigint") throw TypeError("invalid exponent: expected bigint, got " + typeof t);
			if (t < Ta) throw Error("invalid exponent, negatives unsupported");
			if (t === Ta) return L;
			if (t === L) return e;
			let r = e % n;
			if (r < Ta && (r += n), t < co) {
				let e = L;
				for (; t > Ta;) t & L && (e = e * r % n), r = r * r % n, t >>= L;
				return e;
			}
			let i = [];
			for (; t > Ta;) i.push(Number(t & oo)), t >>= to;
			let a = Array(16);
			a[0] = L, a[1] = r;
			for (let e = 2; e < 16; e++) a[e] = a[e - 1] * r % n;
			let o = a[i[i.length - 1]];
			for (let e = i.length - 2; e >= 0; e--) {
				o = o * o % n, o = o * o % n, o = o * o % n, o = o * o % n;
				let t = i[e];
				t !== 0 && (o = o * a[t] % n);
			}
			return o;
		}(e, t, this.ORDER);
	}
	div(e, t) {
		return lo(e * fo(t, this.ORDER), this.ORDER);
	}
	sqrN(e) {
		return e * e;
	}
	addN(e, t) {
		return e + t;
	}
	subN(e, t) {
		return e - t;
	}
	mulN(e, t) {
		return e * t;
	}
	inv(e) {
		return fo(e, this.ORDER);
	}
	sqrt(e) {
		var t;
		let n = So.get(this);
		return n || So.set(this, n = (t = this.ORDER, mo(t, "Fp.sqrt"), t % to === eo ? ho : t % io === no ? go : t % so === ao ? function(e) {
			let t = wo(e), n = _o(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ro) / so;
			return ((e, t) => {
				let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
				n = e.cmov(n, s, u), s = e.cmov(l, c, d);
				let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
				return po(e, p, t), p;
			});
		}(t) : _o(t))), n(this, e);
	}
	toBytes(e) {
		return this.isLE ? va(e, this.BYTES) : _a(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		Ei(e), fa(t, "skipValidation");
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (e.length < 1 || !n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? ga(e) : ha(e);
		if (o && (s = lo(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return bo(this, e, !0);
	}
	cmov(e, t, n) {
		return fa(n, "condition"), n ? t : e;
	}
};
function wo(e, t = {}) {
	return Object.freeze(Co.prototype), new Co(e, t);
}
function To(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	if (e <= L) throw Error("field order must be greater than 1");
	let t = Sa(e - L);
	return Math.ceil(t / 8);
}
function Eo(e, t, n = !1) {
	Ei(e), fa(n, "isLE");
	let r = e.length, i = To(t), a = Math.max(function(e) {
		let t = To(e);
		return t + Math.ceil(t / 2);
	}(t), 16);
	if (r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = lo(n ? ga(e) : ha(e), t - L) + L;
	return n ? va(o, i) : _a(o, i);
}
// node_modules/@noble/curves/abstract/curve.js
var es = /* @__PURE__ */ BigInt(0), ts = /* @__PURE__ */ BigInt(1), ns = /* @__PURE__ */ BigInt(4), rs = 16, is = 128, as = 5, os = 2 ** 31;
function ss(e) {
	if (typeof e != "function") throw TypeError("\"Point\" expected constructor, got type=" + typeof e);
	ia(e.fromAffine, "Point.fromAffine"), ia(e.fromBytes, "Point.fromBytes"), ia(e.fromHex, "Point.fromHex"), ta(e.BASE, "Point.BASE"), ta(e.ZERO, "Point.ZERO"), yo(e.Fp), yo(e.Fn);
}
function cs(e, t, n = 1) {
	if (ea(e, "windowSize"), e < n || e > t) throw RangeError("invalid window size, expected [" + n + ".." + t + "], got W=" + e);
}
function ls(e, t) {
	Ti(e, "points"), e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
var us = /* @__PURE__ */ new WeakMap();
function ds(e) {
	return us.get(e) || 1;
}
var fs = class {
	Point;
	BASE;
	ZERO;
	randomBytes;
	wnafPrecomputes = /* @__PURE__ */ new WeakMap();
	baseCanBeBlinded;
	bits;
	constructor(e, t) {
		ss(e), this.randomBytes = function(e, t) {
			if (e !== void 0) {
				ia(e, "randomBytes");
				try {
					let n = e(t);
					if (!sa(n) || n.length !== t) return;
				} catch {
					return;
				}
				return e;
			}
		}(t, rs), this.Point = e, this.BASE = e.BASE, this.ZERO = e.ZERO, this.bits = e.Fn.BITS;
	}
	buildWnafTable(e, t, n) {
		let r = Math.ceil(n / t) + 1, i = 2 ** (t - 1), a = [], o = e;
		for (let e = 0; e < r; e++) {
			let e = o;
			for (let t = 0; t < i; t++) a.push(e), e = e.add(o);
			o = a[a.length - 1].double();
		}
		return {
			W: t,
			bits: n,
			windows: r,
			comp: a
		};
	}
	wnafCachedCT(e, t) {
		let { W: n, windows: r, comp: i } = e, a = 2 ** (n - 1), o = function(e, t, n) {
			let r = 2 ** t, i = r / 2, a = BigInt(r - 1), o = BigInt(t), s = [];
			for (let t = 0; t < n; t++) {
				let t = Number(e & a);
				e >>= o, t > i && (t -= r, e += ts), s.push(t);
			}
			if (e !== es) throw Error("invalid wnaf");
			return s;
		}(t, n, r), s = this.ZERO, c = this.BASE;
		for (let e = 0; e < r; e++) {
			let t = o[e], n = e * a, r = Math.abs(t) - 1, l = i[n];
			for (let e = 1; e < a; e++) l = e === r ? i[n + e] : l;
			let u = l.negate();
			t === 0 ? c = c.add(i[n]) : s = s.add(t < 0 ? u : l);
		}
		return {
			p: s,
			f: c
		};
	}
	getWnafPrecomputes(e, t, n, r) {
		let i = this.wnafPrecomputes.get(t), a = i?.find((t) => t.W === e && t.bits === n);
		return a || (a = this.buildWnafTable(t, e, n), typeof r == "function" && (a = {
			...a,
			comp: r(a.comp)
		}), i || (i = [], this.wnafPrecomputes.set(t, i)), i.push(a)), a;
	}
	assertPoint(e) {
		if (!(e instanceof this.Point)) throw TypeError("\"point\" expected Point instance, got type=" + typeof e);
	}
	validateMulInput(e, t) {
		if (this.assertPoint(e), !xa(t, ts, this.Point.Fn.ORDER)) throw Error("invalid scalar");
	}
	runCT(e, t, n, r) {
		let i = ds(e);
		return i === 1 ? this.fixedWindowCT(e, t, n) : this.wnafCachedCT(this.getWnafPrecomputes(i, e, n, r), t);
	}
	mulCT(e, t, n) {
		return this.validateMulInput(e, t), this.runCT(e, t, this.bits, n);
	}
	mulCTBlinded(e, t, n) {
		if (this.validateMulInput(e, t), this.randomBytes === void 0) throw Error("randomBytes is required for scalar blinding");
		let r = this.Point.Fn.BITS + is, i = this.randomBytes(rs);
		if (!sa(i) || i.length !== rs) throw Error("randomBytes returned invalid byte array");
		i[0] = i[0] & 63 | 128;
		let a = t + ha(i) * this.Point.Fn.ORDER;
		return this.runCT(e, a, r, n);
	}
	fixedWindowCT(e, t, n) {
		let r = as, i = Ca(r), a = Array(32);
		a[0] = this.ZERO;
		for (let t = 1; t < 32; t++) a[t] = a[t - 1].add(e);
		let o = Math.ceil(n / r), s = this.ZERO;
		for (let e = o - 1; e >= 0; e--) {
			if (e !== o - 1) for (let e = 0; e < r; e++) s = s.double();
			let n = Number(t >> BigInt(e * r) & i), c = a[0];
			for (let e = 1; e < 32; e++) c = e === n ? a[e] : c;
			s = s.add(c);
		}
		return {
			p: s,
			f: s
		};
	}
	shouldBlind(e, t) {
		return this.randomBytes === void 0 ? !1 : t === ts || e === this.BASE && (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
	}
	mulSecret(e, t, n, r) {
		return this.shouldBlind(e, n) ? this.mulCTBlinded(e, t, r) : this.mulCT(e, t, r);
	}
	mulUnsafe(e, t, n) {
		if (this.assertPoint(e), !ba(t)) throw Error("invalid scalar");
		let r = ds(e);
		if (r === 1 || t >= this.Point.Fn.ORDER) return ps(this.Point, [e], [t], !0);
		let i = this.getWnafPrecomputes(r, e, this.bits, n);
		return this.wnafCachedCT(i, t).p;
	}
	setWindowSize(e, t) {
		this.assertPoint(e), cs(t, this.bits), function(e, t) {
			let n = e * (4 * t + 128);
			if (n > os) throw RangeError("invalid window size: table would need ~" + Math.ceil(n / 2 ** 20) + " MiB, max " + os / 2 ** 20 + " MiB");
		}((Math.ceil((this.bits + is) / t) + 1) * 2 ** (t - 1), this.Point.Fp.BYTES), us.set(e, t), this.wnafPrecomputes.delete(e);
	}
	hasWindowSize(e) {
		return ds(e) !== 1;
	}
};
function ps(e, t, n, r = !1) {
	if (ss(e), ls(t, e), fa(r, "allowOversized"), function(e, t, n) {
		if (!Array.isArray(e)) throw Error("array of scalars expected");
		e.forEach((e, r) => {
			if (!(n === void 0 ? t.isValid(e) : ba(e) && e < n)) throw Error("invalid scalar at index " + r);
		});
	}(n, e.Fn, r ? e.Fn.ORDER ** ns : void 0), t.length !== n.length) throw Error("arrays of points and scalars must have equal length");
	let i = t.map((e) => function(e, t) {
		let n = e.double(), r = [e];
		for (let e = 1; e < t; e++) r.push(r[e - 1].add(n));
		return r;
	}(e, 4)), a = n.map((e) => function(e, t) {
		let n = BigInt(15), r = [];
		for (; e > es;) {
			let t = 0;
			e & ts && ((t = Number(e & n)) >= 8 && (t -= 16), e -= BigInt(t)), r.push(t), e >>= ts;
		}
		return r;
	}(e, 4));
	return function(e, t, n) {
		let r = 0;
		for (let e of n) r = Math.max(r, e.length);
		let i = e;
		for (let e = r - 1; e >= 0; e--) {
			e !== r - 1 && (i = i.double());
			for (let r = 0; r < n.length; r++) {
				let a = n[r][e];
				if (a) {
					let e = t[r][Math.abs(a) - 1 >> 1];
					i = i.add(a < 0 ? e.negate() : e);
				}
			}
		}
		return i;
	}(e.ZERO, i, a);
}
function ms(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return yo(t), t;
	}
	return wo(e, { isLE: n });
}
function hs(e, t, n = {}, r) {
	if (e !== "weierstrass" && e !== "edwards") throw Error("expected curve type \"weierstrass\" or \"edwards\"");
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	wa(n);
	let i = e === "weierstrass" ? "b" : "d", a = {};
	for (let e of [
		"p",
		"n",
		"h",
		"Gx",
		"Gy",
		"a",
		i
	]) {
		let n = ra(t, e);
		n !== void 0 && (a[e] = n);
	}
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let t = a[e];
		if (!(ba(t) && t !== es)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let o = ms(a.p, ra(n, "Fp"), r), s = ms(a.n, ra(n, "Fn"), r);
	for (let e of [
		"Gx",
		"Gy",
		"a",
		i
	]) if (!o.isValid(a[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze({
		...t,
		...a
	}), {
		CURVE: t,
		Fp: o,
		Fn: s
	};
}
// node_modules/@noble/curves/abstract/weierstrass.js
var gs = (e, t) => (e + (e >= 0 ? t : -t) / ys) / t, _s = /* @__PURE__ */ BigInt(0), vs = /* @__PURE__ */ BigInt(1), ys = /* @__PURE__ */ BigInt(2), bs = /* @__PURE__ */ BigInt(3), xs = /* @__PURE__ */ BigInt(4), 
// node_modules/@noble/curves/secp256k1.js
Ss = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Cs = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, ws = /* @__PURE__ */ BigInt(0), Ts = /* @__PURE__ */ BigInt(2), Es = /* @__PURE__ */ wo(Ss.p, { sqrt: function(e) {
	let t = Ss.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = uo(uo(uo(u, n, t) * u % t, n, t) * u % t, Ts, t) * l % t, f = uo(d, i, t) * d % t, p = uo(f, a, t) * f % t, m = uo(p, s, t) * p % t, h = uo(uo(uo(uo(uo(uo(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, Ts, t);
	if (!Es.eql(Es.sqr(h), e)) throw Error("Cannot find square root");
	return h;
} }), ec = /* @__PURE__ */ function(e, t = {}) {
	let n = hs("weierstrass", e, t), r = n.Fp, i = n.Fn, a = n.CURVE, { h: o, n: s } = a;
	wa(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		randomBytes: "function"
	});
	let c = ra(t, "endo"), l = ra(t, "allowInfinityPoint"), u = ra(t, "clearCofactor"), d = ra(t, "isTorsionFree"), f = ra(t, "fromBytes"), p = ra(t, "toBytes"), m = ra(t, "randomBytes") ?? ca, h;
	if (c) {
		let e = ra(c, "beta"), t = ra(c, "basises");
		if (!r.is0(a.a) || typeof e != "bigint" || !Array.isArray(t)) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
		h = {
			beta: e,
			basises: t.map((e) => [...e])
		};
	}
	let g = {
		secretKey: i.BYTES,
		publicKey: 1 + r.BYTES,
		publicKeyUncompressed: 1 + 2 * r.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * i.BYTES
	};
	function _() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let v = p === void 0 ? function(e, t, n) {
		if (t.is0()) {
			if (!l) throw RangeError("bad point: ZERO");
			return Uint8Array.of(0);
		}
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return fa(n, "isCompressed"), n ? (_(), oa(function(e) {
			return Uint8Array.of(e ? 2 : 3);
		}(!r.isOdd(a)), o)) : oa(Uint8Array.of(4), o, r.toBytes(a));
	} : p, y = f === void 0 ? function(e) {
		Ei(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = g, i = e.length, a = e[0], o = e.subarray(1);
		if (l && i === 1 && a === 0) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw RangeError("bad point: is not on curve, wrong x");
			let t = w(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw RangeError("bad point: is not on curve, sqrt error" + t);
			}
			if (r.is0(n)) throw RangeError("bad point: y=0");
			_();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!T(t, n)) throw RangeError("bad point: is not on curve");
			if (r.is0(n)) throw RangeError("bad point: y=0");
			return {
				x: t,
				y: n
			};
		}
		throw RangeError(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	} : f, b = r.mul(a.b, bs), x = r.is0(a.a) ? (e) => r.ZERO : (e) => r.mul(a.a, e), S = r.eql(a.a, r.neg(r.mul(r.ONE, bs))), C = a.b;
	function w(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function T(e, t) {
		let n = r.sqr(t), i = w(e);
		return r.eql(n, i);
	}
	if (!T(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let ee = r.mul(r.pow(a.a, bs), xs), E = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(ee, E))) throw Error("bad curve params: a or b");
	function D(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw RangeError(`bad point coordinate ${e}`);
		return typeof t == "object" && t ? r.create(t) : t;
	}
	function te(e) {
		if (!(e instanceof k)) throw Error("Weierstrass Point expected");
	}
	function O(e, t, n, a) {
		if (!i.isValid(a)) throw RangeError("invalid scalar: out of range");
		if (h) {
			let { k1neg: o, k1: s, k2neg: c, k2: l } = function(e) {
				if (!h || !h.basises) throw Error("no endo");
				return function(e, t, n) {
					{
						let t = _s;
						if (!xa(e, t, n)) throw RangeError("expected valid scalar: " + t + " <= n < " + n + ", got " + e);
					}
					let [[r, i], [a, o]] = t, s = gs(o * e, n), c = gs(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < _s, f = u < _s;
					d && (l = -l), f && (u = -u);
					let p = Ca(Math.ceil(Sa(n) / 2)) + vs;
					if (l < _s || l >= p || u < _s || u >= p) throw Error("splitScalar (endomorphism): failed for k");
					return {
						k1neg: d,
						k1: l,
						k2neg: f,
						k2: u
					};
				}(e, h.basises, i.ORDER);
			}(a), u = new k(r.mul(n.X, h.beta), n.Y, n.Z);
			e.push(o ? n.negate() : n, c ? u.negate() : u), t.push(s, l);
		} else e.push(n), t.push(a);
	}
	let ne = /* @__PURE__ */ new WeakSet();
	class k {
		static BASE = new k(a.Gx, a.Gy, r.ONE);
		static ZERO = new k(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = D("x", e), this.Y = D("y", t, !0), this.Z = D("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof k) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? k.ZERO : new k(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = k.fromAffine(y(Ei(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return k.fromBytes(((e) => ci(e))(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 6, t = !0) {
			return fa(t, "isLazy"), j.setWindowSize(this, e), t || this.multiply(bs), this;
		}
		assertValidity() {
			let e = this;
			if (e.is0()) {
				if (l && r.is0(e.X) && r.is0(e.Z)) return;
				throw RangeError("bad point: ZERO");
			}
			if (ne.has(e)) return;
			let { X: t, Y: n, Z: i } = e, o = r.sqr(i), s = r.mul(r.sqr(n), i), c = r.mul(r.sqr(t), t), u = r.add(r.add(c, x(r.mul(t, o))), r.mul(a.b, r.mul(o, i)));
			if (!r.eql(s, u)) throw RangeError("bad point: equation left != right");
			if (!e.isTorsionFree()) throw RangeError("bad point: not in prime-order subgroup");
			ne.add(e);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			te(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new k(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { X: e, Y: t, Z: n } = this;
			if (S) {
				let i = r.sqr(e), a = r.sqr(t), o = r.sqr(n), s = r.mul(e, t);
				s = r.addN(s, s);
				let c = r.mul(e, n);
				c = r.addN(c, c);
				let l = r.mul(C, o);
				l = r.subN(l, c);
				let u = r.addN(l, l);
				return l = r.addN(u, l), u = r.subN(a, l), l = r.addN(a, l), l = r.mul(u, l), u = r.mul(u, s), s = r.addN(o, o), o = r.addN(o, s), c = r.mul(C, c), c = r.subN(c, o), c = r.subN(c, i), s = r.addN(c, c), c = r.addN(c, s), s = r.addN(i, i), i = r.addN(s, i), i = r.subN(i, o), i = r.mul(i, c), l = r.add(l, i), i = r.mul(t, n), i = r.addN(i, i), c = r.mul(i, c), u = r.sub(u, c), c = r.mul(i, a), c = r.add(c, c), c = r.add(c, c), new k(u, l, c);
			}
			let i = r.ZERO, a = r.ZERO, o = r.ZERO, s = r.mul(e, e), c = r.mul(t, t), l = r.mul(n, n), u = r.mul(e, t);
			return u = r.add(u, u), o = r.mul(e, n), o = r.add(o, o), i = x(o), a = r.mul(b, l), a = r.add(i, a), i = r.sub(c, a), a = r.add(c, a), a = r.mul(i, a), i = r.mul(u, i), o = r.mul(b, o), l = x(l), u = r.sub(s, l), u = x(u), u = r.add(u, o), o = r.add(s, s), s = r.add(o, s), s = r.add(s, l), s = r.mul(s, u), a = r.add(a, s), l = r.mul(t, n), l = r.add(l, l), s = r.mul(l, u), i = r.sub(i, s), o = r.mul(l, c), o = r.add(o, o), o = r.add(o, o), new k(i, a, o);
		}
		add(e) {
			te(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e;
			if (S) {
				let e = r.mul(t, a), c = r.mul(n, o), l = r.mul(i, s), u = r.addN(t, n), d = r.addN(a, o);
				u = r.mul(u, d), d = r.addN(e, c), u = r.subN(u, d), d = r.addN(n, i);
				let f = r.addN(o, s);
				d = r.mul(d, f), f = r.addN(c, l), d = r.subN(d, f), f = r.addN(t, i);
				let p = r.addN(a, s);
				f = r.mul(f, p), p = r.addN(e, l), p = r.subN(f, p);
				let m = r.mul(C, l);
				return f = r.subN(p, m), m = r.addN(f, f), f = r.addN(f, m), m = r.subN(c, f), f = r.addN(c, f), p = r.mul(C, p), c = r.addN(l, l), l = r.addN(c, l), p = r.subN(p, l), p = r.subN(p, e), c = r.addN(p, p), p = r.addN(c, p), c = r.addN(e, e), e = r.addN(c, e), e = r.subN(e, l), c = r.mul(d, p), l = r.mul(e, p), p = r.mul(f, m), p = r.add(p, l), f = r.mul(u, f), f = r.sub(f, c), m = r.mul(d, m), c = r.mul(u, e), m = r.add(m, c), new k(f, p, m);
			}
			let c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(t, a), f = r.mul(n, o), p = r.mul(i, s), m = r.add(t, n), h = r.add(a, o);
			m = r.mul(m, h), h = r.add(d, f), m = r.sub(m, h), h = r.add(t, i);
			let g = r.add(a, s);
			return h = r.mul(h, g), g = r.add(d, p), h = r.sub(h, g), g = r.add(n, i), c = r.add(o, s), g = r.mul(g, c), c = r.add(f, p), g = r.sub(g, c), u = x(h), c = r.mul(b, p), u = r.add(c, u), c = r.sub(f, u), u = r.add(f, u), l = r.mul(c, u), f = r.add(d, d), f = r.add(f, d), p = x(p), h = r.mul(b, h), f = r.add(f, p), p = r.sub(d, p), p = x(p), h = r.add(h, p), d = r.mul(f, h), l = r.add(l, d), d = r.mul(g, h), c = r.mul(m, c), c = r.sub(c, d), d = r.mul(m, f), u = r.mul(g, u), u = r.add(u, d), new k(c, l, u);
		}
		subtract(e) {
			return te(e), this.add(e.negate());
		}
		is0() {
			return this.equals(k.ZERO);
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw RangeError("invalid scalar: out of range");
			let { p: t, f: n } = j.mulSecret(this, e, o, A);
			return A([t, n])[0];
		}
		multiplyUnsafe(e) {
			let t = this;
			if (!i.isValid(e)) throw RangeError("invalid scalar: out of range");
			if (e === _s || t.is0()) return k.ZERO;
			if (e === vs) return t;
			if (j.hasWindowSize(this)) return j.mulUnsafe(t, e, A);
			let n = [], r = [];
			return O(n, r, t, e), ps(k, n, r);
		}
		mulAddUnsafe(e, t, n) {
			te(t);
			let r = [], i = [];
			return O(r, i, this, e), O(r, i, t, n), ps(k, r, i);
		}
		toAffine(e) {
			let t = this, n = e;
			if (n != null && !r.isValid(n)) throw RangeError("\"invertedZ\" expected valid field element");
			let { X: i, Y: a, Z: o } = t;
			if (r.eql(o, r.ONE)) return {
				x: i,
				y: a
			};
			let s = t.is0();
			n ??= s ? r.ONE : r.inv(o);
			let c = r.mul(i, n), l = r.mul(a, n), u = r.mul(o, n);
			if (s) return {
				x: r.ZERO,
				y: r.ZERO
			};
			if (!r.eql(u, r.ONE)) throw Error("invZ was invalid");
			return {
				x: c,
				y: l
			};
		}
		isTorsionFree() {
			return o === vs ? !0 : d ? d(k, this) : j.mulUnsafe(this, s).is0();
		}
		clearCofactor() {
			return o === vs ? this : u ? u(k, this) : o < i.ORDER ? this.multiplyUnsafe(o) : j.mulUnsafe(this, o, A);
		}
		isSmallOrder() {
			return o === vs ? this.is0() : this.clearCofactor().is0();
		}
		toBytes(e = !0) {
			return fa(e, "isCompressed"), this.assertValidity(), v(k, this, e);
		}
		toHex(e = !0) {
			return aa(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let A = (e) => function(e, t) {
		ss(e), ls(t, e);
		let n = bo(e.Fp, t.map((e) => e.Z));
		return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
	}(k, e), j = new fs(k, m);
	return j.bits >= 6 && k.BASE.precompute(6), Object.freeze(k.prototype), Object.freeze(k), k;
}(Ss, {
	Fp: Es,
	endo: Cs
});
function tc(e, ...t) {
	let n = wi(function(e) {
		if (typeof e != "string") throw TypeError("ascii string expected, got " + typeof e);
		return Uint8Array.from(e, (t, n) => {
			let r = t.charCodeAt(0);
			if (t.length !== 1 || r > 127) throw RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
			return r;
		});
	}(e));
	return wi(oa(n, n, ...t));
}
var nc = (e) => e.toBytes(!0).slice(1), rc = ({ x: e }) => Es.toBytes(e), ic = (e) => !Es.isOdd(e);
function ac(e) {
	let { Fn: t, BASE: n } = ec, r = t.fromBytes(Ei(e, 32, "secretKey")), i = n.multiply(r).toAffine();
	return {
		scalar: ic(i.y) ? r : t.neg(r),
		bytes: rc(i)
	};
}
function oc(e) {
	let t = Es;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.sqr(e), r = t.add(t.mulN(n, e), BigInt(7)), i = t.sqrt(r);
	ic(i) || (i = t.neg(i));
	let a = ec.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var sc = ha;
function cc(...e) {
	return ec.Fn.create(sc(tc("BIP0340/challenge", ...e)));
}
function lc(e) {
	return ac(e).bytes;
}
function uc(e, t, n = di(32)) {
	let { Fn: r, BASE: i } = ec, a = ya(Ei(e, void 0, "message")), { bytes: o, scalar: s } = ac(t), c = Ei(n, 32, "auxRand"), l = tc("BIP0340/nonce", r.toBytes(s ^ sc(tc("BIP0340/aux", c))), o, a), u = r.create(sc(l));
	if (u === ws) throw Error("sign failed: k is zero");
	let d = i.multiply(u).toAffine(), f = ic(d.y) ? u : r.neg(u), p = rc(d), m = cc(p, o, a), h = /* @__PURE__ */ new Uint8Array(64);
	if (h.set(p, 0), h.set(r.toBytes(r.create(f + m * s)), 32), !dc(h, a, o)) throw Error("sign: Invalid signature produced");
	return h;
}
function dc(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = ec, o = ya(Ei(e, 64, "signature")), s = Ei(t, void 0, "message"), c = Ei(n, 32, "publicKey");
	try {
		let e = oc(sc(c)), t = o.subarray(0, 32), n = sc(t);
		if (!r.isValidNot0(n)) return !1;
		let l = sc(o.subarray(32, 64));
		if (!i.isValidNot0(l)) return !1;
		let u = cc(t, nc(e), s), d = a.mulAddUnsafe(l, e, i.neg(u)), { x: f, y: p } = d.toAffine();
		return !(d.is0() || !ic(p) || !r.eql(f, n));
	} catch {
		return !1;
	}
}
var fc = /* @__PURE__ */ (() => {
	let e = (e) => (e = e === void 0 ? di(48) : e, Eo(Ei(e, 48, "seed"), Ss.n));
	return Object.freeze({
		keygen: function(e, t) {
			return function(n) {
				let r = e(n);
				return {
					secretKey: r,
					publicKey: t(r)
				};
			};
		}(e, lc),
		getPublicKey: lc,
		sign: uc,
		verify: dc,
		Point: ec,
		utils: Object.freeze({
			randomSecretKey: e,
			taggedHash: tc,
			lift_x: oc,
			pointToBytes: nc
		}),
		lengths: Object.freeze({
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		})
	});
})();
new TextDecoder("utf-8");
var pc = new TextEncoder(), mc = "https://w3id.org/security#";
function hc() {
	return {
		id: "",
		created: "",
		dateDeleted: "",
		content: "",
		maker: "",
		sig: ""
	};
}
function gc(e) {
	return oi(wi(pc.encode(function(e) {
		return JSON.stringify(e);
	}(e))));
}
// src/utils/keyHelpers/otherHelpers.ts
var _c = (e) => {
	let t = A.any(e, O.space("preferencesFile"), null, e.doc())?.value;
	if (!(t = t?.split("/").slice(0, -2).join("/"))) throw Error(`prefererencesFile is expected to exist in ${e}`);
	return t;
}, 
// src/utils/keyHelpers/accessData.ts
vc = (e) => {
	let t;
	try {
		t = `${_c(e)}/profile/keys/publicKey.ttl`;
	} catch (e) {
		fe(e);
	}
	return t;
}, yc = (e) => {
	let t;
	try {
		t = `${_c(e)}/settings/keys/privateKey.ttl`;
	} catch (e) {
		fe(e);
	}
	return t;
};
async function bc(e, t) {
	return await Sc(e, t, "publicKey");
}
async function xc(e, t) {
	return await Sc(e, t, "privateKey");
}
async function Sc(e, t, n) {
	try {
		return await A.fetcher.load(t), A.any(e, O.solid(n))?.value;
	} catch (e) {
		if (e.response.status === 404) {
			P("createIfNotExists: doc does NOT exist, will create... " + t);
			try {
				await A.fetcher.webOperation("PUT", t, {
					data: "",
					contentType: "text/turtle"
				});
			} catch (e) {
				throw P("createIfNotExists doc FAILED: " + t + ": " + e), e;
			}
			delete A.fetcher.requested[t];
			return;
		}
		throw P("createIfNotExists doc FAILED: " + t + ": " + e), e;
	}
}
// src/utils/keyHelpers/acl.ts
async function Cc(e, t) {
	await A.fetcher.load(e);
	let n = A.any(A.sym(e), A.sym("http://www.iana.org/assignments/link-relations/acl"));
	if (!n) throw Error("Key ACL doc not found!");
	try {
		await A.fetcher.webOperation("PUT", n.value, {
			data: t,
			contentType: "text/turtle"
		});
	} catch (e) {
		if (e?.response?.status !== 404) throw Error(e);
		P("delete " + n.value + " " + e.response.status);
	}
}
var wc = (e) => `
@prefix : <#>.
@prefix acl: <http://www.w3.org/ns/auth/acl#>.
@prefix foaf: <http://xmlns.com/foaf/0.1/>.
@prefix key: <./>.

:ReadWrite
    a acl:Authorization;
    acl:accessTo key:;
    acl:default key:;
    acl:agent <${e}>;
    acl:mode acl:Read, acl:Write.
`, Tc = (e, t) => {
	let n = "acl:agentClass foaf:Agent";
	return t?.length && (n = `acl:agent <${t}>`), `
@prefix foaf: <http://xmlns.com/foaf/0.1/>.
@prefix acl: <http://www.w3.org/ns/auth/acl#>.
<#Read>
    a acl:Authorization;
    ${n};
    acl:accessTo <${e.split("/").pop()}>;
    acl:mode acl:Read.
`;
};
function Ec(e) {
	return oi(fc.getPublicKey(ci(e)));
}
async function el(e) {
	await A.fetcher.load(e);
	let t = await vc(e);
	try {
		return await A.fetcher.load(t), A.any(e, O.solid("publicKey"))?.value;
	} catch {}
}
async function tl(e) {
	await A.fetcher.load(e);
	let t = await vc(e), n = await yc(e), r = await bc(e, t), i = await xc(e, n), a = !0;
	if (i && r !== Ec(i) && confirm("This is strange the publicKey is not valid for\n" + e?.uri + "'shall we repair keeping the private key ?") && (a = !1), !i || !r || !a) {
		let o = [], s = [];
		if (i || (i = oi(fc.utils.randomSecretKey()), s = [u(e, O.solid("privateKey"), ae(i), A.sym(n))], await rl(n, [], s, e.uri)), !r || !a) {
			o = [], r && (o = [u(e, O.solid("publicKey"), l(r), A.sym(t))], P("delete invalid publicKey " + o));
			let n = Ec(i);
			s = [u(e, O.solid("publicKey"), ae(n), A.sym(t))], await rl(t, o, s);
		}
		await Cc(n.substring(0, n.lastIndexOf("/") + 1), wc(e.uri));
	}
	return i;
}
var nl = async (e) => {
	await A.fetcher.load(e);
	let t = A.any(A.sym(e), A.sym("http://www.iana.org/assignments/link-relations/acl"));
	if (t) try {
		let e = await A.fetcher.webOperation("DELETE", t.value);
		P("delete keyAcl" + t.value + " " + e.status);
	} catch (e) {
		if (e.response.status !== 404) throw Error(e);
		P("delete keyAcl" + t.value + " " + e.response.status);
	}
};
async function rl(e, t, n, r = "") {
	await nl(e), await A.updater.updateMany(t, n), await Cc(e, Tc(e, r));
}
// src/chat/chatLogic.js
var il = class {
	constructor(e, t) {
		this.channel = e, this.channelRoot = e.doc(), this.options = t, this.dateFolder = new Cr(this.channelRoot, "chat.ttl"), this.div = null;
	}
	async createMessage(e) {
		return this.updateMessage(e);
	}
	async updateMessage(e, t = null, n, r = null) {
		let a = [], o = /* @__PURE__ */ new Date(), s = "" + o.getTime(), c = i(o), d = t ? t.doc() : this.dateFolder.leafDocumentFromDate(o), f = A.sym(d.uri + "#Msg" + s), p = j.currentUser(), m = hc();
		if (m.id = f.uri, t) {
			let e = A.any(t, O.foaf("maker"));
			if (e.uri === p.uri) {
				let e = await sl(t);
				a.push(u(e, O.dct("isReplacedBy"), f, d));
				let r = A.any(e, O.sioc("has_reply"));
				r && a.push(u(f, O.sioc("has_reply"), r, d)), n && a.push(u(f, O.schema("dateDeleted"), c, d));
			} else {
				let t = "Error you cannot delete/edit a message from someone else : \n" + e.uri;
				throw ue(t), alert(t), Error(t);
			}
		} else a.push(u(this.channel, O.wf("message"), f, d));
		if (a.push(u(f, O.sioc("content"), A.literal(e), d)), m.content = e, a.push(u(f, O.dct("created"), c, d)), m.created = c.value, p) {
			a.push(u(f, O.foaf("maker"), p, d)), m.maker = p.uri;
			let e = function(e, t) {
				return oi(fc.sign(ci(gc(e)), ci(t)));
			}(m, await tl(p));
			a.push(u(f, E(`${mc}proofValue`), l(e), d));
		}
		r && (a.push(u(r, O.sioc("has_member"), f, d)), r.doc().sameTerm(f.doc()) || a.push(u(r, O.sioc("has_member"), f, r.doc())));
		try {
			await A.updater.updateMany([], a);
		} catch (e) {
			let t = "Error saving chat message: " + e;
			throw ue(t), alert(t), Error(t);
		}
		return f;
	}
	async deleteMessage(e) {
		return this.updateMessage("(message deleted)", e, !0);
	}
	async createThread(e) {
		let t = A.each(e, O.sioc("has_reply"), null, e.doc()).filter((e) => A.holds(e, O.rdf("type"), O.sioc("Thread"), e.doc()));
		if (t.length > 0) return t[0];
		let n = E(e.uri + "-thread"), r = [u(n, O.rdf("type"), O.sioc("Thread"), n.doc()), u(e, O.sioc("has_reply"), n, n.doc())];
		return await A.updater.update([], r), n;
	}
};
async function al(e) {
	let t = [e], n = {};
	n[e.uri] = !0;
	let r = e;
	for (;;) {
		let e = A.any(null, O.dct("isReplacedBy"), r, r.doc());
		if (!e || n[e.uri]) break;
		await A.fetcher.load(e), t.unshift(e), n[e.uri] = !0, r = e;
	}
	for (r = e;;) {
		let e = A.any(r, O.dct("isReplacedBy"), null, r.doc());
		if (!e || n[e.uri]) break;
		t.push(e), n[e.uri] = !0, r = e;
	}
	return t;
}
async function ol(e) {
	let t = e, n = {};
	for (; t;) {
		if (n[t.uri]) return fe("originalVersion: verion loop" + e), e;
		n[t.uri] = !0, e = t, await A.fetcher.load(e), t = A.any(null, O.dct("isReplacedBy"), e, e.doc());
	}
	return e;
}
async function sl(e) {
	let t = e, n = {};
	for (; t;) {
		if (n[t.uri]) return fe("mostRecentVersion: verion loop" + e), e;
		n[t.uri] = !0, e = t, await A.fetcher.load(e), t = A.any(e, O.dct("isReplacedBy"), null, e.doc());
	}
	return e;
}
function cl(e) {
	return A.holds(e, O.schema("dateDeleted"), null, e.doc());
}
// src/lib/participation.ts
var ll = /* @__PURE__ */ e({
	manageParticipation: () => ml,
	participationObject: () => fl,
	recordParticipation: () => pl,
	renderParticipants: () => dl
}), ul = w.store;
function dl(e, t, n, r, i, a) {
	t.setAttribute("style", M.participantsStyle);
	let o = function(n) {
		let r = ul.any(n, O.wf("participant")), i;
		if (!r) return i = e.createElement("tr"), i.textContent = "???", i;
		let o = ul.anyValue(n, O.ui("backgroundColor")) || se.participationDefaultBackground, s = e.createElement("div");
		s.setAttribute("style", M.participantsBlock), s.style.backgroundColor = o, i = ye(e, null, r, a), t.appendChild(i);
		let c = e.createElement("td");
		return c.setAttribute("style", M.personTableTD), c.appendChild(s), i.insertBefore(c, i.firstChild), i;
	}, s = function() {
		let e = ul.each(r, O.wf("participation")).map(function(e) {
			return P("in participants"), [ul.anyValue(e, O.cal("dtstart")) || "9999-12-31", e];
		});
		e.sort();
		let n = e.map(function(e) {
			return e[1];
		});
		le(t, n, o);
	};
	return t.refresh = s, s(), t;
}
function fl(e, t, n) {
	return new Promise(function(r, i) {
		if (!n) throw Error("No user id");
		let a = ul.each(e, O.wf("participation")).filter(function(e) {
			return ul.holds(e, O.wf("participant"), n);
		});
		if (a.length > 1) {
			let e = [];
			for (let t of a) {
				let n = ul.anyValue(t, O.cal("dtstart"));
				n && e.push([n, t]);
			}
			e.sort(), ue("Multiple participation objects, picking earliest, in " + t), r(e[0][1]);
		}
		if (a.length) r(a[0]);
		else {
			let a = xe(t), o = [
				u(e, O.wf("participation"), a, t),
				u(a, O.wf("participant"), n, t),
				u(a, O.cal("dtstart"), /* @__PURE__ */ new Date(), t),
				u(a, O.ui("backgroundColor"), vl(n), t)
			];
			ul.updater.update([], o, function(e, t, n) {
				t ? r(a) : i(/* @__PURE__ */ Error("Error recording your participation: " + n));
			}), r(a);
		}
	});
}
function pl(e, t, n) {
	let r = j.currentUser();
	if (!r) return;
	let i = ul.each(e, O.wf("participation")).filter(function(e) {
		return ul.holds(e, O.wf("participant"), r);
	});
	if (i.length > 1) throw Error("Multiple records of your participation");
	if (i.length) return i[0];
	{
		if (!ul.updater.editable(t)) return P("Not recording participation, as no write access as " + r + " to " + t), null;
		let i = xe(t), a = [
			u(e, O.wf("participation"), i, t),
			u(i, O.wf("participant"), r, t),
			u(i, O.cal("dtstart"), /* @__PURE__ */ new Date(), t),
			u(i, O.ui("backgroundColor"), vl(r), t)
		];
		return ul.updater.update([], a, function(e, t, r) {
			if (!t) throw Error("Error recording your participation: " + r);
			n && n.refresh && n.refresh();
		}), i;
	}
}
function ml(e, t, n, r, i, a) {
	let o = e.createElement("table");
	t.appendChild(o), dl(e, o, n, r, i, a);
	try {
		pl(r, n, o);
	} catch (n) {
		t.appendChild(ot(e, "Error recording your participation: " + n));
	}
	return o;
}
// src/lib/pad.ts
var hl = /* @__PURE__ */ e({
	getChunks: () => bl,
	lightColorHash: () => vl,
	manageParticipation: () => ml,
	notepad: () => yl,
	notepadToHTML: () => Sl,
	participationObject: () => fl,
	recordParticipation: () => pl,
	renderParticipants: () => dl,
	xmlEncode: () => xl
}), gl = w.store, _l = a("http://www.w3.org/ns/pim/pad#");
function vl(e) {
	return e && e.uri ? "#" + (e.uri.split("").reduce(function(e, t) {
		return (e = (e << 5) - e + t.charCodeAt(0)) & e;
	}, 0) & 0xffffff | 0xc0c0c0).toString(16) : "#ffffff";
}
function yl(e, t, n, r, i) {
	i ||= {};
	let o = i.exists, s = e.createElement("table"), c = gl;
	if (r && !r.uri) throw Error("UI.pad.notepad:  Invalid userid");
	let l = gl.updater, d = a("http://www.w3.org/ns/pim/pad#");
	s.setAttribute("style", M.notepadStyle);
	let f = null, p = null;
	if (i.statusArea) {
		let t = i.statusArea.appendChild(e.createElement("table")).appendChild(e.createElement("tr"));
		f = t.appendChild(e.createElement("td")), p = t.appendChild(e.createElement("td")), f && f.setAttribute("style", M.upstreamStatus), p && p.setAttribute("style", M.downstreamStatus);
	}
	let m = function(t, n = !1) {
		P(t), i.statusArea && (n ? f : p).appendChild(ot(e, t, "pink"));
	}, h = function(e) {
		i.statusArea && (i.statusArea.innerHTML = "");
	}, g = function(e, t, n) {
		let r = e.subject;
		t ||= "";
		let i = M.baseStyle, a = M.headingCore, o = M.headingStyle, s = c.any(r, O.dc("author"));
		if (!t && s) {
			let e = vl(s);
			t = "color: " + (n ? "#888" : "black") + "; background-color: " + e + ";";
		}
		let l = c.any(r, d("indent"));
		l = l ? l.value : 0;
		let u = l >= 0 ? i + "text-indent: " + l * 3 + "em;" : a + o[-1 - l];
		e.setAttribute("style", u + t);
	}, _ = function(e) {
		let r = e.subject;
		if (!r) throw Error("No chunk for line to be deleted!");
		let i = c.any(void 0, d("next"), r), a = c.any(r, d("next"));
		if (i.sameTerm(n) && a.sameTerm(n)) {
			P("You can't delete the only line.");
			return;
		}
		let o = c.statementsMatching(r, void 0, void 0, t).concat(c.statementsMatching(void 0, void 0, r, t)), s = [u(i, d("next"), a, t)];
		if (r instanceof ee) {
			let e = r.uri.slice(-4);
			P("Deleting line " + e);
		}
		if (!l) throw Error("have no updater");
		l.update(o, s, function(t, n, i, a) {
			if (n) {
				let t = e.parentNode;
				if (t) {
					let e = t.previousSibling;
					t.parentNode && t.parentNode.removeChild(t), e && e.firstChild && e.firstChild.focus();
				}
			} else if (a && a.status === 409) g(e, "color: black;  background-color: #ffd;"), e.state = 0, ce(.5, 512), setTimeout(function() {
				D();
			}, 1e3);
			else {
				P("    removePart FAILED " + r + ": " + i), P("    removePart was deleting :'" + o), g(e, "color: black;  background-color: #fdd;");
				let t = a ? a.status : " [no response field] ";
				m("Error " + t + " saving changes: " + String(i));
			}
		});
	}, v = function(e, n, r) {
		let i = c.statementsMatching(n, d("indent")), a = i.length ? Number(i[0].object.value) : 0;
		if (a + r < -3) return;
		let o = a + r, s = u(n, d("indent"), o, t);
		if (!l) throw Error("no updater");
		l.update(i, s, function(n, r, i) {
			r ? g(e) : (P("Indent change FAILED '" + o + "' for " + t + ": " + i), g(e, "color: black;  background-color: #fdd;"), l.requestDownstreamAction(t, D));
		});
	}, y = function(e, n) {
		let r = null;
		e.addEventListener("keydown", function(r) {
			if (!l) throw Error("no updater");
			let i, a;
			switch (r.keyCode) {
				case 13: {
					let t = r.shiftKey;
					if (P("enter"), t ? (a = c.any(void 0, d("next"), n), i = "newlinesAfter") : (a = c.any(n, d("next")), i = "newlinesBefore"), a[i] = a[i] || 0, a[i] += 1, a[i] > 1) {
						P("    queueing newline queue = " + a[i]);
						return;
					}
					P("    go ahead line before " + a[i]), x(e, t);
					break;
				}
				case 8:
					if (e.value.length === 0) switch (P("Delete key line " + n.uri.slice(-4) + " state " + e.state), e.state) {
						case 1:
						case 2:
							e.state = 4;
							return;
						case 3:
						case 4: return;
						case void 0:
						case 0:
							e.state = 3, _(e), r.preventDefault();
							break;
						default: throw Error("pad: Unexpected state " + e);
					}
					break;
				case 9: {
					let t = r.shiftKey ? -1 : 1;
					v(e, n, t), r.preventDefault();
					break;
				}
				case 27:
					P("escape"), l.requestDownstreamAction(t, D), r.preventDefault();
					break;
				case 38:
					e.parentNode.previousSibling && (e.parentNode.previousSibling.firstChild.focus(), r.preventDefault());
					break;
				case 40: e.parentNode.nextSibling && (e.parentNode.nextSibling.firstChild.focus(), r.preventDefault());
			}
		});
		let i = function(e) {
			let n = e.subject;
			g(e, void 0, !0);
			let r = c.any(n, O.sioc("content")).value, a = [u(n, O.sioc("content"), r, t)], o;
			e.value && (o = [u(n, O.sioc("content"), e.value, t)]);
			let s = e.value;
			if (e.lastSent && r !== e.lastSent && console.warn("Out of order, last sent expected '" + r + "' but found '" + e.lastSent + "'"), e.lastSent = s, !l) throw Error("no updater");
			l.update(a, o, function(n, a, o, c) {
				if (a) h(!0), g(e), P("    Patch ok '" + r + "' -> '" + s + "' "), e.state === 4 ? (e.state = 3, _(e)) : e.state === 3 || (e.state === 2 ? (e.state = 1, i(e)) : e.state = 0);
				else if (P("    patch FAILED " + c.status + " for '" + r + "' -> '" + s + "': " + o), c.status === 409) g(e, "color: black;  background-color: #fdd;"), e.state = 0, ce(.5, 512), setTimeout(function() {
					l.requestDownstreamAction(t, D);
				}, 1e3);
				else {
					g(e, "color: black;  background-color: #fdd;");
					let t = c?.status;
					!t || t === 502 || t === 503 ? (e.lastSent = void 0, e.state = 0, setTimeout(() => {
						(e.state === 0 || e.state === void 0) && (e.state = 1, i(e));
					}, 2e3)) : (e.state = 0, m("    Error " + t + " sending data: " + o, !0), ce(1, 128));
				}
			});
		};
		e.addEventListener("input", function(t) {
			switch (g(e, void 0, !0), P("Input event state " + e.state + " value '" + e.value + "'"), e.state) {
				case 3:
				case 4:
				case 2: return;
				case 1:
					e.state = 2;
					return;
				case 0:
				case void 0: r !== null && clearTimeout(r), r = setTimeout(() => {
					r = null, (e.state === 0 || e.state === void 0) && (e.state = 1, i(e));
				}, 400);
			}
		});
	}, b = function(t, n, i) {
		let a = c.any(n, O.sioc("content"));
		a = a ? a.value : "";
		let o = e.createElement("tr");
		i ? s.insertBefore(o, t) : t && t.nextSibling ? s.insertBefore(o, t.nextSibling) : s.appendChild(o);
		let l = o.appendChild(e.createElement("input"));
		return l.subject = n, l.setAttribute("type", "text"), l.value = a, r ? (g(l, ""), y(l, n)) : (g(l, "color: #222; background-color: #fff"), P("Note can't add listeners - not logged in")), l;
	}, x = function(e, i) {
		let a = gl, o = 0, s = null, c, f, p, m, h;
		e ? (e.tagName.toLowerCase() !== "input" && P("return pressed when current document is: " + e.tagName), c = e.subject, o = a.any(c, d("indent")), o = o ? Number(o.value) : 0, i ? (f = a.any(void 0, d("next"), c), p = c, m = f, s = "newlinesAfter") : (f = c, m = p = a.any(c, d("next")), s = "newlinesBefore"), h = e.parentNode) : (p = f = n, h = void 0);
		let _ = xe(t), v = _.uri.slice(-4), y = [u(f, d("next"), p, t)], S = [
			u(f, d("next"), _, t),
			u(_, d("next"), p, t),
			u(_, O.dc("author"), r, t),
			u(_, O.sioc("content"), "", t)
		];
		if (o > 0 && S.push(u(_, d("indent"), o, t)), P("    Fresh chunk " + v + " proposed"), !l) throw Error("no updater");
		l.update(y, S, function(e, t, n, r) {
			if (!t) P("    ERROR writing new line " + v + ": " + n);
			else {
				let e = b(h, _, i);
				g(e), e.focus(), s && (P("    Fresh chunk " + v + " updated, queue = " + m[s]), --m[s], m[s] > 0 && (P("    Implementing queued newlines = " + p.newLinesBefore), x(e, i)));
			}
		});
	}, S = function() {
		let e = {}, t = 0;
		function r(e) {
			m(e), t++;
		}
		if (!c.the(n, d("next"))) return r("No initial next pointer"), !1;
		let i = n, a;
		for (; (a = c.the(i, d("next"))) || r("No next pointer from " + i), !a.sameTerm(n);) {
			i = a;
			let t = a.uri.split("#")[1];
			if (e[a.uri]) return r("Loop!"), !1;
			e[a.uri] = !0;
			let n = c.each(a, d("next")).length;
			n !== 1 && r("Should be 1 not " + n + " next pointer for " + t), (n = c.each(a, d("indent")).length) > 1 && r("Should be 0 or 1 not " + n + " indent for " + t), (n = c.each(a, O.sioc("content")).length) !== 1 && r("Should be 1 not " + n + " contents for " + t), (n = c.each(a, O.dc("author")).length) !== 1 && r("Should be 1 not " + n + " author for " + t), c.statementsMatching(void 0, O.sioc("contents")).forEach(function(t) {
				e[t.subject.value] || r("Loose chunk! " + t.subject.value);
			});
		}
		return !t;
	}, C = function() {
		if (c.each(n, d("next")).length !== 1) {
			let e = "Pad: Inconsistent data - NEXT pointers: " + c.each(n, d("next")).length;
			P(e), i.statusArea && (i.statusArea.textContent += e);
			return;
		}
		let e, t = [];
		for (let e = c.the(n, d("next")); !e.sameTerm(n); e = c.the(e, d("next"))) for (let n = 0; n < s.children.length; n++) {
			let r = s.children[n];
			r.firstChild && r.firstChild.subject.sameTerm(e) && (t[e.uri] = r.firstChild);
		}
		for (let n = s.children.length - 1; n >= 0; n--) e = s.children[n], t[e.firstChild.subject.uri] || s.removeChild(e);
		e = s.firstChild;
		for (let r = c.the(n, d("next")); !r.sameTerm(n); r = c.the(r, d("next"))) {
			let n = c.any(r, O.sioc("content")).value;
			if (e && t[r.uri]) {
				let t = e.firstChild;
				n !== t.value && (t.value = n), g(t), t.state = 0, delete t.lastSent, e = e.nextSibling;
			} else b(e, r, !0);
		}
	}, w = function(e) {
		if (e.refresh) e.refresh();
		else for (let t = 0; t < e.children.length; t++) w(e.children[t]);
	}, T = !1, E = function() {
		P("    reloaded OK"), h(), S() ? w(s) : m("CONSISTENCY CHECK FAILED");
	}, D = function() {
		if (T) {
			P("   Already reloading - stop");
			return;
		}
		T = !0;
		let e = 1e3, n = function() {
			if (P("try reload - timeout = " + e), !l) throw Error("no updater");
			l.reload(l.store, t, function(r, i, a) {
				T = !1, r ? E() : a.status === 0 ? (m("Network error refreshing the pad. Retrying in " + e / 1e3), T = !0, e *= 2, setTimeout(n, e)) : m("Error " + a.status + "refreshing the pad:" + i + ". Stopped. " + t);
			});
		};
		n();
	};
	if (s.refresh = C, s.reloadAndSync = D, r || P("Warning: must be logged in for pad to be edited"), o) P("Existing pad."), S() ? (C(), c.holds(n, d("next"), n) && x()) : P(s.textContent = "Inconsistent data. Abort");
	else {
		P("No pad exists - making new one.");
		let e = [
			u(n, O.rdf("type"), d("Notepad"), t),
			u(n, O.dc("author"), r, t),
			u(n, O.dc("created"), /* @__PURE__ */ new Date(), t),
			u(n, d("next"), n, t)
		];
		if (!l) throw Error("no updater");
		l.update([], e, function(e, t, n) {
			t ? (P("Initial pad created"), x()) : m(n || "");
		});
	}
	return s;
}
function bl(e, t) {
	let n = [];
	for (let r = t.the(e, _l("next")); !r.sameTerm(e); r = t.the(r, _l("next"))) n.push(r);
	return n;
}
function xl(e) {
	return e.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
}
function Sl(e, t) {
	let n = bl(e, t), r = "<html>\n  <head>\n", i = t.anyValue(e, O.dct("title"));
	i && (r += `    <title>${xl(i)}</title>
`), r += "  </head>\n  <body>\n";
	let a = 0;
	function o(e) {
		for (; a > e; a--) r += "</ul>\n";
	}
	return n.forEach((e) => {
		let n = t.anyJS(e, _l("indent")), i = t.anyJS(e, O.sioc("content"));
		if (!i) return;
		let s = xl(i);
		if (n < 0) {
			o(0);
			let e = n >= -3 ? 4 + n : 1;
			r += `
<h${e}>${s}</h${e}>
`;
		} else n > 0 ? (o(n), function(e) {
			for (; a < e; a++) r += "<ul>\n";
		}(n), r += `<li>${s}</li>
`) : (o(n), r += `<p>${s}</p>
`);
	}), o(0), r += "  </body>\n</html>\n";
}
// src/chat/bookmarks.js
var Cl = {
	icons: F,
	ns: O,
	media: yr,
	pad: hl,
	style: M,
	utils: n,
	widgets: nt
}, wl = a("http://www.w3.org/2002/01/bookmark#"), Tl = "noun_45961.svg", El = N, eu = window.document || null;
function tu(e, t) {
	return new Promise(function(n, r) {
		A.updater.update(e, t, function(e, t, i) {
			t ? n() : r(Error(i));
		});
	});
}
async function nu(e) {
	let t = wl("Bookmark");
	if (await dn(e, t, !0), e.instances && e.instances.length > 0) e.bookmarkDocument = e.instances[0], e.instances.length > 1 && ue("More than one bookmark file! " + e.instances);
	else if (e.publicProfile) {
		let n = E(e.publicProfile.dir().uri + "bookmarks.ttl");
		try {
			P("Creating new bookmark file " + n), await A.fetcher.createIfNotExists(n);
		} catch (t) {
			return ue("Can't make fresh bookmark file:" + t), e;
		}
		await b.registerInTypeIndex(n, e.index, t), e.bookmarkDocument = n;
	} else ue("You seem to have no bookmark file, nor even a profile file!");
	return e;
}
async function ru(e, t) {
	let n = "", r = j.currentUser();
	if (!r) throw Error("Must be logged on to add Bookmark");
	n = El(A.any(t, O.foaf("maker"))) + ": " + A.anyValue(t, O.sioc("content")).slice(0, 80);
	let i = e.bookmarkDocument, a = Cl.widgets.newThing(i, n), o = [
		u(i, Cl.ns.dct("references"), a, i),
		u(a, Cl.ns.rdf("type"), wl("Bookmark"), i),
		u(a, Cl.ns.dct("created"), /* @__PURE__ */ new Date(), i),
		u(a, wl("recalls"), t, i),
		u(a, Cl.ns.foaf("maker"), r, i),
		u(a, Cl.ns.dct("title"), n, i)
	];
	try {
		await tu([], o);
	} catch (e) {
		let t = "Making bookmark: " + e;
		return ue(t), null;
	}
	return a;
}
async function iu(e, t, n) {
	await A.fetcher.load(e.bookmarkDocument);
	let r = A.each(null, wl("recalls"), t, e.bookmarkDocument);
	if (r.length) {
		if (!confirm("Delete bookmark on this?" + r.length)) return;
		for (let e = 0; e < r.length; e++) try {
			await tu(A.connectedStatements(r[e]), []), n.style.backgroundColor = "white", P("Bookmark deleted: " + r[e]);
		} catch (e) {
			fe("Cant delete bookmark:" + e), ue("Cannot delete bookmark:" + e);
		}
	} else {
		let r = await ru(e, t);
		n.style.backgroundColor = "yellow", P("Bookmark added: " + r);
	}
}
async function au(e, t) {
	let n;
	if (e.bookmarkDocument) return n = Cl.widgets.button(eu, Cl.icons.iconBase + Tl, El(wl("Bookmark")), () => {
		iu(e, t, n);
	}), n.target = t, await async function(t) {
		await A.fetcher.load(e.bookmarkDocument);
		let n = A.any(null, wl("recalls"), t.target, e.bookmarkDocument);
		t.style = Cl.style.buttonStyle, n && (t.style.backgroundColor = "yellow");
	}(n), n;
}
// src/chat/messageTools.js
var ou = window.document, su = "noun_253504.svg", cu = "noun_1384132.svg", lu = "noun_1384135.svg", uu = "noun-reply-5506924.svg", du = {};
du[O.schema("AgreeAction")] = "👍", du[O.schema("DisagreeAction")] = "👎", du[O.schema("EndorseAction")] = "⭐️", du[O.schema("LikeAction")] = "❤️";
async function fu(e, t) {
	let n = ou.createElement("span");
	async function r() {
		if (n.innerHTML = "", cl(e)) return n;
		let r = (await al(e)).map((e) => A.each(null, O.schema("target"), e, t)).flat();
		if (r.length === 0) return n;
		let i = r.map((e) => [
			A.any(e, O.rdf("type"), null, t),
			A.any(e, O.sioc("content"), null, t),
			A.any(e, O.schema("agent"), null, t)
		]);
		i.sort(), i.forEach((e) => {
			let [t, r, i] = e, a;
			i ? (a = ou.createElement("a")).setAttribute("href", i.uri) : a = ou.createTextNode(""), a.textContent = r || du[t] || "⬜️", n.appendChild(a);
		});
	}
	return r().then(P("sentimentStripLinked: sentimentStripLinked async refreshed")), n.refresh = r, n;
}
async function pu(e, t, n, r) {
	async function i(t) {
		l.value === A.any(e, O.foaf("maker")).value && (s(), await bu(t, e, r, n));
	}
	async function a() {
		let t = await r.createThread(e), i = n.chatOptions;
		if (!i) throw Error("replyInThread: missing options");
		i.showThread(t, i), s();
	}
	let o = ou.createElement("div");
	if (await sl(e).value === O.schema("dateDeleted").value) return o;
	function s() {
		o.parentElement.parentElement.removeChild(o.parentElement);
	}
	async function c(e) {
		await A.updater.update(A.connectedStatements(e), []);
	}
	let l = j.currentUser();
	function d(e, n, r, i, a, o) {
		function s() {
			l.style.backgroundColor = p ? "yellow" : "white";
		}
		let l = tt(ou, r, N(i), async function(r) {
			if (p) await c(p), p = null, s();
			else {
				p = xe(a);
				let r = [
					u(p, O.schema("agent"), e.me, a),
					u(p, O.rdf("type"), i, a),
					u(p, O.schema("target"), n, a)
				];
				if (await A.updater.update([], r), s(), o) {
					let e = !1;
					for (let t = 0; t < o.length; t++) {
						let n = d(o[t]);
						n && (await c(n), e = !0);
					}
					e && he(t);
				}
			}
		});
		function d(t) {
			let r = A.each(null, O.schema("agent"), e.me, a).filter((e) => A.holds(e, O.rdf("type"), t, a)).filter((e) => A.holds(e, O.schema("target"), n, a));
			return r.length ? r[0] : null;
		}
		function f() {
			p = d(i), s();
		}
		let p;
		return l.refresh = f, f(), l;
	}
	if (l && A.holds(e, O.foaf("maker"), l) && (o.appendChild(ve(ou, o, "message", async function() {
		let i = A.any(e, O.foaf("maker"));
		if (!l) alert("You can't delete the message, you are not logged in.");
		else if (l.sameTerm(i)) {
			try {
				await r.deleteMessage(e);
			} catch (e) {
				let r = "Error deleting messaage " + e;
				ue(r), alert(r), (n.statusArea || t.parentNode).appendChild(ot(ou, r));
			}
			t.parentNode.removeChild(t);
		} else alert("You can't delete the message, you are not logged in as the author, " + i);
		s();
	})), o.appendChild(tt(ou, F.iconBase + su, "edit", () => i(t)))), au(n).then((e) => {
		e && o.appendChild(e);
	}), (l = j.currentUser()) && await sl(e).value !== O.schema("dateDeleted").value) {
		let t = {
			me: l,
			dom: ou,
			div: o
		};
		o.appendChild(d(t, e, F.iconBase + cu, O.schema("AgreeAction"), e.doc(), [O.schema("DisagreeAction")])), o.appendChild(d(t, e, F.iconBase + lu, O.schema("DisagreeAction"), e.doc(), [O.schema("AgreeAction")]));
	}
	A.any(e, O.dct("created")) && o.appendChild(tt(ou, F.iconBase + uu, "Reply in thread", async () => {
		await a();
	}));
	let f = o.appendChild(ge(ou));
	return f.style.float = "right", f.firstChild.style.opacity = "0.3", f.addEventListener("click", s), o;
}
// src/chat/message.js
var R = window.document, mu = M.messageBodyStyle, hu = N, gu = function(e, t) {
	let n = R.createElement("a");
	return t && t.uri && (n.setAttribute("href", t.uri), n.addEventListener("click", be, !0), n.setAttribute("style", "color: #3B5998; text-decoration: none; ")), n.textContent = e, n;
};
function _u(e) {
	let t = A.any(e, O.foaf("nick"));
	return t ? "" + t.value : "" + hu(e);
}
function vu(e, t, n, r) {
	let i = e.appendChild(gu(_u(t), t));
	t.uri && A.fetcher.nowOrWhenFetched(t.doc(), void 0, function(e, n) {
		i.textContent = _u(t);
	}), e.appendChild(R.createElement("br")), e.appendChild(gu(n, r));
}
async function yu(e, t, n, r, i) {
	let a = !1, o = r.colorizeByAuthor === "1" || r.colorizeByAuthor === !0, s = A.any(t, O.foaf("maker")), c = A.any(t, O.dct("created")), l = await sl(t), u = A.any(l, O.foaf("maker")), d = s.uri === u?.uri ? l : t, f = A.any(d, O.sioc("content")), p = await al(d);
	p.length > 1 && P("renderMessageRow versions: ", p.join(",  "));
	let m = p.map((e) => A.each(e, O.sioc("has_reply"))).flat(), h = null, g = [];
	for (let e of m) A.holds(e, O.rdf("type"), O.sioc("Thread")) ? (h = e, P("renderMessageRow: found thread: " + h)) : g.push(e);
	g.length > 1 && P("renderMessageRow: found normal replies: ", g), h ||= A.any(null, O.sioc("has_member"), t);
	let _ = A.any(d, $rdf.sym(`${mc}proofValue`)), v = hc();
	v.id = d.uri, v.created = A.any(d, O.dct("created")).value, v.content = f.value, v.maker = s.uri, _?.value ? el(s).then((e) => {
		e || ue("message is signed but " + s.uri + " is missing publicKey"), e?.match(/[0-9A-Fa-f]{6}/g) ? _?.value && !function(e, t, n) {
			return fc.verify(ci(e), ci(gc(t)), ci(n));
		}(_?.value, v, e) && ue("invalid signature\n" + v.id) : ue("invalid publicKey hex string\n" + s.uri + "\n" + e);
	}) : (a = !0, ue(d.uri + " is unsigned"));
	let y = await ol(t), b = !t.sameTerm(y), x = A.the(y, O.dct("created"), null, y.doc()) || A.the(t, O.dct("created"), null, t.doc()), S = R.createElement("tr");
	a && S.setAttribute("style", "background-color: red"), S.AJAR_date = x.value, S.AJAR_subject = t;
	let C = R.createElement("td");
	if (S.appendChild(C), r.authorDateOnLeft) vu(C, s, st(x.value), t);
	else {
		let e = R.createElement("img");
		e.setAttribute("style", "max-height: 2.5em; max-width: 2.5em; border-radius: 0.5em; margin: auto;"), it(e, s), C.appendChild(e);
	}
	let w = st(x.value);
	b && (w += " ... " + st(c.value));
	let T = S.appendChild(R.createElement("td"));
	r.authorDateOnLeft || function(e, t, n, r) {
		let i = e.appendChild(gu(hu(t), t));
		t.uri && A.fetcher.nowOrWhenFetched(t.doc(), void 0, function(e, n) {
			i.textContent = _u(t);
		});
		let a = e.appendChild(gu(n, r));
		a.style.fontSize = "80%", a.style.marginLeft = "1em", e.appendChild(R.createElement("br"));
	}(T, s, w, t);
	let ee = f ? f.value.trim() : "??? no content?", E = /^https?:\/[^ <>]*$/i.test(ee), D = null;
	if (E) {
		if (/\.(gif|jpg|jpeg|tiff|png|svg)$/i.test(ee) && r.expandImagesInline) {
			let e = function(e, t) {
				let n = R.createElement("img"), r = "10";
				t.inlineImageHeightEms && (r = ("" + t.inlineImageHeightEms).trim()), n.setAttribute("style", "max-height: " + r + "em; border-radius: 1em; margin: 0.7em;"), e && n.setAttribute("src", e);
				let i = R.createElement("a");
				return i.setAttribute("href", e), i.setAttribute("target", "images"), i.appendChild(n), me(n, $rdf.sym(e)), i;
			}(ee, r);
			T.appendChild(e);
		} else {
			let e = T.appendChild(R.createElement("a"));
			D = e.appendChild(R.createElement("p")), e.href = ee, D.textContent = ee, T.appendChild(e);
		}
	} else D = R.createElement("p"), T.appendChild(D), D.textContent = ee;
	if (D) {
		let e = o ? vl(s) : n ? "#e8ffe8" : "white";
		D.setAttribute("style", mu + "background-color: " + e + ";");
	}
	let te = await fu(t, t.doc());
	te.children.length && (T.appendChild(R.createElement("br")), T.appendChild(te));
	let ne = R.createElement("td");
	S.appendChild(ne);
	let k = tt(R, F.iconBase + "noun_243787.svg", "...");
	return ne.appendChild(k), k.addEventListener("click", async function(n) {
		if (S.toolTR) {
			S.parentNode.removeChild(S.toolTR), delete S.toolTR;
			return;
		}
		let a = R.createElement("tr"), o = await pu(t, S, {
			...i,
			chatOptions: r
		}, e);
		o.style = "border: 0.05em solid #888; border-radius: 0 0 0.7em 0.7em;  border-top: 0; height:3.5em; background-color: #fff;", S.nextSibling ? S.parentElement.insertBefore(a, S.nextSibling) : S.parentElement.appendChild(a), S.toolTR = a, a.appendChild(R.createElement("td"));
		let s = a.appendChild(R.createElement("td"));
		a.appendChild(R.createElement("td")), s.appendChild(o);
	}), h && r.showThread && ne.appendChild(tt(R, F.iconBase + "noun_1180164.svg", "see thread", (e) => {
		r.showThread(h, r);
	})), S;
}
async function bu(e, t, n, r) {
	let i = e.parentNode, a = xu(n, i, r, n.options, await sl(t));
	i.insertBefore(a, e), a.originalRow = e, e.style.visibility = "hidden";
}
function xu(e, t, n, r, i) {
	async function a(e) {
		await o(h.value, !0);
	}
	async function o(a, o) {
		o && (h.setAttribute("style", mu + "color: #bbb;"), h.disabled = !0);
		let s;
		try {
			s = await e.updateMessage(a, i, null, r.thread);
		} catch (e) {
			(n.statusArea || d).appendChild(ot(R, "Error writing message: " + e));
			return;
		}
		await async function(a, s) {
			if (await Su(e, t, a, !1, r, n), i) {
				let e = d.originalRow;
				e.parentNode ? e.parentNode.removeChild(e) : (ue("No parentNode on old message " + e.textContent), e.style.backgroundColor = "#fee", e.style.visibility = "hidden"), d.parentNode.removeChild(d);
			} else o && (h.value = "", h.setAttribute("style", mu), h.disabled = !1, h.scrollIntoView(r.newestFirst), h.focus(), h.select());
		}(s, a);
	}
	function s(e) {
		let n = t.chatDocument.dir().uri;
		at(A.fetcher, e, n + "Files", n + "Pictures", async function(e, t) {
			await o(t);
		});
	}
	let c = async function(e) {
		for (let t of e) await o(t);
	}, l, u;
	i ? (l = A.anyValue(i, O.dct("created"), null, i.doc()), u = F.iconBase + "noun_1180158.svg") : (u = F.iconBase + "noun_383448.svg", l = "9999-01-01T00:00:00Z");
	let d = R.createElement("tr"), f = R.createElement("td"), p = R.createElement("td"), m = R.createElement("td");
	d.appendChild(f), d.appendChild(p), d.appendChild(m), d.AJAR_date = l;
	let h, g;
	return cn({
		div: p,
		dom: R
	}).then((t) => {
		(function() {
			if (r.menuHandler) {
				let e = tt(R, F.iconBase + "noun_243787.svg", "More");
				e.setAttribute("style", M.buttonStyle + "float: right;"), m.appendChild(e);
			}
			r.menuHandler;
			let t = j.currentUser();
			if (vu(f, t, "", null), h = R.createElement("textarea"), p.innerHTML = "", p.appendChild(h), h.rows = 3, i && (h.value = A.anyValue(i, O.sioc("content"), null, i.doc())), h.setAttribute("style", mu + "background-color: #eef;"), h.addEventListener("keydown", async function(e) {
				e.code === "Enter" && (!e.shiftKey && !r.shiftEnterSendsMessage || e.shiftKey && r.shiftEnterSendsMessage) && await a(e);
			}, !1), pe(h, c, s), m.innerHTML = "", g = tt(R, u, "Send"), g.style.float = "right", g.addEventListener("click", (e) => a(), !1), m.appendChild(g), i) {
				let e = m.appendChild(ge(R));
				e.style.float = "left", e.addEventListener("click", (e) => function(e) {
					e.originalRow.style.visibility = "visible", e.parentNode.removeChild(e);
				}(d), !1), m.appendChild(e);
			}
			let n = e.dateFolder.leafDocumentFromDate(/* @__PURE__ */ new Date());
			p.appendChild(yr.cameraButton(R, A, function() {
				return $rdf.sym(n.dir().uri + "Image_" + Date.now() + ".png");
			}, async function(e) {
				e && await o(e.uri);
			})), pl(e.channel, e.channel.doc());
		})(), Object.assign(t, n), nu(t).then((e) => {});
	}), d;
}
async function Su(e, t, n, r, i, a) {
	let o = await yu(e, n, r, i, a);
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
async function Cu(e, t, n, r) {
	async function i(e, t) {
		let n = {}, r, i;
		for (r = t.firstChild; r; r = r.nextSibling) r.AJAR_subject && (n[r.AJAR_subject.uri] = !0);
		let o = A.each(e, O.wf("message"), null, t.chatDocument), s = {};
		for (let e of o) s[e.uri] = !0, n[e.uri] || await a(e, t);
		for (r = t.firstChild; r;) i = r.nextSibling, r.AJAR_subject && !s[r.AJAR_subject.uri] && t.removeChild(r), r = i;
		for (r = t.firstChild; r; r = r.nextSibling) r.AJAR_subject && he(r);
	}
	async function a(e, t) {
		if (cl(e) && !r.showDeletedMessages) return;
		let n = A.any(null, O.sioc("has_member"), e, e.doc()), i = A.any(e, O.sioc("id"), null, e.doc());
		if (i && !n && (n = A.any(null, O.sioc("has_member"), i, e.doc())), r.thread) {
			if (!A.holds(e, O.sioc("has_reply"), r.thread) && !(n && n.sameTerm(r.thread))) return;
		} else if (n) return;
		t.fresh || await Su(m, t, e, t.fresh, r, v);
	}
	async function o(e) {
		let t = e ? x : S, n = t.messageTable.date;
		if (e && x.limit && n <= x.limit) return y || await d(), !0;
		if ((n = await h.loadPrevious(n, e)) || e || y || await d(), !n) return !0;
		let r = !1;
		if (!e) {
			let e = h.leafDocumentFromDate(/* @__PURE__ */ new Date());
			r = h.leafDocumentFromDate(n).sameTerm(e);
		}
		let i = await s(n, r);
		return t.messageTable = i, (e ? p : !p) ? g.appendChild(i) : g.insertBefore(i, g.firstChild), r;
	}
	async function s(t, n) {
		let r = h.leafDocumentFromDate(t);
		try {
			await A.fetcher.createIfNotExists(r);
		} catch (i) {
			let a = e.createElement("table").appendChild(e.createElement("tr"));
			return i.response && i.response.status && i.response.status === 404 ? await c(t, n) : (P("*** Error NON 404 for chat file " + r), a.appendChild(ot(e, i, "pink")), a);
		}
		return await c(t, n);
	}
	async function c(t, n) {
		let i = e.createElement("table");
		i.style.width = "100%", i.extendBackwards = async function() {
			let e = await o(!0);
			return e ? i.initial = !0 : i.extendedBack = !0, e;
		}, i.extendForwards = async function() {
			return await o(!1);
		}, i.date = t;
		let s = h.leafDocumentFromDate(t);
		if (i.chatDocument = s, i.fresh = !1, i.setAttribute("style", "width: 100%;"), n) {
			i.final = !0, y = i, S.messageTable = i;
			let e = xu(m, i, v, r);
			p ? i.insertBefore(e, i.firstChild) : i.appendChild(e), i.inputRow = e;
		}
		{
			let n = e.createElement("tr"), a = n.appendChild(e.createElement("td"));
			a.style = "text-align: center; vertical-align: middle; color: #888; font-style: italic;", a.textContent = st(t.toISOString(), !0);
			let o = n.appendChild(e.createElement("td"));
			r.includeRemoveButton && o.appendChild(ge(e, (e) => {
				g.parentNode.removeChild(g);
			})), i.extendedForwards = !1, p ? i.appendChild(n) : i.insertBefore(n, i.firstChild);
		}
		let c = A.statementsMatching(null, O.wf("message"), null, s);
		!n && c.length;
		for (let e of c) await a(e.object, i);
		return i.fresh = !0, i;
	}
	async function l() {
		let e = h.leafDocumentFromDate(/* @__PURE__ */ new Date());
		if (!e.sameTerm(S.messageTable.chatDocument)) {
			y.inputRow && (y.removeChild(y.inputRow), delete y.inputRow);
			let t = S.messageTable.chatDocument;
			if (await d(), !A.holds(t, O.rdfs("seeAlso"), e, t)) {
				let n = [u(t, O.rdfs("seeAlso"), e, t)];
				try {
					A.updater.update([], n);
				} catch (e) {
					alert("Unable to link old chat file to new one:" + e);
				}
			}
		}
	}
	async function d() {
		let e = /* @__PURE__ */ new Date(), t = h.leafDocumentFromDate(e), r = await s(e, !0);
		return g.appendChild(r), g.refresh = async function() {
			await l(/* @__PURE__ */ new Date()), await i(n, r), (
			// src/chat/infinite.js
			function(e) {
				"Notification" in window ? Notification.permission === "granted" ? new Notification(e) : Notification.permission !== "denied" && Notification.requestPermission().then(function(t) {
					t === "granted" && new Notification(e);
				}) : ue("This browser does no t support desktop notification");
			})(n);
		}, A.updater.addDownstreamChangeListener(t, g.refresh), y = r, S.messageTable = y, r;
	}
	async function f(e, t) {
		if (C) return;
		C = !0;
		let n = !t, i;
		for (; g.scrollTop < 150 && x.messageTable && !x.messageTable.initial && x.messageTable.extendBackwards;) {
			if (g.scrollHeight === 0) {
				setTimeout(f, 2e3), C = !1;
				return;
			}
			let e = g.scrollHeight - g.scrollTop;
			if (i = await x.messageTable.extendBackwards(), n && (g.scrollTop = g.scrollHeight - e), t && t(), i) break;
		}
		for (; r.selectedMessage && g.scrollHeight - g.scrollTop - g.clientHeight < 150 && S.messageTable && !S.messageTable.final && S.messageTable.extendForwards;) {
			let e = g.scrollTop;
			if (i = await S.messageTable.extendForwards(), n && (g.scrollTop = e), t && t(), i) break;
		}
		C = !1;
	}
	r ||= {}, r.authorDateOnLeft = !1;
	let p = r.newestFirst === "1" || r.newestFirst === !0, m = new il(n, r), h = m.dateFolder, g = e.createElement("div");
	m.div = g;
	let _ = g.appendChild(e.createElement("div")), v = {
		dom: e,
		statusArea: _,
		div: _
	}, y, b, x = { messageTable: null }, S = { messageTable: null };
	if (r.thread) {
		let e = r.thread;
		if (b = A.any(null, O.sioc("has_reply"), e, e.doc())) {
			let e = A.any(b, O.dct("created"), null, b.doc());
			e && (x.limit = new Date(e.value));
		}
	}
	let C = !1;
	return await async function() {
		function e() {
			o && o.selectedElement && o.selectedElement.scrollIntoView({ block: "center" });
		}
		let t, n, i;
		r.selectedMessage && (n = r.selectedMessage.doc()), b && (i = b.doc());
		let a = n || i;
		if (a) {
			let e = /* @__PURE__ */ new Date();
			t = h.leafDocumentFromDate(e).sameTerm(a);
		}
		let o;
		a && !t ? (o = await s(h.dateFromLeafDocument(a), t), g.appendChild(o), x.messageTable = o, S.messageTable = o, e(), setTimeout(e, 1e3)) : (await d(), x.messageTable = y, S.messageTable = y), await f(null, function() {
			r.selectedElement ? r.selectedElement.scrollIntoView({ block: "center" }) : y.inputRow.scrollIntoView && y.inputRow.scrollIntoView(p);
		}), g.addEventListener("scroll", f), r.solo && document.body.addEventListener("scroll", f);
	}(), g;
}
// src/lib/preferences.js
var wu = /* @__PURE__ */ e({
	get: () => ed,
	getPreferencesForClass: () => od,
	recordPersonalDefaults: () => rd,
	recordSharedPreferences: () => nd,
	renderPreferencesForm: () => id,
	set: () => td,
	value: () => Eu
}), Tu = A, Eu = [];
function ed(e) {
	return Eu[e];
}
function td(e, t) {
	if (typeof t != "string") throw P("Non-string value of preference " + e + ": " + t), Error("Non-string value of preference " + e + ": " + t);
	this.value[e] = t;
}
function nd(e, t) {
	return new Promise(function(n, r) {
		let i = Tu.any(e, O.ui("sharedPreferences"));
		if (i) t.sharedPreferences = i, n(t);
		else {
			Tu.updater.editable(e.doc()) || (P(` Cant make shared preferences, may not change ${e.doc}`), n(t));
			let i = E(e.doc().uri + "#SharedPreferences"), a = [u(e, O.ui("sharedPreferences"), i, e.doc())];
			P("Creating shared preferences " + i), Tu.updater.update([], a, function(e, a, o) {
				a ? (t.sharedPreferences = i, n(t)) : r(/* @__PURE__ */ Error("Error creating shared prefs: " + o));
			});
		}
	});
}
function rd(e, t) {
	return new Promise(function(n, r) {
		t.me ? ln(t).then((t) => {
			if (!t.preferencesFile) {
				P("Not doing private class preferences as no access to preferences file. " + t.preferencesFileError);
				return;
			}
			let i = Tu.each(null, O.solid("forClass"), e, t.preferencesFile), a = [], o, s;
			if (i.length) {
				if (i.forEach((e) => {
					o ||= Tu.any(e, O.solid("personalDefaults"));
				}), o) {
					t.personalDefaults = o, n(t);
					return;
				}
				o = xe(t.preferencesFile), s = i[0];
			} else s = xe(t.preferencesFile), a = [u(s, O.rdf("type"), O.solid("TypeRegistration"), t.preferencesFile), u(s, O.solid("forClass"), e, t.preferencesFile)];
			o = xe(t.preferencesFile), a.push(u(s, O.solid("personalDefaults"), o, t.preferencesFile)), Tu.updater.update([], a, function(i, a, s) {
				a ? (t.personalDefaults = o, n(t)) : r(/* @__PURE__ */ Error("Setting preferences for " + e + ": " + s));
			});
		}, (e) => {
			r(e);
		}) : n(t);
	});
}
function id(e, t, n, r) {
	let i = r.dom.createElement("div");
	return fl(e, e.doc(), r.me).then((a) => {
		let o = r.dom;
		function s(e) {
			i.appendChild(o.createElement("h5")).textContent = e;
		}
		s("My view of this " + r.noun), we(o, i, {}, a, n, e.doc(), (e, t) => {
			e || rt(r, t);
		}), s("Everyone's  view of this " + r.noun), nd(e, r).then((r) => {
			let a = r.sharedPreferences;
			we(o, i, {}, a, n, e.doc(), (e, t) => {
				e || rt(r, t);
			}), s("My default view of any " + r.noun), rd(t, r).then((e) => {
				we(o, i, {}, e.personalDefaults, n, e.preferencesFile, (t, n) => {
					t || rt(e, n);
				});
			}, (e) => {
				rt(r, e);
			});
		});
	}, (e) => {
		i.appendChild(ot(r.dom, e));
	}), i;
}
function ad(e) {
	return e.datatype ? e.datatype.equals(O.xsd("boolean")) ? e.value === "1" : e.datatype.equals(O.xsd("dateTime")) || e.datatype.equals(O.xsd("date")) ? new Date(e.value) : e.datatype.equals(O.xsd("integer")) || e.datatype.equals(O.xsd("float")) || e.datatype.equals(O.xsd("decimal")) ? Number(e.value) : e.value : e;
}
function od(e, t, n, r) {
	return new Promise(function(i, a) {
		nd(e, r).then((r) => {
			let o = r.sharedPreferences;
			if (r.me) fl(e, e.doc(), r.me).then((e) => {
				rd(t, r).then((t) => {
					let r = [], a = t.personalDefaults;
					n.forEach((t) => {
						let n = Tu.any(e, t) || Tu.any(o, t) || Tu.any(a, t);
						n && (r[t.uri] = ad(n));
					}), i(r);
				}, a);
			}, a);
			else {
				let e = [];
				n.forEach((t) => {
					let n = Tu.any(o, t);
					n && (e[t.uri] = ad(n));
				}), i(e);
			}
		});
	});
}
// src/lib/table.js
var sd = {
	icons: F,
	log: r,
	ns: O,
	utils: n,
	widgets: nt
};
function cd(e, t) {
	let n = t.sourceDocument, r = t.tableClass, i = t.query, a = sd.ns, o = A, s = {}, c = {
		"http://www.w3.org/2002/07/owl#sameAs": !0,
		"http://www.w3.org/1999/02/22-rdf-syntax-ns#type": !0
	}, l = {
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
	}, u = {
		"http://www.w3.org/2001/XMLSchema#dateTime": !0,
		"http://www.w3.org/2001/XMLSchema#date": !0
	}, d = {
		"http://xmlns.com/foaf/0.1/Image": !0,
		"http://purl.org/dc/terms/Image": !0
	}, f = t.keyVariable || "?_row", p = 0, m, h, g, _, y = null, b = null, x = e.createElement("div");
	x.className = "tableViewPane", x.appendChild(function() {
		let t = e.createElement("table");
		t.setAttribute("class", "toolbar");
		let n = e.createElement("tr");
		return g = e.createElement("td"), n.appendChild(g), _ = e.createElement("td"), n.appendChild(_), t.appendChild(n), t;
	}());
	let S = e.createElement("div");
	x.appendChild(S), x.refresh = function() {
		F(C.query, C.logicalRows, C.columns, C);
	};
	let C;
	if (i) C = _e(i), S.appendChild(C);
	else {
		let t = function() {
			let e, t, i = function() {
				let e = {}, t = o.statementsMatching(void 0, sd.ns.rdf("type"), r, n), i = {};
				for (let n = 0; n < t.length; ++n) {
					let r = t[n].object;
					if (r.termType !== "NamedNode") continue;
					let a = ne(e, r);
					r.uri in i || (i[r.uri] = []), i[r.uri].push(t[n].subject), a.addUse();
				}
				return [i, e];
			}();
			e = i[0], t = i[1];
			for (let n in e) {
				let r = e[n];
				j(t[n], r);
			}
			return [new ee(null), D(t)];
		}();
		m = t[0], h = t[1], r || g.appendChild(function(t, n) {
			let r = e.createElement("div");
			r.appendChild(e.createTextNode("Select type: "));
			let i = e.createElement("select");
			i.appendChild(te("All types", "null"));
			for (let e in n) i.appendChild(te(n[e].getLabel(), e));
			return i.addEventListener("click", function() {
				let e;
				e = i.value === "null" ? t : n[i.value], function(e) {
					w(e);
				}(e);
			}, !1), r.appendChild(i), r;
		}(m, h)), b = function(e) {
			let t = -1, n = null, r;
			for (r in e) {
				let i = e[r];
				i.useCount > t && (n = i, t = i.useCount);
			}
			return n;
		}(h), w(b || m);
	}
	return x;
	function w(t) {
		var n, r;
		T(_), _.appendChild(function(t) {
			let n = e.createElement("div"), r = t.getUnusedColumns();
			if (r.sort(function(e, t) {
				let n = e.sortKey(), r = t.sortKey();
				return (n > r) - (n < r);
			}), r.length > 0) {
				n.appendChild(e.createTextNode("Add column: "));
				let i = e.createElement("select");
				i.appendChild(te("", "-1"));
				for (let e = 0; e < r.length; ++e) {
					let t = r[e];
					i.appendChild(te(t.getLabel(), "" + e));
				}
				n.appendChild(i), i.addEventListener("click", function() {
					let e = Number(i.value);
					e >= 0 && (t.addColumn(r[e]), w(t));
				}, !1);
			}
			return n;
		}(t)), function(e, t) {
			y && (y.running = !1);
			let n = _e(e, t);
			T(S), S.appendChild(n), y = e;
		}((n = new v(), r = o.variable(f.slice(1)), function(e, t) {
			let n = t.getColumns();
			for (let t = 0; t < n.length; ++t) {
				let r = o.variable("_col" + t);
				e.vars.push(r), n[t].setVariable(r);
			}
		}(n, t), function(e, t, n) {
			let r = n.type;
			r ||= o.variable("_any"), e.pat.add(t, sd.ns.rdf("type"), r);
		}(n, r, t), function(e, t, n) {
			let r = n.getColumns();
			for (let n = 0; n < r.length; ++n) {
				let i = r[n], a = o.formula();
				a.add(t, i.predicate, i.getVariable()), e.pat.optional.push(a);
			}
		}(n, r, t), n), t);
	}
	function T(e) {
		for (; e.childNodes.length > 0;) e.removeChild(e.childNodes[0]);
	}
	function ee(e) {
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
			return N(this.type);
		}, this.addUse = function() {
			this.useCount += 1;
		};
	}
	function E() {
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
			return t && t.hints && this.variable && t.hints[this.variable.toNT()] ? t.hints[this.variable.toNT()] : {};
		}, this.getLabel = function() {
			return this.getHints().label ? this.getHints().label : this.predicate ? this.predicate.sameTerm(a.rdf("type")) && this.superClass ? N(this.superClass, !0) : N(this.predicate) : this.variable ? this.variable.toString() : "unlabeled column?";
		}, this.setPredicate = function(e, t, n) {
			t ? (this.inverse = e, this.constraints = this.constraints.concat(o.each(e, sd.ns.rdfs("domain"))), e.sameTerm(a.rdfs("subClassOf")) && n.termType === "NamedNode" && (this.superClass = n, this.alternatives = o.each(void 0, a.rdfs("subClassOf"), n))) : (this.predicate = e, this.constraints = this.constraints.concat(o.each(e, sd.ns.rdfs("range"))));
		}, this.getConstraints = function() {
			return this.constraints;
		}, this.filterFunction = function() {
			return !0;
		}, this.sortKey = function() {
			return this.getLabel().toLowerCase();
		}, this.isImageColumn = function() {
			for (let e = 0; e < this.constraints.length; e++) if (this.constraints[e].uri in d) return !0;
			return !1;
		};
	}
	function D(e, t) {
		let n = [];
		for (let r in e) {
			let i = e[r];
			(!t || t(r, i)) && n.push(i);
		}
		return n;
	}
	function te(t, n) {
		let r = e.createElement("option");
		return r.setAttribute("value", n), r.appendChild(e.createTextNode(t)), r;
	}
	function O(e, t) {
		let n;
		return t.uri in e ? n = e[t.uri] : ((n = new E()).setPredicate(t), e[t.uri] = n), n;
	}
	function ne(e, t) {
		let n;
		return t.uri in e ? n = e[t.uri] : (n = new ee(t), e[t.uri] = n), n;
	}
	function k(e, t) {
		let r = o.statementsMatching(e, void 0, void 0, n), i = {};
		for (let e = 0; e < r.length; ++e) {
			let n = r[e].predicate;
			if (n.uri in c) continue;
			let a = O(t, n);
			a.checkValue(r[e].object), i[n.uri] = a;
		}
		return i;
	}
	function j(e, t) {
		let n = {};
		for (let e = 0; e < t.length; ++e) {
			let r = k(t[e], n);
			for (let e in r) r[e].addUse();
		}
		let r = D(n);
		r.sort(function(e, t) {
			return (e.useCount < t.useCount) - (e.useCount > t.useCount);
		}), e.allColumns = r;
	}
	function ie(t, n) {
		let r = e.createElement("a");
		return r.appendChild(e.createTextNode("[x]")), r.addEventListener("click", function() {
			t.removeColumn(n), w(t);
		}, !1), r;
	}
	function ae(e, t) {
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
	function oe(e, t) {
		for (let n = 0; n < e.length; ++n) ae(e[n], t);
	}
	function se(e, t, n) {
		function r(e) {
			return e ? e.termType === "Literal" ? e.value.toLowerCase() : e.termType === "NamedNode" ? N(e).toLowerCase() : e.value.toLowerCase() : "";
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
			let n = r(e), i = r(t);
			return n < i ? -1 : +(n > i);
		}, n);
	}
	function ce(t, n, r) {
		let i = e.createElement("div"), a = e.createElement("input");
		a.setAttribute("type", "text"), a.style.width = "70%", i.appendChild(a);
		let o = e.createElement("span");
		o.appendChild(e.createTextNode("▼")), o.addEventListener("click", function() {
			se(t, r, !1);
		}, !1), i.appendChild(o);
		let s = e.createElement("span");
		s.appendChild(e.createTextNode("▲")), s.addEventListener("click", function() {
			se(t, r, !0);
		}, !1), i.appendChild(s);
		let c = null;
		return r.filterFunction = function(e) {
			if (!c) return !0;
			if (e) {
				let t;
				return t = e.termType === "Literal" ? e.value : e.termType === "NamedNode" ? N(e) : "", t.toLowerCase().indexOf(c) >= 0;
			}
			return !1;
		}, a.addEventListener("keyup", function() {
			c = a.value === "" ? null : a.value.toLowerCase(), oe(t, n);
		}, !1), i;
	}
	function le(t, n, r, i) {
		let a = e.createElement("div"), o = e.createElement("select"), s = {};
		for (let e = 0; e < i.length; ++e) {
			let t = i[e];
			s[t.uri] = !0;
		}
		let c = fe(r).initialSelection;
		c && (s = c), o.setAttribute("multiple", "true");
		for (let e = 0; e < i.length; ++e) {
			let t = i[e], n = te(N(t), e);
			s[t.uri] && (n.selected = !0), o.appendChild(n);
		}
		return a.appendChild(o), r.filterFunction = function(e) {
			return !s || e && s[e.uri];
		}, o.addEventListener("click", function() {
			{
				s = {};
				let e = o.options;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], r = Number(n.value);
					e[t].selected && (s[i[r].uri] = !0);
				}
			}
			oe(t, n);
		}, !0), a;
	}
	function M(t, n, r) {
		let i = e.createElement("div"), a = e.createElement("input");
		a.setAttribute("type", "text"), a.style.width = "40px", i.appendChild(a);
		let o = e.createElement("input");
		o.setAttribute("type", "text"), o.style.width = "40px", i.appendChild(o);
		let s = null, c = null;
		function l() {
			s = a.value === "" ? null : Number(a.value), c = o.value === "" ? null : Number(o.value), oe(t, n);
		}
		return r.filterFunction = function(e) {
			return e &&= Number(e), !(s && (!e || e < s) || c && (!e || e > c));
		}, a.addEventListener("keyup", l, !1), o.addEventListener("keyup", l, !1), i;
	}
	function ue(e, t, n) {
		if (n.superClass && n.alternatives.length > 0) return le(e, t, n, n.alternatives);
		let r = n.getConstraints(), i;
		for (let a = 0; a < r.length; a++) {
			if (i = r[a], n.checkedAnyValues && n.possiblyNumber || i.uri in l) return M(e, t, n);
			if (i.uri === "http://www.w3.org/2000/01/rdf-schema#Literal") return ce(e, t, n);
			let s = o.each(i, sd.ns.owl("oneOf"));
			if (s.length > 0) return le(e, t, n, s.elements);
		}
		return n.checkedAnyValues && n.possiblyNumber ? M(e, t, n) : n.possiblyLiteral ? ce(e, t, n) : null;
	}
	function de(t, n, r) {
		r ||= {};
		let i = e.createElement("a"), a = r.linkFunction;
		return i.setAttribute("href", t), i.appendChild(e.createTextNode(n)), a ? i.addEventListener("click", function(e) {
			e.preventDefault(), e.stopPropagation();
			let t = re(e).getAttribute("href");
			t || P("No href found \n"), a(t);
		}, !0) : i.addEventListener("click", sd.widgets.openHrefInOutlineMode, !0), i;
	}
	function fe(e) {
		return t && t.hints && e.variable && t.hints[e.variable.toNT()] ? t.hints[e.variable.toNT()] : {};
	}
	function pe(t, n) {
		let r = fe(n), i = r.cellFormat;
		if (i) switch (i) {
			case "shortDate": return e.createTextNode(sd.widgets.shortDate(t.value));
		}
		else if (t.termType === "Literal") {
			if (t.datatype) {
				if (u[t.datatype.uri]) return e.createTextNode(sd.widgets.shortDate(t.value));
				if (l[t.datatype.uri]) {
					let n = e.createElement("span");
					return n.textContent = t.value, n.setAttribute("style", "text-align: right"), n;
				}
			}
			return e.createTextNode(t.value);
		} else if (t.termType === "NamedNode" && n.isImageColumn()) return function(t) {
			let n = e.createElement("img");
			return n.setAttribute("src", t.uri), n.style.height = "40px", n;
		}(t);
		else if (t.termType === "NamedNode" || t.termType === "BlankNode") return function(e, t) {
			let n = !1;
			return e.uri && (n = e.uri.match(/^mailto:(.*)/)), n ? de(e.uri, n[1], t) : de(e.uri, N(e), t);
		}(t, r);
		else if (t.termType === "Collection") {
			let r = e.createElement("span");
			return r.appendChild(e.createTextNode("[")), t.elements.forEach(function(t) {
				r.appendChild(pe(t, n)), r.appendChild(e.createTextNode(", "));
			}), r.removeChild(r.lastChild), r.appendChild(e.createTextNode("]")), r;
		} else return e.createTextNode("unknown termtype '" + t.termType + "'!");
	}
	function me(e, t) {
		let n = null;
		if (e.termType === "Literal") n = "value";
		else if (e.termType === "NamedNode") n = "uri";
		else return t.indexOf(e) >= 0;
		let r = 0;
		for (; r < t.length; ++r) if (t[r].termType === e.termType && t[r][n] === e[n]) return !0;
		return !1;
	}
	function he(e) {
		if ("uri" in e) return e.uri;
		if ("_subject_id" in e) return e._subject_id;
		{
			let t = "" + p;
			return e._subject_id = t, ++p, t;
		}
	}
	function F(n, r, i, a) {
		n.running = !0;
		let c = Date.now(), l = e.createElement("tr");
		a.appendChild(l), l.textContent = "Loading ...";
		for (let e = 0; e < r.length; e++) r[e].original = !0, r[e].originalValues || (r[e].originalValues = r[e].values), r[e].values = {};
		o.query(n, function(t) {
			if (!n.running) return;
			l.textContent += ".";
			let o = null, c = null, u;
			if (f in t && (c = t[f], (u = he(c)) in s && (o = s[u])), !o) {
				let t = e.createElement("tr");
				a.appendChild(t), o = {
					_htmlRow: t,
					_subject: c,
					values: {}
				}, r.push(o), c && (s[u] = o);
			}
			delete o.original, function(t, n, r) {
				let i, a = !1;
				for (i in r) {
					let e = r[i];
					i in t.values || (t.values[i] = []), me(e, t.values[i]) || (t.values[i].push(e), a = !0);
				}
				a && (T(t._htmlRow), function(t, n, r, i) {
					let a = e.createElement("td");
					n._subject && "uri" in n._subject && a.appendChild(de(n._subject.uri, "→")), t.appendChild(a);
					for (let i = 0; i < r.length; ++i) {
						let a = r[i], o = e.createElement("td"), s, c = a.getKey();
						if (c in n.values) {
							let t = n.values[c], r = !1;
							n.originalValues && n.originalValues[c] && t.length !== n.originalValues[c].length && (r = !0);
							for (let i = 0; i < t.length; ++i) {
								let l = t[i];
								n.originalValues && n.originalValues[c] && n.originalValues[c].length > i && (s = n.originalValues[c][i], l.toString() !== s.toString() && (r = !0)), o.appendChild(pe(l, a)), i !== t.length - 1 && o.appendChild(e.createTextNode(",\n")), r && (o.style.background = "#efe");
							}
						}
						t.appendChild(o);
					}
					return n._htmlRow = t, t;
				}(t._htmlRow, t, n)), ae(t, n);
			}(o, i, t);
		}, void 0, function() {
			l && l.parentNode && l.parentNode.removeChild && (l.parentNode.removeChild(l), l = null);
			let e = Date.now() - c;
			P("Query done: " + r.length + " rows, " + e + "ms");
			for (let e = r.length - 1; e >= 0; e--) if (r[e].original) {
				P("   deleting row " + r[e]._subject);
				let t = r[e]._htmlRow;
				t.parentNode.removeChild(t), delete s[he(r[e]._subject)], r.splice(e, 1);
			}
			t.sortBy && se(r, function(e, t) {
				for (let n in e) {
					let r = e[n];
					if (r.variable.toNT() === t) return r;
				}
				throw Error(`getColumnForVariable: no column for variable ${t}`);
			}(i, t.sortBy), t.sortReverse), t.onDone && t.onDone(x);
		});
	}
	function ge(e, t) {
		sd.log.debug(">> processing formula");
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
		for (let n = 0; n < t.optional.length; ++n) sd.log.debug("recurse to optional subformula " + n), ge(e, t.optional[n]);
		sd.log.debug("<< finished processing formula");
	}
	function _e(t, n) {
		let r;
		r = i ? function(e) {
			let t = [], n = {};
			for (let r = 0; r < e.vars.length; ++r) {
				let i = new E(), a = e.vars[r];
				sd.log.debug("column " + r + " : " + a), i.setVariable(a), n[a] = i, t.push(i);
			}
			return ge(n, e.pat), t;
		}(t) : n.getColumns();
		let a = [], o = e.createElement("table");
		return o.appendChild(function(t, n) {
			let r = e.createElement("tr"), i = e.createElement("th");
			r.appendChild(i);
			for (let i = 0; i < t.length; ++i) {
				let a = e.createElement("th"), o = t[i];
				a.appendChild(e.createTextNode(o.getLabel())), n && a.appendChild(ie(n, o)), r.appendChild(a);
			}
			return r;
		}(r, n)), o.appendChild(function(t, n) {
			let r = e.createElement("tr");
			r.className = "selectors", r.appendChild(e.createElement("td"));
			for (let i = 0; i < n.length; ++i) {
				let a = e.createElement("td"), o = ue(t, n, n[i]);
				o && a.appendChild(o), r.appendChild(a);
			}
			return r;
		}(a, r)), o.logicalRows = a, o.columns = r, o.query = t, F(t, a, r, o), o;
	}
}
// src/lib/tabs.ts
var ld = /* @__PURE__ */ e({
	TabWidgetElement: () => ud,
	tabWidget: () => fd
}), ud = class extends HTMLElement {
	bodyContainer;
	refresh;
	tabContainer;
}, dd = "#ddddcc";
function fd(e) {
	let t = e.subject, n = e.dom || document, r = parseInt(e.orientation || "0"), i = e.backgroundColor || dd, a = r & 2, o = r & 1, s = e.onClose, [c, l] = function(e) {
		let t = 0;
		for (let n = 0; n < 3; n++) t += parseInt(e.slice(n * 2 + 1, n * 2 + 3), 16);
		return t > 384;
	}(i) ? [pd(i, "#ffffff", .3), "#000000"] : [pd(i, "#000000", .3), "#ffffff"], u = `display: grid; width: auto; height: 100%; border: 0.1em; border-style: solid; border-color: ${c}; padding: 1em;`, d = n.createElement("div");
	d.setAttribute("style", M.tabsRootElement), d.style.flexDirection = (o ? "row" : "column") + (a ? "-reverse" : "");
	let f = d.appendChild(n.createElement("nav"));
	f.setAttribute("style", M.tabsNavElement);
	let p = d.appendChild(n.createElement("div"));
	p.setAttribute("style", M.tabsMainElement);
	let m = f.appendChild(n.createElement("ul"));
	m.setAttribute("style", M.tabContainer), m.style.flexDirection = `${o ? "column" : "row"}`;
	let h = p;
	d.tabContainer = m, d.bodyContainer = h;
	let g = [
		"0.2em",
		"0.2em",
		"0",
		"0"
	], _ = `border-radius: ${g.concat(g).slice(r, r + 4).join(" ")};`, v = [
		"0.3em",
		"0.3em",
		"0",
		"0.3em"
	], y = v.concat(v).slice(r, r + 4), b = `margin: ${y.join(" ")};`, x = `padding: ${y.join(" ")};`, S = _ + `position: relative; padding: 0.7em; max-width: 20em; color: ${l};`, C = `${S + b} opacity: 50%; background-color: ${i};`, w = `${S + b} background-color: ${c};`, T = "height: 100%; width: 100%;";
	if (d.refresh = E, E(), !e.startEmpty && m.children.length && e.selectedTab) {
		let t = Array.from(m.children).map((e) => e.firstChild).find((t) => t.dataset.name === e.selectedTab), n = e.selectedTab.uri, r = Array.from(m.children).find((e) => e.subject && e.subject.uri && e.subject.uri === n) || t || m.children[0], i = r.firstChild;
		i?.click ? i.click() : r instanceof HTMLElement && r.click();
	} else if (!e.startEmpty) {
		let e = m.children[0], t = e?.firstChild;
		t?.click ? t.click() : e instanceof HTMLElement && e.click();
	}
	return d;
	function ee(t) {
		let r = n.createElement("li");
		r.setAttribute("style", C), r.subject = t;
		let i = r.appendChild(n.createElement("button"));
		if (i.setAttribute("style", M.makeNewSlot), i.onclick = function() {
			if (D(), te(), r.setAttribute("style", w), !r.bodyTR) return;
			r.bodyTR.setAttribute("style", T);
			let n = a(r);
			e.renderMain && r.subject && n.asSettings !== !1 && (n.innerHTML = "loading item ..." + t, e.renderMain(n, r.subject), n.asSettings = !1);
		}, e.renderTabSettings && r.subject) {
			let i = n.createElement("button");
			i.textContent = "...", i.setAttribute("style", M.ellipsis), i.onclick = function() {
				if (D(), te(), r.setAttribute("style", w), !r.bodyTR) return;
				r.bodyTR.setAttribute("style", T);
				let n = a(r);
				e.renderTabSettings && r.subject && n.asSettings !== !0 && (n.innerHTML = "loading settings ..." + t, e.renderTabSettings(n, r.subject), n.asSettings = !0);
			}, r.appendChild(i);
		}
		return e.renderTab ? e.renderTab(i, t) : i.innerHTML = N(t), r;
		function a(e) {
			let t = e.bodyTR?.children[0];
			if (t) return t;
			let r = e.bodyTR.appendChild(n.createElement("div"));
			return r.setAttribute("style", u), r;
		}
	}
	function E() {
		let r = e.items ? e.items : e.ordered === !1 ? A.each(t, e.predicate) : A.the(t, e.predicate).elements, i, a, o, c, l, u = !1;
		for (c = 0; c < m.children.length; c++) if (i = m.children[c], c >= r.length || i.subject && !i.subject.sameTerm(r[c])) {
			u = !0;
			break;
		}
		if (!u && r.length === m.children.length) return;
		for (l = m.children.length - 1; l >= 0 && (i = m.children[l], o = l - m.children.length + r.length, !i.subject || i.subject.sameTerm(r[o])); l--);
		let d = r.slice(c, l - m.children.length + r.length + 1);
		for (; l >= c;) m.removeChild(m.children[c]), h.removeChild(h.children[c]), --l;
		for (a = 0; a < d.length; a++) {
			let e = ee(d[a]), t = n.createElement("div");
			e.bodyTR = t, c === m.children.length ? (m.appendChild(e), h.appendChild(t)) : (m.insertBefore(e, m.children[c + a]), h.insertBefore(t, h.children[c + a]));
		}
		s && function(e) {
			if (e.dataset.onCloseSet) {
				let t = e.querySelector(".unstyled");
				e.removeChild(t);
			}
			let t = n.createElement("li");
			t.classList.add("unstyled");
			let r = ge(n, s);
			r.setAttribute("style", r.getAttribute("style") + x), t.appendChild(r), e.appendChild(t), e.dataset.onCloseSet = "true";
		}(m);
	}
	function D() {
		for (let e = 0; e < m.children.length; e++) {
			let t = m.children[e];
			t.classList.contains("unstyled") || t.setAttribute("style", C);
		}
	}
	function te() {
		for (let e = 0; e < h.children.length; e++) h.children[e].setAttribute("style", "height: 100%; width: 100%;display: none;");
	}
}
function pd(e, t, n) {
	let r, i, a, o = "#", s = "0123456789abcdef";
	for (let c = 0; c < 3; c++) {
		r = parseInt(e.slice(c * 2 + 1, c * 2 + 3), 16), i = parseInt(t.slice(c * 2 + 1, c * 2 + 3), 16), a = r * (1 - n) + i * n;
		let l = parseInt(("" + a).split(".")[0]), u = parseInt(("" + l / 16).split(".")[0]), d = parseInt(("" + l % 16).split(".")[0]);
		o += s[u] + s[d];
	}
	return o;
}
// src/header/empty-profile.ts
var md = "\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"26\" height=\"26\" viewBox=\"0 0 26 26\" fill=\"none\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13 25C19.6274 25 25 19.6274 25 13C25 6.37258 19.6274 1 13 1C6.37258 1 1 6.37258 1 13C1 19.6274 6.37258 25 13 25Z\" fill=\"#D8D8D8\" stroke=\"#8B8B8B\"/>\n    <mask id=\"mask0\" mask-type=\"alpha\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"26\" height=\"26\">\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13 25C19.6274 25 25 19.6274 25 13C25 6.37258 19.6274 1 13 1C6.37258 1 1 6.37258 1 13C1 19.6274 6.37258 25 13 25Z\" fill=\"white\" stroke=\"white\"/>\n    </mask>\n    <g mask=\"url(#mask0)\">\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.0468 10.4586C17.0468 14.4979 15.4281 16.9214 12.9999 16.9214C10.5718 16.9214 8.95298 14.4979 8.95298 10.4586C8.95298 6.41931 12.9999 6.41931 12.9999 6.41931C12.9999 6.41931 17.0468 6.41931 17.0468 10.4586ZM4.09668 23.3842C6.52483 17.7293 12.9999 17.7293 12.9999 17.7293C12.9999 17.7293 19.475 17.7293 21.9031 23.3842C21.9031 23.3842 17.8481 25 12.9999 25C8.15169 25 4.09668 23.3842 4.09668 23.3842Z\" fill=\"#8B8B8B\"/>\n    </g>\n</svg>";
// src/utils/headerFooterHelpers.ts
function hd() {
	let { origin: e, pathname: t } = document.location, n = document.body?.dataset?.appShell === "databrowser", r = t.split("/").filter(Boolean), i = r[r.length - 1] || "", a = /\.[^/]+$/.test(i);
	return n && r.length > 0 && !a ? E(`${e}/${r[0]}/`) : E(e).site();
}
async function gd(e, t) {
	try {
		if (!t.any(e, null, O.ldp("Container"), e)) {
			let n = (await t.fetcher.webOperation("GET", e.uri, t.fetcher.initFetchOptions(e.uri, { headers: { accept: "text/turtle" } }))).responseText;
			f(n, t, e.uri, "text/turtle");
		}
	} catch (t) {
		return console.error("Error loading pod " + e + ": " + t), null;
	}
	if (!t.holds(e, O.rdf("type"), O.space("Storage"), e)) return console.warn("Pod  " + e + " does not declare itself as a space:Storage"), null;
	let n = t.any(e, O.solid("owner"), null, e) || t.any(null, O.space("storage"), e, e);
	if (n) {
		try {
			await t.fetcher.load(n.doc());
		} catch {
			return console.warn("Unable to load profile of pod owner " + n), null;
		}
		return t.holds(n, O.space("storage"), e, n.doc()) || console.warn(`Pod owner ${n} does NOT list pod ${e} as their storage`), n;
	}
	{
		let n = E(`${e.uri}profile/card#me`);
		try {
			await t.fetcher.load(n);
		} catch {
			return console.error("Ooops. Guessed wrong pod owner webid {$guess} : can't load it."), null;
		}
		return t.holds(n, O.space("storage"), e, n.doc()) ? (console.warn("Using guessed pod owner webid but it links back."), n) : null;
	}
}
function _d(e, t, n = {}) {
	let r, i, a, o = null, s = 0, c = function() {
		s = n.leading ? Date.now() : 0, o = null, a = e.apply(r, i), o || (r = i = null);
	};
	return function() {
		let l = Date.now();
		!s && !n.leading && (s = l);
		let u = t - (l - s);
		return r = this, i = arguments, u <= 0 || u > t ? (o &&= (clearTimeout(o), null), s = l, a = e.apply(r, i), o || (r = i = null)) : !o && n.trailing !== !1 && (o = setTimeout(c, u)), a;
	};
}
// src/header/index.ts
var vd = F.iconBase + "noun_help.svg", yd = "https://solidproject.org/assets/img/solid-emblem.svg";
async function bd(e, t, n) {
	let r = document.getElementById("PageHeader");
	if (!r) return;
	let i = hd();
	xd(r, e, i, t, n)(), k.events.on("logout", xd(r, e, i, t, n)), k.events.on("login", xd(r, e, i, t, n));
}
function xd(e, t, n, r, i) {
	return async () => {
		let a = j.currentUser();
		e.innerHTML = "", e.appendChild(await Sd(t, n, a, r, i));
	};
}
async function Sd(e, t, n, r, i) {
	let a = document.createElement("a");
	a.href = t.uri, a.setAttribute("style", M.headerBannerLink);
	let o = document.createElement("img");
	i && (o.src = i.logo ? i.logo : yd), o.setAttribute("style", M.headerBannerIcon), a.appendChild(o);
	let s = n ? await Td(e, n, r) : function() {
		let e = document.createElement("div");
		return e.setAttribute("style", M.headerBannerLogin), e.appendChild(vn(document, null, {})), e;
	}(), c = document.createElement("div");
	c.setAttribute("style", M.headerBanner), c.appendChild(a);
	let l = document.createElement("div");
	if (l.setAttribute("style", M.headerBannerRightMenu), l.appendChild(s), i && i.helpMenuList) {
		let e = function(e, t) {
			if (!t) return;
			let n = document.createElement("ul");
			n.setAttribute("style", M.headerUserMenuList), t.forEach(function(e) {
				(e.url ? "url" : "onclick") == "url" ? n.appendChild(Ed(wd(e.label, e.url, e.target))) : n.appendChild(Ed(Cd(e.label, e.onclick)));
			});
			let r = document.createElement("nav");
			r.setAttribute("style", M.headerUserMenuNavigationMenuNotDisplayed), r.setAttribute("aria-hidden", "true"), r.setAttribute("id", "helperNav"), r.appendChild(n);
			let i = document.createElement("div");
			i.setAttribute("style", M.headerBannerUserMenu), i.appendChild(r);
			let a = document.createElement("button");
			a.setAttribute("style", M.headerUserMenuTrigger), a.type = "button";
			let o = document.createElement("img");
			o.src = e && e.helpIcon ? e.helpIcon : F.iconBase + vd, o.setAttribute("style", M.headerUserMenuTriggerImg), i.appendChild(a), a.appendChild(o);
			let s = _d((e) => ef(e, a, r), 50);
			a.addEventListener("click", s);
			let c = setTimeout(() => null, 0);
			return i.addEventListener("mouseover", (e) => {
				clearTimeout(c), s(e), document.getElementById("helperNav")?.setAttribute("style", M.headerUserMenuNavigationMenu);
			}), i.addEventListener("mouseout", (e) => {
				c = setTimeout(() => s(e), 200), document.getElementById("helperNav")?.setAttribute("style", M.headerUserMenuNavigationMenuNotDisplayed);
			}), i;
		}(i, i.helpMenuList);
		l.appendChild(e);
	}
	return c.appendChild(l), c;
}
function Cd(e, t) {
	let n = document.createElement("button");
	return n.setAttribute("style", M.headerUserMenuButton), n.onmouseover = function() {
		n.setAttribute("style", M.headerUserMenuButtonHover);
	}, n.onmouseout = function() {
		n.setAttribute("style", M.headerUserMenuButton);
	}, n.addEventListener("click", t), n.innerText = e, n;
}
function wd(e, t, n) {
	let r = document.createElement("a");
	return r.setAttribute("style", M.headerUserMenuLink), r.onmouseover = function() {
		r.setAttribute("style", M.headerUserMenuLinkHover);
	}, r.onmouseout = function() {
		r.setAttribute("style", M.headerUserMenuLink);
	}, r.href = t, r.innerText = e, n && (r.target = n), r;
}
async function Td(e, t, n) {
	let r = e.fetcher;
	r && await r.load(t);
	let i = document.createElement("ul");
	i.setAttribute("style", M.headerUserMenuList), n && n.forEach(function(e) {
		(e.url ? "url" : "onclick") == "url" ? i.appendChild(Ed(wd(e.label, e.url, e.target))) : i.appendChild(Ed(Cd(e.label, e.onclick)));
	});
	let a = document.createElement("nav");
	a.setAttribute("style", M.headerUserMenuNavigationMenuNotDisplayed), a.setAttribute("aria-hidden", "true"), a.setAttribute("id", "loggedInNav"), a.appendChild(i);
	let o = document.createElement("button");
	o.setAttribute("style", M.headerUserMenuTrigger), o.type = "button";
	let s = function(e, t) {
		let n = null;
		try {
			if (!(n = Ee(t))) return md;
		} catch {
			return md;
		}
		let r = document.createElement("div");
		return r.setAttribute("style", M.headerUserMenuPhoto), r.style.backgroundImage = `url(${n})`, r;
	}(e, t);
	typeof s == "string" ? o.innerHTML = s : o.appendChild(s);
	let c = document.createElement("div");
	c.setAttribute("style", M.headerBannerUserMenuNotDisplayed), c.appendChild(o), c.appendChild(a);
	let l = _d((e) => ef(e, o, a), 50);
	o.addEventListener("click", l);
	let u = setTimeout(() => null, 0);
	return c.addEventListener("mouseover", (e) => {
		clearTimeout(u), l(e), document.getElementById("loggedInNav")?.setAttribute("style", M.headerUserMenuNavigationMenu);
	}), c.addEventListener("mouseout", (e) => {
		u = setTimeout(() => l(e), 200), document.getElementById("loggedInNav")?.setAttribute("style", M.headerUserMenuNavigationMenuNotDisplayed);
	}), c;
}
function Ed(e) {
	let t = document.createElement("li");
	return t.setAttribute("style", M.headerUserMenuListItem), t.appendChild(e), t;
}
function ef(e, t, n) {
	let r = t.getAttribute("aria-expanded") === "true", i = e.type === "mouseover", a = e.type === "mouseout";
	r && i || !r && a || (t.setAttribute("aria-expanded", (!r).toString()), n.setAttribute("aria-hidden", r.toString()));
}
// src/footer/index.ts
var tf = "https://solidproject.org", nf = "solidproject.org";
async function rf(e, t) {
	let n = document.getElementById("PageFooter");
	if (!n) return;
	let r = hd(), i = await gd(r, e);
	return af(n, e, r, i, t), k.events.on("login", () => af(n, e, r, i, t)), k.events.on("logout", () => af(n, e, r, i, t)), n;
}
async function af(e, t, n, r, i) {
	let a = j.currentUser();
	return e.innerHTML = "", e.appendChild(await function(e, t, n, r, i) {
		let a = document.createElement("div");
		a.setAttribute("style", M.footer);
		let o = document.createElement("a");
		if (o.href = i && i.solidProjectUrl ? i.solidProjectUrl : tf, o.innerText = i && i.solidProjectName ? i.solidProjectName : nf, !n || !r || t && t.equals(r)) {
			let e = document.createElement("span");
			return e.innerText = "Powered by ", a.appendChild(e), a.appendChild(o), a;
		}
		let s = document.createElement("span");
		s.innerText = "You're visiting ";
		let c = document.createElement("a");
		c.href = n.uri, c.innerText = "the Pod";
		let l = document.createElement("span");
		l.innerText = " controlled by ";
		let u = document.createElement("a");
		u.href = r.uri, u.innerText = e.anyValue(r, O.vcard("fn"), null, r.doc()) || e.anyValue(r, O.foaf("name"), null, r.doc()) || r.uri;
		let d = document.createElement("span");
		d.innerText = ". For more info, check out ";
		let f = document.createElement("span");
		return f.innerText = ".", a.appendChild(s), a.appendChild(c), a.appendChild(l), a.appendChild(u), a.appendChild(d), a.appendChild(o), a.appendChild(f), a;
	}(t, a, n, r, i)), e;
}
// src/create/types.ts
var of = /* @__PURE__ */ e({});
// src/lib/file-explorer/relevant-panes.ts
async function sf(e, t, n = {}) {
	let r = new Set(n.excludedPaneNames || []), i = t.session.paneRegistry, a = i.list.filter((n) => !n.global && !r.has(n.name) && n.label(e, t));
	if (a.length === 0) {
		let e = n.fallbackPaneName ? i.byName(n.fallbackPaneName) : void 0;
		return e ? [e] : [];
	}
	let o = await Sn(a);
	return o.length === 0 ? [a[0]] : i.list.indexOf(a[0]) < i.list.indexOf(o[0]) ? [a[0]].concat(o) : o;
}
function cf(e, t, n) {
	let r = t.session.store, i = r.any(e, O.ui("mintClass"), void 0, e.doc()) || r.any(e.doc(), O.ui("mintClass"), void 0, e.doc());
	if (i) {
		let e = n.find((e) => e.mintClass?.sameTerm(i));
		if (e) return e;
	}
	return n.find((t) => t.shouldGetFocus?.(e)) || n[0];
}
// src/lib/file-explorer/compose-explorer.ts
function lf(e, t) {
	e.context = t.context, e.subjectUri = t.subjectUri, e.pane = t.pane, e.relevantPanes = t.relevantPanes;
	let n = e.querySelector(":scope > solid-ui-file-explorer-header");
	if (t.header) {
		let r = n || e.ownerDocument.createElement("solid-ui-file-explorer-header");
		r.paneIcon = t.header.paneIcon, r.menuItems = t.header.menuItems, r.showBack = t.header.showBack ?? !0, r.logic = t.context.session.logic, e.firstElementChild !== r && e.prepend(r);
	} else n?.remove();
	if (t.paneElement) {
		let n = t.paneElement;
		n.classList.add("paneDiv");
		let r = e.querySelector(":scope > .paneDiv");
		r ? r !== n && r.replaceWith(n) : e.appendChild(n);
	}
}
// src/lib/file-explorer/pane-menu-items.ts
async function uf(e, t, n, r) {
	return r ? r(t, n) : typeof e.icon == "function" ? e.icon(t, n) : e.icon;
}
async function df(e) {
	return (await Promise.all(e.panes.map(async (t) => {
		let n = t.label(e.subject, e.context);
		if (!n) return;
		let r = await uf(t, e.subject, e.context, e.iconOverrides?.[t.name]);
		return {
			key: t.name,
			label: n,
			...r ? { icon: r } : {},
			action: (n) => e.openPane(e.subject, t.name, n)
		};
	}))).filter((e) => e !== void 0);
}
// node_modules/@marijn/find-cluster-break/src/index.js
var ff = [], pf = [];
{
	let e = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map((e) => e ? parseInt(e, 36) : 1);
	for (let t = 0, n = 0; t < e.length; t++) (t % 2 ? pf : ff).push(n += e[t]);
}
function mf(e) {
	if (e < 768) return !1;
	for (let t = 0, n = ff.length;;) {
		let r = t + n >> 1;
		if (e < ff[r]) n = r;
		else if (e >= pf[r]) t = r + 1;
		else return !0;
		if (t == n) return !1;
	}
}
function hf(e) {
	return e >= 127462 && e <= 127487;
}
var gf = 8205;
function _f(e, t, n = !0, r = !0) {
	return (n ? vf : function(e, t, n) {
		for (; t > 1;) {
			let r = vf(e, t - 2, n);
			if (r < t) return r;
			t--;
		}
		return 0;
	})(e, t, r);
}
function vf(e, t, n) {
	if (t == e.length) return t;
	t && bf(e.charCodeAt(t)) && xf(e.charCodeAt(t - 1)) && t--;
	let r = yf(e, t);
	for (t += Sf(r); t < e.length;) {
		let i = yf(e, t);
		if (r == gf || i == gf || n && mf(i)) t += Sf(i), r = i;
		else if (hf(i)) {
			let n = 0, r = t - 2;
			for (; r >= 0 && hf(yf(e, r));) n++, r -= 2;
			if (n % 2 == 0) break;
			t += 2;
		} else break;
	}
	return t;
}
function yf(e, t) {
	let n = e.charCodeAt(t);
	if (!xf(n) || t + 1 == e.length) return n;
	let r = e.charCodeAt(t + 1);
	return bf(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n;
}
function bf(e) {
	return e >= 56320 && e < 57344;
}
function xf(e) {
	return e >= 55296 && e < 56320;
}
function Sf(e) {
	return e < 65536 ? 1 : 2;
}
// node_modules/@codemirror/state/dist/index.js
var z = class e {
	lineAt(e) {
		if (e < 0 || e > this.length) throw RangeError(`Invalid position ${e} in document of length ${this.length}`);
		return this.lineInner(e, !1, 1, 0);
	}
	line(e) {
		if (e < 1 || e > this.lines) throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`);
		return this.lineInner(e, !0, 1, 0);
	}
	replace(e, t, n) {
		[e, t] = ap(this, e, t);
		let r = [];
		return this.decompose(0, e, r, 2), n.length && n.decompose(0, n.length, r, 3), this.decompose(t, this.length, r, 1), wf.from(r, this.length - (t - e) + n.length);
	}
	append(e) {
		return this.replace(this.length, this.length, e);
	}
	slice(e, t = this.length) {
		[e, t] = ap(this, e, t);
		let n = [];
		return this.decompose(e, t, n, 0), wf.from(n, t - e);
	}
	eq(e) {
		if (e == this) return !0;
		if (e.length != this.length || e.lines != this.lines) return !1;
		let t = this.scanIdentical(e, 1), n = this.length - this.scanIdentical(e, -1), r = new tp(this), i = new tp(e);
		for (let e = t, a = t;;) {
			if (r.next(e), i.next(e), e = 0, r.lineBreak != i.lineBreak || r.done != i.done || r.value != i.value) return !1;
			if (a += r.value.length, r.done || a >= n) return !0;
		}
	}
	iter(e = 1) {
		return new tp(this, e);
	}
	iterRange(e, t = this.length) {
		return new np(this, e, t);
	}
	iterLines(e, t) {
		let n;
		if (e == null) n = this.iter();
		else {
			t ??= this.lines + 1;
			let r = this.line(e).from;
			n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to));
		}
		return new rp(n);
	}
	toString() {
		return this.sliceString(0);
	}
	toJSON() {
		let e = [];
		return this.flatten(e), e;
	}
	constructor() {}
	static of(t) {
		if (t.length == 0) throw RangeError("A document must have at least one line");
		return t.length == 1 && !t[0] ? e.empty : t.length <= 32 ? new Cf(t) : wf.from(Cf.split(t, []));
	}
}, Cf = class e extends z {
	constructor(e, t = Tf(e)) {
		super(), this.text = e, this.length = t;
	}
	get lines() {
		return this.text.length;
	}
	get children() {
		return null;
	}
	lineInner(e, t, n, r) {
		for (let i = 0;; i++) {
			let a = this.text[i], o = r + a.length;
			if ((t ? n : o) >= e) return new ip(r, o, n, a);
			r = o + 1, n++;
		}
	}
	decompose(t, n, r, i) {
		let a = t <= 0 && n >= this.length ? this : new e(ep(this.text, t, n), Math.min(n, this.length) - Math.max(0, t));
		if (i & 1) {
			let t = r.pop(), n = Ef(a.text, t.text.slice(), 0, a.length);
			if (n.length <= 32) r.push(new e(n, t.length + a.length));
			else {
				let t = n.length >> 1;
				r.push(new e(n.slice(0, t)), new e(n.slice(t)));
			}
		} else r.push(a);
	}
	replace(t, n, r) {
		if (!(r instanceof e)) return super.replace(t, n, r);
		[t, n] = ap(this, t, n);
		let i = Ef(this.text, Ef(r.text, ep(this.text, 0, t)), n), a = this.length + r.length - (n - t);
		return i.length <= 32 ? new e(i, a) : wf.from(e.split(i, []), a);
	}
	sliceString(e, t = this.length, n = "\n") {
		[e, t] = ap(this, e, t);
		let r = "";
		for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
			let o = this.text[a], s = i + o.length;
			i > e && a && (r += n), e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)), i = s + 1;
		}
		return r;
	}
	flatten(e) {
		for (let t of this.text) e.push(t);
	}
	scanIdentical() {
		return 0;
	}
	static split(t, n) {
		let r = [], i = -1;
		for (let a of t) r.push(a), i += a.length + 1, r.length == 32 && (n.push(new e(r, i)), r = [], i = -1);
		return i > -1 && n.push(new e(r, i)), n;
	}
}, wf = class e extends z {
	constructor(e, t) {
		super(), this.children = e, this.length = t, this.lines = 0;
		for (let t of e) this.lines += t.lines;
	}
	lineInner(e, t, n, r) {
		for (let i = 0;; i++) {
			let a = this.children[i], o = r + a.length, s = n + a.lines - 1;
			if ((t ? s : o) >= e) return a.lineInner(e, t, n, r);
			r = o + 1, n = s + 1;
		}
	}
	decompose(e, t, n, r) {
		for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
			let o = this.children[i], s = a + o.length;
			if (e <= s && t >= a) {
				let i = r & (a <= e | (s >= t ? 2 : 0));
				a >= e && s <= t && !i ? n.push(o) : o.decompose(e - a, t - a, n, i);
			}
			a = s + 1;
		}
	}
	replace(t, n, r) {
		if ([t, n] = ap(this, t, n), r.lines < this.lines) for (let i = 0, a = 0; i < this.children.length; i++) {
			let o = this.children[i], s = a + o.length;
			if (t >= a && n <= s) {
				let c = o.replace(t - a, n - a, r), l = this.lines - o.lines + c.lines;
				if (c.lines < l >> 4 && c.lines > l >> 6) {
					let a = this.children.slice();
					return a[i] = c, new e(a, this.length - (n - t) + r.length);
				}
				return super.replace(a, s, c);
			}
			a = s + 1;
		}
		return super.replace(t, n, r);
	}
	sliceString(e, t = this.length, n = "\n") {
		[e, t] = ap(this, e, t);
		let r = "";
		for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
			let o = this.children[i], s = a + o.length;
			a > e && i && (r += n), e < s && t > a && (r += o.sliceString(e - a, t - a, n)), a = s + 1;
		}
		return r;
	}
	flatten(e) {
		for (let t of this.children) t.flatten(e);
	}
	scanIdentical(t, n) {
		if (!(t instanceof e)) return 0;
		let r = 0, [i, a, o, s] = n > 0 ? [
			0,
			0,
			this.children.length,
			t.children.length
		] : [
			this.children.length - 1,
			t.children.length - 1,
			-1,
			-1
		];
		for (;; i += n, a += n) {
			if (i == o || a == s) return r;
			let e = this.children[i], c = t.children[a];
			if (e != c) return r + e.scanIdentical(c, n);
			r += e.length + 1;
		}
	}
	static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) {
		let r = 0;
		for (let e of t) r += e.lines;
		if (r < 32) {
			let e = [];
			for (let n of t) n.flatten(e);
			return new Cf(e, n);
		}
		let i = Math.max(32, r >> 5), a = i << 1, o = i >> 1, s = [], c = 0, l = -1, u = [];
		function d(t) {
			let n;
			if (t.lines > a && t instanceof e) for (let e of t.children) d(e);
			else t.lines > o && (c > o || !c) ? (f(), s.push(t)) : t instanceof Cf && c && (n = u[u.length - 1]) instanceof Cf && t.lines + n.lines <= 32 ? (c += t.lines, l += t.length + 1, u[u.length - 1] = new Cf(n.text.concat(t.text), n.length + 1 + t.length)) : (c + t.lines > i && f(), c += t.lines, l += t.length + 1, u.push(t));
		}
		function f() {
			c != 0 && (s.push(u.length == 1 ? u[0] : e.from(u, l)), l = -1, c = u.length = 0);
		}
		for (let e of t) d(e);
		return f(), s.length == 1 ? s[0] : new e(s, n);
	}
};
z.empty = /*@__PURE__*/ new Cf([""], 0);
function Tf(e) {
	let t = -1;
	for (let n of e) t += n.length + 1;
	return t;
}
function Ef(e, t, n = 0, r = 1e9) {
	for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
		let s = e[a], c = i + s.length;
		c >= n && (c > r && (s = s.slice(0, r - i)), i < n && (s = s.slice(n - i)), o ? (t[t.length - 1] += s, o = !1) : t.push(s)), i = c + 1;
	}
	return t;
}
function ep(e, t, n) {
	return Ef(e, [""], t, n);
}
var tp = class {
	constructor(e, t = 1) {
		this.dir = t, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [e], this.offsets = [t > 0 ? 1 : (e instanceof Cf ? e.text.length : e.children.length) << 1];
	}
	nextInner(e, t) {
		for (this.done = this.lineBreak = !1;;) {
			let n = this.nodes.length - 1, r = this.nodes[n], i = this.offsets[n], a = i >> 1, o = r instanceof Cf ? r.text.length : r.children.length;
			if (a == (t > 0 ? o : 0)) {
				if (n == 0) return this.done = !0, this.value = "", this;
				t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop();
			} else if ((i & 1) == (t > 0 ? 0 : 1)) {
				if (this.offsets[n] += t, e == 0) return this.lineBreak = !0, this.value = "\n", this;
				e--;
			} else if (r instanceof Cf) {
				let i = r.text[a + (t < 0 ? -1 : 0)];
				if (this.offsets[n] += t, i.length > Math.max(0, e)) return this.value = e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e), this;
				e -= i.length;
			} else {
				let i = r.children[a + (t < 0 ? -1 : 0)];
				e > i.length ? (e -= i.length, this.offsets[n] += t) : (t < 0 && this.offsets[n]--, this.nodes.push(i), this.offsets.push(t > 0 ? 1 : (i instanceof Cf ? i.text.length : i.children.length) << 1));
			}
		}
	}
	next(e = 0) {
		return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir);
	}
}, np = class {
	constructor(e, t, n) {
		this.value = "", this.done = !1, this.cursor = new tp(e, t > n ? -1 : 1), this.pos = t > n ? e.length : 0, this.from = Math.min(t, n), this.to = Math.max(t, n);
	}
	nextInner(e, t) {
		if (t < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
		e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos);
		let n = t < 0 ? this.pos - this.from : this.to - this.pos;
		e > n && (e = n), n -= e;
		let { value: r } = this.cursor.next(e);
		return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this;
	}
	next(e = 0) {
		return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir);
	}
	get lineBreak() {
		return this.cursor.lineBreak && this.value != "";
	}
}, rp = class {
	constructor(e) {
		this.inner = e, this.afterBreak = !0, this.value = "", this.done = !1;
	}
	next(e = 0) {
		let { done: t, lineBreak: n, value: r } = this.inner.next(e);
		return t && this.afterBreak ? (this.value = "", this.afterBreak = !1) : t ? (this.done = !0, this.value = "") : n ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = r, this.afterBreak = !1), this;
	}
	get lineBreak() {
		return !1;
	}
};
typeof Symbol < "u" && (z.prototype[Symbol.iterator] = function() {
	return this.iter();
}, tp.prototype[Symbol.iterator] = np.prototype[Symbol.iterator] = rp.prototype[Symbol.iterator] = function() {
	return this;
});
var ip = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.number = n, this.text = r;
	}
	get length() {
		return this.to - this.from;
	}
};
function ap(e, t, n) {
	return t = Math.max(0, Math.min(e.length, t)), [t, Math.max(t, Math.min(e.length, n))];
}
function op(e, t, n = !0, r = !0) {
	return _f(e, t, n, r);
}
var sp = /\r\n?|\n/, cp = /*@__PURE__*/ (function(e) {
	return e[e.Simple = 0] = "Simple", e[e.TrackDel = 1] = "TrackDel", e[e.TrackBefore = 2] = "TrackBefore", e[e.TrackAfter = 3] = "TrackAfter", e;
})(cp ||= {}), lp = class e {
	constructor(e) {
		this.sections = e;
	}
	get length() {
		let e = 0;
		for (let t = 0; t < this.sections.length; t += 2) e += this.sections[t];
		return e;
	}
	get newLength() {
		let e = 0;
		for (let t = 0; t < this.sections.length; t += 2) {
			let n = this.sections[t + 1];
			e += n < 0 ? this.sections[t] : n;
		}
		return e;
	}
	get empty() {
		return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0;
	}
	iterGaps(e) {
		for (let t = 0, n = 0, r = 0; t < this.sections.length;) {
			let i = this.sections[t++], a = this.sections[t++];
			a < 0 ? (e(n, r, i), r += i) : r += a, n += i;
		}
	}
	iterChangedRanges(e, t = !1) {
		pp(this, e, t);
	}
	get invertedDesc() {
		let t = [];
		for (let e = 0; e < this.sections.length;) {
			let n = this.sections[e++], r = this.sections[e++];
			r < 0 ? t.push(n, r) : t.push(r, n);
		}
		return new e(t);
	}
	composeDesc(e) {
		return this.empty ? e : e.empty ? this : hp(this, e);
	}
	mapDesc(e, t = !1) {
		return e.empty ? this : mp(this, e, t);
	}
	mapPos(e, t = -1, n = cp.Simple) {
		let r = 0, i = 0;
		for (let a = 0; a < this.sections.length;) {
			let o = this.sections[a++], s = this.sections[a++], c = r + o;
			if (s < 0) {
				if (c > e) return i + (e - r);
				i += o;
			} else {
				if (n != cp.Simple && c >= e && (n == cp.TrackDel && r < e && c > e || n == cp.TrackBefore && r < e || n == cp.TrackAfter && c > e)) return null;
				if (c > e || c == e && t < 0 && !o) return e == r || t < 0 ? i : i + s;
				i += s;
			}
			r = c;
		}
		if (e > r) throw RangeError(`Position ${e} is out of range for changeset of length ${r}`);
		return i;
	}
	touchesRange(e, t = e) {
		for (let n = 0, r = 0; n < this.sections.length && r <= t;) {
			let i = this.sections[n++], a = this.sections[n++], o = r + i;
			if (a >= 0 && r <= t && o >= e) return r < e && o > t ? "cover" : !0;
			r = o;
		}
		return !1;
	}
	toString() {
		let e = "";
		for (let t = 0; t < this.sections.length;) {
			let n = this.sections[t++], r = this.sections[t++];
			e += (e ? " " : "") + n + (r >= 0 ? ":" + r : "");
		}
		return e;
	}
	toJSON() {
		return this.sections;
	}
	static fromJSON(t) {
		if (!Array.isArray(t) || t.length % 2 || t.some((e) => typeof e != "number")) throw RangeError("Invalid JSON representation of ChangeDesc");
		return new e(t);
	}
	static create(t) {
		return new e(t);
	}
}, up = class e extends lp {
	constructor(e, t) {
		super(e), this.inserted = t;
	}
	apply(e) {
		if (this.length != e.length) throw RangeError("Applying change set to a document with the wrong length");
		return pp(this, (t, n, r, i, a) => e = e.replace(r, r + (n - t), a), !1), e;
	}
	mapDesc(e, t = !1) {
		return mp(this, e, t, !0);
	}
	invert(t) {
		let n = this.sections.slice(), r = [];
		for (let e = 0, i = 0; e < n.length; e += 2) {
			let a = n[e], o = n[e + 1];
			if (o >= 0) {
				n[e] = o, n[e + 1] = a;
				let s = e >> 1;
				for (; r.length < s;) r.push(z.empty);
				r.push(a ? t.slice(i, i + a) : z.empty);
			}
			i += a;
		}
		return new e(n, r);
	}
	compose(e) {
		return this.empty ? e : e.empty ? this : hp(this, e, !0);
	}
	map(e, t = !1) {
		return e.empty ? this : mp(this, e, t, !0);
	}
	iterChanges(e, t = !1) {
		pp(this, e, t);
	}
	get desc() {
		return lp.create(this.sections);
	}
	filter(t) {
		let n = [], r = [], i = [], a = new gp(this);
		e: for (let e = 0, o = 0;;) {
			let s = e == t.length ? 1e9 : t[e++];
			for (; o < s || o == s && a.len == 0;) {
				if (a.done) break e;
				let e = Math.min(a.len, s - o);
				dp(i, e, -1);
				let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
				dp(n, e, t), t > 0 && fp(r, n, a.text), a.forward(e), o += e;
			}
			let c = t[e++];
			for (; o < c;) {
				if (a.done) break e;
				let e = Math.min(a.len, c - o);
				dp(n, e, -1), dp(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(e), o += e;
			}
		}
		return {
			changes: new e(n, r),
			filtered: lp.create(i)
		};
	}
	toJSON() {
		let e = [];
		for (let t = 0; t < this.sections.length; t += 2) {
			let n = this.sections[t], r = this.sections[t + 1];
			r < 0 ? e.push(n) : r == 0 ? e.push([n]) : e.push([n].concat(this.inserted[t >> 1].toJSON()));
		}
		return e;
	}
	static of(t, n, r) {
		let i = [], a = [], o = 0, s = null;
		function c(t = !1) {
			if (!t && !i.length) return;
			o < n && dp(i, n - o, -1);
			let r = new e(i, a);
			s = s ? s.compose(r.map(s)) : r, i = [], a = [], o = 0;
		}
		function l(t) {
			if (Array.isArray(t)) for (let e of t) l(e);
			else if (t instanceof e) {
				if (t.length != n) throw RangeError(`Mismatched change set length (got ${t.length}, expected ${n})`);
				c(), s = s ? s.compose(t.map(s)) : t;
			} else {
				let { from: e, to: s = e, insert: l } = t;
				if (e > s || e < 0 || s > n) throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${n})`);
				let u = l ? typeof l == "string" ? z.of(l.split(r || sp)) : l : z.empty, d = u.length;
				if (e == s && d == 0) return;
				e < o && c(), e > o && dp(i, e - o, -1), dp(i, s - e, d), fp(a, i, u), o = s;
			}
		}
		return l(t), c(!s), s;
	}
	static empty(t) {
		return new e(t ? [t, -1] : [], []);
	}
	static fromJSON(t) {
		if (!Array.isArray(t)) throw RangeError("Invalid JSON representation of ChangeSet");
		let n = [], r = [];
		for (let e = 0; e < t.length; e++) {
			let i = t[e];
			if (typeof i == "number") n.push(i, -1);
			else if (!Array.isArray(i) || typeof i[0] != "number" || i.some((e, t) => t && typeof e != "string")) throw RangeError("Invalid JSON representation of ChangeSet");
			else if (i.length == 1) n.push(i[0], 0);
			else {
				for (; r.length < e;) r.push(z.empty);
				r[e] = z.of(i.slice(1)), n.push(i[0], r[e].length);
			}
		}
		return new e(n, r);
	}
	static createSet(t, n) {
		return new e(t, n);
	}
};
function dp(e, t, n, r = !1) {
	if (t == 0 && n <= 0) return;
	let i = e.length - 2;
	i >= 0 && n <= 0 && n == e[i + 1] ? e[i] += t : i >= 0 && t == 0 && e[i] == 0 ? e[i + 1] += n : r ? (e[i] += t, e[i + 1] += n) : e.push(t, n);
}
function fp(e, t, n) {
	if (n.length == 0) return;
	let r = t.length - 2 >> 1;
	if (r < e.length) e[e.length - 1] = e[e.length - 1].append(n);
	else {
		for (; e.length < r;) e.push(z.empty);
		e.push(n);
	}
}
function pp(e, t, n) {
	let r = e.inserted;
	for (let i = 0, a = 0, o = 0; o < e.sections.length;) {
		let s = e.sections[o++], c = e.sections[o++];
		if (c < 0) i += s, a += s;
		else {
			let l = i, u = a, d = z.empty;
			for (; l += s, u += c, c && r && (d = d.append(r[o - 2 >> 1])), !(n || o == e.sections.length || e.sections[o + 1] < 0);) s = e.sections[o++], c = e.sections[o++];
			t(i, l, a, u, d), i = l, a = u;
		}
	}
}
function mp(e, t, n, r = !1) {
	let i = [], a = r ? [] : null, o = new gp(e), s = new gp(t);
	for (let e = -1;;) if (o.done && s.len || s.done && o.len) throw Error("Mismatched change set lengths");
	else if (o.ins == -1 && s.ins == -1) {
		let e = Math.min(o.len, s.len);
		dp(i, e, -1), o.forward(e), s.forward(e);
	} else if (s.ins >= 0 && (o.ins < 0 || e == o.i || o.off == 0 && (s.len < o.len || s.len == o.len && !n))) {
		let t = s.len;
		for (dp(i, s.ins, -1); t;) {
			let n = Math.min(o.len, t);
			o.ins >= 0 && e < o.i && o.len <= n && (dp(i, 0, o.ins), a && fp(a, i, o.text), e = o.i), o.forward(n), t -= n;
		}
		s.next();
	} else if (o.ins >= 0) {
		let t = 0, n = o.len;
		for (; n;) if (s.ins == -1) {
			let e = Math.min(n, s.len);
			t += e, n -= e, s.forward(e);
		} else if (s.ins == 0 && s.len < n) n -= s.len, s.next();
		else break;
		dp(i, t, e < o.i ? o.ins : 0), a && e < o.i && fp(a, i, o.text), e = o.i, o.forward(o.len - n);
	} else if (o.done && s.done) return a ? up.createSet(i, a) : lp.create(i);
	else throw Error("Mismatched change set lengths");
}
function hp(e, t, n = !1) {
	let r = [], i = n ? [] : null, a = new gp(e), o = new gp(t);
	for (let e = !1;;) if (a.done && o.done) return i ? up.createSet(r, i) : lp.create(r);
	else if (a.ins == 0) dp(r, a.len, 0, e), a.next();
	else if (o.len == 0 && !o.done) dp(r, 0, o.ins, e), i && fp(i, r, o.text), o.next();
	else if (a.done || o.done) throw Error("Mismatched change set lengths");
	else {
		let t = Math.min(a.len2, o.len), n = r.length;
		if (a.ins == -1) {
			let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins;
			dp(r, t, n, e), i && n && fp(i, r, o.text);
		} else o.ins == -1 ? (dp(r, a.off ? 0 : a.len, t, e), i && fp(i, r, a.textBit(t))) : (dp(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e), i && !o.off && fp(i, r, o.text));
		e = (a.ins > t || o.ins >= 0 && o.len > t) && (e || r.length > n), a.forward2(t), o.forward(t);
	}
}
var gp = class {
	constructor(e) {
		this.set = e, this.i = 0, this.next();
	}
	next() {
		let { sections: e } = this.set;
		this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0;
	}
	get done() {
		return this.ins == -2;
	}
	get len2() {
		return this.ins < 0 ? this.len : this.ins;
	}
	get text() {
		let { inserted: e } = this.set, t = this.i - 2 >> 1;
		return t >= e.length ? z.empty : e[t];
	}
	textBit(e) {
		let { inserted: t } = this.set, n = this.i - 2 >> 1;
		return n >= t.length && !e ? z.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e);
	}
	forward(e) {
		e == this.len ? this.next() : (this.len -= e, this.off += e);
	}
	forward2(e) {
		this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e);
	}
}, _p = class e {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.flags = n, this.goalColumn = r;
	}
	get anchor() {
		return this.flags & 32 ? this.to : this.from;
	}
	get head() {
		return this.flags & 32 ? this.from : this.to;
	}
	get empty() {
		return this.from == this.to;
	}
	get assoc() {
		return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
	}
	get undirectional() {
		return (this.flags & 64) > 0;
	}
	get bidiLevel() {
		let e = this.flags & 7;
		return e == 7 ? null : e;
	}
	map(t, n = -1) {
		let r, i;
		return this.empty ? r = i = t.mapPos(this.from, n) : (r = t.mapPos(this.from, 1), i = t.mapPos(this.to, -1)), r == this.from && i == this.to ? this : new e(r, i, this.flags, this.goalColumn);
	}
	extend(e, t = e, n = 0) {
		if (e <= this.anchor && t >= this.anchor) return B.range(e, t, void 0, void 0, n);
		let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t;
		return B.range(this.anchor, r, void 0, void 0, n);
	}
	eq(e, t = !1) {
		return this.anchor == e.anchor && this.head == e.head && this.goalColumn == e.goalColumn && (!t || !this.empty || this.assoc == e.assoc);
	}
	toJSON() {
		return {
			anchor: this.anchor,
			head: this.head
		};
	}
	static fromJSON(e) {
		if (!e || typeof e.anchor != "number" || typeof e.head != "number") throw RangeError("Invalid JSON representation for SelectionRange");
		return B.range(e.anchor, e.head);
	}
	static create(t, n, r, i) {
		return new e(t, n, r, i);
	}
}, B = class e {
	constructor(e, t) {
		this.ranges = e, this.mainIndex = t;
	}
	map(t, n = -1) {
		return t.empty ? this : e.create(this.ranges.map((e) => e.map(t, n)), this.mainIndex);
	}
	eq(e, t = !1) {
		if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex) return !1;
		for (let n = 0; n < this.ranges.length; n++) if (!this.ranges[n].eq(e.ranges[n], t)) return !1;
		return !0;
	}
	get main() {
		return this.ranges[this.mainIndex];
	}
	asSingle() {
		return this.ranges.length == 1 ? this : new e([this.main], 0);
	}
	addRange(t, n = !0) {
		return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1);
	}
	replaceRange(t, n = this.mainIndex) {
		let r = this.ranges.slice();
		return r[n] = t, e.create(r, this.mainIndex);
	}
	toJSON() {
		return {
			ranges: this.ranges.map((e) => e.toJSON()),
			main: this.mainIndex
		};
	}
	static fromJSON(t) {
		if (!t || !Array.isArray(t.ranges) || typeof t.main != "number" || t.main >= t.ranges.length) throw RangeError("Invalid JSON representation for EditorSelection");
		return new e(t.ranges.map((e) => _p.fromJSON(e)), t.main);
	}
	static single(t, n = t) {
		return new e([e.range(t, n)], 0);
	}
	static create(t, n = 0) {
		if (t.length == 0) throw RangeError("A selection needs at least one range");
		for (let r = 0, i = 0; i < t.length; i++) {
			let a = t[i];
			if (a.empty ? a.from <= r : a.from < r) return e.normalized(t.slice(), n);
			r = a.to;
		}
		return new e(t, n);
	}
	static cursor(e, t = 0, n, r) {
		return _p.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)), r);
	}
	static range(e, t, n, r, i) {
		let a = r == null ? 7 : Math.min(6, r);
		return !i && e != t && (i = t < e ? 1 : -1), i && (a |= i < 0 ? 8 : 16), t < e ? _p.create(t, e, a | 32, n) : _p.create(e, t, a, n);
	}
	static undirectionalRange(e, t) {
		return _p.create(e, t, 64, void 0);
	}
	static normalized(t, n = 0) {
		let r = t[n];
		t.sort((e, t) => e.from - t.from), n = t.indexOf(r);
		for (let r = 1; r < t.length; r++) {
			let i = t[r], a = t[r - 1];
			if (i.empty ? i.from <= a.to : i.from < a.to) {
				let o = a.from, s = Math.max(i.to, a.to);
				r <= n && n--, t.splice(--r, 2, i.anchor > i.head ? e.range(s, o) : e.range(o, s));
			}
		}
		return new e(t, n);
	}
};
function vp(e, t) {
	for (let n of e.ranges) if (n.to > t) throw RangeError("Selection points outside of document");
}
var yp = 0, V = class e {
	constructor(e, t, n, r, i) {
		this.combine = e, this.compareInput = t, this.compare = n, this.isStatic = r, this.id = yp++, this.default = e([]), this.extensions = typeof i == "function" ? i(this) : i;
	}
	get reader() {
		return this;
	}
	static define(t = {}) {
		return new e(t.combine || ((e) => e), t.compareInput || ((e, t) => e === t), t.compare || (t.combine ? (e, t) => e === t : bp), !!t.static, t.enables);
	}
	of(e) {
		return new xp([], this, 0, e);
	}
	compute(e, t) {
		if (this.isStatic) throw Error("Can't compute a static facet");
		return new xp(e, this, 1, t);
	}
	computeN(e, t) {
		if (this.isStatic) throw Error("Can't compute a static facet");
		return new xp(e, this, 2, t);
	}
	from(e, t) {
		return t ||= (e) => e, this.compute([e], (n) => t(n.field(e)));
	}
};
function bp(e, t) {
	return e == t || e.length == t.length && e.every((e, n) => e === t[n]);
}
var xp = class {
	constructor(e, t, n, r) {
		this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = yp++;
	}
	dynamicSlot(e) {
		let t = this.value, n = this.facet.compareInput, r = this.id, i = e[r] >> 1, a = this.type == 2, o = !1, s = !1, c = [];
		for (let t of this.dependencies) t == "doc" ? o = !0 : t == "selection" ? s = !0 : (e[t.id] ?? 1) & 1 || c.push(e[t.id]);
		return {
			create(e) {
				return e.values[i] = t(e), 1;
			},
			update(e, r) {
				if (o && r.docChanged || s && (r.docChanged || r.selection) || Cp(e, c)) {
					let r = t(e);
					if (a ? !Sp(r, e.values[i], n) : !n(r, e.values[i])) return e.values[i] = r, 1;
				}
				return 0;
			},
			reconfigure: (e, o) => {
				let s, c = o.config.address[r];
				if (c != null) {
					let r = lm(o, c);
					if (this.dependencies.every((t) => t instanceof V ? o.facet(t) === e.facet(t) : t instanceof Ep ? o.field(t, !1) == e.field(t, !1) : !0) || (a ? Sp(s = t(e), r, n) : n(s = t(e), r))) return e.values[i] = r, 0;
				} else s = t(e);
				return e.values[i] = s, 1;
			}
		};
	}
	get extension() {
		return this;
	}
};
function Sp(e, t, n) {
	if (e.length != t.length) return !1;
	for (let r = 0; r < e.length; r++) if (!n(e[r], t[r])) return !1;
	return !0;
}
function Cp(e, t) {
	let n = !1;
	for (let r of t) cm(e, r) & 1 && (n = !0);
	return n;
}
function wp(e, t, n) {
	let r = n.map((t) => e[t.id]), i = n.map((e) => e.type), a = r.filter((e) => !(e & 1)), o = e[t.id] >> 1;
	function s(e) {
		let n = [];
		for (let t = 0; t < r.length; t++) {
			let a = lm(e, r[t]);
			if (i[t] == 2) for (let e of a) n.push(e);
			else n.push(a);
		}
		return t.combine(n);
	}
	return {
		create(e) {
			for (let t of r) cm(e, t);
			return e.values[o] = s(e), 1;
		},
		update(e, n) {
			if (!Cp(e, a)) return 0;
			let r = s(e);
			return t.compare(r, e.values[o]) ? 0 : (e.values[o] = r, 1);
		},
		reconfigure(e, i) {
			let a = Cp(e, r), c = i.config.facets[t.id], l = i.facet(t);
			if (c && !a && bp(n, c)) return e.values[o] = l, 0;
			let u = s(e);
			return t.compare(u, l) ? (e.values[o] = l, 0) : (e.values[o] = u, 1);
		}
	};
}
var Tp = /*@__PURE__*/ V.define({ static: !0 }), Ep = class e {
	constructor(e, t, n, r, i) {
		this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = i, this.provides = void 0;
	}
	static define(t) {
		let n = new e(yp++, t.create, t.update, t.compare || ((e, t) => e === t), t);
		return t.provide && (n.provides = t.provide(n)), n;
	}
	create(e) {
		return (e.facet(Tp).find((e) => e.field == this)?.create || this.createF)(e);
	}
	slot(e) {
		let t = e[this.id] >> 1;
		return {
			create: (e) => (e.values[t] = this.create(e), 1),
			update: (e, n) => {
				let r = e.values[t], i = this.updateF(r, n);
				return this.compareF(r, i) ? 0 : (e.values[t] = i, 1);
			},
			reconfigure: (e, n) => {
				let r = e.facet(Tp), i = n.facet(Tp), a;
				return (a = r.find((e) => e.field == this)) && a != i.find((e) => e.field == this) ? (e.values[t] = a.create(e), 1) : n.config.address[this.id] == null ? (e.values[t] = this.create(e), 1) : (e.values[t] = n.field(this), 0);
			}
		};
	}
	init(e) {
		return [this, Tp.of({
			field: this,
			create: e
		})];
	}
	get extension() {
		return this;
	}
}, em = {
	lowest: 4,
	low: 3,
	default: 2,
	high: 1,
	highest: 0
};
function tm(e) {
	return (t) => new rm(t, e);
}
var nm = {
	highest: /*@__PURE__*/ tm(em.highest),
	high: /*@__PURE__*/ tm(em.high),
	default: /*@__PURE__*/ tm(em.default),
	low: /*@__PURE__*/ tm(em.low),
	lowest: /*@__PURE__*/ tm(em.lowest)
}, rm = class {
	constructor(e, t) {
		this.inner = e, this.prec = t;
	}
	get extension() {
		return this;
	}
}, im = class e {
	of(e) {
		return new am(this, e);
	}
	reconfigure(t) {
		return e.reconfigure.of({
			compartment: this,
			extension: t
		});
	}
	get(e) {
		return e.config.compartments.get(this);
	}
}, am = class {
	constructor(e, t) {
		this.compartment = e, this.inner = t;
	}
	get extension() {
		return this;
	}
}, om = class e {
	constructor(e, t, n, r, i, a) {
		for (this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = i, this.facets = a, this.statusTemplate = []; this.statusTemplate.length < n.length;) this.statusTemplate.push(0);
	}
	staticFacet(e) {
		let t = this.address[e.id];
		return t == null ? e.default : this.staticValues[t >> 1];
	}
	static resolve(t, n, r) {
		let i = [], a = Object.create(null), o = /* @__PURE__ */ new Map();
		for (let e of sm(t, n, o)) e instanceof Ep ? i.push(e) : (a[e.facet.id] || (a[e.facet.id] = [])).push(e);
		let s = Object.create(null), c = [], l = [];
		for (let e of i) s[e.id] = l.length << 1, l.push((t) => e.slot(t));
		let u = r?.config.facets;
		for (let e in a) {
			let t = a[e], n = t[0].facet, i = u && u[e] || [];
			if (t.every((e) => e.type == 0)) {
				if (s[n.id] = c.length << 1 | 1, bp(i, t)) c.push(r.facet(n));
				else {
					let e = n.combine(t.map((e) => e.value));
					c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e);
				}
			} else {
				for (let e of t) e.type == 0 ? (s[e.id] = c.length << 1 | 1, c.push(e.value)) : (s[e.id] = l.length << 1, l.push((t) => e.dynamicSlot(t)));
				s[n.id] = l.length << 1, l.push((e) => wp(e, n, t));
			}
		}
		let d = l.map((e) => e(s));
		return new e(t, o, d, s, c, a);
	}
};
function sm(e, t, n) {
	let r = [
		[],
		[],
		[],
		[],
		[]
	], i = /* @__PURE__ */ new Map();
	function a(e, o) {
		let s = i.get(e);
		if (s != null) {
			if (s <= o) return;
			let t = r[s].indexOf(e);
			t > -1 && r[s].splice(t, 1), e instanceof am && n.delete(e.compartment);
		}
		if (i.set(e, o), Array.isArray(e)) for (let t of e) a(t, o);
		else if (e instanceof am) {
			if (n.has(e.compartment)) throw RangeError("Duplicate use of compartment in extensions");
			let r = t.get(e.compartment) || e.inner;
			n.set(e.compartment, r), a(r, o);
		} else if (e instanceof rm) a(e.inner, e.prec);
		else if (e instanceof Ep) r[o].push(e), e.provides && a(e.provides, o);
		else if (e instanceof xp) r[o].push(e), e.facet.extensions && a(e.facet.extensions, em.default);
		else {
			let t = e.extension;
			if (!t) throw Error(`Unrecognized extension value in extension set (${e}).`);
			if (t == e) throw Error(`Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
			a(t, o);
		}
	}
	return a(e, em.default), r.reduce((e, t) => e.concat(t));
}
function cm(e, t) {
	if (t & 1) return 2;
	let n = t >> 1, r = e.status[n];
	if (r == 4) throw Error("Cyclic dependency between fields and/or facets");
	if (r & 2) return r;
	e.status[n] = 4;
	let i = e.computeSlot(e, e.config.dynamicSlots[n]);
	return e.status[n] = 2 | i;
}
function lm(e, t) {
	return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1];
}
var um = /*@__PURE__*/ V.define(), dm = /*@__PURE__*/ V.define({
	combine: (e) => e.some((e) => e),
	static: !0
}), fm = /*@__PURE__*/ V.define({
	combine: (e) => e.length ? e[0] : void 0,
	static: !0
}), pm = /*@__PURE__*/ V.define(), mm = /*@__PURE__*/ V.define(), hm = /*@__PURE__*/ V.define(), gm = /*@__PURE__*/ V.define({ combine: (e) => e.length ? e[0] : !1 }), _m = class {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static define() {
		return new vm();
	}
}, vm = class {
	of(e) {
		return new _m(this, e);
	}
}, ym = class {
	constructor(e) {
		this.map = e;
	}
	of(e) {
		return new bm(this, e);
	}
}, bm = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	map(t) {
		let n = this.type.map(this.value, t);
		return n === void 0 ? void 0 : n == this.value ? this : new e(this.type, n);
	}
	is(e) {
		return this.type == e;
	}
	static define(e = {}) {
		return new ym(e.map || ((e) => e));
	}
	static mapEffects(e, t) {
		if (!e.length) return e;
		let n = [];
		for (let r of e) {
			let e = r.map(t);
			e && n.push(e);
		}
		return n;
	}
};
bm.reconfigure = /*@__PURE__*/ bm.define(), bm.appendConfig = /*@__PURE__*/ bm.define();
var xm = class e {
	constructor(t, n, r, i, a, o) {
		this.startState = t, this.changes = n, this.selection = r, this.effects = i, this.annotations = a, this.scrollIntoView = o, this._doc = null, this._state = null, r && vp(r, n.newLength), a.some((t) => t.type == e.time) || (this.annotations = a.concat(e.time.of(Date.now())));
	}
	static create(t, n, r, i, a, o) {
		return new e(t, n, r, i, a, o);
	}
	get newDoc() {
		return this._doc ||= this.changes.apply(this.startState.doc);
	}
	get newSelection() {
		return this.selection || this.startState.selection.map(this.changes);
	}
	get state() {
		return this._state || this.startState.applyTransaction(this), this._state;
	}
	annotation(e) {
		for (let t of this.annotations) if (t.type == e) return t.value;
	}
	get docChanged() {
		return !this.changes.empty;
	}
	get reconfigured() {
		return this.startState.config != this.state.config;
	}
	isUserEvent(t) {
		let n = this.annotation(e.userEvent);
		return !!(n && (n == t || n.length > t.length && n.slice(0, t.length) == t && n[t.length] == "."));
	}
};
xm.time = /*@__PURE__*/ _m.define(), xm.userEvent = /*@__PURE__*/ _m.define(), xm.addToHistory = /*@__PURE__*/ _m.define(), xm.remote = /*@__PURE__*/ _m.define();
function Sm(e, t) {
	let n = [];
	for (let r = 0, i = 0;;) {
		let a, o;
		if (r < e.length && (i == t.length || t[i] >= e[r])) a = e[r++], o = e[r++];
		else if (i < t.length) a = t[i++], o = t[i++];
		else return n;
		!n.length || n[n.length - 1] < a ? n.push(a, o) : n[n.length - 1] < o && (n[n.length - 1] = o);
	}
}
function Cm(e, t, n) {
	let r, i, a;
	return n ? (r = t.changes, i = up.empty(t.changes.length), a = e.changes.compose(t.changes)) : (r = t.changes.map(e.changes), i = e.changes.mapDesc(t.changes, !0), a = e.changes.compose(r)), {
		changes: a,
		selection: t.selection ? t.selection.map(i) : e.selection?.map(r),
		effects: bm.mapEffects(e.effects, r).concat(bm.mapEffects(t.effects, i)),
		annotations: e.annotations.length ? e.annotations.concat(t.annotations) : t.annotations,
		scrollIntoView: e.scrollIntoView || t.scrollIntoView
	};
}
function wm(e, t, n) {
	let r = t.selection, i = eh(t.annotations);
	return t.userEvent && (i = i.concat(xm.userEvent.of(t.userEvent))), {
		changes: t.changes instanceof up ? t.changes : up.of(t.changes || [], n, e.facet(fm)),
		selection: r && (r instanceof B ? r : B.single(r.anchor, r.head)),
		effects: eh(t.effects),
		annotations: i,
		scrollIntoView: !!t.scrollIntoView
	};
}
function Tm(e, t, n) {
	let r = wm(e, t.length ? t[0] : {}, e.doc.length);
	t.length && t[0].filter === !1 && (n = !1);
	for (let i = 1; i < t.length; i++) {
		t[i].filter === !1 && (n = !1);
		let a = !!t[i].sequential;
		r = Cm(r, wm(e, t[i], a ? r.changes.newLength : e.doc.length), a);
	}
	let i = xm.create(e, r.changes, r.selection, r.effects, r.annotations, r.scrollIntoView);
	return function(e) {
		let t = e.startState, n = t.facet(hm), r = e;
		for (let i = n.length - 1; i >= 0; i--) {
			let a = n[i](e);
			a && Object.keys(a).length && (r = Cm(r, wm(t, a, e.changes.newLength), !0));
		}
		return r == e ? e : xm.create(t, e.changes, e.selection, r.effects, r.annotations, r.scrollIntoView);
	}(n ? function(e) {
		let t = e.startState, n = !0;
		for (let r of t.facet(pm)) {
			let t = r(e);
			if (t === !1) {
				n = !1;
				break;
			}
			Array.isArray(t) && (n = n === !0 ? t : Sm(n, t));
		}
		if (n !== !0) {
			let r, i;
			if (n === !1) i = e.changes.invertedDesc, r = up.empty(t.doc.length);
			else {
				let t = e.changes.filter(n);
				r = t.changes, i = t.filtered.mapDesc(t.changes).invertedDesc;
			}
			e = xm.create(t, r, e.selection && e.selection.map(i), bm.mapEffects(e.effects, i), e.annotations, e.scrollIntoView);
		}
		let r = t.facet(mm);
		for (let n = r.length - 1; n >= 0; n--) {
			let i = r[n](e);
			e = i instanceof xm ? i : Array.isArray(i) && i.length == 1 && i[0] instanceof xm ? i[0] : Tm(t, eh(i), !1);
		}
		return e;
	}(i) : i);
}
var Em = [];
function eh(e) {
	return e == null ? Em : Array.isArray(e) ? e : [e];
}
var th = /*@__PURE__*/ (function(e) {
	return e[e.Word = 0] = "Word", e[e.Space = 1] = "Space", e[e.Other = 2] = "Other", e;
})(th ||= {}), nh = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/, rh;
try {
	rh = /* @__PURE__ */ RegExp("[\\p{Alphabetic}\\p{Number}_]", "u");
} catch {}
var ih = class e {
	constructor(e, t, n, r, i, a) {
		this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = i, a && (a._state = this);
		for (let e = 0; e < this.config.dynamicSlots.length; e++) cm(this, e << 1);
		this.computeSlot = null;
	}
	field(e, t = !0) {
		let n = this.config.address[e.id];
		if (n == null) {
			if (t) throw RangeError("Field is not present in this state");
		} else return cm(this, n), lm(this, n);
	}
	update(...e) {
		return Tm(this, e, !0);
	}
	applyTransaction(t) {
		let n = this.config, { base: r, compartments: i } = n, a;
		for (let e of t.effects) e.is(im.reconfigure) ? (n &&= (i = /* @__PURE__ */ new Map(), n.compartments.forEach((e, t) => i.set(t, e)), null), i.set(e.value.compartment, e.value.extension)) : e.is(bm.reconfigure) ? (n = null, r = e.value) : e.is(bm.appendConfig) && (n = null, r = eh(r).concat(e.value));
		n ? a = t.startState.values.slice() : (n = om.resolve(r, i, this), a = new e(n, this.doc, this.selection, n.dynamicSlots.map(() => null), (e, t) => t.reconfigure(e, this), null).values);
		let o = t.startState.facet(dm) ? t.newSelection : t.newSelection.asSingle();
		new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t);
	}
	replaceSelection(e) {
		return typeof e == "string" && (e = this.toText(e)), this.changeByRange((t) => ({
			changes: {
				from: t.from,
				to: t.to,
				insert: e
			},
			range: B.cursor(t.from + e.length, -1)
		}));
	}
	changeByRange(e) {
		let t = this.selection, n = e(t.ranges[0]), r = this.changes(n.changes), i = [n.range], a = eh(n.effects);
		for (let n = 1; n < t.ranges.length; n++) {
			let o = e(t.ranges[n]), s = this.changes(o.changes), c = s.map(r);
			for (let e = 0; e < n; e++) i[e] = i[e].map(c);
			let l = r.mapDesc(s, !0);
			i.push(o.range.map(l)), r = r.compose(c), a = bm.mapEffects(a, c).concat(bm.mapEffects(eh(o.effects), l));
		}
		return {
			changes: r,
			selection: B.create(i, t.mainIndex),
			effects: a
		};
	}
	changes(t = []) {
		return t instanceof up ? t : up.of(t, this.doc.length, this.facet(e.lineSeparator));
	}
	toText(t) {
		return z.of(t.split(this.facet(e.lineSeparator) || sp));
	}
	sliceDoc(e = 0, t = this.doc.length) {
		return this.doc.sliceString(e, t, this.lineBreak);
	}
	facet(e) {
		let t = this.config.address[e.id];
		return t == null ? e.default : (cm(this, t), lm(this, t));
	}
	toJSON(e) {
		let t = {
			doc: this.sliceDoc(),
			selection: this.selection.toJSON()
		};
		if (e) for (let n in e) {
			let r = e[n];
			r instanceof Ep && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this));
		}
		return t;
	}
	static fromJSON(t, n = {}, r) {
		if (!t || typeof t.doc != "string") throw RangeError("Invalid JSON representation for EditorState");
		let i = [];
		if (r) {
			for (let e in r) if (Object.prototype.hasOwnProperty.call(t, e)) {
				let n = r[e], a = t[e];
				i.push(n.init((e) => n.spec.fromJSON(a, e)));
			}
		}
		return e.create({
			doc: t.doc,
			selection: B.fromJSON(t.selection),
			extensions: n.extensions ? i.concat([n.extensions]) : i
		});
	}
	static create(t = {}) {
		let n = om.resolve(t.extensions || [], /* @__PURE__ */ new Map()), r = t.doc instanceof z ? t.doc : z.of((t.doc || "").split(n.staticFacet(e.lineSeparator) || sp)), i = t.selection ? t.selection instanceof B ? t.selection : B.single(t.selection.anchor, t.selection.head) : B.single(0);
		return vp(i, r.length), n.staticFacet(dm) || (i = i.asSingle()), new e(n, r, i, n.dynamicSlots.map(() => null), (e, t) => t.create(e), null);
	}
	get tabSize() {
		return this.facet(e.tabSize);
	}
	get lineBreak() {
		return this.facet(e.lineSeparator) || "\n";
	}
	get readOnly() {
		return this.facet(gm);
	}
	phrase(t, ...n) {
		for (let n of this.facet(e.phrases)) if (Object.prototype.hasOwnProperty.call(n, t)) {
			t = n[t];
			break;
		}
		return n.length && (t = t.replace(/\$(\$|\d*)/g, (e, t) => {
			if (t == "$") return "$";
			let r = +(t || 1);
			return !r || r > n.length ? e : n[r - 1];
		})), t;
	}
	languageDataAt(e, t, n = -1) {
		let r = [];
		for (let i of this.facet(um)) for (let a of i(this, t, n)) Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e]);
		return r;
	}
	charCategorizer(e) {
		let t = this.languageDataAt("wordChars", e);
		return function(e) {
			return (t) => {
				if (!/\S/.test(t)) return th.Space;
				if (function(e) {
					if (rh) return rh.test(e);
					for (let t = 0; t < e.length; t++) {
						let n = e[t];
						if (/\w/.test(n) || n > "" && (n.toUpperCase() != n.toLowerCase() || nh.test(n))) return !0;
					}
					return !1;
				}(t)) return th.Word;
				for (let n = 0; n < e.length; n++) if (t.indexOf(e[n]) > -1) return th.Word;
				return th.Other;
			};
		}(t.length ? t[0] : "");
	}
	wordAt(e) {
		let { text: t, from: n, length: r } = this.doc.lineAt(e), i = this.charCategorizer(e), a = e - n, o = e - n;
		for (; a > 0;) {
			let e = op(t, a, !1);
			if (i(t.slice(e, a)) != th.Word) break;
			a = e;
		}
		for (; o < r;) {
			let e = op(t, o);
			if (i(t.slice(o, e)) != th.Word) break;
			o = e;
		}
		return a == o ? null : B.range(a + n, o + n);
	}
};
ih.allowMultipleSelections = dm, ih.tabSize = /*@__PURE__*/ V.define({ combine: (e) => e.length ? e[0] : 4 }), ih.lineSeparator = fm, ih.readOnly = gm, ih.phrases = /*@__PURE__*/ V.define({ compare(e, t) {
	let n = Object.keys(e), r = Object.keys(t);
	return n.length == r.length && n.every((n) => e[n] == t[n]);
} }), ih.languageData = um, ih.changeFilter = pm, ih.transactionFilter = mm, ih.transactionExtender = hm, im.reconfigure = /*@__PURE__*/ bm.define();
function ah(e, t, n = {}) {
	let r = {};
	for (let t of e) for (let e of Object.keys(t)) {
		let i = t[e], a = r[e];
		if (a === void 0) r[e] = i;
		else if (a !== i && i !== void 0) {
			if (Object.hasOwnProperty.call(n, e)) r[e] = n[e](a, i);
			else throw Error("Config merge conflict for field " + e);
		}
	}
	for (let e in t) r[e] === void 0 && (r[e] = t[e]);
	return r;
}
var oh = class {
	eq(e) {
		return this == e;
	}
	range(e, t = e) {
		return ch.create(e, t, this);
	}
};
oh.prototype.startSide = oh.prototype.endSide = 0, oh.prototype.point = !1, oh.prototype.mapMode = cp.TrackDel;
function sh(e, t) {
	return e == t || e.constructor == t.constructor && e.eq(t);
}
var ch = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.value = n;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
};
function lh(e, t) {
	return e.from - t.from || e.value.startSide - t.value.startSide;
}
var uh = class e {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.value = n, this.maxPoint = r;
	}
	get length() {
		return fh(this.to);
	}
	findIndex(e, t, n, r = 0) {
		let i = n ? this.to : this.from;
		for (let a = r, o = i.length;;) {
			if (a == o) return a;
			let r = a + o >> 1, s = i[r] - e || (n ? this.value[r].endSide : this.value[r].startSide) - t;
			if (r == a) return s >= 0 ? a : o;
			s >= 0 ? o = r : a = r + 1;
		}
	}
	between(e, t, n, r) {
		for (let i = this.findIndex(t, -1e9, !0), a = this.findIndex(n, 1e9, !1, i); i < a; i++) if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1) return !1;
	}
	map(t, n, r, i, a) {
		let o = [], s = [], c = [], l = -1, u = -1;
		e: for (let e = 0; e < this.value.length; e++) {
			let d = this.value[e], f = this.from[e] + t, p = this.to[e] + t, m, h;
			if (f == p) {
				let e = n.mapPos(f, d.startSide, d.mapMode);
				if (e == null || (m = h = e, d.startSide != d.endSide && (h = n.mapPos(f, d.endSide)) < m)) continue;
			} else if (m = n.mapPos(f, d.startSide), h = n.mapPos(p, d.endSide), m > h || m == h && d.startSide > 0 && d.endSide <= 0) continue;
			if (!((h - m || d.endSide - d.startSide) < 0)) {
				if (l < 0 && (l = m), d.point && (u = Math.max(u, h - m)), (m - r || d.startSide - i) >= 0) o.push(d), s.push(m - l), c.push(h - l), r = h, i = d.endSide;
				else {
					if (m == h) for (let e = o.length; e > 0; e--) {
						if ((m - (c[e - 1] + l) || d.startSide - o[e - 1].endSide) >= 0) {
							o.splice(e, 0, d), s.splice(e, 0, m - l), c.splice(e, 0, h - l);
							continue e;
						}
						if ((m - (s[e - 1] + l) || d.endSide - o[e - 1].startSide) > 0) break;
					}
					a(m, h, d);
				}
			}
		}
		return {
			mapped: o.length ? new e(s, c, o, u) : null,
			pos: l
		};
	}
}, dh = class e {
	constructor(e, t, n, r) {
		this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r;
	}
	static create(t, n, r, i) {
		return new e(t, n, r, i);
	}
	get length() {
		let e = this.chunk.length - 1;
		return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length);
	}
	get size() {
		if (this.isEmpty) return 0;
		let e = this.nextLayer.size;
		for (let t of this.chunk) e += t.value.length;
		return e;
	}
	chunkEnd(e) {
		return this.chunkPos[e] + this.chunk[e].length;
	}
	update(t) {
		let { add: n = [], sort: r = !1, filterFrom: i = 0, filterTo: a = this.length } = t, o = t.filter;
		if (n.length == 0 && !o) return this;
		if (r && (n = n.slice().sort(lh)), this.isEmpty) return n.length ? e.of(n) : this;
		let s = new gh(this, null, -1).goto(0), c = 0, l = [], u = new mh();
		for (; s.value || c < n.length;) if (c < n.length && (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0) {
			let e = n[c++];
			u.addInner(e.from, e.to, e.value, !1) || l.push(e);
		} else s.rangeIndex == 1 && s.chunkIndex < this.chunk.length && (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) && (!o || i > this.chunkEnd(s.chunkIndex) || a < this.chunkPos[s.chunkIndex]) && u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex]) ? s.nextChunk() : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) && (u.addInner(s.from, s.to, s.value, !1) || l.push(ch.create(s.from, s.to, s.value))), s.next());
		return u.finishInner(this.nextLayer.isEmpty && !l.length ? e.empty : this.nextLayer.update({
			add: l,
			filter: o,
			filterFrom: i,
			filterTo: a
		}));
	}
	map(t) {
		if (t.empty || this.isEmpty) return this;
		let n = [], r = [], i = -1, a, o = (e, t, n) => {
			(a ||= new mh()).addRange(e, t, n, !1);
		};
		for (let e = 0; e < this.chunk.length; e++) {
			let a = this.chunkPos[e], s = this.chunk[e], c = t.touchesRange(a, a + s.length);
			if (c === !1) i = Math.max(i, s.maxPoint), n.push(s), r.push(t.mapPos(a));
			else if (c === !0) {
				let [e, c] = n.length ? [fh(r) + fh(n).length, fh(fh(n).value).endSide] : [-1, -1], { mapped: l, pos: u } = s.map(a, t, e, c, o);
				l && (i = Math.max(i, l.maxPoint), n.push(l), r.push(u));
			}
		}
		let s = this.nextLayer.map(t);
		return a && (s = a.finishInner(s)), n.length == 0 ? s : new e(r, n, s || e.empty, i);
	}
	between(e, t, n) {
		if (!this.isEmpty) {
			for (let r = 0; r < this.chunk.length; r++) {
				let i = this.chunkPos[r], a = this.chunk[r];
				if (t >= i && e <= i + a.length && a.between(i, e - i, t - i, n) === !1) return;
			}
			this.nextLayer.between(e, t, n);
		}
	}
	iter(e = 0) {
		return _h.from([this]).goto(e);
	}
	get isEmpty() {
		return this.nextLayer == this;
	}
	static iter(e, t = 0) {
		return _h.from(e).goto(t);
	}
	static compare(e, t, n, r, i = -1) {
		let a = e.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), o = t.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), s = hh(a, o, n), c = new yh(a, s, i), l = new yh(o, s, i);
		n.iterGaps((e, t, n) => bh(c, e, l, t, n, r)), n.empty && n.length == 0 && bh(c, 0, l, 0, 0, r);
	}
	static eq(e, t, n = 0, r) {
		r ??= 1e9 - 1;
		let i = e.filter((e) => !e.isEmpty && t.indexOf(e) < 0), a = t.filter((t) => !t.isEmpty && e.indexOf(t) < 0);
		if (i.length != a.length) return !1;
		if (!i.length) return !0;
		let o = hh(i, a), s = new yh(i, o, 0).goto(n), c = new yh(a, o, 0).goto(n);
		for (;;) {
			if (s.to != c.to || !xh(s.active, c.active) || s.point && (!c.point || !sh(s.point, c.point))) return !1;
			if (s.to > r) return !0;
			s.next(), c.next();
		}
	}
	static spans(e, t, n, r, i = -1) {
		let a = new yh(e, null, i).goto(t), o = t, s = a.openStart;
		for (;;) {
			let e = Math.min(a.to, n);
			if (a.point) {
				let n = a.activeForPoint(a.to), i = a.pointFrom < t ? n.length + 1 : a.point.startSide < 0 ? n.length : Math.min(n.length, s);
				r.point(o, e, a.point, n, i, a.pointRank), s = Math.min(a.openEnd(e), n.length);
			} else e > o && (r.span(o, e, a.active, s), s = a.openEnd(e));
			if (a.to > n) return s + (a.point && a.to > n ? 1 : 0);
			o = a.to, a.next();
		}
	}
	static of(e, t = !1) {
		let n = new mh();
		for (let r of e instanceof ch ? [e] : t ? ph(e) : e) n.add(r.from, r.to, r.value);
		return n.finish();
	}
	static join(t) {
		if (!t.length) return e.empty;
		let n = fh(t);
		for (let r = t.length - 2; r >= 0; r--) for (let i = t[r]; i != e.empty; i = i.nextLayer) n = new e(i.chunkPos, i.chunk, n, Math.max(i.maxPoint, n.maxPoint));
		return n;
	}
};
function fh(e) {
	return e[e.length - 1];
}
function ph(e) {
	if (e.length > 1) for (let t = e[0], n = 1; n < e.length; n++) {
		let r = e[n];
		if (lh(t, r) > 0) return e.slice().sort(lh);
		t = r;
	}
	return e;
}
dh.empty = /*@__PURE__*/ new dh([], [], null, -1), dh.empty.nextLayer = dh.empty;
var mh = class e {
	finishChunk(e) {
		this.chunks.push(new uh(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, e && (this.from = [], this.to = [], this.value = []);
	}
	constructor() {
		this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null;
	}
	add(e, t, n) {
		this.addRange(e, t, n, !0);
	}
	addRange(t, n, r, i) {
		this.addInner(t, n, r, i) || (this.nextLayer ||= new e()).addRange(t, n, r, i);
	}
	addInner(e, t, n, r) {
		let i = e - this.lastTo || n.startSide - this.last.endSide;
		if (r && i <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0) throw Error("Ranges must be added sorted by `from` position and `startSide`");
		return i < 0 ? !1 : (this.from.length == 250 && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = e), this.from.push(e - this.chunkStart), this.to.push(t - this.chunkStart), this.last = n, this.lastFrom = e, this.lastTo = t, this.value.push(n), n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)), !0);
	}
	addChunk(e, t) {
		if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0) return !1;
		this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e);
		let n = t.value.length - 1;
		return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, !0;
	}
	finish() {
		return this.finishInner(dh.empty);
	}
	finishInner(e) {
		if (this.from.length && this.finishChunk(!1), this.chunks.length == 0) return e;
		let t = dh.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint);
		return this.from = null, t;
	}
};
function hh(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let t of e) for (let e = 0; e < t.chunk.length; e++) t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e]);
	let i = /* @__PURE__ */ new Set();
	for (let e of t) for (let t = 0; t < e.chunk.length; t++) {
		let a = r.get(e.chunk[t]);
		a != null && (n ? n.mapPos(a) : a) == e.chunkPos[t] && !n?.touchesRange(a, a + e.chunk[t].length) && i.add(e.chunk[t]);
	}
	return i;
}
var gh = class {
	constructor(e, t, n, r = 0) {
		this.layer = e, this.skip = t, this.minPoint = n, this.rank = r;
	}
	get startSide() {
		return this.value ? this.value.startSide : 0;
	}
	get endSide() {
		return this.value ? this.value.endSide : 0;
	}
	goto(e, t = -1e9) {
		return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, !1), this;
	}
	gotoInner(e, t, n) {
		for (; this.chunkIndex < this.layer.chunk.length;) {
			let t = this.layer.chunk[this.chunkIndex];
			if (!(this.skip && this.skip.has(t) || this.layer.chunkEnd(this.chunkIndex) < e || t.maxPoint < this.minPoint)) break;
			this.chunkIndex++, n = !1;
		}
		if (this.chunkIndex < this.layer.chunk.length) {
			let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, !0);
			(!n || this.rangeIndex < r) && this.setRangeIndex(r);
		}
		this.next();
	}
	forward(e, t) {
		(this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0);
	}
	next() {
		for (;;) if (this.chunkIndex == this.layer.chunk.length) {
			this.from = this.to = 1e9, this.value = null;
			break;
		} else {
			let e = this.layer.chunkPos[this.chunkIndex], t = this.layer.chunk[this.chunkIndex], n = e + t.from[this.rangeIndex];
			if (this.from = n, this.to = e + t.to[this.rangeIndex], this.value = t.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break;
		}
	}
	setRangeIndex(e) {
		if (e == this.layer.chunk[this.chunkIndex].value.length) {
			if (this.chunkIndex++, this.skip) for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
			this.rangeIndex = 0;
		} else this.rangeIndex = e;
	}
	nextChunk() {
		this.chunkIndex++, this.rangeIndex = 0, this.next();
	}
	compare(e) {
		return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide;
	}
}, _h = class e {
	constructor(e) {
		this.heap = e;
	}
	static from(t, n = null, r = -1) {
		let i = [];
		for (let e = 0; e < t.length; e++) for (let a = t[e]; !a.isEmpty; a = a.nextLayer) a.maxPoint >= r && i.push(new gh(a, n, r, e));
		return i.length == 1 ? i[0] : new e(i);
	}
	get startSide() {
		return this.value ? this.value.startSide : 0;
	}
	goto(e, t = -1e9) {
		for (let n of this.heap) n.goto(e, t);
		for (let e = this.heap.length >> 1; e >= 0; e--) vh(this.heap, e);
		return this.next(), this;
	}
	forward(e, t) {
		for (let n of this.heap) n.forward(e, t);
		for (let e = this.heap.length >> 1; e >= 0; e--) vh(this.heap, e);
		(this.to - e || this.value.endSide - t) < 0 && this.next();
	}
	next() {
		if (this.heap.length == 0) this.from = this.to = 1e9, this.value = null, this.rank = -1;
		else {
			let e = this.heap[0];
			this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), vh(this.heap, 0);
		}
	}
};
function vh(e, t) {
	for (let n = e[t];;) {
		let r = (t << 1) + 1;
		if (r >= e.length) break;
		let i = e[r];
		if (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && (i = e[r + 1], r++), n.compare(i) < 0) break;
		e[r] = n, e[t] = i, t = r;
	}
}
var yh = class {
	constructor(e, t, n) {
		this.minPoint = n, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = _h.from(e, t, n);
	}
	goto(e, t = -1e9) {
		return this.cursor.goto(e, t), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = e, this.endSide = t, this.openStart = -1, this.next(), this;
	}
	forward(e, t) {
		for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0;) this.removeActive(this.minActive);
		this.cursor.forward(e, t);
	}
	removeActive(e) {
		Sh(this.active, e), Sh(this.activeTo, e), Sh(this.activeRank, e), this.minActive = wh(this.active, this.activeTo);
	}
	addActive(e) {
		let t = 0, { value: n, to: r, rank: i } = this.cursor;
		for (; t < this.activeRank.length && (i - this.activeRank[t] || r - this.activeTo[t]) > 0;) t++;
		Ch(this.active, t, n), Ch(this.activeTo, t, r), Ch(this.activeRank, t, i), e && Ch(e, t, this.cursor.from), this.minActive = wh(this.active, this.activeTo);
	}
	next() {
		let e = this.to, t = this.point;
		this.point = null;
		let n = this.openStart < 0 ? [] : null;
		for (;;) {
			let r = this.minActive;
			if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
				if (this.activeTo[r] > e) {
					this.to = this.activeTo[r], this.endSide = this.active[r].endSide;
					break;
				}
				this.removeActive(r), n && Sh(n, r);
			} else if (!this.cursor.value) {
				this.to = this.endSide = 1e9;
				break;
			} else if (this.cursor.from > e) {
				this.to = this.cursor.from, this.endSide = this.cursor.startSide;
				break;
			} else {
				let e = this.cursor.value;
				if (!e.point) this.addActive(n), this.cursor.next();
				else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to) this.cursor.next();
				else {
					this.point = e, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = e.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
					break;
				}
			}
		}
		if (n) {
			this.openStart = 0;
			for (let t = n.length - 1; t >= 0 && n[t] < e; t--) this.openStart++;
		}
	}
	activeForPoint(e) {
		if (!this.active.length) return this.active;
		let t = [];
		for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--) (this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n]);
		return t.reverse();
	}
	openEnd(e) {
		let t = 0;
		for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--) t++;
		return t;
	}
};
function bh(e, t, n, r, i, a) {
	e.goto(t), n.goto(r);
	let o = r + i, s = r, c = r - t, l = !!a.boundChange;
	for (let t = !1;;) {
		let r = e.to + c - n.to, i = r || e.endSide - n.endSide, u = i < 0 ? e.to + c : n.to, d = Math.min(u, o);
		if (e.point || n.point ? (e.point && n.point && sh(e.point, n.point) && xh(e.activeForPoint(e.to), n.activeForPoint(n.to)) || a.comparePoint(s, d, e.point, n.point), t = !1) : (t &&= (a.boundChange(s), !1), d > s && !xh(e.active, n.active) && a.compareRange(s, d, e.active, n.active), l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)), u > o) break;
		s = u, i <= 0 && e.next(), i >= 0 && n.next();
	}
}
function xh(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] != t[n] && !sh(e[n], t[n])) return !1;
	return !0;
}
function Sh(e, t) {
	for (let n = t, r = e.length - 1; n < r; n++) e[n] = e[n + 1];
	e.pop();
}
function Ch(e, t, n) {
	for (let n = e.length - 1; n >= t; n--) e[n + 1] = e[n];
	e[t] = n;
}
function wh(e, t) {
	let n = -1, r = 1e9;
	for (let i = 0; i < t.length; i++) (t[i] - r || e[i].endSide - e[n].endSide) < 0 && (n = i, r = t[i]);
	return n;
}
function Th(e, t, n = e.length) {
	let r = 0;
	for (let i = 0; i < n && i < e.length;) e.charCodeAt(i) == 9 ? (r += t - r % t, i++) : (r++, i = op(e, i));
	return r;
}
// node_modules/style-mod/src/style-mod.js
var Eh = "ͼ", eg = typeof Symbol > "u" ? "__ͼ" : Symbol.for(Eh), tg = typeof Symbol > "u" ? "__styleSet" + Math.floor(Math.random() * 1e8) : Symbol("styleSet"), ng = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {}, rg = class {
	constructor(e, t) {
		this.rules = [];
		let { finish: n } = t || {};
		function r(e, t, i, a) {
			let o = [], s = /^@(\w+)\b/.exec(e[0]), c = s && s[1] == "keyframes";
			if (s && t == null) return i.push(e[0] + ";");
			for (let n in t) {
				let a = t[n];
				if (/&/.test(n)) r(n.split(/,\s*/).map((t) => e.map((e) => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), a, i);
				else if (a && typeof a == "object") {
					if (!s) throw RangeError("The value of a property (" + n + ") should be a primitive value.");
					r(ig(n), a, o, c);
				} else a != null && (/^--/.test(n) || (n = n.replace(/_.*/, "").replace(/[A-Z]/g, (e) => "-" + e.toLowerCase())), o.push(n + ": " + a + ";"));
			}
			(o.length || c) && i.push((n && !s && !a ? e.map(n) : e).join(", ") + " {" + o.join(" ") + "}");
		}
		for (let t in e) r(ig(t), e[t], this.rules);
	}
	getRules() {
		return this.rules.join("\n");
	}
	static newName() {
		let e = ng[eg] || 1;
		return ng[eg] = e + 1, Eh + e.toString(36);
	}
	static mount(e, t, n) {
		let r = e[tg], i = n && n.nonce;
		r ? i && r.setNonce(i) : r = new og(e, i), r.mount(Array.isArray(t) ? t : [t], e);
	}
};
function ig(e) {
	if (/^@/.test(e)) return [e];
	let t = [], n = 0, r = null, i = 0, a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		s == "\\" ? o++ : s == "\"" || s == "'" ? s == r ? r = !1 : r ||= s : (s == "[" || s == "(") && !r ? n++ : (s == "]" || s == ")") && !r ? n-- : s == "," && !n && !r && (t.push(e.slice(a, i)), a = o + 1), /\S/.test(s) ? i = o + 1 : o == a && a++;
	}
	return t.push(e.slice(a, i)), t;
}
for (var ag = /* @__PURE__ */ new Map(), og = class {
	constructor(e, t) {
		let n = e.ownerDocument || e, r = n.defaultView;
		if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
			let t = ag.get(n);
			if (t) return e[tg] = t;
			this.sheet = new r.CSSStyleSheet(), ag.set(n, this);
		} else this.styleTag = n.createElement("style"), t && this.styleTag.setAttribute("nonce", t);
		this.modules = [], e[tg] = this;
	}
	mount(e, t) {
		let n = this.sheet, r = 0, i = 0, a = !1;
		for (let t = 0; t < e.length; t++) {
			let o = e[t], s = this.modules.indexOf(o);
			if (s < i && s > -1 && (this.modules.splice(s, 1), a = !0, i--, s = -1), s == -1) {
				if (this.modules.splice(i++, 0, o), a = !0, n) for (let e = 0; e < o.rules.length; e++) n.insertRule(o.rules[e], r++);
			} else {
				for (; i < s;) r += this.modules[i++].rules.length;
				r += o.rules.length, i++;
			}
		}
		if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
		else {
			if (a) {
				let e = "";
				for (let t = 0; t < this.modules.length; t++) e += this.modules[t].getRules() + "\n";
				this.styleTag.textContent = e;
			}
			let e = t.head || t;
			this.styleTag.parentNode != e && e.insertBefore(this.styleTag, e.firstChild);
		}
	}
	setNonce(e) {
		this.styleTag && this.styleTag.getAttribute("nonce") != e && this.styleTag.setAttribute("nonce", e);
	}
}, 
// node_modules/w3c-keyname/index.js
sg = {
	8: "Backspace",
	9: "Tab",
	10: "Enter",
	12: "NumLock",
	13: "Enter",
	16: "Shift",
	17: "Control",
	18: "Alt",
	20: "CapsLock",
	27: "Escape",
	32: " ",
	33: "PageUp",
	34: "PageDown",
	35: "End",
	36: "Home",
	37: "ArrowLeft",
	38: "ArrowUp",
	39: "ArrowRight",
	40: "ArrowDown",
	44: "PrintScreen",
	45: "Insert",
	46: "Delete",
	59: ";",
	61: "=",
	91: "Meta",
	92: "Meta",
	106: "*",
	107: "+",
	108: ",",
	109: "-",
	110: ".",
	111: "/",
	144: "NumLock",
	145: "ScrollLock",
	160: "Shift",
	161: "Shift",
	162: "Control",
	163: "Control",
	164: "Alt",
	165: "Alt",
	173: "-",
	186: ";",
	187: "=",
	188: ",",
	189: "-",
	190: ".",
	191: "/",
	192: "`",
	219: "[",
	220: "\\",
	221: "]",
	222: "'"
}, cg = {
	48: ")",
	49: "!",
	50: "@",
	51: "#",
	52: "$",
	53: "%",
	54: "^",
	55: "&",
	56: "*",
	57: "(",
	59: ":",
	61: "+",
	173: "_",
	186: ":",
	187: "+",
	188: "<",
	189: "_",
	190: ">",
	191: "?",
	192: "~",
	219: "{",
	220: "|",
	221: "}",
	222: "\""
}, lg = typeof navigator < "u" && /Mac/.test(navigator.platform), ug = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), dg = 0; dg < 10; dg++) sg[48 + dg] = sg[96 + dg] = String(dg);
for (var dg = 1; dg <= 24; dg++) sg[dg + 111] = "F" + dg;
for (var dg = 65; dg <= 90; dg++) sg[dg] = String.fromCharCode(dg + 32), cg[dg] = String.fromCharCode(dg);
for (var fg in sg) cg.hasOwnProperty(fg) || (cg[fg] = sg[fg]);
// node_modules/@codemirror/view/dist/index.js
var pg = typeof navigator < "u" ? navigator : {
	userAgent: "",
	vendor: "",
	platform: ""
}, mg = typeof document < "u" ? document : { documentElement: { style: {} } }, hg = /*@__PURE__*/ /Edge\/(\d+)/.exec(pg.userAgent), gg = /*@__PURE__*/ /MSIE \d/.test(pg.userAgent), _g = /*@__PURE__*/ /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(pg.userAgent), vg = !!(gg || _g || hg), yg = !vg && /*@__PURE__*/ /gecko\/(\d+)/i.test(pg.userAgent), bg = !vg && /*@__PURE__*/ /Chrome\/(\d+)/.exec(pg.userAgent), xg = "webkitFontSmoothing" in mg.documentElement.style, Sg = !vg && /*@__PURE__*/ /Apple Computer/.test(pg.vendor), Cg = Sg && (/*@__PURE__*/ /Mobile\/\w+/.test(pg.userAgent) || pg.maxTouchPoints > 2), H = {
	mac: Cg || /*@__PURE__*/ /Mac/.test(pg.platform),
	windows: /*@__PURE__*/ /Win/.test(pg.platform),
	linux: /*@__PURE__*/ /Linux|X11/.test(pg.platform),
	ie: vg,
	ie_version: gg ? mg.documentMode || 6 : _g ? +_g[1] : hg ? +hg[1] : 0,
	gecko: yg,
	gecko_version: yg ? +(/*@__PURE__*/ /Firefox\/(\d+)/.exec(pg.userAgent) || [0, 0])[1] : 0,
	chrome: !!bg,
	chrome_version: bg ? +bg[1] : 0,
	ios: Cg,
	android: /*@__PURE__*/ /Android\b/.test(pg.userAgent),
	webkit: xg,
	webkit_version: xg ? +(/*@__PURE__*/ /\bAppleWebKit\/(\d+)/.exec(pg.userAgent) || [0, 0])[1] : 0,
	safari: Sg,
	safari_version: Sg ? +(/*@__PURE__*/ /\bVersion\/(\d+(\.\d+)?)/.exec(pg.userAgent) || [0, 0])[1] : 0,
	tabSize: mg.documentElement.style.tabSize == null ? "-moz-tab-size" : "tab-size"
};
function wg(e, t) {
	for (let n in e) n == "class" && t.class ? t.class += " " + e.class : n == "style" && t.style ? t.style += ";" + e.style : t[n] = e[n];
	return t;
}
var Tg = /*@__PURE__*/ Object.create(null);
function Eg(e, t, n) {
	if (e == t) return !0;
	e ||= Tg, t ||= Tg;
	let r = Object.keys(e), i = Object.keys(t);
	if (+r.length != +i.length) return !1;
	for (let a of r) if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a])) return !1;
	return !0;
}
function e_(e, t, n) {
	let r = !1;
	if (t) for (let i in t) n && i in n || (r = !0, i == "style" ? e.style.cssText = "" : e.removeAttribute(i));
	if (n) for (let i in n) t && t[i] == n[i] || (r = !0, i == "style" ? e.style.cssText = n[i] : e.setAttribute(i, n[i]));
	return r;
}
function t_(e) {
	let t = Object.create(null);
	for (let n = 0; n < e.attributes.length; n++) {
		let r = e.attributes[n];
		t[r.name] = r.value;
	}
	return t;
}
var n_ = class {
	eq(e) {
		return !1;
	}
	updateDOM(e, t, n) {
		return !1;
	}
	compare(e) {
		return this == e || this.constructor == e.constructor && this.eq(e);
	}
	get estimatedHeight() {
		return -1;
	}
	get lineBreaks() {
		return 0;
	}
	ignoreEvent(e) {
		return !0;
	}
	coordsAt(e, t, n) {
		return null;
	}
	get isHidden() {
		return !1;
	}
	get editable() {
		return !1;
	}
	destroy(e) {}
}, r_ = /*@__PURE__*/ (function(e) {
	return e[e.Text = 0] = "Text", e[e.WidgetBefore = 1] = "WidgetBefore", e[e.WidgetAfter = 2] = "WidgetAfter", e[e.WidgetRange = 3] = "WidgetRange", e;
})(r_ ||= {}), i_ = class extends oh {
	constructor(e, t, n, r) {
		super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r;
	}
	get heightRelevant() {
		return !1;
	}
	static mark(e) {
		return new a_(e);
	}
	static widget(e) {
		let t = Math.max(-1e4, Math.min(1e4, e.side || 0)), n = !!e.block;
		return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new s_(e, t, t, n, e.widget || null, !1);
	}
	static replace(e) {
		let t = !!e.block, n, r;
		if (e.isBlockGap) n = -5e8, r = 4e8;
		else {
			let { start: i, end: a } = c_(e, t);
			n = (i ? t ? -3e8 : -1 : 5e8) - 1, r = (a ? t ? 2e8 : 1 : -6e8) + 1;
		}
		return new s_(e, n, r, t, e.widget || null, !0);
	}
	static line(e) {
		return new o_(e);
	}
	static set(e, t = !1) {
		return dh.of(e, t);
	}
	hasHeight() {
		return this.widget ? this.widget.estimatedHeight > -1 : !1;
	}
};
i_.none = dh.empty;
var a_ = class e extends i_ {
	constructor(e) {
		let { start: t, end: n } = c_(e);
		super(t ? -1 : 5e8, n ? 1 : -6e8, null, e), this.tagName = e.tagName || "span", this.attrs = e.class && e.attributes ? wg(e.attributes, { class: e.class }) : e.class ? { class: e.class } : e.attributes || Tg;
	}
	eq(t) {
		return this == t || t instanceof e && this.tagName == t.tagName && Eg(this.attrs, t.attrs);
	}
	range(e, t = e) {
		if (e >= t) throw RangeError("Mark decorations may not be empty");
		return super.range(e, t);
	}
};
a_.prototype.point = !1;
var o_ = class e extends i_ {
	constructor(e) {
		super(-2e8, -2e8, null, e);
	}
	eq(t) {
		return t instanceof e && this.spec.class == t.spec.class && Eg(this.spec.attributes, t.spec.attributes);
	}
	range(e, t = e) {
		if (t != e) throw RangeError("Line decoration ranges must be zero-length");
		return super.range(e, t);
	}
};
o_.prototype.mapMode = cp.TrackBefore, o_.prototype.point = !0;
var s_ = class e extends i_ {
	constructor(e, t, n, r, i, a) {
		super(t, n, i, e), this.block = r, this.isReplace = a, this.mapMode = r ? t <= 0 ? cp.TrackBefore : cp.TrackAfter : cp.TrackDel;
	}
	get type() {
		return this.startSide == this.endSide ? this.startSide <= 0 ? r_.WidgetBefore : r_.WidgetAfter : r_.WidgetRange;
	}
	get heightRelevant() {
		return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0);
	}
	eq(t) {
		return t instanceof e && function(e, t) {
			return e == t || !!(e && t && e.compare(t));
		}(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide;
	}
	range(e, t = e) {
		if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0)) throw RangeError("Invalid range for replacement decoration");
		if (!this.isReplace && t != e) throw RangeError("Widget decorations can only have zero-length ranges");
		return super.range(e, t);
	}
};
s_.prototype.point = !0;
function c_(e, t = !1) {
	let { inclusiveStart: n, inclusiveEnd: r } = e;
	return n ??= e.inclusive, r ??= e.inclusive, {
		start: n ?? t,
		end: r ?? t
	};
}
function l_(e, t, n, r = 0) {
	let i = n.length - 1;
	i >= 0 && n[i] + r >= e ? n[i] = Math.max(n[i], t) : n.push(e, t);
}
var u_ = class e extends oh {
	constructor(e, t, n) {
		super(), this.tagName = e, this.attributes = t, this.rank = n;
	}
	eq(t) {
		return t == this || t instanceof e && this.tagName == t.tagName && Eg(this.attributes, t.attributes);
	}
	static create(t) {
		return new e(t.tagName, t.attributes || Tg, t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100)));
	}
	static set(e, t = !1) {
		return dh.of(e, t);
	}
};
u_.prototype.startSide = u_.prototype.endSide = -1;
var d_ = (e) => e.nodeType == 1, f_ = (e) => e.nodeType == 3;
function p_(e) {
	return (e.nodeType == 11 ? e.getSelection ? e : e.ownerDocument : e).getSelection();
}
function m_(e, t) {
	return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1;
}
function h_(e, t) {
	if (!t.anchorNode) return !1;
	try {
		return m_(e, t.anchorNode);
	} catch {
		return !1;
	}
}
function g_(e) {
	return f_(e) ? o1(e, 0, e.nodeValue.length).getClientRects() : d_(e) ? e.getClientRects() : [];
}
function __(e, t, n, r) {
	return n ? b_(e, t, n, r, -1) || b_(e, t, n, r, 1) : !1;
}
function v_(e) {
	for (var t = 0;; t++) if (!(e = e.previousSibling)) return t;
}
function y_(e) {
	return d_(e) && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName);
}
function b_(e, t, n, r, i) {
	for (;;) {
		if (e == n && t == r) return !0;
		if (t == (i < 0 ? 0 : x_(e))) {
			if (e.nodeName == "DIV") return !1;
			let n = e.parentNode;
			if (!n || !d_(n)) return !1;
			t = v_(e) + (i < 0 ? 0 : 1), e = n;
		} else if (d_(e)) {
			if (e = e.childNodes[t + (i < 0 ? -1 : 0)], d_(e) && (e.nodeName == "IMG" || e.nodeName == "BR" || e.contentEditable == "false")) return !1;
			t = i < 0 ? x_(e) : 0;
		} else return !1;
	}
}
function x_(e) {
	return f_(e) ? e.nodeValue.length : e.childNodes.length;
}
function S_(e, t) {
	let { left: n, right: r } = e;
	if (n == r) return e;
	let i = t ? n : r;
	return {
		left: i,
		right: i,
		top: e.top,
		bottom: e.bottom
	};
}
function C_(e, t) {
	let { left: n, right: r, top: i, bottom: a } = e;
	for (let e of t) e.left != null && (n = Math.max(n, e.left)), e.right != null && (r = Math.min(r, e.right)), e.top != null && (i = Math.max(i, e.top)), e.bottom != null && (a = Math.min(a, e.bottom));
	return {
		left: n,
		right: r,
		top: i,
		bottom: a
	};
}
function w_(e) {
	let t = e.visualViewport;
	return t ? {
		left: 0,
		right: t.width,
		top: 0,
		bottom: t.height
	} : {
		left: 0,
		right: e.innerWidth,
		top: 0,
		bottom: e.innerHeight
	};
}
function T_(e, t) {
	let n = t.width / e.offsetWidth, r = t.height / e.offsetHeight;
	return (n > .995 && n < 1.005 || !isFinite(n) || Math.abs(t.width - e.offsetWidth) < 1) && (n = 1), (r > .995 && r < 1.005 || !isFinite(r) || Math.abs(t.height - e.offsetHeight) < 1) && (r = 1), {
		scaleX: n,
		scaleY: r
	};
}
function E_(e, t = !0) {
	let n = e.ownerDocument, r = null, i = null;
	for (let a = e.parentNode; a && !(a == n.body || (!t || r) && i);) if (d_(a)) !i && a.scrollHeight > a.clientHeight && /scroll|auto/.test(getComputedStyle(a).overflowY) && (i = a), t && !r && a.scrollWidth > a.clientWidth && /scroll|auto/.test(getComputedStyle(a).overflowX) && (r = a), a = a.assignedSlot || a.parentNode;
	else if (a.nodeType == 11) a = a.host;
	else break;
	return {
		x: r,
		y: i
	};
}
var e1 = class {
	constructor() {
		this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
	}
	eq(e) {
		return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset;
	}
	setRange(e) {
		let { anchorNode: t, focusNode: n } = e;
		this.set(t, Math.min(e.anchorOffset, t ? x_(t) : 0), n, Math.min(e.focusOffset, n ? x_(n) : 0));
	}
	set(e, t, n, r) {
		this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r;
	}
};
function t1(e) {
	let t = [];
	for (let n = e; n; n = n.nodeType == 11 ? n.host : n.parentNode) d_(n) && t.push({
		node: n,
		left: n.scrollLeft,
		top: n.scrollTop
	});
	return t;
}
function n1(e, t = !0) {
	for (let { node: n, left: r, top: i } of e) t && n.scrollTop != i && (n.scrollTop = i), n.scrollLeft != r && (n.scrollLeft = r);
}
var r1 = null;
H.safari && H.safari_version >= 26 && (r1 = !1);
function i1(e) {
	if (e.setActive) return e.setActive();
	if (r1) return e.focus(r1);
	let t = t1(e);
	e.focus(r1 == null ? { get preventScroll() {
		return r1 = { preventScroll: !0 }, !0;
	} } : void 0), r1 || (r1 = !1, n1(t));
}
var a1;
function o1(e, t, n = t) {
	let r = a1 ||= document.createRange();
	return r.setEnd(e, n), r.setStart(e, t), r;
}
function s1(e, t, n, r) {
	let i = {
		key: t,
		code: t,
		keyCode: n,
		which: n,
		cancelable: !0
	};
	r && ({altKey: i.altKey, ctrlKey: i.ctrlKey, shiftKey: i.shiftKey, metaKey: i.metaKey} = r);
	let a = new KeyboardEvent("keydown", i);
	a.synthetic = !0, e.dispatchEvent(a);
	let o = new KeyboardEvent("keyup", i);
	return o.synthetic = !0, e.dispatchEvent(o), a.defaultPrevented || o.defaultPrevented;
}
function c1(e) {
	return e instanceof Window ? e.pageYOffset > Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4) : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4);
}
function l1(e, t) {
	for (let n = e, r = t;;) if (f_(n) && r > 0) return {
		node: n,
		offset: r
	};
	else if (d_(n) && r > 0) {
		if (n.contentEditable == "false") return null;
		n = n.childNodes[r - 1], r = x_(n);
	} else if (n.parentNode && !y_(n)) r = v_(n), n = n.parentNode;
	else return null;
}
function u1(e, t) {
	for (let n = e, r = t;;) if (f_(n) && r < n.nodeValue.length) return {
		node: n,
		offset: r
	};
	else if (d_(n) && r < n.childNodes.length) {
		if (n.contentEditable == "false") return null;
		n = n.childNodes[r], r = 0;
	} else if (n.parentNode && !y_(n)) r = v_(n) + 1, n = n.parentNode;
	else return null;
}
var d1 = class e {
	constructor(e, t, n = !0) {
		this.node = e, this.offset = t, this.precise = n;
	}
	static before(t, n) {
		return new e(t.parentNode, v_(t), n);
	}
	static after(t, n) {
		return new e(t.parentNode, v_(t) + 1, n);
	}
}, f1 = /*@__PURE__*/ (function(e) {
	return e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL", e;
})(f1 ||= {}), p1 = f1.LTR, m1 = f1.RTL;
function h1(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t.push(1 << e[n]);
	return t;
}
var g1 = /*@__PURE__*/ h1("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"), _1 = /*@__PURE__*/ h1("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"), v1 = /*@__PURE__*/ Object.create(null), y1 = [];
for (let e of [
	"()",
	"[]",
	"{}"
]) {
	let t = /*@__PURE__*/ e.charCodeAt(0), n = /*@__PURE__*/ e.charCodeAt(1);
	v1[t] = n, v1[n] = -t;
}
function b1(e) {
	return e <= 247 ? g1[e] : 1424 <= e && e <= 1524 ? 2 : 1536 <= e && e <= 1785 ? _1[e - 1536] : 1774 <= e && e <= 2220 ? 4 : 8192 <= e && e <= 8204 ? 256 : 64336 <= e && e <= 65023 ? 4 : 1;
}
var x1 = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/, S1 = class {
	get dir() {
		return this.level % 2 ? m1 : p1;
	}
	constructor(e, t, n) {
		this.from = e, this.to = t, this.level = n;
	}
	side(e, t) {
		return this.dir == t == e ? this.to : this.from;
	}
	forward(e, t) {
		return e == (this.dir == t);
	}
	static find(e, t, n, r) {
		let i = -1;
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			if (o.from <= t && o.to >= t) {
				if (o.level == n) return a;
				(i < 0 || (r == 0 ? e[i].level > o.level : r < 0 ? o.from < t : o.to > t)) && (i = a);
			}
		}
		if (i < 0) throw RangeError("Index out of range");
		return i;
	}
};
function C1(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n];
		if (r.from != i.from || r.to != i.to || r.direction != i.direction || !C1(r.inner, i.inner)) return !1;
	}
	return !0;
}
var U = [];
function w1(e, t, n, r, i, a, o) {
	let s = r % 2 ? 2 : 1;
	if (r % 2 == i % 2) for (let c = t, l = 0; c < n;) {
		let t = !0, u = !1;
		if (l == a.length || c < a[l].from) {
			let e = U[c];
			e != s && (t = !1, u = e == 16);
		}
		let d = !t && s == 1 ? [] : null, f = t ? r : r + 1, p = c;
		e: for (;;) if (l < a.length && p == a[l].from) {
			if (u) break;
			let m = a[l];
			if (!t) for (let e = m.to, t = l + 1;;) {
				if (e == n) break e;
				if (t < a.length && a[t].from == e) e = a[t++].to;
				else if (U[e] == s) break e;
				else break;
			}
			l++, d ? d.push(m) : (m.from > c && o.push(new S1(c, m.from, f)), T1(e, m.direction == p1 == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.to), p = m.to;
		} else if (p == n || (t ? U[p] != s : U[p] == s)) break;
		else p++;
		d ? w1(e, c, p, r + 1, i, d, o) : c < p && o.push(new S1(c, p, f)), c = p;
	}
	else for (let c = n, l = a.length; c > t;) {
		let n = !0, u = !1;
		if (!l || c > a[l - 1].to) {
			let e = U[c - 1];
			e != s && (n = !1, u = e == 16);
		}
		let d = !n && s == 1 ? [] : null, f = n ? r : r + 1, p = c;
		e: for (;;) if (l && p == a[l - 1].to) {
			if (u) break;
			let m = a[--l];
			if (!n) for (let e = m.from, n = l;;) {
				if (e == t) break e;
				if (n && a[n - 1].to == e) e = a[--n].from;
				else if (U[e - 1] == s) break e;
				else break;
			}
			d ? d.push(m) : (m.to < c && o.push(new S1(m.to, c, f)), T1(e, m.direction == p1 == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.from), p = m.from;
		} else if (p == t || (n ? U[p - 1] != s : U[p - 1] == s)) break;
		else p--;
		d ? w1(e, p, c, r + 1, i, d, o) : p < c && o.push(new S1(p, c, f)), c = p;
	}
}
function T1(e, t, n, r, i, a, o) {
	let s = t % 2 ? 2 : 1;
	(function(e, t, n, r, i) {
		for (let a = 0; a <= r.length; a++) {
			let o = a ? r[a - 1].to : t, s = a < r.length ? r[a].from : n, c = a ? 256 : i;
			for (let t = o, n = c, r = c; t < s; t++) {
				let i = b1(e.charCodeAt(t));
				i == 512 ? i = n : i == 8 && r == 4 && (i = 16), U[t] = i == 4 ? 2 : i, i & 7 && (r = i), n = i;
			}
			for (let e = o, t = c, r = c; e < s; e++) {
				let i = U[e];
				if (i == 128) e < s - 1 && t == U[e + 1] && t & 24 ? i = U[e] = t : U[e] = 256;
				else if (i == 64) {
					let i = e + 1;
					for (; i < s && U[i] == 64;) i++;
					let a = e && t == 8 || i < n && U[i] == 8 ? r == 1 ? 1 : 8 : 256;
					for (let t = e; t < i; t++) U[t] = a;
					e = i - 1;
				} else i == 8 && r == 1 && (U[e] = 1);
				t = i, i & 7 && (r = i);
			}
		}
	})(e, i, a, r, s), function(e, t, n, r, i) {
		let a = i == 1 ? 2 : 1;
		for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
			let l = o ? r[o - 1].to : t, u = o < r.length ? r[o].from : n;
			for (let t = l, n, r, o; t < u; t++) if (r = v1[n = e.charCodeAt(t)]) {
				if (r < 0) {
					for (let e = s - 3; e >= 0; e -= 3) if (y1[e + 1] == -r) {
						let n = y1[e + 2], r = n & 2 ? i : n & 4 ? n & 1 ? a : i : 0;
						r && (U[t] = U[y1[e]] = r), s = e;
						break;
					}
				} else if (y1.length == 189) break;
				else y1[s++] = t, y1[s++] = n, y1[s++] = c;
			} else if ((o = U[t]) == 2 || o == 1) {
				let e = o == i;
				c = +!e;
				for (let t = s - 3; t >= 0; t -= 3) {
					let n = y1[t + 2];
					if (n & 2) break;
					if (e) y1[t + 2] |= 2;
					else {
						if (n & 4) break;
						y1[t + 2] |= 4;
					}
				}
			}
		}
	}(e, i, a, r, s), function(e, t, n, r) {
		for (let i = 0, a = r; i <= n.length; i++) {
			let o = i ? n[i - 1].to : e, s = i < n.length ? n[i].from : t;
			for (let c = o; c < s;) {
				let o = U[c];
				if (o == 256) {
					let o = c + 1;
					for (;;) if (o == s) {
						if (i == n.length) break;
						o = n[i++].to, s = i < n.length ? n[i].from : t;
					} else if (U[o] == 256) o++;
					else break;
					let l = a == 1, u = l == ((o < t ? U[o] : r) == 1) ? l ? 1 : 2 : r;
					for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c;) t == a && (t = n[--r].from, a = r ? n[r - 1].to : e), U[--t] = u;
					c = o;
				} else a = o, c++;
			}
		}
	}(i, a, r, s), w1(e, i, a, t, n, r, o);
}
function E1(e) {
	return [new S1(0, e, 0)];
}
var e0 = "";
function t0(e, t, n, r, i) {
	if (!e.length) return null;
	let a = r.head - e.from, o;
	if (r.head == e.from && r.assoc < 0) {
		if (!i) return null;
		a = t[o = 0].side(!1, n);
	} else if (r.head == e.to && r.assoc > 0) {
		if (i) return null;
		a = t[o = t.length - 1].side(!0, n);
	} else o = S1.find(t, a, r.bidiLevel ?? -1, r.assoc);
	let s = t[o], c = s.side(i, n);
	if (a == c) {
		let e = o += i ? 1 : -1;
		if (e < 0 || e >= t.length) return null;
		s = t[o = e], a = s.side(!i, n), c = s.side(i, n);
	}
	let l = op(e.text, a, s.forward(i, n));
	(l < s.from || l > s.to) && (l = c), e0 = e.text.slice(Math.min(a, l), Math.max(a, l));
	let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)];
	if (l == c) {
		if (!u) return i ? B.cursor(e.to, 1) : B.cursor(e.from, -1);
		if (u.level + +!i < s.level) return B.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level);
	}
	return B.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level);
}
function n0(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = b1(e.charCodeAt(r));
		if (t == 1) return p1;
		if (t == 2 || t == 4) return m1;
	}
}
var r0 = /*@__PURE__*/ V.define(), i0 = /*@__PURE__*/ V.define(), a0 = /*@__PURE__*/ V.define(), o0 = /*@__PURE__*/ V.define(), s0 = /*@__PURE__*/ V.define(), c0 = /*@__PURE__*/ V.define(), l0 = /*@__PURE__*/ V.define(), u0 = /*@__PURE__*/ V.define(), d0 = /*@__PURE__*/ V.define(), f0 = /*@__PURE__*/ V.define({ combine: (e) => e.some((e) => e) }), p0 = /*@__PURE__*/ V.define({ combine: (e) => e.some((e) => e) }), m0 = /*@__PURE__*/ V.define(), h0 = class e {
	constructor(e, t, n, r, i, a = !1) {
		this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = i, this.isSnapshot = a;
	}
	map(t) {
		return t.empty ? this : new e(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
	}
	clip(t) {
		return this.range.to <= t.doc.length ? this : new e(B.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
	}
}, g0 = /*@__PURE__*/ bm.define({ map: (e, t) => e.map(t) }), _0 = /*@__PURE__*/ bm.define();
function v0(e, t, n) {
	let r = e.facet(o0);
	r.length ? r[0](t) : window.onerror && window.onerror(String(t), n, void 0, void 0, t) || (n ? console.error(n + ":", t) : console.error(t));
}
var y0 = /*@__PURE__*/ V.define({ combine: (e) => !e.length || e[0] }), b0 = 0, x0 = /*@__PURE__*/ V.define({ combine(e) {
	return e.filter((t, n) => {
		for (let r = 0; r < n; r++) if (e[r].plugin == t.plugin) return !1;
		return !0;
	});
} }), S0 = class e {
	constructor(e, t, n, r, i) {
		this.id = e, this.create = t, this.domEventHandlers = n, this.domEventObservers = r, this.baseExtensions = i(this), this.extension = this.baseExtensions.concat(x0.of({
			plugin: this,
			arg: void 0
		}));
	}
	of(e) {
		return this.baseExtensions.concat(x0.of({
			plugin: this,
			arg: e
		}));
	}
	static define(t, n) {
		let { eventHandlers: r, eventObservers: i, provide: a, decorations: o } = n || {};
		return new e(b0++, t, r, i, (e) => {
			let t = [];
			return o && t.push(E0.of((t) => {
				let n = t.plugin(e);
				return n ? o(n) : i_.none;
			})), a && t.push(a(e)), t;
		});
	}
	static fromClass(t, n) {
		return e.define((e, n) => new t(e, n), n);
	}
}, C0 = class {
	constructor(e) {
		this.spec = e, this.mustUpdate = null, this.value = null;
	}
	get plugin() {
		return this.spec && this.spec.plugin;
	}
	update(e) {
		if (!this.value) {
			if (this.spec) try {
				this.value = this.spec.plugin.create(e, this.spec.arg);
			} catch (t) {
				v0(e.state, t, "CodeMirror plugin crashed"), this.deactivate();
			}
		} else if (this.mustUpdate) {
			let e = this.mustUpdate;
			if (this.mustUpdate = null, this.value.update) try {
				this.value.update(e);
			} catch (t) {
				if (v0(e.state, t, "CodeMirror plugin crashed"), this.value.destroy) try {
					this.value.destroy();
				} catch {}
				this.deactivate();
			}
		}
		return this;
	}
	destroy(e) {
		if (this.value?.destroy) try {
			this.value.destroy();
		} catch (t) {
			v0(e.state, t, "CodeMirror plugin crashed");
		}
	}
	deactivate() {
		this.spec = this.value = null;
	}
}, w0 = /*@__PURE__*/ V.define(), T0 = /*@__PURE__*/ V.define(), E0 = /*@__PURE__*/ V.define(), ev = /*@__PURE__*/ V.define(), tv = /*@__PURE__*/ V.define(), nv = /*@__PURE__*/ V.define(), rv = /*@__PURE__*/ V.define();
function iv(e, t) {
	let n = e.state.facet(rv);
	if (!n.length) return n;
	let r = n.map((t) => t instanceof Function ? t(e) : t), i = [];
	return dh.spans(r, t.from, t.to, {
		point() {},
		span(e, n, r, a) {
			let o = e - t.from, s = n - t.from, c = i;
			for (let e = r.length - 1; e >= 0; e--, a--) {
				let t = r[e].spec.bidiIsolate, n;
				if (a > 0 && c.length && (n = c[c.length - 1]).to == o && n.direction == t) n.to = s, c = n.inner;
				else {
					let e = {
						from: o,
						to: s,
						direction: t,
						inner: []
					};
					c.push(e), c = e.inner;
				}
			}
		}
	}), av(t.text, i);
}
function av(e, t) {
	for (let n of t) {
		if (n.direction == null) {
			for (let t = n.from, r = 0; t < n.to; r++) {
				let i = r < n.inner.length ? n.inner[r] : null, a = n0(e, t, i ? i.from : n.to);
				if (a != null) {
					n.direction = a;
					break;
				}
				if (!i) break;
				t = i.to;
			}
			n.direction ??= f1.LTR;
		}
		av(e, n.inner);
	}
	return t;
}
var ov = /*@__PURE__*/ V.define(), sv = /*@__PURE__*/ V.define();
function cv(e) {
	let t = [];
	for (let n of e.state.facet(sv)) {
		let r = n(e);
		r && t.push(r);
	}
	for (let n of e.state.facet(ov)) {
		let r = n(e);
		if (r) {
			let { win: n } = e, i = 0, a = n.innerWidth, o = 0, s = n.innerHeight;
			if (e.viewState.scrollParent) {
				let t = e.viewState.scrollParent.getBoundingClientRect();
				i = Math.max(t.left, i), a = Math.min(t.right, a), o = Math.max(t.top, o), s = Math.min(t.bottom, s);
			}
			let c = { elt: e.dom };
			r.left != null && (c.left = i + r.left), r.right != null && (c.right = a - r.right), r.top != null && (c.top = o + r.top), r.bottom != null && (c.bottom = s - r.bottom), t.push(c);
		}
	}
	return t;
}
var lv = /*@__PURE__*/ V.define(), uv = class e {
	constructor(e, t, n, r) {
		this.fromA = e, this.toA = t, this.fromB = n, this.toB = r;
	}
	join(t) {
		return new e(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB));
	}
	addToSet(e) {
		let t = e.length, n = this;
		for (; t > 0; t--) {
			let r = e[t - 1];
			if (!(r.fromA > n.toA)) {
				if (r.toA < n.fromA) break;
				n = n.join(r), e.splice(t - 1, 1);
			}
		}
		return e.splice(t, 0, n), e;
	}
	static extendWithRanges(t, n) {
		if (n.length == 0) return t;
		let r = [];
		for (let i = 0, a = 0, o = 0;;) {
			let s = i < t.length ? t[i].fromB : 1e9, c = a < n.length ? n[a] : 1e9, l = Math.min(s, c);
			if (l == 1e9) break;
			let u = l + o, d = l, f = u;
			for (;;) if (a < n.length && n[a] <= d) {
				let e = n[a + 1];
				a += 2, d = Math.max(d, e);
				for (let e = i; e < t.length && t[e].fromB <= d; e++) o = t[e].toA - t[e].toB;
				f = Math.max(f, e + o);
			} else if (i < t.length && t[i].fromB <= d) {
				let e = t[i++];
				d = Math.max(d, e.toB), f = Math.max(f, e.toA), o = e.toA - e.toB;
			} else break;
			r.push(new e(u, f, l, d));
		}
		return r;
	}
}, dv = class e {
	constructor(e, t, n) {
		this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = up.empty(this.startState.doc.length);
		for (let e of n) this.changes = this.changes.compose(e.changes);
		let r = [];
		this.changes.iterChangedRanges((e, t, n, i) => r.push(new uv(e, t, n, i))), this.changedRanges = r;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
	get viewportChanged() {
		return (this.flags & 4) > 0;
	}
	get viewportMoved() {
		return (this.flags & 8) > 0;
	}
	get heightChanged() {
		return (this.flags & 2) > 0;
	}
	get geometryChanged() {
		return this.docChanged || (this.flags & 18) > 0;
	}
	get focusChanged() {
		return (this.flags & 1) > 0;
	}
	get docChanged() {
		return !this.changes.empty;
	}
	get selectionSet() {
		return this.transactions.some((e) => e.selection);
	}
	get empty() {
		return this.flags == 0 && this.transactions.length == 0;
	}
}, fv = [], pv = class {
	constructor(e, t, n = 0) {
		this.dom = e, this.length = t, this.flags = n, this.parent = null, e.cmTile = this;
	}
	get breakAfter() {
		return this.flags & 1;
	}
	get children() {
		return fv;
	}
	isWidget() {
		return !1;
	}
	get isHidden() {
		return !1;
	}
	isComposite() {
		return !1;
	}
	isLine() {
		return !1;
	}
	isText() {
		return !1;
	}
	isBlock() {
		return !1;
	}
	get domAttrs() {
		return null;
	}
	sync(e) {
		if (this.flags |= 2, this.flags & 4) {
			this.flags &= -5;
			let e = this.domAttrs;
			e && function(e, t) {
				for (let n = e.attributes.length - 1; n >= 0; n--) {
					let r = e.attributes[n].name;
					t[r] ?? e.removeAttribute(r);
				}
				for (let n in t) {
					let r = t[n];
					n == "style" ? e.style.cssText = r : e.getAttribute(n) != r && e.setAttribute(n, r);
				}
			}(this.dom, e);
		}
	}
	toString() {
		return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "");
	}
	destroy() {
		this.parent = null;
	}
	setDOM(e) {
		this.dom = e, e.cmTile = this;
	}
	get posAtStart() {
		return this.parent ? this.parent.posBefore(this) : 0;
	}
	get posAtEnd() {
		return this.posAtStart + this.length;
	}
	posBefore(e, t = this.posAtStart) {
		let n = t;
		for (let t of this.children) {
			if (t == e) return n;
			n += t.length + t.breakAfter;
		}
		throw RangeError("Invalid child in posBefore");
	}
	posAfter(e) {
		return this.posBefore(e) + e.length;
	}
	covers(e) {
		return !0;
	}
	coordsIn(e, t, n) {
		return null;
	}
	domPosFor(e, t) {
		let n = v_(this.dom), r = this.length ? e > 0 : t > 0;
		return new d1(this.parent.dom, n + +!!r, e == 0 || e == this.length);
	}
	markDirty(e) {
		this.flags &= -3, e && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1);
	}
	get overrideDOMText() {
		return null;
	}
	get root() {
		for (let e = this; e; e = e.parent) if (e instanceof gv) return e;
		return null;
	}
	static get(e) {
		return e.cmTile;
	}
}, mv = class extends pv {
	constructor(e) {
		super(e, 0), this._children = [];
	}
	isComposite() {
		return !0;
	}
	get children() {
		return this._children;
	}
	get lastChild() {
		return this.children.length ? this.children[this.children.length - 1] : null;
	}
	append(e) {
		this.children.push(e), e.parent = this;
	}
	sync(e) {
		if (this.flags & 2) return;
		super.sync(e);
		let t = this.dom, n = null, r, i = e?.node == t ? e : null, a = 0;
		for (let o of this.children) {
			if (o.sync(e), a += o.length + o.breakAfter, r = n ? n.nextSibling : t.firstChild, i && r != o.dom && (i.written = !0), o.dom.parentNode == t) for (; r && r != o.dom;) r = hv(r);
			else t.insertBefore(o.dom, r);
			n = o.dom;
		}
		for (r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0); r;) r = hv(r);
		this.length = a;
	}
};
function hv(e) {
	let t = e.nextSibling;
	return e.parentNode.removeChild(e), t;
}
var gv = class extends mv {
	constructor(e, t) {
		super(t), this.view = e;
	}
	owns(e) {
		for (; e; e = e.parent) if (e == this) return !0;
		return !1;
	}
	isBlock() {
		return !0;
	}
	nearest(e) {
		for (;;) {
			if (!e) return null;
			let t = pv.get(e);
			if (t && this.owns(t)) return t;
			e = e.parentNode;
		}
	}
	blockTiles(e) {
		for (let t = [], n = this, r = 0, i = 0;;) if (r == n.children.length) {
			if (!t.length) return;
			n = n.parent, n.breakAfter && i++, r = t.pop();
		} else {
			let a = n.children[r++];
			if (a instanceof _v) t.push(r), n = a, r = 0;
			else {
				let t = i + a.length, n = e(a, i);
				if (n !== void 0) return n;
				i = t + a.breakAfter;
			}
		}
	}
	resolveBlock(e, t) {
		let n, r = -1, i, a = -1;
		if (this.blockTiles((o, s) => {
			let c = s + o.length;
			if (e >= s && e <= c) {
				if (o.isWidget() && t >= -1 && t <= 1) {
					if (o.flags & 32) return !0;
					o.flags & 16 && (n = void 0);
				}
				(s < e || e == c && (t < -1 ? o.length : o.covers(1))) && (!n || !o.isWidget() && n.isWidget()) && (n = o, r = e - s), (c > e || e == s && (t > 1 ? o.length : o.covers(-1))) && (!i || !o.isWidget() && i.isWidget()) && (i = o, a = e - s);
			}
		}), !n && !i) throw Error("No tile at position " + e);
		return n && t < 0 || !i ? {
			tile: n,
			offset: r
		} : {
			tile: i,
			offset: a
		};
	}
}, _v = class e extends mv {
	constructor(e, t, n) {
		super(e), this.wrapper = t, this._attrs = n ? wg(this.wrapper.attributes, { class: "cm-wrapper-partial-top" }) : this.wrapper.attributes, this.flags |= 4;
	}
	setPartialBottom() {
		this._attrs = wg(this._attrs, { class: "cm-wrapper-partial-bottom" });
	}
	isBlock() {
		return !0;
	}
	covers(e) {
		return this.children.length ? e < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1;
	}
	get domAttrs() {
		return this._attrs;
	}
	static of(t, n, r) {
		return new e(r || document.createElement(t.tagName), t, n);
	}
}, vv = class e extends mv {
	constructor(e, t) {
		super(e), this.attrs = t;
	}
	isLine() {
		return !0;
	}
	static start(t, n, r) {
		let i = new e(n || document.createElement("div"), t);
		return n && r || (i.flags |= 4), i;
	}
	get domAttrs() {
		return this.attrs;
	}
	resolveInline(e, t, n = !1) {
		let r = null, i = -1, a = null, o = -1;
		function s(e, c) {
			for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
				let d = e.children[l], f = u + d.length;
				f >= c && (d.isComposite() ? s(d, c - u) : (!a || n && a.isHidden && (t > 0 && !(a.flags & 32) || n && yv(a, d))) && (f > c || d.flags & 32 && t <= 1) ? (a = d, o = c - u) : (u < c || d.flags & 16 && !(n && d.isHidden) && t >= -1) && (r = d, i = c - u)), u = f;
			}
		}
		s(this, e);
		let c = (t < 0 ? r : a) || r || a;
		return c ? {
			tile: c,
			offset: c == r ? i : o
		} : null;
	}
	coordsIn(e, t, n) {
		let r = this.resolveInline(e, t, !0);
		return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : function(e) {
			let t = e.dom.lastChild;
			if (!t) return e.dom.getBoundingClientRect();
			let n = g_(t);
			return n[n.length - 1] || null;
		}(this);
	}
	domIn(e, t) {
		let n = this.resolveInline(e, t);
		if (n) {
			let { tile: e, offset: r } = n;
			if (this.dom.contains(e.dom)) return e.isText() ? new d1(e.dom, Math.min(e.dom.nodeValue.length, r)) : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t);
			let i = n.tile.parent, a = !1;
			for (let e of i.children) {
				if (a) return new d1(e.dom, 0);
				e == n.tile && (a = !0);
			}
		}
		return new d1(this.dom, 0);
	}
};
function yv(e, t) {
	let n = e.coordsIn(0, 1), r = t.coordsIn(0, 1);
	return n && r && r.top < n.bottom;
}
var bv = class e extends mv {
	constructor(e, t) {
		super(e), this.mark = t;
	}
	get domAttrs() {
		return this.mark.attrs;
	}
	static of(t, n) {
		let r = new e(n || document.createElement(t.tagName), t);
		return n || (r.flags |= 4), r;
	}
}, xv = class e extends pv {
	constructor(e, t) {
		super(e, t.length), this.text = t;
	}
	sync(e) {
		this.flags & 2 || (super.sync(e), this.dom.nodeValue != this.text && (e && e.node == this.dom && (e.written = !0), this.dom.nodeValue = this.text));
	}
	isText() {
		return !0;
	}
	toString() {
		return JSON.stringify(this.text);
	}
	coordsIn(e, t, n) {
		let r = this.dom.nodeValue.length;
		e > r && (e = r);
		let i = e, a = e, o = 0;
		e == 0 && t < 0 || e == r && t >= 0 ? H.chrome || H.gecko || (e ? (i--, o = 1) : a < r && (a++, o = -1)) : t < 0 ? i-- : a < r && a++;
		let s = o1(this.dom, i, a).getClientRects();
		if (!s.length) return null;
		let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1];
		return H.safari && !o && c.width == 0 && (c = Array.prototype.find.call(s, (e) => e.width) || c), n == null ? c : S_(c, (o ? o > 0 : t < 0) == n);
	}
	static of(t, n) {
		let r = new e(n || document.createTextNode(t), t);
		return n || (r.flags |= 2), r;
	}
}, Sv = class e extends pv {
	constructor(e, t, n, r) {
		super(e, t, r), this.widget = n;
	}
	isWidget() {
		return !0;
	}
	get isHidden() {
		return this.widget.isHidden;
	}
	covers(e) {
		return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0;
	}
	coordsIn(e, t) {
		return this.coordsInWidget(e, t, !1);
	}
	coordsInWidget(e, t, n) {
		let r = this.widget.coordsAt(this.dom, e, t);
		if (r) return r;
		if (n) return S_(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0);
		{
			let t = this.dom.getClientRects(), n = null;
			if (!t.length) return null;
			let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0;
			for (let i = r ? t.length - 1 : 0; n = t[i], !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom); i += r ? -1 : 1);
			return S_(n, !r);
		}
	}
	get overrideDOMText() {
		if (!this.length) return z.empty;
		let { root: e } = this;
		if (!e) return z.empty;
		let t = this.posAtStart;
		return e.view.state.doc.slice(t, t + this.length);
	}
	destroy() {
		super.destroy(), this.widget.destroy(this.dom);
	}
	static of(t, n, r, i, a) {
		return a || (a = t.toDOM(n), t.editable || (a.contentEditable = "false")), new e(a, r, t, i);
	}
}, Cv = class extends pv {
	constructor(e) {
		let t = document.createElement("img");
		t.className = "cm-widgetBuffer", t.setAttribute("aria-hidden", "true"), super(t, 0, e);
	}
	get isHidden() {
		return !0;
	}
	get overrideDOMText() {
		return z.empty;
	}
	coordsIn(e, t, n) {
		let r = this.dom.getBoundingClientRect();
		return n == null ? r : S_(r, t > 0 == n);
	}
}, wv = class {
	constructor(e) {
		this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = e;
	}
	advance(e, t, n) {
		let { tile: r, index: i, beforeBreak: a, parents: o } = this;
		for (; e || t > 0;) if (!r.isComposite()) {
			let t = r.length;
			if (i < t && e) {
				let a = Math.min(e, t - i);
				n && n.skip(r, i, i + a), e -= a, i += a;
			}
			if (i == t) a = !!r.breakAfter, {tile: r, index: i} = o.pop(), i++;
			else if (!e) break;
		} else if (a) {
			if (!e) break;
			n && n.break(), e--, a = !1;
		} else if (i == r.children.length) {
			if (!e && !o.length) break;
			n && n.leave(r), a = !!r.breakAfter, {tile: r, index: i} = o.pop(), i++;
		} else {
			let s = r.children[i], c = s.breakAfter;
			(t > 0 ? s.length <= e : s.length < e) && (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite) ? (a = !!c, i++, e -= s.length) : (o.push({
				tile: r,
				index: i
			}), r = s, i = 0, n && s.isComposite() && n.enter(s));
		}
		return this.tile = r, this.index = i, this.beforeBreak = a, this;
	}
	get root() {
		return this.parents.length ? this.parents[0].tile : this.tile;
	}
}, Tv = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.wrapper = n, this.rank = r;
	}
}, Ev = class {
	constructor(e, t) {
		this.tile = e, this.to = t;
	}
}, ey = class {
	constructor(e, t, n) {
		this.cache = e, this.root = t, this.blockWrappers = n, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.activeWrappers = [], this.wrapperPos = 0, this.openWrappers = [], this.lastGapEnd = 0;
	}
	addText(e, t, n, r) {
		this.flushBuffer();
		let i = this.ensureMarks(t, n), a = i.lastChild;
		if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
			this.cache.reused.set(a, 2);
			let t = i.children[i.children.length - 1] = new xv(a.dom, a.text + e);
			t.parent = i;
		} else i.append(r || xv.of(e, this.cache.find(xv)?.dom));
		this.pos += e.length, this.afterWidget = null;
	}
	addComposition(e, t) {
		let n = this.curLine;
		n.dom != t.line.dom && (n.setDOM(this.cache.reused.has(t.line) ? sy(t.line.dom) : t.line.dom), this.cache.reused.set(t.line, 2));
		let r = n;
		for (let e = t.marks.length - 1; e >= 0; e--) {
			let n = t.marks[e], i = r.lastChild;
			if (i instanceof bv && i.mark.eq(n.mark)) i.dom != n.dom && i.setDOM(sy(n.dom)), r = i;
			else {
				let { dom: e } = n;
				this.cache.reused.get(n) && pv.get(n.dom) && (e = sy(n.dom));
				let t = bv.of(n.mark, e);
				r.append(t), r = t;
			}
			this.cache.reused.set(n, 2);
		}
		let i = pv.get(e.text);
		i && this.cache.reused.set(i, 2);
		let a = new xv(e.text, e.text.nodeValue);
		a.flags |= 8, this.pos = e.range.toB, r.append(a);
	}
	addInlineWidget(e, t, n) {
		let r = this.afterWidget && e.flags & 48 && (this.afterWidget.flags & 48) == (e.flags & 48);
		r || this.flushBuffer();
		let i = this.ensureMarks(t, n);
		!r && !(e.flags & 16) && i.append(this.getBuffer(1)), i.append(e), this.pos += e.length, this.afterWidget = e;
	}
	addMark(e, t, n) {
		this.flushBuffer(), this.ensureMarks(t, n).append(e), this.pos += e.length, this.afterWidget = null;
	}
	addBlockWidget(e) {
		if (e.widget instanceof uy) {
			for (; this.openWrappers.length;) this.openWrappers.pop().tile.setPartialBottom();
			this.root.append(e), this.lastGapEnd = this.pos;
		} else this.getBlockPos().append(e);
		this.pos += e.length, this.lastBlock = e, this.endLine();
	}
	continueWidget(e) {
		let t = this.afterWidget || this.lastBlock;
		t.length += e, this.pos += e;
	}
	addLineStart(e, t) {
		e ||= oy;
		let n = vv.start(e, t || this.cache.find(vv)?.dom, !!t);
		this.getBlockPos().append(this.lastBlock = this.curLine = n);
	}
	addLine(e) {
		this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine();
	}
	addBreak() {
		this.lastBlock.flags |= 1, this.endLine(), this.pos++;
	}
	addLineStartIfNotCovered(e) {
		this.blockPosCovered() || this.addLineStart(e);
	}
	ensureLine(e) {
		this.curLine || this.addLineStart(e);
	}
	ensureMarks(e, t) {
		let n = this.curLine;
		for (let r = e.length - 1; r >= 0; r--) {
			let i = e[r], a;
			if (t > 0 && (a = n.lastChild) && a instanceof bv && a.mark.eq(i)) n = a, t--;
			else {
				let e = bv.of(i, this.cache.find(bv, (e) => e.mark.eq(i))?.dom);
				n.append(e), n = e, t = 0;
			}
		}
		return n;
	}
	endLine() {
		if (this.curLine) {
			this.flushBuffer();
			let e = this.curLine.lastChild;
			(!e || !ay(this.curLine, !1) || e.dom.nodeName != "BR" && e.isWidget() && !(H.ios && ay(this.curLine, !0))) && this.curLine.append(this.cache.findWidget(ly, 0, 32) || new Sv(ly.toDOM(), 0, ly, 32)), this.curLine = this.afterWidget = null;
		}
	}
	updateActiveWrappers() {
		let e = this.activeWrappers;
		this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), e.length = 0);
		for (let t = e.length - 1; t >= 0; t--) e[t].to < this.pos && e.splice(t, 1);
		for (let t = this.blockWrappers; t.value && t.from <= this.pos; t.next()) if (t.to >= this.pos) {
			let n = t.rank * 102 + t.value.rank, r = new Tv(t.from, t.to, t.value, n), i = e.length;
			for (; i > 0 && (e[i - 1].rank - r.rank || e[i - 1].to - r.to) < 0;) i--;
			e.splice(i, 0, r);
		}
		this.wrapperPos = this.pos;
	}
	updateOpenWrappers() {
		for (; this.openWrappers.length > this.activeWrappers.length;) this.openWrappers.pop();
		let e = this.root;
		for (let t = 0, n = !0; t < this.activeWrappers.length; t++) {
			let r = this.activeWrappers[t], i = n && t < this.openWrappers.length ? this.openWrappers[t] : null;
			if (i && i.to >= this.pos && i.tile.wrapper.eq(r.wrapper)) e = this.openWrappers[t].tile;
			else {
				let i = this.cache.find(_v, (e) => e.wrapper.eq(r.wrapper)), a = _v.of(r.wrapper, r.from < this.lastGapEnd, i?.dom);
				this.openWrappers[t] = new Ev(a, r.to), e.append(a), e = a, n = !1;
			}
		}
		return e;
	}
	getBlockPos() {
		return this.updateActiveWrappers(), this.updateOpenWrappers();
	}
	blockPosCovered() {
		let e = this.lastBlock;
		return e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0);
	}
	getBuffer(e) {
		let t = 2 | (e < 0 ? 16 : 32), n = this.cache.find(Cv, void 0, 1);
		return n && (n.flags = t), n || new Cv(t);
	}
	flushBuffer() {
		this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null);
	}
}, ty = class {
	constructor(e) {
		this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = e.iter();
	}
	skip(e) {
		this.textOff + e <= this.text.length ? this.textOff += e : (this.skipCount += e - (this.text.length - this.textOff), this.text = "", this.textOff = 0);
	}
	next(e) {
		if (this.textOff == this.text.length) {
			let { value: t, lineBreak: n, done: r } = this.cursor.next(this.skipCount);
			if (this.skipCount = 0, r) throw Error("Ran out of text content when drawing inline views");
			this.text = t;
			let i = this.textOff = Math.min(e, t.length);
			return n ? null : t.slice(0, i);
		}
		let t = Math.min(this.text.length, this.textOff + e), n = this.text.slice(this.textOff, t);
		return this.textOff = t, n;
	}
}, ny = [
	Sv,
	vv,
	xv,
	bv,
	Cv,
	_v,
	gv
];
for (let e = 0; e < ny.length; e++) ny[e].bucket = e;
var ry = class {
	constructor(e) {
		this.view = e, this.buckets = ny.map(() => []), this.index = ny.map(() => 0), this.reused = /* @__PURE__ */ new Map(), this.dir = 1;
	}
	add(e) {
		let t = e.constructor.bucket, n = this.buckets[t];
		n.length < 6 ? n.push(e) : n[this.index[t] = (this.index[t] + 1) % 6] = e;
	}
	find(e, t, n = 2) {
		let r = e.bucket, i = this.buckets[r], a = this.index[r], [o, s, c] = this.dir > 0 ? [
			0,
			i.length,
			1
		] : [
			i.length - 1,
			-1,
			-1
		];
		for (let e = o; e != s; e += c) {
			let o = (e + a) % i.length, s = i[o];
			if ((!t || t(s)) && !this.reused.has(s)) return i.splice(o, 1), o < a && this.index[r]--, this.reused.set(s, n), s;
		}
		return null;
	}
	findWidget(e, t, n) {
		let r = this.buckets[0];
		if (r.length) for (let i = 0, a = 0;; i++) {
			if (i == r.length) {
				if (a) return null;
				a = 1, i = 0;
			}
			let o = r[i];
			if (!this.reused.has(o) && (a == 0 ? o.widget.compare(e) : o.widget.constructor == e.constructor && e.updateDOM(o.dom, this.view, o.widget))) return r.splice(i, 1), i < this.index[0] && this.index[0]--, o.widget == e && o.length == t && (o.flags & 497) == n ? (this.reused.set(o, 1), o) : (this.reused.set(o, 2), new Sv(o.dom, t, e, o.flags & -498 | n));
		}
	}
	reuse(e) {
		return this.reused.set(e, 1), e;
	}
	maybeReuse(e, t = 2) {
		if (!this.reused.has(e)) return this.reused.set(e, t), e.dom;
	}
	clear() {
		for (let e = 0; e < this.buckets.length; e++) this.buckets[e].length = this.index[e] = 0;
	}
}, iy = class {
	constructor(e, t, n, r, i) {
		this.view = e, this.decorations = r, this.disallowBlockEffectsFor = i, this.openWidget = !1, this.openMarks = 0, this.cache = new ry(e), this.text = new ty(e.state.doc), this.builder = new ey(this.cache, new gv(e, e.contentDOM), dh.iter(n)), this.cache.reused.set(t, 2), this.old = new wv(t), this.reuseWalker = {
			skip: (e, t, n) => {
				if (this.cache.add(e), e.isComposite()) return !1;
			},
			enter: (e) => this.cache.add(e),
			leave: () => {},
			break: () => {}
		};
	}
	run(e, t) {
		let n = t && this.getCompositionContext(t.text);
		for (let r = 0, i = 0, a = 0;;) {
			let o = a < e.length ? e[a++] : null, s = o ? o.fromA : this.old.root.length;
			if (s > r) {
				let e = s - r;
				this.cache.dir = -1, this.preserve(e, !a, !o), this.cache.dir = 1, r = s, i += e;
			}
			if (!o) break;
			t && o.fromA <= t.range.fromA && o.toA >= t.range.toA ? (this.forward(o.fromA, t.range.fromA, t.range.fromA < t.range.toA ? 1 : -1), this.emit(i, t.range.fromB), this.builder.flushBuffer(), this.cache.clear(), this.builder.addComposition(t, n), this.text.skip(t.range.toB - t.range.fromB), this.forward(t.range.fromA, o.toA), this.emit(t.range.toB, o.toB)) : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)), i = o.toB, r = o.toA;
		}
		return this.builder.curLine && this.builder.endLine(), this.builder.root;
	}
	preserve(e, t, n) {
		let r = function(e) {
			let t = [];
			for (let n = e.parents.length; n > 1; n--) {
				let r = n == e.parents.length ? e.tile : e.parents[n].tile;
				r instanceof bv && t.push(r.mark);
			}
			return t;
		}(this.old), i = this.openMarks;
		this.old.advance(e, n ? 1 : -1, {
			skip: (e, t, n) => {
				if (e.isWidget()) {
					if (this.openWidget) this.builder.continueWidget(n - t);
					else {
						let a = n > 0 || t < e.length ? Sv.of(e.widget, this.view, n - t, e.flags & 496, this.cache.maybeReuse(e)) : this.cache.reuse(e);
						a.flags & 256 ? (a.flags &= -2, this.builder.addBlockWidget(a)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(a, r, i), i = r.length);
					}
				} else if (e.isText()) this.builder.ensureLine(null), !t && n == e.length && !this.cache.reused.has(e) ? this.builder.addText(e.text, r, i, this.cache.reuse(e)) : (this.cache.add(e), this.builder.addText(e.text.slice(t, n), r, i)), i = r.length;
				else if (e.isLine()) e.flags &= -2, this.cache.reused.set(e, 1), this.builder.addLine(e);
				else if (e instanceof Cv) this.cache.add(e);
				else if (e instanceof bv) this.builder.ensureLine(null), this.builder.addMark(e, r, i), this.cache.reused.set(e, 1), i = r.length;
				else return !1;
				this.openWidget = !1;
			},
			enter: (e) => {
				e.isLine() ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e)) : (this.cache.add(e), e instanceof bv && r.unshift(e.mark)), this.openWidget = !1;
			},
			leave: (e) => {
				e.isLine() ? r.length &&= i = 0 : e instanceof bv && (r.shift(), i = Math.min(i, r.length));
			},
			break: () => {
				this.builder.addBreak(), this.openWidget = !1;
			}
		}), this.text.skip(e);
	}
	emit(e, t) {
		let n = null, r = this.builder, i = -1, a = dh.spans(this.decorations, e, t, {
			point: (e, t, a, o, s, c) => {
				if (a instanceof s_) {
					if (this.disallowBlockEffectsFor[c]) {
						if (a.block) throw RangeError("Block decorations may not be specified via plugins");
						if (t > this.view.state.doc.lineAt(e).to) throw RangeError("Decorations that replace line breaks may not be specified via plugins");
					}
					if (i = o.length, s > o.length) r.continueWidget(t - e);
					else {
						let i = a.widget || (a.block ? cy.block : cy.inline), c = function(e) {
							let t = e.isReplace ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0) : e.startSide > 0 ? 32 : 16;
							return e.block && (t |= 256), t;
						}(a), l = this.cache.findWidget(i, t - e, c) || Sv.of(i, this.view, t - e, c);
						a.block ? (a.startSide > 0 && r.addLineStartIfNotCovered(n), r.addBlockWidget(l)) : (r.ensureLine(n), r.addInlineWidget(l, o, s));
					}
					n = null;
				} else n = function(e, t) {
					let n = t.spec.attributes, r = t.spec.class;
					return !n && !r || (e ||= { class: "cm-line" }, n && wg(n, e), r && (e.class += " " + r)), e;
				}(n, a);
				t > e && this.text.skip(t - e);
			},
			span: (e, t, a, o) => {
				for (let i = e; i < t;) {
					let s = this.text.next(Math.min(512, t - i));
					s == null ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++) : (r.ensureLine(n), r.addText(s, a, i == e ? o : a.length), i += s.length), n = null;
				}
				i = a.length;
			}
		});
		i > -1 && (this.openWidget = a > i), this.openWidget || r.addLineStartIfNotCovered(n), this.openMarks = a;
	}
	forward(e, t, n = 1) {
		t - e <= 10 ? this.old.advance(t - e, n, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(t - e - 10, -1), this.old.advance(5, n, this.reuseWalker));
	}
	getCompositionContext(e) {
		let t = [], n = null;
		for (let r = e.parentNode;; r = r.parentNode) {
			let e = pv.get(r);
			if (r == this.view.contentDOM) break;
			e instanceof bv ? t.push(e) : e?.isLine() ? n = e : e instanceof _v || (r.nodeName == "DIV" && !n ? n = new vv(r, oy) : n || t.push(bv.of(new a_({
				tagName: r.nodeName.toLowerCase(),
				attributes: t_(r)
			}), r)));
		}
		return n ? {
			line: n,
			marks: t
		} : null;
	}
};
function ay(e, t) {
	let n = (e) => {
		for (let r of e.children) if ((t ? r.isText() : r.length) || n(r)) return !0;
		return !1;
	};
	return n(e);
}
var oy = { class: "cm-line" };
function sy(e) {
	let t = pv.get(e);
	return t && t.setDOM(e.cloneNode()), e;
}
var cy = class extends n_ {
	constructor(e) {
		super(), this.tag = e;
	}
	eq(e) {
		return e.tag == this.tag;
	}
	toDOM() {
		return document.createElement(this.tag);
	}
	updateDOM(e) {
		return e.nodeName.toLowerCase() == this.tag;
	}
	get isHidden() {
		return !0;
	}
};
cy.inline = /*@__PURE__*/ new cy("span"), cy.block = /*@__PURE__*/ new cy("div");
var ly = /*@__PURE__*/ new class extends n_ {
	toDOM() {
		return document.createElement("br");
	}
	get isHidden() {
		return !0;
	}
	get editable() {
		return !0;
	}
}(), uy = class extends n_ {
	constructor(e) {
		super(), this.height = e;
	}
	toDOM() {
		let e = document.createElement("div");
		return e.className = "cm-gap", this.updateDOM(e), e;
	}
	eq(e) {
		return e.height == this.height;
	}
	updateDOM(e) {
		return e.style.height = this.height + "px", !0;
	}
	get editable() {
		return !0;
	}
	get estimatedHeight() {
		return this.height;
	}
	ignoreEvent() {
		return !1;
	}
}, dy = class {
	constructor(e) {
		this.view = e, this.decorations = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = i_.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new gv(e, e.contentDOM), this.updateInner([new uv(0, 0, 0, e.state.doc.length)], null);
	}
	update(e) {
		let t = e.changedRanges;
		this.minWidth > 0 && t.length && (t.every(({ fromA: e, toA: t }) => t < this.minWidthFrom || e > this.minWidthTo) ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e);
		let n = -1;
		this.view.inputState.composing >= 0 && !this.view.observer.editContext && (this.domChanged?.newSel ? n = this.domChanged.newSel.head : !function(e, t) {
			let n = !1;
			return t && e.iterChangedRanges((e, r) => {
				e < t.to && r > t.from && (n = !0);
			}), n;
		}(e.changes, this.hasComposition) && !e.selectionSet && (n = e.state.selection.main.head));
		let r = n > -1 ? function(e, t, n) {
			let r = py(e, n);
			if (!r) return null;
			let { node: i, from: a, to: o } = r, s = i.nodeValue;
			if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s) return null;
			let c = t.invertedDesc;
			return {
				range: new uv(c.mapPos(a), c.mapPos(o), a, o),
				text: i
			};
		}(this.view, e.changes, n) : null;
		if (this.domChanged = null, this.hasComposition) {
			let { from: n, to: r } = this.hasComposition;
			t = new uv(n, r, e.changes.mapPos(n, -1), e.changes.mapPos(r, 1)).addToSet(t.slice());
		}
		this.hasComposition = r ? {
			from: r.range.fromB,
			to: r.range.toB
		} : null, (H.ie || H.chrome) && !r && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = !0);
		let i = this.decorations, a = this.blockWrappers;
		this.updateDeco();
		let o = function(e, t, n) {
			let r = new my();
			return dh.compare(e, t, n, r), r.changes;
		}(i, this.decorations, e.changes);
		o.length && (t = uv.extendWithRanges(t, o));
		let s = function(e, t, n) {
			let r = new hy();
			return dh.compare(e, t, n, r), r.changes;
		}(a, this.blockWrappers, e.changes);
		return s.length && (t = uv.extendWithRanges(t, s)), r && !t.some((e) => e.fromA <= r.range.fromA && e.toA >= r.range.toA) && (t = r.range.addToSet(t.slice())), this.tile.flags & 2 && t.length == 0 ? !1 : (this.updateInner(t, r), e.transactions.length && (this.lastUpdate = Date.now()), !0);
	}
	updateInner(e, t) {
		this.view.viewState.setMustMeasure();
		let { observer: n } = this.view;
		n.ignore(() => {
			if (t || e.length) {
				let n = this.tile, r = new iy(this.view, n, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
				t && pv.get(t.text) && r.cache.reused.set(pv.get(t.text), 2), this.tile = r.run(e, t), fy(n, r.cache.reused);
			}
			this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
			let r = H.chrome || H.ios ? {
				node: n.selectionRange.focusNode,
				written: !1
			} : void 0;
			this.tile.sync(r), r && (r.written || n.selectionRange.focusNode != r.node || !this.tile.dom.contains(r.node)) && (this.forceSelection = !0), this.tile.dom.style.height = "";
		});
		let r = [];
		if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length) for (let e of this.tile.children) e.isWidget() && e.widget instanceof uy && r.push(e.dom);
		n.updateGaps(r);
	}
	updateEditContextFormatting(e) {
		this.editContextFormatting = this.editContextFormatting.map(e.changes);
		for (let t of e.transactions) for (let e of t.effects) e.is(_0) && (this.editContextFormatting = e.value);
	}
	updateSelection(e = !1, t = !1) {
		var n;
		let { view: r } = this, i = r.state.selection.main;
		(e || !r.observer.selectionRange.focusNode) && r.observer.readSelectionRange();
		let { dom: a } = this.tile, o = r.root.activeElement, s = o == a, c = !s && !(r.state.facet(y0) || a.tabIndex > -1) && h_(a, r.observer.selectionRange) && !(o && a.contains(o));
		if (!(s || t || c)) return;
		if (r.inputState.androidSelection > -1) {
			r.inputState.androidSelectionNeedsFlush = !0;
			return;
		}
		let l = this.forceSelection;
		this.forceSelection = !1;
		let u, d;
		if (i.empty ? d = u = this.inlineDOMNearPos(i.anchor, i.assoc || 1) : (d = this.inlineDOMNearPos(i.head, i.head == i.from ? 1 : -1), u = this.inlineDOMNearPos(i.anchor, i.anchor == i.from ? 1 : -1)), H.gecko && i.empty && !this.hasComposition && (n = u, d_(n.node) && n.node.firstChild && (n.offset == 0 || n.node.childNodes[n.offset - 1].contentEditable == "false") && (n.offset == n.node.childNodes.length || n.node.childNodes[n.offset].contentEditable == "false"))) {
			let e = document.createTextNode("");
			r.observer.ignore(() => u.node.insertBefore(e, u.node.childNodes[u.offset] || null)), u = d = new d1(e, 0), l = !0;
		}
		let f = r.observer.selectionRange;
		!l && f.focusNode && (__(u.node, u.offset, f.anchorNode, f.anchorOffset) && __(d.node, d.offset, f.focusNode, f.focusOffset) || this.suppressWidgetCursorChange(f, i)) || (r.observer.ignore(() => {
			H.android && H.chrome && a.contains(f.focusNode) && function(e, t) {
				for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode) if (d_(n) && n.contentEditable == "false") return !0;
				return !1;
			}(f.focusNode, a) && (a.blur(), a.focus({ preventScroll: !0 }));
			let e = p_(r.root);
			if (e) {
				if (i.empty) {
					if (H.gecko) {
						let e = function(e, t) {
							return d_(e) ? (t && e.childNodes[t - 1].contentEditable == "false" ? 1 : 0) | (t < e.childNodes.length && e.childNodes[t].contentEditable == "false" ? 2 : 0) : 0;
						}(u.node, u.offset);
						if (e && e != 3) {
							let t = (e == 1 ? l1 : u1)(u.node, u.offset);
							t && (u = new d1(t.node, t.offset));
						}
					}
					e.collapse(u.node, u.offset), i.bidiLevel != null && e.caretBidiLevel !== void 0 && (e.caretBidiLevel = i.bidiLevel);
				} else if (e.extend) {
					e.collapse(u.node, u.offset);
					try {
						e.extend(d.node, d.offset);
					} catch {}
				} else {
					let t = document.createRange();
					i.anchor > i.head && ([u, d] = [d, u]), t.setEnd(d.node, d.offset), t.setStart(u.node, u.offset), e.removeAllRanges(), e.addRange(t);
				}
			}
			c && r.root.activeElement == a && (a.blur(), o && o.focus());
		}), r.observer.setSelectionRange(u, d)), this.impreciseAnchor = u.precise ? null : new d1(f.anchorNode, f.anchorOffset), this.impreciseHead = d.precise ? null : new d1(f.focusNode, f.focusOffset);
	}
	suppressWidgetCursorChange(e, t) {
		return this.hasComposition && t.empty && __(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) && this.posFromDOM(e.focusNode, e.focusOffset) == t.head;
	}
	enforceCursorAssoc() {
		if (this.hasComposition) return;
		let { view: e } = this, t = e.state.selection.main, n = p_(e.root), { anchorNode: r, anchorOffset: i } = e.observer.selectionRange;
		if (!n || !t.empty || !t.assoc || !n.modify) return;
		let a = this.lineAt(t.head, t.assoc);
		if (!a) return;
		let o = a.posAtStart;
		if (t.head == o || t.head == o + a.length) return;
		let s = this.coordsAt(t.head, -1), c = this.coordsAt(t.head, 1);
		if (!s || !c || s.bottom > c.top) return;
		let l = this.domAtPos(t.head + t.assoc, t.assoc);
		n.collapse(l.node, l.offset), n.modify("move", t.assoc < 0 ? "forward" : "backward", "lineboundary"), e.observer.readSelectionRange();
		let u = e.observer.selectionRange;
		e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from && n.collapse(r, i);
	}
	posFromDOM(e, t) {
		let n = this.tile.nearest(e);
		if (!n) return this.tile.dom.compareDocumentPosition(e) & 2 ? 0 : this.view.state.doc.length;
		let r = n.posAtStart;
		if (n.isComposite()) {
			let i;
			if (e == n.dom) i = n.dom.childNodes[t];
			else {
				let r = x_(e) == 0 ? 0 : t == 0 ? -1 : 1;
				for (;;) {
					let t = e.parentNode;
					if (t == n.dom) break;
					r == 0 && t.firstChild != t.lastChild && (r = e == t.firstChild ? -1 : 1), e = t;
				}
				i = r < 0 ? e : e.nextSibling;
			}
			if (i == n.dom.firstChild) return r;
			for (; i && !pv.get(i);) i = i.nextSibling;
			if (!i) return r + n.length;
			for (let e = 0, t = r;; e++) {
				let r = n.children[e];
				if (r.dom == i) return t;
				t += r.length + r.breakAfter;
			}
		} else if (n.isText()) return e == n.dom ? r + t : r + (t ? n.length : 0);
		else return r;
	}
	domAtPos(e, t) {
		let { tile: n, offset: r } = this.tile.resolveBlock(e, t);
		return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t);
	}
	inlineDOMNearPos(e, t) {
		let n, r = -1, i = !1, a, o = -1, s = !1;
		return this.tile.blockTiles((t, c) => {
			if (t.isWidget()) {
				if (t.flags & 32 && c >= e) return !0;
				t.flags & 16 && (i = !0);
			} else {
				let l = c + t.length;
				if (c <= e && (n = t, r = e - c, i = l < e), l >= e && !a && (a = t, o = e - c, s = c > e), c > e && a) return !0;
			}
		}), !n && !a ? this.domAtPos(e, t) : (i && a ? n = null : s && n && (a = null), n && t < 0 || !a ? n.domIn(r, t) : a.domIn(o, t));
	}
	coordsAt(e, t, n) {
		let { tile: r, offset: i } = this.tile.resolveBlock(e, t);
		return r.isWidget() ? r.widget instanceof uy ? null : r.coordsInWidget(i, t, !0) : r.coordsIn(i, t, n);
	}
	lineAt(e, t) {
		let { tile: n } = this.tile.resolveBlock(e, t);
		return n.isLine() ? n : null;
	}
	coordsForChar(e) {
		let { tile: t, offset: n } = this.tile.resolveBlock(e, 1);
		if (!t.isLine()) return null;
		function r(e, t) {
			if (e.isComposite()) for (let n of e.children) {
				if (n.length >= t) {
					let e = r(n, t);
					if (e) return e;
				}
				if ((t -= n.length) < 0) break;
			}
			else if (e.isText() && t < e.length) {
				let n = op(e.text, t);
				if (n == t) return null;
				let r = o1(e.dom, t, n).getClientRects();
				for (let e = 0; e < r.length; e++) {
					let t = r[e];
					if (e == r.length - 1 || t.top < t.bottom && t.left < t.right) return t;
				}
			}
			return null;
		}
		return r(t, n);
	}
	measureVisibleLineHeights(e) {
		let t = [], { from: n, to: r } = e, i = this.view.contentDOM.clientWidth, a = i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1, o = -1, s = this.view.textDirection == f1.LTR, c = 0, l = (e, u, d) => {
			for (let f = 0; f < e.children.length && !(u > r); f++) {
				let r = e.children[f], p = u + r.length, m = r.dom.getBoundingClientRect(), { height: h } = m;
				if (d && !f && (c += m.top - d.top), r instanceof _v) p > n && l(r, u, m);
				else if (u >= n && (c > 0 && t.push(-c), t.push(h + c), c = 0, a)) {
					let e = r.dom.lastChild, t = e ? g_(e) : [];
					if (t.length) {
						let e = t[t.length - 1], n = s ? e.right - m.left : m.right - e.left;
						n > o && (o = n, this.minWidth = i, this.minWidthFrom = u, this.minWidthTo = p);
					}
				}
				d && f == e.children.length - 1 && (c += d.bottom - m.bottom), u = p + r.breakAfter;
			}
		};
		return l(this.tile, 0, null), t;
	}
	textDirectionAt(e) {
		let { tile: t } = this.tile.resolveBlock(e, 1);
		return getComputedStyle(t.dom).direction == "rtl" ? f1.RTL : f1.LTR;
	}
	measureTextSize() {
		let e = this.tile.blockTiles((e) => {
			if (e.isLine() && e.children.length && e.length <= 20) {
				let t = 0, n;
				for (let r of e.children) {
					if (!r.isText() || /[^ -~]/.test(r.text)) return;
					let e = g_(r.dom);
					if (e.length != 1) return;
					t += e[0].width, n = e[0].height;
				}
				if (t) return {
					lineHeight: e.dom.getBoundingClientRect().height,
					charWidth: t / e.length,
					textHeight: n
				};
			}
		});
		if (e) return e;
		let t = document.createElement("div"), n, r, i;
		return t.className = "cm-line", t.style.width = "99999px", t.style.position = "absolute", t.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore(() => {
			this.tile.dom.appendChild(t);
			let e = g_(t.firstChild)[0];
			n = t.getBoundingClientRect().height, r = e && e.width ? e.width / 27 : 7, i = e && e.height ? e.height : n, t.remove();
		}), {
			lineHeight: n,
			charWidth: r,
			textHeight: i
		};
	}
	computeBlockGapDeco() {
		let e = [], t = this.view.viewState;
		for (let n = 0, r = 0;; r++) {
			let i = r == t.viewports.length ? null : t.viewports[r], a = i ? i.from - 1 : this.view.state.doc.length;
			if (a > n) {
				let r = (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) / this.view.scaleY;
				e.push(i_.replace({
					widget: new uy(r),
					block: !0,
					inclusive: !0,
					isBlockGap: !0
				}).range(n, a));
			}
			if (!i) break;
			n = i.to + 1;
		}
		return i_.set(e);
	}
	updateDeco() {
		let e = 1, t = this.view.state.facet(E0).map((t) => (this.dynamicDecorationMap[e++] = typeof t == "function") ? t(this.view) : t), n = !1, r = this.view.state.facet(tv).map((e, t) => {
			let r = typeof e == "function";
			return r && (n = !0), r ? e(this.view) : e;
		});
		for (r.length && (this.dynamicDecorationMap[e++] = n, t.push(dh.join(r))), this.decorations = [
			this.editContextFormatting,
			...t,
			this.computeBlockGapDeco(),
			this.view.viewState.lineGapDeco
		]; e < this.decorations.length;) this.dynamicDecorationMap[e++] = !1;
		this.blockWrappers = this.view.state.facet(ev).map((e) => typeof e == "function" ? e(this.view) : e);
	}
	scrollIntoView(e) {
		if (e.isSnapshot) {
			let t = this.view.viewState.lineBlockAt(e.range.head);
			this.view.scrollDOM.scrollTop = t.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin;
			return;
		}
		for (let t of this.view.state.facet(m0)) try {
			if (t(this.view, e.range, e)) return !0;
		} catch (e) {
			v0(this.view.state, e, "scroll handler");
		}
		let { range: t } = e, n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)), r;
		if (!n) return;
		!t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) && (n = {
			left: Math.min(n.left, r.left),
			top: Math.min(n.top, r.top),
			right: Math.max(n.right, r.right),
			bottom: Math.max(n.bottom, r.bottom)
		});
		let { offsetWidth: i, offsetHeight: a } = this.view.scrollDOM;
		if (function(e, t, n, r, i, a, o, s, c) {
			let l = e.ownerDocument, u = l.defaultView || window;
			for (let d = e, f = !1; d && !f;) if (d_(d)) {
				let e, p = d == l.body, m = 1, h = 1, g = !0, _ = !0;
				if (p) e = w_(u);
				else {
					let t = getComputedStyle(d);
					if (/^(fixed|sticky)$/.test(t.position) && (f = !0), (d.scrollHeight <= d.clientHeight || !/auto|scroll/.test(t.overflowY)) && (_ = !1), (d.scrollWidth <= d.clientWidth || !/auto|scroll/.test(t.overflowX)) && (g = !1), !g && !_) {
						d = d.assignedSlot || d.parentNode;
						continue;
					}
					let n = d.getBoundingClientRect();
					({scaleX: m, scaleY: h} = T_(d, n)), e = {
						left: n.left,
						right: n.left + d.clientWidth * m,
						top: n.top,
						bottom: n.top + d.clientHeight * h
					};
				}
				let v = C_(e, n), y = 0, b = 0;
				if (_) {
					if (a == "nearest") t.top < v.top + s ? (b = t.top - (v.top + s), r > 0 && t.bottom > v.bottom + b && (b = t.bottom - v.bottom + s)) : t.bottom > v.bottom - s && (b = t.bottom - v.bottom + s, r < 0 && t.top - b < v.top && (b = t.top - (v.top + s)));
					else {
						let e = t.bottom - t.top, n = v.bottom - v.top;
						b = (a == "center" && e <= n ? t.top + e / 2 - n / 2 : a == "start" || a == "center" && r < 0 ? t.top - s : t.bottom - n + s) - v.top;
					}
				}
				if (g && (i == "nearest" ? t.left < v.left + o ? (y = t.left - (v.left + o), r > 0 && t.right > v.right + y && (y = t.right - v.right + o)) : t.right > v.right - o && (y = t.right - v.right + o, r < 0 && t.left < v.left + y && (y = t.left - (v.left + o))) : y = (i == "center" ? t.left + (t.right - t.left) / 2 - (v.right - v.left) / 2 : i == "start" == c ? t.left - o : t.right - (v.right - v.left) + o) - v.left), y || b) {
					if (p) u.scrollBy(y, b);
					else {
						let e = 0, n = 0;
						if (b) {
							let e = d.scrollTop;
							d.scrollTop += b / h, n = (d.scrollTop - e) * h;
						}
						if (y) {
							let t = d.scrollLeft;
							d.scrollLeft += y / m, e = (d.scrollLeft - t) * m;
						}
						t = {
							left: t.left - e,
							top: t.top - n,
							right: t.right - e,
							bottom: t.bottom - n
						}, e && Math.abs(e - y) < 1 && (i = "nearest"), n && Math.abs(n - b) < 1 && (a = "nearest");
					}
				}
				if (p) break;
				(t.top < e.top || t.bottom > e.bottom || t.left < e.left || t.right > e.right) && (t = {
					left: Math.max(t.left, e.left),
					right: Math.min(t.right, e.right),
					top: Math.max(t.top, e.top),
					bottom: Math.min(t.bottom, e.bottom)
				}), n = n.filter((e) => !d.contains(e.elt)), d = d.assignedSlot || d.parentNode;
			} else if (d.nodeType == 11) d = d.host;
			else break;
		}(this.view.scrollDOM, n, cv(this.view), t.head < t.anchor ? -1 : 1, e.x, e.y, Math.max(Math.min(e.xMargin, i), -i), Math.max(Math.min(e.yMargin, a), -a), this.view.textDirection == f1.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (n.top > window.visualViewport.offsetTop + window.visualViewport.height || n.bottom < window.visualViewport.offsetTop)) {
			let e = this.view.docView.lineAt(t.head, 1);
			if (e) {
				let t = t1(e.dom);
				e.dom.scrollIntoView({ block: "nearest" }), n1(t, !1);
			}
		}
	}
	lineHasWidget(e) {
		let t = (e) => e.isWidget() || e.children.some(t);
		return t(this.tile.resolveBlock(e, 1).tile);
	}
	destroy() {
		fy(this.tile);
	}
};
function fy(e, t) {
	let n = t?.get(e);
	if (n != 1) {
		n ?? e.destroy();
		for (let n of e.children) fy(n, t);
	}
}
function py(e, t) {
	let n = e.observer.selectionRange;
	if (!n.focusNode) return null;
	let r = l1(n.focusNode, n.focusOffset), i = u1(n.focusNode, n.focusOffset), a = r || i;
	if (i && r && i.node != r.node) {
		let t = pv.get(i.node);
		if (!t || t.isText() && t.text != i.node.nodeValue) a = i;
		else if (e.docView.lastCompositionAfterCursor) {
			let e = pv.get(r.node);
			!e || e.isText() && e.text != r.node.nodeValue || (a = i);
		}
	}
	if (e.docView.lastCompositionAfterCursor = a != r, !a) return null;
	let o = t - a.offset;
	return {
		from: o,
		to: o + a.node.nodeValue.length,
		node: a.node
	};
}
var my = class {
	constructor() {
		this.changes = [];
	}
	compareRange(e, t) {
		l_(e, t, this.changes);
	}
	comparePoint(e, t) {
		l_(e, t, this.changes);
	}
	boundChange(e) {
		l_(e, e, this.changes);
	}
}, hy = class {
	constructor() {
		this.changes = [];
	}
	compareRange(e, t) {
		l_(e, t, this.changes);
	}
	comparePoint() {}
	boundChange(e) {
		l_(e, e, this.changes);
	}
};
function gy(e, t, n = 1) {
	let r = e.charCategorizer(t), i = e.doc.lineAt(t), a = t - i.from;
	if (i.length == 0) return B.cursor(t);
	a == 0 ? n = 1 : a == i.length && (n = -1);
	let o = a, s = a;
	n < 0 ? o = op(i.text, a, !1) : s = op(i.text, a);
	let c = r(i.text.slice(o, s));
	for (; o > 0;) {
		let e = op(i.text, o, !1);
		if (r(i.text.slice(e, o)) != c) break;
		o = e;
	}
	for (; s < i.length;) {
		let e = op(i.text, s);
		if (r(i.text.slice(s, e)) != c) break;
		s = e;
	}
	return B.undirectionalRange(o + i.from, s + i.from);
}
function _y(e, t, n) {
	let r = e.lineBlockAt(t);
	if (Array.isArray(r.type)) {
		let e;
		for (let i of r.type) {
			if (i.from > t) break;
			if (!(i.to < t)) {
				if (i.from < t && i.to > t) return i;
				(!e || i.type == r_.Text && (e.type != i.type || (n < 0 ? i.from < t : i.to > t))) && (e = i);
			}
		}
		return e || r;
	}
	return r;
}
function vy(e, t, n, r) {
	let i = e.state.doc.lineAt(t.head), a = e.bidiSpans(i), o = e.textDirectionAt(i.from);
	for (let s = t, c = null;;) {
		let t = t0(i, a, o, s, n), l = e0;
		if (!t) {
			if (i.number == (n ? e.state.doc.lines : 1)) return s;
			l = "\n", i = e.state.doc.line(i.number + (n ? 1 : -1)), a = e.bidiSpans(i), t = n ? B.cursor(i.from, -1) : B.cursor(i.to, 1);
		}
		if (!c) {
			if (!r) return t;
			c = r(l);
		} else if (!c(l)) return s;
		s = t;
	}
}
function yy(e, t, n) {
	for (;;) {
		let r = 0;
		for (let i of e) i.between(t - 1, t + 1, (e, i, a) => {
			if (t > e && t < i) {
				let a = r || n || (t - e < i - t ? -1 : 1);
				t = a < 0 ? e : i, r = a;
			}
		});
		if (!r) return t;
	}
}
function by(e, t) {
	let n = null;
	for (let r = 0; r < t.ranges.length; r++) {
		let i = t.ranges[r], a = null;
		if (i.empty) {
			let t = yy(e, i.from, 0);
			t != i.from && (a = B.cursor(t, -1));
		} else {
			let t = yy(e, i.from, -1), n = yy(e, i.to, 1);
			(t != i.from || n != i.to) && (a = i.undirectional ? B.undirectionalRange(i.from, i.to) : B.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n));
		}
		a && (n ||= t.ranges.slice(), n[r] = a);
	}
	return n ? B.create(n, t.mainIndex) : t;
}
function xy(e, t, n) {
	let r = yy(e.state.facet(nv).map((t) => t(e)), n.from, t.head > n.from ? -1 : 1);
	return r == n.from ? n : B.cursor(r, r < n.from ? 1 : -1);
}
var Sy = class {
	constructor(e, t) {
		this.pos = e, this.assoc = t;
	}
};
function Cy(e, t, n, r) {
	let i = e.contentDOM.getBoundingClientRect(), a = i.top + e.viewState.paddingTop, { x: o, y: s } = t, c = s - a, l;
	for (;;) {
		if (c < 0) return new Sy(0, 1);
		if (c > e.viewState.docHeight) return new Sy(e.state.doc.length, -1);
		if (l = e.elementAtHeight(c), r == null) break;
		if (l.type == r_.Text) {
			if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to) break;
			let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1);
			if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a)) break;
		}
		let t = e.viewState.heightOracle.textHeight / 2;
		c = r > 0 ? l.bottom + t : l.top - t;
	}
	if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
		if (n) return null;
		if (l.type == r_.Text) {
			let t = function(e, t, n, r, i) {
				let a = Math.round((r - t.left) * e.defaultCharacterWidth);
				if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
					let t = e.viewState.heightOracle.textHeight, r = Math.floor((i - n.top - (e.defaultLineHeight - t) * .5) / t);
					a += r * e.viewState.heightOracle.lineLength;
				}
				let o = e.state.sliceDoc(n.from, n.to);
				return n.from + function(e, t, n, r) {
					for (let r = 0, i = 0;;) {
						if (i >= t) return r;
						if (r == e.length) break;
						i += e.charCodeAt(r) == 9 ? n - i % n : 1, r = op(e, r);
					}
					return e.length;
				}(o, a, e.state.tabSize);
			}(e, i, l, o, s);
			return new Sy(t, t == l.from ? 1 : -1);
		}
	}
	if (l.type != r_.Text) return c < (l.top + l.bottom) / 2 ? new Sy(l.from, 1) : new Sy(l.to, -1);
	let u = e.docView.lineAt(l.from, 2);
	return u && u.length == l.length || (u = e.docView.lineAt(l.from, -2)), new wy(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from);
}
var wy = class {
	constructor(e, t, n, r) {
		this.view = e, this.x = t, this.y = n, this.baseDir = r, this.line = null, this.spans = null;
	}
	bidiSpansAt(e) {
		return (!this.line || this.line.from > e || this.line.to < e) && (this.line = this.view.state.doc.lineAt(e), this.spans = this.view.bidiSpans(this.line)), this;
	}
	baseDirAt(e, t) {
		let { line: n, spans: r } = this.bidiSpansAt(e);
		return r[S1.find(r, e - n.from, -1, t)].level == this.baseDir;
	}
	dirAt(e, t) {
		let { line: n, spans: r } = this.bidiSpansAt(e);
		return r[S1.find(r, e - n.from, -1, t)].dir;
	}
	bidiIn(e, t) {
		let { spans: n, line: r } = this.bidiSpansAt(e);
		return n.length > 1 || n.length && (n[0].level != this.baseDir || n[0].to + r.from < t);
	}
	scan(e, t, n = !1) {
		let r = 0, i = e.length - 1, a = /* @__PURE__ */ new Set(), o = this.bidiIn(e[0], e[i]), s, c, l = -1, u = 1e9, d;
		for (; r < i;) {
			let n = i - r, f = r + i >> 1;
			e: if (a.has(f)) {
				for (let e = 1; e < n; e++) {
					let t = f + e;
					if (t >= i && (t -= n), !a.has(t)) {
						f = t;
						break e;
					}
				}
				break;
			}
			a.add(f);
			let p = t(f), m = 0;
			if (p) for (let e = 0; e < p.length; e++) {
				let t = p[e];
				if (!(t.width == 0 && p.length > 1)) {
					if (t.bottom < this.y) (!s || s.bottom < t.bottom) && (s = t), m = 1;
					else if (t.top > this.y) (!c || c.top > t.top) && (c = t), m = -1;
					else {
						let e = t.left > this.x ? this.x - t.left : t.right < this.x ? this.x - t.right : 0, n = Math.abs(e);
						n < u && (l = f, u = n, d = t), e && (m = e < 0 == (this.baseDir == f1.LTR) ? -1 : 1);
					}
				}
			}
			m == -1 && (!o || this.baseDirAt(e[f], 1)) ? i = f : m == 1 && (!o || this.baseDirAt(e[f + 1], -1)) && (r = f + 1);
		}
		if (!d) {
			if (!c && !s) return {
				i: 0,
				after: !1
			};
			let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c;
			return this.y = (n.top + n.bottom) / 2, this.scan(e, t, !0);
		}
		if (u && !n) {
			let { top: n, bottom: r } = d;
			if (s && s.bottom > (n + n + r) / 3) return this.y = s.bottom - 1, this.scan(e, t, !0);
			if (c && c.top < (n + r + r) / 3) return this.y = c.top + 1, this.scan(e, t, !0);
		}
		let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == f1.LTR;
		return {
			i: l,
			after: this.x > (d.left + d.right) / 2 == f
		};
	}
	scanText(e, t) {
		let n = [];
		for (let r = 0; r < e.length; r = op(e.text, r)) n.push(t + r);
		n.push(t + e.length);
		let r = this.scan(n, (r) => {
			let i = n[r] - t, a = n[r + 1] - t;
			return o1(e.dom, i, a).getClientRects();
		});
		return r.after ? new Sy(n[r.i + 1], -1) : new Sy(n[r.i], 1);
	}
	scanTile(e, t) {
		if (!e.length) return new Sy(t, 1);
		if (e.children.length == 1) {
			let n = e.children[0];
			if (n.isText()) return this.scanText(n, t);
			if (n.isComposite()) return this.scanTile(n, t);
		}
		let n = [t];
		for (let r = 0, i = t; r < e.children.length; r++) n.push(i += e.children[r].length);
		let r = this.scan(n, (t) => {
			let n = e.children[t];
			return n.flags & 48 ? null : (d_(n.dom) ? n.dom : o1(n.dom, 0, n.length)).getClientRects();
		}), i = e.children[r.i], a = n[r.i];
		return i.isText() ? this.scanText(i, a) : i.isComposite() ? this.scanTile(i, a) : r.after ? new Sy(n[r.i + 1], -1) : new Sy(a, 1);
	}
}, Ty = "￿", Ey = class {
	constructor(e, t) {
		this.points = e, this.text = "", this.afterBreak = !0, this.lineSeparator = t.state.facet(ih.lineSeparator), this.top = t.contentDOM;
	}
	append(e) {
		this.text += e, e.length && (this.afterBreak = !1);
	}
	lineBreak() {
		this.text += Ty, this.afterBreak = !0;
	}
	readRange(e, t, n) {
		for (let r = e; r;) if (t) {
			let e = r.nextSibling;
			if (!e) {
				r = r.parentNode;
				let e = pv.get(r);
				if (e && !e.parent) break;
				this.findPointAtEnd(r), (e ? e.breakAfter : y_(r)) && !this.isAtDocEnd(r) && this.lineBreak();
			} else if (e == n) break;
			else r = e, t = !1;
		} else {
			this.findPointBefore(r);
			let e = pv.get(r), i = e && e.overrideDOMText;
			if (i != null) {
				this.findPointInside(r, i.length);
				for (let e = i.iter(); !e.next().done;) e.lineBreak ? this.lineBreak() : this.append(e.value);
			} else if (f_(r)) this.readTextNode(r);
			else if (r.nodeName == "BR") r.nextSibling && this.lineBreak();
			else if (d_(r)) {
				(e ? e.isBlock() : y_(r)) && !this.afterBreak && this.lineBreak();
				let t = r.firstChild;
				if (t) {
					if (t == n) break;
					r = t;
					continue;
				}
				(e ? e.breakAfter : y_(r) && !this.isAtDocEnd(r)) && this.lineBreak();
			}
			t = !0;
		}
		return this;
	}
	readTextNode(e) {
		let t = e.nodeValue;
		for (let n of this.points) n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length));
		for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g;;) {
			let i = -1, a = 1, o;
			if (this.lineSeparator ? (i = t.indexOf(this.lineSeparator, n), a = this.lineSeparator.length) : (o = r.exec(t)) && (i = o.index, a = o[0].length), this.append(t.slice(n, i < 0 ? t.length : i)), i < 0) break;
			if (this.lineBreak(), a > 1) for (let t of this.points) t.node == e && t.pos > this.text.length && (t.pos -= a - 1);
			n = i + a;
		}
	}
	findPointBefore(e) {
		let t = e.parentNode;
		for (let n of this.points) n.node == t && t.childNodes[n.offset] == e && (n.pos = this.text.length);
	}
	findPointAtEnd(e) {
		for (let t of this.points) t.node == e && t.offset == e.childNodes.length && (t.pos = this.text.length);
	}
	findPointInside(e, t) {
		for (let n of this.points) (f_(e) ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (e2(e, n.node, n.offset) ? t : 0));
	}
	isAtDocEnd(e) {
		let t;
		e: for (let n = e;;) {
			let e = n.nextSibling;
			for (; !e;) {
				let t = n.parentNode;
				if (!t || t == this.top) break e;
				n = t, e = n.nextSibling;
			}
			let r = pv.get(e);
			if (!r?.isWidget()) return !1;
			r && (t ||= []).push(r), n = e;
		}
		return !(t && t.some((e) => e.overrideDOMText?.length));
	}
};
function e2(e, t, n) {
	for (;;) {
		if (!t || n < x_(t)) return !1;
		if (t == e) return !0;
		n = v_(t) + 1, t = t.parentNode;
	}
}
var t2 = class {
	constructor(e, t) {
		this.node = e, this.offset = t, this.pos = -1;
	}
}, n2 = class {
	constructor(e, t, n, r) {
		this.typeOver = r, this.bounds = null, this.text = "", this.domChanged = t > -1;
		let { impreciseHead: i, impreciseAnchor: a } = e.docView, o = e.state.selection;
		if (e.state.readOnly && t > -1) this.newSel = null;
		else if (t > -1 && (this.bounds = function(e, t, n) {
			let r = null, i = null, a = (e, o) => {
				for (let s = 0; s < e.children.length && !i; s++) {
					let c = e.children[s], l = o + c.length;
					c.dom.parentNode == e.dom && (l < t ? r = c : o > n ? i = c : (o < t || l > n) && a(c, o)), o = l + c.breakAfter;
				}
			};
			return a(e, 0), {
				from: r ? r.posAtEnd + r.breakAfter : 0,
				to: i ? i.posAtStart : e.length,
				startDOM: r ? r.dom : null,
				endDOM: i ? i.dom : null
			};
		}(e.docView.tile, t, n))) {
			let t = i || a ? [] : function(e) {
				let t = [];
				if (e.root.activeElement != e.contentDOM) return t;
				let { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a } = e.observer.selectionRange;
				return n && (t.push(new t2(n, r)), i != n || a != r) && t.push(new t2(i, a)), t;
			}(e), n = new Ey(t, e);
			this.bounds.startDOM ? n.readRange(this.bounds.startDOM, !0, this.bounds.endDOM) : e.contentDOM.firstChild && n.readRange(e.contentDOM.firstChild, !1, this.bounds.endDOM), this.text = n.text, this.newSel = function(e, t) {
				if (e.length == 0) return null;
				let n = e[0].pos, r = e.length == 2 ? e[1].pos : n;
				return n < 0 || r < 0 ? null : n == r ? B.create([B.cursor(r + t, -1)]) : B.single(n + t, r + t);
			}(t, this.bounds.from);
		} else {
			let t = e.observer.selectionRange, n = i && i.node == t.focusNode && i.offset == t.focusOffset || !m_(e.contentDOM, t.focusNode) ? o.main.head : e.docView.posFromDOM(t.focusNode, t.focusOffset), r = a && a.node == t.anchorNode && a.offset == t.anchorOffset || !m_(e.contentDOM, t.anchorNode) ? o.main.anchor : e.docView.posFromDOM(t.anchorNode, t.anchorOffset), s = e.viewport;
			if ((H.ios || H.chrome) && n != r && Math.min(n, r) <= o.main.from && Math.max(n, r) >= o.main.to && (s.from > 0 || s.to < e.state.doc.length)) {
				let t = Math.min(n, r), i = Math.max(n, r), a = s.from - t, c = s.to - i;
				a != 0 && a != 1 && t != 0 || c != 0 && c != -1 && i != e.state.doc.length || r == o.main.anchor && !o.main.empty || (n = 0, r = e.state.doc.length);
			}
			if (e.inputState.composing > -1 && o.ranges.length > 1) this.newSel = o.replaceRange(B.range(r, n));
			else if (e.lineWrapping && r == n && !(o.main.empty && o.main.head == n) && e.inputState.lastTouchTime > Date.now() - 100) {
				let t = e.coordsAtPos(n, -1), r = 0;
				t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1), this.newSel = B.create([B.cursor(n, r)]);
			} else this.newSel = B.single(r, n);
		}
	}
};
function r2(e, t) {
	let n, { newSel: r } = t, { state: i } = e, a = i.selection.main, o = e.inputState.lastKeyTime > Date.now() - 100 ? e.inputState.lastKeyCode : -1;
	if (t.bounds) {
		let { from: e, to: r } = t.bounds, s = a.from, c = null;
		(o === 8 || H.android && t.text.length < r - e) && (s = a.to, c = "end");
		let l = i.doc.sliceString(e, r, Ty), u, d;
		!a.empty && a.from >= e && a.to <= r && (t.typeOver || l != t.text) && l.slice(0, a.from - e) == t.text.slice(0, a.from - e) && l.slice(a.to - e) == t.text.slice(u = t.text.length - (l.length - (a.to - e))) ? n = {
			from: a.from,
			to: a.to,
			insert: z.of(t.text.slice(a.from - e, u).split(Ty))
		} : (d = a2(l, t.text, s - e, c)) && (H.chrome && o == 13 && d.toB == d.from + 2 && t.text.slice(d.from, d.toB) == "￿￿" && d.toB--, n = {
			from: e + d.from,
			to: e + d.toA,
			insert: z.of(t.text.slice(d.from, d.toB).split(Ty))
		});
	} else r && (!e.hasFocus && i.facet(y0) || o2(r, a)) && (r = null);
	if (!n && !r) return !1;
	if ((H.mac || H.android) && n && n.from == n.to && n.from == a.head - 1 && /^\. ?$/.test(n.insert.toString()) && e.contentDOM.getAttribute("autocorrect") == "off" ? (r && n.insert.length == 2 && (r = B.single(r.main.anchor - 1, r.main.head - 1)), n = {
		from: n.from,
		to: n.to,
		insert: z.of([n.insert.toString().replace(".", " ")])
	}) : i.doc.lineAt(a.from).to < a.to && e.docView.lineHasWidget(a.to) && e.inputState.insertingTextAt > Date.now() - 50 ? n = {
		from: a.from,
		to: a.to,
		insert: i.toText(e.inputState.insertingText)
	} : H.chrome && n && n.from == n.to && n.from == a.head && n.insert.toString() == "\n " && e.lineWrapping && (r &&= B.single(r.main.anchor - 1, r.main.head - 1), n = {
		from: a.from,
		to: a.to,
		insert: z.of([" "])
	}), n) return i2(e, n, r, o);
	if (r && !o2(r, a)) {
		let t = !1, n = "select";
		return e.inputState.lastSelectionTime > Date.now() - 50 && (e.inputState.lastSelectionOrigin == "select" && (t = !0), (n = e.inputState.lastSelectionOrigin) == "select.pointer" && (r = by(i.facet(nv).map((t) => t(e)), r))), e.dispatch({
			selection: r,
			scrollIntoView: t,
			userEvent: n
		}), !0;
	}
	return !1;
}
function i2(e, t, n, r = -1) {
	if (H.ios && e.inputState.flushIOSKey(t)) return !0;
	let i = e.state.selection.main;
	if (H.android && (t.to == i.to && (t.from == i.from || t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == " ") && t.insert.length == 1 && t.insert.lines == 2 && s1(e.contentDOM, "Enter", 13) || (t.from == i.from - 1 && t.to == i.to && t.insert.length == 0 || r == 8 && t.insert.length < t.to - t.from && t.to > i.head) && s1(e.contentDOM, "Backspace", 8) || t.from == i.from && t.to == i.to + 1 && t.insert.length == 0 && s1(e.contentDOM, "Delete", 46))) return !0;
	let a = t.insert.toString();
	e.inputState.composing >= 0 && e.inputState.composing++;
	let o, s = () => o ||= function(e, t, n) {
		let r, i = e.state, a = i.selection.main, o = -1;
		if (t.from == t.to && t.from < a.from || t.from > a.to) {
			let n = t.from < a.from ? -1 : 1, r = n < 0 ? a.from : a.to, s = yy(i.facet(nv).map((t) => t(e)), r, n);
			t.from == s && (o = s);
		}
		if (o > -1) r = {
			changes: t,
			selection: B.cursor(t.from + t.insert.length, -1)
		};
		else if (t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!n || n.main.empty && n.main.from == t.from + t.insert.length) && e.inputState.composing < 0) {
			let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : "", o = a.to > t.to ? i.sliceDoc(t.to, a.to) : "";
			r = i.replaceSelection(e.state.toText(n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o));
		} else {
			let o = i.changes(t), s = n && n.main.to <= o.newLength ? n.main : void 0;
			if (i.selection.ranges.length > 1 && (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
				let c = e.state.sliceDoc(t.from, t.to), l, u = n && py(e, n.main.head);
				if (u) {
					let e = t.insert.length - (t.to - t.from);
					l = {
						from: u.from,
						to: u.to - e
					};
				} else l = e.state.doc.lineAt(a.head);
				let d = a.to - t.to;
				r = i.changeByRange((n) => {
					if (n.from == a.from && n.to == a.to) return {
						changes: o,
						range: s || n.map(o)
					};
					let r = n.to - d, u = r - c.length;
					if (e.state.sliceDoc(u, r) != c || r >= l.from && u <= l.to) return { range: n };
					let f = i.changes({
						from: u,
						to: r,
						insert: t.insert
					}), p = n.to - a.to;
					return {
						changes: f,
						range: s ? B.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p)) : n.map(f)
					};
				});
			} else r = {
				changes: o,
				selection: s && i.selection.replaceRange(s)
			};
		}
		let s = "input.type";
		return (e.composing || e.inputState.compositionPendingChange && e.inputState.compositionEndedAt > Date.now() - 50) && (e.inputState.compositionPendingChange = !1, s += ".compose", e.inputState.compositionFirstChange && (s += ".start", e.inputState.compositionFirstChange = !1)), i.update(r, {
			userEvent: s,
			scrollIntoView: !0
		});
	}(e, t, n);
	return e.state.facet(c0).some((n) => n(e, t.from, t.to, a, s)) || e.dispatch(s()), !0;
}
function a2(e, t, n, r) {
	let i = Math.min(e.length, t.length), a = 0;
	for (; a < i && e.charCodeAt(a) == t.charCodeAt(a);) a++;
	if (a == i && e.length == t.length) return null;
	let o = e.length, s = t.length;
	for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1);) o--, s--;
	if (r == "end") {
		let e = Math.max(0, a - Math.min(o, s));
		n -= o + e - a;
	}
	if (o < a && e.length < t.length) {
		let e = n <= a && n >= o ? a - n : 0;
		a -= e, s = a + (s - o), o = a;
	} else if (s < a) {
		let e = n <= a && n >= s ? a - n : 0;
		a -= e, o = a + (o - s), s = a;
	}
	return {
		from: a,
		toA: o,
		toB: s
	};
}
function o2(e, t) {
	return t.head == e.main.head && t.anchor == e.main.anchor;
}
var s2 = class {
	setSelectionOrigin(e) {
		this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now();
	}
	constructor(e) {
		this.view = e, this.lastKeyCode = 0, this.lastKeyTime = 0, this.touchActive = !1, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.lastIOSMomentumScroll = 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.androidSelection = -1, this.androidSelectionNeedsFlush = !1, this.contentOffset = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = e.hasFocus, H.safari && e.contentDOM.addEventListener("input", () => null), H.gecko && function(e) {
			a4.has(e) || (a4.add(e), e.addEventListener("copy", () => {}), e.addEventListener("cut", () => {}));
		}(e.contentDOM.ownerDocument);
	}
	handleEvent(e) {
		(function(e, t) {
			if (!t.bubbles) return !0;
			if (t.defaultPrevented) return !1;
			for (let n = t.target, r; n != e.contentDOM; n = n.parentNode) if (!n || n.nodeType == 11 || (r = pv.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t)) return !1;
			return !0;
		})(this.view, e) && !this.ignoreDuringComposition(e) && (e.type == "keydown" && this.keydown(e) || (this.view.updateState == 0 ? this.runHandlers(e.type, e) : Promise.resolve().then(() => this.runHandlers(e.type, e))));
	}
	runHandlers(e, t) {
		let n = this.handlers[e];
		if (n) {
			for (let e of n.observers) e(this.view, t);
			for (let e of n.handlers) {
				if (t.defaultPrevented) break;
				if (e(this.view, t)) {
					t.preventDefault();
					break;
				}
			}
		}
	}
	ensureHandlers(e) {
		let t = function(e) {
			let t = Object.create(null);
			function n(e) {
				return t[e] || (t[e] = {
					observers: [],
					handlers: []
				});
			}
			for (let t of e) {
				let e = t.spec, r = e && e.plugin.domEventHandlers, i = e && e.plugin.domEventObservers;
				if (r) for (let e in r) {
					let i = r[e];
					i && n(e).handlers.push(c2(t.value, i));
				}
				if (i) for (let e in i) {
					let r = i[e];
					r && n(e).observers.push(c2(t.value, r));
				}
			}
			for (let e in h2) n(e).handlers.push(h2[e]);
			for (let e in g2) n(e).observers.push(g2[e]);
			return t;
		}(e), n = this.handlers, r = this.view.contentDOM;
		for (let e in t) if (e != "scroll") {
			let i = !t[e].handlers.length, a = n[e];
			a && i != !a.handlers.length && (r.removeEventListener(e, this.handleEvent), a = null), a || r.addEventListener(e, this.handleEvent, { passive: i });
		}
		for (let e in n) e != "scroll" && !t[e] && r.removeEventListener(e, this.handleEvent);
		this.handlers = t;
	}
	keydown(e) {
		if (this.lastKeyCode = e.keyCode, this.lastKeyTime = Date.now(), this.composing >= 0 && e.isComposing === !1 && i4(this.view), e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
		if (this.tabFocusMode > 0 && e.keyCode != 27 && d2.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1), H.android && H.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8)) return this.view.observer.delayAndroidKey(e.key, e.keyCode), !0;
		if (H.ios && !e.synthetic && !e.altKey && !e.metaKey && (l2.some((t) => t.keyCode == e.keyCode) && !e.ctrlKey || u2.indexOf(e.key) > -1 && e.ctrlKey)) {
			let t = {
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			};
			t.shiftKey && H.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && function(e) {
				return e.visualViewport ? e.visualViewport.height * e.visualViewport.scale / e.document.documentElement.clientHeight < .85 : !1;
			}(this.view.win) && (t.shiftKey = !1);
			let n = this.pendingIOSKey = {
				key: e.key,
				keyCode: e.keyCode,
				mods: t
			};
			return setTimeout(() => {
				this.pendingIOSKey == n && this.flushIOSKey();
			}, 50), !0;
		}
		return e.keyCode != 229 && this.view.observer.forceFlush(), !1;
	}
	flushIOSKey(e) {
		let t = this.pendingIOSKey;
		return !t || this.view.observer.pendingRecords().length || t.key == "Enter" && e && e.from < e.to && /^\S+$/.test(e.insert.toString()) ? !1 : (this.pendingIOSKey = void 0, s1(this.view.contentDOM, t.key, t.keyCode, t.mods));
	}
	offsetContentBy(e, t) {
		this.contentOffset ? this.contentOffset.offset += e : this.contentOffset = {
			offset: e,
			scroller: t,
			timeout: 0
		}, this.view.scrollDOM.style.setProperty("--scroll-offset", -e + "px"), this.scheduleContentOffsetClear();
	}
	scheduleContentOffsetClear() {
		this.contentOffset && (this.view.win.clearTimeout(this.contentOffset.timeout), this.contentOffset.timeout = this.view.win.setTimeout(() => this.clearContentOffset(), 300));
	}
	clearContentOffset() {
		let e = this.contentOffset;
		e && (this.contentOffset = null, this.view.win.clearTimeout(e.timeout), this.view.scrollDOM.style.removeProperty("--scroll-offset"), e.scroller ? e.scroller.scrollTop += e.offset : this.view.win.scrollBy(0, e.offset));
	}
	ignoreDuringComposition(e) {
		return !/^key/.test(e.type) || e.synthetic ? !1 : this.composing > 0 ? !0 : H.safari && !H.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = !1, !0) : !1;
	}
	startMouseSelection(e) {
		this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e;
	}
	update(e) {
		this.view.observer.update(e), this.mouseSelection && this.mouseSelection.update(e), this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)), e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0);
	}
	destroy() {
		this.mouseSelection && this.mouseSelection.destroy(), this.contentOffset && this.view.win.clearTimeout(this.contentOffset.timeout);
	}
	scheduleAndroidSelectionEnd() {
		this.view.win.clearTimeout(this.androidSelection), this.androidSelection = this.view.win.setTimeout(() => this.endAndroidSelection(), 1e3);
	}
	endAndroidSelection() {
		this.androidSelection > -1 && (this.view.win.clearTimeout(this.androidSelection), this.androidSelection = -1, this.androidSelectionNeedsFlush && (this.androidSelectionNeedsFlush = !1, this.view.docView.updateSelection(!0)));
	}
};
function c2(e, t) {
	return (n, r) => {
		try {
			return t.call(e, r, n);
		} catch (e) {
			v0(n.state, e);
		}
	};
}
var l2 = [
	{
		key: "Backspace",
		keyCode: 8,
		inputType: "deleteContentBackward"
	},
	{
		key: "Enter",
		keyCode: 13,
		inputType: "insertParagraph"
	},
	{
		key: "Enter",
		keyCode: 13,
		inputType: "insertLineBreak"
	},
	{
		key: "Delete",
		keyCode: 46,
		inputType: "deleteContentForward"
	}
], u2 = "dthko", d2 = [
	16,
	17,
	18,
	20,
	91,
	92,
	224,
	225
], f2 = 6;
function p2(e) {
	return Math.max(0, e) * .7 + 8;
}
var m2 = class {
	constructor(e, t, n, r) {
		this.view = e, this.startEvent = t, this.style = n, this.mustSelect = r, this.scrollSpeed = {
			x: 0,
			y: 0
		}, this.scrolling = -1, this.lastEvent = t, this.scrollParents = E_(e.contentDOM), this.atoms = e.state.facet(nv).map((t) => t(e));
		let i = e.contentDOM.ownerDocument;
		i.addEventListener("mousemove", this.move = this.move.bind(this)), i.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = t.shiftKey, this.multiple = e.state.facet(ih.allowMultipleSelections) && function(e, t) {
			let n = e.state.facet(r0);
			return n.length ? n[0](t) : H.mac ? t.metaKey : t.ctrlKey;
		}(e, t), this.dragging = function(e, t) {
			let { main: n } = e.state.selection;
			if (n.empty) return !1;
			let r = p_(e.root);
			if (!r || r.rangeCount == 0) return !0;
			let i = r.getRangeAt(0).getClientRects();
			for (let e = 0; e < i.length; e++) {
				let n = i[e];
				if (n.left <= t.clientX && n.right >= t.clientX && n.top <= t.clientY && n.bottom >= t.clientY) return !0;
			}
			return !1;
		}(e, t) && T2(t) == 1 ? null : !1;
	}
	start(e) {
		this.dragging === !1 && this.select(e);
	}
	move(e) {
		if (e.buttons == 0) return this.destroy();
		if (this.dragging || this.dragging == null && function(e, t) {
			return Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY));
		}(this.startEvent, e) < 10) return;
		this.select(this.lastEvent = e);
		let t = 0, n = 0, r = 0, i = 0, a = this.view.win.innerWidth, o = this.view.win.innerHeight;
		this.scrollParents.x && ({left: r, right: a} = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({top: i, bottom: o} = this.scrollParents.y.getBoundingClientRect());
		let s = C_({
			left: r,
			right: a,
			top: i,
			bottom: o
		}, cv(this.view));
		e.clientX <= s.left + f2 ? t = -p2(s.left - e.clientX) : e.clientX >= s.right - f2 && (t = p2(e.clientX - s.right)), e.clientY <= s.top + f2 ? n = -p2(s.top - e.clientY) : e.clientY >= s.bottom - f2 && (n = p2(e.clientY - s.bottom)), this.setScrollSpeed(t, n);
	}
	up(e) {
		this.dragging ?? this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy();
	}
	destroy() {
		this.setScrollSpeed(0, 0);
		let e = this.view.contentDOM.ownerDocument;
		e.removeEventListener("mousemove", this.move), e.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null;
	}
	setScrollSpeed(e, t) {
		this.scrollSpeed = {
			x: e,
			y: t
		}, e || t ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1);
	}
	scroll() {
		let { x: e, y: t } = this.scrollSpeed;
		e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0), t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0), (e || t) && this.view.win.scrollBy(e, t), this.dragging === !1 && this.select(this.lastEvent);
	}
	select(e) {
		let { view: t } = this, n = by(this.atoms, this.style.get(e, this.extend, this.multiple));
		(this.mustSelect || !n.eq(t.state.selection, this.dragging === !1)) && this.view.dispatch({
			selection: n,
			userEvent: "select.pointer"
		}), this.mustSelect = !1;
	}
	update(e) {
		e.transactions.some((e) => e.isUserEvent("input.type")) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20);
	}
}, h2 = /*@__PURE__*/ Object.create(null), g2 = /*@__PURE__*/ Object.create(null), _2 = H.ie && H.ie_version < 15 || H.ios && H.webkit_version < 604;
function v2(e, t, n) {
	for (let r of e.facet(t)) n = r(n, e);
	return n;
}
function y2(e, t) {
	t = v2(e.state, u0, t);
	let { state: n } = e, r, i = 1, a = n.toText(t), o = a.lines == n.selection.ranges.length;
	if (e4 != null && n.selection.ranges.every((e) => e.empty) && e4 == a.toString()) {
		let e = -1;
		r = n.changeByRange((r) => {
			let s = n.doc.lineAt(r.from);
			if (s.from == e) return { range: r };
			e = s.from;
			let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak);
			return {
				changes: {
					from: s.from,
					insert: c
				},
				range: B.cursor(r.from + c.length, -1)
			};
		});
	} else r = o ? n.changeByRange((e) => {
		let t = a.line(i++);
		return {
			changes: {
				from: e.from,
				to: e.to,
				insert: t.text
			},
			range: B.cursor(e.from + t.length, -1)
		};
	}) : n.replaceSelection(a);
	e.dispatch(r, {
		userEvent: "input.paste",
		scrollIntoView: !0
	});
}
g2.scroll = (e) => {
	let t = e.inputState;
	t.lastScrollTop = e.scrollDOM.scrollTop, t.lastScrollLeft = e.scrollDOM.scrollLeft, H.ios && (t.touchActive || (t.lastIOSMomentumScroll = Date.now()), e.inputState.scheduleContentOffsetClear());
}, g2.wheel = g2.mousewheel = (e) => {
	e.inputState.lastWheelEvent = Date.now();
}, h2.keydown = (e, t) => (e.inputState.setSelectionOrigin("select"), t.keyCode == 27 && e.inputState.tabFocusMode != 0 && (e.inputState.tabFocusMode = Date.now() + 2e3), !1), g2.touchstart = (e, t) => {
	let n = e.inputState, r = t.targetTouches[0];
	n.touchActive = !0, n.lastTouchTime = Date.now(), r && (n.lastTouchX = r.clientX, n.lastTouchY = r.clientY), n.setSelectionOrigin("select.pointer");
}, g2.touchmove = (e) => {
	e.inputState.setSelectionOrigin("select.pointer");
}, g2.touchend = g2.touchcancel = (e, t) => {
	e.inputState.touchActive = !1;
}, h2.mousedown = (e, t) => {
	if (e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3) return !1;
	let n = null;
	for (let r of e.state.facet(a0)) if (n = r(e, t)) break;
	!n && t.button == 0 && (n = function(e, t) {
		let n = e.posAndSideAtCoords({
			x: t.clientX,
			y: t.clientY
		}, !1), r = T2(t), i = e.state.selection;
		return {
			update(e) {
				e.docChanged && (n.pos = e.changes.mapPos(n.pos), i = i.map(e.changes));
			},
			get(t, a, o) {
				let s = e.posAndSideAtCoords({
					x: t.clientX,
					y: t.clientY
				}, !1), c, l = b2(e, s.pos, s.assoc, r);
				if (n.pos != s.pos && !a) {
					let t = b2(e, n.pos, n.assoc, r), i = Math.min(t.from, l.from), a = Math.max(t.to, l.to);
					l = i < l.from ? B.range(i, a, l.assoc) : B.range(a, i, l.assoc);
				}
				return a ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc)) : o && r == 1 && i.ranges.length > 1 && (c = function(e, t) {
					for (let n = 0; n < e.ranges.length; n++) {
						let { from: r, to: i } = e.ranges[n];
						if (r <= t && i >= t) return B.create(e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)), e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n));
					}
					return null;
				}(i, s.pos)) ? c : o ? i.addRange(l) : B.create([l]);
			}
		};
	}(e, t));
	let { hasFocus: r } = e;
	if (n) {
		e.inputState.startMouseSelection(new m2(e, t, n, !r)), r || e.observer.ignore(() => {
			i1(e.contentDOM);
			let t = e.root.activeElement;
			t && !t.contains(e.contentDOM) && t.blur();
		});
		let i = e.inputState.mouseSelection;
		if (i) return i.start(t), i.dragging === !1;
	} else !r && t.button == 2 && !e.state.selection.main.empty && e.focus(), e.inputState.setSelectionOrigin("select.pointer");
	return !1;
};
function b2(e, t, n, r) {
	if (r == 1) return B.cursor(t, n);
	if (r == 2) return gy(e.state, t, n);
	{
		let r = e.docView.lineAt(t, n), i = e.state.doc.lineAt(r ? r.posAtEnd : t), a = r ? r.posAtStart : i.from, o = r ? r.posAtEnd : i.to;
		return o < e.state.doc.length && o == i.to && o++, B.undirectionalRange(a, o);
	}
}
var x2 = H.ie && H.ie_version <= 11, S2 = null, C2 = 0, w2 = 0;
function T2(e) {
	if (!x2) return e.detail;
	let t = S2, n = w2;
	return S2 = e, w2 = Date.now(), C2 = !t || n > Date.now() - 400 && Math.abs(t.clientX - e.clientX) < 2 && Math.abs(t.clientY - e.clientY) < 2 ? (C2 + 1) % 3 : 1;
}
function E2(e, t, n, r) {
	if (!(n = v2(e.state, u0, n))) return;
	let i = e.posAtCoords({
		x: t.clientX,
		y: t.clientY
	}, !1), { draggedContent: a } = e.inputState, o = r && a && function(e, t) {
		let n = e.state.facet(i0);
		return n.length ? n[0](t) : H.mac ? !t.altKey : !t.ctrlKey;
	}(e, t) ? {
		from: a.from,
		to: a.to
	} : null, s = {
		from: i,
		insert: n
	}, c = e.state.changes(o ? [o, s] : s);
	e.focus(), e.dispatch({
		changes: c,
		selection: {
			anchor: c.mapPos(i, -1),
			head: c.mapPos(i, 1)
		},
		userEvent: o ? "move.drop" : "input.drop"
	}), e.inputState.draggedContent = null;
}
h2.dragstart = (e, t) => {
	let { selection: { main: n } } = e.state;
	if (t.target.draggable) {
		let r = e.docView.tile.nearest(t.target);
		if (r && r.isWidget()) {
			let e = r.posAtStart, t = e + r.length;
			(e >= n.to || t <= n.from) && (n = B.undirectionalRange(e, t));
		}
	}
	let { inputState: r } = e;
	return r.mouseSelection && (r.mouseSelection.dragging = !0), r.draggedContent = n, t.dataTransfer && (t.dataTransfer.setData("Text", v2(e.state, d0, e.state.sliceDoc(n.from, n.to))), t.dataTransfer.effectAllowed = "copyMove"), !1;
}, h2.dragend = (e) => (e.inputState.draggedContent = null, !1), h2.drop = (e, t) => {
	if (!t.dataTransfer) return !1;
	if (e.state.readOnly) return !0;
	let n = t.dataTransfer.files;
	if (n && n.length) {
		let r = Array(n.length), i = 0, a = () => {
			++i == n.length && E2(e, t, r.filter((e) => e != null).join(e.state.lineBreak), !1);
		};
		for (let e = 0; e < n.length; e++) {
			let t = new FileReader();
			t.onerror = a, t.onload = () => {
				/[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result), a();
			}, t.readAsText(n[e]);
		}
		return !0;
	}
	{
		let n = t.dataTransfer.getData("Text");
		if (n) return E2(e, t, n, !0), !0;
	}
	return !1;
}, h2.paste = (e, t) => {
	if (e.state.readOnly) return !0;
	e.observer.flush();
	let n = _2 ? null : t.clipboardData;
	return n ? (y2(e, n.getData("text/plain") || n.getData("text/uri-list")), !0) : (function(e) {
		let t = e.dom.parentNode;
		if (!t) return;
		let n = t.appendChild(document.createElement("textarea"));
		n.style.cssText = "position: fixed; left: -10000px; top: 10px", n.focus(), setTimeout(() => {
			e.focus(), n.remove(), y2(e, n.value);
		}, 50);
	}(e), !1);
};
var e4 = null;
h2.copy = h2.cut = (e, t) => {
	if (!h_(e.contentDOM, e.observer.selectionRange)) return !1;
	let { text: n, ranges: r, linewise: i } = function(e) {
		let t = [], n = [], r = !1;
		for (let r of e.selection.ranges) r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r));
		if (!t.length) {
			let i = -1;
			for (let { from: r } of e.selection.ranges) {
				let a = e.doc.lineAt(r);
				a.number > i && (t.push(a.text), n.push({
					from: a.from,
					to: Math.min(e.doc.length, a.to + 1)
				})), i = a.number;
			}
			r = !0;
		}
		return {
			text: v2(e, d0, t.join(e.lineBreak)),
			ranges: n,
			linewise: r
		};
	}(e.state);
	if (!n && !i) return !1;
	e4 = i ? n : null, t.type == "cut" && !e.state.readOnly && e.dispatch({
		changes: r,
		scrollIntoView: !0,
		userEvent: "delete.cut"
	});
	let a = _2 ? null : t.clipboardData;
	return a ? (a.clearData(), a.setData("text/plain", n), !0) : (function(e, t) {
		let n = e.dom.parentNode;
		if (!n) return;
		let r = n.appendChild(document.createElement("textarea"));
		r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.value = t, r.focus(), r.selectionEnd = t.length, r.selectionStart = 0, setTimeout(() => {
			r.remove(), e.focus();
		}, 50);
	}(e, n), !1);
};
var t4 = /*@__PURE__*/ _m.define();
function n4(e, t) {
	let n = [];
	for (let r of e.facet(l0)) {
		let i = r(e, t);
		i && n.push(i);
	}
	return n.length ? e.update({
		effects: n,
		annotations: t4.of(!0)
	}) : null;
}
function r4(e) {
	setTimeout(() => {
		let t = e.hasFocus;
		if (t != e.inputState.notifiedFocused) {
			let n = n4(e.state, t);
			n ? e.dispatch(n) : e.update([]);
		}
	}, 10);
}
g2.focus = (e) => {
	e.inputState.lastFocusTime = Date.now(), !e.scrollDOM.scrollTop && (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) && (e.scrollDOM.scrollTop = e.inputState.lastScrollTop, e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft), r4(e);
}, g2.blur = (e) => {
	e.observer.clearSelectionRange(), r4(e);
}, g2.compositionstart = g2.compositionupdate = (e, t) => {
	if (!e.observer.editContext && (e.inputState.compositionFirstChange ?? (e.inputState.compositionFirstChange = !0), e.inputState.composing < 0)) {
		let { main: t } = e.state.selection;
		!t.empty && e.lineBlockAt(t.from).from != e.lineBlockAt(t.to).from && !e.state.readOnly && e.dispatch({
			changes: e.state.selection.ranges.filter((e) => !e.empty).map((e) => ({
				from: e.from,
				to: e.to
			})),
			userEvent: "input"
		}), e.inputState.composing = 0;
	}
};
var i4 = g2.compositionend = (e) => {
	e.observer.editContext || (e.inputState.composing = -1, e.inputState.compositionEndedAt = Date.now(), e.inputState.compositionPendingKey = !0, e.inputState.compositionPendingChange = e.observer.pendingRecords().length > 0, e.inputState.compositionFirstChange = null, H.chrome && H.android ? e.observer.flushSoon() : e.inputState.compositionPendingChange ? Promise.resolve().then(() => e.observer.flush()) : setTimeout(() => {
		e.inputState.composing < 0 && e.docView.hasComposition && e.update([]);
	}, 50));
};
g2.contextmenu = (e) => {
	e.inputState.endAndroidSelection(), e.inputState.lastContextMenu = Date.now();
}, h2.beforeinput = (e, t) => {
	if (e.inputState.composing >= 0 && t.isComposing === !1 && i4(e), (t.inputType == "insertText" || t.inputType == "insertCompositionText") && (e.inputState.insertingText = t.data, e.inputState.insertingTextAt = Date.now()), t.inputType == "insertReplacementText" && e.observer.editContext) {
		let n = t.dataTransfer?.getData("text/plain"), r = t.getTargetRanges();
		if (n && r.length) {
			let t = r[0];
			return i2(e, {
				from: e.posAtDOM(t.startContainer, t.startOffset),
				to: e.posAtDOM(t.endContainer, t.endOffset),
				insert: e.state.toText(n)
			}, null), !0;
		}
	}
	let n;
	if (H.chrome && H.android && (n = l2.find((e) => e.inputType == t.inputType)) && (e.observer.delayAndroidKey(n.key, n.keyCode), n.key == "Backspace" || n.key == "Delete")) {
		let t = window.visualViewport?.height || 0;
		setTimeout(() => {
			(window.visualViewport?.height || 0) > t + 10 && e.hasFocus && (e.contentDOM.blur(), e.focus());
		}, 100);
	}
	return H.ios && t.inputType == "deleteContentForward" && e.observer.flushSoon(), H.safari && t.inputType == "insertText" && e.inputState.composing >= 0 && setTimeout(() => g2.compositionend(e, t), 20), !1;
};
var a4 = /*@__PURE__*/ new Set(), o4 = [
	"pre-wrap",
	"normal",
	"pre-line",
	"break-spaces"
], s4 = !1;
function c4() {
	s4 = !1;
}
var l4 = class {
	constructor(e) {
		this.lineWrapping = e, this.doc = z.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30;
	}
	heightForGap(e, t) {
		let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1;
		return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * .5) / this.lineLength))), this.lineHeight * n;
	}
	heightForLine(e) {
		return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight;
	}
	setDoc(e) {
		return this.doc = e, this;
	}
	mustRefreshForWrapping(e) {
		return o4.indexOf(e) > -1 != this.lineWrapping;
	}
	mustRefreshForHeights(e) {
		let t = !1;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = !0, this.heightSamples[Math.floor(r * 10)] = !0);
		}
		return t;
	}
	refresh(e, t, n, r, i, a) {
		let o = o4.indexOf(e) > -1, s = Math.abs(t - this.lineHeight) > .3 || this.lineWrapping != o;
		if (this.lineWrapping = o, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = i, s) {
			this.heightSamples = {};
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t < 0 ? e++ : this.heightSamples[Math.floor(t * 10)] = !0;
			}
		}
		return s;
	}
}, u4 = class {
	constructor(e, t) {
		this.from = e, this.heights = t, this.index = 0;
	}
	get more() {
		return this.index < this.heights.length;
	}
}, d4 = class e {
	constructor(e, t, n, r, i) {
		this.from = e, this.length = t, this.top = n, this.height = r, this._content = i;
	}
	get type() {
		return typeof this._content == "number" ? r_.Text : Array.isArray(this._content) ? this._content : this._content.type;
	}
	get to() {
		return this.from + this.length;
	}
	get bottom() {
		return this.top + this.height;
	}
	get widget() {
		return this._content instanceof s_ ? this._content.widget : null;
	}
	get widgetLineBreaks() {
		return typeof this._content == "number" ? this._content : 0;
	}
	join(t) {
		let n = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t]);
		return new e(this.from, this.length + t.length, this.top, this.height + t.height, n);
	}
}, f4 = /*@__PURE__*/ (function(e) {
	return e[e.ByPos = 0] = "ByPos", e[e.ByHeight = 1] = "ByHeight", e[e.ByPosNoHeight = 2] = "ByPosNoHeight", e;
})(f4 ||= {}), p4 = .001, m4 = class e {
	constructor(e, t, n = 2) {
		this.length = e, this.height = t, this.flags = n;
	}
	get outdated() {
		return (this.flags & 2) > 0;
	}
	set outdated(e) {
		this.flags = (e ? 2 : 0) | this.flags & -3;
	}
	setHeight(e) {
		this.height != e && (Math.abs(this.height - e) > p4 && (s4 = !0), this.height = e);
	}
	replace(t, n, r) {
		return e.of(r);
	}
	decomposeLeft(e, t) {
		t.push(this);
	}
	decomposeRight(e, t) {
		t.push(this);
	}
	applyChanges(e, t, n, r) {
		let i = this, a = n.doc;
		for (let o = r.length - 1; o >= 0; o--) {
			let { fromA: s, toA: c, fromB: l, toB: u } = r[o], d = i.lineAt(s, f4.ByPosNoHeight, n.setDoc(t), 0, 0), f = d.to >= c ? d : i.lineAt(c, f4.ByPosNoHeight, n, 0, 0);
			for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA;) s = r[o - 1].fromA, l = r[o - 1].fromB, o--, s < d.from && (d = i.lineAt(s, f4.ByPosNoHeight, n, 0, 0));
			l += d.from - s, s = d.from;
			let p = C4.build(n.setDoc(a), e, l, u);
			i = h4(i, i.replace(s, c, p));
		}
		return i.updateHeight(n, 0);
	}
	static empty() {
		return new v4(0, 0, 0);
	}
	static of(t) {
		if (t.length == 1) return t[0];
		let n = 0, r = t.length, i = 0, a = 0;
		for (;;) if (n == r) {
			if (i > a * 2) {
				let e = t[n - 1];
				e.break ? t.splice(--n, 1, e.left, null, e.right) : t.splice(--n, 1, e.left, e.right), r += 1 + e.break, i -= e.size;
			} else if (a > i * 2) {
				let e = t[r];
				e.break ? t.splice(r, 1, e.left, null, e.right) : t.splice(r, 1, e.left, e.right), r += 2 + e.break, a -= e.size;
			} else break;
		} else if (i < a) {
			let e = t[n++];
			e && (i += e.size);
		} else {
			let e = t[--r];
			e && (a += e.size);
		}
		let o = !1;
		return t[n - 1] == null ? (o = !0, n--) : t[n] ?? (o = !0, r++), new b4(e.of(t.slice(0, n)), o, e.of(t.slice(r)));
	}
};
function h4(e, t) {
	return e == t ? e : (e.constructor != t.constructor && (s4 = !0), t);
}
m4.prototype.size = 1;
var g4 = /*@__PURE__*/ i_.replace({}), _4 = class extends m4 {
	constructor(e, t, n) {
		super(e, t), this.deco = n, this.spaceAbove = 0;
	}
	mainBlock(e, t) {
		return new d4(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0);
	}
	blockAt(e, t, n, r) {
		return this.spaceAbove && e < n + this.spaceAbove ? new d4(r, 0, n, this.spaceAbove, g4) : this.mainBlock(n, r);
	}
	lineAt(e, t, n, r, i) {
		let a = this.mainBlock(r, i);
		return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a;
	}
	forEachLine(e, t, n, r, i, a) {
		e <= i + this.length && t >= i && a(this.lineAt(0, f4.ByPos, n, r, i));
	}
	setMeasuredHeight(e) {
		let t = e.heights[e.index++];
		t < 0 ? (this.spaceAbove = -t, t = e.heights[e.index++]) : this.spaceAbove = 0, this.setHeight(t);
	}
	updateHeight(e, t = 0, n = !1, r) {
		return r && r.from <= t && r.more && this.setMeasuredHeight(r), this.outdated = !1, this;
	}
	toString() {
		return `block(${this.length})`;
	}
}, v4 = class e extends _4 {
	constructor(e, t, n) {
		super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = n;
	}
	mainBlock(e, t) {
		return new d4(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.breaks);
	}
	replace(t, n, r) {
		let i = r[0];
		return r.length == 1 && (i instanceof e || i instanceof y4 && i.flags & 4) && Math.abs(this.length - i.length) < 10 ? (i instanceof y4 ? i = new e(i.length, this.height, this.spaceAbove) : i.height = this.height, this.outdated || (i.outdated = !1), i) : m4.of(r);
	}
	updateHeight(e, t = 0, n = !1, r) {
		return r && r.from <= t && r.more ? this.setMeasuredHeight(r) : (n || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight)), this.outdated = !1, this;
	}
	toString() {
		return `line(${this.length}${this.collapsed ? -this.collapsed : ""}${this.widgetHeight ? ":" + this.widgetHeight : ""})`;
	}
}, y4 = class e extends m4 {
	constructor(e) {
		super(e, 0);
	}
	heightMetrics(e, t) {
		let n = e.doc.lineAt(t).number, r = e.doc.lineAt(t + this.length).number, i = r - n + 1, a, o = 0;
		if (e.lineWrapping) {
			let t = Math.min(this.height, e.lineHeight * i);
			a = t / i, this.length > i + 1 && (o = (this.height - t) / (this.length - i - 1));
		} else a = this.height / i;
		return {
			firstLine: n,
			lastLine: r,
			perLine: a,
			perChar: o
		};
	}
	blockAt(e, t, n, r) {
		let { firstLine: i, lastLine: a, perLine: o, perChar: s } = this.heightMetrics(t, r);
		if (t.lineWrapping) {
			let i = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)), a = t.doc.lineAt(i), c = o + a.length * s, l = Math.max(n, e - c / 2);
			return new d4(a.from, a.length, l, c, 0);
		}
		{
			let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))), { from: s, length: c } = t.doc.line(i + r);
			return new d4(s, c, n + o * r, o, 0);
		}
	}
	lineAt(e, t, n, r, i) {
		if (t == f4.ByHeight) return this.blockAt(e, n, r, i);
		if (t == f4.ByPosNoHeight) {
			let { from: t, to: r } = n.doc.lineAt(e);
			return new d4(t, r - t, 0, 0, 0);
		}
		let { firstLine: a, perLine: o, perChar: s } = this.heightMetrics(n, i), c = n.doc.lineAt(e), l = o + c.length * s, u = c.number - a, d = r + o * u + s * (c.from - i - u);
		return new d4(c.from, c.length, Math.max(r, Math.min(d, r + this.height - l)), l, 0);
	}
	forEachLine(e, t, n, r, i, a) {
		e = Math.max(e, i), t = Math.min(t, i + this.length);
		let { firstLine: o, perLine: s, perChar: c } = this.heightMetrics(n, i);
		for (let l = e, u = r; l <= t;) {
			let t = n.doc.lineAt(l);
			if (l == e) {
				let n = t.number - o;
				u += s * n + c * (e - i - n);
			}
			let r = s + c * t.length;
			a(new d4(t.from, t.length, u, r, 0)), u += r, l = t.to + 1;
		}
	}
	replace(t, n, r) {
		let i = this.length - n;
		if (i > 0) {
			let t = r[r.length - 1];
			t instanceof e ? r[r.length - 1] = new e(t.length + i) : r.push(null, new e(i - 1));
		}
		if (t > 0) {
			let n = r[0];
			n instanceof e ? r[0] = new e(t + n.length) : r.unshift(new e(t - 1), null);
		}
		return m4.of(r);
	}
	decomposeLeft(t, n) {
		n.push(new e(t - 1), null);
	}
	decomposeRight(t, n) {
		n.push(null, new e(this.length - t - 1));
	}
	updateHeight(t, n = 0, r = !1, i) {
		let a = n + this.length;
		if (i && i.from <= n + this.length && i.more) {
			let r = [], o = Math.max(n, i.from), s = -1;
			for (i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n)); o <= a && i.more;) {
				let e = t.doc.lineAt(o).length;
				r.length && r.push(null);
				let n = i.heights[i.index++], a = 0;
				n < 0 && (a = -n, n = i.heights[i.index++]), s == -1 ? s = n : Math.abs(n - s) >= p4 && (s = -2);
				let c = new v4(e, n, a);
				c.outdated = !1, r.push(c), o += e + 1;
			}
			o <= a && r.push(null, new e(a - o).updateHeight(t, o));
			let c = m4.of(r);
			return (s < 0 || Math.abs(c.height - this.height) >= p4 || Math.abs(s - this.heightMetrics(t, n).perLine) >= p4) && (s4 = !0), h4(this, c);
		}
		return (r || this.outdated) && (this.setHeight(t.heightForGap(n, n + this.length)), this.outdated = !1), this;
	}
	toString() {
		return `gap(${this.length})`;
	}
}, b4 = class extends m4 {
	constructor(e, t, n) {
		super(e.length + +!!t + n.length, e.height + n.height, +!!t | (e.outdated || n.outdated ? 2 : 0)), this.left = e, this.right = n, this.size = e.size + n.size;
	}
	get break() {
		return this.flags & 1;
	}
	blockAt(e, t, n, r) {
		let i = n + this.left.height;
		return e < i ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, i, r + this.left.length + this.break);
	}
	lineAt(e, t, n, r, i) {
		let a = r + this.left.height, o = i + this.left.length + this.break, s = t == f4.ByHeight ? e < a : e < o, c = s ? this.left.lineAt(e, t, n, r, i) : this.right.lineAt(e, t, n, a, o);
		if (this.break || (s ? c.to < o : c.from > o)) return c;
		let l = t == f4.ByPosNoHeight ? f4.ByPosNoHeight : f4.ByPos;
		return s ? c.join(this.right.lineAt(o, l, n, a, o)) : this.left.lineAt(o, l, n, r, i).join(c);
	}
	forEachLine(e, t, n, r, i, a) {
		let o = r + this.left.height, s = i + this.left.length + this.break;
		if (this.break) e < s && this.left.forEachLine(e, t, n, r, i, a), t >= s && this.right.forEachLine(e, t, n, o, s, a);
		else {
			let c = this.lineAt(s, f4.ByPos, n, r, i);
			e < c.from && this.left.forEachLine(e, Math.min(t, c.from - 1), n, r, i, a), c.to >= e && c.from <= t && a(c), t > c.to && this.right.forEachLine(Math.max(e, c.to + 1), t, n, o, s, a);
		}
	}
	replace(e, t, n) {
		let r = this.left.length + this.break;
		if (t < r) return this.balanced(this.left.replace(e, t, n), this.right);
		if (e > this.left.length) return this.balanced(this.left, this.right.replace(e - r, t - r, n));
		let i = [];
		e > 0 && this.decomposeLeft(e, i);
		let a = i.length;
		for (let e of n) i.push(e);
		if (e > 0 && x4(i, a - 1), t < this.length) {
			let e = i.length;
			this.decomposeRight(t, i), x4(i, e);
		}
		return m4.of(i);
	}
	decomposeLeft(e, t) {
		let n = this.left.length;
		if (e <= n) return this.left.decomposeLeft(e, t);
		t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t);
	}
	decomposeRight(e, t) {
		let n = this.left.length, r = n + this.break;
		if (e >= r) return this.right.decomposeRight(e - r, t);
		e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right);
	}
	balanced(e, t) {
		return e.size > 2 * t.size || t.size > 2 * e.size ? m4.of(this.break ? [
			e,
			null,
			t
		] : [e, t]) : (this.left = h4(this.left, e), this.right = h4(this.right, t), this.setHeight(e.height + t.height), this.outdated = e.outdated || t.outdated, this.size = e.size + t.size, this.length = e.length + this.break + t.length, this);
	}
	updateHeight(e, t = 0, n = !1, r) {
		let { left: i, right: a } = this, o = t + i.length + this.break, s = null;
		return r && r.from <= t + i.length && r.more ? s = i = i.updateHeight(e, t, n, r) : i.updateHeight(e, t, n), r && r.from <= o + a.length && r.more ? s = a = a.updateHeight(e, o, n, r) : a.updateHeight(e, o, n), s ? this.balanced(i, a) : (this.height = this.left.height + this.right.height, this.outdated = !1, this);
	}
	toString() {
		return this.left + (this.break ? " " : "-") + this.right;
	}
};
function x4(e, t) {
	let n, r;
	e[t] == null && (n = e[t - 1]) instanceof y4 && (r = e[t + 1]) instanceof y4 && e.splice(t - 1, 3, new y4(n.length + 1 + r.length));
}
var S4 = 5, C4 = class e {
	constructor(e, t) {
		this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e;
	}
	get isCovered() {
		return this.covering && this.nodes[this.nodes.length - 1] == this.covering;
	}
	span(e, t) {
		if (this.lineStart > -1) {
			let e = Math.min(t, this.lineEnd), n = this.nodes[this.nodes.length - 1];
			n instanceof v4 ? n.length += e - this.pos : (e > this.pos || !this.isCovered) && this.nodes.push(new v4(e - this.pos, -1, 0)), this.writtenTo = e, t > e && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1);
		}
		this.pos = t;
	}
	point(e, t, n) {
		if (e < t || n.heightRelevant) {
			let r = n.widget ? n.widget.estimatedHeight : 0, i = n.widget ? n.widget.lineBreaks : 0;
			r < 0 && (r = this.oracle.lineHeight);
			let a = t - e;
			n.block ? this.addBlock(new _4(a, r, n)) : (a || i || r >= S4) && this.addLineDeco(r, i, a);
		} else t > e && this.span(e, t);
		this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to);
	}
	enterLine() {
		if (this.lineStart > -1) return;
		let { from: e, to: t } = this.oracle.doc.lineAt(this.pos);
		this.lineStart = e, this.lineEnd = t, this.writtenTo < e && ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)), this.nodes.push(null)), this.pos > e && this.nodes.push(new v4(this.pos - e, -1, 0)), this.writtenTo = this.pos;
	}
	blankContent(e, t) {
		let n = new y4(t - e);
		return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n;
	}
	ensureLine() {
		this.enterLine();
		let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
		if (e instanceof v4) return e;
		let t = new v4(0, -1, 0);
		return this.nodes.push(t), t;
	}
	addBlock(e) {
		this.enterLine();
		let t = e.deco;
		t && t.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(e), this.writtenTo = this.pos += e.length, t && t.endSide > 0 && (this.covering = e);
	}
	addLineDeco(e, t, n) {
		let r = this.ensureLine();
		r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos += n;
	}
	finish(e) {
		let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
		this.lineStart > -1 && !(t instanceof v4) && !this.isCovered ? this.nodes.push(new v4(0, -1, 0)) : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos));
		let n = e;
		for (let e of this.nodes) e instanceof v4 && e.updateHeight(this.oracle, n), n += e ? e.length : 1;
		return this.nodes;
	}
	static build(t, n, r, i) {
		let a = new e(r, t);
		return dh.spans(n, r, i, a, 0), a.finish(r);
	}
}, w4 = class {
	constructor() {
		this.changes = [];
	}
	compareRange() {}
	comparePoint(e, t, n, r) {
		(e < t || n && n.heightRelevant || r && r.heightRelevant) && l_(e, t, this.changes, 5);
	}
}, T4 = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.size = n, this.displaySize = r;
	}
	static same(e, t) {
		if (e.length != t.length) return !1;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = t[n];
			if (r.from != i.from || r.to != i.to || r.size != i.size) return !1;
		}
		return !0;
	}
	draw(e, t) {
		return i_.replace({ widget: new E4(this.displaySize * (t ? e.scaleY : e.scaleX), t) }).range(this.from, this.to);
	}
}, E4 = class extends n_ {
	constructor(e, t) {
		super(), this.size = e, this.vertical = t;
	}
	eq(e) {
		return e.size == this.size && e.vertical == this.vertical;
	}
	toDOM() {
		let e = document.createElement("div");
		return this.vertical ? e.style.height = this.size + "px" : (e.style.width = this.size + "px", e.style.height = "2px", e.style.display = "inline-block"), e;
	}
	get estimatedHeight() {
		return this.vertical ? this.size : -1;
	}
}, e3 = class {
	constructor(e, t) {
		this.view = e, this.state = t, this.pixelViewport = {
			left: 0,
			right: window.innerWidth,
			top: 0,
			bottom: 0
		}, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = i3, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = f1.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1;
		let n = t.facet(T0).some((e) => typeof e != "function" && e.class == "cm-lineWrapping");
		this.heightOracle = new l4(n), this.stateDeco = a3(t), this.heightMap = m4.empty().applyChanges(this.stateDeco, z.empty, this.heightOracle.setDoc(t.doc), [new uv(0, 0, 0, t.doc.length)]);
		for (let e = 0; e < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); e++);
		this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = i_.set(this.lineGaps.map((e) => e.draw(this, n))), this.scrollParent = e.scrollDOM, this.computeVisibleRanges();
	}
	updateForViewport() {
		let e = [this.viewport], { main: t } = this.state.selection;
		for (let n = 0; n <= 1; n++) {
			let r = n ? t.head : t.anchor;
			if (!e.some(({ from: e, to: t }) => r >= e && r <= t)) {
				let { from: t, to: n } = this.lineBlockAt(r);
				e.push(new t3(t, n));
			}
		}
		return this.viewports = e.sort((e, t) => e.from - t.from), this.updateScaler();
	}
	updateScaler() {
		let e = this.scaler;
		return this.scaler = this.heightMap.height <= 7e6 ? i3 : o3.get(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2;
	}
	updateViewportLines() {
		this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (e) => {
			this.viewportLines.push(s3(e, this.scaler));
		});
	}
	update(e, t = null) {
		this.state = e.state;
		let n = this.stateDeco;
		this.stateDeco = a3(this.state);
		let r = e.changedRanges, i = uv.extendWithRanges(r, function(e, t, n) {
			let r = new w4();
			return dh.compare(e, t, n, r, 0), r.changes;
		}(n, this.stateDeco, e ? e.changes : up.empty(this.state.doc.length))), a = this.heightMap.height, o = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
		c4(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), i), (this.heightMap.height != a || s4) && (e.flags |= 2), o ? (this.scrollAnchorPos = e.changes.mapPos(o.from, -1), this.scrollAnchorHeight = o.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = a);
		let s = i.length ? this.mapViewport(this.viewport, e.changes) : this.viewport;
		(t && (t.range.head < s.from || t.range.head > s.to) || !this.viewportIsAppropriate(s)) && (s = this.getViewport(0, t));
		let c = s.from != this.viewport.from || s.to != this.viewport.to;
		this.viewport = s, e.flags |= this.updateForViewport(), (c || !e.changes.empty || e.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))), e.flags |= this.computeVisibleRanges(e.changes), t && (this.scrollTarget = t), !this.mustEnforceCursorAssoc && (e.selectionSet || e.focusChanged) && e.view.lineWrapping && e.state.selection.main.empty && e.state.selection.main.assoc && !e.state.facet(p0) && (this.mustEnforceCursorAssoc = !0);
	}
	measure() {
		let { view: e } = this, t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, i = n.whiteSpace;
		this.defaultTextDirection = n.direction == "rtl" ? f1.RTL : f1.LTR;
		let a = this.heightOracle.mustRefreshForWrapping(i) || this.mustMeasureContent === "refresh", o = t.getBoundingClientRect(), s = a || this.mustMeasureContent || this.contentDOMHeight != o.height;
		this.contentDOMHeight = o.height, this.mustMeasureContent = !1;
		let c = 0, l = 0;
		if (o.width && o.height) {
			let { scaleX: e, scaleY: n } = T_(t, o);
			(e > .005 && Math.abs(this.scaleX - e) > .005 || n > .005 && Math.abs(this.scaleY - n) > .005) && (this.scaleX = e, this.scaleY = n, c |= 16, a = s = !0);
		}
		let u = (parseInt(n.paddingTop) || 0) * this.scaleY, d = (parseInt(n.paddingBottom) || 0) * this.scaleY;
		(this.paddingTop != u || this.paddingBottom != d) && (this.paddingTop = u, this.paddingBottom = d, c |= 18), this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (s = !0), this.editorWidth = e.scrollDOM.clientWidth, c |= 16);
		let f = E_(this.view.contentDOM, !1).y;
		f != this.scrollParent && (this.scrollParent = f, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
		let p = this.getScrollOffset();
		this.scrollOffset != p && (this.scrollAnchorHeight = -1, this.scrollOffset = p), this.scrolledToBottom = c1(this.scrollParent || e.win);
		let m = (this.printing ? function(e, t) {
			let n = e.getBoundingClientRect();
			return {
				left: 0,
				right: n.right - n.left,
				top: t,
				bottom: n.bottom - (n.top + t)
			};
		} : function(e, t) {
			let n = e.getBoundingClientRect(), r = e.ownerDocument, i = r.defaultView || window, a = Math.max(0, n.left), o = Math.min(i.innerWidth, n.right), s = Math.max(0, n.top), c = Math.min(i.innerHeight, n.bottom);
			for (let t = e.parentNode; t && t != r.body;) if (d_(t)) {
				let n = window.getComputedStyle(t);
				if ((t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth) && n.overflow != "visible") {
					let n = t.getBoundingClientRect();
					a = Math.max(a, n.left), o = Math.min(o, n.right), s = Math.max(s, n.top), c = Math.min(t == e.parentNode ? i.innerHeight : c, n.bottom);
				}
				t = n.position == "absolute" || n.position == "fixed" ? t.offsetParent : t.parentNode;
			} else if (t.nodeType == 11) t = t.host;
			else break;
			return {
				left: a - n.left,
				right: Math.max(a, o) - n.left,
				top: s - (n.top + t),
				bottom: Math.max(s, c) - (n.top + t)
			};
		})(t, this.paddingTop), h = m.top - this.pixelViewport.top, g = m.bottom - this.pixelViewport.bottom;
		this.pixelViewport = m;
		let _ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
		if (_ != this.inView && (this.inView = _, _ && (s = !0)), !this.inView && !this.scrollTarget && !function(e) {
			let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView || window;
			return t.left < n.innerWidth && t.right > 0 && t.top < n.innerHeight && t.bottom > 0;
		}(e.dom)) return 0;
		let v = o.width, y = this.contentDOMWidth;
		if ((y != v || this.editorHeight != e.scrollDOM.clientHeight) && (this.contentDOMWidth = o.width, this.editorHeight = e.scrollDOM.clientHeight, c |= 16), s) {
			let t = e.docView.measureVisibleLineHeights(this.viewport);
			if (r.mustRefreshForHeights(t) && (a = !0), a || r.lineWrapping && Math.abs(v - y) > r.charWidth) {
				let { lineHeight: n, charWidth: o, textHeight: s } = e.docView.measureTextSize();
				(a = n > 0 && r.refresh(i, n, o, s, Math.max(5, v / o), t)) && (e.docView.minWidth = 0, c |= 16);
			}
			h > 0 && g > 0 ? l = Math.max(h, g) : h < 0 && g < 0 && (l = Math.min(h, g)), c4();
			for (let n of this.viewports) {
				let i = n.from == this.viewport.from ? t : e.docView.measureVisibleLineHeights(n);
				this.heightMap = (a ? m4.empty().applyChanges(this.stateDeco, z.empty, this.heightOracle, [new uv(0, 0, 0, e.state.doc.length)]) : this.heightMap).updateHeight(r, 0, a, new u4(n.from, i));
			}
			s4 && (c |= 2);
		}
		let b = !this.viewportIsAppropriate(this.viewport, l) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
		return b && (c & 2 && (c |= this.updateScaler()), this.viewport = this.getViewport(l, this.scrollTarget), c |= this.updateForViewport()), (c & 2 || b) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(a ? [] : this.lineGaps, e)), c |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && this.view.hasFocus && (this.mustEnforceCursorAssoc = !1, e.docView.enforceCursorAssoc()), c;
	}
	setMustMeasure() {
		this.mustMeasureContent ||= !0;
	}
	get visibleTop() {
		return this.scaler.fromDOM(this.pixelViewport.top);
	}
	get visibleBottom() {
		return this.scaler.fromDOM(this.pixelViewport.bottom);
	}
	getViewport(e, t) {
		let n = .5 - Math.max(-.5, Math.min(.5, e / 1e3 / 2)), r = this.heightMap, i = this.heightOracle, { visibleTop: a, visibleBottom: o } = this, s = new t3(r.lineAt(a - n * 1e3, f4.ByHeight, i, 0, 0).from, r.lineAt(o + (1 - n) * 1e3, f4.ByHeight, i, 0, 0).to);
		if (t) {
			let { head: e } = t.range;
			if (e < s.from || e > s.to) {
				let n = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), a = r.lineAt(e, f4.ByPos, i, 0, 0), o;
				o = t.y == "center" ? (a.top + a.bottom) / 2 - n / 2 : t.y == "start" || t.y == "nearest" && e < s.from ? a.top : a.bottom - n, s = new t3(r.lineAt(o - 500, f4.ByHeight, i, 0, 0).from, r.lineAt(o + n + 500, f4.ByHeight, i, 0, 0).to);
			}
		}
		return s;
	}
	mapViewport(e, t) {
		let n = t.mapPos(e.from, -1), r = t.mapPos(e.to, 1);
		return new t3(this.heightMap.lineAt(n, f4.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, f4.ByPos, this.heightOracle, 0, 0).to);
	}
	viewportIsAppropriate({ from: e, to: t }, n = 0) {
		if (!this.inView) return !0;
		let { top: r } = this.heightMap.lineAt(e, f4.ByPos, this.heightOracle, 0, 0), { bottom: i } = this.heightMap.lineAt(t, f4.ByPos, this.heightOracle, 0, 0), { visibleTop: a, visibleBottom: o } = this;
		return (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || i >= o + Math.max(10, Math.min(n, 250))) && r > a - 2e3 && i < o + 2e3;
	}
	mapLineGaps(e, t) {
		if (!e.length || t.empty) return e;
		let n = [];
		for (let r of e) t.touchesRange(r.from, r.to) || n.push(new T4(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize));
		return n;
	}
	ensureLineGaps(e, t) {
		let n = this.heightOracle.lineWrapping, r = n ? 1e4 : 2e3, i = r >> 1, a = r << 1;
		if (this.defaultTextDirection != f1.LTR && !n) return [];
		let o = [], s = (r, a, c, l) => {
			if (a - r < i) return;
			let u = this.state.selection.main, d = [u.from];
			u.empty || d.push(u.to);
			for (let e of d) if (e > r && e < a) {
				s(r, e - 10, c, l), s(e + 10, a, c, l);
				return;
			}
			let f = function(e, t) {
				for (let n of e) if (t(n)) return n;
			}(e, (e) => e.from >= c.from && e.to <= c.to && Math.abs(e.from - r) < i && Math.abs(e.to - a) < i && !d.some((t) => e.from < t && e.to > t));
			if (!f) {
				if (a < c.to && t && n && t.visibleRanges.some((e) => e.from <= a && e.to >= a)) {
					let e = t.moveToLineBoundary(B.cursor(a), !1, !0).head;
					e > r && (a = e);
				}
				let i = this.gapSize(c, r, a, l, e);
				f = new T4(r, a, i, n || i < 2e6 ? i : 2e6);
			}
			o.push(f);
		}, c = (t) => {
			if (t.length < a || t.type != r_.Text) return;
			let i = function(e, t, n) {
				let r = [], i = e, a = 0;
				return dh.spans(n, e, t, {
					span() {},
					point(e, t) {
						e > i && (r.push({
							from: i,
							to: e
						}), a += e - i), i = t;
					}
				}, 20), i < t && (r.push({
					from: i,
					to: t
				}), a += t - i), {
					total: a,
					ranges: r
				};
			}(t.from, t.to, this.stateDeco);
			if (i.total < a) return;
			let o = this.scrollTarget ? this.scrollTarget.range.head : null, c, l;
			if (n) {
				let e = r / this.heightOracle.lineLength * this.heightOracle.lineHeight, n, a;
				if (o != null) {
					let r = r3(i, o), s = ((this.visibleBottom - this.visibleTop) / 2 + e) / t.height;
					n = r - s, a = r + s;
				} else n = (this.visibleTop - t.top - e) / t.height, a = (this.visibleBottom - t.top + e) / t.height;
				c = n3(i, n), l = n3(i, a);
			} else {
				let n = i.total * this.heightOracle.charWidth, a = r * this.heightOracle.charWidth, s = 0;
				if (n > 2e6) for (let n of e) n.from >= t.from && n.from < t.to && n.size != n.displaySize && n.from * this.heightOracle.charWidth + s < this.pixelViewport.left && (s = n.size - n.displaySize);
				let u = this.pixelViewport.left + s, d = this.pixelViewport.right + s, f, p;
				if (o != null) {
					let e = r3(i, o), t = ((d - u) / 2 + a) / n;
					f = e - t, p = e + t;
				} else f = (u - a) / n, p = (d + a) / n;
				c = n3(i, f), l = n3(i, p);
			}
			c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i);
		};
		for (let e of this.viewportLines) Array.isArray(e.type) ? e.type.forEach(c) : c(e);
		return o;
	}
	gapSize(e, t, n, r, i) {
		let a = r3(r, n) - r3(r, t);
		if (this.heightOracle.lineWrapping) {
			let { height: t, length: n } = e;
			for (let r of i) r.from >= e.from && r.to <= e.to && (t -= r.size, n -= r.to - r.from);
			return t / n * e.length * a;
		}
		return r.total * this.heightOracle.charWidth * a;
	}
	updateLineGaps(e) {
		T4.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = i_.set(e.map((e) => e.draw(this, this.heightOracle.lineWrapping))));
	}
	computeVisibleRanges(e) {
		let t = this.stateDeco;
		this.lineGaps.length && (t = t.concat(this.lineGapDeco));
		let n = [];
		dh.spans(t, this.viewport.from, this.viewport.to, {
			span(e, t) {
				n.push({
					from: e,
					to: t
				});
			},
			point() {}
		}, 20);
		let r = 0;
		if (n.length != this.visibleRanges.length) r = 12;
		else for (let t = 0; t < n.length && !(r & 8); t++) {
			let i = this.visibleRanges[t], a = n[t];
			(i.from != a.from || i.to != a.to) && (r |= 4, e && e.mapPos(i.from, -1) == a.from && e.mapPos(i.to, 1) == a.to || (r |= 8));
		}
		return this.visibleRanges = n, r;
	}
	lineBlockAt(e) {
		return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find((t) => t.from <= e && t.to >= e) || s3(this.heightMap.lineAt(e, f4.ByPos, this.heightOracle, 0, 0), this.scaler);
	}
	lineBlockAtHeight(e) {
		return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((t) => t.top <= e && t.bottom >= e) || s3(this.heightMap.lineAt(this.scaler.fromDOM(e), f4.ByHeight, this.heightOracle, 0, 0), this.scaler);
	}
	getScrollOffset() {
		return this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop * this.scaleY : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top;
	}
	scrollAnchorAt(e) {
		let t = this.lineBlockAtHeight(e + 12 - this.paddingTop);
		return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0];
	}
	elementAtHeight(e) {
		return s3(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler);
	}
	get docHeight() {
		return this.scaler.toDOM(this.heightMap.height);
	}
	get contentHeight() {
		return this.docHeight + this.paddingTop + this.paddingBottom;
	}
}, t3 = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
};
function n3({ total: e, ranges: t }, n) {
	if (n <= 0) return t[0].from;
	if (n >= 1) return t[t.length - 1].to;
	let r = Math.floor(e * n);
	for (let e = 0;; e++) {
		let { from: n, to: i } = t[e], a = i - n;
		if (r <= a) return n + r;
		r -= a;
	}
}
function r3(e, t) {
	let n = 0;
	for (let { from: r, to: i } of e.ranges) {
		if (t <= i) {
			n += t - r;
			break;
		}
		n += i - r;
	}
	return n / e.total;
}
var i3 = {
	toDOM(e) {
		return e;
	},
	fromDOM(e) {
		return e;
	},
	scale: 1,
	eq(e) {
		return e == this;
	}
};
function a3(e) {
	let t = e.facet(E0).filter((e) => typeof e != "function"), n = e.facet(tv).filter((e) => typeof e != "function");
	return n.length && t.push(dh.join(n)), t;
}
var o3 = class e {
	constructor(e, t) {
		this.scale = e, this.viewports = t;
	}
	static get(t, n, r) {
		let i = 0, a = 0, o = 0, s = r.map(({ from: e, to: r }) => {
			let a = n.lineAt(e, f4.ByPos, t, 0, 0).top, o = n.lineAt(r, f4.ByPos, t, 0, 0).bottom;
			return i += o - a, {
				from: e,
				to: r,
				top: a,
				bottom: o,
				domTop: 0,
				domBottom: 0
			};
		});
		if (n.height - i < 10) return i3;
		let c = (7e6 - i) / (n.height - i);
		for (let e of s) e.domTop = o + (e.top - a) * c, o = e.domBottom = e.domTop + (e.bottom - e.top), a = e.bottom;
		return new e(c, s);
	}
	toDOM(e) {
		for (let t = 0, n = 0, r = 0;; t++) {
			let i = t < this.viewports.length ? this.viewports[t] : null;
			if (!i || e < i.top) return r + (e - n) * this.scale;
			if (e <= i.bottom) return i.domTop + (e - i.top);
			n = i.bottom, r = i.domBottom;
		}
	}
	fromDOM(e) {
		for (let t = 0, n = 0, r = 0;; t++) {
			let i = t < this.viewports.length ? this.viewports[t] : null;
			if (!i || e < i.domTop) return n + (e - r) / this.scale;
			if (e <= i.domBottom) return i.top + (e - i.domTop);
			n = i.bottom, r = i.domBottom;
		}
	}
	eq(t) {
		return t instanceof e && this.scale == t.scale && this.viewports.length == t.viewports.length && this.viewports.every((e, n) => e.from == t.viewports[n].from && e.to == t.viewports[n].to);
	}
};
function s3(e, t) {
	if (t.scale == 1) return e;
	let n = t.toDOM(e.top), r = t.toDOM(e.bottom);
	return new d4(e.from, e.length, n, r - n, Array.isArray(e._content) ? e._content.map((e) => s3(e, t)) : e._content);
}
var c3 = /*@__PURE__*/ V.define({ combine: (e) => e.join(" ") }), l3 = /*@__PURE__*/ V.define({ combine: (e) => e.indexOf(!0) > -1 }), u3 = /*@__PURE__*/ rg.newName(), d3 = /*@__PURE__*/ rg.newName(), f3 = /*@__PURE__*/ rg.newName(), p3 = {
	"&light": "." + d3,
	"&dark": "." + f3
};
function m3(e, t, n) {
	return new rg(t, { finish(t) {
		return /&/.test(t) ? t.replace(/&\w*/, (t) => {
			if (t == "&") return e;
			if (!n || !n[t]) throw RangeError(`Unsupported selector: ${t}`);
			return n[t];
		}) : e + " " + t;
	} });
}
var h3 = /*@__PURE__*/ m3("." + u3, {
	"&": {
		position: "relative !important",
		boxSizing: "border-box",
		"&.cm-focused": { outline: "1px dotted #212121" },
		display: "flex !important",
		flexDirection: "column"
	},
	".cm-scroller": {
		display: "flex !important",
		alignItems: "flex-start !important",
		fontFamily: "monospace",
		lineHeight: 1.4,
		height: "100%",
		overflowX: "auto",
		position: "relative",
		zIndex: 0,
		overflowAnchor: "none",
		"--scroll-offset": "",
		"& > *": { transform: "translateY(var(--scroll-offset))" }
	},
	".cm-content": {
		margin: 0,
		flexGrow: 2,
		flexShrink: 0,
		display: "block",
		whiteSpace: "pre",
		wordWrap: "normal",
		boxSizing: "border-box",
		minHeight: "100%",
		padding: "4px 0",
		outline: "none",
		"&[contenteditable=true]": { WebkitUserModify: "read-write-plaintext-only" }
	},
	".cm-lineWrapping": {
		whiteSpace_fallback: "pre-wrap",
		whiteSpace: "break-spaces",
		wordBreak: "break-word",
		overflowWrap: "anywhere",
		flexShrink: 1
	},
	"&light .cm-content": { caretColor: "black" },
	"&dark .cm-content": { caretColor: "white" },
	".cm-line": {
		display: "block",
		padding: "0 2px 0 6px"
	},
	".cm-wrapper-partial-top": {
		borderTopWidth: "0 !important",
		paddingTop: "0 !important"
	},
	".cm-wrapper-partial-bottom": {
		borderBottomWidth: "0 !important",
		paddingBottom: "0 !important"
	},
	".cm-layer": {
		userSelect: "none",
		position: "absolute",
		left: 0,
		top: 0,
		contain: "size style",
		"& > *": { position: "absolute" }
	},
	"&light .cm-selectionBackground": { background: "#d9d9d9" },
	"&dark .cm-selectionBackground": { background: "#222" },
	"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: "#d7d4f0" },
	"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: "#233" },
	".cm-cursorLayer": { pointerEvents: "none" },
	"&.cm-focused > .cm-scroller > .cm-cursorLayer": { animation: "steps(1) cm-blink 1.2s infinite" },
	"@keyframes cm-blink": {
		"0%": {},
		"50%": { opacity: 0 },
		"100%": {}
	},
	"@keyframes cm-blink2": {
		"0%": {},
		"50%": { opacity: 0 },
		"100%": {}
	},
	".cm-cursor, .cm-dropCursor": {
		borderLeft: "1.2px solid black",
		marginLeft: "-0.6px",
		pointerEvents: "none"
	},
	".cm-cursor": { display: "none" },
	"&dark .cm-cursor": { borderLeftColor: "#ddd" },
	".cm-selectionHandle": {
		backgroundColor: "currentColor",
		width: "1.5px",
		display: "none"
	},
	".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
		content: "\"\"",
		backgroundColor: "inherit",
		borderRadius: "50%",
		width: "8px",
		height: "8px",
		position: "absolute",
		left: "-3.25px"
	},
	".cm-selectionHandle-start::before": { top: "-8px" },
	".cm-selectionHandle-end::before": { bottom: "-8px" },
	".cm-dropCursor": { position: "absolute" },
	"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": { display: "block" },
	"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionHandle": { display: "block" },
	".cm-iso": { unicodeBidi: "isolate" },
	".cm-announced": {
		position: "fixed",
		top: "-10000px"
	},
	"@media print": { ".cm-announced": { display: "none" } },
	"&light .cm-activeLine": { backgroundColor: "#cceeff44" },
	"&dark .cm-activeLine": { backgroundColor: "#99eeff33" },
	"&light .cm-specialChar": { color: "red" },
	"&dark .cm-specialChar": { color: "#f78" },
	".cm-gutters": {
		flexShrink: 0,
		display: "flex",
		height: "100%",
		boxSizing: "border-box",
		zIndex: 200
	},
	".cm-gutters-before": { insetInlineStart: 0 },
	".cm-gutters-after": { insetInlineEnd: 0 },
	"&light .cm-gutters": {
		backgroundColor: "#f5f5f5",
		color: "#6c6c6c",
		border: "0px solid #ddd",
		"&.cm-gutters-before": { borderRightWidth: "1px" },
		"&.cm-gutters-after": { borderLeftWidth: "1px" }
	},
	"&dark .cm-gutters": {
		backgroundColor: "#333338",
		color: "#ccc"
	},
	".cm-gutter": {
		display: "flex !important",
		flexDirection: "column",
		flexShrink: 0,
		boxSizing: "border-box",
		minHeight: "100%",
		overflow: "hidden"
	},
	".cm-gutterElement": { boxSizing: "border-box" },
	".cm-lineNumbers .cm-gutterElement": {
		padding: "0 3px 0 5px",
		minWidth: "20px",
		textAlign: "right",
		whiteSpace: "nowrap"
	},
	"&light .cm-activeLineGutter": { backgroundColor: "#e2f2ff" },
	"&dark .cm-activeLineGutter": { backgroundColor: "#222227" },
	".cm-panels": {
		boxSizing: "border-box",
		position: "sticky",
		left: 0,
		right: 0,
		zIndex: 300
	},
	"&light .cm-panels": {
		backgroundColor: "#f5f5f5",
		color: "black"
	},
	".cm-panels-top": { top: "0" },
	".cm-panels-bottom": { bottom: "0" },
	"&light .cm-panels-top": { borderBottom: "1px solid #ddd" },
	"&light .cm-panels-bottom": { borderTop: "1px solid #ddd" },
	"&dark .cm-panels": {
		backgroundColor: "#333338",
		color: "white"
	},
	".cm-dialog": {
		padding: "2px 19px 4px 6px",
		position: "relative",
		"& label": { fontSize: "80%" }
	},
	".cm-dialog-close": {
		position: "absolute",
		top: "3px",
		right: "4px",
		backgroundColor: "inherit",
		border: "none",
		font: "inherit",
		fontSize: "14px",
		padding: "0"
	},
	".cm-tab": {
		display: "inline-block",
		overflow: "hidden",
		verticalAlign: "bottom"
	},
	".cm-widgetBuffer": {
		verticalAlign: "baseline",
		height: "1em",
		width: 0,
		display: "inline"
	},
	".cm-placeholder": {
		color: "#888",
		display: "inline-block",
		verticalAlign: "top",
		userSelect: "none"
	},
	".cm-highlightSpace": {
		background: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat",
		backgroundSize: ".4em",
		backgroundPosition: "calc(min(50%, 0px)) center"
	},
	".cm-highlightTab": {
		backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"20\"><path stroke=\"%23888\" stroke-width=\"1\" fill=\"none\" d=\"M1 10H196L190 5M190 15L196 10M197 4L197 16\"/></svg>')",
		backgroundSize: "auto 100%",
		backgroundPosition: "right 90%",
		backgroundRepeat: "no-repeat"
	},
	".cm-trailingSpace": { backgroundColor: "#ff332255" },
	".cm-button": {
		verticalAlign: "middle",
		color: "inherit",
		fontSize: "70%",
		padding: ".2em 1em",
		borderRadius: "1px"
	},
	"&light .cm-button": {
		backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
		border: "1px solid #888",
		"&:active": { backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)" }
	},
	"&dark .cm-button": {
		backgroundImage: "linear-gradient(#393939, #111)",
		border: "1px solid #888",
		"&:active": { backgroundImage: "linear-gradient(#111, #333)" }
	},
	".cm-textfield": {
		verticalAlign: "middle",
		color: "inherit",
		fontSize: "70%",
		border: "1px solid silver",
		padding: ".2em .5em"
	},
	"&light .cm-textfield": { backgroundColor: "white" },
	"&dark .cm-textfield": {
		border: "1px solid #555",
		backgroundColor: "inherit"
	}
}, p3), g3 = {
	childList: !0,
	characterData: !0,
	subtree: !0,
	attributes: !0,
	characterDataOldValue: !0
}, _3 = H.ie && H.ie_version <= 11, v3 = class {
	constructor(e) {
		this.view = e, this.active = !1, this.editContext = null, this.selectionRange = new e1(), this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = e.contentDOM, this.observer = new MutationObserver((t) => {
			for (let e of t) this.queue.push(e);
			(H.ie && H.ie_version <= 11 || H.ios && e.composing) && t.some((e) => e.type == "childList" && e.removedNodes.length || e.type == "characterData" && e.oldValue.length > e.target.nodeValue.length) || H.ios && t.some((e) => e.type == "childList" && Array.prototype.some.call(e.addedNodes, y_)) ? this.flushSoon() : this.flush();
		}), window.EditContext && H.android && e.constructor.EDIT_CONTEXT !== !1 && !(H.chrome && H.chrome_version < 126) && (this.editContext = new x3(e), e.state.facet(y0) && (e.contentDOM.editContext = this.editContext.editContext)), _3 && (this.onCharData = (e) => {
			this.queue.push({
				target: e.target,
				type: "characterData",
				oldValue: e.prevValue
			}), this.flushSoon();
		}), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), this.onScrollEnd = this.onScrollEnd.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), typeof ResizeObserver == "function" && (this.resizeScroll = new ResizeObserver(() => {
			this.view.docView?.lastUpdate < Date.now() - 75 && this.onResize();
		}), this.resizeScroll.observe(e.scrollDOM)), this.addWindowListeners(this.win = e.win), this.start(), typeof IntersectionObserver == "function" && (this.intersection = new IntersectionObserver((e) => {
			this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")));
		}, { threshold: [0, .001] }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((e) => {
			e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"));
		}, {})), this.listenForScroll(), this.readSelectionRange();
	}
	onScrollChanged(e) {
		this.view.inputState.runHandlers("scroll", e), this.intersecting && this.view.measure();
	}
	onScroll(e) {
		this.intersecting && this.flush(this.pendingRecords().length > 0), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(e);
	}
	onScrollEnd(e) {
		H.ios && this.view.inputState.clearContentOffset();
	}
	onResize() {
		this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
			this.resizeTimeout = -1, this.view.requestMeasure();
		}, 50));
	}
	onPrint(e) {
		(e.type != "change" && e.type || e.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout(() => {
			this.view.viewState.printing = !1, this.view.requestMeasure();
		}, 500));
	}
	updateGaps(e) {
		if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
			this.gapIntersection.disconnect();
			for (let t of e) this.gapIntersection.observe(t);
			this.gaps = e;
		}
	}
	onSelectionChange(e) {
		let t = this.selectionChanged;
		if (!this.readSelectionRange() || this.delayedAndroidKey) return;
		let { view: n } = this, r = this.selectionRange;
		if (n.state.facet(y0) ? n.root.activeElement != this.dom : !h_(this.dom, r)) return;
		let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode);
		i && i.isWidget() && i.widget.ignoreEvent(e) ? t || (this.selectionChanged = !1) : (H.ie && H.ie_version <= 11 || H.android && H.chrome) && !n.state.selection.main.empty && r.focusNode && __(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset) ? this.flushSoon() : this.flush(!1);
	}
	readSelectionRange() {
		let { view: e } = this, t = e.dom.isConnected ? p_(e.root) : null;
		if (!t) return !1;
		let n = H.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && function(e, t) {
			if (t.getComposedRanges) {
				let n = t.getComposedRanges(e.root)[0];
				if (n) return b3(e, n);
			}
			let n = null;
			function r(e) {
				e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0];
			}
			return e.contentDOM.addEventListener("beforeinput", r, !0), e.dom.ownerDocument.execCommand("indent"), e.contentDOM.removeEventListener("beforeinput", r, !0), n ? b3(e, n) : null;
		}(this.view, t) || t;
		if (!n || this.selectionRange.eq(n)) return !1;
		let r = h_(this.dom, n);
		return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && function(e, t) {
			let n = t.focusNode, r = t.focusOffset;
			if (!n || t.anchorNode != n || t.anchorOffset != r) return !1;
			for (r = Math.min(r, x_(n));;) if (r) {
				if (!d_(n)) return !1;
				let e = n.childNodes[r - 1];
				e.contentEditable == "false" ? r-- : (n = e, r = x_(n));
			} else if (n == e) return !0;
			else r = v_(n), n = n.parentNode;
		}(this.dom, n) && this.view.updateState == 0 ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), !1) : (this.selectionRange.setRange(n), r && (this.selectionChanged = !0), !0);
	}
	setSelectionRange(e, t) {
		this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = !1;
	}
	clearSelectionRange() {
		this.selectionRange.set(null, 0, null, 0);
	}
	listenForScroll() {
		this.parentCheck = -1;
		let e = 0, t = null;
		for (let n = this.dom; n;) if (d_(n)) !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t ||= this.scrollTargets.slice(0, e), t && t.push(n), n = n.assignedSlot || n.parentNode;
		else if (n.nodeType == 11) n = n.host;
		else break;
		if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
			for (let e of this.scrollTargets) e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd);
			for (let e of this.scrollTargets = t) e.addEventListener("scroll", this.onScroll), e.addEventListener("scrollend", this.onScrollEnd);
		}
	}
	ignore(e) {
		if (!this.active) return e();
		try {
			return this.stop(), e();
		} finally {
			this.start(), this.clear();
		}
	}
	start() {
		this.active ||= (this.observer.observe(this.dom, g3), _3 && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), !0);
	}
	stop() {
		this.active && (this.active = !1, this.observer.disconnect(), _3 && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData));
	}
	clear() {
		this.processRecords(), this.queue.length = 0, this.selectionChanged = !1;
	}
	delayAndroidKey(e, t) {
		if (!this.delayedAndroidKey) {
			let e = () => {
				let e = this.delayedAndroidKey;
				e && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = e.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && e.force && s1(this.dom, e.key, e.keyCode));
			};
			this.flushingAndroidKey = this.view.win.requestAnimationFrame(e);
		}
		this.delayedAndroidKey && e != "Enter" || (this.delayedAndroidKey = {
			key: e,
			keyCode: t,
			force: this.lastChange < Date.now() - 50 || !!this.delayedAndroidKey?.force
		});
	}
	clearDelayedAndroidKey() {
		this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1;
	}
	flushSoon() {
		this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
			this.delayedFlush = -1, this.flush();
		}));
	}
	clearDelayedFlush() {
		this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1);
	}
	forceFlush() {
		this.clearDelayedFlush(), this.flush();
	}
	pendingRecords() {
		for (let e of this.observer.takeRecords()) this.queue.push(e);
		return this.queue;
	}
	processRecords() {
		let e = this.pendingRecords();
		e.length && (this.queue = [], this.view.viewState.setMustMeasure());
		let t = -1, n = -1, r = !1;
		for (let i of e) {
			let e = this.readMutation(i);
			e && (e.typeOver && (r = !0), t == -1 ? {from: t, to: n} = e : (t = Math.min(e.from, t), n = Math.max(e.to, n)));
		}
		return {
			from: t,
			to: n,
			typeOver: r
		};
	}
	readChange() {
		let { from: e, to: t, typeOver: n } = this.processRecords(), r = this.selectionChanged && h_(this.dom, this.selectionRange);
		if (e < 0 && !r) return null;
		e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
		let i = new n2(this.view, e, t, n);
		return this.view.docView.domChanged = { newSel: i.newSel ? i.newSel.main : null }, i;
	}
	flush(e = !0) {
		if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
		e && this.readSelectionRange();
		let t = this.selectionChanged, n = this.readChange();
		if (!n) return this.view.requestMeasure(), !1;
		let r = this.view.state;
		H.android && H.chrome && !n.domChanged && n.newSel && !n.newSel.main.eq(r.selection.main) && (n.newSel.main.from == r.selection.main.from || n.newSel.main.to == r.selection.main.to) && this.view.inputState.scheduleAndroidSelectionEnd();
		let i = r2(this.view, n);
		return this.view.state == r && (n.domChanged || t) && this.view.update([]), i;
	}
	readMutation(e) {
		let t = this.view.docView.tile.nearest(e.target);
		if (!t || t.isWidget()) return null;
		if (t.markDirty(e.type == "attributes"), e.type == "childList") {
			let n = y3(t, e.previousSibling || e.target.previousSibling, -1), r = y3(t, e.nextSibling || e.target.nextSibling, 1);
			return {
				from: n ? t.posAfter(n) : t.posAtStart,
				to: r ? t.posBefore(r) : t.posAtEnd,
				typeOver: !1
			};
		}
		return e.type == "characterData" ? {
			from: t.posAtStart,
			to: t.posAtEnd,
			typeOver: e.target.nodeValue == e.oldValue
		} : null;
	}
	setWindow(e) {
		e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win));
	}
	addWindowListeners(e) {
		e.addEventListener("resize", this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : e.addEventListener("beforeprint", this.onPrint), e.addEventListener("scroll", this.onScroll), e.addEventListener("scrollend", this.onScrollEnd), e.document.addEventListener("selectionchange", this.onSelectionChange);
	}
	removeWindowListeners(e) {
		e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd), e.removeEventListener("resize", this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : e.removeEventListener("beforeprint", this.onPrint), e.document.removeEventListener("selectionchange", this.onSelectionChange);
	}
	update(e) {
		this.editContext && (this.editContext.update(e), e.startState.facet(y0) != e.state.facet(y0) && (e.view.contentDOM.editContext = e.state.facet(y0) ? this.editContext.editContext : null));
	}
	destroy() {
		var e, t, n;
		this.stop(), (e = this.intersection) == null || e.disconnect(), (t = this.gapIntersection) == null || t.disconnect(), (n = this.resizeScroll) == null || n.disconnect();
		for (let e of this.scrollTargets) e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd);
		this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy());
	}
};
function y3(e, t, n) {
	for (; t;) {
		let r = pv.get(t);
		if (r && r.parent == e) return r;
		let i = t.parentNode;
		t = i == e.dom ? n > 0 ? t.nextSibling : t.previousSibling : i;
	}
	return null;
}
function b3(e, t) {
	let n = t.startContainer, r = t.startOffset, i = t.endContainer, a = t.endOffset, o = e.docView.domAtPos(e.state.selection.main.anchor, 1);
	return __(o.node, o.offset, i, a) && ([n, r, i, a] = [
		i,
		a,
		n,
		r
	]), {
		anchorNode: n,
		anchorOffset: r,
		focusNode: i,
		focusOffset: a
	};
}
var x3 = class {
	constructor(e) {
		this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(e.state);
		let t = this.editContext = new window.EditContext({
			text: e.state.doc.sliceString(this.from, this.to),
			selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))),
			selectionEnd: this.toContextPos(e.state.selection.main.head)
		});
		this.handlers.textupdate = (n) => {
			let r = e.state.selection.main, { anchor: i, head: a } = r, o = this.toEditorPos(n.updateRangeStart), s = this.toEditorPos(n.updateRangeEnd);
			e.inputState.composing >= 0 && !this.composing && (this.composing = {
				contextBase: n.updateRangeStart,
				editorBase: o,
				drifted: !1
			});
			let c = s - o > n.text.length;
			o == this.from && i < this.from ? o = i : s == this.to && i > this.to && (s = i);
			let l = a2(e.state.sliceDoc(o, s), n.text, (c ? r.from : r.to) - o, c ? "end" : null);
			if (!l) {
				let t = B.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd));
				o2(t, r) || e.dispatch({
					selection: t,
					userEvent: "select"
				});
				return;
			}
			let u = {
				from: l.from + o,
				to: l.toA + o,
				insert: z.of(n.text.slice(l.from, l.toB).split("\n"))
			};
			if ((H.mac || H.android) && u.from == a - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute("autocorrect") == "off" && (u = {
				from: o,
				to: s,
				insert: z.of([n.text.replace(".", " ")])
			}), this.pendingContextChange = u, !e.state.readOnly) {
				let t = this.to - this.from + (u.to - u.from + u.insert.length);
				i2(e, u, B.single(this.toEditorPos(n.selectionStart, t), this.toEditorPos(n.selectionEnd, t)));
			}
			this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)), u.from < u.to && !u.insert.length && e.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) && this.handlers.compositionend(n);
		}, this.handlers.characterboundsupdate = (n) => {
			let r = [], i = null;
			for (let t = this.toEditorPos(n.rangeStart), a = this.toEditorPos(n.rangeEnd); t < a; t++) {
				let n = e.coordsForChar(t);
				i = n && new DOMRect(n.left, n.top, n.right - n.left, n.bottom - n.top) || i || new DOMRect(), r.push(i);
			}
			t.updateCharacterBounds(n.rangeStart, r);
		}, this.handlers.textformatupdate = (t) => {
			let n = [];
			for (let e of t.getTextFormats()) {
				let t = e.underlineStyle, r = e.underlineThickness;
				if (!/none/i.test(t) && !/none/i.test(r)) {
					let i = this.toEditorPos(e.rangeStart), a = this.toEditorPos(e.rangeEnd);
					if (i < a) {
						let e = `text-decoration: underline ${/^[a-z]/.test(t) ? t + " " : t == "Dashed" ? "dashed " : t == "Squiggle" ? "wavy " : ""}${/thin/i.test(r) ? 1 : 2}px`;
						n.push(i_.mark({ attributes: { style: e } }).range(i, a));
					}
				}
			}
			e.dispatch({ effects: _0.of(i_.set(n)) });
		}, this.handlers.compositionstart = () => {
			e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = !0);
		}, this.handlers.compositionend = () => {
			if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
				let { drifted: t } = this.composing;
				this.composing = null, t && this.reset(e.state);
			}
		};
		for (let e in this.handlers) t.addEventListener(e, this.handlers[e]);
		this.measureReq = { read: (e) => {
			let t = p_(e.root);
			t && t.rangeCount && this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect());
		} };
	}
	applyEdits(e) {
		let t = 0, n = !1, r = this.pendingContextChange;
		return e.changes.iterChanges((i, a, o, s, c) => {
			if (n) return;
			let l = c.length - (a - i);
			if (r && a >= r.to) {
				if (r.from == i && r.to == a && r.insert.eq(c)) {
					r = this.pendingContextChange = null, t += l, this.to += l;
					return;
				}
				r = null, this.revertPending(e.state);
			}
			if (i += t, (a += t) <= this.from) this.from += l, this.to += l;
			else if (i < this.to) {
				if (i < this.from || a > this.to || this.to - this.from + c.length > 3e4) {
					n = !0;
					return;
				}
				this.editContext.updateText(this.toContextPos(i), this.toContextPos(a), c.toString()), this.to += l;
			}
			t += l;
		}), r && !n && this.revertPending(e.state), !n;
	}
	update(e) {
		let t = this.pendingContextChange, n = e.startState.selection.main;
		this.composing && (this.composing.drifted || !e.changes.touchesRange(n.from, n.to) && e.transactions.some((e) => !e.isUserEvent("input.type") && e.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = !0, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(e) || !this.rangeIsValid(e.state) ? (this.pendingContextChange = null, this.reset(e.state)) : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state), (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq);
	}
	resetRange(e) {
		let { head: t } = e.selection.main;
		this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4);
	}
	reset(e) {
		this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e);
	}
	revertPending(e) {
		let t = this.pendingContextChange;
		this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to));
	}
	setSelection(e) {
		let { main: t } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head);
		(this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r);
	}
	rangeIsValid(e) {
		let { head: t } = e.selection.main;
		return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 3e4);
	}
	toEditorPos(e, t = this.to - this.from) {
		e = Math.min(e, t);
		let n = this.composing;
		return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from;
	}
	toContextPos(e) {
		let t = this.composing;
		return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from;
	}
	destroy() {
		for (let e in this.handlers) this.editContext.removeEventListener(e, this.handlers[e]);
	}
}, W = class e {
	get state() {
		return this.viewState.state;
	}
	get viewport() {
		return this.viewState.viewport;
	}
	get visibleRanges() {
		return this.viewState.visibleRanges;
	}
	get inView() {
		return this.viewState.inView;
	}
	get composing() {
		return !!this.inputState && this.inputState.composing > 0;
	}
	get compositionStarted() {
		return !!this.inputState && this.inputState.composing >= 0;
	}
	get root() {
		return this._root;
	}
	get win() {
		return this.dom.ownerDocument.defaultView || window;
	}
	constructor(e = {}) {
		this.plugins = [], this.pluginMap = /* @__PURE__ */ new Map(), this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.clearAnnouncement = -1, this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), e.parent && e.parent.appendChild(this.dom);
		let { dispatch: t } = e;
		this.dispatchTransactions = e.dispatchTransactions || t && ((e) => e.forEach((e) => t(e, this))) || ((e) => this.update(e)), this.dispatch = this.dispatch.bind(this), this._root = e.root || function(e) {
			for (; e;) {
				if (e && (e.nodeType == 9 || e.nodeType == 11 && e.host)) return e;
				e = e.assignedSlot || e.parentNode;
			}
			return null;
		}(e.parent) || document, this.viewState = new e3(this, e.state || ih.create(e)), e.scrollTo && e.scrollTo.is(g0) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(x0).map((e) => new C0(e));
		for (let e of this.plugins) e.update(this);
		this.observer = new v3(this), this.inputState = new s2(this), this.inputState.ensureHandlers(this.plugins), this.docView = new dy(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), document.fonts?.ready && document.fonts.ready.then(() => {
			this.viewState.mustMeasureContent = "refresh", this.requestMeasure();
		});
	}
	dispatch(...e) {
		let t = e.length == 1 && e[0] instanceof xm ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [this.state.update(...e)];
		this.dispatchTransactions(t, this);
	}
	update(t) {
		if (this.updateState != 0) throw Error("Calls to EditorView.update are not allowed while an update is in progress");
		let n = !1, r = !1, i, a = this.state;
		for (let e of t) {
			if (e.startState != a) throw RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
			a = e.state;
		}
		if (this.destroyed) {
			this.viewState.state = a;
			return;
		}
		let o = this.hasFocus, s = 0, c = null;
		t.some((e) => e.annotation(t4)) ? (this.inputState.notifiedFocused = o, s = 1) : o != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = o, (c = n4(a, o)) || (s = 1));
		let l = this.observer.delayedAndroidKey, u = null;
		if (l ? (this.observer.clearDelayedAndroidKey(), u = this.observer.readChange()) : this.observer.delayedFlush > -1 ? (this.observer.clearDelayedFlush(), u = this.observer.readChange()) : this.observer.clear(), (u && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (u = null), a.facet(ih.phrases) != this.state.facet(ih.phrases)) return this.setState(a);
		i = dv.create(this, a, t), i.flags |= s;
		let d = this.viewState.scrollTarget;
		try {
			this.updateState = 2;
			for (let n of t) {
				if (d &&= d.map(n.changes), n.scrollIntoView) {
					let { main: t } = n.state.selection, { x: r, y: i } = this.state.facet(e.cursorScrollMargin);
					d = new h0(t.empty ? t : B.cursor(t.head, t.head > t.anchor ? -1 : 1), "nearest", "nearest", i, r);
				}
				for (let e of n.effects) e.is(g0) && (d = e.value.clip(this.state));
			}
			this.viewState.update(i, d), this.bidiCache = w3.update(this.bidiCache, i.changes), i.empty || (this.updatePlugins(i), this.inputState.update(i)), n = this.docView.update(i), this.state.facet(lv) != this.styleModules && this.mountStyles(), r = this.updateAttrs(), this.showAnnouncements(t), this.docView.updateSelection(n, t.some((e) => e.isUserEvent("select.pointer")));
		} finally {
			this.updateState = 0;
		}
		if (i.startState.facet(c3) != i.state.facet(c3) && this.viewState.setMustMeasure(), (n || r || d || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), n && this.docViewUpdate(), !i.empty) for (let e of this.state.facet(s0)) try {
			e(i);
		} catch (e) {
			v0(this.state, e, "update listener");
		}
		(c || u) && Promise.resolve().then(() => {
			c && this.state == c.startState && this.dispatch(c), u && !r2(this, u) && l.force && s1(this.contentDOM, l.key, l.keyCode);
		});
	}
	setState(e) {
		var t;
		if (this.updateState != 0) throw Error("Calls to EditorView.setState are not allowed while an update is in progress");
		if (this.destroyed) {
			this.viewState.state = e;
			return;
		}
		this.updateState = 2;
		let n = this.hasFocus;
		try {
			for (let e of this.plugins) e.destroy(this);
			this.measureRequests = [], this.viewState = new e3(this, e), this.plugins = e.facet(x0).map((e) => new C0(e)), this.pluginMap.clear();
			for (let e of this.plugins) e.update(this);
			this.docView.destroy(), this.docView = new dy(this), this.inputState.ensureHandlers(this.plugins), (t = this.inputState.mouseSelection) == null || t.destroy(), this.inputState.draggedContent = null, this.mountStyles(), this.updateAttrs(), this.bidiCache = [];
		} finally {
			this.updateState = 0;
		}
		n && this.focus(), this.requestMeasure();
	}
	updatePlugins(e) {
		let t = e.startState.facet(x0), n = e.state.facet(x0);
		if (t != n) {
			let r = [];
			for (let i of n) {
				let n = t.indexOf(i);
				if (n < 0) r.push(new C0(i));
				else {
					let t = this.plugins[n];
					t.mustUpdate = e, r.push(t);
				}
			}
			for (let t of this.plugins) t.mustUpdate != e && t.destroy(this);
			this.plugins = r, this.pluginMap.clear();
		} else for (let t of this.plugins) t.mustUpdate = e;
		for (let e = 0; e < this.plugins.length; e++) this.plugins[e].update(this);
		t != n && this.inputState.ensureHandlers(this.plugins);
	}
	docViewUpdate() {
		for (let e of this.plugins) {
			let t = e.value;
			if (t && t.docViewUpdate) try {
				t.docViewUpdate(this);
			} catch (e) {
				v0(this.state, e, "doc view update listener");
			}
		}
	}
	measure(e = !0) {
		if (this.destroyed) return;
		if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
			this.measureScheduled = -1, this.requestMeasure();
			return;
		}
		this.measureScheduled = 0, e && this.observer.forceFlush();
		let t = null, n = this.viewState.scrollParent, r = this.viewState.getScrollOffset(), { scrollAnchorPos: i, scrollAnchorHeight: a, scaleY: o } = this.viewState;
		Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1), this.viewState.scrollAnchorHeight = -1;
		try {
			for (let e = 0;; e++) {
				if (a < 0) {
					if (c1(n || this.win)) i = -1, a = this.viewState.heightMap.height;
					else {
						let e = this.viewState.scrollAnchorAt(r);
						i = e.from, a = e.top;
					}
					o = this.viewState.scaleY;
				}
				this.updateState = 1;
				let s = this.viewState.measure();
				if (!s && !this.measureRequests.length && this.viewState.scrollTarget == null) break;
				if (e > 5) {
					console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
					break;
				}
				let c = [];
				s & 4 || ([this.measureRequests, c] = [c, this.measureRequests]);
				let l = c.map((e) => {
					try {
						return e.read(this);
					} catch (e) {
						return v0(this.state, e), C3;
					}
				}), u = dv.create(this, this.state, []), d = !1;
				u.flags |= s, t ? t.flags |= s : t = u, this.updateState = 2, u.empty || (this.updatePlugins(u), this.inputState.update(u), this.updateAttrs(), (d = this.docView.update(u)) && this.docViewUpdate());
				for (let e = 0; e < c.length; e++) if (l[e] != C3) try {
					let t = c[e];
					t.write && t.write(l[e], this);
				} catch (e) {
					v0(this.state, e);
				}
				if (d && this.docView.updateSelection(!0), !u.viewportChanged && this.measureRequests.length == 0) {
					if (this.viewState.editorHeight) {
						if (this.viewState.scrollTarget) {
							this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, a = -1;
							continue;
						}
						{
							let e = (i < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(i).top) / this.viewState.scaleY - a / o;
							if ((e > 1 || e < -1) && (n == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
								r += e, H.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100 ? this.inputState.offsetContentBy(e, n) : i < 0 ? n ? n.scrollTop = n.scrollHeight : this.win.scrollTo(0, 1e9) : n ? n.scrollTop += e : this.win.scrollBy(0, e), a = -1;
								continue;
							}
						}
					}
					break;
				}
			}
		} finally {
			this.updateState = 0, this.measureScheduled = -1;
		}
		if (t && !t.empty) for (let e of this.state.facet(s0)) e(t);
	}
	get themeClasses() {
		return u3 + " " + (this.state.facet(l3) ? f3 : d3) + " " + this.state.facet(c3);
	}
	updateAttrs() {
		let e = T3(this, w0, { class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses }), t = {
			spellcheck: "false",
			autocorrect: "off",
			autocapitalize: "off",
			writingsuggestions: "false",
			translate: "no",
			contenteditable: this.state.facet(y0) ? "true" : "false",
			class: "cm-content",
			style: `${H.tabSize}: ${this.state.tabSize}`,
			role: "textbox",
			"aria-multiline": "true"
		};
		this.state.readOnly && (t["aria-readonly"] = "true"), T3(this, T0, t);
		let n = this.observer.ignore(() => {
			let n = e_(this.contentDOM, this.contentAttrs, t), r = e_(this.dom, this.editorAttrs, e);
			return n || r;
		});
		return this.editorAttrs = e, this.contentAttrs = t, n;
	}
	showAnnouncements(t) {
		let n = !0;
		for (let r of t) for (let t of r.effects) if (t.is(e.announce)) {
			n &&= (this.announceDOM.textContent = "", this.win.clearTimeout(this.clearAnnouncement), this.clearAnnouncement = this.win.setTimeout(() => {
				this.announceDOM.textContent = "\xA0";
			}, 200), !1);
			let e = this.announceDOM.appendChild(document.createElement("div"));
			e.textContent = t.value;
		}
	}
	mountStyles() {
		this.styleModules = this.state.facet(lv);
		let t = this.state.facet(e.cspNonce);
		rg.mount(this.root, this.styleModules.concat(h3).reverse(), t ? { nonce: t } : void 0);
	}
	readMeasured() {
		if (this.updateState == 2) throw Error("Reading the editor layout isn't allowed during an update");
		this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1);
	}
	requestMeasure(e) {
		if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
			if (this.measureRequests.indexOf(e) > -1) return;
			if (e.key != null) {
				for (let t = 0; t < this.measureRequests.length; t++) if (this.measureRequests[t].key === e.key) {
					this.measureRequests[t] = e;
					return;
				}
			}
			this.measureRequests.push(e);
		}
	}
	plugin(e) {
		let t = this.pluginMap.get(e);
		return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find((t) => t.plugin == e) || null), t && t.update(this).value;
	}
	get documentTop() {
		return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop;
	}
	get documentPadding() {
		return {
			top: this.viewState.paddingTop,
			bottom: this.viewState.paddingBottom
		};
	}
	get scaleX() {
		return this.viewState.scaleX;
	}
	get scaleY() {
		return this.viewState.scaleY;
	}
	elementAtHeight(e) {
		return this.readMeasured(), this.viewState.elementAtHeight(e);
	}
	lineBlockAtHeight(e) {
		return this.readMeasured(), this.viewState.lineBlockAtHeight(e);
	}
	get viewportLineBlocks() {
		return this.viewState.viewportLines;
	}
	lineBlockAt(e) {
		return this.viewState.lineBlockAt(e);
	}
	get contentHeight() {
		return this.viewState.contentHeight;
	}
	moveByChar(e, t, n) {
		return xy(this, e, vy(this, e, t, n));
	}
	moveByGroup(e, t) {
		return xy(this, e, vy(this, e, t, (t) => function(e, t, n) {
			let r = e.state.charCategorizer(t), i = r(n);
			return (e) => {
				let t = r(e);
				return i == th.Space && (i = t), i == t;
			};
		}(this, e.head, t)));
	}
	visualLineSide(e, t) {
		return t ? B.cursor(e.to, 1) : B.cursor(e.from, -1);
	}
	moveToLineBoundary(e, t, n = !0) {
		return function(e, t, n, r) {
			let i = _y(e, t.head, t.assoc || -1), a = !r || i.type != r_.Text || !(e.lineWrapping || i.widgetLineBreaks) ? null : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head);
			if (a) {
				let t = e.dom.getBoundingClientRect(), r = e.textDirectionAt(i.from), o = e.posAndSideAtCoords({
					x: n == (r == f1.LTR) ? t.right - 1 : t.left + 1,
					y: (a.top + a.bottom) / 2
				});
				if (o) return B.cursor(o.pos, o.assoc);
			}
			return B.cursor(n ? i.to : i.from, n ? 1 : -1);
		}(this, e, t, n);
	}
	moveVertically(e, t, n) {
		return xy(this, e, function(e, t, n, r) {
			let i = t.head, a = n ? 1 : -1;
			if (i == (n ? e.state.doc.length : 0)) return B.cursor(i, t.assoc);
			let o = t.goalColumn, s, c = e.contentDOM.getBoundingClientRect(), l = e.coordsAtPos(i, t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1)), u = e.documentTop;
			if (l) o ??= l.left - c.left, s = a < 0 ? l.top : l.bottom;
			else {
				let t = e.viewState.lineBlockAt(i);
				o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from)), s = (a < 0 ? t.top : t.bottom) + u;
			}
			let d = c.left + o, f = e.viewState.heightOracle.textHeight >> 1, p = r ?? f;
			for (let t = 0;; t += f) {
				let r = s + (p + t) * a, i = Cy(e, {
					x: d,
					y: r
				}, !1, a);
				if (n ? r > c.bottom : r < c.top) return B.cursor(i.pos, i.assoc);
				let l = e.coordsAtPos(i.pos, i.assoc), u = l ? (l.top + l.bottom) / 2 : 0;
				if (!l || (n ? u > s : u < s)) return B.cursor(i.pos, i.assoc, void 0, o);
			}
		}(this, e, t, n));
	}
	domAtPos(e, t = 1) {
		return this.docView.domAtPos(e, t);
	}
	posAtDOM(e, t = 0) {
		return this.docView.posFromDOM(e, t);
	}
	posAtCoords(e, t = !0) {
		this.readMeasured();
		let n = Cy(this, e, t);
		return n && n.pos;
	}
	posAndSideAtCoords(e, t = !0) {
		return this.readMeasured(), Cy(this, e, t);
	}
	coordsAtPos(e, t = 1) {
		this.readMeasured();
		let n = this.state.doc.lineAt(e), r = this.bidiSpans(n), i = r[S1.find(r, e - n.from, -1, t)];
		return n.length && (e == n.from && t < 0 || e == n.to && t > 0) && i.dir != this.textDirectionAt(n.from) && (e == n.to ? (e = n.from + i.from, t = 1) : (e = n.from + i.to, t = -1)), this.docView.coordsAt(e, t, i.dir == f1.RTL);
	}
	coordsForChar(e) {
		return this.readMeasured(), this.docView.coordsForChar(e);
	}
	get defaultCharacterWidth() {
		return this.viewState.heightOracle.charWidth;
	}
	get defaultLineHeight() {
		return this.viewState.heightOracle.lineHeight;
	}
	get textDirection() {
		return this.viewState.defaultTextDirection;
	}
	textDirectionAt(e) {
		return !this.state.facet(f0) || e < this.viewport.from || e > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(e));
	}
	get lineWrapping() {
		return this.viewState.heightOracle.lineWrapping;
	}
	bidiSpans(e) {
		if (e.length > S3) return E1(e.length);
		let t = this.textDirectionAt(e.from), n;
		for (let r of this.bidiCache) if (r.from == e.from && r.dir == t && (r.fresh || C1(r.isolates, n = iv(this, e)))) return r.order;
		n ||= iv(this, e);
		let r = function(e, t, n) {
			if (!e) return [new S1(0, 0, +(t == m1))];
			if (t == p1 && !n.length && !x1.test(e)) return E1(e.length);
			if (n.length) for (; e.length > U.length;) U[U.length] = 256;
			let r = [], i = t == p1 ? 0 : 1;
			return T1(e, i, i, n, 0, e.length, r), r;
		}(e.text, t, n);
		return this.bidiCache.push(new w3(e.from, e.to, t, n, !0, r)), r;
	}
	get hasFocus() {
		return (this.dom.ownerDocument.hasFocus() || H.safari && this.inputState?.lastContextMenu > Date.now() - 3e4) && this.root.activeElement == this.contentDOM;
	}
	focus() {
		this.observer.ignore(() => {
			i1(this.contentDOM), this.docView.updateSelection();
		});
	}
	setRoot(e) {
		this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles());
	}
	destroy() {
		this.root.activeElement == this.contentDOM && this.contentDOM.blur();
		for (let e of this.plugins) e.destroy(this);
		this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.win.clearTimeout(this.clearAnnouncement), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0;
	}
	static scrollIntoView(e, t = {}) {
		return g0.of(new h0(typeof e == "number" ? B.cursor(e) : e, t.y ?? "nearest", t.x ?? "nearest", t.yMargin ?? 5, t.xMargin ?? 5));
	}
	scrollSnapshot() {
		let { scrollTop: e, scrollLeft: t } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e);
		return g0.of(new h0(B.cursor(n.from), "start", "start", n.top - e, t, !0));
	}
	setTabFocusMode(e) {
		e == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof e == "boolean" ? this.inputState.tabFocusMode = e ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e);
	}
	static domEventHandlers(e) {
		return S0.define(() => ({}), { eventHandlers: e });
	}
	static domEventObservers(e) {
		return S0.define(() => ({}), { eventObservers: e });
	}
	static theme(e, t) {
		let n = rg.newName(), r = [c3.of(n), lv.of(m3(`.${n}`, e))];
		return t && t.dark && r.push(l3.of(!0)), r;
	}
	static baseTheme(e) {
		return nm.lowest(lv.of(m3("." + u3, e, p3)));
	}
	static findFromDOM(e) {
		let t = e.querySelector(".cm-content");
		return (t && pv.get(t) || pv.get(e))?.root?.view || null;
	}
};
W.styleModule = lv, W.inputHandler = c0, W.clipboardInputFilter = u0, W.clipboardOutputFilter = d0, W.scrollHandler = m0, W.focusChangeEffect = l0, W.perLineTextDirection = f0, W.exceptionSink = o0, W.updateListener = s0, W.editable = y0, W.mouseSelectionStyle = a0, W.dragMovesSelection = i0, W.clickAddsSelectionRange = r0, W.decorations = E0, W.blockWrappers = ev, W.outerDecorations = tv, W.atomicRanges = nv, W.bidiIsolatedRanges = rv, W.cursorScrollMargin = /*@__PURE__*/ V.define({ combine: (e) => {
	let t = 5, n = 5;
	for (let r of e) typeof r == "number" ? t = n = r : {x: t, y: n} = r;
	return {
		x: t,
		y: n
	};
} }), W.coveredMargins = sv, W.scrollMargins = ov, W.darkTheme = l3, W.cspNonce = /*@__PURE__*/ V.define({ combine: (e) => e.length ? e[0] : "" }), W.contentAttributes = T0, W.editorAttributes = w0, W.lineWrapping = /*@__PURE__*/ W.contentAttributes.of({ class: "cm-lineWrapping" }), W.announce = /*@__PURE__*/ bm.define();
var S3 = 4096, C3 = {}, w3 = class e {
	constructor(e, t, n, r, i, a) {
		this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = i, this.order = a;
	}
	static update(t, n) {
		if (n.empty && !t.some((e) => e.fresh)) return t;
		let r = [], i = t.length ? t[t.length - 1].dir : f1.LTR;
		for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
			let o = t[a];
			o.dir == i && !n.touchesRange(o.from, o.to) && r.push(new e(n.mapPos(o.from, 1), n.mapPos(o.to, -1), o.dir, o.isolates, !1, o.order));
		}
		return r;
	}
};
function T3(e, t, n) {
	for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
		let t = r[i], a = typeof t == "function" ? t(e) : t;
		a && wg(a, n);
	}
	return n;
}
var E3 = H.mac ? "mac" : H.windows ? "win" : H.linux ? "linux" : "key";
function e6(e, t, n) {
	return t.altKey && (e = "Alt-" + e), t.ctrlKey && (e = "Ctrl-" + e), t.metaKey && (e = "Meta-" + e), n !== !1 && t.shiftKey && (e = "Shift-" + e), e;
}
var t6 = /*@__PURE__*/ nm.default(/*@__PURE__*/ W.domEventHandlers({ keydown(e, t) {
	return function(e, t, n, r) {
		s6 = t;
		let i = function(e) {
			var t = !(lg && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || ug && e.shiftKey && e.key && e.key.length == 1 || e.key == "Unidentified") && e.key || (e.shiftKey ? cg : sg)[e.keyCode] || e.key || "Unidentified";
			return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
		}(t), a = (function(e, t) {
			let n = e.charCodeAt(t);
			if (!(n >= 55296 && n < 56320) || e.length == 1) return n;
			let r = e.charCodeAt(1);
			return r >= 56320 && r < 57344 ? (n - 55296 << 10) + (r - 56320) + 65536 : n;
		}(i, 0) < 65536 ? 1 : 2) == i.length && i != " ", o = "", s = !1, c = !1, l = !1;
		i6 && i6.view == n && i6.scope == r && (o = i6.prefix + " ", d2.indexOf(t.keyCode) < 0 && (c = !0, i6 = null));
		let u = /* @__PURE__ */ new Set(), d = (e) => {
			if (e) {
				for (let t of e.run) if (!u.has(t) && (u.add(t), t(n))) return e.stopPropagation && (l = !0), !0;
				e.preventDefault && (e.stopPropagation && (l = !0), c = !0);
			}
			return !1;
		}, f = e[r], p, m;
		return f && (d(f[o + e6(i, t, !a)]) ? s = !0 : a && (t.altKey || t.metaKey || t.ctrlKey) && !(H.windows && t.ctrlKey && t.altKey) && !(H.mac && t.altKey && !(t.ctrlKey || t.metaKey)) && (p = sg[t.keyCode]) && p != i ? (d(f[o + e6(p, t, !0)]) || t.shiftKey && (m = cg[t.keyCode]) != i && m != p && d(f[o + e6(m, t, !1)])) && (s = !0) : a && t.shiftKey && d(f[o + e6(i, t, !0)]) && (s = !0), !s && d(f._any) && (s = !0)), c && (s = !0), s && l && t.stopPropagation(), s6 = null, s;
	}(function(e) {
		let t = e.facet(n6), n = r6.get(t);
		return n || r6.set(t, n = o6(t.reduce((e, t) => e.concat(t), []))), n;
	}(t.state), e, t, "editor");
} })), n6 = /*@__PURE__*/ V.define({ enables: t6 }), r6 = /*@__PURE__*/ new WeakMap(), i6 = null, a6 = 4e3;
function o6(e, t = E3) {
	let n = Object.create(null), r = Object.create(null), i = (e, t) => {
		let n = r[e];
		if (n == null) r[e] = t;
		else if (n != t) throw Error("Key binding " + e + " is used both as a regular binding and as a multi-stroke prefix");
	}, a = (e, r, a, o, s) => {
		let c = n[e] || (n[e] = Object.create(null)), l = r.split(/ (?!$)/).map((e) => function(e, t) {
			let n = e.split(/-(?!$)/), r = n[n.length - 1], i, a, o, s;
			r == "Space" && (r = " ");
			for (let e = 0; e < n.length - 1; ++e) {
				let r = n[e];
				if (/^(cmd|meta|m)$/i.test(r)) s = !0;
				else if (/^a(lt)?$/i.test(r)) i = !0;
				else if (/^(c|ctrl|control)$/i.test(r)) a = !0;
				else if (/^s(hift)?$/i.test(r)) o = !0;
				else if (/^mod$/i.test(r)) t == "mac" ? s = !0 : a = !0;
				else throw Error("Unrecognized modifier name: " + r);
			}
			return i && (r = "Alt-" + r), a && (r = "Ctrl-" + r), s && (r = "Meta-" + r), o && (r = "Shift-" + r), r;
		}(e, t));
		for (let t = 1; t < l.length; t++) {
			let n = l.slice(0, t).join(" ");
			i(n, !0), c[n] || (c[n] = {
				preventDefault: !0,
				stopPropagation: !1,
				run: [(t) => {
					let r = i6 = {
						view: t,
						prefix: n,
						scope: e
					};
					return setTimeout(() => {
						i6 == r && (i6 = null);
					}, a6), !0;
				}]
			});
		}
		let u = l.join(" ");
		i(u, !1);
		let d = c[u] || (c[u] = {
			preventDefault: !1,
			stopPropagation: !1,
			run: (c._any?.run)?.slice() || []
		});
		a && d.run.push(a), o && (d.preventDefault = !0), s && (d.stopPropagation = !0);
	};
	for (let r of e) {
		let e = r.scope ? r.scope.split(" ") : ["editor"];
		if (r.any) for (let t of e) {
			let e = n[t] || (n[t] = Object.create(null));
			e._any ||= {
				preventDefault: !1,
				stopPropagation: !1,
				run: []
			};
			let { any: i } = r;
			for (let t in e) e[t].run.push((e) => i(e, s6));
		}
		let i = r[t] || r.key;
		if (i) for (let t of e) a(t, i, r.run, r.preventDefault, r.stopPropagation), r.shift && a(t, "Shift-" + i, r.shift, r.preventDefault, r.stopPropagation);
	}
	return n;
}
var s6 = null, c6 = class e {
	constructor(e, t, n, r, i) {
		this.className = e, this.left = t, this.top = n, this.width = r, this.height = i;
	}
	draw() {
		let e = document.createElement("div");
		return e.className = this.className, this.adjust(e), e;
	}
	update(e, t) {
		return t.className == this.className && (this.adjust(e), !0);
	}
	adjust(e) {
		e.style.left = this.left + "px", e.style.top = this.top + "px", this.width != null && (e.style.width = this.width + "px"), e.style.height = this.height + "px";
	}
	eq(e) {
		return this.left == e.left && this.top == e.top && this.width == e.width && this.height == e.height && this.className == e.className;
	}
	static forRange(t, n, r) {
		if (r.empty) {
			let i = t.coordsAtPos(r.head, r.assoc || 1);
			if (!i) return [];
			let a = l6(t);
			return [new e(n, i.left - a.left, i.top - a.top, null, i.bottom - i.top)];
		}
		return d6(t, n, r);
	}
};
function l6(e) {
	let t = e.scrollDOM.getBoundingClientRect();
	return {
		left: (e.textDirection == f1.LTR ? t.left : t.right - e.scrollDOM.clientWidth * e.scaleX) - e.scrollDOM.scrollLeft * e.scaleX,
		top: t.top - e.scrollDOM.scrollTop * e.scaleY
	};
}
function u6(e, t, n, r) {
	let i = e.coordsAtPos(t, n * 2);
	if (!i) return r;
	let a = e.dom.getBoundingClientRect(), o = (i.top + i.bottom) / 2, s = e.posAtCoords({
		x: a.left + 1,
		y: o
	}), c = e.posAtCoords({
		x: a.right - 1,
		y: o
	});
	return s == null || c == null ? r : {
		from: Math.max(r.from, Math.min(s, c)),
		to: Math.min(r.to, Math.max(s, c))
	};
}
function d6(e, t, n) {
	if (n.to <= e.viewport.from || n.from >= e.viewport.to) return [];
	let r = Math.max(n.from, e.viewport.from), i = Math.min(n.to, e.viewport.to), a = e.textDirection == f1.LTR, o = e.contentDOM, s = o.getBoundingClientRect(), c = l6(e), l = o.querySelector(".cm-line"), u = l && window.getComputedStyle(l), d = s.left + (u ? parseInt(u.paddingLeft) + Math.min(0, parseInt(u.textIndent)) : 0), f = s.right - (u ? parseInt(u.paddingRight) : 0), p = _y(e, r, 1), m = _y(e, i, -1), h = p.type == r_.Text ? p : null, g = m.type == r_.Text ? m : null;
	if (h && (e.lineWrapping || p.widgetLineBreaks) && (h = u6(e, r, 1, h)), g && (e.lineWrapping || m.widgetLineBreaks) && (g = u6(e, i, -1, g)), h && g && h.from == g.from && h.to == g.to) return v(y(n.from, n.to, h));
	{
		let t = h ? y(n.from, null, h) : b(p, !1), r = g ? y(null, n.to, g) : b(m, !0), i = [];
		return (h || p).to < (g || m).from - (h && g ? 1 : 0) || p.widgetLineBreaks > 1 && t.bottom + e.defaultLineHeight / 2 < r.top ? i.push(_(d, t.bottom, f, r.top)) : t.bottom < r.top && e.elementAtHeight((t.bottom + r.top) / 2).type == r_.Text && (t.bottom = r.top = (t.bottom + r.top) / 2), v(t).concat(i).concat(v(r));
	}
	function _(e, n, r, i) {
		return new c6(t, e - c.left, n - c.top, Math.max(0, r - e), i - n);
	}
	function v({ top: e, bottom: t, horizontal: n }) {
		let r = [];
		for (let i = 0; i < n.length; i += 2) r.push(_(n[i], e, n[i + 1], t));
		return r;
	}
	function y(t, n, r) {
		let i = 1e9, o = -1e9, s = [];
		function c(t, n, c, l, u) {
			let p = e.coordsAtPos(t, t == r.to ? -2 : 2), m = e.coordsAtPos(c, c == r.from ? 2 : -2);
			p && m && (i = Math.min(p.top, m.top, i), o = Math.max(p.bottom, m.bottom, o), u == f1.LTR ? s.push(a && n ? d : p.left, a && l ? f : m.right) : s.push(!a && l ? d : m.left, !a && n ? f : p.right));
		}
		let l = t ?? r.from, u = n ?? r.to;
		for (let r of e.visibleRanges) if (r.to > l && r.from < u) for (let i = Math.max(r.from, l), a = Math.min(r.to, u);;) {
			let r = e.state.doc.lineAt(i);
			for (let o of e.bidiSpans(r)) {
				let e = o.from + r.from, s = o.to + r.from;
				if (e >= a) break;
				s > i && c(Math.max(e, i), t == null && e <= l, Math.min(s, a), n == null && s >= u, o.dir);
			}
			if ((i = r.to + 1) >= a) break;
		}
		return s.length == 0 && c(l, t == null, u, n == null, e.textDirection), {
			top: i,
			bottom: o,
			horizontal: s
		};
	}
	function b(e, t) {
		let n = s.top + (t ? e.top : e.bottom);
		return {
			top: n,
			bottom: n,
			horizontal: []
		};
	}
}
var f6 = class {
	constructor(e, t) {
		this.view = e, this.layer = t, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
			read: this.measure.bind(this),
			write: this.draw.bind(this)
		}, this.dom = e.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), t.above && this.dom.classList.add("cm-layer-above"), t.class && this.dom.classList.add(t.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(e.state), e.requestMeasure(this.measureReq), t.mount && t.mount(this.dom, e);
	}
	update(e) {
		e.startState.facet(p6) != e.state.facet(p6) && this.setOrder(e.state), (this.layer.update(e, this.dom) || e.geometryChanged) && (this.scale(), e.view.requestMeasure(this.measureReq));
	}
	docViewUpdate(e) {
		this.layer.updateOnDocViewUpdate !== !1 && e.requestMeasure(this.measureReq);
	}
	setOrder(e) {
		let t = 0, n = e.facet(p6);
		for (; t < n.length && n[t] != this.layer;) t++;
		this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - t);
	}
	measure() {
		return this.layer.markers(this.view);
	}
	scale() {
		let { scaleX: e, scaleY: t } = this.view;
		(e != this.scaleX || t != this.scaleY) && (this.scaleX = e, this.scaleY = t, this.dom.style.transform = `scale(${1 / e}, ${1 / t})`);
	}
	draw(e) {
		if (e.length != this.drawn.length || e.some((e, t) => !function(e, t) {
			return e.constructor == t.constructor && e.eq(t);
		}(e, this.drawn[t]))) {
			let t = this.dom.firstChild, n = 0;
			for (let r of e) r.update && t && r.constructor && this.drawn[n].constructor && r.update(t, this.drawn[n]) ? (t = t.nextSibling, n++) : this.dom.insertBefore(r.draw(), t);
			for (; t;) {
				let e = t.nextSibling;
				t.remove(), t = e;
			}
			this.drawn = e, H.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none");
		}
	}
	destroy() {
		this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove();
	}
}, p6 = /*@__PURE__*/ V.define();
function m6(e) {
	return [S0.define((t) => new f6(t, e)), p6.of(e)];
}
var h6 = !H.ios, g6 = /*@__PURE__*/ V.define({ combine(e) {
	return ah(e, {
		cursorBlinkRate: 1200,
		drawRangeCursor: !0,
		iosSelectionHandles: !0
	}, {
		cursorBlinkRate: (e, t) => Math.min(e, t),
		drawRangeCursor: (e, t) => e || t
	});
} });
function _6(e = {}) {
	return [
		g6.of(e),
		y6,
		x6,
		C6,
		p0.of(!0)
	];
}
function v6(e) {
	return e.startState.facet(g6) != e.state.facet(g6);
}
var y6 = /*@__PURE__*/ m6({
	above: !0,
	markers(e) {
		let { state: t } = e, n = t.facet(g6), r = [];
		for (let i of t.selection.ranges) {
			let a = i == t.selection.main;
			if (i.empty || n.drawRangeCursor && !(a && H.ios && n.iosSelectionHandles)) {
				let t = a ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary", n = i.empty ? i : B.cursor(i.head, i.assoc);
				for (let i of c6.forRange(e, t, n)) r.push(i);
			}
		}
		return r;
	},
	update(e, t) {
		e.transactions.some((e) => e.selection) && (t.style.animationName = t.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink");
		let n = v6(e);
		return n && b6(e.state, t), e.docChanged || e.selectionSet || n;
	},
	mount(e, t) {
		b6(t.state, e);
	},
	class: "cm-cursorLayer"
});
function b6(e, t) {
	t.style.animationDuration = e.facet(g6).cursorBlinkRate + "ms";
}
var x6 = /*@__PURE__*/ m6({
	above: !1,
	markers(e) {
		let t = [], { main: n, ranges: r } = e.state.selection;
		for (let i of r) if (!i.empty && (h6 || i != n)) for (let n of c6.forRange(e, "cm-selectionBackground", i)) t.push(n);
		if (H.ios && !n.empty && e.state.facet(g6).iosSelectionHandles) {
			for (let r of c6.forRange(e, "cm-selectionHandle cm-selectionHandle-start", B.cursor(n.from, 1))) t.push(r);
			for (let r of c6.forRange(e, "cm-selectionHandle cm-selectionHandle-end", B.cursor(n.to, 1))) t.push(r);
		}
		return t;
	},
	update(e, t) {
		return e.docChanged || e.selectionSet || e.viewportChanged || v6(e);
	},
	class: "cm-selectionLayer"
}), S6 = H.gecko && H.gecko_version == 153 ? "#ffffff01" : "transparent", C6 = /*@__PURE__*/ nm.highest(/*@__PURE__*/ W.theme({
	".cm-line": {
		...h6 ? { "& ::selection, &::selection": { backgroundColor: `${S6} !important` } } : {},
		caretColor: "transparent !important"
	},
	".cm-content": {
		caretColor: "transparent !important",
		"& :focus": {
			caretColor: "initial !important",
			...h6 ? { "&::selection, & ::selection": { backgroundColor: "Highlight !important" } } : {}
		}
	}
}));
/x/.unicode;
var w6 = class extends oh {
	compare(e) {
		return this == e || this.constructor == e.constructor && this.eq(e);
	}
	eq(e) {
		return !1;
	}
	destroy(e) {}
};
w6.prototype.elementClass = "", w6.prototype.toDOM = void 0, w6.prototype.mapMode = cp.TrackBefore, w6.prototype.startSide = w6.prototype.endSide = -1, w6.prototype.point = !0;
var T6 = /*@__PURE__*/ V.define(), E6 = /*@__PURE__*/ V.define(), eb = /*@__PURE__*/ V.define(), tb = /*@__PURE__*/ V.define({ combine: (e) => e.some((e) => e) }), nb = /*@__PURE__*/ S0.fromClass(class {
	constructor(e) {
		this.view = e, this.domAfter = null, this.prevViewport = e.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = e.state.facet(eb).map((t) => new ob(e, t)), this.fixed = !e.state.facet(tb);
		for (let e of this.gutters) e.config.side == "after" ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
		this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), e.scrollDOM.insertBefore(this.dom, e.contentDOM);
	}
	getDOMAfter() {
		return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter;
	}
	update(e) {
		if (this.updateGutters(e)) {
			let t = this.prevViewport, n = e.view.viewport, r = Math.min(t.to, n.to) - Math.max(t.from, n.from);
			this.syncGutters(r < (n.to - n.from) * .8);
		}
		if (e.geometryChanged) {
			let e = this.view.contentHeight / this.view.scaleY + "px";
			this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e);
		}
		this.view.state.facet(tb) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = e.view.viewport;
	}
	syncGutters(e) {
		let t = this.dom.nextSibling;
		e && (this.dom.remove(), this.domAfter && this.domAfter.remove());
		let n = dh.iter(this.view.state.facet(T6), this.view.viewport.from), r = [], i = this.gutters.map((e) => new ab(e, this.view.viewport, -this.view.documentPadding.top));
		for (let e of this.view.viewportLineBlocks) if (r.length && (r = []), Array.isArray(e.type)) {
			let t = !0;
			for (let a of e.type) if (a.type == r_.Text && t) {
				ib(n, r, a.from);
				for (let e of i) e.line(this.view, a, r);
				t = !1;
			} else if (a.widget) for (let e of i) e.widget(this.view, a);
		} else if (e.type == r_.Text) {
			ib(n, r, e.from);
			for (let t of i) t.line(this.view, e, r);
		} else if (e.widget) for (let t of i) t.widget(this.view, e);
		for (let e of i) e.finish();
		e && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter));
	}
	updateGutters(e) {
		let t = e.startState.facet(eb), n = e.state.facet(eb), r = e.docChanged || e.heightChanged || e.viewportChanged || !dh.eq(e.startState.facet(T6), e.state.facet(T6), e.view.viewport.from, e.view.viewport.to);
		if (t == n) for (let t of this.gutters) t.update(e) && (r = !0);
		else {
			r = !0;
			let i = [];
			for (let r of n) {
				let n = t.indexOf(r);
				n < 0 ? i.push(new ob(this.view, r)) : (this.gutters[n].update(e), i.push(this.gutters[n]));
			}
			for (let e of this.gutters) e.dom.remove(), i.indexOf(e) < 0 && e.destroy();
			for (let e of i) e.config.side == "after" ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
			this.gutters = i;
		}
		return r;
	}
	destroy() {
		for (let e of this.gutters) e.destroy();
		this.dom.remove(), this.domAfter && this.domAfter.remove();
	}
}, { provide: (e) => W.coveredMargins.of((t) => {
	let n = t.plugin(e);
	if (!n || n.gutters.length == 0 || !n.fixed) return null;
	let r = n.dom.getBoundingClientRect(), i = n.domAfter?.getBoundingClientRect();
	return t.textDirection == f1.LTR ? {
		left: r.right,
		right: i?.left,
		elt: n.dom
	} : {
		right: r.left,
		left: i?.right,
		elt: n.dom
	};
}) });
function rb(e) {
	return Array.isArray(e) ? e : [e];
}
function ib(e, t, n) {
	for (; e.value && e.from <= n;) e.from == n && t.push(e.value), e.next();
}
var ab = class {
	constructor(e, t, n) {
		this.gutter = e, this.height = n, this.i = 0, this.cursor = dh.iter(e.markers, t.from);
	}
	addElement(e, t, n) {
		let { gutter: r } = this, i = (t.top - this.height) / e.scaleY, a = t.height / e.scaleY;
		if (this.i == r.elements.length) {
			let t = new sb(e, a, i, n);
			r.elements.push(t), r.dom.appendChild(t.dom);
		} else r.elements[this.i].update(e, a, i, n);
		this.height = t.bottom, this.i++;
	}
	line(e, t, n) {
		let r = [];
		ib(this.cursor, r, t.from), n.length && (r = r.concat(n));
		let i = this.gutter.config.lineMarker(e, t, r);
		i && r.unshift(i);
		let a = this.gutter;
		(r.length != 0 || a.config.renderEmptyElements) && this.addElement(e, t, r);
	}
	widget(e, t) {
		let n = this.gutter.config.widgetMarker(e, t.widget, t), r = n ? [n] : null;
		for (let n of e.state.facet(E6)) {
			let i = n(e, t.widget, t);
			i && (r ||= []).push(i);
		}
		r && this.addElement(e, t, r);
	}
	finish() {
		let e = this.gutter;
		for (; e.elements.length > this.i;) {
			let t = e.elements.pop();
			e.dom.removeChild(t.dom), t.destroy();
		}
	}
}, ob = class {
	constructor(e, t) {
		this.view = e, this.config = t, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
		for (let n in t.domEventHandlers) this.dom.addEventListener(n, (r) => {
			let i = r.target, a;
			if (i != this.dom && this.dom.contains(i)) {
				for (; i.parentNode != this.dom;) i = i.parentNode;
				let e = i.getBoundingClientRect();
				a = (e.top + e.bottom) / 2;
			} else a = r.clientY;
			let o = e.lineBlockAtHeight(a - e.documentTop);
			t.domEventHandlers[n](e, o, r) && r.preventDefault();
		});
		this.markers = rb(t.markers(e)), t.initialSpacer && (this.spacer = new sb(e, 0, 0, [t.initialSpacer(e)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none");
	}
	update(e) {
		let t = this.markers;
		if (this.markers = rb(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
			let t = this.config.updateSpacer(this.spacer.markers[0], e);
			t != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [t]);
		}
		let n = e.view.viewport;
		return !dh.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : !1);
	}
	destroy() {
		for (let e of this.elements) e.destroy();
	}
}, sb = class {
	constructor(e, t, n, r) {
		this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(e, t, n, r);
	}
	update(e, t, n, r) {
		this.height != t && (this.height = t, this.dom.style.height = t + "px"), this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + "px" : ""), function(e, t) {
			if (e.length != t.length) return !1;
			for (let n = 0; n < e.length; n++) if (!e[n].compare(t[n])) return !1;
			return !0;
		}(this.markers, r) || this.setMarkers(e, r);
	}
	setMarkers(e, t) {
		let n = "cm-gutterElement", r = this.dom.firstChild;
		for (let i = 0, a = 0;;) {
			let o = a, s = i < t.length ? t[i++] : null, c = !1;
			if (s) {
				let e = s.elementClass;
				e && (n += " " + e);
				for (let e = a; e < this.markers.length; e++) if (this.markers[e].compare(s)) {
					o = e, c = !0;
					break;
				}
			} else o = this.markers.length;
			for (; a < o;) {
				let e = this.markers[a++];
				if (e.toDOM) {
					e.destroy(r);
					let t = r.nextSibling;
					r.remove(), r = t;
				}
			}
			if (!s) break;
			s.toDOM && (c ? r = r.nextSibling : this.dom.insertBefore(s.toDOM(e), r)), c && a++;
		}
		this.dom.className = n, this.markers = t;
	}
	destroy() {
		this.setMarkers(null, []);
	}
}, cb = /*@__PURE__*/ V.define(), lb = /*@__PURE__*/ V.define(), ub = /*@__PURE__*/ V.define({ combine(e) {
	return ah(e, {
		formatNumber: String,
		domEventHandlers: {}
	}, { domEventHandlers(e, t) {
		let n = Object.assign({}, e);
		for (let e in t) {
			let r = n[e], i = t[e];
			n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i;
		}
		return n;
	} });
} }), db = class extends w6 {
	constructor(e) {
		super(), this.number = e;
	}
	eq(e) {
		return this.number == e.number;
	}
	toDOM() {
		return document.createTextNode(this.number);
	}
};
function fb(e, t) {
	return e.state.facet(ub).formatNumber(t, e.state);
}
var pb = /*@__PURE__*/ eb.compute([ub], (e) => ({
	class: "cm-lineNumbers",
	renderEmptyElements: !1,
	markers(e) {
		return e.state.facet(cb);
	},
	lineMarker(e, t, n) {
		return n.some((e) => e.toDOM) ? null : new db(fb(e, e.state.doc.lineAt(t.from).number));
	},
	widgetMarker: (e, t, n) => {
		for (let r of e.state.facet(lb)) {
			let i = r(e, t, n);
			if (i) return i;
		}
		return null;
	},
	lineMarkerChange: (e) => e.startState.facet(ub) != e.state.facet(ub),
	initialSpacer(e) {
		return new db(fb(e, hb(e.state.doc.lines)));
	},
	updateSpacer(e, t) {
		let n = fb(t.view, hb(t.view.state.doc.lines));
		return n == e.number ? e : new db(n);
	},
	domEventHandlers: e.facet(ub).domEventHandlers,
	side: "before"
}));
function mb(e = {}) {
	return [
		ub.of(e),
		[nb],
		pb
	];
}
function hb(e) {
	let t = 9;
	for (; t < e;) t = t * 10 + 9;
	return t;
}
// node_modules/@lezer/common/dist/index.js
var gb = 1024, _b = 0, vb = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
}, G = class {
	constructor(e = {}) {
		this.id = _b++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
			throw Error("This node type doesn't define a deserialize function");
		}), this.combine = e.combine || null;
	}
	add(e) {
		if (this.perNode) throw RangeError("Can't add per-node props to node types");
		return typeof e != "function" && (e = xb.match(e)), (t) => {
			let n = e(t);
			return n === void 0 ? null : [this, n];
		};
	}
};
G.closedBy = new G({ deserialize: (e) => e.split(" ") }), G.openedBy = new G({ deserialize: (e) => e.split(" ") }), G.group = new G({ deserialize: (e) => e.split(" ") }), G.isolate = new G({ deserialize: (e) => {
	if (e && e != "rtl" && e != "ltr" && e != "auto") throw RangeError("Invalid value for isolate: " + e);
	return e || "auto";
} }), G.contextHash = new G({ perNode: !0 }), G.lookAhead = new G({ perNode: !0 }), G.mounted = new G({ perNode: !0 });
var yb = class {
	constructor(e, t, n, r = !1) {
		this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r;
	}
	static get(e) {
		return e && e.props && e.props[G.mounted.id];
	}
}, bb = Object.create(null), xb = class e {
	constructor(e, t, n, r = 0) {
		this.name = e, this.props = t, this.id = n, this.flags = r;
	}
	static define(t) {
		let n = t.props && t.props.length ? Object.create(null) : bb, r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || "", n, t.id, r);
		if (t.props) {
			for (let e of t.props) if (Array.isArray(e) || (e = e(i)), e) {
				if (e[0].perNode) throw RangeError("Can't store a per-node prop on a node type");
				n[e[0].id] = e[1];
			}
		}
		return i;
	}
	prop(e) {
		return this.props[e.id];
	}
	get isTop() {
		return (this.flags & 1) > 0;
	}
	get isSkipped() {
		return (this.flags & 2) > 0;
	}
	get isError() {
		return (this.flags & 4) > 0;
	}
	get isAnonymous() {
		return (this.flags & 8) > 0;
	}
	is(e) {
		if (typeof e == "string") {
			if (this.name == e) return !0;
			let t = this.prop(G.group);
			return t ? t.indexOf(e) > -1 : !1;
		}
		return this.id == e;
	}
	static match(e) {
		let t = Object.create(null);
		for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
		return (e) => {
			for (let n = e.prop(G.group), r = -1; r < (n ? n.length : 0); r++) {
				let i = t[r < 0 ? e.name : n[r]];
				if (i) return i;
			}
		};
	}
};
xb.none = new xb("", Object.create(null), 0, 8);
var Sb = class e {
	constructor(e) {
		this.types = e;
		for (let t = 0; t < e.length; t++) if (e[t].id != t) throw RangeError("Node type ids should correspond to array positions when creating a node set");
	}
	extend(...t) {
		let n = [];
		for (let e of this.types) {
			let r = null;
			for (let n of t) {
				let t = n(e);
				if (t) {
					r ||= Object.assign({}, e.props);
					let n = t[1], i = t[0];
					i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n;
				}
			}
			n.push(r ? new xb(e.name, r, e.id, e.flags) : e);
		}
		return new e(n);
	}
}, Cb = /* @__PURE__ */ new WeakMap(), wb = /* @__PURE__ */ new WeakMap(), K;
{
	let e = K ||= {};
	e[e.ExcludeBuffers = 1] = "ExcludeBuffers", e[e.IncludeAnonymous = 2] = "IncludeAnonymous", e[e.IgnoreMounts = 4] = "IgnoreMounts", e[e.IgnoreOverlays = 8] = "IgnoreOverlays", e[e.EnterBracketed = 16] = "EnterBracketed";
}
var q = class e {
	constructor(e, t, n, r, i) {
		if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
			this.props = Object.create(null);
			for (let [e, t] of i) this.props[typeof e == "number" ? e : e.id] = t;
		}
	}
	toString() {
		let e = yb.get(this);
		if (e && !e.overlay) return e.tree.toString();
		let t = "";
		for (let e of this.children) {
			let n = e.toString();
			n && (t && (t += ","), t += n);
		}
		return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
	}
	cursor(e = 0) {
		return new u8(this.topNode, e);
	}
	cursorAt(e, t = 0, n = 0) {
		let r = new u8(Cb.get(this) || this.topNode);
		return r.moveTo(e, t), Cb.set(this, r._tree), r;
	}
	get topNode() {
		return new r8(this, 0, 0, null);
	}
	resolve(e, t = 0) {
		let n = t8(Cb.get(this) || this.topNode, e, t, !1);
		return Cb.set(this, n), n;
	}
	resolveInner(e, t = 0) {
		let n = t8(wb.get(this) || this.topNode, e, t, !0);
		return wb.set(this, n), n;
	}
	resolveStack(e, t = 0) {
		return function(e, t, n) {
			let r = e.resolveInner(t, n), i = null;
			for (let e = r instanceof r8 ? r : r.context.parent; e; e = e.parent) if (e.index < 0) {
				let a = e.parent;
				(i ||= [r]).push(a.resolve(t, n)), e = a;
			} else {
				let a = yb.get(e.tree);
				if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
					let o = new r8(a.tree, a.overlay[0].from + e.from, -1, e);
					(i ||= [r]).push(t8(o, t, n, !1));
				}
			}
			return i ? c8(i) : r;
		}(this, e, t);
	}
	iterate(e) {
		let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & K.IncludeAnonymous) > 0;
		for (let e = this.cursor(a | K.IncludeAnonymous);;) {
			let a = !1;
			if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
				if (e.firstChild()) continue;
				a = !0;
			}
			for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
				if (!e.parent()) return;
				a = !0;
			}
		}
	}
	prop(e) {
		return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e);
	}
	get propValues() {
		let e = [];
		if (this.props) for (let t in this.props) e.push([+t, this.props[t]]);
		return e;
	}
	balance(t = {}) {
		return this.children.length <= 8 ? this : h8(xb.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(xb.none, t, n, r)));
	}
	static build(e) {
		return f8(e);
	}
};
q.empty = new q(xb.none, [], [], 0);
var Tb = class e {
	constructor(e, t) {
		this.buffer = e, this.index = t;
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	get pos() {
		return this.index;
	}
	next() {
		this.index -= 4;
	}
	fork() {
		return new e(this.buffer, this.index);
	}
}, Eb = class e {
	constructor(e, t, n) {
		this.buffer = e, this.length = t, this.set = n;
	}
	get type() {
		return xb.none;
	}
	toString() {
		let e = [];
		for (let t = 0; t < this.buffer.length;) e.push(this.childString(t)), t = this.buffer[t + 3];
		return e.join(",");
	}
	childString(e) {
		let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name;
		if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e) return i;
		let a = [];
		for (; e < n;) a.push(this.childString(e)), e = this.buffer[e + 3];
		return i + "(" + a.join(",") + ")";
	}
	findChild(e, t, n, r, i) {
		let { buffer: a } = this, o = -1;
		for (let s = e; s != t && !(e8(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
		return o;
	}
	slice(t, n, r) {
		let i = this.buffer, a = new Uint16Array(n - t), o = 0;
		for (let e = t, s = 0; e < n;) {
			a[s++] = i[e++], a[s++] = i[e++] - r;
			let n = a[s++] = i[e++] - r;
			a[s++] = i[e++] - t, o = Math.max(o, n);
		}
		return new e(a, o, this.set);
	}
};
function e8(e, t, n, r) {
	switch (e) {
		case -2: return n < t;
		case -1: return r >= t && n < t;
		case 0: return n < t && r > t;
		case 1: return n <= t && r > t;
		case 2: return r > t;
		case 4: return !0;
	}
}
function t8(e, t, n, r) {
	for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
		let t = !r && e instanceof r8 && e.index < 0 ? null : e.parent;
		if (!t) return e;
		e = t;
	}
	let i = r ? 0 : K.IgnoreOverlays;
	if (r) for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof r8 && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a);
	for (;;) {
		let r = e.enter(t, n, i);
		if (!r) return e;
		e = r;
	}
}
var n8 = class {
	cursor(e = 0) {
		return new u8(this, e);
	}
	getChild(e, t = null, n = null) {
		let r = i8(this, e, t, n);
		return r.length ? r[0] : null;
	}
	getChildren(e, t = null, n = null) {
		return i8(this, e, t, n);
	}
	resolve(e, t = 0) {
		return t8(this, e, t, !1);
	}
	resolveInner(e, t = 0) {
		return t8(this, e, t, !0);
	}
	matchContext(e) {
		return a8(this.parent, e);
	}
	enterUnfinishedNodesBefore(e) {
		let t = this.childBefore(e), n = this;
		for (; t;) {
			let e = t.lastChild;
			if (!e || e.to != t.to) break;
			e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e;
		}
		return n;
	}
	get node() {
		return this;
	}
	get next() {
		return this.parent;
	}
}, r8 = class e extends n8 {
	constructor(e, t, n, r) {
		super(), this._tree = e, this.from = t, this.index = n, this._parent = r;
	}
	get type() {
		return this._tree.type;
	}
	get name() {
		return this._tree.type.name;
	}
	get to() {
		return this.from + this._tree.length;
	}
	nextChild(t, n, r, i, a = 0) {
		for (let o = this;;) {
			for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
				let l = s[t], u = c[t] + o.from, d;
				if (a & K.EnterBracketed && l instanceof q && (d = yb.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || e8(i, r, u, u + l.length)) {
					if (l instanceof Eb) {
						if (a & K.ExcludeBuffers) continue;
						let e = l.findChild(0, l.buffer.length, n, r - u, i);
						if (e > -1) return new s8(new o8(o, l, t, u), null, e);
					} else if (a & K.IncludeAnonymous || !l.type.isAnonymous || d8(l)) {
						let s;
						if (!(a & K.IgnoreMounts) && (s = yb.get(l)) && !s.overlay) return new e(s.tree, u, t, o);
						let c = new e(l, u, t, o);
						return a & K.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
					}
				}
			}
			if (a & K.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, !(o = o._parent))) return null;
		}
	}
	get firstChild() {
		return this.nextChild(0, 1, 0, 4);
	}
	get lastChild() {
		return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
	}
	childAfter(e) {
		return this.nextChild(0, 1, e, 2);
	}
	childBefore(e) {
		return this.nextChild(this._tree.children.length - 1, -1, e, -2);
	}
	prop(e) {
		return this._tree.prop(e);
	}
	enter(t, n, r = 0) {
		let i;
		if (!(r & K.IgnoreOverlays) && (i = yb.get(this._tree)) && i.overlay) {
			let a = t - this.from, o = r & K.EnterBracketed && i.bracketed;
			for (let { from: t, to: r } of i.overlay) if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a)) return new e(i.tree, i.overlay[0].from + this.from, -1, this);
		}
		return this.nextChild(0, 1, t, n, r);
	}
	nextSignificantParent() {
		let e = this;
		for (; e.type.isAnonymous && e._parent;) e = e._parent;
		return e;
	}
	get parent() {
		return this._parent ? this._parent.nextSignificantParent() : null;
	}
	get nextSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
	}
	get prevSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
	}
	get tree() {
		return this._tree;
	}
	toTree() {
		return this._tree;
	}
	toString() {
		return this._tree.toString();
	}
};
function i8(e, t, n, r) {
	let i = e.cursor(), a = [];
	if (!i.firstChild()) return a;
	if (n != null) {
		for (let e = !1; !e;) if (e = i.type.is(n), !i.nextSibling()) return a;
	}
	for (;;) {
		if (r != null && i.type.is(r)) return a;
		if (i.type.is(t) && a.push(i.node), !i.nextSibling()) return r == null ? a : [];
	}
}
function a8(e, t, n = t.length - 1) {
	for (let r = e; n >= 0; r = r.parent) {
		if (!r) return !1;
		if (!r.type.isAnonymous) {
			if (t[n] && t[n] != r.name) return !1;
			n--;
		}
	}
	return !0;
}
var o8 = class {
	constructor(e, t, n, r) {
		this.parent = e, this.buffer = t, this.index = n, this.start = r;
	}
}, s8 = class e extends n8 {
	get name() {
		return this.type.name;
	}
	get from() {
		return this.context.start + this.context.buffer.buffer[this.index + 1];
	}
	get to() {
		return this.context.start + this.context.buffer.buffer[this.index + 2];
	}
	constructor(e, t, n) {
		super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]];
	}
	child(t, n, r) {
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get firstChild() {
		return this.child(1, 0, 4);
	}
	get lastChild() {
		return this.child(-1, 0, 4);
	}
	childAfter(e) {
		return this.child(1, e, 2);
	}
	childBefore(e) {
		return this.child(-1, e, -2);
	}
	prop(e) {
		return this.type.prop(e);
	}
	enter(t, n, r = 0) {
		if (r & K.ExcludeBuffers) return null;
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get parent() {
		return this._parent || this.context.parent.nextSignificantParent();
	}
	externalSibling(e) {
		return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
	}
	get nextSibling() {
		let { buffer: t } = this.context, n = t.buffer[this.index + 3];
		return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1);
	}
	get prevSibling() {
		let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0;
		return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4));
	}
	get tree() {
		return null;
	}
	toTree() {
		let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3];
		if (i > r) {
			let a = n.buffer[this.index + 1];
			e.push(n.slice(r, i, a)), t.push(0);
		}
		return new q(this.type, e, t, this.to - this.from);
	}
	toString() {
		return this.context.buffer.childString(this.index);
	}
};
function c8(e) {
	if (!e.length) return null;
	let t = 0, n = e[0];
	for (let r = 1; r < e.length; r++) {
		let i = e[r];
		(i.from > n.from || i.to < n.to) && (n = i, t = r);
	}
	let r = n instanceof r8 && n.index < 0 ? null : n.parent, i = e.slice();
	return r ? i[t] = r : i.splice(t, 1), new l8(i, n);
}
var l8 = class {
	constructor(e, t) {
		this.heads = e, this.node = t;
	}
	get next() {
		return c8(this.heads);
	}
}, u8 = class {
	get name() {
		return this.type.name;
	}
	constructor(e, t = 0) {
		if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~K.EnterBracketed, e instanceof r8) this.yieldNode(e);
		else {
			this._tree = e.context.parent, this.buffer = e.context;
			for (let t = e._parent; t; t = t._parent) this.stack.unshift(t.index);
			this.bufferNode = e, this.yieldBuf(e.index);
		}
	}
	yieldNode(e) {
		return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1;
	}
	yieldBuf(e, t) {
		this.index = e;
		let { start: n, buffer: r } = this.buffer;
		return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0;
	}
	yield(e) {
		return e ? e instanceof r8 ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1;
	}
	toString() {
		return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
	}
	enterChild(e, t, n) {
		if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode));
		let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n);
		return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i));
	}
	firstChild() {
		return this.enterChild(1, 0, 4);
	}
	lastChild() {
		return this.enterChild(-1, 0, 4);
	}
	childAfter(e) {
		return this.enterChild(1, e, 2);
	}
	childBefore(e) {
		return this.enterChild(-1, e, -2);
	}
	enter(e, t, n = this.mode) {
		return this.buffer ? n & K.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
	}
	parent() {
		if (!this.buffer) return this.yieldNode(this.mode & K.IncludeAnonymous ? this._tree._parent : this._tree.parent);
		if (this.stack.length) return this.yieldBuf(this.stack.pop());
		let e = this.mode & K.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
		return this.buffer = null, this.yieldNode(e);
	}
	sibling(e) {
		if (!this.buffer) return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1;
		let { buffer: t } = this.buffer, n = this.stack.length - 1;
		if (e < 0) {
			let e = n < 0 ? 0 : this.stack[n] + 4;
			if (this.index != e) return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
		} else {
			let e = t.buffer[this.index + 3];
			if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(e);
		}
		return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode));
	}
	nextSibling() {
		return this.sibling(1);
	}
	prevSibling() {
		return this.sibling(-1);
	}
	atLastNode(e) {
		let t, n, { buffer: r } = this;
		if (r) {
			if (e > 0) {
				if (this.index < r.buffer.buffer.length) return !1;
			} else for (let e = 0; e < this.index; e++) if (r.buffer.buffer[e + 3] < this.index) return !1;
			({index: t, parent: n} = r);
		} else ({index: t, _parent: n} = this._tree);
		for (; n; {index: t, _parent: n} = n) if (t > -1) for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
			let e = n._tree.children[r];
			if (this.mode & K.IncludeAnonymous || e instanceof Eb || !e.type.isAnonymous || d8(e)) return !1;
		}
		return !0;
	}
	move(e, t) {
		if (t && this.enterChild(e, 0, 4)) return !0;
		for (;;) {
			if (this.sibling(e)) return !0;
			if (this.atLastNode(e) || !this.parent()) return !1;
		}
	}
	next(e = !0) {
		return this.move(1, e);
	}
	prev(e = !0) {
		return this.move(-1, e);
	}
	moveTo(e, t = 0) {
		for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(););
		for (; this.enterChild(1, e, t););
		return this;
	}
	get node() {
		if (!this.buffer) return this._tree;
		let e = this.bufferNode, t = null, n = 0;
		if (e && e.context == this.buffer) e: for (let r = this.index, i = this.stack.length; i >= 0;) {
			for (let a = e; a; a = a._parent) if (a.index == r) {
				if (r == this.index) return a;
				t = a, n = i + 1;
				break e;
			}
			r = this.stack[--i];
		}
		for (let e = n; e < this.stack.length; e++) t = new s8(this.buffer, t, this.stack[e]);
		return this.bufferNode = new s8(this.buffer, t, this.index);
	}
	get tree() {
		return this.buffer ? null : this._tree._tree;
	}
	iterate(e, t) {
		for (let n = 0;;) {
			let r = !1;
			if (this.type.isAnonymous || e(this) !== !1) {
				if (this.firstChild()) {
					n++;
					continue;
				}
				this.type.isAnonymous || (r = !0);
			}
			for (;;) {
				if (r && t && t(this), r = this.type.isAnonymous, !n) return;
				if (this.nextSibling()) break;
				this.parent(), n--, r = !0;
			}
		}
	}
	matchContext(e) {
		if (!this.buffer) return a8(this.node.parent, e);
		let { buffer: t } = this.buffer, { types: n } = t.set;
		for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
			if (i < 0) return a8(this._tree, e, r);
			let a = n[t.buffer[this.stack[i]]];
			if (!a.isAnonymous) {
				if (e[r] && e[r] != a.name) return !1;
				r--;
			}
		}
		return !0;
	}
};
function d8(e) {
	return e.children.some((e) => e instanceof Eb || !e.type.isAnonymous || d8(e));
}
function f8(e) {
	let { buffer: t, nodeSet: n, maxBufferLength: r = gb, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new Tb(t, t.length) : t, s = n.types, c = 0, l = 0;
	function u(e, t, h, g, _, v) {
		let { id: y, start: b, end: x, size: S } = o;
		if (S < 0) {
			if (o.next(), S == -1) {
				let t = i[y];
				h.push(t), g.push(b - e);
				return;
			}
			if (S == -3) {
				c = y;
				return;
			}
			if (S == -4) {
				l = y;
				return;
			}
			throw RangeError(`Unrecognized record size: ${S}`);
		}
		let C = s[y], w, T, ee = b - e;
		if (x - b <= r && (T = function(e, t) {
			let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = {
				size: 0,
				start: 0,
				skip: 0
			};
			e: for (let r = n.pos - e; n.pos > r;) {
				let e = n.size;
				if (n.id == t && e >= 0) {
					u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next();
					continue;
				}
				let o = n.pos - e;
				if (e < 0 || o < r || n.start < l) break;
				let d = n.id >= a ? 4 : 0, f = n.start;
				for (n.next(); n.pos > o;) {
					if (n.size < 0) {
						if (n.size == -3 || n.size == -4) d += 4;
						else break e;
					} else n.id >= a && (d += 4);
					n.next();
				}
				s = f, i += e, c += d;
			}
			return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0;
		}(o.pos - t, _))) {
			let t = new Uint16Array(T.size - T.skip), r = o.pos - T.size, i = t.length;
			for (; o.pos > r;) i = m(T.start, t, i);
			w = new Eb(t, x - T.start, n), ee = T.start - e;
		} else {
			let e = l, t = c, s = o.pos - S;
			o.next();
			let m = [], h = [], g = y >= a ? y : -1, _ = 0, T = x, ee = e;
			for (; o.pos > s;) g >= 0 && o.id == g && o.size >= 0 ? (o.end <= T - r && (f(m, h, b, _, o.end, T, g, ee, c), _ = m.length, T = o.end, ee = l), o.next()) : v > 2500 ? d(b, s, m, h) : (g >= 0 && o.size == -1 && i[o.id].type == n.types[g] && (_ < m.length && f(m, h, b, _, o.end, T, g, ee, c), _ = m.length + 1, T = o.start, ee = l), u(b, s, m, h, g, v + 1));
			if (g >= 0 && _ > 0 && _ < m.length && f(m, h, b, _, b, T, g, ee, c), m.reverse(), h.reverse(), g > -1 && _ > 0) {
				let e = function(e) {
					return (t, n, r) => {
						let i = 0, a = t.length - 1, o, s;
						if (a >= 0 && (o = t[a]) instanceof q) {
							if (!a && o.type == e && o.length == r) return o;
							(s = o.prop(G.lookAhead)) && (i = n[a] + o.length + s - r);
						}
						let c = 0;
						for (let e = 0; e < t.length; e++) if (t[e] instanceof q) {
							c = t[e].prop(G.contextHash) ?? 0;
							break;
						}
						return p(e, t, n, r, i, c);
					};
				}(C);
				w = h8(C, m, h, 0, m.length, 0, x - b, e, e);
			} else w = p(C, m, h, x - b, e - x, t);
		}
		h.push(w), g.push(ee);
	}
	function d(e, t, i, a) {
		let s = [], c = 0, l = -1;
		for (; o.pos > t;) {
			let { id: e, start: t, end: n, size: i } = o;
			if (i > 4) o.next();
			else if (l > -1 && t < l) break;
			else l < 0 && (l = n - r), s.push(e, t, n), c++, o.next();
		}
		if (c) {
			let t = new Uint16Array(c * 4), r = s[s.length - 2];
			for (let e = s.length - 3, n = 0; e >= 0; e -= 3) t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n;
			i.push(new Eb(t, s[2] - r, n)), a.push(r - e);
		}
	}
	function f(e, t, r, i, a, o, s, c, l) {
		let u = [], d = [];
		for (; e.length > i;) u.push(e.pop()), d.push(t.pop() + r - a);
		e.push(p(n.types[s], u, d, o - a, c - o, l)), t.push(a - r);
	}
	function p(e, t, n, r, i, a, o) {
		if (a) {
			let e = [G.contextHash, a];
			o = o ? [e].concat(o) : [e];
		}
		if (i > 25) {
			let e = [G.lookAhead, i];
			o = o ? [e].concat(o) : [e];
		}
		return new q(e, t, n, r, o);
	}
	function m(e, t, n) {
		let { id: r, start: i, end: s, size: u } = o;
		if (o.next(), u >= 0 && r < a) {
			let a = n;
			if (u > 4) {
				let r = o.pos - (u - 4);
				for (; o.pos > r;) n = m(e, t, n);
			}
			t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r;
		} else u == -3 ? c = r : u == -4 && (l = r);
		return n;
	}
	let h = [], g = [];
	for (; o.pos > 0;) u(e.start || 0, e.bufferStart || 0, h, g, -1, 0);
	let _ = e.length ?? (h.length ? g[0] + h[0].length : 0);
	return new q(s[e.topID], h.reverse(), g.reverse(), _);
}
var p8 = /* @__PURE__ */ new WeakMap();
function m8(e, t) {
	if (!e.isAnonymous || t instanceof Eb || t.type != e) return 1;
	let n = p8.get(t);
	if (n == null) {
		n = 1;
		for (let r of t.children) {
			if (r.type != e || !(r instanceof q)) {
				n = 1;
				break;
			}
			n += m8(e, r);
		}
		p8.set(t, n);
	}
	return n;
}
function h8(e, t, n, r, i, a, o, s, c) {
	let l = 0;
	for (let n = r; n < i; n++) l += m8(e, t[n]);
	let u = Math.ceil(l * 1.5 / 8), d = [], f = [];
	function p(t, n, r, i, o) {
		for (let s = r; s < i;) {
			let r = s, l = n[s], m = m8(e, t[s]);
			for (s++; s < i; s++) {
				let n = m8(e, t[s]);
				if (m + n >= u) break;
				m += n;
			}
			if (s == r + 1) {
				if (m > u) {
					let e = t[r];
					p(e.children, e.positions, 0, e.children.length, n[r] + o);
					continue;
				}
				d.push(t[r]);
			} else {
				let i = n[s - 1] + t[s - 1].length - l;
				d.push(h8(e, t, n, r, s, l, i, null, c));
			}
			f.push(l + o - a);
		}
	}
	return p(t, n, r, i, 0), (s || c)(d, f, o);
}
var g8 = class {
	constructor() {
		this.map = /* @__PURE__ */ new WeakMap();
	}
	setBuffer(e, t, n) {
		let r = this.map.get(e);
		r || this.map.set(e, r = /* @__PURE__ */ new Map()), r.set(t, n);
	}
	getBuffer(e, t) {
		let n = this.map.get(e);
		return n && n.get(t);
	}
	set(e, t) {
		e instanceof s8 ? this.setBuffer(e.context.buffer, e.index, t) : e instanceof r8 && this.map.set(e.tree, t);
	}
	get(e) {
		return e instanceof s8 ? this.getBuffer(e.context.buffer, e.index) : e instanceof r8 ? this.map.get(e.tree) : void 0;
	}
	cursorSet(e, t) {
		e.buffer ? this.setBuffer(e.buffer.buffer, e.index, t) : this.map.set(e.tree, t);
	}
	cursorGet(e) {
		return e.buffer ? this.getBuffer(e.buffer.buffer, e.index) : this.map.get(e.tree);
	}
}, _8 = class e {
	constructor(e, t, n, r, i = !1, a = !1) {
		this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0);
	}
	get openStart() {
		return (this.open & 1) > 0;
	}
	get openEnd() {
		return (this.open & 2) > 0;
	}
	static addTree(t, n = [], r = !1) {
		let i = [new e(0, t.length, t, 0, !1, r)];
		for (let e of n) e.to > t.length && i.push(e);
		return i;
	}
	static applyChanges(t, n, r = 128) {
		if (!n.length) return t;
		let i = [], a = 1, o = t.length ? t[0] : null;
		for (let s = 0, c = 0, l = 0;; s++) {
			let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9;
			if (d - c >= r) for (; o && o.from < d;) {
				let n = o;
				if (c >= n.from || d <= n.to || l) {
					let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l;
					n = t >= r ? null : new e(t, r, n.tree, n.offset + l, n.openStart || s > 0, n.openEnd || !!u);
				}
				if (n && i.push(n), o.to > d) break;
				o = a < t.length ? t[a++] : null;
			}
			if (!u) break;
			c = u.toA, l = u.toA - u.toB;
		}
		return i;
	}
}, v8 = class {
	startParse(e, t, n) {
		return typeof e == "string" && (e = new y8(e)), n = n ? n.length ? n.map((e) => new vb(e.from, e.to)) : [new vb(0, 0)] : [new vb(0, e.length)], this.createParse(e, t || [], n);
	}
	parse(e, t, n) {
		let r = this.startParse(e, t, n);
		for (;;) {
			let e = r.advance();
			if (e) return e;
		}
	}
}, y8 = class {
	constructor(e) {
		this.string = e;
	}
	get length() {
		return this.string.length;
	}
	chunk(e) {
		return this.string.slice(e);
	}
	get lineChunks() {
		return !1;
	}
	read(e, t) {
		return this.string.slice(e, t);
	}
};
function b8(e) {
	return (t, n, r, i) => new E8(t, e, n, r, i);
}
var x8 = class {
	constructor(e, t, n, r, i, a) {
		this.parser = e, this.parse = t, this.overlay = n, this.bracketed = r, this.target = i, this.from = a;
	}
};
function S8(e) {
	if (!e.length || e.some((e) => e.from >= e.to)) throw RangeError("Invalid inner parse ranges given: " + JSON.stringify(e));
}
var C8 = class {
	constructor(e, t, n, r, i, a, o, s) {
		this.parser = e, this.predicate = t, this.mounts = n, this.index = r, this.start = i, this.bracketed = a, this.target = o, this.prev = s, this.depth = 0, this.ranges = [];
	}
}, w8 = new G({ perNode: !0 }), T8 = class {
	constructor(e, t) {
		this.cursor = t, this.overlay = null, this.covered = null, this.fragmentCursor = new ax(e);
	}
}, E8 = class {
	constructor(e, t, n, r, i) {
		this.nest = t, this.input = n, this.fragments = r, this.ranges = i, this.inner = [], this.innerDone = 0, this.baseTree = null, this.scan = null, this.stoppedAt = null, this.baseParse = e;
	}
	advance() {
		if (this.baseParse) {
			let e = this.baseParse.advance();
			if (!e) return null;
			this.baseParse = null, this.baseTree = e, this.scan = new T8(this.fragments, new u8(new r8(e, this.ranges[0].from, 0, null), K.IncludeAnonymous | K.IgnoreMounts));
		}
		if (this.scan) {
			if (!this.scanInner()) return null;
			if (this.scan = null, this.stoppedAt != null) for (let e of this.inner) e.parse.stopAt(this.stoppedAt);
		}
		if (this.innerDone == this.inner.length) {
			let e = this.baseTree;
			return this.stoppedAt != null && (e = new q(e.type, e.children, e.positions, e.length, e.propValues.concat([[w8, this.stoppedAt]]))), e;
		}
		let e = this.inner[this.innerDone], t = e.parse.advance();
		if (t) {
			this.innerDone++;
			let n = Object.assign(Object.create(null), e.target.props);
			n[G.mounted.id] = new yb(t, e.overlay, e.parser, e.bracketed), e.target.props = n;
		}
		return null;
	}
	get parsedPos() {
		if (this.baseParse) return 0;
		let e = this.input.length;
		if (this.scan) {
			e = this.scan.cursor.from;
			for (let t = this.scan.overlay; t; t = t.prev) e = Math.min(e, t.start);
		}
		for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].from < e && (e = Math.min(e, this.inner[t].parse.parsedPos));
		return e;
	}
	stopAt(e) {
		if (this.stoppedAt = e, this.baseParse) this.baseParse.stopAt(e);
		else for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].parse.stopAt(e);
	}
	scanInner() {
		let e = this.scan, { fragmentCursor: t, cursor: n } = e, { overlay: r, covered: i } = e, a = 0;
		e: for (let o, s;;) {
			if (a >= 2e3) return e.overlay = r, e.covered = i, !1;
			a++;
			let c = !0, l;
			if (this.stoppedAt != null && n.from >= this.stoppedAt) c = !1;
			else if (t.hasNode(n)) {
				if (r) {
					let e = r.mounts.find((e) => e.frag.from <= n.from && e.frag.to >= n.to && e.mount.overlay);
					if (e) for (let t of e.mount.overlay) {
						let i = t.from + e.pos, a = t.to + e.pos;
						i >= n.from && a <= n.to && !r.ranges.some((e) => e.from < a && e.to > i) && r.ranges.push({
							from: i,
							to: a
						});
					}
				}
				c = !1;
			} else if (i && (s = ex(i.ranges, n.from, n.to))) c = s != 2;
			else if (!n.type.isAnonymous && (o = this.nest(n, this.input)) && (n.from < n.to || !o.overlay)) {
				n.tree || (nx(n), r && r.depth++, i && i.depth++);
				let e = t.findMounts(n.from, o.parser);
				if (typeof o.overlay == "function") r = new C8(o.parser, o.overlay, e, this.inner.length, n.from, !!o.bracketed, n.tree, r);
				else {
					let t = ox(this.ranges, o.overlay || (n.from < n.to ? [new vb(n.from, n.to)] : []));
					t.length && (S8(t), a += 20), (t.length || !o.overlay) && this.inner.push(new x8(o.parser, t.length ? o.parser.startParse(this.input, cx(e, t), t) : o.parser.startParse(""), o.overlay ? o.overlay.map((e) => new vb(e.from - n.from, e.to - n.from)) : null, !!o.bracketed, n.tree, t.length ? t[0].from : n.from)), o.overlay ? t.length && (i = {
						ranges: t,
						depth: 0,
						prev: i
					}) : c = !1;
				}
			} else if (r && (l = r.predicate(n)) && (l === !0 && (l = new vb(n.from, n.to)), l.from < l.to)) {
				let e = r.ranges.length - 1;
				e >= 0 && r.ranges[e].to == l.from ? r.ranges[e] = {
					from: r.ranges[e].from,
					to: l.to
				} : r.ranges.push(l);
			}
			if (c && n.firstChild()) r && r.depth++, i && i.depth++;
			else for (; !n.nextSibling();) {
				if (!n.parent()) break e;
				if (r && !--r.depth) {
					let e = ox(this.ranges, r.ranges);
					e.length && (S8(e), a += 20, this.inner.splice(r.index, 0, new x8(r.parser, r.parser.startParse(this.input, cx(r.mounts, e), e), r.ranges.map((e) => new vb(e.from - r.start, e.to - r.start)), r.bracketed, r.target, e[0].from))), r = r.prev;
				}
				i && !--i.depth && (i = i.prev);
			}
		}
		return !0;
	}
};
function ex(e, t, n) {
	for (let r of e) {
		if (r.from >= n) break;
		if (r.to > t) return r.from <= t && r.to >= n ? 2 : 1;
	}
	return 0;
}
function tx(e, t, n, r, i, a) {
	if (t < n) {
		let o = e.buffer[t + 1];
		r.push(e.slice(t, n, o)), i.push(o - a);
	}
}
function nx(e) {
	let { node: t } = e, n = [], r = t.context.buffer;
	do
		n.push(e.index), e.parent();
	while (!e.tree);
	let i = e.tree, a = i.children.indexOf(r), o = i.children[a], s = o.buffer, c = [a];
	function l(e, r, i, a, u, d) {
		let f = n[d], p = [], m = [];
		tx(o, e, f, p, m, a);
		let h = s[f + 1], g = s[f + 2];
		c.push(p.length);
		let _ = d ? l(f + 4, s[f + 3], o.set.types[s[f]], h, g - h, d - 1) : t.toTree();
		return p.push(_), m.push(h - a), tx(o, s[f + 3], r, p, m, a), new q(i, p, m, u);
	}
	i.children[a] = l(0, s.length, xb.none, 0, o.length, n.length - 1);
	for (let t of c) {
		let n = e.tree.children[t], r = e.tree.positions[t];
		e.yield(new r8(n, r + e.from, t, e._tree));
	}
}
var rx = class {
	constructor(e, t) {
		this.offset = t, this.done = !1, this.cursor = e.cursor(K.IncludeAnonymous | K.IgnoreMounts | K.ExcludeBuffers);
	}
	moveTo(e) {
		let { cursor: t } = this, n = e - this.offset;
		for (; !this.done && t.from < n;) if (!(t.to >= n && t.enter(n, 1, K.IncludeAnonymous | K.IgnoreMounts | K.IgnoreOverlays | K.ExcludeBuffers))) {
			if (t.to <= n) t.next(!1) || (this.done = !0);
			else break;
		}
	}
	hasNode(e) {
		if (this.moveTo(e.from), !this.done && this.cursor.from + this.offset == e.from && this.cursor.tree) for (let t = this.cursor.tree;;) {
			if (t == e.tree) return !0;
			if (t.children.length && t.positions[0] == 0 && t.children[0] instanceof q) t = t.children[0];
			else break;
		}
		return !1;
	}
};
function ix(e) {
	let t = e.tree.prop(w8);
	return t == null ? e.to : Math.min(e.to, t - e.offset);
}
var ax = class {
	constructor(e) {
		if (this.fragments = e, this.curTo = 0, this.fragI = 0, e.length) {
			let t = this.curFrag = e[0];
			this.curTo = ix(t), this.inner = new rx(t.tree, -t.offset);
		} else this.curFrag = this.inner = null;
	}
	hasNode(e) {
		for (; this.curFrag && e.from >= this.curTo;) this.nextFrag();
		return this.curFrag && this.curFrag.from <= e.from && this.curTo >= e.to && this.inner.hasNode(e);
	}
	nextFrag() {
		if (this.fragI++, this.fragI == this.fragments.length) this.curFrag = this.inner = null;
		else {
			let e = this.curFrag = this.fragments[this.fragI];
			this.curTo = ix(e), this.inner = new rx(e.tree, -e.offset);
		}
	}
	findMounts(e, t) {
		let n = [];
		if (this.inner) {
			this.inner.cursor.moveTo(e, 1);
			for (let e = this.inner.cursor.node; e; e = e.parent) {
				let r = e.tree?.prop(G.mounted);
				if (r && r.parser == t) for (let t = this.fragI; t < this.fragments.length; t++) {
					let i = this.fragments[t];
					if (i.from >= e.to) break;
					i.tree == this.curFrag.tree && n.push({
						frag: i,
						pos: e.from - i.offset,
						mount: r
					});
				}
			}
		}
		return n;
	}
};
function ox(e, t) {
	let n = null, r = t;
	for (let i = 1, a = 0; i < e.length; i++) {
		let o = e[i - 1].to, s = e[i].from;
		for (; a < r.length; a++) {
			let e = r[a];
			if (e.from >= s) break;
			e.to <= o || (n || (r = n = t.slice()), e.from < o ? (n[a] = new vb(e.from, o), e.to > s && n.splice(a + 1, 0, new vb(s, e.to))) : e.to > s ? n[a--] = new vb(s, e.to) : n.splice(a--, 1));
		}
	}
	return r;
}
function sx(e, t, n, r) {
	let i = 0, a = 0, o = !1, s = !1, c = -1e9, l = [];
	for (;;) {
		let u = i == e.length ? 1e9 : o ? e[i].to : e[i].from, d = a == t.length ? 1e9 : s ? t[a].to : t[a].from;
		if (o != s) {
			let e = Math.max(c, n), t = Math.min(u, d, r);
			e < t && l.push(new vb(e, t));
		}
		if ((c = Math.min(u, d)) == 1e9) break;
		u == c && (o ? (o = !1, i++) : o = !0), d == c && (s ? (s = !1, a++) : s = !0);
	}
	return l;
}
function cx(e, t) {
	let n = [];
	for (let { pos: r, mount: i, frag: a } of e) {
		let e = r + (i.overlay ? i.overlay[0].from : 0), o = e + i.tree.length, s = Math.max(a.from, e), c = Math.min(a.to, o);
		if (i.overlay) {
			let o = sx(t, i.overlay.map((e) => new vb(e.from + r, e.to + r)), s, c);
			for (let t = 0, r = s;; t++) {
				let s = t == o.length, l = s ? c : o[t].from;
				if (l > r && n.push(new _8(r, l, i.tree, -e, a.from >= r || a.openStart, a.to <= l || a.openEnd)), s) break;
				r = o[t].to;
			}
		} else n.push(new _8(s, c, i.tree, -e, a.from >= e || a.openStart, a.to <= o || a.openEnd));
	}
	return n;
}
// node_modules/@lezer/highlight/dist/index.js
var lx = 0, ux = class e {
	constructor(e, t, n, r) {
		this.name = e, this.set = t, this.base = n, this.modified = r, this.id = lx++;
	}
	toString() {
		let { name: e } = this;
		for (let t of this.modified) t.name && (e = `${t.name}(${e})`);
		return e;
	}
	static define(t, n) {
		let r = typeof t == "string" ? t : "?";
		if (t instanceof e && (n = t), n?.base) throw Error("Can not derive from a modified tag");
		let i = new e(r, [], null, []);
		if (i.set.push(i), n) for (let e of n.set) i.set.push(e);
		return i;
	}
	static defineModifier(e) {
		let t = new fx(e);
		return (e) => e.modified.indexOf(t) > -1 ? e : fx.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id));
	}
}, dx = 0, fx = class e {
	constructor(e) {
		this.name = e, this.instances = [], this.id = dx++;
	}
	static get(t, n) {
		if (!n.length) return t;
		let r = n[0].instances.find((e) => e.base == t && function(e, t) {
			return e.length == t.length && e.every((e, n) => e == t[n]);
		}(n, e.modified));
		if (r) return r;
		let i = [], a = new ux(t.name, i, t, n);
		for (let e of n) e.instances.push(a);
		let o = function(e) {
			let t = [[]];
			for (let n = 0; n < e.length; n++) for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]));
			return t.sort((e, t) => t.length - e.length);
		}(n);
		for (let n of t.set) if (!n.modified.length) for (let t of o) i.push(e.get(n, t));
		return a;
	}
};
function px(e) {
	let t = Object.create(null);
	for (let n in e) {
		let r = e[n];
		Array.isArray(r) || (r = [r]);
		for (let e of n.split(" ")) if (e) {
			let n = [], i = 2, a = e;
			for (let t = 0;;) {
				if (a == "..." && t > 0 && t + 3 == e.length) {
					i = 1;
					break;
				}
				let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a);
				if (!r) throw RangeError("Invalid path: " + e);
				if (n.push(r[0] == "*" ? "" : r[0][0] == "\"" ? JSON.parse(r[0]) : r[0]), (t += r[0].length) == e.length) break;
				let o = e[t++];
				if (t == e.length && o == "!") {
					i = 0;
					break;
				}
				if (o != "/") throw RangeError("Invalid path: " + e);
				a = e.slice(t);
			}
			let o = n.length - 1, s = n[o];
			if (!s) throw RangeError("Invalid path: " + e);
			t[s] = new hx(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
		}
	}
	return mx.add(t);
}
var mx = new G({ combine(e, t) {
	let n, r, i;
	for (; e || t;) {
		if (!e || t && e.depth <= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context) continue;
		let a = new hx(i.tags, i.mode, i.context);
		n ? n.next = a : r = a, n = a;
	}
	return r;
} }), hx = class {
	constructor(e, t, n, r) {
		this.tags = e, this.mode = t, this.context = n, this.next = r;
	}
	get opaque() {
		return this.mode == 0;
	}
	get inherit() {
		return this.mode == 1;
	}
	sort(e) {
		return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e);
	}
	get depth() {
		return this.context ? this.context.length : 0;
	}
};
hx.empty = new hx([], 2, null);
function gx(e, t) {
	let n = Object.create(null);
	for (let t of e) if (!Array.isArray(t.tag)) n[t.tag.id] = t.class;
	else for (let e of t.tag) n[e.id] = t.class;
	let { scope: r, all: i = null } = t || {};
	return {
		style: (e) => {
			let t = i;
			for (let r of e) for (let e of r.set) {
				let r = n[e.id];
				if (r) {
					t = t ? t + " " + r : r;
					break;
				}
			}
			return t;
		},
		scope: r
	};
}
function _x(e, t, n, r = 0, i = e.length) {
	let a = new vx(r, Array.isArray(t) ? t : [t], n);
	a.highlightRange(e.cursor(), r, i, "", a.highlighters), a.flush(i);
}
var vx = class {
	constructor(e, t, n) {
		this.at = e, this.highlighters = t, this.span = n, this.class = "";
	}
	startSpan(e, t) {
		t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t);
	}
	flush(e) {
		e > this.at && this.class && this.span(this.at, e, this.class);
	}
	highlightRange(e, t, n, r, i) {
		let { type: a, from: o, to: s } = e;
		if (o >= n || s <= t) return;
		a.isTop && (i = this.highlighters.filter((e) => !e.scope || e.scope(a)));
		let c = r, l = function(e) {
			let t = e.type.prop(mx);
			for (; t && t.context && !e.matchContext(t.context);) t = t.next;
			return t || null;
		}(e) || hx.empty, u = function(e, t) {
			let n = null;
			for (let r of e) {
				let e = r.style(t);
				e && (n = n ? n + " " + e : e);
			}
			return n;
		}(i, l.tags);
		if (u && (c && (c += " "), c += u, l.mode == 1 && (r += (r ? " " : "") + u)), this.startSpan(Math.max(t, o), c), l.opaque) return;
		let d = e.tree && e.tree.prop(G.mounted);
		if (d && d.overlay) {
			let a = e.node.enter(d.overlay[0].from + o, 1), l = this.highlighters.filter((e) => !e.scope || e.scope(d.tree.type)), u = e.firstChild();
			for (let f = 0, p = o;; f++) {
				let m = f < d.overlay.length ? d.overlay[f] : null, h = m ? m.from + o : s, g = Math.max(t, p), _ = Math.min(n, h);
				if (g < _ && u) for (; e.from < _ && (this.highlightRange(e, g, _, r, i), this.startSpan(Math.min(_, e.to), c), !(e.to >= h || !e.nextSibling())););
				if (!m || h > n) break;
				(p = m.to + o) > t && (this.highlightRange(a.cursor(), Math.max(t, m.from + o), Math.min(n, p), "", l), this.startSpan(Math.min(n, p), c));
			}
			u && e.parent();
		} else if (e.firstChild()) {
			d && (r = "");
			do
				if (!(e.to <= t)) {
					if (e.from >= n) break;
					this.highlightRange(e, t, n, r, i), this.startSpan(Math.min(n, e.to), c);
				}
			while (e.nextSibling());
			e.parent();
		}
	}
}, J = ux.define, yx = J(), bx = J(), xx = J(bx), Sx = J(bx), Cx = J(), wx = J(Cx), Tx = J(Cx), Ex = J(), e5 = J(Ex), t5 = J(), n5 = J(), r5 = J(), i5 = J(r5), a5 = J(), Y = {
	comment: yx,
	lineComment: J(yx),
	blockComment: J(yx),
	docComment: J(yx),
	name: bx,
	variableName: J(bx),
	typeName: xx,
	tagName: J(xx),
	propertyName: Sx,
	attributeName: J(Sx),
	className: J(bx),
	labelName: J(bx),
	namespace: J(bx),
	macroName: J(bx),
	literal: Cx,
	string: wx,
	docString: J(wx),
	character: J(wx),
	attributeValue: J(wx),
	number: Tx,
	integer: J(Tx),
	float: J(Tx),
	bool: J(Cx),
	regexp: J(Cx),
	escape: J(Cx),
	color: J(Cx),
	url: J(Cx),
	keyword: t5,
	self: J(t5),
	null: J(t5),
	atom: J(t5),
	unit: J(t5),
	modifier: J(t5),
	operatorKeyword: J(t5),
	controlKeyword: J(t5),
	definitionKeyword: J(t5),
	moduleKeyword: J(t5),
	operator: n5,
	derefOperator: J(n5),
	arithmeticOperator: J(n5),
	logicOperator: J(n5),
	bitwiseOperator: J(n5),
	compareOperator: J(n5),
	updateOperator: J(n5),
	definitionOperator: J(n5),
	typeOperator: J(n5),
	controlOperator: J(n5),
	punctuation: r5,
	separator: J(r5),
	bracket: i5,
	angleBracket: J(i5),
	squareBracket: J(i5),
	paren: J(i5),
	brace: J(i5),
	content: Ex,
	heading: e5,
	heading1: J(e5),
	heading2: J(e5),
	heading3: J(e5),
	heading4: J(e5),
	heading5: J(e5),
	heading6: J(e5),
	contentSeparator: J(Ex),
	list: J(Ex),
	quote: J(Ex),
	emphasis: J(Ex),
	strong: J(Ex),
	link: J(Ex),
	monospace: J(Ex),
	strikethrough: J(Ex),
	inserted: J(),
	deleted: J(),
	changed: J(),
	invalid: J(),
	meta: a5,
	documentMeta: J(a5),
	annotation: J(a5),
	processingInstruction: J(a5),
	definition: ux.defineModifier("definition"),
	constant: ux.defineModifier("constant"),
	function: ux.defineModifier("function"),
	standard: ux.defineModifier("standard"),
	local: ux.defineModifier("local"),
	special: ux.defineModifier("special")
};
for (let e in Y) {
	let t = Y[e];
	t instanceof ux && (t.name = e);
}
gx([
	{
		tag: Y.link,
		class: "tok-link"
	},
	{
		tag: Y.heading,
		class: "tok-heading"
	},
	{
		tag: Y.emphasis,
		class: "tok-emphasis"
	},
	{
		tag: Y.strong,
		class: "tok-strong"
	},
	{
		tag: Y.keyword,
		class: "tok-keyword"
	},
	{
		tag: Y.atom,
		class: "tok-atom"
	},
	{
		tag: Y.bool,
		class: "tok-bool"
	},
	{
		tag: Y.url,
		class: "tok-url"
	},
	{
		tag: Y.labelName,
		class: "tok-labelName"
	},
	{
		tag: Y.inserted,
		class: "tok-inserted"
	},
	{
		tag: Y.deleted,
		class: "tok-deleted"
	},
	{
		tag: Y.literal,
		class: "tok-literal"
	},
	{
		tag: Y.string,
		class: "tok-string"
	},
	{
		tag: Y.number,
		class: "tok-number"
	},
	{
		tag: [
			Y.regexp,
			Y.escape,
			Y.special(Y.string)
		],
		class: "tok-string2"
	},
	{
		tag: Y.variableName,
		class: "tok-variableName"
	},
	{
		tag: Y.local(Y.variableName),
		class: "tok-variableName tok-local"
	},
	{
		tag: Y.definition(Y.variableName),
		class: "tok-variableName tok-definition"
	},
	{
		tag: Y.special(Y.variableName),
		class: "tok-variableName2"
	},
	{
		tag: Y.definition(Y.propertyName),
		class: "tok-propertyName tok-definition"
	},
	{
		tag: Y.typeName,
		class: "tok-typeName"
	},
	{
		tag: Y.namespace,
		class: "tok-namespace"
	},
	{
		tag: Y.className,
		class: "tok-className"
	},
	{
		tag: Y.macroName,
		class: "tok-macroName"
	},
	{
		tag: Y.propertyName,
		class: "tok-propertyName"
	},
	{
		tag: Y.operator,
		class: "tok-operator"
	},
	{
		tag: Y.comment,
		class: "tok-comment"
	},
	{
		tag: Y.meta,
		class: "tok-meta"
	},
	{
		tag: Y.invalid,
		class: "tok-invalid"
	},
	{
		tag: Y.punctuation,
		class: "tok-punctuation"
	}
]);
// node_modules/@codemirror/streamparser/dist/index.js
function o5(e, t, n, r = 0, i = 0) {
	t == null && (t = e.search(/[^\s\u00a0]/)) == -1 && (t = e.length);
	let a = i;
	for (let i = r; i < t; i++) e.charCodeAt(i) == 9 ? a += n - a % n : a++;
	return a;
}
var s5 = class {
	constructor(e, t, n, r) {
		this.string = e, this.tabSize = t, this.indentUnit = n, this.overrideIndent = r, this.pos = 0, this.start = 0, this.lastColumnPos = 0, this.lastColumnValue = 0;
	}
	eol() {
		return this.pos >= this.string.length;
	}
	sol() {
		return this.pos == 0;
	}
	peek() {
		return this.string.charAt(this.pos) || void 0;
	}
	next() {
		if (this.pos < this.string.length) return this.string.charAt(this.pos++);
	}
	eat(e) {
		let t = this.string.charAt(this.pos);
		if (typeof e == "string" ? t == e : t && (e instanceof RegExp ? e.test(t) : e(t))) return ++this.pos, t;
	}
	eatWhile(e) {
		let t = this.pos;
		for (; this.eat(e););
		return this.pos > t;
	}
	eatSpace() {
		let e = this.pos;
		for (; /[\s\u00a0]/.test(this.string.charAt(this.pos));) ++this.pos;
		return this.pos > e;
	}
	skipToEnd() {
		this.pos = this.string.length;
	}
	skipTo(e) {
		let t = this.string.indexOf(e, this.pos);
		if (t > -1) return this.pos = t, !0;
	}
	backUp(e) {
		this.pos -= e;
	}
	column() {
		return this.lastColumnPos < this.start && (this.lastColumnValue = o5(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue), this.lastColumnPos = this.start), this.lastColumnValue;
	}
	indentation() {
		return this.overrideIndent ?? o5(this.string, null, this.tabSize);
	}
	match(e, t, n) {
		if (typeof e == "string") {
			let r = (e) => n ? e.toLowerCase() : e;
			return r(this.string.substr(this.pos, e.length)) == r(e) ? (t !== !1 && (this.pos += e.length), !0) : null;
		}
		{
			let n = this.string.slice(this.pos).match(e);
			return n && n.index > 0 ? null : (n && t !== !1 && (this.pos += n[0].length), n);
		}
	}
	current() {
		return this.string.slice(this.start, this.pos);
	}
}, c5 = /*@__PURE__*/ new G();
function l5(e) {
	return V.define({ combine: e ? (t) => t.concat(e) : void 0 });
}
var u5 = /*@__PURE__*/ new G(), d5 = class {
	constructor(e, t, n = [], r = "") {
		this.data = e, this.name = r, ih.prototype.hasOwnProperty("tree") || Object.defineProperty(ih.prototype, "tree", { get() {
			return m5(this);
		} }), this.parser = t, this.extension = [C5.of(this), ih.languageData.of((e, t, n) => {
			let r = f5(e, t, n), i = r.type.prop(c5);
			if (!i) return [];
			let a = e.facet(i), o = r.type.prop(u5);
			if (o) {
				let i = r.resolve(t - r.from, n);
				for (let t of o) if (t.test(i, e)) {
					let n = e.facet(t.facet);
					return t.type == "replace" ? n : n.concat(a);
				}
			}
			return a;
		})].concat(n);
	}
	isActiveAt(e, t, n = -1) {
		return f5(e, t, n).type.prop(c5) == this.data;
	}
	findRegions(e) {
		let t = e.facet(C5);
		if (t?.data == this.data) return [{
			from: 0,
			to: e.doc.length
		}];
		if (!t || !t.allowsNesting) return [];
		let n = [], r = (e, t) => {
			if (e.prop(c5) == this.data) {
				n.push({
					from: t,
					to: t + e.length
				});
				return;
			}
			let i = e.prop(G.mounted);
			if (i) {
				if (i.tree.prop(c5) == this.data) {
					if (i.overlay) for (let e of i.overlay) n.push({
						from: e.from + t,
						to: e.to + t
					});
					else n.push({
						from: t,
						to: t + e.length
					});
					return;
				}
				if (i.overlay) {
					let e = n.length;
					if (r(i.tree, i.overlay[0].from + t), n.length > e) return;
				}
			}
			for (let n = 0; n < e.children.length; n++) {
				let i = e.children[n];
				i instanceof q && r(i, e.positions[n] + t);
			}
		};
		return r(m5(e), 0), n;
	}
	get allowsNesting() {
		return !0;
	}
};
d5.setState = /*@__PURE__*/ bm.define();
function f5(e, t, n) {
	let r = e.facet(C5), i = m5(e).topNode;
	if (!r || r.allowsNesting) for (let e = i; e; e = e.enter(t, n, K.ExcludeBuffers | K.EnterBracketed)) e.type.isTop && (i = e);
	return i;
}
var p5 = class e extends d5 {
	constructor(e, t, n) {
		super(e, t, [], n), this.parser = t;
	}
	static define(t) {
		let n = l5(t.languageData);
		return new e(n, t.parser.configure({ props: [c5.add((e) => e.isTop ? n : void 0)] }), t.name);
	}
	configure(t, n) {
		return new e(this.data, this.parser.configure(t), n || this.name);
	}
	get allowsNesting() {
		return this.parser.hasWrappers();
	}
};
function m5(e) {
	let t = e.field(d5.state, !1);
	return t ? t.tree : q.empty;
}
var h5 = class {
	constructor(e) {
		this.doc = e, this.cursorPos = 0, this.string = "", this.cursor = e.iter();
	}
	get length() {
		return this.doc.length;
	}
	syncTo(e) {
		return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length;
	}
	chunk(e) {
		return this.syncTo(e), this.string;
	}
	get lineChunks() {
		return !0;
	}
	read(e, t) {
		let n = this.cursorPos - this.string.length;
		return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n);
	}
}, g5 = null, _5 = class e {
	constructor(e, t, n = [], r, i, a, o, s) {
		this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = [];
	}
	static create(t, n, r) {
		return new e(t, n, [], q.empty, 0, r, [], null);
	}
	startParse() {
		return this.parser.startParse(new h5(this.state.doc), this.fragments);
	}
	work(e, t) {
		return t != null && t >= this.state.doc.length && (t = void 0), this.tree != q.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
			if (typeof e == "number") {
				let t = Date.now() + e;
				e = () => Date.now() > t;
			}
			for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
				let n = this.parse.advance();
				if (n) {
					if (this.fragments = this.withoutTempSkipped(_8.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
					else return !0;
				}
				if (e()) return !1;
			}
		});
	}
	takeTree() {
		let e, t;
		this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => {
			for (; !(t = this.parse.advance()););
		}), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(_8.addTree(this.tree, this.fragments, !0)), this.parse = null);
	}
	withContext(e) {
		let t = g5;
		g5 = this;
		try {
			return e();
		} finally {
			g5 = t;
		}
	}
	withoutTempSkipped(e) {
		for (let t; t = this.tempSkipped.pop();) e = v5(e, t.from, t.to);
		return e;
	}
	changes(t, n) {
		let { fragments: r, tree: i, treeLen: a, viewport: o, skipped: s } = this;
		if (this.takeTree(), !t.empty) {
			let e = [];
			if (t.iterChangedRanges((t, n, r, i) => e.push({
				fromA: t,
				toA: n,
				fromB: r,
				toB: i
			})), r = _8.applyChanges(r, e), i = q.empty, a = 0, o = {
				from: t.mapPos(o.from, -1),
				to: t.mapPos(o.to, 1)
			}, this.skipped.length) {
				s = [];
				for (let e of this.skipped) {
					let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
					n < r && s.push({
						from: n,
						to: r
					});
				}
			}
		}
		return new e(this.parser, n, r, i, a, o, s, this.scheduleOn);
	}
	updateViewport(e) {
		if (this.viewport.from == e.from && this.viewport.to == e.to) return !1;
		this.viewport = e;
		let t = this.skipped.length;
		for (let t = 0; t < this.skipped.length; t++) {
			let { from: n, to: r } = this.skipped[t];
			n < e.to && r > e.from && (this.fragments = v5(this.fragments, n, r), this.skipped.splice(t--, 1));
		}
		return this.skipped.length >= t ? !1 : (this.reset(), !0);
	}
	reset() {
		this.parse &&= (this.takeTree(), null);
	}
	skipUntilInView(e, t) {
		this.skipped.push({
			from: e,
			to: t
		});
	}
	static getSkippingParser(e) {
		return new class extends v8 {
			createParse(t, n, r) {
				let i = r[0].from, a = r[r.length - 1].to;
				return {
					parsedPos: i,
					advance() {
						let t = g5;
						if (t) {
							for (let e of r) t.tempSkipped.push(e);
							e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e);
						}
						return this.parsedPos = a, new q(xb.none, [], [], a - i);
					},
					stoppedAt: null,
					stopAt() {}
				};
			}
		}();
	}
	isDone(e) {
		e = Math.min(e, this.state.doc.length);
		let t = this.fragments;
		return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e;
	}
	static get() {
		return g5;
	}
};
function v5(e, t, n) {
	return _8.applyChanges(e, [{
		fromA: t,
		toA: n,
		fromB: t,
		toB: n
	}]);
}
var y5 = class e {
	constructor(e) {
		this.context = e, this.tree = e.tree;
	}
	apply(t) {
		if (!t.docChanged && this.tree == this.context.tree) return this;
		let n = this.context.changes(t.changes, t.state), r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to);
		return n.work(20, r) || n.takeTree(), new e(n);
	}
	static init(t) {
		let n = Math.min(3e3, t.doc.length), r = _5.create(t.facet(C5).parser, t, {
			from: 0,
			to: n
		});
		return r.work(20, n) || r.takeTree(), new e(r);
	}
};
d5.state = /*@__PURE__*/ Ep.define({
	create: y5.init,
	update(e, t) {
		for (let e of t.effects) if (e.is(d5.setState)) return e.value;
		return t.startState.facet(C5) == t.state.facet(C5) ? e.apply(t) : y5.init(t.state);
	}
});
var b5 = (e) => {
	let t = setTimeout(() => e(), 500);
	return () => clearTimeout(t);
};
typeof requestIdleCallback < "u" && (b5 = (e) => {
	let t = -1, n = setTimeout(() => {
		t = requestIdleCallback(e, { timeout: 400 });
	}, 100);
	return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t);
});
var x5 = typeof navigator < "u" && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null, S5 = /*@__PURE__*/ S0.fromClass(class {
	constructor(e) {
		this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
	}
	update(e) {
		let t = this.view.state.field(d5.state).context;
		(t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t);
	}
	scheduleWork() {
		if (this.working) return;
		let { state: e } = this.view, t = e.field(d5.state);
		t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = b5(this.work));
	}
	work(e) {
		this.working = null;
		let t = Date.now();
		if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
		let { state: n, viewport: { to: r } } = this.view, i = n.field(d5.state);
		if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
		let a = Date.now() + Math.min(this.chunkBudget, 100, e && !x5 ? Math.max(25, e.timeRemaining() - 5) : 1e9), o = i.context.treeLen < r && n.doc.length > r + 1e3, s = i.context.work(() => x5 && x5() || Date.now() > a, r + (o ? 0 : 1e5));
		this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: d5.setState.of(new y5(i.context)) })), this.chunkBudget > 0 && (!s || o) && this.scheduleWork(), this.checkAsyncSchedule(i.context);
	}
	checkAsyncSchedule(e) {
		e.scheduleOn &&= (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch((e) => v0(this.view.state, e)).then(() => this.workScheduled--), null);
	}
	destroy() {
		this.working && this.working();
	}
	isWorking() {
		return !!(this.working || this.workScheduled > 0);
	}
}, { eventHandlers: { focus() {
	this.scheduleWork();
} } }), C5 = /*@__PURE__*/ V.define({
	combine(e) {
		return e.length ? e[0] : null;
	},
	enables: (e) => [
		d5.state,
		S5,
		W.contentAttributes.compute([e], (t) => {
			let n = t.facet(e);
			return n && n.name ? { "data-language": n.name } : {};
		})
	]
}), w5 = class {
	constructor(e, t = []) {
		this.language = e, this.support = t, this.extension = [e, t];
	}
}, T5 = class e {
	constructor(e, t, n, r, i, a = void 0) {
		this.name = e, this.alias = t, this.extensions = n, this.filename = r, this.loadFunc = i, this.support = a, this.loading = null;
	}
	load() {
		return this.loading ||= this.loadFunc().then((e) => this.support = e, (e) => {
			throw this.loading = null, e;
		});
	}
	static of(t) {
		let { load: n, support: r } = t;
		if (!n) {
			if (!r) throw RangeError("Must pass either 'load' or 'support' to LanguageDescription.of");
			n = () => Promise.resolve(r);
		}
		return new e(t.name, (t.alias || []).concat(t.name).map((e) => e.toLowerCase()), t.extensions || [], t.filename, n, r);
	}
	static matchFilename(e, t) {
		for (let n of e) if (n.filename && n.filename.test(t)) return n;
		let n = /\.([^.]+)$/.exec(t);
		if (n) {
			for (let t of e) if (t.extensions.indexOf(n[1]) > -1) return t;
		}
		return null;
	}
	static matchLanguageName(e, t, n = !0) {
		t = t.toLowerCase();
		for (let n of e) if (n.alias.some((e) => e == t)) return n;
		if (n) for (let n of e) for (let e of n.alias) {
			let r = t.indexOf(e);
			if (r > -1 && (e.length > 2 || !/\w/.test(t[r - 1]) && !/\w/.test(t[r + e.length]))) return n;
		}
		return null;
	}
}, E5 = /*@__PURE__*/ V.define(), e7 = /*@__PURE__*/ V.define({ combine: (e) => {
	if (!e.length) return "  ";
	let t = e[0];
	if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0])) throw Error("Invalid indent unit: " + JSON.stringify(e[0]));
	return t;
} });
function t7(e) {
	let t = e.facet(e7);
	return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length;
}
function n7(e, t) {
	let n = "", r = e.tabSize, i = e.facet(e7)[0];
	if (i == "	") {
		for (; t >= r;) n += "	", t -= r;
		i = " ";
	}
	for (let e = 0; e < t; e++) n += i;
	return n;
}
function r7(e, t) {
	e instanceof ih && (e = new i7(e));
	for (let n of e.state.facet(E5)) {
		let r = n(e, t);
		if (r !== void 0) return r;
	}
	let n = m5(e.state);
	return n.length >= t ? function(e, t, n) {
		let r = t.resolveStack(n), i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
		if (i != r.node) {
			let e = [];
			for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t);
			for (let t = e.length - 1; t >= 0; t--) r = {
				node: e[t],
				next: r
			};
		}
		return o7(r, e, n);
	}(e, n, t) : null;
}
var i7 = class {
	constructor(e, t = {}) {
		this.state = e, this.options = t, this.unit = t7(e);
	}
	lineAt(e, t = 1) {
		let n = this.state.doc.lineAt(e), { simulateBreak: r, simulateDoubleBreak: i } = this.options;
		return r != null && r >= n.from && r <= n.to ? i && r == e ? {
			text: "",
			from: e
		} : (t < 0 ? r < e : r <= e) ? {
			text: n.text.slice(r - n.from),
			from: r
		} : {
			text: n.text.slice(0, r - n.from),
			from: n.from
		} : n;
	}
	textAfterPos(e, t = 1) {
		if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return "";
		let { text: n, from: r } = this.lineAt(e, t);
		return n.slice(e - r, Math.min(n.length, e + 100 - r));
	}
	column(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.countColumn(n, e - r), a = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1;
		return a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))), i;
	}
	countColumn(e, t = e.length) {
		return Th(e, this.state.tabSize, t);
	}
	lineIndent(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.options.overrideIndentation;
		if (i) {
			let e = i(r);
			if (e > -1) return e;
		}
		return this.countColumn(n, n.search(/\S|$/));
	}
	get simulatedBreak() {
		return this.options.simulateBreak || null;
	}
}, a7 = /*@__PURE__*/ new G();
function o7(e, t, n) {
	for (let r = e; r; r = r.next) {
		let e = s7(r.node);
		if (e) return e(l7.create(t, n, r));
	}
	return 0;
}
function s7(e) {
	let t = e.type.prop(a7);
	if (t) return t;
	let n = e.firstChild, r;
	if (n && (r = n.type.prop(G.closedBy))) {
		let t = e.lastChild, n = t && r.indexOf(t.name) > -1;
		return (e) => d7(e, !0, 1, void 0, n && !(e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak) ? t.from : void 0);
	}
	return e.parent == null ? c7 : null;
}
function c7() {
	return 0;
}
var l7 = class e extends i7 {
	constructor(e, t, n) {
		super(e.state, e.options), this.base = e, this.pos = t, this.context = n;
	}
	get node() {
		return this.context.node;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
	get textAfter() {
		return this.textAfterPos(this.pos);
	}
	get baseIndent() {
		return this.baseIndentFor(this.node);
	}
	baseIndentFor(e) {
		let t = this.state.doc.lineAt(e.from);
		for (;;) {
			let n = e.resolve(t.from);
			for (; n.parent && n.parent.from == n.from;) n = n.parent;
			if (u7(n, e)) break;
			t = this.state.doc.lineAt(n.from);
		}
		return this.lineIndent(t.from);
	}
	continue() {
		return o7(this.context.next, this.base, this.pos);
	}
};
function u7(e, t) {
	for (let n = t; n; n = n.parent) if (e == n) return !0;
	return !1;
}
function d7(e, t, n, r, i) {
	let a = e.textAfter, o = a.match(/^\s*/)[0].length, s = r && a.slice(o, o + r.length) == r || i == e.pos + o, c = t ? function(e) {
		let t = e.node, n = t.childAfter(t.from), r = t.lastChild;
		if (!n) return null;
		let i = e.options.simulateBreak, a = e.state.doc.lineAt(n.from), o = i == null || i <= a.from ? a.to : Math.min(a.to, i);
		for (let e = n.to;;) {
			let i = t.childAfter(e);
			if (!i || i == r) return null;
			if (!i.type.isSkipped) {
				if (i.from >= o) return null;
				let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length;
				return {
					from: n.from,
					to: n.to + e
				};
			}
			e = i.to;
		}
	}(e) : null;
	return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n);
}
var f7 = (e) => e.baseIndent;
function p7({ except: e, units: t = 1 } = {}) {
	return (n) => {
		let r = e && e.test(n.textAfter);
		return n.baseIndent + (r ? 0 : t * n.unit);
	};
}
var m7 = /*@__PURE__*/ V.define(), h7 = /*@__PURE__*/ new G();
function g7(e) {
	let t = e.firstChild, n = e.lastChild;
	return t && t.to < n.from ? {
		from: t.to,
		to: n.type.isError ? e.to : n.from
	} : null;
}
var _7 = class e {
	constructor(e, t) {
		this.specs = e;
		let n;
		function r(e) {
			let t = rg.newName();
			return (n ||= Object.create(null))["." + t] = e, t;
		}
		let i = typeof t.all == "string" ? t.all : t.all ? r(t.all) : void 0, a = t.scope;
		this.scope = a instanceof d5 ? (e) => e.prop(c5) == a.data : a ? (e) => e == a : void 0, this.style = gx(e.map((e) => ({
			tag: e.tag,
			class: e.class || r(Object.assign({}, e, { tag: null }))
		})), { all: i }).style, this.module = n ? new rg(n) : null, this.themeType = t.themeType;
	}
	static define(t, n) {
		return new e(t, n || {});
	}
}, v7 = /*@__PURE__*/ V.define(), y7 = /*@__PURE__*/ V.define({ combine(e) {
	return e.length ? [e[0]] : null;
} });
function b7(e) {
	let t = e.facet(v7);
	return t.length ? t : e.facet(y7);
}
function x7(e, t) {
	let n = [C7], r;
	return e instanceof _7 && (e.module && n.push(W.styleModule.of(e.module)), r = e.themeType), t?.fallback ? n.push(y7.of(e)) : r ? n.push(v7.computeN([W.darkTheme], (t) => t.facet(W.darkTheme) == (r == "dark") ? [e] : [])) : n.push(v7.of(e)), n;
}
var S7 = class {
	constructor(e) {
		this.markCache = Object.create(null), this.tree = m5(e.state), this.decorations = this.buildDeco(e, b7(e.state)), this.decoratedTo = e.viewport.to;
	}
	update(e) {
		let t = m5(e.state), n = b7(e.state), r = n != b7(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1);
		t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to);
	}
	buildDeco(e, t) {
		if (!t || !this.tree.length) return i_.none;
		let n = new mh();
		for (let { from: r, to: i } of e.visibleRanges) _x(this.tree, t, (e, t, r) => {
			n.add(e, t, this.markCache[r] || (this.markCache[r] = i_.mark({ class: r })));
		}, r, i);
		return n.finish();
	}
}, C7 = /*@__PURE__*/ nm.high(/*@__PURE__*/ S0.fromClass(S7, { decorations: (e) => e.decorations })), w7 = /*@__PURE__*/ _7.define([
	{
		tag: Y.meta,
		color: "#404740"
	},
	{
		tag: Y.link,
		textDecoration: "underline"
	},
	{
		tag: Y.heading,
		textDecoration: "underline",
		fontWeight: "bold"
	},
	{
		tag: Y.emphasis,
		fontStyle: "italic"
	},
	{
		tag: Y.strong,
		fontWeight: "bold"
	},
	{
		tag: Y.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: Y.keyword,
		color: "#708"
	},
	{
		tag: [
			Y.atom,
			Y.bool,
			Y.url,
			Y.contentSeparator,
			Y.labelName
		],
		color: "#219"
	},
	{
		tag: [Y.literal, Y.inserted],
		color: "#164"
	},
	{
		tag: [Y.string, Y.deleted],
		color: "#a11"
	},
	{
		tag: [
			Y.regexp,
			Y.escape,
			/*@__PURE__*/ Y.special(Y.string)
		],
		color: "#e40"
	},
	{
		tag: /*@__PURE__*/ Y.definition(Y.variableName),
		color: "#00f"
	},
	{
		tag: /*@__PURE__*/ Y.local(Y.variableName),
		color: "#30a"
	},
	{
		tag: [Y.typeName, Y.namespace],
		color: "#085"
	},
	{
		tag: Y.className,
		color: "#167"
	},
	{
		tag: [/*@__PURE__*/ Y.special(Y.variableName), Y.macroName],
		color: "#256"
	},
	{
		tag: /*@__PURE__*/ Y.definition(Y.propertyName),
		color: "#00c"
	},
	{
		tag: Y.comment,
		color: "#940"
	},
	{
		tag: Y.invalid,
		color: "#f00"
	}
]), T7 = 1e4, E7 = "()[]{}", e9 = /*@__PURE__*/ new G();
function t9(e, t, n) {
	let r = e.prop(t < 0 ? G.openedBy : G.closedBy);
	if (r) return r;
	if (e.name.length == 1) {
		let r = n.indexOf(e.name);
		if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]];
	}
	return null;
}
function n9(e) {
	let t = e.type.prop(e9);
	return t ? t(e.node) : e;
}
function r9(e, t, n, r = {}) {
	let i = r.maxScanDistance || T7, a = r.brackets || E7, o = m5(e), s = o.resolveInner(t, n);
	for (let r = s; r; r = r.parent) {
		let i = t9(r.type, n, a);
		if (i && r.from < r.to) {
			let o = n9(r);
			if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return i9(e, t, n, r, o, i, a);
		}
	}
	return function(e, t, n, r, i, a, o) {
		if (n < 0 ? !t : t == e.doc.length) return null;
		let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1), c = o.indexOf(s);
		if (c < 0 || c % 2 == 0 != n > 0) return null;
		let l = {
			from: n < 0 ? t - 1 : t,
			to: n > 0 ? t + 1 : t
		}, u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0), d = 0;
		for (let e = 0; !u.next().done && e <= a;) {
			let a = u.value;
			n < 0 && (e += a.length);
			let s = t + e * n;
			for (let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1; e != t; e += n) {
				let t = o.indexOf(a[e]);
				if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
					if (t % 2 == 0 == n > 0) d++;
					else if (d == 1) return {
						start: l,
						end: {
							from: s + e,
							to: s + e + 1
						},
						matched: t >> 1 == c >> 1
					};
					else d--;
				}
			}
			n > 0 && (e += a.length);
		}
		return u.done ? {
			start: l,
			matched: !1
		} : null;
	}(e, t, n, o, s.type, i, a);
}
function i9(e, t, n, r, i, a, o) {
	let s = r.parent, c = {
		from: i.from,
		to: i.to
	}, l = 0, u = s?.cursor();
	if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to))) do
		if (n < 0 ? u.to <= r.from : u.from >= r.to) {
			if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
				let e = n9(u);
				return {
					start: c,
					end: e ? {
						from: e.from,
						to: e.to
					} : void 0,
					matched: !0
				};
			}
			if (t9(u.type, n, o)) l++;
			else if (t9(u.type, -n, o)) {
				if (l == 0) {
					let e = n9(u);
					return {
						start: c,
						end: e && e.from < e.to ? {
							from: e.from,
							to: e.to
						} : void 0,
						matched: !1
					};
				}
				l--;
			}
		}
	while (n < 0 ? u.prevSibling() : u.nextSibling());
	return {
		start: c,
		matched: !1
	};
}
function a9(e) {
	if (typeof e != "object") return e;
	let t = {};
	for (let n in e) {
		let r = e[n];
		t[n] = r instanceof Array ? r.slice() : r;
	}
	return t;
}
var o9 = /*@__PURE__*/ new WeakMap(), s9 = class e extends d5 {
	constructor(e) {
		let t = l5(e.languageData), n = {
			name: e.name || "",
			token: e.token,
			blankLine: e.blankLine || (() => {}),
			startState: e.startState || (() => !0),
			copyState: e.copyState || a9,
			indent: e.indent || (() => null),
			languageData: e.languageData || {},
			tokenTable: e.tokenTable || f9,
			mergeTokens: e.mergeTokens !== !1
		}, r, i = new class extends v8 {
			createParse(e, t, n) {
				return new u9(r, e, t, n);
			}
		}();
		super(t, i, [], e.name), this.topNode = function(e, t) {
			let n = xb.define({
				id: p9.length,
				name: "Document",
				props: [c5.add(() => e), a7.add(() => (e) => t.getIndent(e))],
				top: !0
			});
			return p9.push(n), n;
		}(t, this), r = this, this.streamParser = n, this.stateAfter = new G({ perNode: !0 }), this.tokenTable = e.tokenTable ? new v9(n.tokenTable) : y9;
	}
	static define(t) {
		return new e(t);
	}
	getIndent(e) {
		let t, { overrideIndentation: n } = e.options;
		n && (t = o9.get(e.state)) != null && t < e.pos - 1e4 && (t = void 0);
		let r = c9(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos), i, a;
		if (r ? (a = r.state, i = r.pos + 1) : (a = this.streamParser.startState(e.unit), i = e.node.from), e.pos - i > 1e4) return null;
		for (; i < e.pos;) {
			let t = e.state.doc.lineAt(i), r = Math.min(e.pos, t.to);
			if (t.length) {
				let i = n ? n(t.from) : -1, o = new s5(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i);
				for (; o.pos < r - t.from;) d9(this.streamParser.token, o, a);
			} else this.streamParser.blankLine(a, e.unit);
			if (r == e.pos) break;
			i = t.to + 1;
		}
		let o = e.lineAt(e.pos);
		return n && t == null && o9.set(e.state, o.from), this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e);
	}
	get allowsNesting() {
		return !1;
	}
};
function c9(e, t, n, r, i) {
	let a = n >= r && n + t.length <= i && t.prop(e.stateAfter);
	if (a) return {
		state: e.streamParser.copyState(a),
		pos: n + t.length
	};
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.children[a], s = n + t.positions[a], c = o instanceof q && s < i && c9(e, o, s, r, i);
		if (c) return c;
	}
	return null;
}
function l9(e, t, n, r, i) {
	if (i && n <= 0 && r >= t.length) return t;
	!i && n == 0 && t.type == e.topNode && (i = !0);
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.positions[a], s = t.children[a], c;
		if (o < r && s instanceof q) {
			if (!(c = l9(e, s, n - o, r - o, i))) break;
			return i ? new q(t.type, t.children.slice(0, a).concat(c), t.positions.slice(0, a + 1), o + c.length) : c;
		}
	}
	return null;
}
var u9 = class {
	constructor(e, t, n, r) {
		this.lang = e, this.input = t, this.fragments = n, this.ranges = r, this.stoppedAt = null, this.chunks = [], this.chunkPos = [], this.chunk = [], this.chunkReused = void 0, this.rangeIndex = 0, this.to = r[r.length - 1].to;
		let i = _5.get(), a = r[0].from, { state: o, tree: s } = function(e, t, n, r, i) {
			for (let i of t) {
				let t = i.from + (i.openStart ? 25 : 0), a = i.to - (i.openEnd ? 25 : 0), o = t <= n && a > n && c9(e, i.tree, 0 - i.offset, n, a), s;
				if (o && o.pos <= r && (s = l9(e, i.tree, n + i.offset, o.pos + i.offset, !1))) return {
					state: o.state,
					tree: s
				};
			}
			return {
				state: e.streamParser.startState(i ? t7(i) : 4),
				tree: q.empty
			};
		}(e, n, a, this.to, i?.state);
		this.state = o, this.parsedPos = this.chunkStart = a + s.length;
		for (let e = 0; e < s.children.length; e++) this.chunks.push(s.children[e]), this.chunkPos.push(s.positions[e]);
		i && this.parsedPos < i.viewport.from - 1e5 && r.some((e) => e.from <= i.viewport.from && e.to >= i.viewport.from) && (this.state = this.lang.streamParser.startState(t7(i.state)), i.skipUntilInView(this.parsedPos, i.viewport.from), this.parsedPos = i.viewport.from), this.moveRangeIndex();
	}
	advance() {
		let e = _5.get(), t = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt), n = Math.min(t, this.chunkStart + 512);
		for (e && (n = Math.min(n, e.viewport.to)); this.parsedPos < n;) this.parseLine(e);
		return this.chunkStart < this.parsedPos && this.finishChunk(), this.parsedPos >= t ? this.finish() : e && this.parsedPos >= e.viewport.to ? (e.skipUntilInView(this.parsedPos, t), this.finish()) : null;
	}
	stopAt(e) {
		this.stoppedAt = e;
	}
	lineAfter(e) {
		let t = this.input.chunk(e);
		if (this.input.lineChunks) t == "\n" && (t = "");
		else {
			let e = t.indexOf("\n");
			e > -1 && (t = t.slice(0, e));
		}
		return e + t.length <= this.to ? t : t.slice(0, this.to - e);
	}
	nextLine() {
		let e = this.parsedPos, t = this.lineAfter(e), n = e + t.length;
		for (let e = this.rangeIndex;;) {
			let r = this.ranges[e].to;
			if (r >= n || (t = t.slice(0, r - (n - t.length)), ++e == this.ranges.length)) break;
			let i = this.ranges[e].from, a = this.lineAfter(i);
			t += a, n = i + a.length;
		}
		return {
			line: t,
			end: n
		};
	}
	skipGapsTo(e, t, n) {
		for (;;) {
			let r = this.ranges[this.rangeIndex].to, i = e + t;
			if (n > 0 ? r > i : r >= i) break;
			let a = this.ranges[++this.rangeIndex].from;
			t += a - r;
		}
		return t;
	}
	moveRangeIndex() {
		for (; this.ranges[this.rangeIndex].to < this.parsedPos;) this.rangeIndex++;
	}
	emitToken(e, t, n, r) {
		let i = 4;
		if (this.ranges.length > 1) {
			r = this.skipGapsTo(t, r, 1), t += r;
			let e = this.chunk.length;
			r = this.skipGapsTo(n, r, -1), n += r, i += this.chunk.length - e;
		}
		let a = this.chunk.length - 4;
		return this.lang.streamParser.mergeTokens && i == 4 && a >= 0 && this.chunk[a] == e && this.chunk[a + 2] == t ? this.chunk[a + 2] = n : this.chunk.push(e, t, n, i), r;
	}
	parseLine(e) {
		let { line: t, end: n } = this.nextLine(), r = 0, { streamParser: i } = this.lang, a = new s5(t, e ? e.state.tabSize : 4, e ? t7(e.state) : 2);
		if (a.eol()) i.blankLine(this.state, a.indentUnit);
		else for (; !a.eol();) {
			let e = d9(i.token, a, this.state);
			if (e && (r = this.emitToken(this.lang.tokenTable.resolve(e), this.parsedPos + a.start, this.parsedPos + a.pos, r)), a.start > 1e4) break;
		}
		this.parsedPos = n, this.moveRangeIndex(), this.parsedPos < this.to && this.parsedPos++;
	}
	finishChunk() {
		let e = q.build({
			buffer: this.chunk,
			start: this.chunkStart,
			length: this.parsedPos - this.chunkStart,
			nodeSet: m9,
			topID: 0,
			maxBufferLength: 512,
			reused: this.chunkReused
		});
		e = new q(e.type, e.children, e.positions, e.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]), this.chunks.push(e), this.chunkPos.push(this.chunkStart - this.ranges[0].from), this.chunk = [], this.chunkReused = void 0, this.chunkStart = this.parsedPos;
	}
	finish() {
		return new q(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance();
	}
};
function d9(e, t, n) {
	t.start = t.pos;
	for (let r = 0; r < 10; r++) {
		let r = e(t, n);
		if (t.pos > t.start) return r;
	}
	throw Error("Stream parser failed to advance stream.");
}
var f9 = /*@__PURE__*/ Object.create(null), p9 = [xb.none], m9 = /*@__PURE__*/ new Sb(p9), h9 = [], g9 = /*@__PURE__*/ Object.create(null), _9 = /*@__PURE__*/ Object.create(null);
for (let [e, t] of [
	["variable", "variableName"],
	["variable-2", "variableName.special"],
	["string-2", "string.special"],
	["def", "variableName.definition"],
	["tag", "tagName"],
	["attribute", "attributeName"],
	["type", "typeName"],
	["builtin", "variableName.standard"],
	["qualifier", "modifier"],
	["error", "invalid"],
	["header", "heading"],
	["property", "propertyName"]
]) _9[e] = /*@__PURE__*/ x9(f9, t);
var v9 = class {
	constructor(e) {
		this.extra = e, this.table = Object.assign(Object.create(null), _9);
	}
	resolve(e) {
		return e ? this.table[e] || (this.table[e] = x9(this.extra, e)) : 0;
	}
}, y9 = /*@__PURE__*/ new v9(f9);
function b9(e, t) {
	h9.indexOf(e) > -1 || (h9.push(e), console.warn(t));
}
function x9(e, t) {
	let n = [];
	for (let r of t.split(" ")) {
		let t = [];
		for (let n of r.split(".")) {
			let r = e[n] || Y[n];
			r ? typeof r == "function" ? t.length ? t = t.map(r) : b9(n, `Modifier ${n} used at start of tag`) : t.length ? b9(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : b9(n, `Unknown highlighting tag ${n}`);
		}
		for (let e of t) n.push(e);
	}
	if (!n.length) return 0;
	let r = t.replace(/ /g, "_"), i = r + " " + n.map((e) => e.id), a = g9[i];
	if (a) return a.id;
	let o = g9[i] = xb.define({
		id: p9.length,
		name: r,
		props: [px({ [r]: n })]
	});
	return p9.push(o), o.id;
}
f1.RTL, f1.LTR;
// node_modules/@codemirror/commands/dist/index.js
var S9 = (e) => {
	let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = eS(e.state, n.from);
	return r.line ? w9(e) : r.block ? E9(e) : !1;
};
function C9(e, t) {
	return ({ state: n, dispatch: r }) => {
		if (n.readOnly) return !1;
		let i = e(t, n);
		return i ? (r(n.update(i)), !0) : !1;
	};
}
var w9 = /*@__PURE__*/ C9(function(e, t, n = t.selection.ranges) {
	let r = [], i = -1;
	e: for (let { from: e, to: a } of n) {
		let n = r.length, o = 1e9, s;
		for (let n = e; n <= a;) {
			let c = t.doc.lineAt(n);
			if (s == null && !(s = eS(t, c.from).line)) continue e;
			if (c.from > i && (e == a || a > c.from)) {
				i = c.from;
				let e = /^\s*/.exec(c.text)[0].length, t = e == c.length, n = c.text.slice(e, e + s.length) == s ? e : -1;
				e < c.text.length && e < o && (o = e), r.push({
					line: c,
					comment: n,
					token: s,
					indent: e,
					empty: t,
					single: !1
				});
			}
			n = c.to + 1;
		}
		if (o < 1e9) for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o);
		r.length == n + 1 && (r[n].single = !0);
	}
	if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
		let e = [];
		for (let { line: t, token: n, indent: i, empty: a, single: o } of r) (o || !a) && e.push({
			from: t.from + i,
			insert: n + " "
		});
		let n = t.changes(e);
		return {
			changes: n,
			selection: t.selection.map(n, 1)
		};
	}
	if (e != 1 && r.some((e) => e.comment >= 0)) {
		let e = [];
		for (let { line: t, comment: n, token: i } of r) if (n >= 0) {
			let r = t.from + n, a = r + i.length;
			t.text[a - t.from] == " " && a++, e.push({
				from: r,
				to: a
			});
		}
		return { changes: e };
	}
	return null;
}, 0), T9 = /*@__PURE__*/ C9(rS, 0), E9 = /*@__PURE__*/ C9((e, t) => rS(e, t, function(e) {
	let t = [];
	for (let n of e.selection.ranges) {
		let r = e.doc.lineAt(n.from), i = n.to <= r.to ? r : e.doc.lineAt(n.to);
		i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
		let a = t.length - 1;
		a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({
			from: r.from + /^\s*/.exec(r.text)[0].length,
			to: i.to
		});
	}
	return t;
}(t)), 0);
function eS(e, t) {
	let n = e.languageDataAt("commentTokens", t, 1);
	return n.length ? n[0] : {};
}
var tS = 50;
function nS(e, { open: t, close: n }, r, i) {
	let a = e.sliceDoc(r - tS, r), o = e.sliceDoc(i, i + tS), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s, u, d;
	if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return {
		open: {
			pos: r - s,
			margin: s && 1
		},
		close: {
			pos: i + c,
			margin: c && 1
		}
	};
	i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + tS), d = e.sliceDoc(i - tS, i));
	let f = /^\s*/.exec(u)[0].length, p = /\s*$/.exec(d)[0].length, m = d.length - p - n.length;
	return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n ? {
		open: {
			pos: r + f + t.length,
			margin: +!!/\s/.test(u.charAt(f + t.length))
		},
		close: {
			pos: i - p - n.length,
			margin: +!!/\s/.test(d.charAt(m - 1))
		}
	} : null;
}
function rS(e, t, n = t.selection.ranges) {
	let r = n.map((e) => eS(t, e.from).block);
	if (!r.every((e) => e)) return null;
	let i = n.map((e, n) => nS(t, r[n], e.from, e.to));
	if (e != 2 && !i.every((e) => e)) return { changes: t.changes(n.map((e, t) => i[t] ? [] : [{
		from: e.from,
		insert: r[t].open + " "
	}, {
		from: e.to,
		insert: " " + r[t].close
	}])) };
	if (e != 1 && i.some((e) => e)) {
		let e = [];
		for (let t = 0, n; t < i.length; t++) if (n = i[t]) {
			let i = r[t], { open: a, close: o } = n;
			e.push({
				from: a.pos - i.open.length,
				to: a.pos + a.margin
			}, {
				from: o.pos - o.margin,
				to: o.pos + i.close.length
			});
		}
		return { changes: e };
	}
	return null;
}
var iS = /*@__PURE__*/ _m.define(), aS = /*@__PURE__*/ _m.define(), oS = /*@__PURE__*/ V.define(), sS = /*@__PURE__*/ V.define({ combine(e) {
	return ah(e, {
		minDepth: 100,
		newGroupDelay: 500,
		joinToEvent: (e, t) => t
	}, {
		minDepth: Math.max,
		newGroupDelay: Math.min,
		joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
	});
} }), cS = /*@__PURE__*/ Ep.define({
	create() {
		return wS.empty;
	},
	update(e, t) {
		let n = t.state.facet(sS), r = t.annotation(iS);
		if (r) {
			let i = hS.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done;
			return o = i ? gS(o, o.length, n.minDepth, i) : bS(o, t.startState.selection), new wS(a == 0 ? r.rest : o, a == 0 ? o : r.rest);
		}
		let i = t.annotation(aS);
		if ((i == "full" || i == "before") && (e = e.isolate()), t.annotation(xm.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
		let a = hS.fromTransaction(t), o = t.annotation(xm.time), s = t.annotation(xm.userEvent);
		return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)), (i == "full" || i == "after") && (e = e.isolate()), e;
	},
	toJSON(e) {
		return {
			done: e.done.map((e) => e.toJSON()),
			undone: e.undone.map((e) => e.toJSON())
		};
	},
	fromJSON(e) {
		return new wS(e.done.map(hS.fromJSON), e.undone.map(hS.fromJSON));
	}
});
function lS(e = {}) {
	return [
		cS,
		sS.of(e),
		W.domEventHandlers({ beforeinput(e, t) {
			let n = e.inputType == "historyUndo" ? dS : e.inputType == "historyRedo" ? fS : null;
			return n ? (e.preventDefault(), n(t)) : !1;
		} })
	];
}
function uS(e, t) {
	return function({ state: n, dispatch: r }) {
		if (!t && n.readOnly) return !1;
		let i = n.field(cS, !1);
		if (!i) return !1;
		let a = i.pop(e, n, t);
		return a ? (r(a), !0) : !1;
	};
}
var dS = /*@__PURE__*/ uS(0, !1), fS = /*@__PURE__*/ uS(1, !1), pS = /*@__PURE__*/ uS(0, !0), mS = /*@__PURE__*/ uS(1, !0), hS = class e {
	constructor(e, t, n, r, i) {
		this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i;
	}
	setSelAfter(t) {
		return new e(this.changes, this.effects, this.mapped, this.startSelection, t);
	}
	toJSON() {
		return {
			changes: this.changes?.toJSON(),
			mapped: this.mapped?.toJSON(),
			startSelection: this.startSelection?.toJSON(),
			selectionsAfter: this.selectionsAfter.map((e) => e.toJSON())
		};
	}
	static fromJSON(t) {
		return new e(t.changes && up.fromJSON(t.changes), [], t.mapped && lp.fromJSON(t.mapped), t.startSelection && B.fromJSON(t.startSelection), t.selectionsAfter.map(B.fromJSON));
	}
	static fromTransaction(t, n) {
		let r = vS;
		for (let e of t.startState.facet(oS)) {
			let n = e(t);
			n.length && (r = r.concat(n));
		}
		return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, vS);
	}
	static selection(t) {
		return new e(void 0, vS, void 0, void 0, t);
	}
};
function gS(e, t, n, r) {
	let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t);
	return a.push(r), a;
}
function _S(e, t) {
	return e.length ? t.length ? e.concat(t) : e : t;
}
var vS = [], yS = 200;
function bS(e, t) {
	if (e.length) {
		let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - yS));
		return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), gS(e, e.length - 1, 1e9, n.setSelAfter(r)));
	}
	return [hS.selection([t])];
}
function xS(e, t) {
	if (!e.length) return e;
	let n = e.length, r = vS;
	for (; n;) {
		let i = SS(e[n - 1], t, r);
		if (i.changes && !i.changes.empty || i.effects.length) {
			let t = e.slice(0, n);
			return t[n - 1] = i, t;
		}
		t = i.mapped, n--, r = i.selectionsAfter;
	}
	return r.length ? [hS.selection(r)] : vS;
}
function SS(e, t, n) {
	let r = _S(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : vS, n);
	if (!e.changes) return hS.selection(r);
	let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a;
	return new hS(i, bm.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
var CS = /^(input\.type|delete)($|\.)/, wS = class e {
	constructor(e, t, n = 0, r = void 0) {
		this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
	}
	isolate() {
		return this.prevTime ? new e(this.done, this.undone) : this;
	}
	addChanges(t, n, r, i, a) {
		let o = this.done, s = o[o.length - 1];
		return o = s && s.changes && !s.changes.empty && t.changes && (!r || CS.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, function(e, t) {
			let n = [], r = !1;
			return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
				for (let e = 0; e < n.length;) {
					let t = n[e++], o = n[e++];
					a >= t && i <= o && (r = !0);
				}
			}), r;
		}(s.changes, t.changes)) || r == "input.type.compose") ? gS(o, o.length - 1, i.minDepth, new hS(t.changes.compose(s.changes), _S(bm.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, vS)) : gS(o, o.length, i.minDepth, t), new e(o, vS, n, r);
	}
	addSelection(t, n, r, i) {
		let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : vS;
		return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && function(e, t) {
			return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0;
		}(a[a.length - 1], t) ? this : new e(bS(this.done, t), this.undone, n, r);
	}
	addMapping(t) {
		return new e(xS(this.done, t), xS(this.undone, t), this.prevTime, this.prevUserEvent);
	}
	pop(e, t, n) {
		var r, i;
		let a = e == 0 ? this.done : this.undone;
		if (a.length == 0) return null;
		let o = a[a.length - 1], s = o.selectionsAfter[0] || (o.startSelection ? o.startSelection.map(o.changes.invertedDesc, 1) : t.selection);
		if (n && o.selectionsAfter.length) return t.update({
			selection: o.selectionsAfter[o.selectionsAfter.length - 1],
			annotations: iS.of({
				side: e,
				rest: (r = a[a.length - 1], i = a.slice(), i[a.length - 1] = r.setSelAfter(r.selectionsAfter.slice(0, r.selectionsAfter.length - 1)), i),
				selection: s
			}),
			userEvent: e == 0 ? "select.undo" : "select.redo",
			scrollIntoView: !0
		});
		if (o.changes) {
			let n = a.length == 1 ? vS : a.slice(0, a.length - 1);
			return o.mapped && (n = xS(n, o.mapped)), t.update({
				changes: o.changes,
				selection: o.startSelection,
				effects: o.effects,
				annotations: iS.of({
					side: e,
					rest: n,
					selection: s
				}),
				filter: !1,
				userEvent: e == 0 ? "undo" : "redo",
				scrollIntoView: !0
			});
		}
		return null;
	}
};
wS.empty = /*@__PURE__*/ new wS(vS, vS);
var TS = [
	{
		key: "Mod-z",
		run: dS,
		preventDefault: !0
	},
	{
		key: "Mod-y",
		mac: "Mod-Shift-z",
		run: fS,
		preventDefault: !0
	},
	{
		linux: "Ctrl-Shift-z",
		run: fS,
		preventDefault: !0
	},
	{
		key: "Mod-u",
		run: pS,
		preventDefault: !0
	},
	{
		key: "Alt-u",
		mac: "Mod-Shift-u",
		run: mS,
		preventDefault: !0
	}
];
function ES(e, t) {
	return B.create(e.ranges.map(t), e.mainIndex);
}
function eC(e, t) {
	return e.update({
		selection: t,
		scrollIntoView: !0,
		userEvent: "select"
	});
}
function tC({ state: e, dispatch: t }, n) {
	let r = ES(e.selection, n);
	return !r.eq(e.selection, !0) && (t(eC(e, r)), !0);
}
function nC(e, t) {
	return B.cursor(t ? e.to : e.from);
}
function rC(e, t) {
	return tC(e, (n) => n.empty ? e.moveByChar(n, t) : nC(n, t));
}
function iC(e) {
	return e.textDirectionAt(e.state.selection.main.head) == f1.LTR;
}
var aC = (e) => rC(e, !iC(e)), oC = (e) => rC(e, iC(e));
function sC(e, t) {
	return tC(e, (n) => n.empty ? e.moveByGroup(n, t) : nC(n, t));
}
var cC = (e) => sC(e, !iC(e)), lC = (e) => sC(e, iC(e));
function uC(e, t, n) {
	if (t.type.prop(n)) return !0;
	let r = t.to - t.from;
	return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild;
}
function dC(e, t, n) {
	let r = m5(e).resolveInner(t.head), i = n ? G.closedBy : G.openedBy;
	for (let a = t.head;;) {
		let t = n ? r.childAfter(a) : r.childBefore(a);
		if (!t) break;
		uC(e, t, i) ? r = t : a = n ? t.to : t.from;
	}
	let a = r.type.prop(i), o, s;
	return s = a && (o = n ? r9(e, r.from, 1) : r9(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, B.cursor(s, n ? -1 : 1);
}
var fC = (e) => tC(e, (t) => dC(e.state, t, !iC(e))), pC = (e) => tC(e, (t) => dC(e.state, t, iC(e)));
function mC(e, t) {
	return tC(e, (n) => {
		if (!n.empty) return nC(n, t);
		let r = e.moveVertically(n, t);
		return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
	});
}
var hC = (e) => mC(e, !1), gC = (e) => mC(e, !0);
function _C(e) {
	let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i;
	if (t) {
		for (let t of e.state.facet(W.scrollMargins)) {
			let i = t(e);
			i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r));
		}
		i = e.scrollDOM.clientHeight - n - r;
	} else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
	return {
		marginTop: n,
		marginBottom: r,
		selfScroll: t,
		height: Math.max(e.defaultLineHeight, i - 5)
	};
}
function vC(e, t) {
	let n = _C(e), { state: r } = e, i = ES(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : nC(r, t)), a;
	if (i.eq(r.selection)) return !1;
	if (n.selfScroll) {
		let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom;
		t && t.top > s && t.bottom < c && (a = W.scrollIntoView(i.main.head, {
			y: "start",
			yMargin: t.top - s
		}));
	}
	return e.dispatch(eC(r, i), { effects: a }), !0;
}
var yC = (e) => vC(e, !1), bC = (e) => vC(e, !0);
function xC(e, t, n) {
	let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n);
	if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
		let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
		n && t.head != r.from + n && (i = B.cursor(r.from + n));
	}
	return i;
}
var SC = (e) => tC(e, (t) => xC(e, t, !0)), CC = (e) => tC(e, (t) => xC(e, t, !1)), wC = (e) => tC(e, (t) => xC(e, t, !iC(e))), TC = (e) => tC(e, (t) => xC(e, t, iC(e))), EC = (e) => tC(e, (t) => e.moveToLineBoundary(t, !1, !1)), ew = (e) => tC(e, (t) => e.moveToLineBoundary(t, !0, !1)), tw = ({ state: e, dispatch: t }) => function(e, t, n) {
	let r = !1, i = ES(e.selection, (t) => {
		let n = r9(e, t.head, -1) || r9(e, t.head, 1) || t.head > 0 && r9(e, t.head - 1, 1) || t.head < e.doc.length && r9(e, t.head + 1, -1);
		if (!n || !n.end) return t;
		r = !0;
		let i = n.start.from == t.head ? n.end.to : n.end.from;
		return B.cursor(i);
	});
	return r ? (t(eC(e, i)), !0) : !1;
}(e, t, !1);
function nw(e, t, n) {
	let r = ES(e.state.selection, (e) => {
		e.undirectional && e.head >= e.anchor != t && (e = B.range(e.head, e.anchor));
		let r = n(e);
		return B.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc);
	});
	return !r.eq(e.state.selection) && (e.dispatch(eC(e.state, r)), !0);
}
function rw(e, t) {
	return nw(e, t, (n) => e.moveByChar(n, t));
}
var iw = (e) => rw(e, !iC(e)), aw = (e) => rw(e, iC(e));
function ow(e, t) {
	return nw(e, t, (n) => e.moveByGroup(n, t));
}
var sw = (e) => ow(e, !iC(e)), cw = (e) => ow(e, iC(e)), lw = (e) => {
	let t = !iC(e);
	return nw(e, t, (n) => dC(e.state, n, t));
}, uw = (e) => {
	let t = iC(e);
	return nw(e, t, (n) => dC(e.state, n, t));
};
function dw(e, t) {
	return nw(e, t, (n) => e.moveVertically(n, t));
}
var fw = (e) => dw(e, !1), pw = (e) => dw(e, !0);
function mw(e, t) {
	return nw(e, t, (n) => e.moveVertically(n, t, _C(e).height));
}
var hw = (e) => mw(e, !1), gw = (e) => mw(e, !0), _w = (e) => nw(e, !0, (t) => xC(e, t, !0)), vw = (e) => nw(e, !1, (t) => xC(e, t, !1)), yw = (e) => {
	let t = !iC(e);
	return nw(e, t, (n) => xC(e, n, t));
}, bw = (e) => {
	let t = iC(e);
	return nw(e, t, (n) => xC(e, n, t));
}, xw = (e) => nw(e, !1, (t) => B.cursor(e.lineBlockAt(t.head).from)), Sw = (e) => nw(e, !0, (t) => B.cursor(e.lineBlockAt(t.head).to)), Cw = ({ state: e, dispatch: t }) => (t(eC(e, { anchor: 0 })), !0), ww = ({ state: e, dispatch: t }) => (t(eC(e, { anchor: e.doc.length })), !0), Tw = ({ state: e, dispatch: t }) => (t(eC(e, {
	anchor: e.selection.main.anchor,
	head: 0
})), !0), Ew = ({ state: e, dispatch: t }) => (t(eC(e, {
	anchor: e.selection.main.anchor,
	head: e.doc.length
})), !0), eT = ({ state: e, dispatch: t }) => (t(e.update({
	selection: {
		anchor: 0,
		head: e.doc.length
	},
	userEvent: "select"
})), !0), tT = ({ state: e, dispatch: t }) => {
	let n = bT(e).map(({ from: t, to: n }) => B.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
	return t(e.update({
		selection: B.create(n),
		userEvent: "select"
	})), !0;
}, nT = ({ state: e, dispatch: t }) => {
	let n = ES(e.selection, (t) => {
		let n = m5(e), r = n.resolveStack(t.from, 1);
		if (t.empty) {
			let e = n.resolveStack(t.from, -1);
			e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
		}
		for (let e = r; e; e = e.next) {
			let { node: n } = e;
			if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return B.undirectionalRange(n.from, n.to);
		}
		return t;
	});
	return !n.eq(e.selection) && (t(eC(e, n)), !0);
};
function rT(e, t) {
	let { state: n } = e, r = n.selection, i = n.selection.ranges.slice();
	for (let r of n.selection.ranges) {
		let a = n.doc.lineAt(r.head);
		if (t ? a.to < e.state.doc.length : a.from > 0) for (let n = r;;) {
			let r = e.moveVertically(n, t);
			if (r.head < a.from || r.head > a.to) {
				i.some((e) => e.head == r.head) || i.push(r);
				break;
			}
			if (r.head == n.head) break;
			n = r;
		}
	}
	return i.length != r.ranges.length && (e.dispatch(eC(n, B.create(i, i.length - 1))), !0);
}
var iT = (e) => rT(e, !1), aT = (e) => rT(e, !0), oT = ({ state: e, dispatch: t }) => {
	let n = e.selection, r = null;
	return n.ranges.length > 1 ? r = B.create([n.main]) : n.main.empty || (r = B.create([B.cursor(n.main.head)])), r ? (t(eC(e, r)), !0) : !1;
};
function sT(e, t) {
	if (e.state.readOnly) return !1;
	let n = "delete.selection", { state: r } = e, i = r.changeByRange((r) => {
		let { from: i, to: a } = r;
		if (i == a) {
			let o = t(r);
			o < i ? (n = "delete.backward", o = cT(e, o, !1)) : o > i && (n = "delete.forward", o = cT(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o);
		} else i = cT(e, i, !1), a = cT(e, a, !0);
		return i == a ? { range: r } : {
			changes: {
				from: i,
				to: a
			},
			range: B.cursor(i, i < r.head ? -1 : 1)
		};
	});
	return !i.changes.empty && (e.dispatch(r.update(i, {
		scrollIntoView: !0,
		userEvent: n,
		effects: n == "delete.selection" ? W.announce.of(r.phrase("Selection deleted")) : void 0
	})), !0);
}
function cT(e, t, n) {
	if (e instanceof W) for (let r of e.state.facet(W.atomicRanges).map((t) => t(e))) r.between(t, t, (e, r) => {
		e < t && r > t && (t = n ? r : e);
	});
	return t;
}
var lT = (e, t, n) => sT(e, (r) => {
	let i = r.from, { state: a } = e, o = a.doc.lineAt(i), s, c;
	if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
		if (s[s.length - 1] == "	") return i - 1;
		let e = Th(s, a.tabSize) % t7(a) || t7(a);
		for (let t = 0; t < e && s[s.length - 1 - t] == " "; t++) i--;
		c = i;
	} else (c = op(o.text, i - o.from, t, t) + o.from) == i && o.number != (t ? a.doc.lines : 1) ? c += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = op(o.text, c - o.from, !1, !1) + o.from);
	return c;
}), uT = (e) => lT(e, !1, !0), dT = (e) => lT(e, !0, !1), fT = (e, t) => sT(e, (n) => {
	let r = n.head, { state: i } = e, a = i.doc.lineAt(r), o = i.charCategorizer(r);
	for (let e = null;;) {
		if (r == (t ? a.to : a.from)) {
			r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1);
			break;
		}
		let s = op(a.text, r - a.from, t) + a.from, c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from), l = o(c);
		if (e != null && l != e) break;
		(c != " " || r != n.head) && (e = l), r = s;
	}
	return r;
}), pT = (e) => fT(e, !1), mT = (e) => fT(e, !0), hT = (e) => sT(e, (t) => {
	let n = e.lineBlockAt(t.head).to;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), gT = (e) => sT(e, (t) => {
	let n = e.moveToLineBoundary(t, !1).head;
	return t.head > n ? n : Math.max(0, t.head - 1);
}), _T = (e) => sT(e, (t) => {
	let n = e.moveToLineBoundary(t, !0).head;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), vT = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((e) => ({
		changes: {
			from: e.from,
			to: e.to,
			insert: z.of(["", ""])
		},
		range: B.cursor(e.from)
	}));
	return t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "input"
	})), !0;
}, yT = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((t) => {
		if (!t.empty || t.from == 0 || t.from == e.doc.length) return { range: t };
		let n = t.from, r = e.doc.lineAt(n), i = n == r.from ? n - 1 : op(r.text, n - r.from, !1) + r.from, a = n == r.to ? n + 1 : op(r.text, n - r.from, !0) + r.from;
		return {
			changes: {
				from: i,
				to: a,
				insert: e.doc.slice(n, a).append(e.doc.slice(i, n))
			},
			range: B.cursor(a)
		};
	});
	return !n.changes.empty && (t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "move.character"
	})), !0);
};
function bT(e) {
	let t = [], n = -1;
	for (let r of e.selection.ranges) {
		let i = e.doc.lineAt(r.from), a = e.doc.lineAt(r.to);
		if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
			let e = t[t.length - 1];
			e.to = a.to, e.ranges.push(r);
		} else t.push({
			from: i.from,
			to: a.to,
			ranges: [r]
		});
		n = a.number + 1;
	}
	return t;
}
function xT(e, t, n) {
	if (e.readOnly) return !1;
	let r = [], i = [];
	for (let t of bT(e)) {
		if (n ? t.to == e.doc.length : t.from == 0) continue;
		let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), o = a.length + 1;
		if (n) {
			r.push({
				from: t.to,
				to: a.to
			}, {
				from: t.from,
				insert: a.text + e.lineBreak
			});
			for (let n of t.ranges) i.push(B.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)));
		} else {
			r.push({
				from: a.from,
				to: t.from
			}, {
				from: t.to,
				insert: e.lineBreak + a.text
			});
			for (let e of t.ranges) i.push(B.range(e.anchor - o, e.head - o));
		}
	}
	return r.length ? (t(e.update({
		changes: r,
		scrollIntoView: !0,
		selection: B.create(i, e.selection.mainIndex),
		userEvent: "move.line"
	})), !0) : !1;
}
var ST = ({ state: e, dispatch: t }) => xT(e, t, !1), CT = ({ state: e, dispatch: t }) => xT(e, t, !0);
function wT(e, t, n) {
	if (e.readOnly) return !1;
	let r = [];
	for (let t of bT(e)) n ? r.push({
		from: t.from,
		insert: e.doc.slice(t.from, t.to) + e.lineBreak
	}) : r.push({
		from: t.to,
		insert: e.lineBreak + e.doc.slice(t.from, t.to)
	});
	let i = e.changes(r);
	return t(e.update({
		changes: i,
		selection: e.selection.map(i, n ? 1 : -1),
		scrollIntoView: !0,
		userEvent: "input.copyline"
	})), !0;
}
var TT = ({ state: e, dispatch: t }) => wT(e, t, !1), ET = ({ state: e, dispatch: t }) => wT(e, t, !0), eE = (e) => {
	if (e.state.readOnly) return !1;
	let { state: t } = e, n = t.changes(bT(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, {
		from: e,
		to: n
	}))), r = ES(t.selection, (t) => {
		let n;
		if (e.lineWrapping) {
			let r = e.lineBlockAt(t.head), i = e.coordsAtPos(t.head, t.assoc || 1);
			i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2);
		}
		return e.moveVertically(t, !0, n);
	}).map(n);
	return e.dispatch({
		changes: n,
		selection: r,
		scrollIntoView: !0,
		userEvent: "delete.line"
	}), !0;
}, tE = /*@__PURE__*/ rE(!1), nE = /*@__PURE__*/ rE(!0);
function rE(e) {
	return ({ state: t, dispatch: n }) => {
		if (t.readOnly) return !1;
		let r = t.changeByRange((n) => {
			let { from: r, to: i } = n, a = t.doc.lineAt(r), o = !e && r == i && function(e, t) {
				if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
					from: t,
					to: t
				};
				let n = m5(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a;
				return r && i && r.to <= t && i.from >= t && (a = r.type.prop(G.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
					from: r.to,
					to: i.from
				} : null;
			}(t, r);
			e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
			let s = new i7(t, {
				simulateBreak: r,
				simulateDoubleBreak: !!o
			}), c = r7(s, r);
			for (c ??= Th(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
			o ? {from: r, to: i} = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
			let l = ["", n7(t, c)];
			return o && l.push(n7(t, s.lineIndent(a.from, -1))), {
				changes: {
					from: r,
					to: i,
					insert: z.of(l)
				},
				range: B.cursor(r + 1 + l[1].length)
			};
		});
		return n(t.update(r, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0;
	};
}
function iE(e, t) {
	let n = -1;
	return e.changeByRange((r) => {
		let i = [];
		for (let a = r.from; a <= r.to;) {
			let o = e.doc.lineAt(a);
			o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1;
		}
		let a = e.changes(i);
		return {
			changes: i,
			range: B.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
		};
	});
}
var aE = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = Object.create(null), r = new i7(e, { overrideIndentation: (e) => n[e] ?? -1 }), i = iE(e, (t, i, a) => {
		let o = r7(r, t.from);
		if (o == null) return;
		/\S/.test(t.text) || (o = 0);
		let s = /^\s*/.exec(t.text)[0], c = n7(e, o);
		(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
			from: t.from,
			to: t.from + s.length,
			insert: c
		}));
	});
	return i.changes.empty || t(e.update(i, { userEvent: "indent" })), !0;
}, oE = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(iE(e, (t, n) => {
	n.push({
		from: t.from,
		insert: e.facet(e7)
	});
}), { userEvent: "input.indent" })), !0), sE = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(iE(e, (t, n) => {
	let r = /^\s*/.exec(t.text)[0];
	if (!r) return;
	let i = Th(r, e.tabSize), a = 0, o = n7(e, Math.max(0, i - t7(e)));
	for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
	n.push({
		from: t.from + a,
		to: t.from + r.length,
		insert: o.slice(a)
	});
}), { userEvent: "delete.dedent" })), !0), cE = (e) => (e.setTabFocusMode(), !0), lE = [
	{
		key: "Ctrl-b",
		run: aC,
		shift: iw,
		preventDefault: !0
	},
	{
		key: "Ctrl-f",
		run: oC,
		shift: aw
	},
	{
		key: "Ctrl-p",
		run: hC,
		shift: fw
	},
	{
		key: "Ctrl-n",
		run: gC,
		shift: pw
	},
	{
		key: "Ctrl-a",
		run: EC,
		shift: xw
	},
	{
		key: "Ctrl-e",
		run: ew,
		shift: Sw
	},
	{
		key: "Ctrl-d",
		run: dT
	},
	{
		key: "Ctrl-h",
		run: uT
	},
	{
		key: "Ctrl-k",
		run: hT
	},
	{
		key: "Ctrl-Alt-h",
		run: pT
	},
	{
		key: "Ctrl-o",
		run: vT
	},
	{
		key: "Ctrl-t",
		run: yT
	},
	{
		key: "Ctrl-v",
		run: bC
	}
], uE = /*@__PURE__*/ [
	{
		key: "ArrowLeft",
		run: aC,
		shift: iw,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowLeft",
		mac: "Alt-ArrowLeft",
		run: cC,
		shift: sw,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowLeft",
		run: wC,
		shift: yw,
		preventDefault: !0
	},
	{
		key: "ArrowRight",
		run: oC,
		shift: aw,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowRight",
		mac: "Alt-ArrowRight",
		run: lC,
		shift: cw,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowRight",
		run: TC,
		shift: bw,
		preventDefault: !0
	},
	{
		key: "ArrowUp",
		run: hC,
		shift: fw,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowUp",
		run: Cw,
		shift: Tw
	},
	{
		mac: "Ctrl-ArrowUp",
		run: yC,
		shift: hw
	},
	{
		key: "ArrowDown",
		run: gC,
		shift: pw,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowDown",
		run: ww,
		shift: Ew
	},
	{
		mac: "Ctrl-ArrowDown",
		run: bC,
		shift: gw
	},
	{
		key: "PageUp",
		run: yC,
		shift: hw
	},
	{
		key: "PageDown",
		run: bC,
		shift: gw
	},
	{
		key: "Home",
		run: CC,
		shift: vw,
		preventDefault: !0
	},
	{
		key: "Mod-Home",
		run: Cw,
		shift: Tw
	},
	{
		key: "End",
		run: SC,
		shift: _w,
		preventDefault: !0
	},
	{
		key: "Mod-End",
		run: ww,
		shift: Ew
	},
	{
		key: "Enter",
		run: tE,
		shift: tE
	},
	{
		key: "Mod-a",
		run: eT
	},
	{
		key: "Backspace",
		run: uT,
		shift: uT,
		preventDefault: !0
	},
	{
		key: "Delete",
		run: dT,
		preventDefault: !0
	},
	{
		key: "Mod-Backspace",
		mac: "Alt-Backspace",
		run: pT,
		preventDefault: !0
	},
	{
		key: "Mod-Delete",
		mac: "Alt-Delete",
		run: mT,
		preventDefault: !0
	},
	{
		mac: "Mod-Backspace",
		run: gT,
		preventDefault: !0
	},
	{
		mac: "Mod-Delete",
		run: _T,
		preventDefault: !0
	}
].concat(/*@__PURE__*/ lE.map((e) => ({
	mac: e.key,
	run: e.run,
	shift: e.shift
}))), dE = /*@__PURE__*/ [
	{
		key: "Alt-ArrowLeft",
		mac: "Ctrl-ArrowLeft",
		run: fC,
		shift: lw
	},
	{
		key: "Alt-ArrowRight",
		mac: "Ctrl-ArrowRight",
		run: pC,
		shift: uw
	},
	{
		key: "Alt-ArrowUp",
		run: ST
	},
	{
		key: "Shift-Alt-ArrowUp",
		run: TT
	},
	{
		key: "Alt-ArrowDown",
		run: CT
	},
	{
		key: "Shift-Alt-ArrowDown",
		run: ET
	},
	{
		key: "Mod-Alt-ArrowUp",
		run: iT
	},
	{
		key: "Mod-Alt-ArrowDown",
		run: aT
	},
	{
		key: "Escape",
		run: oT
	},
	{
		key: "Mod-Enter",
		run: nE
	},
	{
		key: "Alt-l",
		mac: "Ctrl-l",
		run: tT
	},
	{
		key: "Mod-i",
		run: nT,
		preventDefault: !0
	},
	{
		key: "Mod-[",
		run: sE
	},
	{
		key: "Mod-]",
		run: oE
	},
	{
		key: "Mod-Alt-\\",
		run: aE
	},
	{
		key: "Shift-Mod-k",
		run: eE
	},
	{
		key: "Shift-Mod-\\",
		run: tw
	},
	{
		key: "Mod-/",
		run: S9
	},
	{
		key: "Alt-A",
		mac: "Ctrl-A",
		run: T9
	},
	{
		key: "Ctrl-m",
		mac: "Shift-Alt-m",
		run: cE
	}
].concat(uE), fE = {
	key: "Tab",
	run: oE,
	shift: sE
}, 
// node_modules/@lezer/lr/dist/index.js
pE = class e {
	constructor(e, t, n, r, i, a, o, s, c, l = 0, u) {
		this.p = e, this.stack = t, this.state = n, this.reducePos = r, this.pos = i, this.score = a, this.buffer = o, this.bufferBase = s, this.curContext = c, this.lookAhead = l, this.parent = u;
	}
	toString() {
		return `[${this.stack.filter((e, t) => t % 3 == 0).concat(this.state)}]@${this.pos}${this.score ? "!" + this.score : ""}`;
	}
	static start(t, n, r = 0) {
		let i = t.parser.context;
		return new e(t, [], n, r, r, 0, [], 0, i ? new mE(i, i.start) : null, 0, null);
	}
	get context() {
		return this.curContext ? this.curContext.context : null;
	}
	pushState(e, t) {
		this.stack.push(this.state, t, this.bufferBase + this.buffer.length), this.state = e;
	}
	reduce(e) {
		let t = e >> 19, n = e & 65535, { parser: r } = this.p, i = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos), a = r.dynamicPrecedence(n);
		if (a && (this.score += a), t == 0) {
			n < r.minRepeatTerm && this.reducePos < this.pos && (this.reducePos = this.pos), this.reduceContext(n, this.reducePos), this.pushState(r.getGoto(this.state, n, !0), this.reducePos), n < r.minRepeatTerm && this.storeNode(n, this.reducePos, this.reducePos, i ? 8 : 4, !0);
			return;
		}
		let o = this.stack.length - (t - 1) * 3 - (e & 262144 ? 6 : 0), s = o ? this.stack[o - 2] : this.p.ranges[0].from;
		n < r.minRepeatTerm && s == this.reducePos && this.reducePos < this.pos && (this.reducePos = this.pos);
		let c = this.reducePos - s;
		c >= 2e3 && !this.p.parser.nodeSet.types[n]?.isAnonymous && (s == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = c) : this.p.lastBigReductionSize < c && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = s, this.p.lastBigReductionSize = c));
		let l = o ? this.stack[o - 1] : 0, u = this.bufferBase + this.buffer.length - l;
		if (n < r.minRepeatTerm || e & 131072) {
			let e = r.stateFlag(this.state, 1) ? this.pos : this.reducePos;
			this.storeNode(n, s, e, u + 4, !0);
		}
		if (e & 262144) this.state = this.stack[o];
		else {
			let e = this.stack[o - 3];
			this.state = r.getGoto(e, n, !0);
		}
		for (; this.stack.length > o;) this.stack.pop();
		this.reduceContext(n, s);
	}
	storeNode(e, t, n, r = 4, i = !1) {
		if (e == 0 && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
			let e = this.buffer.length;
			if (e > 0 && this.buffer[e - 4] == 0 && this.buffer[e - 1] > -1) {
				if (t == n) return;
				if (this.buffer[e - 2] >= t) {
					this.buffer[e - 2] = n;
					return;
				}
			}
		}
		if (!i || this.pos == n) this.buffer.push(e, t, n, r);
		else {
			let i = this.buffer.length;
			if (i > 0 && (this.buffer[i - 4] != 0 || this.buffer[i - 1] < 0)) {
				let e = !1;
				for (let t = i; t > 0 && this.buffer[t - 2] > n; t -= 4) if (this.buffer[t - 1] >= 0) {
					e = !0;
					break;
				}
				if (e) for (; i > 0 && this.buffer[i - 2] > n;) this.buffer[i] = this.buffer[i - 4], this.buffer[i + 1] = this.buffer[i - 3], this.buffer[i + 2] = this.buffer[i - 2], this.buffer[i + 3] = this.buffer[i - 1], i -= 4, r > 4 && (r -= 4);
			}
			this.buffer[i] = e, this.buffer[i + 1] = t, this.buffer[i + 2] = n, this.buffer[i + 3] = r;
		}
	}
	shift(e, t, n, r) {
		if (e & 131072) this.pushState(e & 65535, this.pos);
		else if (e & 262144) this.pos = r, this.shiftContext(t, n), t <= this.p.parser.maxNode && this.buffer.push(t, n, r, 4);
		else {
			let { parser: i } = this.p;
			this.pos = r;
			let a = i.stateFlag(e, 1);
			!a && (r > n || t <= i.maxNode) && (this.reducePos = r), this.shiftContext(t, n), this.pushState(e, a ? n : Math.min(n, this.reducePos)), t <= i.maxNode && this.buffer.push(t, n, r, 4);
		}
	}
	apply(e, t, n, r) {
		e & 65536 ? this.reduce(e) : this.shift(e, t, n, r);
	}
	useNode(e, t, n) {
		let r = this.p.reused.length - 1;
		(r < 0 || this.p.reused[r] != e) && (this.p.reused.push(e), r++);
		let i = this.reducePos = this.pos = n + e.length;
		this.pushState(t, n), this.buffer.push(r, n, i, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, e, this, this.p.stream, this.pos - e.length));
	}
	split() {
		let t = this, n = t.buffer.length;
		for (n && t.buffer[n - 4] == 0 && (n -= 4); n > 0 && t.buffer[n - 2] > t.reducePos;) n -= 4;
		let r = t.buffer.slice(n), i = t.bufferBase + n;
		for (; t && i == t.bufferBase;) t = t.parent;
		return new e(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, r, i, this.curContext, this.lookAhead, t);
	}
	recoverByDelete(e, t) {
		let n = e <= this.p.parser.maxNode;
		n && this.storeNode(e, this.pos, t, 4), this.storeNode(0, this.pos, t, n ? 8 : 4), this.pos = this.reducePos = t, this.score -= 190;
	}
	canShift(e) {
		for (let t = new hE(this);;) {
			let n = this.p.parser.stateSlot(t.state, 4) || this.p.parser.hasAction(t.state, e);
			if (n == 0) return !1;
			if (!(n & 65536)) return !0;
			t.reduce(n);
		}
	}
	recoverByInsert(e) {
		if (this.stack.length >= 300) return [];
		let t = this.p.parser.nextStates(this.state);
		if (t.length > 8 || this.stack.length >= 120) {
			let n = [];
			for (let r = 0, i; r < t.length; r += 2) (i = t[r + 1]) != this.state && this.p.parser.hasAction(i, e) && n.push(t[r], i);
			if (this.stack.length < 120) for (let e = 0; n.length < 8 && e < t.length; e += 2) {
				let r = t[e + 1];
				n.some((e, t) => t & 1 && e == r) || n.push(t[e], r);
			}
			t = n;
		}
		let n = [];
		for (let e = 0; e < t.length && n.length < 4; e += 2) {
			let r = t[e + 1];
			if (r == this.state) continue;
			let i = this.split();
			i.pushState(r, this.pos), i.storeNode(0, i.pos, i.pos, 4, !0), i.shiftContext(t[e], this.pos), i.reducePos = this.pos, i.score -= 200, n.push(i);
		}
		return n;
	}
	forceReduce() {
		let { parser: e } = this.p, t = e.stateSlot(this.state, 5);
		if (!(t & 65536)) return !1;
		if (!e.validAction(this.state, t)) {
			let n = t >> 19, r = t & 65535, i = this.stack.length - n * 3;
			if (i < 0 || e.getGoto(this.stack[i], r, !1) < 0) {
				let e = this.findForcedReduction();
				if (e == null) return !1;
				t = e;
			}
			this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100;
		}
		return this.reducePos = this.pos, this.reduce(t), !0;
	}
	findForcedReduction() {
		let { parser: e } = this.p, t = [], n = (r, i) => {
			if (!t.includes(r)) return t.push(r), e.allActions(r, (t) => {
				if (!(t & 393216)) {
					if (t & 65536) {
						let n = (t >> 19) - i;
						if (n > 1) {
							let r = t & 65535, i = this.stack.length - n * 3;
							if (i >= 0 && e.getGoto(this.stack[i], r, !1) >= 0) return n << 19 | 65536 | r;
						}
					} else {
						let e = n(t, i + 1);
						if (e != null) return e;
					}
				}
			});
		};
		return n(this.state, 0);
	}
	forceAll() {
		for (; !this.p.parser.stateFlag(this.state, 2);) if (!this.forceReduce()) {
			this.storeNode(0, this.pos, this.pos, 4, !0);
			break;
		}
		return this;
	}
	get deadEnd() {
		if (this.stack.length != 3) return !1;
		let { parser: e } = this.p;
		return e.data[e.stateSlot(this.state, 1)] == 65535 && !e.stateSlot(this.state, 4);
	}
	restart() {
		this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0;
	}
	sameState(e) {
		if (this.state != e.state || this.stack.length != e.stack.length) return !1;
		for (let t = 0; t < this.stack.length; t += 3) if (this.stack[t] != e.stack[t]) return !1;
		return !0;
	}
	get parser() {
		return this.p.parser;
	}
	dialectEnabled(e) {
		return this.p.parser.dialect.flags[e];
	}
	shiftContext(e, t) {
		this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, e, this, this.p.stream, t));
	}
	reduceContext(e, t) {
		this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, e, this, this.p.stream, t));
	}
	emitContext() {
		let e = this.buffer.length - 1;
		(e < 0 || this.buffer[e] != -3) && this.storeNode(this.curContext.hash, this.reducePos, this.reducePos, -3, !0);
	}
	emitLookAhead() {
		let e = this.buffer.length - 1;
		(e < 0 || this.buffer[e] != -4) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4);
	}
	updateContext(e) {
		if (e != this.curContext.context) {
			let t = new mE(this.curContext.tracker, e);
			t.hash != this.curContext.hash && this.emitContext(), this.curContext = t;
		}
	}
	setLookAhead(e) {
		return e <= this.lookAhead ? !1 : (this.emitLookAhead(), this.lookAhead = e, !0);
	}
	close() {
		this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead();
	}
}, mE = class {
	constructor(e, t) {
		this.tracker = e, this.context = t, this.hash = e.strict ? e.hash(t) : 0;
	}
}, hE = class {
	constructor(e) {
		this.start = e, this.state = e.state, this.stack = e.stack, this.base = this.stack.length;
	}
	reduce(e) {
		let t = e & 65535, n = e >> 19;
		n == 0 ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= (n - 1) * 3;
		let r = this.start.p.parser.getGoto(this.stack[this.base - 3], t, !0);
		this.state = r;
	}
}, gE = class e {
	constructor(e, t, n) {
		this.stack = e, this.pos = t, this.index = n, this.buffer = e.buffer, this.index == 0 && this.maybeNext();
	}
	static create(t, n = t.bufferBase + t.buffer.length) {
		return new e(t, n, n - t.bufferBase);
	}
	maybeNext() {
		let e = this.stack.parent;
		e != null && (this.index = this.stack.bufferBase - e.bufferBase, this.stack = e, this.buffer = e.buffer);
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	next() {
		this.index -= 4, this.pos -= 4, this.index == 0 && this.maybeNext();
	}
	fork() {
		return new e(this.stack, this.pos, this.index);
	}
};
function _E(e, t = Uint16Array) {
	if (typeof e != "string") return e;
	let n = null;
	for (let r = 0, i = 0; r < e.length;) {
		let a = 0;
		for (;;) {
			let t = e.charCodeAt(r++), n = !1;
			if (t == 126) {
				a = 65535;
				break;
			}
			t >= 92 && t--, t >= 34 && t--;
			let i = t - 32;
			if (i >= 46 && (i -= 46, n = !0), a += i, n) break;
			a *= 46;
		}
		n ? n[i++] = a : n = new t(a);
	}
	return n;
}
var vE = class {
	constructor() {
		this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0;
	}
}, yE = new vE(), bE = class {
	constructor(e, t) {
		this.input = e, this.ranges = t, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = yE, this.rangeIndex = 0, this.pos = this.chunkPos = t[0].from, this.range = t[0], this.end = t[t.length - 1].to, this.readNext();
	}
	resolveOffset(e, t) {
		let n = this.range, r = this.rangeIndex, i = this.pos + e;
		for (; i < n.from;) {
			if (!r) return null;
			let e = this.ranges[--r];
			i -= n.from - e.to, n = e;
		}
		for (; t < 0 ? i > n.to : i >= n.to;) {
			if (r == this.ranges.length - 1) return null;
			let e = this.ranges[++r];
			i += e.from - n.to, n = e;
		}
		return i;
	}
	clipPos(e) {
		if (e >= this.range.from && e < this.range.to) return e;
		for (let t of this.ranges) if (t.to > e) return Math.max(e, t.from);
		return this.end;
	}
	peek(e) {
		let t = this.chunkOff + e, n, r;
		if (t >= 0 && t < this.chunk.length) n = this.pos + e, r = this.chunk.charCodeAt(t);
		else {
			let t = this.resolveOffset(e, 1);
			if (t == null) return -1;
			if ((n = t) >= this.chunk2Pos && n < this.chunk2Pos + this.chunk2.length) r = this.chunk2.charCodeAt(n - this.chunk2Pos);
			else {
				let e = this.rangeIndex, t = this.range;
				for (; t.to <= n;) t = this.ranges[++e];
				this.chunk2 = this.input.chunk(this.chunk2Pos = n), n + this.chunk2.length > t.to && (this.chunk2 = this.chunk2.slice(0, t.to - n)), r = this.chunk2.charCodeAt(0);
			}
		}
		return n >= this.token.lookAhead && (this.token.lookAhead = n + 1), r;
	}
	acceptToken(e, t = 0) {
		let n = t ? this.resolveOffset(t, -1) : this.pos;
		if (n == null || n < this.token.start) throw RangeError("Token end out of bounds");
		this.token.value = e, this.token.end = n;
	}
	acceptTokenTo(e, t) {
		this.token.value = e, this.token.end = t;
	}
	getChunk() {
		if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
			let { chunk: e, chunkPos: t } = this;
			this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = e, this.chunk2Pos = t, this.chunkOff = this.pos - this.chunkPos;
		} else {
			this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
			let e = this.input.chunk(this.pos), t = this.pos + e.length;
			this.chunk = t > this.range.to ? e.slice(0, this.range.to - this.pos) : e, this.chunkPos = this.pos, this.chunkOff = 0;
		}
	}
	readNext() {
		return this.next = this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? -1 : this.chunk.charCodeAt(this.chunkOff);
	}
	advance(e = 1) {
		for (this.chunkOff += e; this.pos + e >= this.range.to;) {
			if (this.rangeIndex == this.ranges.length - 1) return this.setDone();
			e -= this.range.to - this.pos, this.range = this.ranges[++this.rangeIndex], this.pos = this.range.from;
		}
		return this.pos += e, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext();
	}
	setDone() {
		return this.pos = this.chunkPos = this.end, this.range = this.ranges[this.rangeIndex = this.ranges.length - 1], this.chunk = "", this.next = -1;
	}
	reset(e, t) {
		if (t ? (this.token = t, t.start = e, t.lookAhead = e + 1, t.value = t.extended = -1) : this.token = yE, this.pos != e) {
			if (this.pos = e, e == this.end) return this.setDone(), this;
			for (; e < this.range.from;) this.range = this.ranges[--this.rangeIndex];
			for (; e >= this.range.to;) this.range = this.ranges[++this.rangeIndex];
			e >= this.chunkPos && e < this.chunkPos + this.chunk.length ? this.chunkOff = e - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext();
		}
		return this;
	}
	read(e, t) {
		if (e >= this.chunkPos && t <= this.chunkPos + this.chunk.length) return this.chunk.slice(e - this.chunkPos, t - this.chunkPos);
		if (e >= this.chunk2Pos && t <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(e - this.chunk2Pos, t - this.chunk2Pos);
		if (e >= this.range.from && t <= this.range.to) return this.input.read(e, t);
		let n = "";
		for (let r of this.ranges) {
			if (r.from >= t) break;
			r.to > e && (n += this.input.read(Math.max(r.from, e), Math.min(r.to, t)));
		}
		return n;
	}
}, xE = class {
	constructor(e, t) {
		this.data = e, this.id = t;
	}
	token(e, t) {
		let { parser: n } = t.p;
		wE(this.data, e, t, this.id, n.data, n.tokenPrecTable);
	}
};
xE.prototype.contextual = xE.prototype.fallback = xE.prototype.extend = !1;
var SE = class {
	constructor(e, t, n) {
		this.precTable = t, this.elseToken = n, this.data = typeof e == "string" ? _E(e) : e;
	}
	token(e, t) {
		let n = e.pos, r = 0;
		for (;;) {
			let n = e.next < 0, i = e.resolveOffset(1, 1);
			if (wE(this.data, e, t, 0, this.data, this.precTable), e.token.value > -1) break;
			if (this.elseToken == null) return;
			if (n || r++, i == null) break;
			e.reset(i, e.token);
		}
		r && (e.reset(n, e.token), e.acceptToken(this.elseToken, r));
	}
};
SE.prototype.contextual = xE.prototype.fallback = xE.prototype.extend = !1;
var CE = class {
	constructor(e, t = {}) {
		this.token = e, this.contextual = !!t.contextual, this.fallback = !!t.fallback, this.extend = !!t.extend;
	}
};
function wE(e, t, n, r, i, a) {
	let o = 0, s = 1 << r, { dialect: c } = n.p.parser;
	e: for (; (s & e[o]) != 0;) {
		let n = e[o + 1];
		for (let r = o + 3; r < n; r += 2) if ((e[r + 1] & s) > 0) {
			let n = e[r];
			if (c.allows(n) && (t.token.value == -1 || t.token.value == n || EE(n, t.token.value, i, a))) {
				t.acceptToken(n);
				break;
			}
		}
		let r = t.next, l = 0, u = e[o + 2];
		if (t.next < 0 && u > l && e[n + u * 3 - 3] == 65535) o = e[n + u * 3 - 1];
		else {
			for (; l < u;) {
				let i = l + u >> 1, a = n + i + (i << 1), s = e[a], c = e[a + 1] || 65536;
				if (r < s) u = i;
				else if (r >= c) l = i + 1;
				else {
					o = e[a + 2], t.advance();
					continue e;
				}
			}
			break;
		}
	}
}
function TE(e, t, n) {
	for (let r = t, i; (i = e[r]) != 65535; r++) if (i == n) return r - t;
	return -1;
}
function EE(e, t, n, r) {
	let i = TE(n, r, t);
	return i < 0 || TE(n, r, e) < i;
}
var eD = typeof process < "u" && process.env && /\bparse\b/.test(process.env.LOG), tD = null;
function nD(e, t, n) {
	let r = e.cursor(K.IncludeAnonymous);
	for (r.moveTo(t);;) if (!(n < 0 ? r.childBefore(t) : r.childAfter(t))) for (;;) {
		if ((n < 0 ? r.to < t : r.from > t) && !r.type.isError) return n < 0 ? Math.max(0, Math.min(r.to - 1, t - 25)) : Math.min(e.length, Math.max(r.from + 1, t + 25));
		if (n < 0 ? r.prevSibling() : r.nextSibling()) break;
		if (!r.parent()) return n < 0 ? 0 : e.length;
	}
}
var rD = class {
	constructor(e, t) {
		this.fragments = e, this.minRepeat = t, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.lastRepeat = null, this.lastRepeatPos = -1, this.nextFragment();
	}
	nextFragment() {
		let e = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
		if (e) {
			for (this.safeFrom = e.openStart ? nD(e.tree, e.from + e.offset, 1) - e.offset : e.from, this.safeTo = e.openEnd ? nD(e.tree, e.to + e.offset, -1) - e.offset : e.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
			this.trees.push(e.tree), this.start.push(-e.offset), this.index.push(0), this.nextStart = this.safeFrom;
		} else this.nextStart = 1e9;
	}
	nodeAt(e) {
		if (e < this.nextStart) return null;
		for (; this.fragment && this.safeTo <= e;) this.nextFragment();
		if (!this.fragment) return null;
		for (;;) {
			let t = this.trees.length - 1;
			if (t < 0) return this.nextFragment(), null;
			if (e < this.safeFrom) return null;
			let n = this.trees[t], r = this.index[t];
			if (r == n.children.length) {
				this.trees.pop(), this.start.pop(), this.index.pop();
				continue;
			}
			let i = n.children[r], a = this.start[t] + n.positions[r];
			if (a > e) return this.nextStart = a, null;
			if (i instanceof q) {
				let n = a > this.lastRepeatPos && i.type.id >= this.minRepeat;
				if (a == e || n) {
					let t = a + i.length, r;
					if (a >= this.safeFrom && t <= this.safeTo && (!(r = i.prop(G.lookAhead)) || t + r < this.fragment.to) && (n && (this.lastRepeat = i, this.lastRepeatPos = a), a == e)) return i;
				}
				this.index[t]++, a + i.length >= Math.max(this.safeFrom, e) && (this.trees.push(i), this.start.push(a), this.index.push(0));
			} else this.index[t]++, this.nextStart = a + i.length;
		}
	}
}, iD = class {
	constructor(e, t) {
		this.stream = t, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = e.tokenizers.map((e) => new vE());
	}
	getActions(e) {
		let t = 0, n = null, { parser: r } = e.p, { tokenizers: i } = r, a = r.stateSlot(e.state, 3), o = e.curContext ? e.curContext.hash : 0, s = 0;
		for (let r = 0; r < i.length; r++) {
			if (!(1 << r & a)) continue;
			let c = i[r], l = this.tokens[r];
			if ((!n || c.fallback) && ((c.contextual || l.start != e.pos || l.mask != a || l.context != o) && (this.updateCachedToken(l, c, e), l.mask = a, l.context = o), l.lookAhead > l.end + 25 && (s = Math.max(l.lookAhead, s)), l.value != 0)) {
				let r = t;
				if (l.extended > -1 && (t = this.addActions(e, l.extended, l.end, t)), t = this.addActions(e, l.value, l.end, t), !c.extend && (n = l, t > r)) break;
			}
		}
		for (; this.actions.length > t;) this.actions.pop();
		return s && e.setLookAhead(s), !n && e.pos == this.stream.end && (n = new vE(), n.value = e.p.parser.eofTerm, n.start = n.end = e.pos, t = this.addActions(e, n.value, n.end, t)), this.mainToken = n, this.actions;
	}
	getMainToken(e) {
		if (this.mainToken) return this.mainToken;
		let t = new vE(), { pos: n, p: r } = e;
		return t.start = n, t.end = Math.min(n + 1, r.stream.end), t.value = n == r.stream.end ? r.parser.eofTerm : 0, t;
	}
	updateCachedToken(e, t, n) {
		let r = this.stream.clipPos(n.pos);
		if (t.token(this.stream.reset(r, e), n), e.value > -1) {
			let { parser: t } = n.p;
			for (let r = 0; r < t.specialized.length; r++) if (t.specialized[r] == e.value) {
				let i = t.specializers[r](this.stream.read(e.start, e.end), n);
				if (i >= 0 && n.p.parser.dialect.allows(i >> 1)) {
					i & 1 ? e.extended = i >> 1 : e.value = i >> 1;
					break;
				}
			}
		} else e.value = 0, e.end = this.stream.clipPos(r + 1);
	}
	putAction(e, t, n, r) {
		for (let t = 0; t < r; t += 3) if (this.actions[t] == e) return r;
		return this.actions[r++] = e, this.actions[r++] = t, this.actions[r++] = n, r;
	}
	addActions(e, t, n, r) {
		let { state: i } = e, { parser: a } = e.p, { data: o } = a;
		for (let e = 0; e < 2; e++) for (let s = a.stateSlot(i, e ? 2 : 1);; s += 3) {
			if (o[s] == 65535) {
				if (o[s + 1] == 1) s = fD(o, s + 2);
				else {
					r == 0 && o[s + 1] == 2 && (r = this.putAction(fD(o, s + 2), t, n, r));
					break;
				}
			}
			o[s] == t && (r = this.putAction(fD(o, s + 1), t, n, r));
		}
		return r;
	}
}, aD = class {
	constructor(e, t, n, r) {
		this.parser = e, this.input = t, this.ranges = r, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new bE(t, r), this.tokens = new iD(e, this.stream), this.topTerm = e.top[1];
		let { from: i } = r[0];
		this.stacks = [pE.start(this, e.top[0], i)], this.fragments = n.length && this.stream.end - i > e.bufferLength * 4 ? new rD(n, e.minRepeatTerm) : null;
	}
	get parsedPos() {
		return this.minStackPos;
	}
	advance() {
		let e = this.stacks, t = this.minStackPos, n = this.stacks = [], r, i;
		if (this.bigReductionCount > 300 && e.length == 1) {
			let [t] = e;
			for (; t.forceReduce() && t.stack.length && t.stack[t.stack.length - 2] >= this.lastBigReductionStart;);
			this.bigReductionCount = this.lastBigReductionSize = 0;
		}
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			for (;;) {
				if (this.tokens.mainToken = null, o.pos > t) n.push(o);
				else if (this.advanceStack(o, n, e)) continue;
				else {
					r || (r = [], i = []), r.push(o);
					let e = this.tokens.getMainToken(o);
					i.push(e.value, e.end);
				}
				break;
			}
		}
		if (!n.length) {
			let e = r && function(e) {
				let t = null;
				for (let n of e) {
					let e = n.p.stoppedAt;
					(n.pos == n.p.stream.end || e != null && n.pos > e) && n.p.parser.stateFlag(n.state, 2) && (!t || t.score < n.score) && (t = n);
				}
				return t;
			}(r);
			if (e) return eD && console.log("Finish with " + this.stackID(e)), this.stackToTree(e);
			if (this.parser.strict) throw eD && r && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), SyntaxError("No parse at " + t);
			this.recovering ||= 5;
		}
		if (this.recovering && r) {
			let e = this.stoppedAt != null && r[0].pos > this.stoppedAt ? r[0] : this.runRecovery(r, i, n);
			if (e) return eD && console.log("Force-finish " + this.stackID(e)), this.stackToTree(e.forceAll());
		}
		if (this.recovering) {
			let e = this.recovering == 1 ? 1 : this.recovering * 3;
			if (n.length > e) for (n.sort((e, t) => t.score - e.score); n.length > e;) n.pop();
			n.some((e) => e.reducePos > t) && this.recovering--;
		} else if (n.length > 1) {
			e: for (let e = 0; e < n.length - 1; e++) {
				let t = n[e];
				for (let r = e + 1; r < n.length; r++) {
					let i = n[r];
					if (t.sameState(i) || t.buffer.length > 500 && i.buffer.length > 500) {
						if ((t.score - i.score || t.buffer.length - i.buffer.length) > 0) n.splice(r--, 1);
						else {
							n.splice(e--, 1);
							continue e;
						}
					}
				}
			}
			n.length > 12 && (n.sort((e, t) => t.score - e.score), n.splice(12, n.length - 12));
		}
		this.minStackPos = n[0].pos;
		for (let e = 1; e < n.length; e++) n[e].pos < this.minStackPos && (this.minStackPos = n[e].pos);
		return null;
	}
	stopAt(e) {
		if (this.stoppedAt != null && this.stoppedAt < e) throw RangeError("Can't move stoppedAt forward");
		this.stoppedAt = e;
	}
	tryReuse(e, t, n, r) {
		if (!n) return null;
		let i = e.curContext && e.curContext.tracker.strict, a = i ? e.curContext.hash : 0;
		for (; n;) {
			let o = this.parser.nodeSet.types[n.type.id] == n.type ? this.parser.getGoto(e.state, n.type.id) : -1;
			if (o > -1 && n.length && (!i || (n.prop(G.contextHash) || 0) == a)) return e.useNode(n, o, t), n;
			if (n.children.length == 0 || n.positions[0] > 0) break;
			let s = n.children[0];
			if (s instanceof q && (!r || s.type.id >= this.parser.minRepeatTerm)) n = s;
			else break;
		}
		return null;
	}
	advanceStack(e, t, n) {
		let r = e.pos, { parser: i } = this, a = eD ? this.stackID(e) + " -> " : "";
		if (this.stoppedAt != null && r > this.stoppedAt) return e.forceReduce() ? e : null;
		if (this.fragments) {
			let t = e.reducePos < r && e.buffer.length && e.buffer[e.buffer.length - 2] <= e.reducePos && this.fragments.lastRepeatPos == e.reducePos && this.tryReuse(e, e.reducePos, this.fragments.lastRepeat, !0) || this.tryReuse(e, r, this.fragments.nodeAt(r), !1);
			if (t) return eD && console.log(a + this.stackID(e) + ` (via reuse of ${i.getName(t.type.id)})`), !0;
		}
		let o = i.stateSlot(e.state, 4);
		if (o > 0) return e.reduce(o), eD && console.log(a + this.stackID(e) + ` (via always-reduce ${i.getName(o & 65535)})`), !0;
		if (e.stack.length >= 8400) for (; e.stack.length > 6e3 && e.forceReduce(););
		let s = this.tokens.getActions(e);
		for (let o = 0; o < s.length;) {
			let c = s[o++], l = s[o++], u = s[o++], d = o == s.length || !n, f = d ? e : e.split(), p = this.tokens.mainToken;
			if (f.apply(c, l, p ? p.start : f.pos, u), eD && console.log(a + this.stackID(f) + ` (via ${c & 65536 ? `reduce of ${i.getName(c & 65535)}` : "shift"} for ${i.getName(l)} @ ${r}${f == e ? "" : ", split"})`), d) return !0;
			f.pos > r ? t.push(f) : n.push(f);
		}
		return !1;
	}
	advanceFully(e, t) {
		let n = e.pos;
		for (;;) {
			if (!this.advanceStack(e, null, null)) return !1;
			if (e.pos > n) return oD(e, t), !0;
		}
	}
	runRecovery(e, t, n) {
		let r = null, i = !1;
		for (let a = 0; a < e.length; a++) {
			let o = e[a], s = t[a << 1], c = t[(a << 1) + 1], l = eD ? this.stackID(o) + " -> " : "";
			if (o.deadEnd && (i || (i = !0, o.restart(), eD && console.log(l + this.stackID(o) + " (restarted)"), this.advanceFully(o, n)))) continue;
			let u = o.split(), d = l;
			for (let e = 0; e < 10 && u.forceReduce() && (eD && console.log(d + this.stackID(u) + " (via force-reduce)"), !this.advanceFully(u, n)); e++) eD && (d = this.stackID(u) + " -> ");
			for (let e of o.recoverByInsert(s)) eD && console.log(l + this.stackID(e) + " (via recover-insert)"), this.advanceFully(e, n);
			this.stream.end > o.pos ? (c == o.pos && (c++, s = 0), o.recoverByDelete(s, c), eD && console.log(l + this.stackID(o) + ` (via recover-delete ${this.parser.getName(s)})`), oD(o, n)) : (!r || r.score < u.score) && (r = u);
		}
		return r;
	}
	stackToTree(e) {
		return e.close(), q.build({
			buffer: gE.create(e),
			nodeSet: this.parser.nodeSet,
			topID: this.topTerm,
			maxBufferLength: this.parser.bufferLength,
			reused: this.reused,
			start: this.ranges[0].from,
			length: e.pos - this.ranges[0].from,
			minRepeatType: this.parser.minRepeatTerm
		});
	}
	stackID(e) {
		let t = (tD ||= /* @__PURE__ */ new WeakMap()).get(e);
		return t || tD.set(e, t = String.fromCodePoint(this.nextStackID++)), t + e;
	}
};
function oD(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (r.pos == e.pos && r.sameState(e)) {
			t[n].score < e.score && (t[n] = e);
			return;
		}
	}
	t.push(e);
}
var sD = class {
	constructor(e, t, n) {
		this.source = e, this.flags = t, this.disabled = n;
	}
	allows(e) {
		return !this.disabled || this.disabled[e] == 0;
	}
}, cD = (e) => e;
function lD(e) {
	return e ? e.length < 3 ? e : (t, n, r, i, a) => e(t, n, r, i.reset(a)) : cD;
}
var uD = class {
	constructor(e) {
		this.start = e.start, this.shift = lD(e.shift), this.reduce = lD(e.reduce), this.reuse = lD(e.reuse), this.hash = e.hash || (() => 0), this.strict = e.strict !== !1;
	}
}, dD = class e extends v8 {
	constructor(e) {
		if (super(), this.wrappers = [], e.version != 14) throw RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`);
		let t = e.nodeNames.split(" ");
		this.minRepeatTerm = t.length;
		for (let n = 0; n < e.repeatNodeCount; n++) t.push("");
		let n = Object.keys(e.topRules).map((t) => e.topRules[t][1]), r = [];
		for (let e = 0; e < t.length; e++) r.push([]);
		function i(e, t, n) {
			r[e].push([t, t.deserialize(String(n))]);
		}
		if (e.nodeProps) for (let t of e.nodeProps) {
			let e = t[0];
			typeof e == "string" && (e = G[e]);
			for (let n = 1; n < t.length;) {
				let r = t[n++];
				if (r >= 0) i(r, e, t[n++]);
				else {
					let a = t[n + -r];
					for (let o = -r; o > 0; o--) i(t[n++], e, a);
					n++;
				}
			}
		}
		this.nodeSet = new Sb(t.map((t, i) => xb.define({
			name: i >= this.minRepeatTerm ? void 0 : t,
			id: i,
			props: r[i],
			top: n.indexOf(i) > -1,
			error: i == 0,
			skipped: e.skippedNodes && e.skippedNodes.indexOf(i) > -1
		}))), e.propSources && (this.nodeSet = this.nodeSet.extend(...e.propSources)), this.strict = !1, this.bufferLength = gb;
		let a = _E(e.tokenData);
		this.context = e.context, this.specializerSpecs = e.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
		for (let e = 0; e < this.specializerSpecs.length; e++) this.specialized[e] = this.specializerSpecs[e].term;
		this.specializers = this.specializerSpecs.map(pD), this.states = _E(e.states, Uint32Array), this.data = _E(e.stateData), this.goto = _E(e.goto), this.maxTerm = e.maxTerm, this.tokenizers = e.tokenizers.map((e) => typeof e == "number" ? new xE(a, e) : e), this.topRules = e.topRules, this.dialects = e.dialects || {}, this.dynamicPrecedences = e.dynamicPrecedences || null, this.tokenPrecTable = e.tokenPrec, this.termNames = e.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]];
	}
	createParse(e, t, n) {
		let r = new aD(this, e, t, n);
		for (let i of this.wrappers) r = i(r, e, t, n);
		return r;
	}
	getGoto(e, t, n = !1) {
		let r = this.goto;
		if (t >= r[0]) return -1;
		for (let i = r[t + 1];;) {
			let t = r[i++], a = t & 1, o = r[i++];
			if (a && n) return o;
			for (let n = i + (t >> 1); i < n; i++) if (r[i] == e) return o;
			if (a) return -1;
		}
	}
	hasAction(e, t) {
		let n = this.data;
		for (let r = 0; r < 2; r++) for (let i = this.stateSlot(e, r ? 2 : 1), a;; i += 3) {
			if ((a = n[i]) == 65535) {
				if (n[i + 1] == 1) a = n[i = fD(n, i + 2)];
				else if (n[i + 1] == 2) return fD(n, i + 2);
				else break;
			}
			if (a == t || a == 0) return fD(n, i + 1);
		}
		return 0;
	}
	stateSlot(e, t) {
		return this.states[e * 6 + t];
	}
	stateFlag(e, t) {
		return (this.stateSlot(e, 0) & t) > 0;
	}
	validAction(e, t) {
		return !!this.allActions(e, (e) => e == t || null);
	}
	allActions(e, t) {
		let n = this.stateSlot(e, 4), r = n ? t(n) : void 0;
		for (let n = this.stateSlot(e, 1); r == null; n += 3) {
			if (this.data[n] == 65535) {
				if (this.data[n + 1] == 1) n = fD(this.data, n + 2);
				else break;
			}
			r = t(fD(this.data, n + 1));
		}
		return r;
	}
	nextStates(e) {
		let t = [];
		for (let n = this.stateSlot(e, 1);; n += 3) {
			if (this.data[n] == 65535) {
				if (this.data[n + 1] == 1) n = fD(this.data, n + 2);
				else break;
			}
			if (!(this.data[n + 2] & 1)) {
				let e = this.data[n + 1];
				t.some((t, n) => n & 1 && t == e) || t.push(this.data[n], e);
			}
		}
		return t;
	}
	configure(t) {
		let n = Object.assign(Object.create(e.prototype), this);
		if (t.props && (n.nodeSet = this.nodeSet.extend(...t.props)), t.top) {
			let e = this.topRules[t.top];
			if (!e) throw RangeError(`Invalid top rule name ${t.top}`);
			n.top = e;
		}
		return t.tokenizers && (n.tokenizers = this.tokenizers.map((e) => {
			let n = t.tokenizers.find((t) => t.from == e);
			return n ? n.to : e;
		})), t.specializers && (n.specializers = this.specializers.slice(), n.specializerSpecs = this.specializerSpecs.map((e, r) => {
			let i = t.specializers.find((t) => t.from == e.external);
			if (!i) return e;
			let a = Object.assign(Object.assign({}, e), { external: i.to });
			return n.specializers[r] = pD(a), a;
		})), t.contextTracker && (n.context = t.contextTracker), t.dialect && (n.dialect = this.parseDialect(t.dialect)), t.strict != null && (n.strict = t.strict), t.wrap && (n.wrappers = n.wrappers.concat(t.wrap)), t.bufferLength != null && (n.bufferLength = t.bufferLength), n;
	}
	hasWrappers() {
		return this.wrappers.length > 0;
	}
	getName(e) {
		return this.termNames ? this.termNames[e] : String(e <= this.maxNode && this.nodeSet.types[e].name || e);
	}
	get eofTerm() {
		return this.maxNode + 1;
	}
	get topNode() {
		return this.nodeSet.types[this.top[1]];
	}
	dynamicPrecedence(e) {
		let t = this.dynamicPrecedences;
		return t == null ? 0 : t[e] || 0;
	}
	parseDialect(e) {
		let t = Object.keys(this.dialects), n = t.map(() => !1);
		if (e) for (let r of e.split(" ")) {
			let e = t.indexOf(r);
			if (e < 0) throw Error(`Undefined dialect ${r} specified`);
			n[e] = !0;
		}
		let r = null;
		for (let e = 0; e < t.length; e++) if (!n[e]) for (let n = this.dialects[t[e]], i; (i = this.data[n++]) != 65535;) (r ||= new Uint8Array(this.maxTerm + 1))[i] = 1;
		return new sD(e, n, r);
	}
	static deserialize(t) {
		return new e(t);
	}
};
function fD(e, t) {
	return e[t] | e[t + 1] << 16;
}
function pD(e) {
	if (e.external) {
		let t = +!!e.extend;
		return (n, r) => e.external(n, r) << 1 | t;
	}
	return e.get;
}
// node_modules/@lezer/css/dist/index.js
var mD = 148, hD = 1, gD = 2, _D = 152, vD = [
	9,
	10,
	11,
	12,
	13,
	32,
	133,
	160,
	5760,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8199,
	8200,
	8201,
	8202,
	8232,
	8233,
	8239,
	8287,
	12288
], yD = 58, bD = 40, xD = 95, SD = 91, CD = 45, wD = 46, TD = 35, ED = 37, eO = 38, tO = 92, nO = 10, rO = 42;
function iO(e) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 161;
}
function aO(e) {
	return e >= 48 && e <= 57;
}
function oO(e) {
	return aO(e) || e >= 97 && e <= 102 || e >= 65 && e <= 70;
}
var sO = (e, t, n) => (r, i) => {
	for (let a = !1, o = 0, s = 0;; s++) {
		let { next: c } = r;
		if (iO(c) || c == CD || c == xD || a && aO(c)) !a && (c != CD || s > 0) && (a = !0), o === s && c == CD && o++, r.advance();
		else if (c == tO && r.peek(1) != nO) {
			if (r.advance(), oO(r.next)) {
				do
					r.advance();
				while (oO(r.next));
				r.next == 32 && r.advance();
			} else r.next > -1 && r.advance();
			a = !0;
		} else {
			a && r.acceptToken(o >= 2 && i.canShift(gD) ? t : c == bD ? n : e);
			break;
		}
	}
}, cO = new CE(sO(149, gD, 150), { contextual: !0 }), lO = new CE(sO(151, 3, 4), { contextual: !0 }), uO = new CE((e) => {
	if (vD.includes(e.peek(-1))) {
		let { next: t } = e;
		(iO(t) || t == xD || t == TD || t == wD || t == rO || t == SD || t == yD && iO(e.peek(1)) || t == CD || t == eO) && e.acceptToken(mD);
	}
}), dO = new CE((e) => {
	if (!vD.includes(e.peek(-1))) {
		let { next: t } = e;
		if (t == ED && (e.advance(), e.acceptToken(hD)), iO(t)) {
			do
				e.advance();
			while (iO(e.next) || aO(e.next));
			e.acceptToken(hD);
		}
	}
});
function fO(e) {
	let t = e.length;
	return (t == 4 || t == 5 || t == 7 || t == 9) && /^#[a-f\d]+$/i.test(e) ? _D : -1;
}
var pO = px({
	"AtKeyword import charset namespace keyframes media supports font-feature-values": Y.definitionKeyword,
	"from to selector scope MatchFlag": Y.keyword,
	NamespaceName: Y.namespace,
	KeyframeName: Y.labelName,
	KeyframeRangeName: Y.operatorKeyword,
	TagName: Y.tagName,
	ClassName: Y.className,
	PseudoClassName: Y.constant(Y.className),
	IdName: Y.labelName,
	"FeatureName PropertyName": Y.propertyName,
	AttributeName: Y.attributeName,
	NumberLiteral: Y.number,
	KeywordQuery: Y.keyword,
	UnaryQueryOp: Y.operatorKeyword,
	"CallTag ValueName FontName": Y.atom,
	VariableName: Y.variableName,
	Callee: Y.operatorKeyword,
	Unit: Y.unit,
	"UniversalSelector NestingSelector": Y.definitionOperator,
	"MatchOp CompareOp": Y.compareOperator,
	"ChildOp SiblingOp, LogicOp": Y.logicOperator,
	BinOp: Y.arithmeticOperator,
	Important: Y.modifier,
	Comment: Y.blockComment,
	ColorLiteral: Y.color,
	"ParenthesizedContent StringLiteral": Y.string,
	":": Y.punctuation,
	PseudoOp: Y.derefOperator,
	"; , |": Y.separator,
	"( )": Y.paren,
	"[ ]": Y.squareBracket,
	"{ }": Y.brace
}), mO = {
	__proto__: null,
	lang: 44,
	"nth-child": 44,
	"nth-last-child": 44,
	"nth-of-type": 44,
	"nth-last-of-type": 44,
	dir: 44,
	"host-context": 44,
	if: 88,
	url: 158,
	"url-prefix": 158,
	domain: 158,
	regexp: 158
}, hO = {
	__proto__: null,
	or: 102,
	and: 102,
	not: 112,
	only: 112,
	layer: 212
}, gO = {
	__proto__: null,
	selector: 118,
	style: 124,
	layer: 208
}, _O = {
	__proto__: null,
	"@import": 204,
	"@media": 216,
	"@charset": 220,
	"@namespace": 224,
	"@keyframes": 230,
	"@supports": 242,
	"@scope": 246,
	"@font-feature-values": 252
}, vO = {
	__proto__: null,
	to: 249
}, yO = dD.deserialize({
	version: 14,
	states: "MrQYQdOOO$TQdOOP$[O`OOO%XQaO'#CfOOQP'#Ce'#CeO%`QdO'#CgO%eQ`O'#CgO%jQaO'#FrO&eQdO'#CkO'XQaO'#CcO'cQdO'#CnOOQP'#ES'#ESOOQP'#ER'#ERO'nQdO'#ETO'yQdO'#E[O'yQdO'#E_OOQP'#Fr'#FrO)`QhO'#FQOOQS'#Fq'#FqOOQS'#FT'#FTQYQdOOO)gQdO'#EeO*vQhO'#EkO)gQdO'#EmO*}QdO'#EoO+YQdO'#ErO*[QhO'#ExO+bQdO'#EzO+mQdO'#E}O+rQaO'#CfO+yQ`O'#EbO,OQ`O'#GPO,ZQdO'#GPQOQ`OOP,eO&jO'#CaPOOO)CAa)CAaOOQP'#Ci'#CiOOQP,59R,59RO%`QdO,59ROOQP'#Cm'#CmOOQP,59V,59VO&eQdO,59VO,pQdO,59YOOQP,5:m,5:mO'nQdO,5:oO'yQdO,5:vO'yQdO,5:xO'yQdO,5:yO'yQdO'#F[O,{Q`O,58}O-TQdO'#EaOOQS,58},58}OOQP'#Cq'#CqOOQO'#EP'#EPOOQP,59Y,59YO-[Q`O,59YO-aQ`O,59YO-fQpO'#EUO-qQdO'#EVO-vQ`O'#EVO-{QpO,5:oO.iQaO,5:vO/PQaO,5:yOOQW'#D]'#D]O0OQhO'#DgO0cQhO,5;lO*[QhO'#DeO0pQ`O'#DnO0uQhO'#D{OOQW'#Fx'#FxOOQS,5;l,5;lO0zQ`O'#DhO1PQ`O'#DkOOQS-E9R-E9ROOQ['#Cv'#CvO1UQdO'#CwO1iQdO'#C|O1|QdO'#DPOOQ['#DQ'#DQO2aQ!pO'#DRO4jQ!jO,5;POOQO'#DW'#DWO-aQ`O'#DVO4zQ!nO'#FuO6}Q`O'#DXO7SQ`O'#D|OOQ['#Fu'#FuO7XQhO'#GSO7gQ`O,5;VO7lQ!bO,5;XOOQS'#Eq'#EqO7tQ`O,5;ZO7yQdO,5;ZOOQO'#Et'#EtO8RQ`O,5;^O8WQhO,5;dO'yQdO'#DjOOQS,5;f,5;fO0zQ`O,5;fO8`QdO,5;fOOQS'#Fc'#FcO8hQdO'#FPO7gQ`O,5;iO8pQdO,5:|O9QQdO'#F^O9_Q`O,5<kO9_Q`O,5<kPOOO'#FS'#FSP9jO&jO,58{POOO,58{,58{OOQP1G.m1G.mOOQP1G.q1G.qOOQP1G.t1G.tO-[Q`O1G.tO-aQ`O1G.tO9uQpO1G0ZO9}QaO1G0bO:eQaO1G0dO:{QaO1G0eO;cQaO,5;vOOQO-E9Y-E9YOOQS1G.i1G.iO;mQ`O,5:{O;rQdO'#EQO;yQdO'#CuOOQO'#EX'#EXOOQO,5:q,5:qO-qQdO,5:qOOQP1G0Z1G0ZO)gQdO1G0ZO<QQ!jO'#D]O<`Q!bO,59xO<hQhO,5:ROOQO'#Dc'#DcOOQO'#Fy'#FyO<cQ!bO,59|O<pQhO'#FdO*[QhO,59zO*[QhO'#FdO=hQhO1G1WOOQS1G1W1G1WO=rQhO,5:PO>mQhO'#DoOOQW,5:Y,5:YOOQW,5:g,5:gOOQW,5:S,5:SO>wQhO,5:VO?cQ!fO'#FvOOQS'#Fv'#FvOOQS'#FV'#FVO@pQdO,59cOOQ[,59c,59cOATQdO,59hOOQ[,59h,59hOAhQdO,59kOOQ[,59k,59kOOQ[,59m,59mO)gQdO,59oOA{QhO'#EgOOQW'#Eg'#EgOBjQ`O1G0kO4sQhO1G0kOOQ[,59q,59qO*[QhO'#DZOOQ[,59s,59sOBoQ#tO,5:hOBzQhO'#F`OCXQ`O,5<nOOQS1G0q1G0qOOQS1G0s1G0sOOQS1G0u1G0uOCdQ`O1G0uOCiQdO'#EuOOQS1G0x1G0xOOQS1G1O1G1OOCtQaO,5:UO7gQ`O1G1QOOQS1G1Q1G1QO0zQ`O1G1QOOQS-E9a-E9aOOQS1G1T1G1TOC{Q!fO1G0hODcQ`O'#EdOOQO1G0h1G0hOOQO,5;x,5;xODhQdO,5;xOOQO-E9[-E9[ODuQ`O1G2VPOOO-E9Q-E9QPOOO1G.g1G.gOOQP7+$`7+$`OOQP7+%u7+%uO)gQdO7+%uOOQS1G0g1G0gOEQQaO'#F}OE[Q`O,5:lOEaQ!fO'#FUOF_QdO'#FtOFiQ`O,59aOOQO1G0]1G0]OFnQ!bO7+%uO)gQdO1G/dOFyQhO1G/hOOQW1G/m1G/mOOQW1G/f1G/fOG[QhO,5<OOOQW-E9b-E9bOOQS7+&r7+&rOHSQhO'#D]OHbQhO'#F|OHmQ`O'#F|OHrQ`O,5:ZOHwQ!bO'#D_O>wQhO'#DmOISQhO'#DsOI[QhO'#DuOIaQ!jO'#F{OOQO'#F{'#F{OIlQ`O'#DxOItQ!bO'#DzOOQO'#Fz'#FzOIyQ`O1G/qOOQS-E9T-E9TOOQ[1G.}1G.}OOQ[1G/S1G/SOOQ[1G/V1G/VOOQ[1G/Z1G/ZOJOQdO,5;ROOQS7+&V7+&VOJTQ`O7+&VOJYQhO'#D[OJbQ`O,59uO*[QhO,59uOOQ[1G0S1G0SOJjQ`O1G0SOJoQhO,5;zOOQO-E9^-E9^OOQS7+&a7+&aOJ}QbO'#DROOQO'#Ew'#EwOK]Q`O'#EvOOQO'#Ev'#EvOKhQ`O'#FaOKpQdO,5;aOOQS,5;a,5;aOOQ[1G/p1G/pOOQS7+&l7+&lO7gQ`O7+&lOK{Q!fO'#F]O)gQdO'#F]OMSQdO7+&SOOQO7+&S7+&SOOQO,5;O,5;OOOQO1G1d1G1dOMgQ!bO<<IaOMrQdO'#FZOM|Q`O,5<iOOQP1G0W1G0WOOQS-E9S-E9SONUQdO'#FYON`Q`O,5<`OOQ]1G.{1G.{OOQP<<Ia<<IaONhQ`O<<IaONmQdO7+%OOOQO'#D_'#D_ONtQ!bO7+%SON|QhO'#FXO! ZQ`O,5<hO)gQdO,5<hOOQW1G/u1G/uO! cQ`O,5:XO>wQhO'#DtOOQO,5:_,5:_O! hQhO,5:aO! pQhO,5:fO)gQdO,5:dOOQW7+%]7+%]OOQO'#Ei'#EiO! wQ`O1G0mOOQS<<Iq<<IqO)gQdO,59vO!!kQhO1G/aOOQ[1G/a1G/aO!!rQ`O1G/aOOQW-E9U-E9UOOQ[7+%n7+%nOOQO,5;b,5;bOClQdO'#FbOKhQ`O,5;{OOQS,5;{,5;{OOQS-E9_-E9_OOQS1G0{1G0{OOQS<<JW<<JWO!!zQ!fO,5;wOOQS-E9Z-E9ZOOQO<<In<<InOOQPAN>{AN>{O!$RQ`OAN>{O!$WQaO,5;uOOQO-E9X-E9XO!$bQdO,5;tOOQO-E9W-E9WOOQW<<Hj<<HjOOQW<<Hn<<HnO!$lQhO<<HnO!$}QhO'#D]O!%]QhO,5;sO!%hQ`O,5;sOOQO-E9V-E9VO!%mQdO1G2SO!%wQhO1G/sO!&PQ`O,5:`O>wQhO'#DwOOQO1G/{1G/{O!&UQ!bO1G0QO!&^QdO1G0OOJOQdO'#F_O!&eQ`O7+&XOOQW7+&X7+&XO!&mQ!bO1G/bOOQ[7+${7+${O!&xQhO7+${P!'PQ`O'#FWOOQO,5;|,5;|OOQO-E9`-E9`OOQS1G1g1G1gOOQPG24gG24gO!'UQ`OAN>YO)gQdO1G1_O!'ZQ`O7+'nOOQO1G/z1G/zO!'cQ`O,5:cO!'hQhO7+%lOOQO,5;y,5;yOOQO-E9]-E9]OOQW<<Is<<IsOOQ[<<Hg<<HgPOQW,5;r,5;rOOQWG23tG23tO!'oQdO7+&yOOQO1G/}1G/}OOQO<<IW<<IW",
	stateData: "!(R~O$`OS$aQQ~OWVO^`O`WOcYOdYOlaOo]O#P^O#S_O#YeO#`fO#bgO#dhO#giO#mjO#okO#rlO$ZRO$^ZO$gTO$rZO~OQnOWVO^`O`WOcYOdYOlaOo]O#P^O#S_O#YeO#`fO#bgO#dhO#giO#mjO#okO#rlO$ZmO$^ZO$gTO$rZO~O$X$sP~P!mO$arO~O`YXcYXdYXoYXrYX!eYX#PYX#SYX$YYX$^YX$g[X$rYX~OgYX~P$aO$ZtO~O$gvO~O$gvO`$fXc$fXd$fXo$fXr$fX!e$fX#P$fX#S$fX$Y$fX$^$fX$r$fXg$fX~O$ZwO~O`yOczOdzOo|O#P}O#S!PO$Y!OO$^ZO$rZO~Or!SO!e!QO~P&jOf!YO$Z!UO$[!VO~OW!]O$Z!ZO$g![O~OWVO^`O`WOcYOdYOo]O#P^O#S_O$ZRO$^ZO$gTO$rZO~OS!eOc!fOd!fOh!bOr!SO!Y!dO!]!iO!`!jO$]!aO~Om!hO~P(qOQ!uOh!mOo!nOr!oOv!xO|!vO!q!wO$Z!lO$[!sO$^!pO$k!qO~OS!eOc!fOd!fOh!bO!Y!dO!]!iO!`!jO$]!aO~Or$vP~P*[Ov!}O!q!wO$Z!|O~Ov#PO$Z#PO~Oh#SOr!SO#p#UO~O$Z#WO~Oc#VX~P$aOc#ZO~Om#[O$X$sXq$sX~O$X$sXq$sX~P!mO$b#_O$c#_O$d#aO~Of#fO$Z!UO$[!VO~Or!SO!e!QO~Oq$sP~P!mOh#oO~Oh#pO~On!xX!|!xX$g!zX~O$Z#qO~O$g#sO~On#tO!|#uO~O`yOczOdzOo|O$^ZO$rZO~Or#Oa!e#Oa#P#Oa#S#Oa$Y#Oag#Oa~P.TOr#Ra!e#Ra#P#Ra#S#Ra$Y#Rag#Ra~P.TOS!eOc!fOd!fOh!bO!Y!dO!]!iO!`!jO~OR#zOv#zO$]#vO$^#yO$k!qO~P/gOm$QO!T#}O!e$OO~P(qOh$SO~O$]$UO~Oh#SO~Oh$WO~O`$YOc$YOg$]Ol$YOm$YO~P)gO`$YOc$YOl$YOm$YOn$_O~P)gO`$YOc$YOl$YOm$YOq$aO~P)gOP$bOSuXcuXduXhuXmuXxuX!YuX!]uX!`uX#[uX#^uX$]uX!WuXQuX`uXguXluXouXruXvuX|uX!quX$ZuX$[uX$^uX$kuXnuXquX!euX$XuX$uuX!}uX~Ox$cO#[$dO#^$eOm$vP~P*[Oh#pOS$iXc$iXd$iXm$iXx$iX!Y$iX!]$iX!`$iX#[$iX#^$iX$]$iXQ$iX`$iXg$iXl$iXo$iXr$iXv$iX|$iX!q$iX$Z$iX$[$iX$^$iX$k$iXn$iXq$iX!e$iX$X$iX$u$iX!}$iX~Oh$iO~Oh$kO~O!T#}O!e$lOr$vXm$vX~Or!SO~Om$oOx$cO~Om$pO~Ov$qO!q!wO~Or$rO~Or!SO!T#}O~Or!SO#p$xO~O$Z#WOr#sX~O$u$|Om#Ua$X#Uaq#Ua~P)gOm$QX$X$QXq$QX~P!mOm#[O$X$saq$sa~O$b#_O$c#_O$d%TO~On%VO!|%WO~Or#Oi!e#Oi#P#Oi#S#Oi$Y#Oig#Oi~P.TOr#Qi!e#Qi#P#Qi#S#Qi$Y#Qig#Qi~P.TOr#Ri!e#Ri#P#Ri#S#Ri$Y#Rig#Ri~P.TOr$Oa!e$Oa~P&jOq%XO~Og$qP~P'yOg$hP~P)gOc!RXg!PX!T!PX!W!RX~Oc%aO!W%bO~Og%cO!T#}O~O!T#}OS$WXc$WXd$WXh$WXm$WXr$WX!Y$WX!]$WX!`$WX!e$WX$]$WX~Om%gO!e$OO~P(qO!T#}OS!Xac!Xad!Xah!Xam!Xar!Xa!Y!Xa!]!Xa!`!Xa!e!Xa$]!Xag!Xa~O$]%hOg$pP~P/gOR#zOS!eOh%mOv#zO!Y%nO$]%lO$^#yO$k!qO~Ox$cOQ$jX`$jXc$jXg$jXh$jXl$jXm$jXo$jXr$jXv$jX|$jX!q$jX$Z$jX$[$jX$^$jX$k$jXn$jXq$jX~O`$YOc$YOg%wOl$YOm$YO~P)gO`$YOc$YOl$YOm$YOn%xO~P)gO`$YOc$YOl$YOm$YOq%yO~P)gOh%{OS#ZXc#ZXd#ZXm#ZX!Y#ZX!]#ZX!`#ZX$]#ZX~Om%|O~Og&ROv&SO!r&SO~Or$SX!e$SXm$SX~P*[O!e$lOr$vam$va~Om&VO~Oq&^O$Z&XO$k&WO~Og&_O~P&jOx$cO!e&cO$u$|Om#Ui$X#Uiq#Ui~P)gO$t&fO~Om$Qa$X$Qaq$Qa~P!mOm#[O$X$siq$si~O!e&iOg$qX~P&jOg&kO~Ox$cOQ#xXg#xXh#xXo#xXr#xXv#xX|#xX!e#xX!q#xX$Z#xX$[#xX$^#xX$k#xX~O!e&mOg$hX~P)gOg&oO~On&pOx$cO!}&qO~OR#zOv#zO$]&sO$^#yO$k!qO~O!T#}OS$Wac$Wad$Wah$Wam$War$Wa!Y$Wa!]$Wa!`$Wa!e$Wa$]$Wa~Oc!dXg!PX!T!PX!e!PX~O!T#}O!e&uOg$pX~Oc&wO~Og&xO~Oc!mXg!mX!W!RX~OS!eOh&zO~O!T&|O~O!T&|O!W&}Og$oX~Oc'OOg!lX~O!W&}O~Og'PO~O$Z'QO~Om'SO~Oc'TO!T#}O~Og'VOm'UO~Og'YO~O!T#}Or$Sa!e$Sam$Sa~OP$bOruX!euXguX~O$k&WOr#jX!e#jX~Or!SO!e'[O~Oq'`O$Z&XO$k&WO~Ox$cOQ$PXh$PXm$PXo$PXr$PXv$PX|$PX!e$PX!q$PX$X$PX$Z$PX$[$PX$^$PX$k$PX$u$PXq$PX~O!e&cO$u$|Om#Uq$X#Uqq#Uq~P)gOn'eOx$cO!}'fO~Og#}X!e#}X~P'yO!e&iOg$qa~Og#|X!e#|X~P)gO!e&mOg$ha~On'eO~Og'kO~P)gOg'lO!W'mO~O$]'nOg#{X!e#{X~P/gO!e&uOg$pa~Og'sO~OS!eOh'uO~OS!eO~PFyO`'yOg'{O~OS#zac#zad#zah#za!Y#za!]#za!`#za$]#za~Og'}O~P!!POg'}Om(OO~Ox$cOQ$Pah$Pam$Pao$Par$Pav$Pa|$Pa!e$Pa!q$Pa$X$Pa$Z$Pa$[$Pa$^$Pa$k$Pa$u$Paq$Pa~On(TO~Og#}a!e#}a~P&jOg#|a!e#|a~P)gOR#zOv#zO$]&sO$^#yO$k&WO~Oc!fXg!PX!T!PX!e!PX~O!T#}Og#{a!e#{a~Oc(VO~O!e&uOg$pi~P)gOg!ai!T!ji~Og(XO~O!W(ZOg!ni~Og!li~P)gO`'yOg(^O~Ox$cOg!Oim!Oi~Og(_O~P!!POm(`O~Og(aO~O!e&uOg$pq~Og(cO~OS!eO~P!$lOg#{q!e#{q~P)gO$`!r$a$k`x#S~",
	goto: "8^$wPPPPP$xP${P%U%h%U%z&^P%UP&d%UPP&jPPP&p&z&zPPPP&zPP&z&z'jP&zP&z(m&zP)])`)f)f)x)fP)f*_P)fP)f)fP*j)fP*v*|+r+uP+x*v+{*v,O,U,X,_,X)f,ePP-Z-a%U-g%U.V.V.].aPP%UP%U%UP.g/c/p/w${P0QP0TP${P${P${P0Z${P0^0a0d0k${P${PP${P0p${P0s0y1Y1t2S2Y2d2j2p2v2|3W3^3d3j3p3vPPPPPPPPPPPP3|4VP4{5O6SP6[7U7k,X7w7zP7}PP8TRsQ_bOPdp!S#[%Pq`OP^_dp}!O!P!Q!S#S#[#o%P&iqSOP^_dp}!O!P!Q!S#S#[#o%P&iqUOP^_dp}!O!P!Q!S#S#[#o%P&iQuTR#bvQxWR#cyQ!WYR#dzQ#d!YS$h!t!uR%U#f!Z!xeg!m!n!o#Z#p#u$[$^$`$c${%W%]%a&c&d&m&r&w'O'T'i'r'x(V(b!Y!xeg!m!n!o#Z#p#u$[$^$`$c${%W%]%a&c&d&m&r&w'O'T'i'r'x(V(bb#z!b$W%b%m&z&}'m'u(ZU&Z$r&]'[R'Z&Y!Z!teg!m!n!o#Z#p#u$[$^$`$c${%W%]%a&c&d&m&r&w'O'T'i'r'x(V(bR$j!vQ&P$iR'W&Qq!gafj!b!c!d!r#}$O$P$S$g$i$l&Q&uQ#w!bW%s$W%m&z'uQ&t%bQ'w&}Q(U'mR(d(Zc#z!b$W%b%m&z&}'m'u(ZQ#VkQ$V!iQ$v#UR&a$xX%q$W%m&z'up!gafj!b!c!d!r#}$O$P$S$g$i$l&Q&uW%p$W%m&z'uQ&{%nQ'v&|Q'w&}R(d(ZR$T!eR%j$SR'p&uR&{%nX%o$W%m&z'uR'v&|X%t$W%m&z'uX%r$W%m&z'u!Y!xeg!m!n!o#Z#p#u$[$^$`$c${%W%]%a&c&d&m&r&w'O'T'i'r'x(V(bQ!}hR$q#OQ!XYR#ezQ#d!XR%U#ep[OP^_dp}!O!P!Q!S#S#[#o%P&ie{X!_!`#h#i#j#k$u%Y'gQ!^]R#g|T!]]|Q#r![R%_#sQ!TXQ!haQ#TkQ#m!RQ$Q!cQ$n!zQ$t#RQ$w#VQ$z#YQ%g$PQ&`$vQ'^&[Q'a&aR(S']SoP!SQ#^pQ%O#[R&g%PZnPp!S#[%PQ$}#ZQ&e${R'd&dR$g!rQ'R%{R(['yR#OhR#QiR$s#QS&[$r&]R(Q'[V&Y$r&]'[R#YlQ#`rR%S#`QdOSpP!SU!kdp%PR%P#[Q%]#p[&l%]&r'i'r'x(bQ&r%aQ'i&mQ'r&wQ'x'OR(b(VQ$[!mQ$^!nQ$`!oV%v$[$^$`Q&Q$iR'X&QQ&v%iS'q&v(WR(W'rQ&n%]R'j&nQ&j%YR'h&jQ!RXR#l!RQ&d${R'c&dQ#]oS%Q#]%RR%R#^Q'z'RR(]'zQ$m!yR&U$mQ&]$rR'_&]Q']&[R(R']Q#XlR$y#XQ$P!cR%f$P_cOPdp!S#[%P^XOPdp!S#[%PQ!_^Q!`_Q#h}Q#i!OQ#j!PQ#k!QQ$u#SQ%Y#oR'g&iR%^#pQ!reQ!{g[$X!m!n!o$[$^$`Q${#Zh%[#p%]%a&m&r&w'O'i'r'x(V(bQ%`#uQ%z$cS&b${&dQ&h%WQ'b&cR'|'T]$Z!m!n!o$[$^$`Q!caU!yf!r$gQ#RjQ#x!bS#|!c$PQ$R!dQ%d#}Q%e$OQ%i$SS&O$i&QQ&T$lR'o&uQ#{!bW%s$W%m&z'uQ&t%bQ'w&}Q(U'mR(d(ZQ%u$WQ&y%mQ't&zR(Y'uR%k$SR%Z#oQqPR#n!SQ!zfQ$f!rR%}$g",
	nodeNames: "⚠ Unit VariableName VariableName QueryCallee Comment StyleSheet RuleSet UniversalSelector TagSelector TagName NamespacedTagSelector NamespaceName TagName NestingSelector ClassSelector . ClassName PseudoClassSelector : :: PseudoClassName PseudoClassName ) ( ArgList ValueName ParenthesizedValue AtKeyword ; ] [ BracketedValue } { BracedValue ColorLiteral NumberLiteral StringLiteral BinaryExpression BinOp CallExpression Callee IfExpression if ArgList IfBranch KeywordQuery FeatureQuery FeatureName BinaryQuery LogicOp ComparisonQuery ColorLiteral CompareOp UnaryQuery UnaryQueryOp ParenthesizedQuery SelectorQuery selector ParenthesizedSelector StyleQuery style ParenthesedQuery CallQuery ArgList PropertyName , PropertyName UnaryQuery ParenthesedQuery BinaryQuery ParenthesedQuery ParenthesedQuery StyleFeature PropertyName StyleRange PseudoQuery CallLiteral CallTag ParenthesizedContent PseudoClassName ArgList IdSelector IdName AttributeSelector AttributeName NamespacedAttribute NamespaceName AttributeName MatchOp MatchFlag ChildSelector ChildOp DescendantSelector SiblingSelector SiblingOp Block Declaration PropertyName Important ImportStatement import Layer layer LayerName layer MediaStatement media CharsetStatement charset NamespaceStatement namespace NamespaceName KeyframesStatement keyframes KeyframeName KeyframeList KeyframeSelector KeyframeRangeName SupportsStatement supports ScopeStatement scope to FontFeatureStatement font-feature-values FontName AtRule Styles",
	maxTerm: 176,
	nodeProps: [
		[
			"isolate",
			-2,
			5,
			38,
			""
		],
		[
			"openedBy",
			23,
			"(",
			30,
			"[",
			33,
			"{"
		],
		[
			"closedBy",
			24,
			")",
			31,
			"]",
			34,
			"}"
		]
	],
	propSources: [pO],
	skippedNodes: [
		0,
		5,
		130
	],
	repeatNodeCount: 17,
	tokenData: "IO~R!bOX%ZX^&R^p%Zpq&Rqr)ers)vst+jtu/wuv%Zvw0qwx1Sxy2qyz3Sz{3X{|3r|}8e}!O8v!O!P9e!P!Q9|!Q![:u![!];p!]!^<l!^!_<}!_!`=y!`!a>^!a!b%Z!b!c?_!c!k%Z!k!lAl!l!u%Z!u!vAl!v!}%Z!}#OA}#O#P%Z#P#QB`#Q#R/w#R#]%Z#]#^Bq#^#g%Z#g#hAl#h#o%Z#o#pGU#p#qGg#q#rHO#r#sHa#s#y%Z#y#z&R#z$f%Z$f$g&R$g#BY%Z#BY#BZ&R#BZ$IS%Z$IS$I_&R$I_$I|%Z$I|$JO&R$JO$JT%Z$JT$JU&R$JU$KV%Z$KV$KW&R$KW&FU%Z&FU&FV&R&FV;'S%Z;'S;=`Hx<%lO%Z`%^SOy%jz;'S%j;'S;=`%{<%lO%j`%oS!r`Oy%jz;'S%j;'S;=`%{<%lO%j`&OP;=`<%l%j~&Wh$`~OX%jX^'r^p%jpq'rqy%jz#y%j#y#z'r#z$f%j$f$g'r$g#BY%j#BY#BZ'r#BZ$IS%j$IS$I_'r$I_$I|%j$I|$JO'r$JO$JT%j$JT$JU'r$JU$KV%j$KV$KW'r$KW&FU%j&FU&FV'r&FV;'S%j;'S;=`%{<%lO%j~'yh$`~!r`OX%jX^'r^p%jpq'rqy%jz#y%j#y#z'r#z$f%j$f$g'r$g#BY%j#BY#BZ'r#BZ$IS%j$IS$I_'r$I_$I|%j$I|$JO'r$JO$JT%j$JT$JU'r$JU$KV%j$KV$KW'r$KW&FU%j&FU&FV'r&FV;'S%j;'S;=`%{<%lO%jj)jS$uYOy%jz;'S%j;'S;=`%{<%lO%j~)yWOY)vZr)vrs*cs#O)v#O#P*h#P;'S)v;'S;=`+d<%lO)v~*hOv~~*kRO;'S)v;'S;=`*t;=`O)v~*wXOY)vZr)vrs*cs#O)v#O#P*h#P;'S)v;'S;=`+d;=`<%l)v<%lO)v~+gP;=`<%l)vj+maOy%jz}%j}!O,r!O!Q%j!Q![,r![!c%j!c!},r!}#O%j#O#P.O#P#R%j#R#S,r#S#T%j#T#o,r#o$g%j$g;'S,r;'S;=`/q<%lO,rj,ya$rY!r`Oy%jz}%j}!O,r!O!Q%j!Q![,r![!c%j!c!},r!}#O%j#O#P.O#P#R%j#R#S,r#S#T%j#T#o,r#o$g%j$g;'S,r;'S;=`/q<%lO,rj.TV!r`OY,rYZ%jZy,ryz.jz;'S,r;'S;=`/q<%lO,rY.oX$rY}!O.j!Q![.j!c!}.j#O#P/[#R#S.j#T#o.j$g;'S.j;'S;=`/k<%lO.jY/_SOY.jZ;'S.j;'S;=`/k<%lO.jY/nP;=`<%l.jj/tP;=`<%l,rd/zUOy%jz!_%j!_!`0^!`;'S%j;'S;=`%{<%lO%jd0eS!|S!r`Oy%jz;'S%j;'S;=`%{<%lO%jb0vS^QOy%jz;'S%j;'S;=`%{<%lO%j~1VWOY1SZw1Swx*cx#O1S#O#P1o#P;'S1S;'S;=`2k<%lO1S~1rRO;'S1S;'S;=`1{;=`O1S~2OXOY1SZw1Swx*cx#O1S#O#P1o#P;'S1S;'S;=`2k;=`<%l1S<%lO1S~2nP;=`<%l1Sj2vShYOy%jz;'S%j;'S;=`%{<%lO%j~3XOg~n3`UWQxWOy%jz!_%j!_!`0^!`;'S%j;'S;=`%{<%lO%jj3yWxW#SQOy%jz!O%j!O!P4c!P!Q%j!Q![7h![;'S%j;'S;=`%{<%lO%jj4hU!r`Oy%jz!Q%j!Q![4z![;'S%j;'S;=`%{<%lO%jj5RY!r`$kYOy%jz!Q%j!Q![4z![!g%j!g!h5q!h#X%j#X#Y5q#Y;'S%j;'S;=`%{<%lO%jj5vY!r`Oy%jz{%j{|6f|}%j}!O6f!O!Q%j!Q![6}![;'S%j;'S;=`%{<%lO%jj6kU!r`Oy%jz!Q%j!Q![6}![;'S%j;'S;=`%{<%lO%jj7UU!r`$kYOy%jz!Q%j!Q![6}![;'S%j;'S;=`%{<%lO%jj7o[!r`$kYOy%jz!O%j!O!P4z!P!Q%j!Q![7h![!g%j!g!h5q!h#X%j#X#Y5q#Y;'S%j;'S;=`%{<%lO%jj8jS!eYOy%jz;'S%j;'S;=`%{<%lO%jj8{WxWOy%jz!O%j!O!P4c!P!Q%j!Q![7h![;'S%j;'S;=`%{<%lO%jj9jU`YOy%jz!Q%j!Q![4z![;'S%j;'S;=`%{<%lO%j~:RTxWOy%jz{:b{;'S%j;'S;=`%{<%lO%j~:iS!r`$a~Oy%jz;'S%j;'S;=`%{<%lO%jj:z[$kYOy%jz!O%j!O!P4z!P!Q%j!Q![7h![!g%j!g!h5q!h#X%j#X#Y5q#Y;'S%j;'S;=`%{<%lO%jj;uUcYOy%jz![%j![!]<X!];'S%j;'S;=`%{<%lO%jj<`SdY!r`Oy%jz;'S%j;'S;=`%{<%lO%jj<qSmYOy%jz;'S%j;'S;=`%{<%lO%jh=SU!WWOy%jz!_%j!_!`=f!`;'S%j;'S;=`%{<%lO%jh=mS!WW!r`Oy%jz;'S%j;'S;=`%{<%lO%jl>QS!WW!|SOy%jz;'S%j;'S;=`%{<%lO%jj>eV#PQ!WWOy%jz!_%j!_!`=f!`!a>z!a;'S%j;'S;=`%{<%lO%jb?RS#PQ!r`Oy%jz;'S%j;'S;=`%{<%lO%jj?bYOy%jz}%j}!O@Q!O!c%j!c!}@o!}#T%j#T#o@o#o;'S%j;'S;=`%{<%lO%jj@VW!r`Oy%jz!c%j!c!}@o!}#T%j#T#o@o#o;'S%j;'S;=`%{<%lO%jj@v[lY!r`Oy%jz}%j}!O@o!O!Q%j!Q![@o![!c%j!c!}@o!}#T%j#T#o@o#o;'S%j;'S;=`%{<%lO%jhAqS!}WOy%jz;'S%j;'S;=`%{<%lO%jjBSSoYOy%jz;'S%j;'S;=`%{<%lO%jnBeSn^Oy%jz;'S%j;'S;=`%{<%lO%jjBvU!}WOy%jz#a%j#a#bCY#b;'S%j;'S;=`%{<%lO%jbC_U!r`Oy%jz#d%j#d#eCq#e;'S%j;'S;=`%{<%lO%jbCvU!r`Oy%jz#c%j#c#dDY#d;'S%j;'S;=`%{<%lO%jbD_U!r`Oy%jz#f%j#f#gDq#g;'S%j;'S;=`%{<%lO%jbDvU!r`Oy%jz#h%j#h#iEY#i;'S%j;'S;=`%{<%lO%jbE_U!r`Oy%jz#T%j#T#UEq#U;'S%j;'S;=`%{<%lO%jbEvU!r`Oy%jz#b%j#b#cFY#c;'S%j;'S;=`%{<%lO%jbF_U!r`Oy%jz#h%j#h#iFq#i;'S%j;'S;=`%{<%lO%jbFxS$tQ!r`Oy%jz;'S%j;'S;=`%{<%lO%jjGZSrYOy%jz;'S%j;'S;=`%{<%lO%jfGlU$gUOy%jz!_%j!_!`0^!`;'S%j;'S;=`%{<%lO%jjHTSqYOy%jz;'S%j;'S;=`%{<%lO%jfHfU#SQOy%jz!_%j!_!`0^!`;'S%j;'S;=`%{<%lO%j`H{P;=`<%l%Z",
	tokenizers: [
		uO,
		dO,
		cO,
		lO,
		1,
		2,
		3,
		4,
		new SE("m~RRYZ[z{a~~g~aO$c~~dP!P!Qg~lO$d~~", 28, 156)
	],
	topRules: {
		StyleSheet: [0, 6],
		Styles: [1, 129]
	},
	dynamicPrecedences: { 97: 1 },
	specialized: [
		{
			term: 172,
			get: (e, t) => fO(e) << 1,
			external: fO
		},
		{
			term: 150,
			get: (e) => mO[e] || -1
		},
		{
			term: 151,
			get: (e) => hO[e] || -1
		},
		{
			term: 4,
			get: (e) => gO[e] || -1
		},
		{
			term: 28,
			get: (e) => _O[e] || -1
		},
		{
			term: 149,
			get: (e) => vO[e] || -1
		}
	],
	tokenPrec: 2433
}), 
// node_modules/@codemirror/lang-css/dist/index.js
bO = null;
function xO() {
	if (!bO && typeof document == "object" && document.body) {
		let { style: e } = document.body, t = [], n = /* @__PURE__ */ new Set();
		for (let r in e) r != "cssText" && r != "cssFloat" && typeof e[r] == "string" && (/[A-Z]/.test(r) && (r = r.replace(/[A-Z]/g, (e) => "-" + e.toLowerCase())), n.has(r) || (t.push(r), n.add(r)));
		bO = t.sort().map((e) => ({
			type: "property",
			label: e,
			apply: e + ": "
		}));
	}
	return bO || [];
}
var SO = /*@__PURE__*/ (/* @__PURE__ */ "active.after.any-link.autofill.backdrop.before.checked.cue.default.defined.disabled.empty.enabled.file-selector-button.first.first-child.first-letter.first-line.first-of-type.focus.focus-visible.focus-within.fullscreen.has.host.host-context.hover.in-range.indeterminate.invalid.is.lang.last-child.last-of-type.left.link.marker.modal.not.nth-child.nth-last-child.nth-last-of-type.nth-of-type.only-child.only-of-type.optional.out-of-range.part.placeholder.placeholder-shown.read-only.read-write.required.right.root.scope.selection.slotted.target.target-text.valid.visited.where".split(".")).map((e) => ({
	type: "class",
	label: e
})), CO = /*@__PURE__*/ (/* @__PURE__ */ "above.absolute.activeborder.additive.activecaption.after-white-space.ahead.alias.all.all-scroll.alphabetic.alternate.always.antialiased.appworkspace.asterisks.attr.auto.auto-flow.avoid.avoid-column.avoid-page.avoid-region.axis-pan.background.backwards.baseline.below.bidi-override.blink.block.block-axis.bold.bolder.border.border-box.both.bottom.break.break-all.break-word.bullets.button.button-bevel.buttonface.buttonhighlight.buttonshadow.buttontext.calc.capitalize.caps-lock-indicator.caption.captiontext.caret.cell.center.checkbox.circle.cjk-decimal.clear.clip.close-quote.col-resize.collapse.color.color-burn.color-dodge.column.column-reverse.compact.condensed.contain.content.contents.content-box.context-menu.continuous.copy.counter.counters.cover.crop.cross.crosshair.currentcolor.cursive.cyclic.darken.dashed.decimal.decimal-leading-zero.default.default-button.dense.destination-atop.destination-in.destination-out.destination-over.difference.disc.discard.disclosure-closed.disclosure-open.document.dot-dash.dot-dot-dash.dotted.double.down.e-resize.ease.ease-in.ease-in-out.ease-out.element.ellipse.ellipsis.embed.end.ethiopic-abegede-gez.ethiopic-halehame-aa-er.ethiopic-halehame-gez.ew-resize.exclusion.expanded.extends.extra-condensed.extra-expanded.fantasy.fast.fill.fill-box.fixed.flat.flex.flex-end.flex-start.footnotes.forwards.from.geometricPrecision.graytext.grid.groove.hand.hard-light.help.hidden.hide.higher.highlight.highlighttext.horizontal.hsl.hsla.hue.icon.ignore.inactiveborder.inactivecaption.inactivecaptiontext.infinite.infobackground.infotext.inherit.initial.inline.inline-axis.inline-block.inline-flex.inline-grid.inline-table.inset.inside.intrinsic.invert.italic.justify.keep-all.landscape.large.larger.left.level.lighter.lighten.line-through.linear.linear-gradient.lines.list-item.listbox.listitem.local.logical.loud.lower.lower-hexadecimal.lower-latin.lower-norwegian.lowercase.ltr.luminosity.manipulation.match.matrix.matrix3d.medium.menu.menutext.message-box.middle.min-intrinsic.mix.monospace.move.multiple.multiple_mask_images.multiply.n-resize.narrower.ne-resize.nesw-resize.no-close-quote.no-drop.no-open-quote.no-repeat.none.normal.not-allowed.nowrap.ns-resize.numbers.numeric.nw-resize.nwse-resize.oblique.opacity.open-quote.optimizeLegibility.optimizeSpeed.outset.outside.outside-shape.overlay.overline.padding.padding-box.painted.page.paused.perspective.pinch-zoom.plus-darker.plus-lighter.pointer.polygon.portrait.pre.pre-line.pre-wrap.preserve-3d.progress.push-button.radial-gradient.radio.read-only.read-write.read-write-plaintext-only.rectangle.region.relative.repeat.repeating-linear-gradient.repeating-radial-gradient.repeat-x.repeat-y.reset.reverse.rgb.rgba.ridge.right.rotate.rotate3d.rotateX.rotateY.rotateZ.round.row.row-resize.row-reverse.rtl.run-in.running.s-resize.sans-serif.saturation.scale.scale3d.scaleX.scaleY.scaleZ.screen.scroll.scrollbar.scroll-position.se-resize.self-start.self-end.semi-condensed.semi-expanded.separate.serif.show.single.skew.skewX.skewY.skip-white-space.slide.slider-horizontal.slider-vertical.sliderthumb-horizontal.sliderthumb-vertical.slow.small.small-caps.small-caption.smaller.soft-light.solid.source-atop.source-in.source-out.source-over.space.space-around.space-between.space-evenly.spell-out.square.start.static.status-bar.stretch.stroke.stroke-box.sub.subpixel-antialiased.svg_masks.super.sw-resize.symbolic.symbols.system-ui.table.table-caption.table-cell.table-column.table-column-group.table-footer-group.table-header-group.table-row.table-row-group.text.text-bottom.text-top.textarea.textfield.thick.thin.threeddarkshadow.threedface.threedhighlight.threedlightshadow.threedshadow.to.top.transform.translate.translate3d.translateX.translateY.translateZ.transparent.ultra-condensed.ultra-expanded.underline.unidirectional-pan.unset.up.upper-latin.uppercase.url.var.vertical.vertical-text.view-box.visible.visibleFill.visiblePainted.visibleStroke.visual.w-resize.wait.wave.wider.window.windowframe.windowtext.words.wrap.wrap-reverse.x-large.x-small.xor.xx-large.xx-small".split(".")).map((e) => ({
	type: "keyword",
	label: e
})).concat(/*@__PURE__*/ (/* @__PURE__ */ "aliceblue.antiquewhite.aqua.aquamarine.azure.beige.bisque.black.blanchedalmond.blue.blueviolet.brown.burlywood.cadetblue.chartreuse.chocolate.coral.cornflowerblue.cornsilk.crimson.cyan.darkblue.darkcyan.darkgoldenrod.darkgray.darkgreen.darkkhaki.darkmagenta.darkolivegreen.darkorange.darkorchid.darkred.darksalmon.darkseagreen.darkslateblue.darkslategray.darkturquoise.darkviolet.deeppink.deepskyblue.dimgray.dodgerblue.firebrick.floralwhite.forestgreen.fuchsia.gainsboro.ghostwhite.gold.goldenrod.gray.grey.green.greenyellow.honeydew.hotpink.indianred.indigo.ivory.khaki.lavender.lavenderblush.lawngreen.lemonchiffon.lightblue.lightcoral.lightcyan.lightgoldenrodyellow.lightgray.lightgreen.lightpink.lightsalmon.lightseagreen.lightskyblue.lightslategray.lightsteelblue.lightyellow.lime.limegreen.linen.magenta.maroon.mediumaquamarine.mediumblue.mediumorchid.mediumpurple.mediumseagreen.mediumslateblue.mediumspringgreen.mediumturquoise.mediumvioletred.midnightblue.mintcream.mistyrose.moccasin.navajowhite.navy.oldlace.olive.olivedrab.orange.orangered.orchid.palegoldenrod.palegreen.paleturquoise.palevioletred.papayawhip.peachpuff.peru.pink.plum.powderblue.purple.rebeccapurple.red.rosybrown.royalblue.saddlebrown.salmon.sandybrown.seagreen.seashell.sienna.silver.skyblue.slateblue.slategray.snow.springgreen.steelblue.tan.teal.thistle.tomato.turquoise.violet.wheat.white.whitesmoke.yellow.yellowgreen".split(".")).map((e) => ({
	type: "constant",
	label: e
}))), wO = /*@__PURE__*/ (/* @__PURE__ */ "a.abbr.address.article.aside.b.bdi.bdo.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.dd.del.details.dfn.dialog.div.dl.dt.em.figcaption.figure.footer.form.header.hgroup.h1.h2.h3.h4.h5.h6.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.meter.nav.ol.output.p.pre.ruby.section.select.small.source.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.tr.u.ul".split(".")).map((e) => ({
	type: "type",
	label: e
})), TO = /*@__PURE__*/ [
	"@charset",
	"@color-profile",
	"@container",
	"@counter-style",
	"@font-face",
	"@font-feature-values",
	"@font-palette-values",
	"@import",
	"@keyframes",
	"@layer",
	"@media",
	"@namespace",
	"@page",
	"@position-try",
	"@property",
	"@scope",
	"@starting-style",
	"@supports",
	"@view-transition"
].map((e) => ({
	type: "keyword",
	label: e
})), EO = /^(\w[\w-]*|-\w[\w-]*|)$/, ek = /^-(-[\w-]*)?$/, tk = /*@__PURE__*/ new g8(), nk = ["Declaration"];
function rk(e, t, n) {
	if (t.to - t.from > 4096) {
		let r = tk.get(t);
		if (r) return r;
		let i = [], a = /* @__PURE__ */ new Set(), o = t.cursor(K.IncludeAnonymous);
		if (o.firstChild()) do
			for (let t of rk(e, o.node, n)) a.has(t.label) || (a.add(t.label), i.push(t));
		while (o.nextSibling());
		return tk.set(t, i), i;
	}
	{
		let r = [], i = /* @__PURE__ */ new Set();
		return t.cursor().iterate((t) => {
			if (n(t) && t.matchContext(nk) && t.node.nextSibling?.name == ":") {
				let n = e.sliceString(t.from, t.to);
				i.has(n) || (i.add(n), r.push({
					label: n,
					type: "variable"
				}));
			}
		}), r;
	}
}
var ik = /*@__PURE__*/ ((e) => (t) => {
	let { state: n, pos: r } = t, i = m5(n).resolveInner(r, -1), a = i.type.isError && i.from == i.to - 1 && n.doc.sliceString(i.from, i.to) == "-";
	if (i.name == "PropertyName" || (a || i.name == "TagName") && /^(Block|Styles)$/.test(i.resolve(i.to).name)) return {
		from: i.from,
		options: xO(),
		validFor: EO
	};
	if (i.name == "ValueName") return {
		from: i.from,
		options: CO,
		validFor: EO
	};
	if (i.name == "PseudoClassName") return {
		from: i.from,
		options: SO,
		validFor: EO
	};
	if (e(i) || (t.explicit || a) && function(e, t) {
		if ((e.name == "(" || e.type.isError) && (e = e.parent || e), e.name != "ArgList") return !1;
		let n = e.parent?.firstChild;
		return n?.name == "Callee" && t.sliceString(n.from, n.to) == "var";
	}(i, n.doc)) return {
		from: e(i) || a ? i.from : r,
		options: rk(n.doc, function(e) {
			for (let t = e;;) {
				if (t.type.isTop) return t;
				if (!(t = t.parent)) return e;
			}
		}(i), e),
		validFor: ek
	};
	if (i.name == "TagName") {
		for (let { parent: e } = i; e; e = e.parent) if (e.name == "Block") return {
			from: i.from,
			options: xO(),
			validFor: EO
		};
		return {
			from: i.from,
			options: wO,
			validFor: EO
		};
	}
	if (i.name == "AtKeyword") return {
		from: i.from,
		options: TO,
		validFor: EO
	};
	if (!t.explicit) return null;
	let o = i.resolve(r), s = o.childBefore(r);
	return s && s.name == ":" && o.name == "PseudoClassSelector" ? {
		from: r,
		options: SO,
		validFor: EO
	} : s && s.name == ":" && o.name == "Declaration" || o.name == "ArgList" ? {
		from: r,
		options: CO,
		validFor: EO
	} : o.name == "Block" || o.name == "Styles" ? {
		from: r,
		options: xO(),
		validFor: EO
	} : null;
})((e) => e.name == "VariableName"), ak = /*@__PURE__*/ p5.define({
	name: "css",
	parser: /*@__PURE__*/ yO.configure({ props: [/*@__PURE__*/ a7.add({ Declaration: /*@__PURE__*/ p7() }), /*@__PURE__*/ h7.add({ "Block KeyframeList": g7 })] }),
	languageData: {
		commentTokens: { block: {
			open: "/*",
			close: "*/"
		} },
		indentOnInput: /^\s*\}$/,
		wordChars: "-"
	}
});
function ok() {
	return new w5(ak, ak.data.of({ autocomplete: ik }));
}
// node_modules/@lezer/html/dist/index.js
var sk = 4, ck = 5, lk = 6, uk = 7, dk = 8, fk = 9, pk = 10, mk = 11, hk = 12, gk = 13, _k = 58, vk = 14, yk = 15, bk = 59, xk = 21, Sk = 23, Ck = 24, wk = 25, Tk = 27, Ek = 28, eA = 29, tA = 32, nA = 35, rA = 37, iA = 38, aA = 0, oA = 1, sA = {
	area: !0,
	base: !0,
	br: !0,
	col: !0,
	command: !0,
	embed: !0,
	frame: !0,
	hr: !0,
	img: !0,
	input: !0,
	keygen: !0,
	link: !0,
	meta: !0,
	param: !0,
	source: !0,
	track: !0,
	wbr: !0,
	menuitem: !0
}, cA = {
	dd: !0,
	li: !0,
	optgroup: !0,
	option: !0,
	p: !0,
	rp: !0,
	rt: !0,
	tbody: !0,
	td: !0,
	tfoot: !0,
	th: !0,
	tr: !0
}, lA = {
	dd: {
		dd: !0,
		dt: !0
	},
	dt: {
		dd: !0,
		dt: !0
	},
	li: { li: !0 },
	option: {
		option: !0,
		optgroup: !0
	},
	optgroup: { optgroup: !0 },
	p: {
		address: !0,
		article: !0,
		aside: !0,
		blockquote: !0,
		dir: !0,
		div: !0,
		dl: !0,
		fieldset: !0,
		footer: !0,
		form: !0,
		h1: !0,
		h2: !0,
		h3: !0,
		h4: !0,
		h5: !0,
		h6: !0,
		header: !0,
		hgroup: !0,
		hr: !0,
		menu: !0,
		nav: !0,
		ol: !0,
		p: !0,
		pre: !0,
		section: !0,
		table: !0,
		ul: !0
	},
	rp: {
		rp: !0,
		rt: !0
	},
	rt: {
		rp: !0,
		rt: !0
	},
	tbody: {
		tbody: !0,
		tfoot: !0
	},
	td: {
		td: !0,
		th: !0
	},
	tfoot: { tbody: !0 },
	th: {
		td: !0,
		th: !0
	},
	thead: {
		tbody: !0,
		tfoot: !0
	},
	tr: { tr: !0 }
};
function uA(e) {
	return e == 45 || e == 46 || e == 58 || e >= 65 && e <= 90 || e == 95 || e >= 97 && e <= 122 || e >= 161;
}
var dA = /* @__PURE__ */ new WeakMap(), fA = 0, pA = null, mA = -1, hA = 0;
function gA(e, t) {
	var n;
	let r = e.pos + t, i = ((n = dA.get(e)) ?? dA.set(e, n = fA++), n);
	if (hA == r && mA == i) return pA;
	let a = e.peek(t), o = "";
	for (; uA(a);) o += String.fromCharCode(a), a = e.peek(++t);
	return mA = i, hA = r, pA = o ? o.toLowerCase() : a == bA || a == xA ? void 0 : null;
}
var _A = 60, vA = 62, yA = 47, bA = 63, xA = 33, SA = 45;
function CA(e, t) {
	this.name = e, this.parent = t;
}
var wA = [
	lk,
	pk,
	uk,
	dk,
	fk
], TA = new uD({
	start: null,
	shift(e, t, n, r) {
		return wA.indexOf(t) > -1 ? new CA(gA(r, 1) || "", e) : e;
	},
	reduce(e, t) {
		return t == xk && e ? e.parent : e;
	},
	reuse(e, t, n, r) {
		let i = t.type.id;
		return i == lk || i == rA ? new CA(gA(r, 1) || "", e) : e;
	},
	strict: !1
}), EA = new CE((e, t) => {
	if (e.next != _A) {
		e.next < 0 && t.context && e.acceptToken(_k);
		return;
	}
	e.advance();
	let n = e.next == yA;
	n && e.advance();
	let r = gA(e, 0);
	if (r === void 0) return;
	if (!r) return e.acceptToken(n ? yk : vk);
	let i = t.context ? t.context.name : null;
	if (n) {
		if (r == i) return e.acceptToken(mk);
		if (i && cA[i]) return e.acceptToken(_k, -2);
		if (t.dialectEnabled(aA)) return e.acceptToken(hk);
		for (let e = t.context; e; e = e.parent) if (e.name == r) return;
		e.acceptToken(gk);
	} else {
		if (r == "script") return e.acceptToken(uk);
		if (r == "style") return e.acceptToken(dk);
		if (r == "textarea") return e.acceptToken(fk);
		if (sA.hasOwnProperty(r)) return e.acceptToken(pk);
		i && lA[i] && lA[i][r] ? e.acceptToken(_k, -1) : e.acceptToken(lk);
	}
}, { contextual: !0 }), ej = new CE((e) => {
	for (let t = 0, n = 0;; n++) {
		if (e.next < 0) {
			n && e.acceptToken(bk);
			break;
		}
		if (e.next == SA) t++;
		else if (e.next == vA && t >= 2) {
			n >= 3 && e.acceptToken(bk, -2);
			break;
		} else t = 0;
		e.advance();
	}
}), tj = new CE((e, t) => {
	if (e.next == yA && e.peek(1) == vA) {
		let n = t.dialectEnabled(oA) || function(e) {
			for (; e; e = e.parent) if (e.name == "svg" || e.name == "math") return !0;
			return !1;
		}(t.context);
		e.acceptToken(n ? ck : sk, 2);
	} else e.next == vA && e.acceptToken(sk, 1);
});
function nj(e, t, n) {
	let r = 2 + e.length;
	return new CE((i) => {
		for (let a = 0, o = 0, s = 0;; s++) {
			if (i.next < 0) {
				s && i.acceptToken(t);
				break;
			}
			if (a == 0 && i.next == _A || a == 1 && i.next == yA || a >= 2 && a < r && i.next == e.charCodeAt(a - 2)) a++, o++;
			else if (a == r && i.next == vA) {
				s > o ? i.acceptToken(t, -o) : i.acceptToken(n, -(o - 2));
				break;
			} else if ((i.next == 10 || i.next == 13) && s) {
				i.acceptToken(t, 1);
				break;
			} else a = o = 0;
			i.advance();
		}
	});
}
var rj = nj("script", 55, 1), ij = nj("style", 56, 2), aj = nj("textarea", 57, 3), oj = px({
	"Text RawText IncompleteTag IncompleteCloseTag": Y.content,
	"StartTag StartCloseTag SelfClosingEndTag EndTag": Y.angleBracket,
	TagName: Y.tagName,
	"MismatchedCloseTag/TagName": [Y.tagName, Y.invalid],
	AttributeName: Y.attributeName,
	"AttributeValue UnquotedAttributeValue": Y.attributeValue,
	Is: Y.definitionOperator,
	"EntityReference CharacterReference": Y.character,
	Comment: Y.blockComment,
	ProcessingInst: Y.processingInstruction,
	DoctypeDecl: Y.documentMeta
}), sj = dD.deserialize({
	version: 14,
	states: ",xOVO!rOOO!ZQ#tO'#CrO!`Q#tO'#C{O!eQ#tO'#DOO!jQ#tO'#DRO!oQ#tO'#DTO!tOaO'#CqO#PObO'#CqO#[OdO'#CqO$kO!rO'#CqOOO`'#Cq'#CqO$rO$fO'#DUO$zQ#tO'#DWO%PQ#tO'#DXOOO`'#Dl'#DlOOO`'#DZ'#DZQVO!rOOO%UQ&rO,59^O%aQ&rO,59gO%lQ&rO,59jO%wQ&rO,59mO&SQ&rO,59oOOOa'#D_'#D_O&_OaO'#CyO&jOaO,59]OOOb'#D`'#D`O&rObO'#C|O&}ObO,59]OOOd'#Da'#DaO'VOdO'#DPO'bOdO,59]OOO`'#Db'#DbO'jO!rO,59]O'qQ#tO'#DSOOO`,59],59]OOOp'#Dc'#DcO'vO$fO,59pOOO`,59p,59pO(OQ#|O,59rO(TQ#|O,59sOOO`-E7X-E7XO(YQ&rO'#CtOOQW'#D['#D[O(hQ&rO1G.xOOOa1G.x1G.xOOO`1G/Z1G/ZO(sQ&rO1G/ROOOb1G/R1G/RO)OQ&rO1G/UOOOd1G/U1G/UO)ZQ&rO1G/XOOO`1G/X1G/XO)fQ&rO1G/ZOOOa-E7]-E7]O)qQ#tO'#CzOOO`1G.w1G.wOOOb-E7^-E7^O)vQ#tO'#C}OOOd-E7_-E7_O){Q#tO'#DQOOO`-E7`-E7`O*QQ#|O,59nOOOp-E7a-E7aOOO`1G/[1G/[OOO`1G/^1G/^OOO`1G/_1G/_O*VQ,UO,59`OOQW-E7Y-E7YOOOa7+$d7+$dOOO`7+$u7+$uOOOb7+$m7+$mOOOd7+$p7+$pOOO`7+$s7+$sO*bQ#|O,59fO*gQ#|O,59iO*lQ#|O,59lOOO`1G/Y1G/YO*qO7[O'#CwO+SOMhO'#CwOOQW1G.z1G.zOOO`1G/Q1G/QOOO`1G/T1G/TOOO`1G/W1G/WOOOO'#D]'#D]O+eO7[O,59cOOQW,59c,59cOOOO'#D^'#D^O+vOMhO,59cOOOO-E7Z-E7ZOOQW1G.}1G.}OOOO-E7[-E7[",
	stateData: ",b~O!_OS~OUSOVPOWQOXROYTO[]O][O^^O_^Oa^Ob^Oc^Od^Oy^O|_O!eZO~OgaO~OgbO~OgcO~OgdO~OgeO~O!XfOPmP![mP~O!YiOQpP![pP~O!ZlORsP![sP~OUSOVPOWQOXROYTOZqO[]O][O^^O_^Oa^Ob^Oc^Od^Oy^O!eZO~O![rO~P#gO!]sO!fuO~OgvO~OgwO~OS|OT}OiyO~OS!POT}OiyO~OS!ROT}OiyO~OS!TOT}OiyO~OS}OT}OiyO~O!XfOPmX![mX~OP!WO![!XO~O!YiOQpX![pX~OQ!ZO![!XO~O!ZlORsX![sX~OR!]O![!XO~O![!XO~P#gOg!_O~O!]sO!f!aO~OS!bO~OS!cO~Oj!dOShXThXihX~OS!fOT!gOiyO~OS!hOT!gOiyO~OS!iOT!gOiyO~OS!jOT!gOiyO~OS!gOT!gOiyO~Og!kO~Og!lO~Og!mO~OS!nO~Ol!qO!a!oO!c!pO~OS!rO~OS!sO~OS!tO~Ob!uOc!uOd!uO!a!wO!b!uO~Ob!xOc!xOd!xO!c!wO!d!xO~Ob!uOc!uOd!uO!a!{O!b!uO~Ob!xOc!xOd!xO!c!{O!d!xO~OT~cbd!ey|~",
	goto: "%q!aPPPPPPPPPPPPPPPPPPPPP!b!hP!nPP!zP!}#Q#T#Z#^#a#g#j#m#s#y!bP!b!bP$P$V$m$s$y%P%V%]%cPPPPPPPP%iX^OX`pXUOX`pezabcde{!O!Q!S!UR!q!dRhUR!XhXVOX`pRkVR!XkXWOX`pRnWR!XnXXOX`pQrXR!XpXYOX`pQ`ORx`Q{aQ!ObQ!QcQ!SdQ!UeZ!e{!O!Q!S!UQ!v!oR!z!vQ!y!pR!|!yQgUR!VgQjVR!YjQmWR![mQpXR!^pQtZR!`tS_O`ToXp",
	nodeNames: "⚠ StartCloseTag StartCloseTag StartCloseTag EndTag SelfClosingEndTag StartTag StartTag StartTag StartTag StartTag StartCloseTag StartCloseTag StartCloseTag IncompleteTag IncompleteCloseTag Document Text EntityReference CharacterReference InvalidEntity Element OpenTag TagName Attribute AttributeName Is AttributeValue UnquotedAttributeValue ScriptText CloseTag OpenTag StyleText CloseTag OpenTag TextareaText CloseTag OpenTag CloseTag SelfClosingTag Comment ProcessingInst MismatchedCloseTag CloseTag DoctypeDecl",
	maxTerm: 68,
	context: TA,
	nodeProps: [
		[
			"closedBy",
			-10,
			1,
			2,
			3,
			7,
			8,
			9,
			10,
			11,
			12,
			13,
			"EndTag",
			6,
			"EndTag SelfClosingEndTag",
			-4,
			22,
			31,
			34,
			37,
			"CloseTag"
		],
		[
			"openedBy",
			4,
			"StartTag StartCloseTag",
			5,
			"StartTag",
			-4,
			30,
			33,
			36,
			38,
			"OpenTag"
		],
		[
			"group",
			-10,
			14,
			15,
			18,
			19,
			20,
			21,
			40,
			41,
			42,
			43,
			"Entity",
			17,
			"Entity TextContent",
			-3,
			29,
			32,
			35,
			"TextContent Entity"
		],
		[
			"isolate",
			-11,
			22,
			30,
			31,
			33,
			34,
			36,
			37,
			38,
			39,
			42,
			43,
			"ltr",
			-3,
			27,
			28,
			40,
			""
		]
	],
	propSources: [oj],
	skippedNodes: [0],
	repeatNodeCount: 9,
	tokenData: "!<p!aR!YOX$qXY,QYZ,QZ[$q[]&X]^,Q^p$qpq,Qqr-_rs3_sv-_vw3}wxHYx}-_}!OH{!O!P-_!P!Q$q!Q![-_![!]Mz!]!^-_!^!_!$S!_!`!;x!`!a&X!a!c-_!c!}Mz!}#R-_#R#SMz#S#T1k#T#oMz#o#s-_#s$f$q$f%W-_%W%oMz%o%p-_%p&aMz&a&b-_&b1pMz1p4U-_4U4dMz4d4e-_4e$ISMz$IS$I`-_$I`$IbMz$Ib$Kh-_$Kh%#tMz%#t&/x-_&/x&EtMz&Et&FV-_&FV;'SMz;'S;:j!#|;:j;=`3X<%l?&r-_?&r?AhMz?Ah?BY$q?BY?MnMz?MnO$q!Z$|caPlW!b`!dpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr$qrs&}sv$qvw+Pwx(tx!^$q!^!_*V!_!a&X!a#S$q#S#T&X#T;'S$q;'S;=`+z<%lO$q!R&bXaP!b`!dpOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&Xq'UVaP!dpOv&}wx'kx!^&}!^!_(V!_;'S&};'S;=`(n<%lO&}P'pTaPOv'kw!^'k!_;'S'k;'S;=`(P<%lO'kP(SP;=`<%l'kp([S!dpOv(Vx;'S(V;'S;=`(h<%lO(Vp(kP;=`<%l(Vq(qP;=`<%l&}a({WaP!b`Or(trs'ksv(tw!^(t!^!_)e!_;'S(t;'S;=`*P<%lO(t`)jT!b`Or)esv)ew;'S)e;'S;=`)y<%lO)e`)|P;=`<%l)ea*SP;=`<%l(t!Q*^V!b`!dpOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!Q*vP;=`<%l*V!R*|P;=`<%l&XW+UYlWOX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+PW+wP;=`<%l+P!Z+}P;=`<%l$q!a,]`aP!b`!dp!_^OX&XXY,QYZ,QZ]&X]^,Q^p&Xpq,Qqr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X!_-ljiSaPlW!b`!dpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx!P-_!P!Q$q!Q!^-_!^!_*V!_!a&X!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q[/ebiSlWOX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+PS0rXiSqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0mS1bP;=`<%l0m[1hP;=`<%l/^!V1vciSaP!b`!dpOq&Xqr1krs&}sv1kvw0mwx(tx!P1k!P!Q&X!Q!^1k!^!_*V!_!a&X!a#s1k#s$f&X$f;'S1k;'S;=`3R<%l?Ah1k?Ah?BY&X?BY?Mn1k?MnO&X!V3UP;=`<%l1k!_3[P;=`<%l-_!Z3hV!ahaP!dpOv&}wx'kx!^&}!^!_(V!_;'S&};'S;=`(n<%lO&}!_4WiiSlWd!ROX5uXZ7SZ[5u[^7S^p5uqr8trs7Sst>]tw8twx7Sx!P8t!P!Q5u!Q!]8t!]!^/^!^!a7S!a#S8t#S#T;{#T#s8t#s$f5u$f;'S8t;'S;=`>V<%l?Ah8t?Ah?BY5u?BY?Mn8t?MnO5u!Z5zblWOX5uXZ7SZ[5u[^7S^p5uqr5urs7Sst+Ptw5uwx7Sx!]5u!]!^7w!^!a7S!a#S5u#S#T7S#T;'S5u;'S;=`8n<%lO5u!R7VVOp7Sqs7St!]7S!]!^7l!^;'S7S;'S;=`7q<%lO7S!R7qOb!R!R7tP;=`<%l7S!Z8OYlWb!ROX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+P!Z8qP;=`<%l5u!_8{iiSlWOX5uXZ7SZ[5u[^7S^p5uqr8trs7Sst/^tw8twx7Sx!P8t!P!Q5u!Q!]8t!]!^:j!^!a7S!a#S8t#S#T;{#T#s8t#s$f5u$f;'S8t;'S;=`>V<%l?Ah8t?Ah?BY5u?BY?Mn8t?MnO5u!_:sbiSlWb!ROX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+P!V<QciSOp7Sqr;{rs7Sst0mtw;{wx7Sx!P;{!P!Q7S!Q!];{!]!^=]!^!a7S!a#s;{#s$f7S$f;'S;{;'S;=`>P<%l?Ah;{?Ah?BY7S?BY?Mn;{?MnO7S!V=dXiSb!Rqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0m!V>SP;=`<%l;{!_>YP;=`<%l8t!_>dhiSlWOX@OXZAYZ[@O[^AY^p@OqrBwrsAYswBwwxAYx!PBw!P!Q@O!Q!]Bw!]!^/^!^!aAY!a#SBw#S#TE{#T#sBw#s$f@O$f;'SBw;'S;=`HS<%l?AhBw?Ah?BY@O?BY?MnBw?MnO@O!Z@TalWOX@OXZAYZ[@O[^AY^p@Oqr@OrsAYsw@OwxAYx!]@O!]!^Az!^!aAY!a#S@O#S#TAY#T;'S@O;'S;=`Bq<%lO@O!RA]UOpAYq!]AY!]!^Ao!^;'SAY;'S;=`At<%lOAY!RAtOc!R!RAwP;=`<%lAY!ZBRYlWc!ROX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+P!ZBtP;=`<%l@O!_COhiSlWOX@OXZAYZ[@O[^AY^p@OqrBwrsAYswBwwxAYx!PBw!P!Q@O!Q!]Bw!]!^Dj!^!aAY!a#SBw#S#TE{#T#sBw#s$f@O$f;'SBw;'S;=`HS<%l?AhBw?Ah?BY@O?BY?MnBw?MnO@O!_DsbiSlWc!ROX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+P!VFQbiSOpAYqrE{rsAYswE{wxAYx!PE{!P!QAY!Q!]E{!]!^GY!^!aAY!a#sE{#s$fAY$f;'SE{;'S;=`G|<%l?AhE{?Ah?BYAY?BY?MnE{?MnOAY!VGaXiSc!Rqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0m!VHPP;=`<%lE{!_HVP;=`<%lBw!ZHcW!cxaP!b`Or(trs'ksv(tw!^(t!^!_)e!_;'S(t;'S;=`*P<%lO(t!aIYliSaPlW!b`!dpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx}-_}!OKQ!O!P-_!P!Q$q!Q!^-_!^!_*V!_!a&X!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q!aK_kiSaPlW!b`!dpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx!P-_!P!Q$q!Q!^-_!^!_*V!_!`&X!`!aMS!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q!TM_XaP!b`!dp!fQOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X!aNZ!ZiSgQaPlW!b`!dpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx}-_}!OMz!O!PMz!P!Q$q!Q![Mz![!]Mz!]!^-_!^!_*V!_!a&X!a!c-_!c!}Mz!}#R-_#R#SMz#S#T1k#T#oMz#o#s-_#s$f$q$f$}-_$}%OMz%O%W-_%W%oMz%o%p-_%p&aMz&a&b-_&b1pMz1p4UMz4U4dMz4d4e-_4e$ISMz$IS$I`-_$I`$IbMz$Ib$Je-_$Je$JgMz$Jg$Kh-_$Kh%#tMz%#t&/x-_&/x&EtMz&Et&FV-_&FV;'SMz;'S;:j!#|;:j;=`3X<%l?&r-_?&r?AhMz?Ah?BY$q?BY?MnMz?MnO$q!a!$PP;=`<%lMz!R!$ZY!b`!dpOq*Vqr!$yrs(Vsv*Vwx)ex!a*V!a!b!4t!b;'S*V;'S;=`*s<%lO*V!R!%Q]!b`!dpOr*Vrs(Vsv*Vwx)ex}*V}!O!%y!O!f*V!f!g!']!g#W*V#W#X!0`#X;'S*V;'S;=`*s<%lO*V!R!&QX!b`!dpOr*Vrs(Vsv*Vwx)ex}*V}!O!&m!O;'S*V;'S;=`*s<%lO*V!R!&vV!b`!dp!ePOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!'dX!b`!dpOr*Vrs(Vsv*Vwx)ex!q*V!q!r!(P!r;'S*V;'S;=`*s<%lO*V!R!(WX!b`!dpOr*Vrs(Vsv*Vwx)ex!e*V!e!f!(s!f;'S*V;'S;=`*s<%lO*V!R!(zX!b`!dpOr*Vrs(Vsv*Vwx)ex!v*V!v!w!)g!w;'S*V;'S;=`*s<%lO*V!R!)nX!b`!dpOr*Vrs(Vsv*Vwx)ex!{*V!{!|!*Z!|;'S*V;'S;=`*s<%lO*V!R!*bX!b`!dpOr*Vrs(Vsv*Vwx)ex!r*V!r!s!*}!s;'S*V;'S;=`*s<%lO*V!R!+UX!b`!dpOr*Vrs(Vsv*Vwx)ex!g*V!g!h!+q!h;'S*V;'S;=`*s<%lO*V!R!+xY!b`!dpOr!+qrs!,hsv!+qvw!-Swx!.[x!`!+q!`!a!/j!a;'S!+q;'S;=`!0Y<%lO!+qq!,mV!dpOv!,hvx!-Sx!`!,h!`!a!-q!a;'S!,h;'S;=`!.U<%lO!,hP!-VTO!`!-S!`!a!-f!a;'S!-S;'S;=`!-k<%lO!-SP!-kO|PP!-nP;=`<%l!-Sq!-xS!dp|POv(Vx;'S(V;'S;=`(h<%lO(Vq!.XP;=`<%l!,ha!.aX!b`Or!.[rs!-Ssv!.[vw!-Sw!`!.[!`!a!.|!a;'S!.[;'S;=`!/d<%lO!.[a!/TT!b`|POr)esv)ew;'S)e;'S;=`)y<%lO)ea!/gP;=`<%l!.[!R!/sV!b`!dp|POr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!0]P;=`<%l!+q!R!0gX!b`!dpOr*Vrs(Vsv*Vwx)ex#c*V#c#d!1S#d;'S*V;'S;=`*s<%lO*V!R!1ZX!b`!dpOr*Vrs(Vsv*Vwx)ex#V*V#V#W!1v#W;'S*V;'S;=`*s<%lO*V!R!1}X!b`!dpOr*Vrs(Vsv*Vwx)ex#h*V#h#i!2j#i;'S*V;'S;=`*s<%lO*V!R!2qX!b`!dpOr*Vrs(Vsv*Vwx)ex#m*V#m#n!3^#n;'S*V;'S;=`*s<%lO*V!R!3eX!b`!dpOr*Vrs(Vsv*Vwx)ex#d*V#d#e!4Q#e;'S*V;'S;=`*s<%lO*V!R!4XX!b`!dpOr*Vrs(Vsv*Vwx)ex#X*V#X#Y!+q#Y;'S*V;'S;=`*s<%lO*V!R!4{Y!b`!dpOr!4trs!5ksv!4tvw!6Vwx!8]x!a!4t!a!b!:]!b;'S!4t;'S;=`!;r<%lO!4tq!5pV!dpOv!5kvx!6Vx!a!5k!a!b!7W!b;'S!5k;'S;=`!8V<%lO!5kP!6YTO!a!6V!a!b!6i!b;'S!6V;'S;=`!7Q<%lO!6VP!6lTO!`!6V!`!a!6{!a;'S!6V;'S;=`!7Q<%lO!6VP!7QOyPP!7TP;=`<%l!6Vq!7]V!dpOv!5kvx!6Vx!`!5k!`!a!7r!a;'S!5k;'S;=`!8V<%lO!5kq!7yS!dpyPOv(Vx;'S(V;'S;=`(h<%lO(Vq!8YP;=`<%l!5ka!8bX!b`Or!8]rs!6Vsv!8]vw!6Vw!a!8]!a!b!8}!b;'S!8];'S;=`!:V<%lO!8]a!9SX!b`Or!8]rs!6Vsv!8]vw!6Vw!`!8]!`!a!9o!a;'S!8];'S;=`!:V<%lO!8]a!9vT!b`yPOr)esv)ew;'S)e;'S;=`)y<%lO)ea!:YP;=`<%l!8]!R!:dY!b`!dpOr!4trs!5ksv!4tvw!6Vwx!8]x!`!4t!`!a!;S!a;'S!4t;'S;=`!;r<%lO!4t!R!;]V!b`!dpyPOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!;uP;=`<%l!4t!V!<TXjSaP!b`!dpOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X",
	tokenizers: [
		rj,
		ij,
		aj,
		tj,
		EA,
		ej,
		0,
		1,
		2,
		3,
		4,
		5
	],
	topRules: { Document: [0, 16] },
	dialects: {
		noMatch: 0,
		selfClosing: 515
	},
	tokenPrec: 517
});
function cj(e, t) {
	let n = Object.create(null);
	for (let r of e.getChildren(Ck)) {
		let e = r.getChild(wk), i = r.getChild(Tk) || r.getChild(Ek);
		e && (n[t.read(e.from, e.to)] = i ? i.type.id == Tk ? t.read(i.from + 1, i.to - 1) : t.read(i.from, i.to) : "");
	}
	return n;
}
function lj(e, t) {
	let n = e.getChild(Sk);
	return n ? t.read(n.from, n.to) : " ";
}
function uj(e, t, n) {
	let r;
	for (let i of n) if (!i.attrs || i.attrs(r ||= cj(e.node.parent.firstChild, t))) return {
		parser: i.parser,
		bracketed: !0
	};
	return null;
}
function dj(e = [], t = []) {
	let n = [], r = [], i = [], a = [];
	for (let t of e) (t.tag == "script" ? n : t.tag == "style" ? r : t.tag == "textarea" ? i : a).push(t);
	let o = t.length ? Object.create(null) : null;
	for (let e of t) (o[e.name] || (o[e.name] = [])).push(e);
	return b8((e, t) => {
		let s = e.type.id;
		if (s == eA) return uj(e, t, n);
		if (s == tA) return uj(e, t, r);
		if (s == nA) return uj(e, t, i);
		if (s == xk && a.length) {
			let n = e.node, r = n.firstChild, i = r && lj(r, t), o;
			if (i) {
				for (let e of a) if (e.tag == i && (!e.attrs || e.attrs(o ||= cj(r, t)))) {
					let t = n.lastChild, i = t.type.id == iA ? t.from : n.to;
					if (i > r.to) return {
						parser: e.parser,
						overlay: [{
							from: r.to,
							to: i
						}]
					};
				}
			}
		}
		if (o && s == Ck) {
			let n = e.node, r;
			if (r = n.firstChild) {
				let e = o[t.read(r.from, r.to)];
				if (e) for (let r of e) {
					if (r.tagName && r.tagName != lj(n.parent, t)) continue;
					let e = n.lastChild;
					if (e.type.id == Tk) {
						let t = e.from + 1, n = e.lastChild, i = e.to - (n && n.isError ? 0 : 1);
						if (i > t) return {
							parser: r.parser,
							overlay: [{
								from: t,
								to: i
							}],
							bracketed: !0
						};
					} else if (e.type.id == Ek) return {
						parser: r.parser,
						overlay: [{
							from: e.from,
							to: e.to
						}]
					};
				}
			}
		}
		return null;
	});
}
// node_modules/@lezer/javascript/dist/index.js
var fj = 317, pj = 318, mj = 1, hj = 2, gj = 3, _j = 4, vj = 319, yj = 321, bj = 322, xj = 5, Sj = 6, Cj = 0, wj = [
	9,
	10,
	11,
	12,
	13,
	32,
	133,
	160,
	5760,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8199,
	8200,
	8201,
	8202,
	8232,
	8233,
	8239,
	8287,
	12288
], Tj = 125, Ej = 59, eM = 47, tM = 42, nM = 43, rM = 45, iM = 60, aM = 44, oM = 63, sM = 46, cM = 91, lM = new uD({
	start: !1,
	shift(e, t) {
		return t == xj || t == Sj || t == yj ? e : t == bj;
	},
	strict: !1
}), uM = new CE((e, t) => {
	let { next: n } = e;
	(n == Tj || n == -1 || t.context) && e.acceptToken(vj);
}, {
	contextual: !0,
	fallback: !0
}), dM = new CE((e, t) => {
	let { next: n } = e, r;
	wj.indexOf(n) > -1 || (n != eM || (r = e.peek(1)) != eM && r != tM) && n != Tj && n != Ej && n != -1 && !t.context && e.acceptToken(fj);
}, { contextual: !0 }), fM = new CE((e, t) => {
	e.next == cM && !t.context && e.acceptToken(pj);
}, { contextual: !0 }), pM = new CE((e, t) => {
	let { next: n } = e;
	if (n == nM || n == rM) {
		if (e.advance(), n == e.next) {
			e.advance();
			let n = !t.context && t.canShift(mj);
			e.acceptToken(n ? mj : hj);
		}
	} else n == oM && e.peek(1) == sM && (e.advance(), e.advance(), e.next < 48 || e.next > 57) && e.acceptToken(gj);
}, { contextual: !0 });
function mM(e, t) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122 || e == 95 || e >= 192 || !t && e >= 48 && e <= 57;
}
var hM = new CE((e, t) => {
	if (e.next != iM || !t.dialectEnabled(Cj) || (e.advance(), e.next == eM)) return;
	let n = 0;
	for (; wj.indexOf(e.next) > -1;) e.advance(), n++;
	if (mM(e.next, !0)) {
		for (e.advance(), n++; mM(e.next, !1);) e.advance(), n++;
		for (; wj.indexOf(e.next) > -1;) e.advance(), n++;
		if (e.next == aM) return;
		for (let t = 0;; t++) {
			if (t == 7) {
				if (!mM(e.next, !0)) return;
				break;
			}
			if (e.next != "extends".charCodeAt(t)) break;
			e.advance(), n++;
		}
	}
	e.acceptToken(_j, -n);
}), gM = px({
	"get set async static": Y.modifier,
	"for while do if else switch try catch finally return throw break continue default case defer": Y.controlKeyword,
	"in of await yield void typeof delete instanceof as satisfies": Y.operatorKeyword,
	"let var const using function class extends": Y.definitionKeyword,
	"import export from": Y.moduleKeyword,
	"with debugger new": Y.keyword,
	TemplateString: Y.special(Y.string),
	super: Y.atom,
	BooleanLiteral: Y.bool,
	this: Y.self,
	null: Y.null,
	Star: Y.modifier,
	VariableName: Y.variableName,
	"CallExpression/VariableName TaggedTemplateExpression/VariableName": Y.function(Y.variableName),
	VariableDefinition: Y.definition(Y.variableName),
	Label: Y.labelName,
	PropertyName: Y.propertyName,
	PrivatePropertyName: Y.special(Y.propertyName),
	"CallExpression/MemberExpression/PropertyName": Y.function(Y.propertyName),
	"FunctionDeclaration/VariableDefinition": Y.function(Y.definition(Y.variableName)),
	"ClassDeclaration/VariableDefinition": Y.definition(Y.className),
	"NewExpression/VariableName": Y.className,
	PropertyDefinition: Y.definition(Y.propertyName),
	PrivatePropertyDefinition: Y.definition(Y.special(Y.propertyName)),
	UpdateOp: Y.updateOperator,
	"LineComment Hashbang": Y.lineComment,
	BlockComment: Y.blockComment,
	Number: Y.number,
	String: Y.string,
	Escape: Y.escape,
	ArithOp: Y.arithmeticOperator,
	LogicOp: Y.logicOperator,
	BitOp: Y.bitwiseOperator,
	CompareOp: Y.compareOperator,
	RegExp: Y.regexp,
	Equals: Y.definitionOperator,
	Arrow: Y.function(Y.punctuation),
	": Spread": Y.punctuation,
	"( )": Y.paren,
	"[ ]": Y.squareBracket,
	"{ }": Y.brace,
	"InterpolationStart InterpolationEnd": Y.special(Y.brace),
	".": Y.derefOperator,
	", ;": Y.separator,
	"@": Y.meta,
	TypeName: Y.typeName,
	TypeDefinition: Y.definition(Y.typeName),
	"type enum interface implements namespace module declare": Y.definitionKeyword,
	"abstract global Privacy readonly override": Y.modifier,
	"is keyof unique infer asserts": Y.operatorKeyword,
	JSXAttributeValue: Y.attributeValue,
	JSXText: Y.content,
	"JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Y.angleBracket,
	"JSXIdentifier JSXNameSpacedName": Y.tagName,
	"JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Y.attributeName,
	"JSXBuiltin/JSXIdentifier": Y.standard(Y.tagName)
}), _M = {
	__proto__: null,
	export: 20,
	as: 25,
	from: 33,
	default: 36,
	async: 41,
	function: 42,
	in: 52,
	out: 55,
	const: 56,
	extends: 60,
	this: 64,
	true: 72,
	false: 72,
	null: 84,
	void: 88,
	typeof: 92,
	super: 108,
	new: 142,
	delete: 154,
	yield: 163,
	await: 167,
	class: 172,
	public: 237,
	private: 237,
	protected: 237,
	readonly: 239,
	instanceof: 258,
	satisfies: 261,
	import: 294,
	keyof: 351,
	unique: 355,
	infer: 361,
	asserts: 397,
	is: 399,
	abstract: 419,
	implements: 421,
	type: 423,
	let: 426,
	var: 428,
	using: 431,
	interface: 437,
	enum: 441,
	namespace: 447,
	module: 449,
	declare: 453,
	global: 457,
	defer: 473,
	for: 478,
	of: 487,
	while: 490,
	with: 494,
	do: 498,
	if: 502,
	else: 504,
	switch: 508,
	case: 514,
	try: 520,
	catch: 524,
	finally: 528,
	return: 532,
	throw: 536,
	break: 540,
	continue: 544,
	debugger: 548
}, vM = {
	__proto__: null,
	async: 129,
	get: 131,
	set: 133,
	declare: 195,
	public: 197,
	private: 197,
	protected: 197,
	static: 199,
	abstract: 201,
	override: 203,
	readonly: 209,
	accessor: 211,
	new: 403
}, yM = {
	__proto__: null,
	"<": 193
}, bM = dD.deserialize({
	version: 14,
	states: "$G`Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Im'#ImO1XQ`O'#GtO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JsO6[Q!0MxO'#JtO6uQ`O'#F^O6zQ,UO'#FuOOQ!0Lf'#Fg'#FgO7VO7dO'#FgO9XQMhO'#F}O9`Q`O'#F|OOQ!0Lf'#Jt'#JtOOQ!0Lb'#Js'#JsO9eQ`O'#GxOOQ['#Ka'#KaO9pQ`O'#IZO9uQ!0LrO'#I[OOQ['#Ja'#JaOOQ['#I`'#I`Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GtO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EzO;hQMhO'#FfO;xQ`O'#GtOOQO'#Kb'#KbO;}Q`O'#KbO<]Q`O'#G|O<]Q`O'#G}O<]Q`O'#HPO<bQ`O'#HSO=_Q`O'#HVO>vQ`O'#CeO?WQ`O'#HdO?`Q`O'#HjO?`Q`O'#HlO`QlO'#HnO?`Q`O'#HpO?`Q`O'#HsO?eQ`O'#HyO?jQ!0LsO'#IPO%[QlO'#IRO?uQ!0LsO'#ITO@QQ!0LsO'#IVO9uQ!0LrO'#IXO@]Q!0MxO'#CiOA_QpO'#DlQOQ`OOO%[QlO'#EQOAuQ`O'#ETO:dQMhO'#EnOBQQ`O'#EnOB]Q!bO'#FfOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jw'#JwO%[QlO'#JwOOQO'#Jz'#JzOOQO'#Ii'#IiOC]QpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#KO'#KOODXQ!0MSO'#EgODcQpO'#EWOOQO'#Jy'#JyODwQpO'#JzOFUQpO'#EWODcQpO'#EgPFcO&2DjO'#CbPOOO)CEO)CEOOOOO'#Ia'#IaOFnO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ib'#IbOF|O&jO,59UOG[Q!L^O'#DcOOOO'#Id'#IdOGcO#@ItO,59{OOQ!0Lf,59{,59{OGqQlO'#IeOHUQ`O'#JuOJTQ!fO'#JuO+}QlO'#JuOJ[Q`O,5:ROJuQ`O'#EpOKPQ`O'#KUOK[Q`O'#KTOK[Q`O'#KTOKdQ`O,5;^OKiQ`O'#KSOOQ!0Ln,5:^,5:^OKpQlO,5:^OMnQ!0MxO,5:fON_Q`O,5:nONdQ!0LrO'#KRON{Q`O'#KQO9eQ`O'#KQO! aQ`O'#KQO! iQ`O,5;]O! nQ`O'#KQO!#sQ!fO'#JtOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$cQ!fO,5:sOOQS'#J{'#J{OOQO-E<k-E<kO9kQ`O,5=`O!$yQ`O,5=`O!%OQlO,5;ZO!'RQMhO'#EkO!(lQ`O,5;ZO!(qQlO'#DyO!({QpO,5;eO!)TQpO,5;eO%[QlO,5;eOOQ['#FU'#FUOOQ['#FW'#FWO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fO%[QlO,5;fOOQ['#F['#F[O!)cQlO,5;uOOQ!0Lf,5;z,5;zOOQ!0Lf,5;{,5;{OOQ!0Lf,5;},5;}O%[QlO'#IqO!+fQ!0LrO,5<jO%[QlO,5;fO!'RQMhO,5;fO!,TQMhO,5;fO!-uQMhO'#E^O%[QlO,5;xOOQ!0Lf,5;|,5;|O!-|Q,UO'#FkO!.yQ,UO'#KZO!.eQ,UO'#KZO!/QQ,UO'#KZOOQO'#KZ'#KZO!/fQ,UO,5<TOOOW,5<a,5<aO!/wQlO'#FwOOOW'#Ip'#IpO7VO7dO,5<RO!0OQ,UO'#FyOOQ!0Lf,5<R,5<RO!0oQ$IUO'#CyOOQ!0Lh'#C}'#C}O!1SO#@ItO'#DRO!1pQMjO,5<fO!1wQ`O,5<iO!3aQ(CWO'#GYO!3qQ`O'#GZO!3vQ`O'#GZO!5fQ(CWO'#G_O!6kQpO'#GcOOQO'#Go'#GoO!,[QMhO'#GnOOQO'#Gq'#GqO!,[QMhO'#GpO!7^Q$IUO'#JmOOQ!0Lh'#Jm'#JmO!7hQ`O'#JlO!7vQ`O'#JkO!8OQ`O'#CuOOQ!0Lh'#C{'#C{O!8aQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8fQ`O,5<fO1SQ`O'#DZO!,[QMhO'#GQO!,[QMhO'#GSO!8nQ`O'#GUO!8sQ`O'#GVO!3vQ`O'#G]O!,[QMhO'#GbO<]Q`O'#JlO!8xQ`O'#EqO!9gQ`O,5<hOOQ!0Lb'#Cr'#CrO!9oQ`O'#ErO!:iQpO'#EsOOQ!0Lb'#KS'#KSO!:pQ!0LrO'#KcO9uQ!0LrO,5=dO`QlO,5>uOOQ['#Ji'#JiOOQ[,5>v,5>vOOQ[-E<^-E<^O!<oQ!0MxO,5:bO!=cQpO,5:`O!?_Q!0MxO,5:jO%[QlO,5:jO!AuQ!0MxO,5:lOOQO,5@|,5@|O!BfQMhO,5=`O!BtQ!0LrO'#JjO9`Q`O'#JjO!CVQ!0LrO,59ZO!CbQpO,59ZO!CjQMhO,59ZO:dQMhO,59ZO!CuQ`O,5;ZO!C}Q`O'#HcO!DcQ`O'#KfO%[QlO,5<OO!=cQpO,5<QO!DkQ`O,5={O!DpQ`O,5={O!DuQ`O,5={O!ETQ`O,5={O9uQ!0LrO,5={O<]Q`O,5=kOOQO'#Cy'#CyO!E[QpO,5=hO!EdQMhO,5=iO!EoQ`O,5=kO!EtQ!bO,5=nO!E|Q`O'#KbO?eQ`O'#HXO9kQ`O'#HZO!FRQ`O'#HZO:dQMhO'#H]O!FWQ`O'#H]OOQ[,5=q,5=qO!F]Q`O'#H^O!FnQ`O'#CoO!FsQ`O,59PO!F}Q`O,59PO!ISQlO,59POOQ[,59P,59PO!IdQ!0LrO,59PO%[QlO,59PO!KoQlO'#HfOOQ['#Hg'#HgOOQ['#Hh'#HhO`QlO,5>OO!LVQ`O,5>OO`QlO,5>UO`QlO,5>WO!L[Q`O,5>YO`QlO,5>[O!LaQ`O,5>_O!LfQlO,5>eOOQ[,5>k,5>kO%[QlO,5>kO9uQ!0LrO,5>mOOQ[,5>o,5>oO#!pQ`O,5>oOOQ[,5>q,5>qO#!pQ`O,5>qOOQ[,5>s,5>sO##^QpO'#D_O%[QlO'#JwO##hQpO'#JwO#$SQpO'#DmO#$eQpO'#DmO#&vQlO'#DmO#&}Q`O'#JvO#'VQ`O,5:WO#'[Q`O'#EtO#'gQ`O'#EtO#'lQ`O'#KVO#'tQ`O,5;_O#'yQpO'#DmO#(WQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(_Q`O,5:oO?eQ`O,5;YO!CbQpO,5;YO!CjQMhO,5;YO:dQMhO,5;YO#(gQ`O,5@cO#(lQ07dO,5:sOOQO-E<g-E<gO#)rQ!0MSO,5;RODcQpO,5:rO#)|QpO,5:rODcQpO,5;RO!CVQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*ZQ!0LrO,5;RO#*fQ!0LrO,5;RO!CbQpO,5:rOOQO,5;X,5;XO#*tQ!0LrO,5;RPOOO'#I_'#I_P#+YO&2DjO,58|POOO,58|,58|OOOO-E<_-E<_OOQ!0Lh1G.p1G.pOOOO-E<`-E<`OOOO,59},59}O#+eQ!bO,59}OOOO-E<b-E<bOOQ!0Lf1G/g1G/gO#+jQ!fO,5?PO+}QlO,5?POOQO,5?V,5?VO#+tQlO'#IeOOQO-E<c-E<cO#,RQ`O,5@aO#,ZQ!fO,5@aO#,bQ`O,5@oOOQ!0Lf1G/m1G/mO%[QlO,5@pO#,jQ`O'#IkOOQO-E<i-E<iO#,bQ`O,5@oOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@mO#-OQ!0LrO,5@mO#-aQ!0LrO,5@mO#-hQ`O,5@lO9eQ`O,5@lO#-pQ`O,5@lO#.OQ`O'#InO#-hQ`O,5@lOOQ!0Lb1G0w1G0wO!({QpO,5:uO!)WQpO,5:uOOQS,5:w,5:wO#.pQdO,5:wO#.xQMhO1G2zO9kQ`O1G2zOOQ!0Lf1G0u1G0uO#/WQ!0MxO1G0uO#0]Q!0MvO,5;VOOQ!0Lh'#GX'#GXO#0yQ!0MzO'#JmO!%OQlO1G0uO#3UQ!fO'#JxO%[QlO'#JxO#3`Q`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1P1G1PO%[QlO1G1POOQ!0Lf1G1g1G1gO#3eQ`O1G1PO#5yQ!0MxO1G1QO#6QQ!0MxO1G1QO#8hQ!0MxO1G1QO#8oQ!0MxO1G1QO#;VQ!0MxO1G1QO#=mQ!0MxO1G1QO#=tQ!0MxO1G1QO#={Q!0MxO1G1QO#@cQ!0MxO1G1QO#@jQ!0MxO1G1QO#BwQ?MtO'#CiO#DrQ?MtO1G1aO#DyQ?MtO'#JtO#E^Q!0MxO,5?]OOQ!0Lb-E<o-E<oO#GkQ!0MxO1G1QO#HhQ!0MzO1G1QOOQ!0Lf1G1Q1G1QO#IkQMjO'#J}O#IuQ`O,5:xO#IzQ!0MxO1G1dO#JnQ,UO,5<XO#JvQ,UO,5<YO#KOQ,UO'#FpO#KgQ`O'#FoOOQO'#K['#K[OOQO'#Io'#IoO#KlQ,UO1G1oOOQ!0Lf1G1o1G1oOOOW1G1z1G1zO#K}Q?MtO'#JsO#LXQ`O,5<cO!)cQlO,5<cOOOW-E<n-E<nOOQ!0Lf1G1m1G1mO#L^QpO'#KZOOQ!0Lf,5<e,5<eO#LfQpO,5<eO#LkQMhO'#DTOOOO'#Ic'#IcO#LrO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2QO!8sQ`O'#IsO#L}Q`O,5<{OOQ!0Lh,5<x,5<xO!,[QMhO'#IvO#MkQMjO,5=YO!,[QMhO'#IxO#N^QMjO,5=[O!'RQMhO,5=^OOQO1G2T1G2TO#NhQ!dO'#CrO#N{Q(CWO'#ErOOQO'#KW'#KWO$!TQpO'#GcO$!kQ!dO,5<tO$!rQ`O'#K^O9eQ`O'#K^O$#QQ`O,5<vO$#hQ!dO'#C{O!,[QMhO,5<uO$#rQ`O'#G[O$$WQ`O,5<uO$$]Q!dO'#GXO$$jQ!dO'#K_O$$tQ`O'#K_O!'RQMhO'#K_O$$yQ`O,5<yO$%OQlO'#JwO$%YQpO'#GdO#$eQpO'#GdO$%kQ`O'#GhO!3vQ`O'#GlO$%pQ!0LrO'#IuO$%{QpO,5<}OOQ!0Lp,5<},5<}O$&SQpO'#GdO$&aQpO'#GeO$&rQpO'#GeO$&wQMjO,5=YO$'XQMjO,5=[OOQ!0Lh,5=_,5=_O!,[QMhO,5@WO!,[QMhO,5@WO$'iQ`O'#IzO$'}Q`O,5@VO$(VQ`O,59aOOQ!0Lh,59i,59iO$([Q`O,5@WO$)[Q$IYO,59uOOQ!0Lh'#Jq'#JqO$)}QMjO,5<lO$*pQMjO,5<nO<eQ`O,5<pOOQ!0Lh,5<q,5<qO$*zQ`O,5<wO$+PQMjO,5<|O$+aQ`O'#KQO!%OQlO1G2SO$+fQ`O1G2SO9eQ`O'#KTO$+kQ`O'#D_O9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I|O$+yQ!0LrO,5@}OOQ[1G3O1G3OOOQ[1G4a1G4aOOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-{Q!0MxO1G0UOOQ[1G2z1G2zO!'RQMhO1G2zO%[QlO1G2zO#.{Q`O1G2zO$0PQMhO'#EkOOQ!0Lb,5@U,5@UO$0^Q!0LrO,5@UOOQ[1G.u1G.uO!CVQ!0LrO1G.uO!CbQpO1G.uO!CjQMhO1G.uO$0oQ`O1G0uO$0tQ`O'#CiO$1PQ`O'#KgO$1XQ`O,5=}O$1^Q`O'#KgO$1cQ`O'#KgO$1qQ`O'#JSO$2PQ`O,5AQO$2XQ!fO1G1jOOQ!0Lf1G1l1G1lO9kQ`O1G3gO<eQ`O1G3gO$2`Q`O1G3gO$2eQ`O1G3gO!DuQ`O1G3gO9uQ!0LrO1G3gOOQ[1G3g1G3gO!EoQ`O1G3VO!'RQMhO1G3SO$2jQ`O1G3SOOQ[1G3T1G3TO!'RQMhO1G3TO$2oQ`O1G3TO$2wQpO'#HROOQ[1G3V1G3VO!6fQpO'#JOO!EtQ!bO1G3YOOQ[1G3Y1G3YOOQ[,5=s,5=sO$3PQMhO,5=uO9kQ`O,5=uO$%kQ`O,5=wO9`Q`O,5=wO!CbQpO,5=wO!CjQMhO,5=wO:dQMhO,5=wO$3_Q`O'#KeO$3jQ`O,5=xOOQ[1G.k1G.kO$3oQ!0LrO1G.kO<eQ`O1G.kO$3zQ`O1G.kO9uQ!0LrO1G.kO$6SQ!fO,5ASO$6aQ`O,5ASO9eQ`O,5ASO$6lQlO,5>QO$6sQ`O,5>QOOQ[1G3j1G3jO`QlO1G3jOOQ[1G3p1G3pOOQ[1G3r1G3rO?`Q`O1G3tO$6xQlO1G3vO$:|QlO'#HuOOQ[1G3y1G3yO$;ZQ`O'#H{O?eQ`O'#H}OOQ[1G4P1G4PO$;cQlO1G4PO9uQ!0LrO1G4VOOQ[1G4X1G4XOOQ!0Lb'#G`'#G`O9uQ!0LrO1G4ZO9uQ!0LrO1G4]O$?jQ`O,5@cO9eQ`O,5;`O?eQ`O,5:XO!)cQlO,5:XO!CbQpO,5:XO$?oQ?MtO,5:XOOQO,5;`,5;`O$?yQpO'#IfO$@aQ`O,5@bOOQ!0Lf1G/r1G/rO!)cQlO,5;`O$@iQpO'#IlO$@sQ`O,5@qOOQ!0Lb1G0y1G0yO#$eQpO,5:XOOQO'#Ih'#IhO$@{QpO,5:qOOQ!0Ln,5:q,5:qO#(bQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?eQ`O1G0tO!CbQpO1G0tO!CjQMhO1G0tOOQ!0Lb1G5}1G5}O!CVQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$ASQ!0LrO1G0mO$A_Q!0LrO1G0mO!CbQpO1G0^ODcQpO1G0^O$AmQ!0LrO1G0mOOQO1G0^1G0^O$BRQ!0MxO1G0mPOOO-E<]-E<]POOO1G.h1G.hOOOO1G/i1G/iO$B]Q!bO,5<jO$BeQ!fO1G4kOOQO1G4q1G4qO%[QlO,5?PO$BoQ`O1G5{O$BwQ`O1G6ZO$CPQ!fO1G6[O9eQ`O,5?VO$CZQ!0MxO1G6XO%[QlO1G6XO$CkQ!0LrO1G6XO$C|Q`O1G6WO$C|Q`O1G6WO9eQ`O1G6WO$DUQ`O,5?YO9eQ`O,5?YOOQO,5?Y,5?YO$DjQ`O,5?YO$+aQ`O,5?YOOQO-E<l-E<lOOQS1G0a1G0aOOQS1G0c1G0cO#.sQ`O1G0cOOQ[7+(f7+(fO!'RQMhO7+(fO%[QlO7+(fO$DxQ`O7+(fO$ETQMhO7+(fO$EcQ!0MzO,5=YO$GnQ!0MzO,5=[O$IyQ!0MzO,5=YO$L[Q!0MzO,5=[O$NmQ!0MzO,59uO%!rQ!0MzO,5<lO%$}Q!0MzO,5<nO%'YQ!0MzO,5<|OOQ!0Lf7+&a7+&aO%)kQ!0MxO7+&aO%*_QlO'#IgO%*lQ`O,5@dO%*tQ!fO,5@dOOQ!0Lf1G0P1G0PO%+OQ`O7+&kOOQ!0Lf7+&k7+&kO%+TQ?MtO,5:fO%[QlO7+&{O%+_Q?MtO,5:bO%+lQ?MtO,5:jO%+vQ?MtO,5:lO%,QQMhO'#IjO%,[Q`O,5@iOOQ!0Lh1G0d1G0dOOQO1G1s1G1sOOQO1G1t1G1tO%,dQ!jO,5<[O!)cQlO,5<ZOOQO-E<m-E<mOOQ!0Lf7+'Z7+'ZOOOW7+'f7+'fOOOW1G1}1G1}O%,oQ`O1G1}OOQ!0Lf1G2P1G2POOOO,59o,59oO%,tQ!dO,59oOOOO-E<a-E<aOOQ!0Lh1G/X1G/XO%,{Q!0MxO7+'lOOQ!0Lh,5?_,5?_O%-oQMhO1G2gP%-vQ`O'#IsPOQ!0Lh-E<q-E<qO%.dQMjO,5?bOOQ!0Lh-E<t-E<tO%/VQMjO,5?dOOQ!0Lh-E<v-E<vO%/aQ!dO1G2xO%/hQ!dO'#CrO%0OQMhO'#KTO$%OQlO'#JwOOQ!0Lh1G2`1G2`O%0YQ`O'#IrO%0qQ`O,5@xO%0qQ`O,5@xO%0yQ`O,5@xO%1UQ`O,5@xOOQO1G2b1G2bO%1dQMjO1G2aO$+aQ`O'#K^O!,[QMhO1G2aO%1tQ(CWO'#ItO%2RQ`O,5@yO!'RQMhO,5@yO%2ZQ!dO,5@yOOQ!0Lh1G2e1G2eO%4kQ!fO'#CiO%4uQ`O,5=QOOQ!0Lb,5=O,5=OO%4}QpO,5=OOOQ!0Lb,5=P,5=PODSQ`O,5=OO%5YQpO,5=OOOQ!0Lb,5=S,5=SO$+aQ`O,5=WOOQO,5?a,5?aOOQO-E<s-E<sOOQ!0Lp1G2i1G2iO#$eQpO,5=OO$%OQlO,5=QO%5hQ`O,5=PO%5sQpO,5=PO!,[QMhO'#IvO%6mQMjO1G2tO!,[QMhO'#IxO%7`QMjO1G2vO%7jQMjO1G5rO%7tQMjO1G5rOOQO,5?f,5?fOOQO-E<x-E<xOOQO1G.{1G.{O!,[QMhO1G5rO!,[QMhO1G5rO!=cQpO,59wO%[QlO,59wOOQ!0Lh,5<k,5<kO%8RQ`O1G2[O!,[QMhO1G2cO%8WQ!0MxO7+'nOOQ!0Lf7+'n7+'nO!%OQlO7+'nO%8zQ`O,5;`OOQ!0Lb,5?h,5?hOOQ!0Lb-E<z-E<zO%9PQ!dO'#K`O#(bQ`O7+(fO4UQ!fO7+(fO$D{Q`O7+(fO%9ZQ!0MvO'#CiO%9nQ!0MvO,5=TO%:RQ`O,5=TO%:ZQ`O,5=TOOQ!0Lb1G5p1G5pOOQ[7+$a7+$aO!CVQ!0LrO7+$aO!CbQpO7+$aO!%OQlO7+&aO%:`Q`O'#JRO%:wQ`O,5AROOQO1G3i1G3iO9kQ`O,5ARO%:wQ`O,5ARO%;PQ`O,5AROOQO,5?n,5?nOOQO-E=Q-E=QOOQ!0Lf7+'U7+'UO%;UQ`O7+)RO9uQ!0LrO7+)RO9kQ`O7+)RO<eQ`O7+)RO%;ZQ`O7+)ROOQ[7+)R7+)ROOQ[7+(q7+(qO%;`Q!0MvO7+(nO!'RQMhO7+(nO!EjQ`O7+(oOOQ[7+(o7+(oO!'RQMhO7+(oO%;jQ`O'#KdO%;uQ`O,5=mOOQO,5?j,5?jOOQO-E<|-E<|OOQ[7+(t7+(tO%=XQpO'#H[OOQ[1G3a1G3aO!'RQMhO1G3aO%[QlO1G3aO%=`Q`O1G3aO%=kQMhO1G3aO9uQ!0LrO1G3cO$%kQ`O1G3cO9`Q`O1G3cO!CbQpO1G3cO!CjQMhO1G3cO%=yQ`O'#JQO%>_Q`O,5APO%>gQpO,5APOOQ!0Lb1G3d1G3dOOQ[7+$V7+$VO<eQ`O7+$VO9uQ!0LrO7+$VO%>rQ`O7+$VO%[QlO1G6nO%[QlO1G6oO%>wQ!0LrO'#KWO%?cQ`O1G6nO%?kQlO1G3lO%?rQ`O1G3lO%?wQlO1G3lOOQ[7+)U7+)UO9uQ!0LrO7+)`O`QlO7+)bOOQ['#Kj'#KjOOQ['#JT'#JTO%@OQlO,5>aOOQ[,5>a,5>aO%[QlO'#HvO%@]Q`O'#HxOOQ[,5>g,5>gO9eQ`O,5>gOOQ[,5>i,5>iOOQ[7+)k7+)kOOQ[7+)q7+)qOOQ[7+)u7+)uOOQ[7+)w7+)wO%@bQpO1G5}O%@|Q`O1G0zOOQO1G/s1G/sO%AXQ?MtO1G/sO?eQ`O1G/sO!)cQlO'#DmOOQO,5?Q,5?QOOQO-E<d-E<dO%AcQ?MtO1G0zOOQO,5?W,5?WOOQO-E<j-E<jO!CbQpO1G/sOOQO-E<f-E<fOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(bQ`O7+%uOOQ!0Lf7+&`7+&`O?eQ`O7+&`O!CbQpO7+&`OOQO7+%x7+%xO$BRQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%AmQ!0LrO7+&XO!CVQ!0LrO7+%xO!CbQpO7+%xO%AxQ!0LrO7+&XO%BWQ!0MxO7++sO%[QlO7++sO%BhQ`O7++rO%BhQ`O7++rOOQO1G4t1G4tO9eQ`O1G4tO%BpQ`O1G4tOOQS7+%}7+%}O#(bQ`O<<LQO4UQ!fO<<LQO%COQ`O<<LQOOQ[<<LQ<<LQO!'RQMhO<<LQO%[QlO<<LQO%CWQ`O<<LQO%CcQ!0MzO,5?bO%EnQ!0MzO,5?dO%GyQ!0MzO1G2aO%J[Q!0MzO1G2tO%LgQ!0MzO1G2vO%NrQ!fO,5?RO%[QlO,5?ROOQO-E<e-E<eO%N|Q`O1G6OOOQ!0Lf<<JV<<JVO& UQ?MtO1G0uO&#]Q?MtO1G1QO&#dQ?MtO1G1QO&%eQ?MtO1G1QO&%lQ?MtO1G1QO&'mQ?MtO1G1QO&)nQ?MtO1G1QO&)uQ?MtO1G1QO&)|Q?MtO1G1QO&+}Q?MtO1G1QO&,UQ?MtO1G1QO&,]Q!0MxO<<JgO&.TQ?MtO1G1QO&/QQ?MvO1G1QO&0TQ?MvO'#JmO&2ZQ?MtO1G1dO&2hQ?MtO1G0UO&2rQMjO,5?UOOQO-E<h-E<hO!)cQlO'#FrOOQO'#K]'#K]OOQO1G1v1G1vO&2|Q`O1G1uO&3RQ?MtO,5?]OOOW7+'i7+'iOOOO1G/Z1G/ZO&3]Q!dO1G4yOOQ!0Lh7+(R7+(RP!'RQMhO,5?_O!,[QMhO7+(dO&3dQ`O,5?^O9eQ`O,5?^O$+aQ`O,5?^OOQO-E<p-E<pO&3rQ`O1G6dO&3rQ`O1G6dO&3zQ`O1G6dO&4VQMjO7+'{O&4gQ!dO,5?`O&4qQ`O,5?`O!'RQMhO,5?`OOQO-E<r-E<rO&4vQ!dO1G6eO&5QQ`O1G6eO&5YQ`O1G2lO!'RQMhO1G2lOOQ!0Lb1G2j1G2jOOQ!0Lb1G2k1G2kO%4}QpO1G2jO!CbQpO1G2jODSQ`O1G2jOOQ!0Lb1G2r1G2rO&5_QpO1G2jO&5mQ`O1G2lO$+aQ`O1G2kODSQ`O1G2kO$%OQlO1G2lO&5uQ`O1G2kO&6iQMjO,5?bOOQ!0Lh-E<u-E<uO&7[QMjO,5?dOOQ!0Lh-E<w-E<wO!,[QMhO7++^O&7fQMjO7++^O&7pQMjO7++^OOQ!0Lh1G/c1G/cO&7}Q`O1G/cOOQ!0Lh7+'v7+'vO&8SQMjO7+'}O&8dQ!0MxO<<KYOOQ!0Lf<<KY<<KYO&9WQ`O1G0zO!'RQMhO'#I{O&9]Q`O,5@zO&;_Q!fO<<LQO!'RQMhO1G2oO&;fQ!0LrO1G2oOOQ[<<G{<<G{O!CVQ!0LrO<<G{O&;wQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?m,5?mO&<kQ`O,5?mO&<pQ`O,5?mOOQO-E=P-E=PO&=OQ`O1G6mO&=OQ`O1G6mO9kQ`O1G6mO<eQ`O<<LmOOQ[<<Lm<<LmO&=WQ`O<<LmO9uQ!0LrO<<LmO9kQ`O<<LmOOQ[<<LY<<LYO%;`Q!0MvO<<LYOOQ[<<LZ<<LZO!EjQ`O<<LZO&=]QpO'#I}O&=hQ`O,5AOO!)cQlO,5AOOOQ[1G3X1G3XOOQO'#JP'#JPO9uQ!0LrO'#JPO&=pQpO,5=vOOQ[,5=v,5=vO&=wQpO'#EgO&>OQpO'#GfO&>TQ`O7+({O&>YQ`O7+({OOQ[7+({7+({O!'RQMhO7+({O%[QlO7+({O&>bQ`O7+({OOQ[7+(}7+(}O9uQ!0LrO7+(}O$%kQ`O7+(}O9`Q`O7+(}O!CbQpO7+(}O&>mQ`O,5?lOOQO-E=O-E=OOOQO'#H_'#H_O&>xQ`O1G6kO9uQ!0LrO<<GqOOQ[<<Gq<<GqO<eQ`O<<GqO&?QQ`O7+,YO&?VQ`O7+,ZO%[QlO7+,YO%[QlO7+,ZOOQ[7+)W7+)WO&?[Q`O7+)WO&?aQlO7+)WO&?hQ`O7+)WOOQ[<<Lz<<LzOOQ[<<L|<<L|OOQ[-E=R-E=ROOQ[1G3{1G3{O&?mQ`O,5>bOOQ[,5>d,5>dO&?rQ`O1G4RO9eQ`O7+&fO!)cQlO7+&fOOQO7+%_7+%_O&?wQ?MtO1G6[O?eQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?eQ`O<<IzOOQO<<Is<<IsO$BRQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!CVQ!0LrO<<IdO&@RQ!0LrO<<IsO&@^Q!0MxO<= _O&@nQ`O<= ^OOQO7+*`7+*`O9eQ`O7+*`OOQ[ANAlANAlO&@vQ!fOANAlO!'RQMhOANAlO#(bQ`OANAlO4UQ!fOANAlO&@}Q`OANAlO%[QlOANAlO&AVQ!0MzO7+'{O&ChQ!0MzO,5?bO&EsQ!0MzO,5?dO&HOQ!0MzO7+'}O&JaQ!fO1G4mO&JkQ?MtO7+&aO&LoQ?MvO,5=YO&NvQ?MvO,5=[O' WQ?MvO,5=YO' hQ?MvO,5=[O' xQ?MvO,59uO'$OQ?MvO,5<lO'&RQ?MvO,5<nO'(gQ?MvO,5<|O'*]Q?MtO7+'lO'*jQ?MtO7+'nO'*wQ`O,5<^OOQO7+'a7+'aOOQ!0Lh7+*e7+*eO'*|QMjO<<LOOOQO1G4x1G4xO'+TQ`O1G4xO'+`Q`O1G4xO'+nQ`O7+,OO'+nQ`O7+,OO!'RQMhO1G4zO'+vQ!dO1G4zO',QQ`O7+,PO',YQ`O7+(WO',eQ!dO7+(WOOQ!0Lb7+(U7+(UOOQ!0Lb7+(V7+(VO!CbQpO7+(UODSQ`O7+(UO',oQ`O7+(WO!'RQMhO7+(WO$+aQ`O7+(VO',tQ`O7+(WODSQ`O7+(VO',|QMjO<<NxO!,[QMhO<<NxOOQ!0Lh7+$}7+$}O'-WQ!dO,5?gOOQO-E<y-E<yO'-bQ!0MvO7+(ZO!'RQMhO7+(ZOOQ[AN=gAN=gO9kQ`O1G5XOOQO1G5X1G5XO'-rQ`O1G5XO'-wQ`O7+,XO'-wQ`O7+,XO9uQ!0LrOANBXO<eQ`OANBXOOQ[ANBXANBXO'.PQ`OANBXOOQ[ANAtANAtOOQ[ANAuANAuO'.UQ`O,5?iOOQO-E<{-E<{O'.aQ?MtO1G6jOOQO,5?k,5?kOOQO-E<}-E<}OOQ[1G3b1G3bO'.kQ`O,5=QOOQ[<<Lg<<LgO!'RQMhO<<LgO&>TQ`O<<LgO'.pQ`O<<LgO%[QlO<<LgOOQ[<<Li<<LiO9uQ!0LrO<<LiO$%kQ`O<<LiO9`Q`O<<LiO'.xQpO1G5WO'/TQ`O7+,VOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= t<= tOOQ[<= u<= uO'/]Q`O<= tO'/bQ`O<= uOOQ[<<Lr<<LrO'/gQ`O<<LrO'/lQlO<<LrOOQ[1G3|1G3|O?eQ`O7+)mO'/sQ`O<<JQO'0OQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$BRQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<Mz<<MzOOQ[G27WG27WO!'RQMhOG27WO#(bQ`OG27WO'0YQ!fOG27WO4UQ!fOG27WO'0aQ`OG27WO'0iQ?MtO<<JgO'0vQ?MvO1G2aO'2lQ?MvO,5?bO'4oQ?MvO,5?dO'6rQ?MvO1G2tO'8uQ?MvO1G2vO':xQ?MtO<<KYO';VQ?MtO<<I{OOQO1G1x1G1xO!,[QMhOANAjOOQO7+*d7+*dO';dQ`O7+*dO';oQ`O<= jO';wQ!dO7+*fOOQ!0Lb<<Kr<<KrO$+aQ`O<<KrODSQ`O<<KrO'<RQ`O<<KrO!'RQMhO<<KrOOQ!0Lb<<Kp<<KpO!CbQpO<<KpO'<^Q!dO<<KrOOQ!0Lb<<Kq<<KqO'<hQ`O<<KrO!'RQMhO<<KrO$+aQ`O<<KqO'<mQMjOANDdO'<wQ!0MvO<<KuOOQO7+*s7+*sO9kQ`O7+*sO'=XQ`O<= sOOQ[G27sG27sO9uQ!0LrOG27sO<eQ`OG27sO!)cQlO1G5TO'=aQ`O7+,UO'=iQ`O1G2lO&>TQ`OANBROOQ[ANBRANBRO!'RQMhOANBRO'=nQ`OANBROOQ[ANBTANBTO9uQ!0LrOANBTO$%kQ`OANBTOOQO'#H`'#H`OOQO7+*r7+*rOOQ[G22wG22wOOQ[ANE`ANE`OOQ[ANEaANEaOOQ[ANB^ANB^O'=vQ`OANB^OOQ[<<MX<<MXO!)cQlOAN?lOOQOG24yG24yO$BRQ!0MxOG24yO#(bQ`OLD,rOOQ[LD,rLD,rO!'RQMhOLD,rO'={Q!fOLD,rO'>SQ?MvO7+'{O'?xQ?MvO,5?bO'A{Q?MvO,5?dO'DOQ?MvO7+'}O'EtQMjOG27UOOQO<<NO<<NOOOQ!0LbANA^ANA^O$+aQ`OANA^ODSQ`OANA^O'FUQ!dOANA^OOQ!0LbANA[ANA[O'F]Q`OANA^O!'RQMhOANA^O'FhQ!dOANA^OOQ!0LbANA]ANA]OOQO<<N_<<N_OOQ[LD-_LD-_O9uQ!0LrOLD-_O'FrQ?MtO7+*oOOQO'#Gg'#GgOOQ[G27mG27mO&>TQ`OG27mO!'RQMhOG27mOOQ[G27oG27oO9uQ!0LrOG27oOOQ[G27xG27xO'F|Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!^!$(!^O#(bQ`O!$(!^O!'RQMhO!$(!^O'GWQ!0MzOG27UOOQ!0LbG26xG26xO$+aQ`OG26xO'IiQ`OG26xODSQ`OG26xO'ItQ!dOG26xO!'RQMhOG26xOOQ[!$(!y!$(!yOOQ[LD-XLD-XO&>TQ`OLD-XOOQ[LD-ZLD-ZOOQ[!)9Ex!)9ExO#(bQ`O!)9ExOOQ!0LbLD,dLD,dO$+aQ`OLD,dODSQ`OLD,dO'I{Q`OLD,dO'JWQ!dOLD,dOOQ[!$(!s!$(!sOOQ[!.K;d!.K;dO'J_Q?MvOG27UOOQ!0Lb!$(!O!$(!OO$+aQ`O!$(!OODSQ`O!$(!OO'LTQ`O!$(!OOOQ!0Lb!)9Ej!)9EjO$+aQ`O!)9EjODSQ`O!)9EjOOQ!0Lb!.K;U!.K;UO$+aQ`O!.K;UOOQ!0Lb!4/0p!4/0pO!)cQlO'#DzO1PQ`O'#EXO'L`Q!fO'#JsO'LgQ!L^O'#DvO'LnQlO'#EOO'LuQ!fO'#CiO( ]Q!fO'#CiO!)cQlO'#EQO( mQlO,5;ZO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO,5;fO!)cQlO'#IqO(#pQ`O,5<jO!)cQlO,5;fO(#xQMhO,5;fO(%cQMhO,5;fO!)cQlO,5;xO!'RQMhO'#GnO(#xQMhO'#GnO!'RQMhO'#GpO(#xQMhO'#GpO1SQ`O'#DZO1SQ`O'#DZO!'RQMhO'#GQO(#xQMhO'#GQO!'RQMhO'#GSO(#xQMhO'#GSO!'RQMhO'#GbO(#xQMhO'#GbO!)cQlO,5:jO(%jQpO'#D_O!)cQlO,5@pO( mQlO1G0uO(%tQ?MtO'#CiO!)cQlO1G2QO!'RQMhO'#IvO(#xQMhO'#IvO!'RQMhO'#IxO(#xQMhO'#IxO(&OQ!dO'#CrO!'RQMhO,5<uO(#xQMhO,5<uO( mQlO1G2SO!)cQlO7+&{O!'RQMhO1G2aO(#xQMhO1G2aO!'RQMhO'#IvO(#xQMhO'#IvO!'RQMhO'#IxO(#xQMhO'#IxO!'RQMhO1G2cO(#xQMhO1G2cO( mQlO7+'nO( mQlO7+&aO!'RQMhOANAjO(#xQMhOANAjO(&cQ`O'#EoO(&hQ`O'#EoO(&pQ`O'#F^O(&uQ`O'#EzO(&zQ`O'#KUO('VQ`O'#KSO('eQ`O,5;ZO('jQMjO,5<fO('qQ`O'#GZO('vQ`O'#GZO('{Q`O,5<fO((TQ`O,5<hO((]Q`O,5;ZO((eQ?MtO1G1aO((lQ`O,5<uO((qQ`O,5<uO((vQ`O,5<wO(({Q`O,5<wO()QQ`O1G2SO()VQ`O1G0uO()[QMjO<<LOO()cQMjO<<LOO()jQMhO'#F}O9`Q`O'#F|OBQQ`O'#EnO!)cQlO,5;uO!3vQ`O'#GZO!3vQ`O'#GZO!3vQ`O'#G]O!3vQ`O'#G]O!,[QMhO7+(dO!,[QMhO7+(dO%/aQ!dO1G2xO%/aQ!dO1G2xO!'RQMhO,5=^O!'RQMhO,5=^",
	stateData: "(*o~O'}OS(OOSTOS(PRQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$X|O$oiO%i}O%k!QO%m!OO%n!OO%o!OO%r!RO%t!SO%w!TO%x!TO%z!UO&X!WO&_!XO&a!YO&c!ZO&e![O&h!]O&n!^O&t!_O&v!`O&x!aO&z!bO&|!cO(USO(WTO(ZUO(bVO(p[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$X!kO$oiO(U!dO(WTO(ZUO(bVO(p[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<ZO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(V!lO(WTO(ZUO(f!mO(p!sO~O(P!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#lfX#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#w]X#y]X#{]X#|]X$R]X'{]X(b]X(s]X({]X(|]X~O!g%SX~P(qO_!}O(W#PO(X!}O(Y#PO~O_#QO(Y#PO(Z#PO([#QO~Ox#SO!U#TO(c#TO(d#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$X!kO$oiO(U<_O(WTO(ZUO(bVO(p[O~O![#ZO!]#WO!Y(iP!Y(wP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$X!kO$oiO(WTO(ZUO(bVO(p[O~Op#mO![#iO!|]O#j#lO#k#iO(U<`O!k(tP~P.iO!l#oO(U#nO~O!x#sO!|]O%i#tO~O#l#uO~O!g#vO#l#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO#w$SO#y$UO#{$WO#|$XO(bVO(s$YO({#|O(|#}O~Oa(gX'{(gX'x(gX!k(gX!Y(gX!_(gX%j(gX!g(gX~P1qO#S$dO#`$eO$R$eOP(hXR(hX[(hXj(hXr(hX!Q(hX!S(hX!](hX!l(hX!p(hX#R(hX#o(hX#p(hX#q(hX#r(hX#s(hX#t(hX#u(hX#v(hX#w(hX#y(hX#{(hX#|(hX(b(hX(s(hX({(hX(|(hX!_(hX%j(hX~Oa(hX'{(hX'x(hX!Y(hX!k(hXv(hX!g(hX~P4UO#`$eO~O$^$hO$`$gO$g$mO~OSfO!_$nO$j$oO$l$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#k%cO$X%`O$u%^O$w%_O$z%aO(U$sO(WTO(ZUO(b$uO({$}O(|%POg(_P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(U%gO~O!g%mO~Oa%nO'{%nO~O!Q%rO~P%[O(V!lO~P%[O%o%vO~P%[Oh%VO!l%eO(U%gO(V!lO~Oe%}O!l%eO(U%gO~Oj$RO~O!_&PO(U%gO(V!lO(WTO(ZUO`)YP~O!Q&SO!l&RO%k&VO&U&WO~P;SO!x#sO~O%t&YO!S)UX!_)UX(U)UX~O(U&ZO~O(U%gO(WTO(ZUO~Ol!PO!u&`O%k!QO%m!OO%n!OO%o!OO%r!RO%t!SO%w!TO%x!TO~Od&eOe&dO!x&bO%i&cO%|&aO~P<mOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%i}O%m!OO%n!OO%o!OO%r!RO%t!SO%w!TO%x!TO%z!UO~Ob&kO#`&nO%k&iO(V!lO~P=rO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'y&{O'{%nO~Oa%nO'y'OO'{%nO~Oa%nO'y'QO'{%nO~O'x]X!Y]Xv]X!k]X&]]X!_]X%j]X!g]X~P(qO!b'`O!c'WO!d'WO(V!lO(WTO(ZUO~Os'UO!S'TO!['XO(f'SO!^(jP!^(yP~P@yOn'cO!_'aO(U%gO~Oe'hO!l%eO(U%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<ZO#T!pO#U!pO#W!pO#X!pO(V!lO(WTO(ZUO(f!mO(p!sO~O!b'nO!c'mO!d'mO#V!pO#['oO#]'oO~PBeOa%nOh%VO!g#vO!l%eO'{%nO(s'qO~O!p'uO#`'sO~PCsOs!nO!S!oO(WTO(ZUO(f!mO(p!sO~O!_XOs(nX!S(nX!b(nX!c(nX!d(nX!|(nX#T(nX#U(nX#V(nX#W(nX#X(nX#[(nX#](nX(V(nX(W(nX(Z(nX(f(nX(p(nX~O!c'mO!d'mO(V!lO~PDcO(Q'yO(R'yO(S'{O~O_!}O(W'}O(X!}O(Y'}O~O_#QO(Y'}O(Z'}O([#QO~Ov(PO~P%[Ox#SO!U#TO(c#TO(d(SO~O![(UO!Y'XX!Y'_X!]'XX!]'_X~P+}O!](WO!Y(iX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](WO!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO#w$SO#y$UO#{$WO#|$XO(bVO(s$YO({#|O(|#}O~O!Y(iX~PH^O!Y(]O~O!Y(vX!](vX#`(vX!g(vX!k(vX(s(vX~O#l#dX!^(vX~PJaO#`(^O!Y(xX!](xX~O!](_O!Y(wX~O!Y(bO~O#`$eO~PJaO!^(cO~P`OR#zO!Q#yO!S#{O!l#xO(bVOP!na[!naj!nar!na!]!na!p!na#R!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#w!na#y!na#{!na#|!na(s!na({!na(|!na~Oa!na'{!na'x!na!Y!na!k!nav!na!_!na%j!na!g!na~PKwO!k(dO~O!g#vO#`(eO(s'qO!](uX!k(uXa(uX'{(uX~O!S%hO!_%iO!|]O#j(jO#k(iO(U%gO~O!](kO!k(tX~O!k(mO~O!S%hO!_%iO#k(iO(U%gO~OP(hXR(hX[(hXj(hXr(hX!Q(hX!S(hX!](hX!l(hX!p(hX#R(hX#o(hX#p(hX#q(hX#r(hX#s(hX#t(hX#u(hX#v(hX#w(hX#y(hX#{(hX#|(hX(b(hX(s(hX({(hX(|(hX~O!g#vO!k(hX~P! |OR(oO!Q(nO!l#xO#S$dO!|!{a!S!{a~O!x!{a%i!{a!_!{a#j!{a#k!{a(U!{a~P!#}O!x(sO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$X!kO$oiO(U!dO(WTO(ZUO(bVO(p[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<wO!S${O!_$|O!i>YO!l$xO#k<}O$X%`O$u<yO$w<{O$z%aO(U(wO(WTO(ZUO(b$uO({$}O(|%PO~O#l(yO~O![({O!k(lP~P%[O(f(}O(p[O~O!S)PO!l#xO(f(}O(p[O~OP<YOQ<YOSfOd>UOe!iOpkOr<YOskOtkOzkO|<YO!O<YO!SWO!WkO!XkO!_!eO!i<]O!lZO!o<YO!p<YO!q<YO!s<^O!u<aO!x!hO$X!kO$o>SO(U)^O(WTO(ZUO(bVO(p[O~O!]$_Oa$ra'{$ra'x$ra!k$ra!Y$ra!_$ra%j$ra!g$ra~Ol)eO~P!'ROh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#k%cO$X%`O$u%^O$w%_O$z%aO(U(wO(WTO(ZUO(b$uO({$}O(|%PO~Og(qP~P!,[O!Q)jO!g)iO!_$_X$[$_X$^$_X$`$_X$g$_X~O!g)iO!_(}X$[(}X$^(}X$`(}X$g(}X~O!Q)jO~P!.eO!Q)jO!_(}X$[(}X$^(}X$`(}X$g(}X~O!_)lO$[)pO$^)kO$`)kO$g)qO~O![)tO~P!)cO$^$hO$`$gO$g)xO~On${X!Q${X#S${X'z${X({${X(|${X~OgmXg${XnmX!]mX#`mX~P!0ZOx)zO(c){O(d)}O~On*WO!Q*PO'z*QO({$}O(|%PO~Og*OO~P!1_Og*XO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<wO!S*ZO!_*]O!i>YO!l$xO#k<}O$X%`O$u<yO$w<{O$z%aO(WTO(ZUO(b$uO({$}O(|%PO~Op*bO![*`O(U*YO!k)QP~P!1|O#l*cO~O!l*dO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<wO!S${O!_$|O!i>YO!l$xO#k<}O$X%`O$u<yO$w<{O$z%aO(U*fO(WTO(ZUO(b$uO({$}O(|%PO~O![*iO!Y)RP~P!3{Or*uOs!nO!S*kO!b*sO!c*mO!d*mO!l*dO#[*tO%a*oO(V!lO(WTO(ZUO(f!mO~O!^*rO~P!5pO#S$dOn(aX!Q(aX'z(aX({(aX(|(aX!](aX#`(aX~Og(aX$P(aX~P!6rOn*zO#`*yOg(`X!](`X~O!]*{Og(_X~Oj%dOk%dOl%dO(U&ZOg(_P~Os+OO~Og*OO(U&ZO~O!l+UO~O(U(wO~Op+YO!S%hO![#iO!_%iO!|]O#j#lO#k#iO(U%gO!k(tP~O!g#vO#l+ZO~O!S%hO![+]O!](_O!_%iO(U%gO!Y(wP~Os']O!S+`O![+_O(WTO(ZUO(f+^O~O!^(yP~P!:TO!]+aOa)VX'{)VX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO#w$SO#y$UO#{$WO#|$XO(bVO(s$YO({#|O(|#}O~Oa!ja!]!ja'{!ja'x!ja!Y!ja!k!jav!ja!_!ja%j!ja!g!ja~P!:{O(f(}O~OR#zO!Q#yO!S#{O!l#xO(bVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#w!ra#y!ra#{!ra#|!ra(s!ra({!ra(|!ra~Oa!ra'{!ra'x!ra!Y!ra!k!rav!ra!_!ra%j!ra!g!ra~P!=hOR#zO!Q#yO!S#{O!l#xO(bVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#w!ta#y!ta#{!ta#|!ta(s!ta({!ta(|!ta~Oa!ta'{!ta'x!ta!Y!ta!k!tav!ta!_!ta%j!ta!g!ta~P!@OOh%VOn+jO!_'aO%j+iO~O!g+lOa(^X!_(^X'{(^X!](^X~Oa%nO!_XO'{%nO~Oh%VO!l%eO~Oh%VO!l%eO(U%gO~O!g#vO#l(yO~Ob+wO%k+xO(U+tO(WTO(ZUO!^)ZP~O!]+yO`)YX~O[+}O~O`,OO~O!_&PO(U%gO(V!lO`)YP~O%k,RO~P;SOh%VO#`,VO~Oh%VOn,YO!_$|O~O!_,[O~O!Q,^O!_XO~O%o%vO~O!x,cO~Oe,hO~Ob,iO(U#nO(WTO(ZUO!^)XP~Oe%}O~O%k!QO(U&ZO~P=rO[,nO`,mO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$oiO%i}O(WTO(ZUO(bVO(p[O~O!_!eO!u!gO$X!kO(U!dO~P!GVO`,mOa%nO'{%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$X!kO$oiO(U!dO(WTO(ZUO(bVO(p[O~Oa,sOl!OO!uwO%m!OO%n!OO%o!OO~P!IoO!l&oO~O&_,yO~O!_,{O~O&p,}O&r-OOP&maQ&maS&maY&maa&mad&mae&mal&map&mar&mas&mat&maz&ma|&ma!O&ma!S&ma!W&ma!X&ma!_&ma!i&ma!l&ma!o&ma!p&ma!q&ma!s&ma!u&ma!x&ma!|&ma$X&ma$o&ma%i&ma%k&ma%m&ma%n&ma%o&ma%r&ma%t&ma%w&ma%x&ma%z&ma&X&ma&_&ma&a&ma&c&ma&e&ma&h&ma&n&ma&t&ma&v&ma&x&ma&z&ma&|&ma'x&ma(U&ma(W&ma(Z&ma(b&ma(p&ma!^&ma&f&mab&ma&k&ma~O(U-TO~Oh!eX!]#iX!^#iX!g!RX!g!eX!l!eX#`#iX~O!]!eX!^!eX~P#!uO!g-XOh(kX!](kX!^(kX!g(kX!l(kXr(kX(s(kX~Oh%VO!g-ZO!l%eO!]!aX!^!aX~Os!nO!S!oO(WTO(ZUO(f!mO~OP<YOQ<YOSfOd>UOe!iOpkOr<YOskOtkOzkO|<YO!O<YO!SWO!WkO!XkO!_!eO!i<]O!lZO!o<YO!p<YO!q<YO!s<^O!u<aO!x!hO$X!kO$o>SO(WTO(ZUO(bVO(p[O~O(U=TO~P#$vO!]-_O!^(jX~O!^-aO~O#`-bO!]#hX!^#hX~O!g-XO~O!]-cO!^(yX~O!^-eO~O!c-fO!d-fO(V!lO~P#$eO!^-iO~P'_On-lO!_'aO~O!Y-qO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(V!{a(W!{a(Z!{a(f!{a(p!{a~P!#}O!p-vO#`-tO~PCsO!c-xO!d-xO(V!lO~PDcOa%nO#`-tO'{%nO~Oa%nO!g#vO#`-tO'{%nO~Oa%nO!g#vO!p-vO#`-tO'{%nO(s'qO~O(Q'yO(R'yO(S-}O~Ov.OO~O!Y'Xa!]'Xa~P!:{O![.SO!Y'XX!]'XX~P%[O!](WO!Y(ia~O!Y(ia~PH^O!](_O!Y(wa~O!S%hO![.WO!_%iO(U%gO!Y'_X!]'_X~O#`.YO!](ua!k(uaa(ua'{(ua~O!g#vO~P#-OO!](kO!k(ta~O!S%hO!_%iO#k.^O(U%gO~Op.cO!S%hO![.`O!_%iO!|]O#j.bO#k.`O(U%gO!]'bX!k'bX~OR.gO!l#xO~Oh%VOn.jO!_'aO%j.iO~Oa#ci!]#ci'{#ci'x#ci!Y#ci!k#civ#ci!_#ci%j#ci!g#ci~P!:{On>`O!Q*PO'z*QO({$}O(|%PO~O#l#_aa#_a#`#_a'{#_a!]#_a!k#_a!_#_a!Y#_a~P#/zO#l(aXP(aXR(aX[(aXa(aXj(aXr(aX!S(aX!l(aX!p(aX#R(aX#o(aX#p(aX#q(aX#r(aX#s(aX#t(aX#u(aX#v(aX#w(aX#y(aX#{(aX#|(aX'{(aX(b(aX(s(aX!k(aX!Y(aX'x(aXv(aX!_(aX%j(aX!g(aX~P!6rO!].wO!k(lX~P!:{O!k.zO~O!Y.|O~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(bVO[#nia#nij#nir#ni!]#ni#R#ni#p#ni#q#ni#r#ni#s#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni'{#ni(s#ni({#ni(|#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~O#o#ni~P#3jO#o$OO~P#3jOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#o$OO#p$PO#q$PO#r$PO(bVO[#nia#nij#ni!]#ni#R#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni'{#ni(s#ni({#ni(|#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~O#s#ni~P#6XO#s$QO~P#6XOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO(bVOa#ni!]#ni#y#ni#{#ni#|#ni'{#ni(s#ni({#ni(|#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~O#w#ni~P#8vOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO#w$SO(bVO(|#}Oa#ni!]#ni#{#ni#|#ni'{#ni(s#ni({#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~O#y$UO~P#;^O#y#ni~P#;^O#w$SO~P#8vOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#o$OO#p$PO#q$PO#r$PO#s$QO#t$RO#u$RO#v$bO#w$SO#y$UO(bVO({#|O(|#}Oa#ni!]#ni#|#ni'{#ni(s#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~O#{#ni~P#>SO#{$WO~P#>SOP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#lfX#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#w]X#y]X#{]X#|]X$R]X(b]X(s]X({]X(|]X!]]X!^]X~O$P]X~P#@qOP$[OR#zO[<qOj<fOr<oO!Q#yO!S#{O!l#xO!p$[O#R<fO#o<cO#p<dO#q<dO#r<dO#s<eO#t<fO#u<fO#v<pO#w<gO#y<iO#{<kO#|<lO(bVO(s$YO({#|O(|#}O~O$P/OO~P#COO#S$dO#`<rO$R<rO$P(hX!^(hX~P! |Oa'ea!]'ea'{'ea'x'ea!k'ea!Y'eav'ea!_'ea%j'ea!g'ea~P!:{O[#nia#nij#nir#ni!]#ni#R#ni#s#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni'{#ni(s#ni'x#ni!Y#ni!k#niv#ni!_#ni%j#ni!g#ni~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#o$OO#p$PO#q$PO#r$PO(bVO({#ni(|#ni~P#FQOn>`O!Q*PO'z*QO({$}O(|%POP#niR#ni!S#ni!l#ni!p#ni#o#ni#p#ni#q#ni#r#ni(b#ni~P#FQO!]/SOg(qX~P!1_Og/UO~Oa$Qi!]$Qi'{$Qi'x$Qi!Y$Qi!k$Qiv$Qi!_$Qi%j$Qi!g$Qi~P!:{O$^/VO$`/VO~O$^/WO$`/WO~O!g)iO#`/XO!_$dX$[$dX$^$dX$`$dX$g$dX~O![/YO~O!_)lO$[/[O$^)kO$`)kO$g/]O~O!]<mO!^(gX~P#COO!^/^O~O!g)iO$g(}X~O$g/`O~Ov/aO~P!'ROx)zO(c){O(d/dO~O!S/gO~O({$}On%ba!Q%ba'z%ba(|%ba!]%ba#`%ba~Og%ba$P%ba~P#MSO(|%POn%da!Q%da'z%da({%da!]%da#`%da~Og%da$P%da~P#MuO!]fX!gfX!kfX!k${X(sfX~P!0ZOp%WO![/pO!](_O(U/oO!Y(wP!Y)RP~P!1|Or*uO!b*sO!c*mO!d*mO!l*dO#[*tO%a*oO(V!lO(WTO(ZUO~Os'UO!S/qO![+_O!^*rO(f=QO!^(yP~P$ cO!k/rO~P#/zO!]/sO!g#vO(s'qO!k)QX~O!k/xO~OnoX!QoX'zoX({oX(|oX~O!g#vO!koX~P$#VOp/zO!S%hO![*`O!_%iO(U%gO!k)QP~O#l/{O~O!Y${X!]${X!g%SX~P!0ZO!]/|O!Y)RX~P#/zO!g0OO~O!Y0QO~OpkO(U0RO~P.iOh%VOr0WO!g#vO!l%eO(s'qO~O!g+lO~Oa%nO!]0[O'{%nO~O!^0^O~P!5pO!c0_O!d0_O(V!lO~P#$eOs!nO!S0`O(WTO(ZUO(f!mO~O#[0bO~Og%ba!]%ba#`%ba$P%ba~P!1_Og%da!]%da#`%da$P%da~P!1_Oj%dOk%dOl%dO(U&ZOg'nX!]'nX~O!]*{Og(_a~Og0kO~On0mO#`0lOg(`a!](`a~OR0nO!Q0nO!S0oO#S$dOn}a'z}a({}a(|}a!]}a#`}a~Og}a$P}a~P$(jO!Q*PO'z*QOn$ta({$ta(|$ta!]$ta#`$ta~Og$ta$P$ta~P$)fO!Q*PO'z*QOn$va({$va(|$va!]$va#`$va~Og$va$P$va~P$*XO#l0rO~Og%Ua!]%Ua#`%Ua$P%Ua~P!1_O!g#vO~O#l0uO~O!]#iX!^#iX!g!RX#`#iX~O!]+aOa)Va'{)Va~OR#zO!Q#yO!S#{O!l#xO(bVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#w!ri#y!ri#{!ri#|!ri(s!ri({!ri(|!ri~Oa!ri'{!ri'x!ri!Y!ri!k!riv!ri!_!ri%j!ri!g!ri~P$,UOh%VOr%XOs$tOt$tOz%YO|%ZO!O<wO!S${O!_$|O!i>YO!l$xO#k<}O$X%`O$u<yO$w<{O$z%aO(WTO(ZUO(b$uO({$}O(|%PO~Op1OO%^1PO(U0}O~P$.lO!g+lOa(^a!_(^a'{(^a!](^a~O#l1VO~O[]X!]fX!^fX~O!]1WO!^)ZX~O!^1YO~O[1ZO~Ob1]O(U+tO(WTO(ZUO~O!_&PO(U%gO`'vX!]'vX~O!]+yO`)Ya~O!k1`O~P!:{O[1cO~O`1dO~O#`1iO~On1lO!_$|O~O(f(}O!^)WP~Oh%VOn1uO!_1rO%j1tO~O[2PO!]1}O!^)XX~O!^2QO~O`2SOa%nO'{%nO~O(U#nO(WTO(ZUO~O#S$dO#`$eO$R$eOP(hXR(hX[(hXr(hX!Q(hX!S(hX!](hX!l(hX!p(hX#R(hX#o(hX#p(hX#q(hX#r(hX#s(hX#t(hX#u(hX#v(hX#w(hX#y(hX#{(hX#|(hX(b(hX(s(hX({(hX(|(hX~Oj2VO&]2WOa(hX~P$4VOj2VO#`$eO&]2WO~Oa2ZO~P%[Oa2]O~O&f2`OP&diQ&diS&diY&dia&did&die&dil&dip&dir&dis&dit&diz&di|&di!O&di!S&di!W&di!X&di!_&di!i&di!l&di!o&di!p&di!q&di!s&di!u&di!x&di!|&di$X&di$o&di%i&di%k&di%m&di%n&di%o&di%r&di%t&di%w&di%x&di%z&di&X&di&_&di&a&di&c&di&e&di&h&di&n&di&t&di&v&di&x&di&z&di&|&di'x&di(U&di(W&di(Z&di(b&di(p&di!^&dib&di&k&di~Ob2fO!^2dO&k2eO~P`O!_XO!l2hO~O&r-OOP&miQ&miS&miY&mia&mid&mie&mil&mip&mir&mis&mit&miz&mi|&mi!O&mi!S&mi!W&mi!X&mi!_&mi!i&mi!l&mi!o&mi!p&mi!q&mi!s&mi!u&mi!x&mi!|&mi$X&mi$o&mi%i&mi%k&mi%m&mi%n&mi%o&mi%r&mi%t&mi%w&mi%x&mi%z&mi&X&mi&_&mi&a&mi&c&mi&e&mi&h&mi&n&mi&t&mi&v&mi&x&mi&z&mi&|&mi'x&mi(U&mi(W&mi(Z&mi(b&mi(p&mi!^&mi&f&mib&mi&k&mi~O!Y2nO~O!]!aa!^!aa~P#COOs!nO!S!oO![2sO(f!mO!]'YX!^'YX~P@yO!]-_O!^(ja~O!]'`X!^'`X~P!:TO!]-cO!^(ya~O!^2{O~P'_Oa%nO#`3UO'{%nO~Oa%nO!g#vO#`3UO'{%nO~Oa%nO!g#vO!p3YO#`3UO'{%nO(s'qO~Oa%nO'{%nO~P!:{O!]$_Ov$ra~O!Y'Xi!]'Xi~P!:{O!](WO!Y(ii~O!](_O!Y(wi~O!Y(xi!](xi~P!:{O!](ui!k(uia(ui'{(ui~P!:{O#`3[O!](ui!k(uia(ui'{(ui~O!](kO!k(ti~O!S%hO!_%iO!|]O#j3aO#k3`O(U%gO~O!S%hO!_%iO#k3`O(U%gO~On3hO!_'aO%j3gO~Oh%VOn3hO!_'aO%j3gO~O#l%baP%baR%ba[%baa%baj%bar%ba!S%ba!l%ba!p%ba#R%ba#o%ba#p%ba#q%ba#r%ba#s%ba#t%ba#u%ba#v%ba#w%ba#y%ba#{%ba#|%ba'{%ba(b%ba(s%ba!k%ba!Y%ba'x%bav%ba!_%ba%j%ba!g%ba~P#MSO#l%daP%daR%da[%daa%daj%dar%da!S%da!l%da!p%da#R%da#o%da#p%da#q%da#r%da#s%da#t%da#u%da#v%da#w%da#y%da#{%da#|%da'{%da(b%da(s%da!k%da!Y%da'x%dav%da!_%da%j%da!g%da~P#MuO#l%baP%baR%ba[%baa%baj%bar%ba!S%ba!]%ba!l%ba!p%ba#R%ba#o%ba#p%ba#q%ba#r%ba#s%ba#t%ba#u%ba#v%ba#w%ba#y%ba#{%ba#|%ba'{%ba(b%ba(s%ba!k%ba!Y%ba'x%ba#`%bav%ba!_%ba%j%ba!g%ba~P#/zO#l%daP%daR%da[%daa%daj%dar%da!S%da!]%da!l%da!p%da#R%da#o%da#p%da#q%da#r%da#s%da#t%da#u%da#v%da#w%da#y%da#{%da#|%da'{%da(b%da(s%da!k%da!Y%da'x%da#`%dav%da!_%da%j%da!g%da~P#/zO#l}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#w}a#y}a#{}a#|}a'{}a(b}a(s}a!k}a!Y}a'x}av}a!_}a%j}a!g}a~P$(jO#l$taP$taR$ta[$taa$taj$tar$ta!S$ta!l$ta!p$ta#R$ta#o$ta#p$ta#q$ta#r$ta#s$ta#t$ta#u$ta#v$ta#w$ta#y$ta#{$ta#|$ta'{$ta(b$ta(s$ta!k$ta!Y$ta'x$tav$ta!_$ta%j$ta!g$ta~P$)fO#l$vaP$vaR$va[$vaa$vaj$var$va!S$va!l$va!p$va#R$va#o$va#p$va#q$va#r$va#s$va#t$va#u$va#v$va#w$va#y$va#{$va#|$va'{$va(b$va(s$va!k$va!Y$va'x$vav$va!_$va%j$va!g$va~P$*XO#l%UaP%UaR%Ua[%Uaa%Uaj%Uar%Ua!S%Ua!]%Ua!l%Ua!p%Ua#R%Ua#o%Ua#p%Ua#q%Ua#r%Ua#s%Ua#t%Ua#u%Ua#v%Ua#w%Ua#y%Ua#{%Ua#|%Ua'{%Ua(b%Ua(s%Ua!k%Ua!Y%Ua'x%Ua#`%Uav%Ua!_%Ua%j%Ua!g%Ua~P#/zOa#cq!]#cq'{#cq'x#cq!Y#cq!k#cqv#cq!_#cq%j#cq!g#cq~P!:{O![3pO!]'ZX!k'ZX~P%[O!].wO!k(la~O!].wO!k(la~P!:{O!Y3sO~O$P!na!^!na~PKwO$P!ja!]!ja!^!ja~P#COO$P!ra!^!ra~P!=hO$P!ta!^!ta~P!@OOg'^X!]'^X~P!,[O!]/SOg(qa~OSfO!_4XO$e4YO~O!^4^O~Ov4_O~P#/zOa$nq!]$nq'{$nq'x$nq!Y$nq!k$nqv$nq!_$nq%j$nq!g$nq~P!:{O!Y4aO~P!'RO!S4bO~O!Q*PO'z*QO(|%POn'ja({'ja!]'ja#`'ja~Og'ja$P'ja~P%-{O!Q*PO'z*QOn'la({'la(|'la!]'la#`'la~Og'la$P'la~P%.nO(s$YO~P#/zO!YfX!Y${X!]fX!]${X!g%SX#`fX~P!0ZOp%WO(U=ZO~P!1|Op4fO!S%hO![4eO!_%iO(U%gO!]'fX!k'fX~O!]/sO!k)Qa~O!]/sO!g#vO!k)Qa~O!]/sO!g#vO(s'qO!k)Qa~Og$}i!]$}i#`$}i$P$}i~P!1_O![4nO!Y'hX!]'hX~P!3{O!]/|O!Y)Ra~O!]/|O!Y)Ra~P#/zOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#lfX#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#w]X#y]X#{]X#|]X$R]X(b]X(s]X({]X(|]X~Oj%ZX!g%ZX~P%2eOj4sO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4xO!l%eO(s'qO~Or4}O!g#vO(s'qO~Os!nO!S5OO(WTO(ZUO(f!mO~O({$}On%bi!Q%bi'z%bi(|%bi!]%bi#`%bi~Og%bi$P%bi~P%6UO(|%POn%di!Q%di'z%di({%di!]%di#`%di~Og%di$P%di~P%6wOg(`i!](`i~P!1_O#`5UOg(`i!](`i~P!1_O!k5ZO~Oa$pq!]$pq'{$pq'x$pq!Y$pq!k$pqv$pq!_$pq%j$pq!g$pq~P!:{O!Y5_O~O!]5`O!_)SX~P#/zOa${X!_${X%_]X'{${X!]${X~P!0ZO%_5cOaoX!_oX'{oX!]oX~P$#VOp5dO(U#nO~O%_5cO~Ob5jO%k5kO(U+tO(WTO(ZUO!]'uX!^'uX~O!]1WO!^)Za~O[5oO~O`5pO~O[5tO~Oa%nO'{%nO~P#/zO!]5yO#`5{O!^)WX~O!^5|O~Or6SOs!nO!S*kO!b!yO!c!vO!d!vO!|<ZO#T!pO#U!pO#V!pO#W!pO#X!pO#[6RO#]!zO(V!lO(WTO(ZUO(f!mO(p!sO~O!^6QO~P%;zOn6XO!_1rO%j6WO~Oh%VOn6XO!_1rO%j6WO~Ob6`O(U#nO(WTO(ZUO!]'tX!^'tX~O!]1}O!^)Xa~O(WTO(ZUO(f6bO~O`6fO~Oa(vXj(zX!](vX!g(vX#`(vX&](zX'{(vX(s(vX~Oj6iO&]6jO~O!k6kO~P%[Oa6mO~Oa6mO~P%[Ob2fO!^6rO&k2eO~P`O!g6tO~O!g6vOh(ki!](ki!^(ki!g(ki!l(kir(ki(s(ki~O#`6wO!]#hi!^#hi~O!]!ai!^!ai~P#COO!]#hi!^#hi~P#COOa%nO#`7QO'{%nO~Oa%nO!g#vO#`7QO'{%nO~O!](uq!k(uqa(uq'{(uq~P!:{O!](kO!k(tq~O!S%hO!_%iO#k7XO(U%gO~O!_'aO%j7[O~On7`O!_'aO%j7[O~O#l'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#w'ja#y'ja#{'ja#|'ja'{'ja(b'ja(s'ja!k'ja!Y'ja'x'jav'ja!_'ja%j'ja!g'ja~P%-{O#l'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#w'la#y'la#{'la#|'la'{'la(b'la(s'la!k'la!Y'la'x'lav'la!_'la%j'la!g'la~P%.nO#l$}iP$}iR$}i[$}ia$}ij$}ir$}i!S$}i!]$}i!l$}i!p$}i#R$}i#o$}i#p$}i#q$}i#r$}i#s$}i#t$}i#u$}i#v$}i#w$}i#y$}i#{$}i#|$}i'{$}i(b$}i(s$}i!k$}i!Y$}i'x$}i#`$}iv$}i!_$}i%j$}i!g$}i~P#/zO#l%biP%biR%bi[%bia%bij%bir%bi!S%bi!l%bi!p%bi#R%bi#o%bi#p%bi#q%bi#r%bi#s%bi#t%bi#u%bi#v%bi#w%bi#y%bi#{%bi#|%bi'{%bi(b%bi(s%bi!k%bi!Y%bi'x%biv%bi!_%bi%j%bi!g%bi~P%6UO#l%diP%diR%di[%dia%dij%dir%di!S%di!l%di!p%di#R%di#o%di#p%di#q%di#r%di#s%di#t%di#u%di#v%di#w%di#y%di#{%di#|%di'{%di(b%di(s%di!k%di!Y%di'x%div%di!_%di%j%di!g%di~P%6wO!]'Za!k'Za~P!:{O!].wO!k(li~O$P#ci!]#ci!^#ci~P#COOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(bVO[#nij#nir#ni#R#ni#p#ni#q#ni#r#ni#s#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni$P#ni(s#ni({#ni(|#ni!]#ni!^#ni~O#o#ni~P& cO#o<cO~P& cOP$[OR#zOr<oO!Q#yO!S#{O!l#xO!p$[O#o<cO#p<dO#q<dO#r<dO(bVO[#nij#ni#R#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni$P#ni(s#ni({#ni(|#ni!]#ni!^#ni~O#s#ni~P&#kO#s<eO~P&#kOP$[OR#zO[<qOj<fOr<oO!Q#yO!S#{O!l#xO!p$[O#R<fO#o<cO#p<dO#q<dO#r<dO#s<eO#t<fO#u<fO#v<pO(bVO#y#ni#{#ni#|#ni$P#ni(s#ni({#ni(|#ni!]#ni!^#ni~O#w#ni~P&%sOP$[OR#zO[<qOj<fOr<oO!Q#yO!S#{O!l#xO!p$[O#R<fO#o<cO#p<dO#q<dO#r<dO#s<eO#t<fO#u<fO#v<pO#w<gO(bVO(|#}O#{#ni#|#ni$P#ni(s#ni({#ni!]#ni!^#ni~O#y<iO~P&'tO#y#ni~P&'tO#w<gO~P&%sOP$[OR#zO[<qOj<fOr<oO!Q#yO!S#{O!l#xO!p$[O#R<fO#o<cO#p<dO#q<dO#r<dO#s<eO#t<fO#u<fO#v<pO#w<gO#y<iO(bVO({#|O(|#}O#|#ni$P#ni(s#ni!]#ni!^#ni~O#{#ni~P&*TO#{<kO~P&*TOa#}y!]#}y'{#}y'x#}y!Y#}y!k#}yv#}y!_#}y%j#}y!g#}y~P!:{O[#nij#nir#ni#R#ni#s#ni#t#ni#u#ni#v#ni#w#ni#y#ni#{#ni#|#ni$P#ni(s#ni!]#ni!^#ni~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#o<cO#p<dO#q<dO#r<dO(bVO({#ni(|#ni~P&-POn>aO!Q*PO'z*QO({$}O(|%POP#niR#ni!S#ni!l#ni!p#ni#o#ni#p#ni#q#ni#r#ni(b#ni~P&-PO#S$dOP(aXR(aX[(aXj(aXn(aXr(aX!Q(aX!S(aX!l(aX!p(aX#R(aX#o(aX#p(aX#q(aX#r(aX#s(aX#t(aX#u(aX#v(aX#w(aX#y(aX#{(aX#|(aX$P(aX'z(aX(b(aX(s(aX({(aX(|(aX!](aX!^(aX~O$P$Qi!]$Qi!^$Qi~P#COO$P!ri!^!ri~P$,UOg'^a!]'^a~P!1_O!^7rO~O!]'ea!^'ea~P#COO!Y7sO~P#/zO!g#vO(s'qO!]'fa!k'fa~O!]/sO!k)Qi~O!]/sO!g#vO!k)Qi~Og$}q!]$}q#`$}q$P$}q~P!1_O!Y'ha!]'ha~P#/zO!g7zO~O!]/|O!Y)Ri~P#/zO!]/|O!Y)Ri~O!Y7}O~Oh%VOr8SO!l%eO(s'qO~Oj8UO!g#vO~Or8XO!g#vO(s'qO~O!Q*PO'z*QO(|%POn'ka({'ka!]'ka#`'ka~Og'ka$P'ka~P&6QO!Q*PO'z*QOn'ma({'ma(|'ma!]'ma#`'ma~Og'ma$P'ma~P&6sOg(`q!](`q~P!1_O#`8ZOg(`q!](`q~P!1_O!Y8[O~Og%Pq!]%Pq#`%Pq$P%Pq~P!1_Oa$py!]$py'{$py'x$py!Y$py!k$pyv$py!_$py%j$py!g$py~P!:{O!g6vO~O!]5`O!_)Sa~O!_'aOP$UaR$Ua[$Uaj$Uar$Ua!Q$Ua!S$Ua!]$Ua!l$Ua!p$Ua#R$Ua#o$Ua#p$Ua#q$Ua#r$Ua#s$Ua#t$Ua#u$Ua#v$Ua#w$Ua#y$Ua#{$Ua#|$Ua(b$Ua(s$Ua({$Ua(|$Ua~O%j7[O~P&9eO%_8`Oa%]i!_%]i'{%]i!]%]i~Oa#cy!]#cy'{#cy'x#cy!Y#cy!k#cyv#cy!_#cy%j#cy!g#cy~P!:{O[8bO~Ob8dO(U+tO(WTO(ZUO~O!]1WO!^)Zi~O`8hO~O(f(}O!]'qX!^'qX~O!]5yO!^)Wa~O!^8rO~P%;zO(p!sO~P$&aO#[8sO~O!_1rO~O!_1rO%j8uO~On8xO!_1rO%j8uO~O[8}O!]'ta!^'ta~O!]1}O!^)Xi~O!k9RO~O!k9SO~O!k9VO~O!k9VO~P%[Oa9XO~O!g9YO~O!k9ZO~O!](xi!^(xi~P#COOa%nO#`9cO'{%nO~O!](uy!k(uya(uy'{(uy~P!:{O!](kO!k(ty~O%j9fO~P&9eO!_'aO%j9fO~O#l$}qP$}qR$}q[$}qa$}qj$}qr$}q!S$}q!]$}q!l$}q!p$}q#R$}q#o$}q#p$}q#q$}q#r$}q#s$}q#t$}q#u$}q#v$}q#w$}q#y$}q#{$}q#|$}q'{$}q(b$}q(s$}q!k$}q!Y$}q'x$}q#`$}qv$}q!_$}q%j$}q!g$}q~P#/zO#l'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#w'ka#y'ka#{'ka#|'ka'{'ka(b'ka(s'ka!k'ka!Y'ka'x'kav'ka!_'ka%j'ka!g'ka~P&6QO#l'maP'maR'ma['maa'maj'mar'ma!S'ma!l'ma!p'ma#R'ma#o'ma#p'ma#q'ma#r'ma#s'ma#t'ma#u'ma#v'ma#w'ma#y'ma#{'ma#|'ma'{'ma(b'ma(s'ma!k'ma!Y'ma'x'mav'ma!_'ma%j'ma!g'ma~P&6sO#l%PqP%PqR%Pq[%Pqa%Pqj%Pqr%Pq!S%Pq!]%Pq!l%Pq!p%Pq#R%Pq#o%Pq#p%Pq#q%Pq#r%Pq#s%Pq#t%Pq#u%Pq#v%Pq#w%Pq#y%Pq#{%Pq#|%Pq'{%Pq(b%Pq(s%Pq!k%Pq!Y%Pq'x%Pq#`%Pqv%Pq!_%Pq%j%Pq!g%Pq~P#/zO!]'Zi!k'Zi~P!:{O$P#cq!]#cq!^#cq~P#COO({$}OP%baR%ba[%baj%bar%ba!S%ba!l%ba!p%ba#R%ba#o%ba#p%ba#q%ba#r%ba#s%ba#t%ba#u%ba#v%ba#w%ba#y%ba#{%ba#|%ba$P%ba(b%ba(s%ba!]%ba!^%ba~On%ba!Q%ba'z%ba(|%ba~P&JxO(|%POP%daR%da[%daj%dar%da!S%da!l%da!p%da#R%da#o%da#p%da#q%da#r%da#s%da#t%da#u%da#v%da#w%da#y%da#{%da#|%da$P%da(b%da(s%da!]%da!^%da~On%da!Q%da'z%da({%da~P&MPOn>aO!Q*PO'z*QO(|%PO~P&JxOn>aO!Q*PO'z*QO({$}O~P&MPOR0nO!Q0nO!S0oO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#w}a#y}a#{}a#|}a$P}a'z}a(b}a(s}a({}a(|}a!]}a!^}a~O!Q*PO'z*QOP$taR$ta[$taj$tan$tar$ta!S$ta!l$ta!p$ta#R$ta#o$ta#p$ta#q$ta#r$ta#s$ta#t$ta#u$ta#v$ta#w$ta#y$ta#{$ta#|$ta$P$ta(b$ta(s$ta({$ta(|$ta!]$ta!^$ta~O!Q*PO'z*QOP$vaR$va[$vaj$van$var$va!S$va!l$va!p$va#R$va#o$va#p$va#q$va#r$va#s$va#t$va#u$va#v$va#w$va#y$va#{$va#|$va$P$va(b$va(s$va({$va(|$va!]$va!^$va~On>aO!Q*PO'z*QO({$}O(|%PO~OP%UaR%Ua[%Uaj%Uar%Ua!S%Ua!l%Ua!p%Ua#R%Ua#o%Ua#p%Ua#q%Ua#r%Ua#s%Ua#t%Ua#u%Ua#v%Ua#w%Ua#y%Ua#{%Ua#|%Ua$P%Ua(b%Ua(s%Ua!]%Ua!^%Ua~P'(UO$P$nq!]$nq!^$nq~P#COO$P$pq!]$pq!^$pq~P#COO!^9sO~O$P9tO~P!1_O!g#vO!]'fi!k'fi~O!g#vO(s'qO!]'fi!k'fi~O!]/sO!k)Qq~O!Y'hi!]'hi~P#/zO!]/|O!Y)Rq~Or9{O!g#vO(s'qO~O[9}O!Y9|O~P#/zO!Y9|O~Oj:TO!g#vO~Og(`y!](`y~P!1_O!]'oa!_'oa~P#/zOa%]q!_%]q'{%]q!]%]q~P#/zO[:YO~O!]1WO!^)Zq~O`:^O~O#`:_O!]'qa!^'qa~O!]5yO!^)Wi~P#COO!S:aO~O!_1rO%j:dO~O(WTO(ZUO(f:iO~O!]1}O!^)Xq~O!k:lO~O!k:mO~O!k:nO~O!k:nO~P%[O#`:qO!]#hy!^#hy~O!]#hy!^#hy~P#COO%j:vO~P&9eO!_'aO%j:vO~O$P#}y!]#}y!^#}y~P#COOP$}iR$}i[$}ij$}ir$}i!S$}i!l$}i!p$}i#R$}i#o$}i#p$}i#q$}i#r$}i#s$}i#t$}i#u$}i#v$}i#w$}i#y$}i#{$}i#|$}i$P$}i(b$}i(s$}i!]$}i!^$}i~P'(UO!Q*PO'z*QO(|%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#w'ja#y'ja#{'ja#|'ja$P'ja(b'ja(s'ja({'ja!]'ja!^'ja~O!Q*PO'z*QOP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#w'la#y'la#{'la#|'la$P'la(b'la(s'la({'la(|'la!]'la!^'la~O({$}OP%biR%bi[%bij%bin%bir%bi!Q%bi!S%bi!l%bi!p%bi#R%bi#o%bi#p%bi#q%bi#r%bi#s%bi#t%bi#u%bi#v%bi#w%bi#y%bi#{%bi#|%bi$P%bi'z%bi(b%bi(s%bi(|%bi!]%bi!^%bi~O(|%POP%diR%di[%dij%din%dir%di!Q%di!S%di!l%di!p%di#R%di#o%di#p%di#q%di#r%di#s%di#t%di#u%di#v%di#w%di#y%di#{%di#|%di$P%di'z%di(b%di(s%di({%di!]%di!^%di~O$P$py!]$py!^$py~P#COO$P#cy!]#cy!^#cy~P#COO!g#vO!]'fq!k'fq~O!]/sO!k)Qy~O!Y'hq!]'hq~P#/zOr;QO!g#vO(s'qO~O[;UO!Y;TO~P#/zO!Y;TO~Og(`!R!](`!R~P!1_Oa%]y!_%]y'{%]y!]%]y~P#/zO!]1WO!^)Zy~O!]5yO!^)Wq~O(U;]O~O!_1rO%j;`O~O!k;cO~O%j;hO~P&9eOP$}qR$}q[$}qj$}qr$}q!S$}q!l$}q!p$}q#R$}q#o$}q#p$}q#q$}q#r$}q#s$}q#t$}q#u$}q#v$}q#w$}q#y$}q#{$}q#|$}q$P$}q(b$}q(s$}q!]$}q!^$}q~P'(UO!Q*PO'z*QO(|%POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#w'ka#y'ka#{'ka#|'ka$P'ka(b'ka(s'ka({'ka!]'ka!^'ka~O!Q*PO'z*QOP'maR'ma['maj'man'mar'ma!S'ma!l'ma!p'ma#R'ma#o'ma#p'ma#q'ma#r'ma#s'ma#t'ma#u'ma#v'ma#w'ma#y'ma#{'ma#|'ma$P'ma(b'ma(s'ma({'ma(|'ma!]'ma!^'ma~OP%PqR%Pq[%Pqj%Pqr%Pq!S%Pq!l%Pq!p%Pq#R%Pq#o%Pq#p%Pq#q%Pq#r%Pq#s%Pq#t%Pq#u%Pq#v%Pq#w%Pq#y%Pq#{%Pq#|%Pq$P%Pq(b%Pq(s%Pq!]%Pq!^%Pq~P'(UOg%f!Z!]%f!Z#`%f!Z$P%f!Z~P!1_O!Y;lO~P#/zOr;mO!g#vO(s'qO~O[;oO!Y;lO~P#/zO!]'qq!^'qq~P#COO!]#h!Z!^#h!Z~P#COO#l%f!ZP%f!ZR%f!Z[%f!Za%f!Zj%f!Zr%f!Z!S%f!Z!]%f!Z!l%f!Z!p%f!Z#R%f!Z#o%f!Z#p%f!Z#q%f!Z#r%f!Z#s%f!Z#t%f!Z#u%f!Z#v%f!Z#w%f!Z#y%f!Z#{%f!Z#|%f!Z'{%f!Z(b%f!Z(s%f!Z!k%f!Z!Y%f!Z'x%f!Z#`%f!Zv%f!Z!_%f!Z%j%f!Z!g%f!Z~P#/zOr;xO!g#vO(s'qO~O!Y;yO~P#/zOr<QO!g#vO(s'qO~O!Y<RO~P#/zOP%f!ZR%f!Z[%f!Zj%f!Zr%f!Z!S%f!Z!l%f!Z!p%f!Z#R%f!Z#o%f!Z#p%f!Z#q%f!Z#r%f!Z#s%f!Z#t%f!Z#u%f!Z#v%f!Z#w%f!Z#y%f!Z#{%f!Z#|%f!Z$P%f!Z(b%f!Z(s%f!Z!]%f!Z!^%f!Z~P'(UOr<UO!g#vO(s'qO~Ov(gX~P1qO!Q%rO~P!)cO(V!lO~P!)cO!YfX!]fX#`fX~P%2eOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#lfX#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#w]X#y]X#{]X#|]X$R]X(b]X(s]X({]X(|]X~O!gfX!k]X!kfX(sfX~P'MSOP<YOQ<YOSfOd>UOe!iOpkOr<YOskOtkOzkO|<YO!O<YO!SWO!WkO!XkO!_XO!i<]O!lZO!o<YO!p<YO!q<YO!s<^O!u<aO!x!hO$X!kO$o>SO(U)^O(WTO(ZUO(bVO(p[O~O!]<mO!^$ra~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<xO!S${O!_$|O!i>ZO!l$xO#k=OO$X%`O$u<zO$w<|O$z%aO(U(wO(WTO(ZUO(b$uO({$}O(|%PO~Ol)eO~P(#xOr!eX(s!eX~P#!uO!^]X!^fX~P'MSO!YfX!Y${X!]fX!]${X#`fX~P!0ZO#l<bO~O!g#vO#l<bO~O#`<rO~Oj<fO~O#`=RO!](xX!^(xX~O#`<rO!](vX!^(vX#`(vX~O#l=SO~Og=UO~P!1_O#l=[O~O#l=]O~Og=UO(U&ZO~O!g#vO#l=^O~O!g#vO#l=SO~O$P=_O~P#COO#l=`O~O#l=aO~O#l=fO~O#l=gO~O#l=hO~O#l=iO~O$P=jO~P!1_O$P=kO~P!1_Ol=vO~P7eOk#S#T#U#W#X#[#j#k#v$o$u$w$z%^%_%i%j%k%r%t%w%x%z%|~(PT#p!X'}(V#qs#o#rr!Q(O$^(U$`(f~",
	goto: "$9j)_PPPPPP)`PP)cP)tP+Y/_PPPP6pPP7WPP=XPPP@{PAePAePPPAePCmPAePAePAePCqPCvPDePI_PPPIcPPPPIcLfPPPLlM^PIcPIcPP! lIcPPPIcPIcP!#sIcP!'Z!(`!(iP!)]!)a!)]!,nPPPPPPP!-_!(`PP!-o!/`P!2nIcIc!2s!6P!:m!:m!>p!>xPPP!?OIcPPPPPPPPP!B_P!ClPPIc!D}PIcPIcIcIcIcIcPIc!FaP!IkP!LqP!Lu!MP!MT!MTP!IhP!MX!MXP#!_P#!cIcPIc#!i#%nCqAePAePAeAeP#&{AeAe#)_Ae#,VAe#.cAeAe#/R#1g#1g#1l#1u#1g#2QPP#1gPAe#2jAe#6iAeAe6pPPP#:nPPP#;X#;XP#;XP#;o#;XPP#;uP#;lP#;l#<Y#;l#<t#<z#<})cP#=Q)cP#=Z#=Z#=ZP)cP)cP)cP)cPP)cP#=a#=dP#=d)cP#=hP#=kP)cP)cP)cP)cP)cP)c)cPP#=q#=w#>S#>Y#>`#>f#>l#>z#?Q#?[#?b#?l#?r#@S#@Y#@z#A^#Ad#Aj#Ax#B_#DS#Db#Di#FT#Fc#HT#Hc#Hi#Ho#Hu#IP#IV#I]#Ig#Iy#JPPPPPPPPPPPP#JVPPPPPPP#Jz#NX$ q$ x$!QPPP$'lP$'u$*n$1X$1[$1_$2^$2a$2h$2pP$2v$2yP$3g$3k$4c$5X$5^$5t$5yPP$6d$6j$6n$6q$6u$6y$7u$8^$8u$8y$8|$9P$9Z$9^$9b$9fR!|RoqOXst!Z#d%m&r&t&u&w,v,{2`2cY!vQ'a-h1r6PQ%tvQ%|yQ&T|Q&j!VS'W!e-_Q'g!iS'm!r!yU*m$|*]*qQ+r%}S,P&V&WQ,g&dQ-f'`Q-p'hQ-x'nQ0_*sQ1e,RQ1|,hR=P<^%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`,s,v,{-l-t.S.Y.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3p5O6X6i6j6m7Q8x9X9cS#q]<Z!r)`$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VU+R%]<w<xQ+w&PQ,i&gQ,p&oQ0{+jQ1Q+lQ1]+xQ2U,nQ3d.jQ5d1PQ5j1WQ6`1}Q7^3hQ8d5kR9i7`'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>V!S!nQ!r!v!y!z$|'W'`'a'm'n'o*m*q*s*t-_-f-h-x0_0b1r6P6R%[$ti#v$b$c$d$x${%O%Q%^%_%c)z*S*U*W*Z*c*i*y*z+i+l,V,Y.i/S/g/p/{/|0O0c0e0l0m0r1i1l1t3g4b4c4n4s5U5`5c6W7[7z8U8Z8`8u9f9t9}:T:d:v;U;`;h;o<p<q<s<t<u<v<y<z<{<|<}=O=V=W=X=Y=[=]=`=a=b=c=d=e=f=g=j=k>S>[>]>`>aQ&X|Q&_!TS'U!e*]S']%i-cQ+w&PQ,S&WQ,i&gQ0q+UQ1]+xQ1b,OQ2T,mQ2U,nQ5j1WQ5s1dQ6`1}Q6c2PQ6d2SQ8d5kQ8g5pQ9Q6fQ:]8hQ:j8}R;Z:^rnOXst!V!Z#d%m&i&r&t&u&w,v,{2`2cR,k&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'c's(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>U>V[#]WZ#W#Z'X(U!O%jm#h#i#l%e%h(_(i(j(k*Z+]+_+a.W.^._.`.b/p3`3a7XQ%wxQ%{yW&Q|&V&W,RQ&_!TQ'd!hQ'f!iQ(r#s`*[$x*`*d-X/s2h4e6vS+q%|%}Q+u&PQ,b&bQ,f&dS-o'g'hQ.l(sQ1U+rQ1[+xQ1^+yQ1a+}Q1w,cS1{,g,hQ2X,rQ3Q-pQ5i1WQ5m1ZQ5r1cQ6_1|Q8c5kQ8f5oQ8j5tQ:X8bR;X:Y!U$zi$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]!^%yy!i!u%{%|%}'V'f'g'h'l'v*l+q+r-[-o-p-w0U0X1U2y3Q3X4v4w4z8R:PQ+k%wQ,W&[Q,Z&]Q,e&dQ.k(rQ1v,bU1z,f,g,hQ3i.lQ6Y1wS6^1{1|Q8|6_#f>W#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>ao>X<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=kW%Ti%V*{>SS&[!Q&iQ&]!RQ&^!SU+P%[%d=vR,U&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)z*S*U*W*Z*c*i*y*z+i+l,V,Y.i/S/g/p/{/|0O0c0e0l0m0r1i1l1t3g4b4c4n4s5U5`5c6W7[7z8U8Z8`8u9f9t9}:T:d:v;U;`;h;o<p<q<s<t<u<v<y<z<{<|<}=O=V=W=X=Y=[=]=`=a=b=c=d=e=f=g=j=k>S>[>]>`>aT){$u)|V+R%]<w<xW']!e%i*]-cS)O#y#zQ+f%rQ+|&SS.e(n(oQ1m,[Q5X0nR8m5y'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>V$i$^c#Y#e%q%s%u(T(Z(u(z)S)T)U)V)W)X)Y)Z)[)])_)a)c)h)r+g+{-]-{.Q.V.X.v.y.}/P/Q/R/e0s2q2v3S3Z3o3t3u3v3w3x3y3z3{3|3}4O4P4Q4T4U4]5]5g6y7P7U7e7f7o7p8o9]9a9k9q9r:s;[;d<[=yT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VQ'Y!eR2t-_!W!nQ!e!r!v!y!z$|'W'`'a'm'n'o*]*m*q*s*t-_-f-h-x0_0b1r6P6RR1o,^nqOXst!Z#d%m&r&t&u&w,v,{2`2cQ&y!^Q'w!xS(t#u<bQ+o%zQ,`&_Q,a&aQ-m'eQ-z'pS.u(y=SS0t+Z=^Q1S+pQ1q,_Q2g,}Q2i-OQ2p-YQ3O-nQ3R-rS5^0u=hQ5e1TS5h1V=iQ6x2rQ6|3PQ7R3WQ8a5fQ9^6zQ9_6}Q9b7SR:p9Z$d$]c#Y#e%s%u(T(Z(u(z)S)T)U)V)W)X)Y)Z)[)])_)a)c)h)r+g+{-]-{.Q.V.X.v.y.}/Q/R/e0s2q2v3S3Z3o3t3u3v3w3x3y3z3{3|3}4O4P4Q4T4U4]5]5g6y7P7U7e7f7o7p8o9]9a9k9q9r:s;[;d<[=yS(p#p'jQ)Q#zS+e%q/PS.f(o(qR3b.g'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VS#q]<ZQ&t!XQ&u!YQ&w![Q&x!]R2_,yQ'b!hQ+h%wQ-k'dS.h(r+kQ2|-jW3f.k.l0z0|Q6{2}W7Y3c3e3i5bU9e7Z7]7_U:u9g9h9jS;f:t:wQ;t;gR;|;uU!wQ'a-hT5}1r6P!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(k,v,{._2`2c]!pQ!r'a-h1r6PT#q]<Z%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`+j,s,v,{-l-t.S.Y.j.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3h3p5O6X6i6j6m7Q7`8x9X9cS)O#y#zS.e(n(o!s=o$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VU$fd)`,pS(q#p'jU*x%R(x4SU0p+Q.q7kQ5b0{Q7Z3dQ9h7^R:w9im!tQ!r!v!y!z'a'm'n'o-h-x1r6P6RQ'u!uQ(g#gS-v'l'xQ/v*_Q0U*lQ3Y-yQ4j/wQ4v0WQ4w0XQ4|0aQ7v4dS8R4x4zS8V4}5PQ9v7wQ9z7}Q:P8SQ:U8XS;P9{9|S;k;Q;TS;w;l;mS<P;x;yS<T<Q<RR<W<UQ#wbQ't!uQ(f#gS(h#m+YQ+[%fQ+m%xQ+s&OU-u'l'u'xQ.Z(gU/u*_*b/zQ0V*lQ0Y*nQ1R+nQ1x,dS3V-v-yQ3_.cS4i/v/wQ4r0SS4u0U0aQ4y0ZQ6[1yQ7T3YS7u4d4fQ7y4jU8Q4v4|5PQ8T4{Q8z6]S9u7v7wQ9y7}Q:R8VQ:S8WQ:g8{Q:}9vS;O9z9|Q;W:UQ;b:hS;j;P;TS;v;k;lS<O;w;yS<S<P<RQ<V<TQ<X<WQ=r=mQ>O=wR>P=xV!wQ'a-h%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`+j,s,v,{-l-t.S.Y.j.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3h3p5O6X6i6j6m7Q7`8x9X9cS#wz!j!r=l$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VR=r>U%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`+j,s,v,{-l-t.S.Y.j.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3h3p5O6X6i6j6m7Q7`8x9X9cQ%fj!^%xy!i!u%{%|%}'V'f'g'h'l'v*l+q+r-[-o-p-w0U0X1U2y3Q3X4v4w4z8R:PS&Oz!jQ+n%yQ,d&dW1y,e,f,g,hU6]1z1{1|S8{6^6_Q:h8|!r=m$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VQ=w>TR=x>U%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'c's(W(^(e(y({)P*O*k+Z+`+j,s,v,{-l-t.S.Y.j.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3h3p5O6X6i6j6m7Q7`8x9X9cY#bWZ#W#Z(U!O%jm#h#i#l%e%h(_(i(j(k*Z+]+_+a.W.^._.`.b/p3`3a7X`*[$x*`*d-X/s2h4e6vQ,q&oQ2X,r!p=n$Z$n)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VR=q'XU'^!e%i*]R2w-cX'[!e%i*]-c%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`,s,v,{-l-t.S.Y.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3p5O6X6i6j6m7Q8x9X9c!r)`$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VQ,p&oQ0{+jQ3d.jQ7^3hR9i7`!b$Tc#Y%q(T(Z(u(z)[)])a)h+{-{.Q.V.X.v.y/e0s3S3Z3o4P5]5g7P7U7e9a:s<[!P<h)_)r-]/P2q2v3t3}4O4T4]6y7f7o7p8o9]9k9q9r;[;d=y!f$Vc#Y%q(T(Z(u(z)X)Y)[)])a)h+{-{.Q.V.X.v.y/e0s3S3Z3o4P5]5g7P7U7e9a:s<[!T<j)_)r-]/P2q2v3t3z3{3}4O4T4]6y7f7o7p8o9]9k9q9r;[;d=y!^$Zc#Y%q(T(Z(u(z)a)h+{-{.Q.V.X.v.y/e0s3S3Z3o4P5]5g7P7U7e9a:s<[Q4c/nz>V)_)r-]/P2q2v3t4T4]6y7f7o7p8o9]9k9q9r;[;d=yQ>[>^R>]>_'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VS$oh$pR4Y/X'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/X/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VT$kf$qQ$ifS)k$l)oR)w$qT$jf$qT)m$l)o'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'c's(U(W(^(e(y({)P)t*O*k+Z+`+j,s,v,{-Z-b-l-t.S.Y.j.w/O/X/Y/q0`0o0u1V1u2V2W2Z2]2`2c2e2s3U3[3h3p4X5O5{6X6i6j6m6w7Q7`8x9X9c:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>VT$oh$pQ$rhR)v$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'c's(U(W(^(e(y({)P*O*k+Z+`+j,s,v,{-l-t.S.Y.j.w/O/q0`0o0u1V1u2V2W2Z2]2`2c2e3U3[3h3p5O6X6i6j6m7Q7`8x9X9c!s>T$Z$n'X)t-Z-b/Y2s4X5{6w:_:q<Y<]<^<a<b<c<d<e<f<g<h<i<j<k<l<m<o<r=P=R=S=U=^=_=h=i>V#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'c)P)t*k+`+j,s,v,{-l.j/Y/q0`0o1u2V2W2Z2]2`2c2e3h4X5O6X6i6j6m7`8x9X!U%Ri$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]#f(x#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>aQ+V%aQ/f*Po4S<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=k!U$yi$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]Q*e$zU*n$|*]*qQ+W%bQ0Z*o#f=t#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>an=u<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=kQ=z>WQ={>XQ=|>YR=}>Z!U%Ri$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]#f(x#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>ao4S<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=knoOXst!Z#d%m&r&t&u&w,v,{2`2cS*h${*ZQ-U'OQ-V'QR4m/|%[%Si#v$b$c$d$x${%O%Q%^%_%c)z*S*U*W*Z*c*i*y*z+i+l,V,Y.i/S/g/p/{/|0O0c0e0l0m0r1i1l1t3g4b4c4n4s5U5`5c6W7[7z8U8Z8`8u9f9t9}:T:d:v;U;`;h;o<p<q<s<t<u<v<y<z<{<|<}=O=V=W=X=Y=[=]=`=a=b=c=d=e=f=g=j=k>S>[>]>`>aQ,X&]Q1k,ZQ5w1jR8l5xV*p$|*]*qU*p$|*]*qT6O1r6PS0S*k/qQ4{0`T8W5O:aQ+m%xQ0Y*nQ1R+nQ1x,dQ6[1yQ8z6]Q:g8{R;b:h!U%Oi$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]x*S$v)f*T*w+X/y0g0h4V4k5V5W5[7t8Y:V:|=s>Q>RS0c*v0d#f<s#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>an<t<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=k!d=V(v)d*^*g.m.p.t/b/n0P0y1h3l4`4l4p5v7a7d7{8O8]8_9x:Q:W;R;V;i;n;z>^>_`=W4R7g7j7n9l:x:{;}S=b.o3mT=c7i9o!U%Qi$d%O%Q%^%_%c*S*U*c*y*z/S/{0c0e0l0m0r4c5U8Z9t>S>[>]|*U$v)f*V*v+X/j/y0g0h4V4k5Q5V5W5[7t8Y:V:|=s>Q>RS0e*w0f#f<u#v$b$c$x${)z*W*Z*i+i+l,V,Y.i/g/p/|0O1i1l1t3g4b4n4s5`5c6W7[7z8U8`8u9f9}:T:d:v;U;`;h;o<s<u<y<{<}=V=X=[=`=b=d=f=j>`>an<v<p<q<t<v<z<|=O=W=Y=]=a=c=e=g=k!h=X(v)d*^*g.n.o.t/b/n0P0y1h3j3l4`4l4p5v7a7b7d7{8O8]8_9x:Q:W;R;V;i;n;z>^>_d=Y4R7h7i7n9l9m:x:y:{;}S=d.p3nT=e7j9prnOXst!V!Z#d%m&i&r&t&u&w,v,{2`2cQ&f!UR,s&ornOXst!V!Z#d%m&i&r&t&u&w,v,{2`2cR&f!UQ,]&^R1g,UsnOXst!V!Z#d%m&i&r&t&u&w,v,{2`2cQ1s,bS6V1v1wU8t6T6U6YS:c8v8wS;^:b:eQ;q;_R;{;rQ&m!VR,l&iR6c2PR:j8}W&Q|&V&W,RR1^+yQ&r!WR,v&sR,|&xT2a,{2cR-Q&yQ-P&yR2j-QQ'z!{R-|'zSsOtQ#dXT%ps#dQ#OTR'|#OQ#RUR(O#RQ)|$uR/c)|Q#UVR(R#UQ#XWU(X#X(Y.TQ(Y#YR.T(ZQ-`'YR2u-`Q.x(zS3q.x3rR3r.yQ-h'aR2z-hY!rQ'a-h1r6PR'k!rQ/T)fR4W/TU#_W%h*ZU(`#_(a.UQ(a#`R.U([Q-d'^R2x-dt`OXst!V!Z#d%m&i&k&r&t&u&w,v,{2`2cS#hZ%eU#r`#h._R._(kQ(l#jQ.[(hW.d(l.[3]7VQ3].]R7V3^Q)o$lR/Z)oQ$phR)u$pQ$`cU)b$`.P<nQ.P<[R<n)rQ/t*_W4g/t4h7x9wU4h/u/v/wS7x4i4jR9w7y$e*R$v(v)d)f*^*g*v*w+S+T+X.o.p.r.s.t/b/j/l/n/y0P0g0h0y1h3j3k3l4R4V4`4k4l4p5Q5S5V5W5[5v7a7b7c7d7i7j7l7m7n7t7{8O8Y8]8_9l9m9n9x:Q:V:W:x:y:z:{:|;R;V;i;n;z;}=s>Q>R>^>_Q/}*gU4o/}4q7|Q4q0PR7|4pS*q$|*]R0]*qx*T$v)f*v*w+X/y0g0h4V4k5V5W5[7t8Y:V:|=s>Q>R!d.m(v)d*^*g.o.p.t/b/n0P0y1h3l4`4l4p5v7a7d7{8O8]8_9x:Q:W;R;V;i;n;z>^>_U/k*T.m7ga7g4R7i7j7n9l:x:{;}Q0d*vQ3m.oU5R0d3m9oR9o7i|*V$v)f*v*w+X/j/y0g0h4V4k5Q5V5W5[7t8Y:V:|=s>Q>R!h.n(v)d*^*g.o.p.t/b/n0P0y1h3j3l4`4l4p5v7a7b7d7{8O8]8_9x:Q:W;R;V;i;n;z>^>_U/m*V.n7he7h4R7i7j7n9l9m:x:y:{;}Q0f*wQ3n.pU5T0f3n9pR9p7jQ*|%UR0j*|Q5a0yR8^5aQ+b%kR0x+bQ5z1mS8n5z:`R:`8oQ,_&_R1p,_Q6P1rR8q6PQ2O,iS6a2O9OR9O6cQ1X+uW5l1X5n8e:ZQ5n1[Q8e5mR:Z8fQ+z&QR1_+zQ2c,{R6q2cYrOXst#dQ&v!ZQ+d%mQ,u&rQ,w&tQ,x&uQ,z&wQ2^,vS2a,{2cR6p2`Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'r!uQ+c%lQ+o%zQ,T&XQ,k&mQ-S&|W-s'l't'u'xQ-z'pQ0[*pQ1S+pQ1f,SS2R,l,oQ2k-RQ2l-UQ2m-VQ3R-rW3T-u-v-y-{Q5e1TQ5q1bQ5u1hQ6Z1xQ6e2TQ6o2_U7O3S3V3YQ7R3WQ8a5fQ8i5sQ8k5vQ8p6OQ8y6[Q9P6dS9`7P7TQ9b7SQ:[8gQ:f8zQ:k9QQ:r9aQ;Y:]Q;a:gQ;e:sQ;p;ZR;s;bQ%zyQ'e!iQ'p!uU+p%{%|%}Q-Y'VU-n'f'g'hS-r'l'vQ0T*lS1T+q+rQ2r-[S3P-o-pQ3W-wS4t0U0XQ5f1UQ6z2yQ6}3QQ7S3XU8P4v4w4zQ:O8RR;S:PS$wi>SR*}%VU%Ui%V>SR0i*{Q$viS(v#v+lS)d$b$cQ)f$dQ*^$xS*g${*ZQ*v%OQ*w%QQ+S%^Q+T%_Q+X%cQ.o<sQ.p<uQ.r<yQ.s<{Q.t<}Q/b)zQ/j*SQ/l*UQ/n*WQ/y*cS0P*i/pQ0g*yQ0h*zl0y+i,Y.i1l1t3g6W7[8u9f:d:v;`;hQ1h,VQ3j=VQ3k=XQ3l=[S4R<p<qQ4V/SS4`/g4bQ4k/{Q4l/|Q4p0OQ5Q0cQ5S0eQ5V0lQ5W0mQ5[0rQ5v1iQ7a=`Q7b=bQ7c=dQ7d=fQ7i<tQ7j<vQ7l<zQ7m<|Q7n=OQ7t4cQ7{4nQ8O4sQ8Y5UQ8]5`Q8_5cQ9l=]Q9m=WQ9n=YQ9x7zQ:Q8UQ:V8ZQ:W8`Q:x=aQ:y=cQ:z=eQ:{=gQ:|9tQ;R9}Q;V:TQ;i=jQ;n;UQ;z;oQ;}=kQ=s>SQ>Q>[Q>R>]Q>^>`R>_>aQ+Q%]Q.q<wR7k<xnpOXst!Z#d%m&r&t&u&w,v,{2`2cQ!fPS#fZ#oQ&|!`W'i!o*k0`5OQ(Q#SQ)R#{Q)s$nS,o&k&nQ,t&oQ-R&{S-W'T/qQ-j'cQ.{)PQ/_)tQ0v+`Q0|+jQ2[,sQ2}-lQ3e.jQ4[/YQ5Y0oQ6U1uQ6g2VQ6h2WQ6l2ZQ6n2]Q6s2eQ7_3hQ7q4XQ8w6XQ9T6iQ9U6jQ9W6mQ9j7`Q:e8xR:o9X#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'c)P*k+`+j,s,v,{-l.j/q0`0o1u2V2W2Z2]2`2c2e3h5O6X6i6j6m7`8x9XQ#YWQ#eYQ%quQ%svS%uw!gS(T#W(WQ(Z#ZQ(u#uQ(z#xQ)S$OQ)T$PQ)U$QQ)V$RQ)W$SQ)X$TQ)Y$UQ)Z$VQ)[$WQ)]$XQ)_$ZQ)a$_Q)c$aQ)h$eW)r$n)t/Y4XQ+g%tQ+{&RS-]'X2sQ-{'sS.Q(U.SQ.V(^Q.X(eQ.v(yQ.y({Q.}<YQ/P<]Q/Q<^Q/R<aQ/e*OQ0s+ZQ2q-ZQ2v-bQ3S-tQ3Z.YQ3o.wQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{<iQ3|<jQ3}<kQ4O<lQ4P/OQ4Q<oQ4T<rQ4U=PQ4]<mQ5]0uQ5g1VQ6y=RQ7P3UQ7U3[Q7e3pQ7f=SQ7o=UQ7p=^Q8o5{Q9]6wQ9a7QQ9k=_Q9q=hQ9r=iQ:s9cQ;[:_Q;d:qQ<[#SR=y>VR#[WR'Z!el!tQ!r!v!y!z'a'm'n'o-h-x1r6P6RS'V!e-_U*l$|*]*qS-['W'`S0X*m*sQ0a*tQ2y-fQ4z0_R5P0bR(|#xQ!fQT-g'a-h]!qQ!r'a-h1r6PQ#p]R'j<ZR)g$dY!uQ'a-h1r6PQ'l!rS'v!v!yS'x!z6RS-w'm'nQ-y'oR3X-xT#kZ%eS#jZ%eS%km,rU(h#h#i#lS.](i(jQ.a(kQ0w+aQ3^.^U3_._.`.bS7W3`3aR9d7Xd#^W#W#Z%h(U(_*Z+].W/pt#gZm#h#i#l%e(i(j(k+a,r.^._.`.b3`3a7XT=p'X+_V#aW%h*ZU#`W%h*ZS(V#W(_U([#Z+]/pS-^'X+_T.R(U.WV'_!e%i*]S*_$x*dQ/w*`Q2Y,rQ2o-XQ4d/sQ6u2hQ7w4eR9[6vQ$lfR)y$qT)n$l)oR4Z/XT*a$x*dT*j${*ZQ0z+iQ1j,YQ3c.iQ5x1lQ6T1tQ7]3gQ8v6WQ9g7[Q:b8uQ:t9fQ;_:dQ;g:vQ;r;`R;u;hnqOXst!Z#d%m&r&t&u&w,v,{2`2cQ&l!VR,k&itmOXst!U!V!Z#d%m&i&r&t&u&w,v,{2`2cR,r&oT%lm,rR1n,[R,j&gQ&U|S,Q&V&WR1a,RR+v&PT&p!W&sT&q!W&sT2b,{2c",
	nodeNames: "⚠ ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty VariableDefinition Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
	maxTerm: 382,
	context: lM,
	nodeProps: [
		[
			"isolate",
			-8,
			5,
			6,
			14,
			37,
			39,
			51,
			53,
			55,
			""
		],
		[
			"group",
			-26,
			9,
			17,
			19,
			68,
			208,
			212,
			216,
			217,
			219,
			222,
			225,
			235,
			238,
			244,
			246,
			248,
			250,
			253,
			259,
			265,
			267,
			269,
			271,
			273,
			275,
			276,
			"Statement",
			-34,
			13,
			14,
			32,
			35,
			36,
			42,
			51,
			54,
			55,
			57,
			62,
			70,
			72,
			76,
			80,
			82,
			84,
			85,
			110,
			111,
			121,
			122,
			137,
			140,
			142,
			143,
			144,
			145,
			146,
			148,
			149,
			168,
			170,
			172,
			"Expression",
			-23,
			31,
			33,
			37,
			41,
			43,
			45,
			174,
			176,
			178,
			179,
			181,
			182,
			183,
			185,
			186,
			187,
			189,
			190,
			191,
			202,
			204,
			206,
			207,
			"Type",
			-3,
			88,
			103,
			109,
			"ClassItem"
		],
		[
			"openedBy",
			23,
			"<",
			38,
			"InterpolationStart",
			56,
			"[",
			60,
			"{",
			73,
			"(",
			161,
			"JSXStartCloseTag"
		],
		[
			"closedBy",
			-2,
			24,
			169,
			">",
			40,
			"InterpolationEnd",
			50,
			"]",
			61,
			"}",
			74,
			")",
			166,
			"JSXEndTag"
		]
	],
	propSources: [gM],
	skippedNodes: [
		0,
		5,
		6,
		279
	],
	repeatNodeCount: 37,
	tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$j&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$j&j([!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU([!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$j&j(XpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(XpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Xp([!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$j&j(Xp([!b'}0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(Y#S$j&j(O0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$j&j(Xp([!b(O0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$j&j!p),Q(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#w(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#w(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(W':f$j&j([!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$j&j([!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$j&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$e`$j&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$e``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$e`$j&j([!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ([!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$e`([!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$j&j(Xp([!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$j&j(Xp([!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$j&j([!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$j&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS([!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$j&j(XpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(XpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Xp([!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$j&j(p%1l(Xp([!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$j&j(Xp([!b$^#t(U,2j(f$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$j&j(Xp([!b$^#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$j&j(Xp([!b#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$j&j$R(Ch(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(|+JY$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$j&j#{(Ch(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Z';W$j&j(XpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$j&j(XpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$j&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$e`$j&j(XpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(XpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$e`(XpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$j&j(Xp([!b(V%&f#r(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$j&j(Xp([!b#o(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$j&j(Xp([!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$j&j(Xp([!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$j&j(Xp([!b#p(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$j&j(Xp([!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$j&j([!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$j&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$j&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$j&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$j&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$j&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$j&j([!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ([!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse([!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX([!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$j&j([!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$j&j(Xp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$j&j(Xp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Xp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Xp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(XpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$j&j(XpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$j&j(Xp([!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Xp([!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Xp([!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Xp([!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$j&j(Xp([!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$j&j(Xp([!b(P0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$j&j(Xp([!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$j&j([!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$j&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW([!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$j&j(XpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(XpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Xp([!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$j&j$R(Ch(Xp([!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$[#t$j&j(Xp([!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$j&j(Xp([!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$j&j$P)Lv(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Xp([!b$o7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$l&j(Xp([!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#s(Ch(Xp([!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$R(Ch(Xp([!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#t(Ch(Xp([!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#l(Cl$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#t(Ch$g#|$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#t(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#s(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#s(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(s(Ct$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$j&j#|(Ch(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$j&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$j&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$j&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$j&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$j&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$j&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#y(Ch$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$j&j(Xp([!b(b+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$j&j(Xp([!b(U,2j$`#t(f$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$j&j(Xp([!b$`#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Xp([!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa({+JY$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$j&j(Xp([!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$j&j(Xp([!b'}0/l$^#t(U,2j(f$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$j&j(Xp([!b(O0/l$^#t(U,2j(f$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
	tokenizers: [
		dM,
		fM,
		pM,
		hM,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		uM,
		new SE("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(d~~", 141, 341),
		new SE("j~RQYZXz{^~^O(R~~aP!P!Qd~iO(S~~", 25, 324)
	],
	topRules: {
		Script: [0, 7],
		SingleExpression: [1, 277],
		SingleClassItem: [2, 278]
	},
	dialects: {
		jsx: 0,
		ts: 15213
	},
	dynamicPrecedences: {
		80: 1,
		82: 1,
		94: 1,
		170: 1,
		200: 1,
		360: -1
	},
	specialized: [
		{
			term: 328,
			get: (e) => _M[e] || -1
		},
		{
			term: 344,
			get: (e) => vM[e] || -1
		},
		{
			term: 95,
			get: (e) => yM[e] || -1
		}
	],
	tokenPrec: 15239
}), 
// node_modules/@codemirror/autocomplete/dist/index.js
xM = class {
	constructor(e, t, n, r) {
		this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = !1;
	}
	tokenBefore(e) {
		let t = m5(this.state).resolveInner(this.pos, -1);
		for (; t && e.indexOf(t.name) < 0;) t = t.parent;
		return t ? {
			from: t.from,
			to: this.pos,
			text: this.state.sliceDoc(t.from, this.pos),
			type: t.type
		} : null;
	}
	matchBefore(e) {
		let t = this.state.doc.lineAt(this.pos), n = Math.max(t.from, this.pos - 250), r = t.text.slice(n - t.from, this.pos - t.from), i = r.search(function(e, t) {
			let { source: n } = e, r = n[n.length - 1] != "$";
			return r ? RegExp(`(?:${n})${r ? "$" : ""}`, e.flags ?? (e.ignoreCase ? "i" : "")) : e;
		}(e, !1));
		return i < 0 ? null : {
			from: n + i,
			to: this.pos,
			text: r.slice(i)
		};
	}
	get aborted() {
		return this.abortListeners == null;
	}
	addEventListener(e, t, n) {
		e == "abort" && this.abortListeners && (this.abortListeners.push(t), n && n.onDocChange && (this.abortOnDocChange = !0));
	}
};
function SM(e) {
	let t = Object.keys(e).join(""), n = /\w/.test(t);
	return n && (t = t.replace(/\w/g, "")), `[${n ? "\\w" : ""}${t.replace(/[^\w\s]/g, "\\$&")}]`;
}
var CM = /*@__PURE__*/ _m.define();
typeof navigator == "object" && navigator.platform;
var wM = /*@__PURE__*/ W.baseTheme({
	".cm-tooltip.cm-tooltip-autocomplete": { "& > ul": {
		fontFamily: "monospace",
		whiteSpace: "nowrap",
		overflow: "hidden auto",
		maxWidth_fallback: "700px",
		maxWidth: "min(700px, 95vw)",
		minWidth: "250px",
		maxHeight: "10em",
		height: "100%",
		listStyle: "none",
		margin: 0,
		padding: 0,
		"& > li, & > completion-section": {
			padding: "1px 3px",
			lineHeight: 1.2
		},
		"& > li": {
			overflowX: "hidden",
			textOverflow: "ellipsis",
			cursor: "pointer"
		},
		"& > completion-section": {
			display: "list-item",
			borderBottom: "1px solid silver",
			paddingLeft: "0.5em",
			opacity: .7
		}
	} },
	"&light .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#17c",
		color: "white"
	},
	"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#777" },
	"&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#347",
		color: "white"
	},
	"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#444" },
	".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
		content: "\"···\"",
		opacity: .5,
		display: "block",
		textAlign: "center",
		cursor: "pointer"
	},
	".cm-tooltip.cm-completionInfo": {
		position: "absolute",
		padding: "3px 9px",
		width: "max-content",
		maxWidth: "400px",
		boxSizing: "border-box",
		whiteSpace: "pre-line"
	},
	".cm-completionInfo.cm-completionInfo-left": { right: "100%" },
	".cm-completionInfo.cm-completionInfo-right": { left: "100%" },
	".cm-completionInfo.cm-completionInfo-left-narrow": { right: "30px" },
	".cm-completionInfo.cm-completionInfo-right-narrow": { left: "30px" },
	"&light .cm-snippetField": { backgroundColor: "#00000022" },
	"&dark .cm-snippetField": { backgroundColor: "#ffffff22" },
	".cm-snippetFieldPosition": {
		verticalAlign: "text-top",
		width: 0,
		height: "1.15em",
		display: "inline-block",
		margin: "0 -0.7px -.7em",
		borderLeft: "1.4px dotted #888"
	},
	".cm-completionMatchedText": { textDecoration: "underline" },
	".cm-completionDetail": {
		marginLeft: "0.5em",
		fontStyle: "italic"
	},
	".cm-completionIcon": {
		fontSize: "90%",
		width: ".8em",
		display: "inline-block",
		textAlign: "center",
		paddingRight: ".6em",
		opacity: "0.6",
		boxSizing: "content-box"
	},
	".cm-completionIcon-function, .cm-completionIcon-method": { "&:after": { content: "'ƒ'" } },
	".cm-completionIcon-class": { "&:after": { content: "'○'" } },
	".cm-completionIcon-interface": { "&:after": { content: "'◌'" } },
	".cm-completionIcon-variable": { "&:after": { content: "'𝑥'" } },
	".cm-completionIcon-constant": { "&:after": { content: "'𝐶'" } },
	".cm-completionIcon-type": { "&:after": { content: "'𝑡'" } },
	".cm-completionIcon-enum": { "&:after": { content: "'∪'" } },
	".cm-completionIcon-property": { "&:after": { content: "'□'" } },
	".cm-completionIcon-keyword": { "&:after": { content: "'🔑︎'" } },
	".cm-completionIcon-namespace": { "&:after": { content: "'▢'" } },
	".cm-completionIcon-text": { "&:after": {
		content: "'abc'",
		fontSize: "50%",
		verticalAlign: "middle"
	} }
}), TM = class {
	constructor(e, t, n, r) {
		this.field = e, this.line = t, this.from = n, this.to = r;
	}
}, EM = class e {
	constructor(e, t, n) {
		this.field = e, this.from = t, this.to = n;
	}
	map(t) {
		let n = t.mapPos(this.from, -1, cp.TrackDel), r = t.mapPos(this.to, 1, cp.TrackDel);
		return n == null || r == null ? null : new e(this.field, n, r);
	}
}, eN = class e {
	constructor(e, t) {
		this.lines = e, this.fieldPositions = t;
	}
	instantiate(e, t) {
		let n = [], r = [t], i = e.doc.lineAt(t), a = /^\s*/.exec(i.text)[0];
		for (let i of this.lines) {
			if (n.length) {
				let n = a, o = /^\t*/.exec(i)[0].length;
				for (let t = 0; t < o; t++) n += e.facet(e7);
				r.push(t + n.length - o), i = n + i.slice(o);
			}
			n.push(i), t += i.length + 1;
		}
		return {
			text: n,
			ranges: this.fieldPositions.map((e) => new EM(e.field, r[e.line] + e.from, r[e.line] + e.to))
		};
	}
	static parse(t) {
		let n = [], r = [], i = [], a;
		for (let e of t.split(/\r\n?|\n/)) {
			for (; a = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(e);) {
				let t = a[1] ? +a[1] : null, o = a[2] || a[3] || "", s = -1;
				t === 0 && (t = 1e9);
				let c = o.replace(/\\[{}]/g, (e) => e[1]);
				for (let e = 0; e < n.length; e++) (t == null ? c && n[e].name == c : n[e].seq == t) && (s = e);
				if (s < 0) {
					let e = 0;
					for (; e < n.length && (t == null || n[e].seq != null && n[e].seq < t);) e++;
					n.splice(e, 0, {
						seq: t,
						name: c
					}), s = e;
					for (let e of i) e.field >= s && e.field++;
				}
				for (let e of i) if (e.line == r.length && e.from > a.index) {
					let t = a[2] ? 3 + (a[1] || "").length : 2;
					e.from -= t, e.to -= t;
				}
				i.push(new TM(s, r.length, a.index, a.index + c.length)), e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length);
			}
			e = e.replace(/\\([{}])/g, (e, t, n) => {
				for (let e of i) e.line == r.length && e.from > n && (e.from--, e.to--);
				return t;
			}), r.push(e);
		}
		return new e(r, i);
	}
}, tN = /*@__PURE__*/ i_.widget({ widget: /*@__PURE__*/ new class extends n_ {
	toDOM() {
		let e = document.createElement("span");
		return e.className = "cm-snippetFieldPosition", e;
	}
	ignoreEvent() {
		return !1;
	}
}() }), nN = /*@__PURE__*/ i_.mark({ class: "cm-snippetField" }), rN = class e {
	constructor(e, t) {
		this.ranges = e, this.active = t, this.deco = i_.set(e.map((e) => (e.from == e.to ? tN : nN).range(e.from, e.to)), !0);
	}
	map(t) {
		let n = [];
		for (let e of this.ranges) {
			let r = e.map(t);
			if (!r) return null;
			n.push(r);
		}
		return new e(n, this.active);
	}
	selectionInsideField(e) {
		return e.ranges.every((e) => this.ranges.some((t) => t.field == this.active && t.from <= e.from && t.to >= e.to));
	}
}, iN = /*@__PURE__*/ bm.define({ map(e, t) {
	return e && e.map(t);
} }), aN = /*@__PURE__*/ bm.define(), oN = /*@__PURE__*/ Ep.define({
	create() {
		return null;
	},
	update(e, t) {
		for (let n of t.effects) {
			if (n.is(iN)) return n.value;
			if (n.is(aN) && e) return new rN(e.ranges, n.value);
		}
		return e && t.docChanged && (e = e.map(t.changes)), e && t.selection && !e.selectionInsideField(t.selection) && (e = null), e;
	},
	provide: (e) => W.decorations.from(e, (e) => e ? e.deco : i_.none)
});
function sN(e, t) {
	return B.create(e.filter((e) => e.field == t).map((e) => B.range(e.from, e.to)));
}
function cN(e) {
	return ({ state: t, dispatch: n }) => {
		let r = t.field(oN, !1);
		if (!r || e < 0 && r.active == 0) return !1;
		let i = r.active + e, a = e > 0 && !r.ranges.some((t) => t.field == i + e);
		return n(t.update({
			selection: sN(r.ranges, i),
			effects: iN.of(a ? null : new rN(r.ranges, i)),
			scrollIntoView: !0
		})), !0;
	};
}
var lN = [{
	key: "Tab",
	run: /*@__PURE__*/ cN(1),
	shift: /*@__PURE__*/ cN(-1)
}, {
	key: "Escape",
	run: ({ state: e, dispatch: t }) => e.field(oN, !1) ? (t(e.update({ effects: iN.of(null) })), !0) : !1
}], uN = /*@__PURE__*/ V.define({ combine(e) {
	return e.length ? e[0] : lN;
} }), dN = /*@__PURE__*/ nm.highest(/*@__PURE__*/ n6.compute([uN], (e) => e.facet(uN)));
function fN(e, t) {
	return {
		...t,
		apply: function(e) {
			let t = eN.parse(e);
			return (e, n, r, i) => {
				let { text: a, ranges: o } = t.instantiate(e.state, r), { main: s } = e.state.selection, c = {
					changes: {
						from: r,
						to: i == s.from ? s.to : i,
						insert: z.of(a)
					},
					scrollIntoView: !0,
					annotations: n ? [CM.of(n), xm.userEvent.of("input.complete")] : void 0
				};
				if (o.length && (c.selection = sN(o, 0)), o.some((e) => e.field > 0)) {
					let t = new rN(o, 0), n = c.effects = [iN.of(t)];
					e.state.field(oN, !1) === void 0 && n.push(bm.appendConfig.of([
						oN,
						dN,
						pN,
						wM
					]));
				}
				e.dispatch(e.state.update(c));
			};
		}(e)
	};
}
var pN = /*@__PURE__*/ W.domEventHandlers({ mousedown(e, t) {
	let n = t.state.field(oN, !1), r;
	if (!n || (r = t.posAtCoords({
		x: e.clientX,
		y: e.clientY
	})) == null) return !1;
	let i = n.ranges.find((e) => e.from <= r && e.to >= r);
	return !i || i.field == n.active ? !1 : (t.dispatch({
		selection: sN(n.ranges, i.field),
		effects: iN.of(n.ranges.some((e) => e.field > i.field) ? new rN(n.ranges, i.field) : null),
		scrollIntoView: !0
	}), !0);
} }), mN = /*@__PURE__*/ new class extends oh {}();
mN.startSide = 1, mN.endSide = -1, typeof navigator == "object" && navigator.userAgent;
// node_modules/@codemirror/lang-javascript/dist/index.js
var hN = [
	/*@__PURE__*/ fN("function ${name}(${params}) {\n	${}\n}", {
		label: "function",
		detail: "definition",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n	${}\n}", {
		label: "for",
		detail: "loop",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("for (let ${name} of ${collection}) {\n	${}\n}", {
		label: "for",
		detail: "of loop",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("do {\n	${}\n} while (${})", {
		label: "do",
		detail: "loop",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("while (${}) {\n	${}\n}", {
		label: "while",
		detail: "loop",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("try {\n	${}\n} catch (${error}) {\n	${}\n}", {
		label: "try",
		detail: "/ catch block",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("if (${}) {\n	${}\n}", {
		label: "if",
		detail: "block",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("if (${}) {\n	${}\n} else {\n	${}\n}", {
		label: "if",
		detail: "/ else block",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("class ${name} {\n	constructor(${params}) {\n		${}\n	}\n}", {
		label: "class",
		detail: "definition",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("import {${names}} from \"${module}\"\n${}", {
		label: "import",
		detail: "named",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("import ${name} from \"${module}\"\n${}", {
		label: "import",
		detail: "default",
		type: "keyword"
	})
], gN = /*@__PURE__*/ hN.concat([
	/*@__PURE__*/ fN("interface ${name} {\n	${}\n}", {
		label: "interface",
		detail: "definition",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("type ${name} = ${type}", {
		label: "type",
		detail: "definition",
		type: "keyword"
	}),
	/*@__PURE__*/ fN("enum ${name} {\n	${}\n}", {
		label: "enum",
		detail: "definition",
		type: "keyword"
	})
]), _N = /*@__PURE__*/ new g8(), vN = /*@__PURE__*/ new Set([
	"Script",
	"Block",
	"FunctionExpression",
	"FunctionDeclaration",
	"ArrowFunction",
	"MethodDeclaration",
	"ForStatement"
]);
function yN(e) {
	return (t, n) => {
		let r = t.node.getChild("VariableDefinition");
		return r && n(r, e), !0;
	};
}
var bN = ["FunctionDeclaration"], xN = {
	FunctionDeclaration: /*@__PURE__*/ yN("function"),
	ClassDeclaration: /*@__PURE__*/ yN("class"),
	ClassExpression: () => !0,
	EnumDeclaration: /*@__PURE__*/ yN("constant"),
	TypeAliasDeclaration: /*@__PURE__*/ yN("type"),
	NamespaceDeclaration: /*@__PURE__*/ yN("namespace"),
	VariableDefinition(e, t) {
		e.matchContext(bN) || t(e, "variable");
	},
	TypeDefinition(e, t) {
		t(e, "type");
	},
	__proto__: null
};
function SN(e, t) {
	let n = _N.get(t);
	if (n) return n;
	let r = [], i = !0;
	function a(t, n) {
		let i = e.sliceString(t.from, t.to);
		r.push({
			label: i,
			type: n
		});
	}
	return t.cursor(K.IncludeAnonymous).iterate((t) => {
		if (i) i = !1;
		else if (t.name) {
			let e = xN[t.name];
			if (e && e(t, a) || vN.has(t.name)) return !1;
		} else if (t.to - t.from > 8192) {
			for (let n of SN(e, t.node)) r.push(n);
			return !1;
		}
	}), _N.set(t, r), r;
}
var CN = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/, wN = [
	"TemplateString",
	"String",
	"RegExp",
	"LineComment",
	"BlockComment",
	"VariableDefinition",
	"TypeDefinition",
	"Label",
	"PropertyDefinition",
	"PropertyName",
	"PrivatePropertyDefinition",
	"PrivatePropertyName",
	"JSXText",
	"JSXAttributeValue",
	"JSXOpenTag",
	"JSXCloseTag",
	"JSXSelfClosingTag",
	".",
	"?."
];
function TN(e) {
	let t = m5(e.state).resolveInner(e.pos, -1);
	if (wN.indexOf(t.name) > -1) return null;
	let n = t.name == "VariableName" || t.to - t.from < 20 && CN.test(e.state.sliceDoc(t.from, t.to));
	if (!n && !e.explicit) return null;
	let r = [];
	for (let n = t; n; n = n.parent) vN.has(n.name) && (r = r.concat(SN(e.state.doc, n)));
	return {
		options: r,
		from: n ? t.from : e.pos,
		validFor: CN
	};
}
var EN = /*@__PURE__*/ p5.define({
	name: "javascript",
	parser: /*@__PURE__*/ bM.configure({ props: [/*@__PURE__*/ a7.add({
		IfStatement: /*@__PURE__*/ p7({ except: /^\s*({|else\b)/ }),
		TryStatement: /*@__PURE__*/ p7({ except: /^\s*({|catch\b|finally\b)/ }),
		LabeledStatement: f7,
		SwitchBody: (e) => {
			let t = e.textAfter, n = /^\s*\}/.test(t), r = /^\s*(case|default)\b/.test(t);
			return e.baseIndent + (n ? 0 : r ? 1 : 2) * e.unit;
		},
		Block: /*@__PURE__*/ function({ closing: e, align: t = !0, units: n = 1 }) {
			return (r) => d7(r, t, n, e);
		}({ closing: "}" }),
		ArrowFunction: (e) => e.baseIndent + e.unit,
		"TemplateString BlockComment": () => null,
		"Statement Property": /*@__PURE__*/ p7({ except: /^\s*{/ }),
		JSXElement(e) {
			let t = /^\s*<\//.test(e.textAfter);
			return e.lineIndent(e.node.from) + (t ? 0 : e.unit);
		},
		JSXEscape(e) {
			let t = /\s*\}/.test(e.textAfter);
			return e.lineIndent(e.node.from) + (t ? 0 : e.unit);
		},
		"JSXOpenTag JSXSelfClosingTag"(e) {
			return e.column(e.node.from) + e.unit;
		}
	}), /*@__PURE__*/ h7.add({
		"Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": g7,
		BlockComment(e) {
			return {
				from: e.from + 2,
				to: e.to - 2
			};
		},
		JSXElement(e) {
			let t = e.firstChild;
			if (!t || t.name == "JSXSelfClosingTag") return null;
			let n = e.lastChild;
			return {
				from: t.to,
				to: n.type.isError ? e.to : n.from
			};
		},
		"JSXSelfClosingTag JSXOpenTag"(e) {
			let t = e.firstChild?.nextSibling, n = e.lastChild;
			return !t || t.type.isError ? null : {
				from: t.to,
				to: n.type.isError ? e.to : n.from
			};
		}
	})] }),
	languageData: {
		closeBrackets: { brackets: [
			"(",
			"[",
			"{",
			"'",
			"\"",
			"`"
		] },
		commentTokens: {
			line: "//",
			block: {
				open: "/*",
				close: "*/"
			}
		},
		indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
		wordChars: "$"
	}
}), eP = {
	test: (e) => /^JSX/.test(e.name),
	facet: /*@__PURE__*/ l5({ commentTokens: { block: {
		open: "{/*",
		close: "*/}"
	} } })
}, tP = /*@__PURE__*/ EN.configure({ dialect: "ts" }, "typescript"), nP = /*@__PURE__*/ EN.configure({
	dialect: "jsx",
	props: [/*@__PURE__*/ u5.add((e) => e.isTop ? [eP] : void 0)]
}), rP = /*@__PURE__*/ EN.configure({
	dialect: "jsx ts",
	props: [/*@__PURE__*/ u5.add((e) => e.isTop ? [eP] : void 0)]
}, "typescript"), iP = (e) => ({
	label: e,
	type: "keyword"
}), aP = /*@__PURE__*/ "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(iP), oP = /*@__PURE__*/ aP.concat(/*@__PURE__*/ [
	"declare",
	"implements",
	"private",
	"protected",
	"public"
].map(iP));
function sP(e = {}) {
	let t = e.jsx ? e.typescript ? rP : nP : e.typescript ? tP : EN, n = e.typescript ? gN.concat(oP) : hN.concat(aP);
	return new w5(t, [
		EN.data.of({ autocomplete: function(e, t) {
			return (n) => {
				for (let t = m5(n.state).resolveInner(n.pos, -1); t; t = t.parent) {
					if (e.indexOf(t.name) > -1) return null;
					if (t.type.isTop) break;
				}
				return t(n);
			};
		}(wN, function(e) {
			let t = e.map((e) => typeof e == "string" ? { label: e } : e), [n, r] = t.every((e) => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : function(e) {
				let t = Object.create(null), n = Object.create(null);
				for (let { label: r } of e) {
					t[r[0]] = !0;
					for (let e = 1; e < r.length; e++) n[r[e]] = !0;
				}
				let r = SM(t) + SM(n) + "*$";
				return [RegExp("^" + r), new RegExp(r)];
			}(t);
			return (e) => {
				let i = e.matchBefore(r);
				return i || e.explicit ? {
					from: i ? i.from : e.pos,
					options: t,
					validFor: n
				} : null;
			};
		}(n)) }),
		EN.data.of({ autocomplete: TN }),
		e.jsx ? uP : []
	]);
}
function cP(e, t, n = e.length) {
	for (let r = t?.firstChild; r; r = r.nextSibling) if (r.name == "JSXIdentifier" || r.name == "JSXBuiltin" || r.name == "JSXNamespacedName" || r.name == "JSXMemberExpression") return e.sliceString(r.from, Math.min(r.to, n));
	return "";
}
var lP = typeof navigator == "object" && /*@__PURE__*/ /Android\b/.test(navigator.userAgent), uP = /*@__PURE__*/ W.inputHandler.of((e, t, n, r, i) => {
	if ((lP ? e.composing : e.compositionStarted) || e.state.readOnly || t != n || r != ">" && r != "/" || !EN.isActiveAt(e.state, t, -1)) return !1;
	let a = i(), { state: o } = a, s = o.changeByRange((e) => {
		let { head: t } = e, n = m5(o).resolveInner(t - 1, -1), i;
		if (n.name == "JSXStartTag" && (n = n.parent), !(o.doc.sliceString(t - 1, t) != r || n.name == "JSXAttributeValue" && n.to > t)) {
			if (r == ">" && n.name == "JSXFragmentTag") return {
				range: e,
				changes: {
					from: t,
					insert: "</>"
				}
			};
			if (r == "/" && n.name == "JSXStartCloseTag") {
				let e = n.parent, r = e.parent;
				if (r && e.from == t - 2 && ((i = cP(o.doc, r.firstChild, t)) || r.firstChild?.name == "JSXFragmentTag")) {
					let e = `${i}>`;
					return {
						range: B.cursor(t + e.length, -1),
						changes: {
							from: t,
							insert: e
						}
					};
				}
			} else if (r == ">") {
				let r = function(e) {
					for (;;) {
						if (e.name == "JSXOpenTag" || e.name == "JSXSelfClosingTag" || e.name == "JSXFragmentTag") return e;
						if (e.name == "JSXEscape" || !e.parent) return null;
						e = e.parent;
					}
				}(n);
				if (r && r.name == "JSXOpenTag" && !/^\/?>|^<\//.test(o.doc.sliceString(t, t + 2)) && (i = cP(o.doc, r, t))) return {
					range: e,
					changes: {
						from: t,
						insert: `</${i}>`
					}
				};
			}
		}
		return { range: e };
	});
	return !s.changes.empty && (e.dispatch([a, o.update(s, {
		userEvent: "input.complete",
		scrollIntoView: !0
	})]), !0);
}), 
// node_modules/@codemirror/lang-html/dist/index.js
dP = [
	"_blank",
	"_self",
	"_top",
	"_parent"
], fP = [
	"ascii",
	"utf-8",
	"utf-16",
	"latin1",
	"latin1"
], pP = [
	"get",
	"post",
	"put",
	"delete"
], mP = [
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
], hP = ["true", "false"], X = {}, gP = {
	a: { attrs: {
		href: null,
		ping: null,
		type: null,
		media: null,
		target: dP,
		hreflang: null
	} },
	abbr: X,
	address: X,
	area: { attrs: {
		alt: null,
		coords: null,
		href: null,
		target: null,
		ping: null,
		media: null,
		hreflang: null,
		type: null,
		shape: [
			"default",
			"rect",
			"circle",
			"poly"
		]
	} },
	article: X,
	aside: X,
	audio: { attrs: {
		src: null,
		mediagroup: null,
		crossorigin: ["anonymous", "use-credentials"],
		preload: [
			"none",
			"metadata",
			"auto"
		],
		autoplay: ["autoplay"],
		loop: ["loop"],
		controls: ["controls"]
	} },
	b: X,
	base: { attrs: {
		href: null,
		target: dP
	} },
	bdi: X,
	bdo: X,
	blockquote: { attrs: { cite: null } },
	body: X,
	br: X,
	button: { attrs: {
		form: null,
		formaction: null,
		name: null,
		value: null,
		autofocus: ["autofocus"],
		disabled: ["autofocus"],
		formenctype: mP,
		formmethod: pP,
		formnovalidate: ["novalidate"],
		formtarget: dP,
		type: [
			"submit",
			"reset",
			"button"
		]
	} },
	canvas: { attrs: {
		width: null,
		height: null
	} },
	caption: X,
	center: X,
	cite: X,
	code: X,
	col: { attrs: { span: null } },
	colgroup: { attrs: { span: null } },
	command: { attrs: {
		type: [
			"command",
			"checkbox",
			"radio"
		],
		label: null,
		icon: null,
		radiogroup: null,
		command: null,
		title: null,
		disabled: ["disabled"],
		checked: ["checked"]
	} },
	data: { attrs: { value: null } },
	datagrid: { attrs: {
		disabled: ["disabled"],
		multiple: ["multiple"]
	} },
	datalist: { attrs: { data: null } },
	dd: X,
	del: { attrs: {
		cite: null,
		datetime: null
	} },
	details: { attrs: { open: ["open"] } },
	dfn: X,
	div: X,
	dl: X,
	dt: X,
	em: X,
	embed: { attrs: {
		src: null,
		type: null,
		width: null,
		height: null
	} },
	eventsource: { attrs: { src: null } },
	fieldset: { attrs: {
		disabled: ["disabled"],
		form: null,
		name: null
	} },
	figcaption: X,
	figure: X,
	footer: X,
	form: { attrs: {
		action: null,
		name: null,
		"accept-charset": fP,
		autocomplete: ["on", "off"],
		enctype: mP,
		method: pP,
		novalidate: ["novalidate"],
		target: dP
	} },
	h1: X,
	h2: X,
	h3: X,
	h4: X,
	h5: X,
	h6: X,
	head: { children: [
		"title",
		"base",
		"link",
		"style",
		"meta",
		"script",
		"noscript",
		"command"
	] },
	header: X,
	hgroup: X,
	hr: X,
	html: { attrs: { manifest: null } },
	i: X,
	iframe: { attrs: {
		src: null,
		srcdoc: null,
		name: null,
		width: null,
		height: null,
		sandbox: [
			"allow-top-navigation",
			"allow-same-origin",
			"allow-forms",
			"allow-scripts"
		],
		seamless: ["seamless"]
	} },
	img: { attrs: {
		alt: null,
		src: null,
		ismap: null,
		usemap: null,
		width: null,
		height: null,
		crossorigin: ["anonymous", "use-credentials"]
	} },
	input: { attrs: {
		alt: null,
		dirname: null,
		form: null,
		formaction: null,
		height: null,
		list: null,
		max: null,
		maxlength: null,
		min: null,
		name: null,
		pattern: null,
		placeholder: null,
		size: null,
		src: null,
		step: null,
		value: null,
		width: null,
		accept: [
			"audio/*",
			"video/*",
			"image/*"
		],
		autocomplete: ["on", "off"],
		autofocus: ["autofocus"],
		checked: ["checked"],
		disabled: ["disabled"],
		formenctype: mP,
		formmethod: pP,
		formnovalidate: ["novalidate"],
		formtarget: dP,
		multiple: ["multiple"],
		readonly: ["readonly"],
		required: ["required"],
		type: [
			"hidden",
			"text",
			"search",
			"tel",
			"url",
			"email",
			"password",
			"datetime",
			"date",
			"month",
			"week",
			"time",
			"datetime-local",
			"number",
			"range",
			"color",
			"checkbox",
			"radio",
			"file",
			"submit",
			"image",
			"reset",
			"button"
		]
	} },
	ins: { attrs: {
		cite: null,
		datetime: null
	} },
	kbd: X,
	keygen: { attrs: {
		challenge: null,
		form: null,
		name: null,
		autofocus: ["autofocus"],
		disabled: ["disabled"],
		keytype: ["RSA"]
	} },
	label: { attrs: {
		for: null,
		form: null
	} },
	legend: X,
	li: { attrs: { value: null } },
	link: { attrs: {
		href: null,
		type: null,
		hreflang: null,
		media: null,
		sizes: [
			"all",
			"16x16",
			"16x16 32x32",
			"16x16 32x32 64x64"
		]
	} },
	map: { attrs: { name: null } },
	mark: X,
	menu: { attrs: {
		label: null,
		type: [
			"list",
			"context",
			"toolbar"
		]
	} },
	meta: { attrs: {
		content: null,
		charset: fP,
		name: [
			"viewport",
			"application-name",
			"author",
			"description",
			"generator",
			"keywords"
		],
		"http-equiv": [
			"content-language",
			"content-type",
			"default-style",
			"refresh"
		]
	} },
	meter: { attrs: {
		value: null,
		min: null,
		low: null,
		high: null,
		max: null,
		optimum: null
	} },
	nav: X,
	noscript: X,
	object: { attrs: {
		data: null,
		type: null,
		name: null,
		usemap: null,
		form: null,
		width: null,
		height: null,
		typemustmatch: ["typemustmatch"]
	} },
	ol: {
		attrs: {
			reversed: ["reversed"],
			start: null,
			type: [
				"1",
				"a",
				"A",
				"i",
				"I"
			]
		},
		children: [
			"li",
			"script",
			"template",
			"ul",
			"ol"
		]
	},
	optgroup: { attrs: {
		disabled: ["disabled"],
		label: null
	} },
	option: { attrs: {
		disabled: ["disabled"],
		label: null,
		selected: ["selected"],
		value: null
	} },
	output: { attrs: {
		for: null,
		form: null,
		name: null
	} },
	p: X,
	param: { attrs: {
		name: null,
		value: null
	} },
	pre: X,
	progress: { attrs: {
		value: null,
		max: null
	} },
	q: { attrs: { cite: null } },
	rp: X,
	rt: X,
	ruby: X,
	samp: X,
	script: { attrs: {
		type: ["text/javascript"],
		src: null,
		async: ["async"],
		defer: ["defer"],
		charset: fP
	} },
	section: X,
	select: { attrs: {
		form: null,
		name: null,
		size: null,
		autofocus: ["autofocus"],
		disabled: ["disabled"],
		multiple: ["multiple"]
	} },
	slot: { attrs: { name: null } },
	small: X,
	source: { attrs: {
		src: null,
		type: null,
		media: null
	} },
	span: X,
	strong: X,
	style: { attrs: {
		type: ["text/css"],
		media: null,
		scoped: null
	} },
	sub: X,
	summary: X,
	sup: X,
	table: X,
	tbody: X,
	td: { attrs: {
		colspan: null,
		rowspan: null,
		headers: null
	} },
	template: X,
	textarea: { attrs: {
		dirname: null,
		form: null,
		maxlength: null,
		name: null,
		placeholder: null,
		rows: null,
		cols: null,
		autofocus: ["autofocus"],
		disabled: ["disabled"],
		readonly: ["readonly"],
		required: ["required"],
		wrap: ["soft", "hard"]
	} },
	tfoot: X,
	th: { attrs: {
		colspan: null,
		rowspan: null,
		headers: null,
		scope: [
			"row",
			"col",
			"rowgroup",
			"colgroup"
		]
	} },
	thead: X,
	time: { attrs: { datetime: null } },
	title: X,
	tr: X,
	track: { attrs: {
		src: null,
		label: null,
		default: null,
		kind: [
			"subtitles",
			"captions",
			"descriptions",
			"chapters",
			"metadata"
		],
		srclang: null
	} },
	ul: { children: [
		"li",
		"script",
		"template",
		"ul",
		"ol"
	] },
	var: X,
	video: { attrs: {
		src: null,
		poster: null,
		width: null,
		height: null,
		crossorigin: ["anonymous", "use-credentials"],
		preload: [
			"auto",
			"metadata",
			"none"
		],
		autoplay: ["autoplay"],
		mediagroup: ["movie"],
		muted: ["muted"],
		controls: ["controls"]
	} },
	wbr: X
}, _P = {
	accesskey: null,
	class: null,
	contenteditable: hP,
	contextmenu: null,
	dir: [
		"ltr",
		"rtl",
		"auto"
	],
	draggable: [
		"true",
		"false",
		"auto"
	],
	dropzone: [
		"copy",
		"move",
		"link",
		"string:",
		"file:"
	],
	hidden: ["hidden"],
	id: null,
	inert: ["inert"],
	itemid: null,
	itemprop: null,
	itemref: null,
	itemscope: ["itemscope"],
	itemtype: null,
	lang: [
		"ar",
		"bn",
		"de",
		"en-GB",
		"en-US",
		"es",
		"fr",
		"hi",
		"id",
		"ja",
		"pa",
		"pt",
		"ru",
		"tr",
		"zh"
	],
	spellcheck: hP,
	autocorrect: hP,
	autocapitalize: hP,
	style: null,
	tabindex: null,
	title: null,
	translate: ["yes", "no"],
	rel: [
		"stylesheet",
		"alternate",
		"author",
		"bookmark",
		"help",
		"license",
		"next",
		"nofollow",
		"noreferrer",
		"prefetch",
		"prev",
		"search",
		"tag"
	],
	role: /*@__PURE__*/ "alert application article banner button cell checkbox complementary contentinfo dialog document feed figure form grid gridcell heading img list listbox listitem main navigation region row rowgroup search switch tab table tabpanel textbox timer".split(" "),
	"aria-activedescendant": null,
	"aria-atomic": hP,
	"aria-autocomplete": [
		"inline",
		"list",
		"both",
		"none"
	],
	"aria-busy": hP,
	"aria-checked": [
		"true",
		"false",
		"mixed",
		"undefined"
	],
	"aria-controls": null,
	"aria-describedby": null,
	"aria-disabled": hP,
	"aria-dropeffect": null,
	"aria-expanded": [
		"true",
		"false",
		"undefined"
	],
	"aria-flowto": null,
	"aria-grabbed": [
		"true",
		"false",
		"undefined"
	],
	"aria-haspopup": hP,
	"aria-hidden": hP,
	"aria-invalid": [
		"true",
		"false",
		"grammar",
		"spelling"
	],
	"aria-label": null,
	"aria-labelledby": null,
	"aria-level": null,
	"aria-live": [
		"off",
		"polite",
		"assertive"
	],
	"aria-multiline": hP,
	"aria-multiselectable": hP,
	"aria-owns": null,
	"aria-posinset": null,
	"aria-pressed": [
		"true",
		"false",
		"mixed",
		"undefined"
	],
	"aria-readonly": hP,
	"aria-relevant": null,
	"aria-required": hP,
	"aria-selected": [
		"true",
		"false",
		"undefined"
	],
	"aria-setsize": null,
	"aria-sort": [
		"ascending",
		"descending",
		"none",
		"other"
	],
	"aria-valuemax": null,
	"aria-valuemin": null,
	"aria-valuenow": null,
	"aria-valuetext": null
}, vP = /*@__PURE__*/ "beforeunload copy cut dragstart dragover dragleave dragenter dragend drag paste focus blur change click load mousedown mouseenter mouseleave mouseup keydown keyup resize scroll unload".split(" ").map((e) => "on" + e);
for (let e of vP) _P[e] = null;
var yP = class {
	constructor(e, t) {
		this.tags = {
			...gP,
			...e
		}, this.globalAttrs = {
			..._P,
			...t
		}, this.allTags = Object.keys(this.tags), this.globalAttrNames = Object.keys(this.globalAttrs);
	}
};
yP.default = /*@__PURE__*/ new yP();
function bP(e, t, n = e.length) {
	if (!t) return "";
	let r = t.firstChild, i = r && r.getChild("TagName");
	return i ? e.sliceString(i.from, Math.min(i.to, n)) : "";
}
function xP(e, t = !1) {
	for (; e; e = e.parent) if (e.name == "Element") {
		if (t) t = !1;
		else return e;
	}
	return null;
}
function SP(e, t, n) {
	return n.tags[bP(e, xP(t))]?.children || n.allTags;
}
function CP(e, t) {
	let n = [];
	for (let r = xP(t); r && !r.type.isTop; r = xP(r.parent)) {
		let i = bP(e, r);
		if (i && r.lastChild.name == "CloseTag") break;
		i && n.indexOf(i) < 0 && (t.name == "EndTag" || t.from >= r.firstChild.to) && n.push(i);
	}
	return n;
}
var wP = /^[:\-\.\w\u00b7-\uffff]*$/;
function TP(e, t, n, r, i) {
	let a = /\s*>/.test(e.sliceDoc(i, i + 5)) ? "" : ">", o = xP(n, n.name == "StartTag" || n.name == "TagName");
	return {
		from: r,
		to: i,
		options: SP(e.doc, o, t).map((e) => ({
			label: e,
			type: "type"
		})).concat(CP(e.doc, n).map((e, t) => ({
			label: "/" + e,
			apply: "/" + e + a,
			type: "type",
			boost: 99 - t
		}))),
		validFor: /^\/?[:\-\.\w\u00b7-\uffff]*$/
	};
}
function EP(e, t, n, r) {
	let i = /\s*>/.test(e.sliceDoc(r, r + 5)) ? "" : ">";
	return {
		from: n,
		to: r,
		options: CP(e.doc, t).map((e, t) => ({
			label: e,
			apply: e + i,
			type: "type",
			boost: 99 - t
		})),
		validFor: wP
	};
}
function eF(e, t) {
	let { state: n, pos: r } = t, i = m5(n).resolveInner(r, -1), a = i.resolve(r);
	for (let e = r, t; a == i && (t = i.childBefore(e));) {
		let n = t.lastChild;
		if (!n || !n.type.isError || n.from < n.to) break;
		a = i = t, e = n.from;
	}
	return i.name == "TagName" ? i.parent && /CloseTag$/.test(i.parent.name) ? EP(n, i, i.from, r) : TP(n, e, i, i.from, r) : i.name == "StartTag" || i.name == "IncompleteTag" ? TP(n, e, i, r, r) : i.name == "StartCloseTag" || i.name == "IncompleteCloseTag" ? EP(n, i, r, r) : i.name == "OpenTag" || i.name == "SelfClosingTag" || i.name == "AttributeName" ? function(e, t, n, r, i) {
		let a = xP(n), o = a ? t.tags[bP(e.doc, a)] : null, s = o && o.attrs ? Object.keys(o.attrs) : [];
		return {
			from: r,
			to: i,
			options: (o && o.globalAttrs === !1 ? s : s.length ? s.concat(t.globalAttrNames) : t.globalAttrNames).map((e) => ({
				label: e,
				type: "property"
			})),
			validFor: wP
		};
	}(n, e, i, i.name == "AttributeName" ? i.from : r, r) : i.name == "Is" || i.name == "AttributeValue" || i.name == "UnquotedAttributeValue" ? function(e, t, n, r, i) {
		let a = n.parent?.getChild("AttributeName"), o = [], s;
		if (a) {
			let c = e.sliceDoc(a.from, a.to), l = t.globalAttrs[c];
			if (!l) {
				let r = xP(n), i = r ? t.tags[bP(e.doc, r)] : null;
				l = i?.attrs && i.attrs[c];
			}
			if (l) {
				let t = e.sliceDoc(r, i).toLowerCase(), n = "\"", a = "\"";
				/^['"]/.test(t) ? (s = t[0] == "\"" ? /^[^"]*$/ : /^[^']*$/, n = "", a = e.sliceDoc(i, i + 1) == t[0] ? "" : t[0], t = t.slice(1), r++) : s = /^[^\s<>='"]*$/;
				for (let e of l) o.push({
					label: e,
					apply: n + e + a,
					type: "constant"
				});
			}
		}
		return {
			from: r,
			to: i,
			options: o,
			validFor: s
		};
	}(n, e, i, i.name == "Is" ? r : i.from, r) : t.explicit && (a.name == "Element" || a.name == "Text" || a.name == "Document") ? function(e, t, n, r) {
		let i = [], a = 0;
		for (let r of SP(e.doc, n, t)) i.push({
			label: "<" + r,
			type: "type"
		});
		for (let t of CP(e.doc, n)) i.push({
			label: "</" + t + ">",
			type: "type",
			boost: 99 - a++
		});
		return {
			from: r,
			to: r,
			options: i,
			validFor: /^<\/?[:\-\.\w\u00b7-\uffff]*$/
		};
	}(n, e, i, r) : null;
}
var tF = /*@__PURE__*/ EN.parser.configure({ top: "SingleExpression" }), nF = [
	{
		tag: "script",
		attrs: (e) => e.type == "text/typescript" || e.lang == "ts",
		parser: tP.parser
	},
	{
		tag: "script",
		attrs: (e) => e.type == "text/babel" || e.type == "text/jsx",
		parser: nP.parser
	},
	{
		tag: "script",
		attrs: (e) => e.type == "text/typescript-jsx",
		parser: rP.parser
	},
	{
		tag: "script",
		attrs(e) {
			return /^(importmap|speculationrules|application\/(.+\+)?json)$/i.test(e.type);
		},
		parser: tF
	},
	{
		tag: "script",
		attrs(e) {
			return !e.type || /^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i.test(e.type);
		},
		parser: EN.parser
	},
	{
		tag: "style",
		attrs(e) {
			return (!e.lang || e.lang == "css") && (!e.type || /^(text\/)?(x-)?(stylesheet|css)$/i.test(e.type));
		},
		parser: ak.parser
	}
], rF = /*@__PURE__*/ [{
	name: "style",
	parser: /*@__PURE__*/ ak.parser.configure({ top: "Styles" })
}].concat(/*@__PURE__*/ vP.map((e) => ({
	name: e,
	parser: EN.parser
}))), iF = /*@__PURE__*/ p5.define({
	name: "html",
	parser: /*@__PURE__*/ sj.configure({ props: [
		/*@__PURE__*/ a7.add({
			Element(e) {
				let t = /^(\s*)(<\/)?/.exec(e.textAfter);
				return e.node.to <= e.pos + t[0].length ? e.continue() : e.lineIndent(e.node.from) + (t[2] ? 0 : e.unit);
			},
			"OpenTag CloseTag SelfClosingTag"(e) {
				return e.column(e.node.from) + e.unit;
			},
			Document(e) {
				if (e.pos + /\s*/.exec(e.textAfter)[0].length < e.node.to) return e.continue();
				let t = null, n;
				for (let n = e.node;;) {
					let e = n.lastChild;
					if (!e || e.name != "Element" || e.to != n.to) break;
					t = n = e;
				}
				return t && !((n = t.lastChild) && (n.name == "CloseTag" || n.name == "SelfClosingTag")) ? e.lineIndent(t.from) + e.unit : null;
			}
		}),
		/*@__PURE__*/ h7.add({ Element(e) {
			let t = e.firstChild, n = e.lastChild;
			return !t || t.name != "OpenTag" ? null : {
				from: t.to,
				to: n.name == "CloseTag" ? n.from : e.to
			};
		} }),
		/*@__PURE__*/ e9.add({ "OpenTag CloseTag": (e) => e.getChild("TagName") })
	] }),
	languageData: {
		commentTokens: { block: {
			open: "<!--",
			close: "-->"
		} },
		indentOnInput: /^\s*<\/\w+\W$/,
		wordChars: "-_"
	}
}), aF = /*@__PURE__*/ iF.configure({ wrap: /*@__PURE__*/ dj(nF, rF) });
function oF(e = {}) {
	let t = "", n;
	return e.matchClosingTags === !1 && (t = "noMatch"), e.selfClosingTags === !0 && (t = (t ? t + " " : "") + "selfClosing"), (e.nestedLanguages && e.nestedLanguages.length || e.nestedAttributes && e.nestedAttributes.length) && (n = dj((e.nestedLanguages || []).concat(nF), (e.nestedAttributes || []).concat(rF))), new w5(n ? iF.configure({
		wrap: n,
		dialect: t
	}) : t ? aF.configure({ dialect: t }) : aF, [
		aF.data.of({ autocomplete: function(e) {
			let { extraTags: t, extraGlobalAttributes: n } = e, r = n || t ? new yP(t, n) : yP.default;
			return (e) => eF(r, e);
		}(e) }),
		e.autoCloseTags === !1 ? [] : cF,
		sP().support,
		ok().support
	]);
}
var sF = /*@__PURE__*/ new Set(/*@__PURE__*/ "area base br col command embed frame hr img input keygen link meta param source track wbr menuitem".split(" ")), cF = /*@__PURE__*/ W.inputHandler.of((e, t, n, r, i) => {
	if (e.composing || e.state.readOnly || t != n || r != ">" && r != "/" || !aF.isActiveAt(e.state, t, -1)) return !1;
	let a = i(), { state: o } = a, s = o.changeByRange((e) => {
		let t = o.doc.sliceString(e.from - 1, e.to) == r, { head: n } = e, i = m5(o).resolveInner(n, -1), a;
		if (t && r == ">" && i.name == "EndTag") {
			let t = i.parent;
			if ((a = bP(o.doc, t.parent, n)) && !sF.has(a) && !function(e, t, n) {
				for (;;) {
					if (t.lastChild?.name != "CloseTag") return !1;
					let r = t.parent;
					if (!r || bP(e, r) != n) return !0;
					t = r;
				}
			}(o.doc, t.parent, a)) return {
				range: e,
				changes: {
					from: n,
					to: n + +(o.doc.sliceString(n, n + 1) === ">"),
					insert: `</${a}>`
				}
			};
		} else if (t && r == "/" && i.name == "IncompleteCloseTag") {
			let e = i.parent;
			if (i.from == n - 2 && e.lastChild?.name != "CloseTag" && (a = bP(o.doc, e, n)) && !sF.has(a)) {
				let e = n + +(o.doc.sliceString(n, n + 1) === ">"), t = `${a}>`;
				return {
					range: B.cursor(n + t.length, -1),
					changes: {
						from: n,
						to: e,
						insert: t
					}
				};
			}
		}
		return { range: e };
	});
	return !s.changes.empty && (e.dispatch([a, o.update(s, {
		userEvent: "input.complete",
		scrollIntoView: !0
	})]), !0);
}), 
// node_modules/@lezer/json/dist/index.js
lF = px({
	String: Y.string,
	Number: Y.number,
	"True False": Y.bool,
	PropertyName: Y.propertyName,
	Null: Y.null,
	", :": Y.separator,
	"[ ]": Y.squareBracket,
	"{ }": Y.brace
}), uF = dD.deserialize({
	version: 14,
	states: "$bOVQPOOOOQO'#Cb'#CbOnQPO'#CeOvQPO'#ClOOQO'#Cr'#CrQOQPOOOOQO'#Cg'#CgO}QPO'#CfO!SQPO'#CtOOQO,59P,59PO![QPO,59PO!aQPO'#CuOOQO,59W,59WO!iQPO,59WOVQPO,59QOqQPO'#CmO!nQPO,59`OOQO1G.k1G.kOVQPO'#CnO!vQPO,59aOOQO1G.r1G.rOOQO1G.l1G.lOOQO,59X,59XOOQO-E6k-E6kOOQO,59Y,59YOOQO-E6l-E6l",
	stateData: "#O~OeOS~OQSORSOSSOTSOWQO_ROgPO~OVXOgUO~O^[O~PVO[^O~O]_OVhX~OVaO~O]bO^iX~O^dO~O]_OVha~O]bO^ia~O",
	goto: "!kjPPPPPPkPPkqwPPPPk{!RPPP!XP!e!hXSOR^bQWQRf_TVQ_Q`WRg`QcZRicQTOQZRQe^RhbRYQR]R",
	nodeNames: "⚠ JsonText True False Null Number String } { Object Property PropertyName : , ] [ Array",
	maxTerm: 25,
	nodeProps: [
		[
			"isolate",
			-2,
			6,
			11,
			""
		],
		[
			"openedBy",
			7,
			"{",
			14,
			"["
		],
		[
			"closedBy",
			8,
			"}",
			15,
			"]"
		]
	],
	propSources: [lF],
	skippedNodes: [0],
	repeatNodeCount: 2,
	tokenData: "(|~RaXY!WYZ!W]^!Wpq!Wrs!]|}$u}!O$z!Q!R%T!R![&c![!]&t!}#O&y#P#Q'O#Y#Z'T#b#c'r#h#i(Z#o#p(r#q#r(w~!]Oe~~!`Wpq!]qr!]rs!xs#O!]#O#P!}#P;'S!];'S;=`$o<%lO!]~!}Og~~#QXrs!]!P!Q!]#O#P!]#U#V!]#Y#Z!]#b#c!]#f#g!]#h#i!]#i#j#m~#pR!Q![#y!c!i#y#T#Z#y~#|R!Q![$V!c!i$V#T#Z$V~$YR!Q![$c!c!i$c#T#Z$c~$fR!Q![!]!c!i!]#T#Z!]~$rP;=`<%l!]~$zO]~~$}Q!Q!R%T!R![&c~%YRT~!O!P%c!g!h%w#X#Y%w~%fP!Q![%i~%nRT~!Q![%i!g!h%w#X#Y%w~%zR{|&T}!O&T!Q![&Z~&WP!Q![&Z~&`PT~!Q![&Z~&hST~!O!P%c!Q![&c!g!h%w#X#Y%w~&yO[~~'OO_~~'TO^~~'WP#T#U'Z~'^P#`#a'a~'dP#g#h'g~'jP#X#Y'm~'rOR~~'uP#i#j'x~'{P#`#a(O~(RP#`#a(U~(ZOS~~(^P#f#g(a~(dP#i#j(g~(jP#X#Y(m~(rOQ~~(wOW~~(|OV~",
	tokenizers: [0],
	topRules: { JsonText: [0, 1] },
	tokenPrec: 0
}), 
// node_modules/@codemirror/lang-json/dist/index.js
dF = /*@__PURE__*/ p5.define({
	name: "json",
	parser: /*@__PURE__*/ uF.configure({ props: [/*@__PURE__*/ a7.add({
		Object: /*@__PURE__*/ p7({ except: /^\s*\}/ }),
		Array: /*@__PURE__*/ p7({ except: /^\s*\]/ })
	}), /*@__PURE__*/ h7.add({ "Object Array": g7 })] }),
	languageData: {
		closeBrackets: { brackets: [
			"[",
			"{",
			"\""
		] },
		indentOnInput: /^\s*[\}\]]$/
	}
});
function fF() {
	return new w5(dF);
}
// node_modules/@lezer/markdown/dist/index.js
var pF = class e {
	static create(t, n, r, i, a) {
		let o = i + (i << 8) + t + (n << 4) | 0;
		return new e(t, n, r, o, a, [], []);
	}
	constructor(e, t, n, r, i, a, o) {
		this.type = e, this.value = t, this.from = n, this.hash = r, this.end = i, this.children = a, this.positions = o, this.blank = !1, this.hashProp = [[G.contextHash, r]];
	}
	addChild(e, t) {
		e.prop(G.contextHash) != this.hash && (e = new q(e.type, e.children, e.positions, e.length, this.hashProp)), this.children.push(e), this.positions.push(t);
	}
	toTree(e, t = this.end) {
		let n = this.children.length - 1;
		return n >= 0 && (t = Math.max(t, this.positions[n] + this.children[n].length + this.from)), new q(e.types[this.type], this.children, this.positions, t - this.from).balance({ makeTree: (e, t, n) => new q(xb.none, e, t, n, this.hashProp) });
	}
}, Z;
{
	let e = Z ||= {};
	e[e.Document = 1] = "Document", e[e.CodeBlock = 2] = "CodeBlock", e[e.FencedCode = 3] = "FencedCode", e[e.Blockquote = 4] = "Blockquote", e[e.HorizontalRule = 5] = "HorizontalRule", e[e.BulletList = 6] = "BulletList", e[e.OrderedList = 7] = "OrderedList", e[e.ListItem = 8] = "ListItem", e[e.ATXHeading1 = 9] = "ATXHeading1", e[e.ATXHeading2 = 10] = "ATXHeading2", e[e.ATXHeading3 = 11] = "ATXHeading3", e[e.ATXHeading4 = 12] = "ATXHeading4", e[e.ATXHeading5 = 13] = "ATXHeading5", e[e.ATXHeading6 = 14] = "ATXHeading6", e[e.SetextHeading1 = 15] = "SetextHeading1", e[e.SetextHeading2 = 16] = "SetextHeading2", e[e.HTMLBlock = 17] = "HTMLBlock", e[e.LinkReference = 18] = "LinkReference", e[e.Paragraph = 19] = "Paragraph", e[e.CommentBlock = 20] = "CommentBlock", e[e.ProcessingInstructionBlock = 21] = "ProcessingInstructionBlock", e[e.Escape = 22] = "Escape", e[e.Entity = 23] = "Entity", e[e.HardBreak = 24] = "HardBreak", e[e.Emphasis = 25] = "Emphasis", e[e.StrongEmphasis = 26] = "StrongEmphasis", e[e.Link = 27] = "Link", e[e.Image = 28] = "Image", e[e.InlineCode = 29] = "InlineCode", e[e.HTMLTag = 30] = "HTMLTag", e[e.Comment = 31] = "Comment", e[e.ProcessingInstruction = 32] = "ProcessingInstruction", e[e.Autolink = 33] = "Autolink", e[e.HeaderMark = 34] = "HeaderMark", e[e.QuoteMark = 35] = "QuoteMark", e[e.ListMark = 36] = "ListMark", e[e.LinkMark = 37] = "LinkMark", e[e.EmphasisMark = 38] = "EmphasisMark", e[e.CodeMark = 39] = "CodeMark", e[e.CodeText = 40] = "CodeText", e[e.CodeInfo = 41] = "CodeInfo", e[e.LinkTitle = 42] = "LinkTitle", e[e.LinkLabel = 43] = "LinkLabel", e[e.URL = 44] = "URL";
}
var mF = class {
	constructor(e, t) {
		this.start = e, this.content = t, this.marks = [], this.parsers = [];
	}
}, hF = class {
	constructor() {
		this.text = "", this.baseIndent = 0, this.basePos = 0, this.depth = 0, this.markers = [], this.pos = 0, this.indent = 0, this.next = -1;
	}
	forward() {
		this.basePos > this.pos && this.forwardInner();
	}
	forwardInner() {
		let e = this.skipSpace(this.basePos);
		this.indent = this.countIndent(e, this.pos, this.indent), this.pos = e, this.next = e == this.text.length ? -1 : this.text.charCodeAt(e);
	}
	skipSpace(e) {
		return yF(this.text, e);
	}
	reset(e) {
		for (this.text = e, this.baseIndent = this.basePos = this.pos = this.indent = 0, this.forwardInner(), this.depth = 1; this.markers.length;) this.markers.pop();
	}
	moveBase(e) {
		this.basePos = e, this.baseIndent = this.countIndent(e, this.pos, this.indent);
	}
	moveBaseColumn(e) {
		this.baseIndent = e, this.basePos = this.findColumn(e);
	}
	addMarker(e) {
		this.markers.push(e);
	}
	countIndent(e, t = 0, n = 0) {
		for (let r = t; r < e; r++) n += this.text.charCodeAt(r) == 9 ? 4 - n % 4 : 1;
		return n;
	}
	findColumn(e) {
		let t = 0;
		for (let n = 0; t < this.text.length && n < e; t++) n += this.text.charCodeAt(t) == 9 ? 4 - n % 4 : 1;
		return t;
	}
	scrub() {
		if (!this.baseIndent) return this.text;
		let e = "";
		for (let t = 0; t < this.basePos; t++) e += " ";
		return e + this.text.slice(this.basePos);
	}
};
function gF(e, t, n) {
	if (n.pos == n.text.length || e != t.block && n.indent >= t.stack[n.depth + 1].value + n.baseIndent) return !0;
	if (n.indent >= n.baseIndent + 4) return !1;
	let r = (e.type == Z.OrderedList ? EF : TF)(n, t, !1);
	return r > 0 && (e.type != Z.BulletList || CF(n, t, !1) < 0) && n.text.charCodeAt(n.pos + r - 1) == e.value;
}
var _F = {
	[Z.Blockquote](e, t, n) {
		return n.next == 62 && (n.markers.push(Q(Z.QuoteMark, t.lineStart + n.pos, t.lineStart + n.pos + 1)), n.moveBase(n.pos + (vF(n.text.charCodeAt(n.pos + 1)) ? 2 : 1)), e.end = t.lineStart + n.text.length, !0);
	},
	[Z.ListItem](e, t, n) {
		if (n.next < 0) {
			if (e.blank) return !1;
		} else {
			if (n.indent < n.baseIndent + e.value) return !1;
			e.blank = !1;
		}
		return n.moveBaseColumn(n.baseIndent + e.value), !0;
	},
	[Z.OrderedList]: gF,
	[Z.BulletList]: gF,
	[Z.Document]() {
		return !0;
	}
};
function vF(e) {
	return e == 32 || e == 9 || e == 10 || e == 13;
}
function yF(e, t = 0) {
	for (; t < e.length && vF(e.charCodeAt(t));) t++;
	return t;
}
function bF(e, t, n) {
	for (; t > n && vF(e.charCodeAt(t - 1));) t--;
	return t;
}
function xF(e) {
	if (e.next != 96 && e.next != 126) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == e.next;) t++;
	if (t < e.pos + 3) return -1;
	if (e.next == 96) {
		for (let n = t; n < e.text.length; n++) if (e.text.charCodeAt(n) == 96) return -1;
	}
	return t;
}
function SF(e) {
	return e.next == 62 ? e.text.charCodeAt(e.pos + 1) == 32 ? 2 : 1 : -1;
}
function CF(e, t, n) {
	if (e.next != 42 && e.next != 45 && e.next != 95) return -1;
	let r = 1;
	for (let t = e.pos + 1; t < e.text.length; t++) {
		let n = e.text.charCodeAt(t);
		if (n == e.next) r++;
		else if (!vF(n)) return -1;
	}
	return n && e.next == 45 && tI(e) > -1 && e.depth == t.stack.length && t.parser.leafBlockParsers.indexOf(pI.SetextHeading) > -1 || r < 3 ? -1 : 1;
}
function wF(e, t) {
	for (let n = e.stack.length - 1; n >= 0; n--) if (e.stack[n].type == t) return !0;
	return !1;
}
function TF(e, t, n) {
	return (e.next == 45 || e.next == 43 || e.next == 42) && (e.pos == e.text.length - 1 || vF(e.text.charCodeAt(e.pos + 1))) && (!n || wF(t, Z.BulletList) || e.skipSpace(e.pos + 2) < e.text.length) ? 1 : -1;
}
function EF(e, t, n) {
	let r = e.pos, i = e.next;
	for (; i >= 48 && i <= 57;) {
		if (++r == e.text.length) return -1;
		i = e.text.charCodeAt(r);
	}
	return r == e.pos || r > e.pos + 9 || i != 46 && i != 41 || r < e.text.length - 1 && !vF(e.text.charCodeAt(r + 1)) || n && !wF(t, Z.OrderedList) && (e.skipSpace(r + 1) == e.text.length || r > e.pos + 1 || e.next != 49) ? -1 : r + 1 - e.pos;
}
function eI(e) {
	if (e.next != 35) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == 35;) t++;
	if (t < e.text.length && !vF(e.text.charCodeAt(t))) return -1;
	let n = t - e.pos;
	return n > 6 ? -1 : n;
}
function tI(e) {
	if (e.next != 45 && e.next != 61 || e.indent >= e.baseIndent + 4) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == e.next;) t++;
	let n = t;
	for (; t < e.text.length && vF(e.text.charCodeAt(t));) t++;
	return t == e.text.length ? n : -1;
}
var nI = /^[ \t]*$/, rI = /-->/, iI = /\?>/, aI = [
	[/^<(?:script|pre|style|textarea)(?:\s|>|$)/i, /<\/(?:script|pre|style|textarea)>/i],
	[/^\s*<!--/, rI],
	[/^\s*<\?/, iI],
	[/^\s*<![A-Z]/, />/],
	[/^\s*<!\[CDATA\[/, /\]\]>/],
	[/^\s*<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:\s|\/?>|$)/i, nI],
	[/^\s*(?:<\/[a-z][\w-]*\s*>|<[a-z][\w-]*(\s+[a-z:_][\w-.]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*>)\s*$/i, nI]
];
function oI(e, t, n) {
	if (e.next != 60) return -1;
	let r = e.text.slice(e.pos);
	for (let e = 0, t = aI.length - +!!n; e < t; e++) if (aI[e][0].test(r)) return e;
	return -1;
}
function sI(e, t) {
	let n = e.countIndent(t, e.pos, e.indent), r = e.skipSpace(t), i = e.countIndent(r, t, n);
	return i >= n + 5 || r == e.text.length ? n + 1 : i;
}
function cI(e, t, n) {
	let r = e.length - 1;
	r >= 0 && e[r].to == t && e[r].type == Z.CodeText ? e[r].to = n : e.push(Q(Z.CodeText, t, n));
}
var lI = {
	LinkReference: void 0,
	IndentedCode(e, t) {
		let n = t.baseIndent + 4;
		if (t.indent < n) return !1;
		let r = t.findColumn(n), i = e.lineStart + r, a = e.lineStart + t.text.length, o = [], s = [];
		for (cI(o, i, a); e.nextLine() && t.depth >= e.stack.length;) if (t.pos == t.text.length) {
			cI(s, e.lineStart - 1, e.lineStart);
			for (let e of t.markers) s.push(e);
		} else if (t.indent < n) break;
		else {
			if (s.length) {
				for (let e of s) e.type == Z.CodeText ? cI(o, e.from, e.to) : o.push(e);
				s = [];
			}
			cI(o, e.lineStart - 1, e.lineStart);
			for (let e of t.markers) o.push(e);
			a = e.lineStart + t.text.length;
			let n = e.lineStart + t.findColumn(t.baseIndent + 4);
			n < a && cI(o, n, a);
		}
		return s.length && (s = s.filter((e) => e.type != Z.CodeText)).length && (t.markers = s.concat(t.markers)), e.addNode(e.buffer.writeElements(o, -i).finish(Z.CodeBlock, a - i), i), !0;
	},
	FencedCode(e, t) {
		let n = xF(t);
		if (n < 0) return !1;
		let r = e.lineStart + t.pos, i = t.next, a = n - t.pos, o = t.skipSpace(n), s = bF(t.text, t.text.length, o), c = [Q(Z.CodeMark, r, r + a)];
		o < s && c.push(Q(Z.CodeInfo, e.lineStart + o, e.lineStart + s));
		for (let n = !0, r = !0, o = !1; e.nextLine() && t.depth >= e.stack.length; n = !1) {
			let s = t.pos;
			if (t.indent - t.baseIndent < 4) for (; s < t.text.length && t.text.charCodeAt(s) == i;) s++;
			if (s - t.pos >= a && t.skipSpace(s) == t.text.length) {
				for (let e of t.markers) c.push(e);
				r && o && cI(c, e.lineStart - 1, e.lineStart), c.push(Q(Z.CodeMark, e.lineStart + t.pos, e.lineStart + s)), e.nextLine();
				break;
			}
			{
				o = !0, n || (cI(c, e.lineStart - 1, e.lineStart), r = !1);
				for (let e of t.markers) c.push(e);
				let i = e.lineStart + t.basePos, a = e.lineStart + t.text.length;
				i < a && (cI(c, i, a), r = !1);
			}
		}
		return e.addNode(e.buffer.writeElements(c, -r).finish(Z.FencedCode, e.prevLineEnd() - r), r), !0;
	},
	Blockquote(e, t) {
		let n = SF(t);
		return n < 0 ? !1 : (e.startContext(Z.Blockquote, t.pos), e.addNode(Z.QuoteMark, e.lineStart + t.pos, e.lineStart + t.pos + 1), t.moveBase(t.pos + n), null);
	},
	HorizontalRule(e, t) {
		if (CF(t, e, !1) < 0) return !1;
		let n = e.lineStart + t.pos;
		return e.nextLine(), e.addNode(Z.HorizontalRule, n), !0;
	},
	BulletList(e, t) {
		let n = TF(t, e, !1);
		if (n < 0) return !1;
		e.block.type != Z.BulletList && e.startContext(Z.BulletList, t.basePos, t.next);
		let r = sI(t, t.pos + 1);
		return e.startContext(Z.ListItem, t.basePos, r - t.baseIndent), e.addNode(Z.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n), t.moveBaseColumn(r), e.block.blank = t.basePos == t.text.length, null;
	},
	OrderedList(e, t) {
		let n = EF(t, e, !1);
		if (n < 0) return !1;
		e.block.type != Z.OrderedList && e.startContext(Z.OrderedList, t.basePos, t.text.charCodeAt(t.pos + n - 1));
		let r = sI(t, t.pos + n);
		return e.startContext(Z.ListItem, t.basePos, r - t.baseIndent), e.addNode(Z.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n), t.moveBaseColumn(r), e.block.blank = t.basePos == t.text.length, null;
	},
	ATXHeading(e, t) {
		let n = eI(t);
		if (n < 0) return !1;
		let r = t.pos, i = e.lineStart + r, a = bF(t.text, t.text.length, r), o = a;
		for (; o > r && t.text.charCodeAt(o - 1) == t.next;) o--;
		o != a && o != r && vF(t.text.charCodeAt(o - 1)) || (o = t.text.length);
		let s = e.buffer.write(Z.HeaderMark, 0, n).writeElements(e.parser.parseInline(t.text.slice(r + n + 1, o), i + n + 1), -i);
		o < t.text.length && s.write(Z.HeaderMark, o - r, a - r);
		let c = s.finish(Z.ATXHeading1 - 1 + n, t.text.length - r);
		return e.nextLine(), e.addNode(c, i), !0;
	},
	HTMLBlock(e, t) {
		let n = oI(t, e, !1);
		if (n < 0) return !1;
		let r = e.lineStart + t.pos, i = aI[n][1], a = [], o = i != nI;
		for (; !i.test(t.text) && e.nextLine();) {
			if (t.depth < e.stack.length) {
				o = !1;
				break;
			}
			for (let e of t.markers) a.push(e);
		}
		o && e.nextLine();
		let s = i == rI ? Z.CommentBlock : i == iI ? Z.ProcessingInstructionBlock : Z.HTMLBlock, c = e.prevLineEnd();
		return e.addNode(e.buffer.writeElements(a, -r).finish(s, c - r), r), !0;
	},
	SetextHeading: void 0
}, uI = class {
	constructor(e) {
		this.stage = 0, this.elts = [], this.pos = 0, this.start = e.start, this.advance(e.content);
	}
	nextLine(e, t, n) {
		if (this.stage == -1) return !1;
		let r = n.content + "\n" + t.scrub(), i = this.advance(r);
		return i > -1 && i < r.length && this.complete(e, n, i);
	}
	finish(e, t) {
		return (this.stage == 2 || this.stage == 3) && yF(t.content, this.pos) == t.content.length && this.complete(e, t, t.content.length);
	}
	complete(e, t, n) {
		return e.addLeafElement(t, Q(Z.LinkReference, this.start, this.start + n, this.elts)), !0;
	}
	nextStage(e) {
		return e ? (this.pos = e.to - this.start, this.elts.push(e), this.stage++, !0) : (e === !1 && (this.stage = -1), !1);
	}
	advance(e) {
		for (;;) if (this.stage == -1) return -1;
		else if (this.stage == 0) {
			if (!this.nextStage(dL(e, this.pos, this.start, !0))) return -1;
			if (e.charCodeAt(this.pos) != 58) return this.stage = -1;
			this.elts.push(Q(Z.LinkMark, this.pos + this.start, this.pos + this.start + 1)), this.pos++;
		} else if (this.stage == 1) {
			if (!this.nextStage(lL(e, yF(e, this.pos), this.start))) return -1;
		} else if (this.stage == 2) {
			let t = yF(e, this.pos), n = 0;
			if (t > this.pos) {
				let r = uL(e, t, this.start);
				if (r) {
					let t = dI(e, r.to - this.start);
					t > 0 && (this.nextStage(r), n = t);
				}
			}
			return (n ||= dI(e, this.pos)) > 0 && n < e.length ? n : -1;
		} else return dI(e, this.pos);
	}
};
function dI(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n == 10) break;
		if (!vF(n)) return -1;
	}
	return t;
}
var fI = class {
	nextLine(e, t, n) {
		let r = t.depth < e.stack.length ? -1 : tI(t), i = t.next;
		if (r < 0) return !1;
		let a = Q(Z.HeaderMark, e.lineStart + t.pos, e.lineStart + r);
		for (let e of t.markers) n.marks.push(e);
		return e.nextLine(), e.addLeafElement(n, Q(i == 61 ? Z.SetextHeading1 : Z.SetextHeading2, n.start, e.prevLineEnd(), [...e.parser.parseInline(n.content, n.start), a])), !0;
	}
	finish() {
		return !1;
	}
}, pI = {
	LinkReference(e, t) {
		return t.content.charCodeAt(0) == 91 ? new uI(t) : null;
	},
	SetextHeading() {
		return new fI();
	}
}, mI = [
	(e, t) => eI(t) >= 0,
	(e, t) => xF(t) >= 0,
	(e, t) => SF(t) >= 0,
	(e, t) => TF(t, e, !0) >= 0,
	(e, t) => EF(t, e, !0) >= 0,
	(e, t) => CF(t, e, !0) >= 0,
	(e, t) => oI(t, e, !0) >= 0
], hI = {
	text: "",
	end: 0
}, gI = class {
	constructor(e, t, n, r) {
		this.parser = e, this.input = t, this.ranges = r, this.line = new hF(), this.atEnd = !1, this.reusePlaceholders = /* @__PURE__ */ new Map(), this.stoppedAt = null, this.rangeI = 0, this.to = r[r.length - 1].to, this.lineStart = this.absoluteLineStart = this.absoluteLineEnd = r[0].from, this.block = pF.create(Z.Document, 0, this.lineStart, 0, 0), this.stack = [this.block], this.fragments = n.length ? new hL(n, t) : null, this.readLine();
	}
	get parsedPos() {
		return this.absoluteLineStart;
	}
	advance() {
		if (this.stoppedAt != null && this.absoluteLineStart > this.stoppedAt) return this.finish();
		let { line: e } = this;
		for (;;) {
			for (let t = 0;;) {
				let n = e.depth < this.stack.length ? this.stack[this.stack.length - 1] : null;
				for (; t < e.markers.length && (!n || e.markers[t].from < n.end);) {
					let n = e.markers[t++];
					this.addNode(n.type, n.from, n.to);
				}
				if (!n) break;
				this.finishContext();
			}
			if (e.pos < e.text.length) break;
			if (!this.nextLine()) return this.finish();
		}
		if (this.fragments && this.reuseFragment(e.basePos)) return null;
		e: for (;;) {
			for (let t of this.parser.blockParsers) if (t) {
				let n = t(this, e);
				if (n != 0) {
					if (n == 1) return null;
					e.forward();
					continue e;
				}
			}
			break;
		}
		if (e.pos == e.text.length) return this.nextLine() ? null : this.finish();
		let t = new mF(this.lineStart + e.pos, e.text.slice(e.pos));
		for (let e of this.parser.leafBlockParsers) if (e) {
			let n = e(this, t);
			n && t.parsers.push(n);
		}
		e: for (; this.nextLine() && e.pos != e.text.length;) {
			if (e.indent < e.baseIndent + 4) {
				for (let n of this.parser.endLeafBlock) if (n(this, e, t)) break e;
			}
			for (let n of t.parsers) if (n.nextLine(this, e, t)) return null;
			t.content += "\n" + e.scrub();
			for (let n of e.markers) t.marks.push(n);
		}
		return this.finishLeaf(t), null;
	}
	stopAt(e) {
		if (this.stoppedAt != null && this.stoppedAt < e) throw RangeError("Can't move stoppedAt forward");
		this.stoppedAt = e;
	}
	reuseFragment(e) {
		if (!this.fragments.moveTo(this.absoluteLineStart + e, this.absoluteLineStart) || !this.fragments.matches(this.block.hash)) return !1;
		let t = this.fragments.takeNodes(this);
		return t ? (this.absoluteLineStart += t, this.lineStart = _L(this.absoluteLineStart, this.ranges), this.moveRangeI(), this.absoluteLineStart < this.to ? (this.lineStart++, this.absoluteLineStart++) : this.atEnd = !0, this.readLine(), !0) : !1;
	}
	get depth() {
		return this.stack.length;
	}
	parentType(e = this.depth - 1) {
		return this.parser.nodeSet.types[this.stack[e].type];
	}
	nextLine() {
		return this.lineStart += this.line.text.length, this.absoluteLineEnd >= this.to ? (this.absoluteLineStart = this.absoluteLineEnd, this.atEnd = !0, this.readLine(), !1) : (this.lineStart++, this.absoluteLineStart = this.absoluteLineEnd + 1, this.moveRangeI(), this.readLine(), !0);
	}
	peekLine() {
		return this.scanLine(this.absoluteLineEnd + 1).text;
	}
	moveRangeI() {
		for (; this.rangeI < this.ranges.length - 1 && this.absoluteLineStart >= this.ranges[this.rangeI].to;) this.rangeI++, this.absoluteLineStart = Math.max(this.absoluteLineStart, this.ranges[this.rangeI].from);
	}
	scanLine(e) {
		let t = hI;
		if (t.end = e, e >= this.to) t.text = "";
		else if (t.text = this.lineChunkAt(e), t.end += t.text.length, this.ranges.length > 1) {
			let e = this.absoluteLineStart, n = this.rangeI;
			for (; this.ranges[n].to < t.end;) {
				n++;
				let r = this.ranges[n].from, i = this.lineChunkAt(r);
				t.end = r + i.length, t.text = t.text.slice(0, this.ranges[n - 1].to - e) + i, e = t.end - t.text.length;
			}
		}
		return t;
	}
	readLine() {
		let { line: e } = this, { text: t, end: n } = this.scanLine(this.absoluteLineStart);
		for (this.absoluteLineEnd = n, e.reset(t); e.depth < this.stack.length; e.depth++) {
			let t = this.stack[e.depth], n = this.parser.skipContextMarkup[t.type];
			if (!n) throw Error("Unhandled block context " + Z[t.type]);
			let r = this.line.markers.length;
			if (!n(t, this, e)) {
				this.line.markers.length > r && (t.end = this.line.markers[this.line.markers.length - 1].to), e.forward();
				break;
			}
			e.forward();
		}
	}
	lineChunkAt(e) {
		let t = this.input.chunk(e), n;
		if (this.input.lineChunks) n = t == "\n" ? "" : t;
		else {
			let e = t.indexOf("\n");
			n = e < 0 ? t : t.slice(0, e);
		}
		return e + n.length > this.to ? n.slice(0, this.to - e) : n;
	}
	prevLineEnd() {
		return this.atEnd ? this.lineStart : this.lineStart - 1;
	}
	startContext(e, t, n = 0) {
		this.block = pF.create(e, n, this.lineStart + t, this.block.hash, this.lineStart + this.line.text.length), this.stack.push(this.block);
	}
	startComposite(e, t, n = 0) {
		this.startContext(this.parser.getNodeType(e), t, n);
	}
	addNode(e, t, n) {
		typeof e == "number" && (e = new q(this.parser.nodeSet.types[e], CI, CI, (n ?? this.prevLineEnd()) - t)), this.block.addChild(e, t - this.block.from);
	}
	addElement(e) {
		this.block.addChild(e.toTree(this.parser.nodeSet), e.from - this.block.from);
	}
	addLeafElement(e, t) {
		this.addNode(this.buffer.writeElements(pL(t.children, e.marks), -t.from).finish(t.type, t.to - t.from), t.from);
	}
	finishContext() {
		let e = this.stack.pop(), t = this.stack[this.stack.length - 1];
		t.addChild(e.toTree(this.parser.nodeSet), e.from - t.from), this.block = t;
	}
	finish() {
		for (; this.stack.length > 1;) this.finishContext();
		return this.addGaps(this.block.toTree(this.parser.nodeSet, this.lineStart));
	}
	addGaps(e) {
		return this.ranges.length > 1 ? _I(this.ranges, 0, e.topNode, this.ranges[0].from, this.reusePlaceholders) : e;
	}
	finishLeaf(e) {
		for (let t of e.parsers) if (t.finish(this, e)) return;
		let t = pL(this.parser.parseInline(e.content, e.start), e.marks);
		this.addNode(this.buffer.writeElements(t, -e.start).finish(Z.Paragraph, e.content.length), e.start);
	}
	elt(e, t, n, r) {
		return typeof e == "string" ? Q(this.parser.getNodeType(e), t, n, r) : new EI(e, t);
	}
	get buffer() {
		return new wI(this.parser.nodeSet);
	}
};
function _I(e, t, n, r, i) {
	let a = e[t].to, o = [], s = [], c = n.from + r;
	function l(n, i) {
		for (; i ? n >= a : n > a;) {
			let i = e[t + 1].from - a;
			r += i, n += i, t++, a = e[t].to;
		}
	}
	for (let u = n.firstChild; u; u = u.nextSibling) {
		l(u.from + r, !0);
		let n = u.from + r, d, f = i.get(u.tree);
		f ? d = f : u.to + r > a ? (d = _I(e, t, u, r, i), l(u.to + r, !1)) : d = u.toTree(), o.push(d), s.push(n - c);
	}
	return l(n.to + r, !1), new q(n.type, o, s, n.to + r - c, n.tree ? n.tree.propValues : void 0);
}
var vI = class e extends v8 {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(), this.nodeSet = e, this.blockParsers = t, this.leafBlockParsers = n, this.blockNames = r, this.endLeafBlock = i, this.skipContextMarkup = a, this.inlineParsers = o, this.inlineNames = s, this.wrappers = c, this.nodeTypes = Object.create(null);
		for (let t of e.types) this.nodeTypes[t.name] = t.id;
	}
	createParse(e, t, n) {
		let r = new gI(this, e, t, n);
		for (let i of this.wrappers) r = i(r, e, t, n);
		return r;
	}
	configure(t) {
		let n = bI(t);
		if (!n) return this;
		let { nodeSet: r, skipContextMarkup: i } = this, a = this.blockParsers.slice(), o = this.leafBlockParsers.slice(), s = this.blockNames.slice(), c = this.inlineParsers.slice(), l = this.inlineNames.slice(), u = this.endLeafBlock.slice(), d = this.wrappers;
		if (yI(n.defineNodes)) {
			i = Object.assign({}, i);
			let e = r.types.slice(), t;
			for (let r of n.defineNodes) {
				let { name: n, block: a, composite: o, style: s } = typeof r == "string" ? { name: r } : r;
				if (e.some((e) => e.name == n)) continue;
				o && (i[e.length] = (e, t, n) => o(t, n, e.value));
				let c = e.length, l = o ? ["Block", "BlockContext"] : a ? c >= Z.ATXHeading1 && c <= Z.SetextHeading2 ? [
					"Block",
					"LeafBlock",
					"Heading"
				] : ["Block", "LeafBlock"] : void 0;
				e.push(xb.define({
					id: c,
					name: n,
					props: l && [[G.group, l]]
				})), s && (t ||= {}, Array.isArray(s) || s instanceof ux ? t[n] = s : Object.assign(t, s));
			}
			r = new Sb(e), t && (r = r.extend(px(t)));
		}
		if (yI(n.props) && (r = r.extend(...n.props)), yI(n.remove)) for (let e of n.remove) {
			let t = this.blockNames.indexOf(e), n = this.inlineNames.indexOf(e);
			t > -1 && (a[t] = o[t] = void 0), n > -1 && (c[n] = void 0);
		}
		if (yI(n.parseBlock)) for (let e of n.parseBlock) {
			let t = s.indexOf(e.name);
			if (t > -1) a[t] = e.parse, o[t] = e.leaf;
			else {
				let t = e.before ? xI(s, e.before) : e.after ? xI(s, e.after) + 1 : s.length - 1;
				a.splice(t, 0, e.parse), o.splice(t, 0, e.leaf), s.splice(t, 0, e.name);
			}
			e.endLeaf && u.push(e.endLeaf);
		}
		if (yI(n.parseInline)) for (let e of n.parseInline) {
			let t = l.indexOf(e.name);
			if (t > -1) c[t] = e.parse;
			else {
				let t = e.before ? xI(l, e.before) : e.after ? xI(l, e.after) + 1 : l.length - 1;
				c.splice(t, 0, e.parse), l.splice(t, 0, e.name);
			}
		}
		return n.wrap && (d = d.concat(n.wrap)), new e(r, a, o, s, u, i, c, l, d);
	}
	getNodeType(e) {
		let t = this.nodeTypes[e];
		if (t == null) throw RangeError(`Unknown node type '${e}'`);
		return t;
	}
	parseInline(e, t) {
		let n = new fL(this, e, t);
		e: for (let e = t; e < n.end;) {
			let t = n.char(e);
			for (let r of this.inlineParsers) if (r) {
				let i = r(n, t, e);
				if (i >= 0) {
					e = i;
					continue e;
				}
			}
			e++;
		}
		return n.resolveMarkers(0);
	}
};
function yI(e) {
	return e != null && e.length > 0;
}
function bI(e) {
	if (!Array.isArray(e)) return e;
	if (e.length == 0) return null;
	let t = bI(e[0]);
	if (e.length == 1) return t;
	let n = bI(e.slice(1));
	if (!n || !t) return t || n;
	let r = (e, t) => (e || CI).concat(t || CI), i = t.wrap, a = n.wrap;
	return {
		props: r(t.props, n.props),
		defineNodes: r(t.defineNodes, n.defineNodes),
		parseBlock: r(t.parseBlock, n.parseBlock),
		parseInline: r(t.parseInline, n.parseInline),
		remove: r(t.remove, n.remove),
		wrap: i ? a ? (e, t, n, r) => i(a(e, t, n, r), t, n, r) : i : a
	};
}
function xI(e, t) {
	let n = e.indexOf(t);
	if (n < 0) throw RangeError(`Position specified relative to unknown parser ${t}`);
	return n;
}
var SI = [xb.none];
for (let e = 1, t; t = Z[e]; e++) SI[e] = xb.define({
	id: e,
	name: t,
	props: e >= Z.Escape ? [] : [[G.group, e in _F ? ["Block", "BlockContext"] : ["Block", "LeafBlock"]]],
	top: t == "Document"
});
var CI = [], wI = class {
	constructor(e) {
		this.nodeSet = e, this.content = [], this.nodes = [];
	}
	write(e, t, n, r = 0) {
		return this.content.push(e, t, n, 4 + r * 4), this;
	}
	writeElements(e, t = 0) {
		for (let n of e) n.writeTo(this, t);
		return this;
	}
	finish(e, t) {
		return q.build({
			buffer: this.content,
			nodeSet: this.nodeSet,
			reused: this.nodes,
			topID: e,
			length: t
		});
	}
}, TI = class {
	constructor(e, t, n, r = CI) {
		this.type = e, this.from = t, this.to = n, this.children = r;
	}
	writeTo(e, t) {
		let n = e.content.length;
		e.writeElements(this.children, t), e.content.push(this.type, this.from + t, this.to + t, e.content.length + 4 - n);
	}
	toTree(e) {
		return new wI(e).writeElements(this.children, -this.from).finish(this.type, this.to - this.from);
	}
}, EI = class {
	constructor(e, t) {
		this.tree = e, this.from = t;
	}
	get to() {
		return this.from + this.tree.length;
	}
	get type() {
		return this.tree.type.id;
	}
	get children() {
		return CI;
	}
	writeTo(e, t) {
		e.nodes.push(this.tree), e.content.push(e.nodes.length - 1, this.from + t, this.to + t, -1);
	}
	toTree() {
		return this.tree;
	}
};
function Q(e, t, n, r) {
	return new TI(e, t, n, r);
}
var eL = {
	resolve: "Emphasis",
	mark: "EmphasisMark"
}, tL = {
	resolve: "Emphasis",
	mark: "EmphasisMark"
}, nL = {}, rL = {}, iL = class {
	constructor(e, t, n, r, i = n - t) {
		this.type = e, this.from = t, this.to = n, this.side = r, this.size = i;
	}
}, aL = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~", oL = /[!"#$%&'()*+,\-.\/:;<=>?@\[\\\]^_`{|}~\xA1\u2010-\u2027]/;
try {
	oL = /* @__PURE__ */ RegExp("[\\p{S}|\\p{P}]", "u");
} catch {}
var sL = {
	Escape(e, t, n) {
		if (t != 92 || n == e.end - 1) return -1;
		let r = e.char(n + 1);
		for (let t = 0; t < 32; t++) if (aL.charCodeAt(t) == r) return e.append(Q(Z.Escape, n, n + 2));
		return -1;
	},
	Entity(e, t, n) {
		if (t != 38) return -1;
		let r = /^(?:#\d+|#x[a-f\d]+|\w+);/i.exec(e.slice(n + 1, n + 31));
		return r ? e.append(Q(Z.Entity, n, n + 1 + r[0].length)) : -1;
	},
	InlineCode(e, t, n) {
		if (t != 96 || n && e.char(n - 1) == 96) return -1;
		let r = n + 1;
		for (; r < e.end && e.char(r) == 96;) r++;
		let i = r - n, a = 0;
		for (; r < e.end; r++) if (e.char(r) == 96) {
			if (++a == i && e.char(r + 1) != 96) return e.append(Q(Z.InlineCode, n, r + 1, [Q(Z.CodeMark, n, n + i), Q(Z.CodeMark, r + 1 - i, r + 1)]));
		} else a = 0;
		return -1;
	},
	HTMLTag(e, t, n) {
		if (t != 60 || n == e.end - 1) return -1;
		let r = e.slice(n + 1, e.end), i = /^(?:[a-z][-\w+.]+:[^\s>]+|[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*)>/i.exec(r);
		if (i) return e.append(Q(Z.Autolink, n, n + 1 + i[0].length, [
			Q(Z.LinkMark, n, n + 1),
			Q(Z.URL, n + 1, n + i[0].length),
			Q(Z.LinkMark, n + i[0].length, n + 1 + i[0].length)
		]));
		let a = /^!--(?:-?>|[^]*?-->)/.exec(r);
		if (a) return e.append(Q(Z.Comment, n, n + 1 + a[0].length));
		let o = /^\?[^]*?\?>/.exec(r);
		if (o) return e.append(Q(Z.ProcessingInstruction, n, n + 1 + o[0].length));
		let s = /^(?:![A-Z][^]*?>|!\[CDATA\[[^]*?\]\]>|\/[a-zA-Z][\w-]*\s*>|[a-zA-Z][\w-]*(\s+[a-zA-Z:_][\w-.:]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*\/?>)/.exec(r);
		return s ? e.append(Q(Z.HTMLTag, n, n + 1 + s[0].length)) : -1;
	},
	Emphasis(e, t, n) {
		if (t != 95 && t != 42) return -1;
		let r = n + 1;
		for (; e.char(r) == t;) r++;
		let i = e.slice(n - 1, n), a = e.slice(r, r + 1), o = oL.test(i), s = oL.test(a), c = /\s|^$/.test(i), l = /\s|^$/.test(a), u = !l && (!s || c || o), d = !c && (!o || l || s), f = u && (t == 42 || !d || o), p = d && (t == 42 || !u || s);
		return e.append(new iL(t == 95 ? eL : tL, n, r, !!f | (p ? 2 : 0)));
	},
	HardBreak(e, t, n) {
		if (t == 92 && e.char(n + 1) == 10) return e.append(Q(Z.HardBreak, n, n + 2));
		if (t == 32) {
			let t = n + 1;
			for (; e.char(t) == 32;) t++;
			if (e.char(t) == 10 && t >= n + 2) return e.append(Q(Z.HardBreak, n, t + 1));
		}
		return -1;
	},
	Link(e, t, n) {
		return t == 91 ? e.append(new iL(nL, n, n + 1, 1)) : -1;
	},
	Image(e, t, n) {
		return t == 33 && e.char(n + 1) == 91 ? e.append(new iL(rL, n, n + 2, 1)) : -1;
	},
	LinkEnd(e, t, n) {
		if (t != 93) return -1;
		for (let t = e.parts.length - 1; t >= 0; t--) {
			let r = e.parts[t];
			if (r instanceof iL && (r.type == nL || r.type == rL)) {
				if (!r.side || e.skipSpace(r.to) == n && !/[(\[]/.test(e.slice(n + 1, n + 2))) return e.parts[t] = null, -1;
				let i = e.takeContent(t), a = e.parts[t] = cL(e, i, r.type == nL ? Z.Link : Z.Image, r.from, n + 1);
				if (r.type == nL) for (let n = 0; n < t; n++) {
					let t = e.parts[n];
					t instanceof iL && t.type == nL && (t.side = 0);
				}
				return a.to;
			}
		}
		return -1;
	}
};
function cL(e, t, n, r, i) {
	let { text: a } = e, o = e.char(i), s = i;
	if (t.unshift(Q(Z.LinkMark, r, r + (n == Z.Image ? 2 : 1))), t.push(Q(Z.LinkMark, i - 1, i)), o == 40) {
		let n = e.skipSpace(i + 1), r = lL(a, n - e.offset, e.offset), o;
		r && (n = e.skipSpace(r.to)) != r.to && (o = uL(a, n - e.offset, e.offset)) && (n = e.skipSpace(o.to)), e.char(n) == 41 && (t.push(Q(Z.LinkMark, i, i + 1)), s = n + 1, r && t.push(r), o && t.push(o), t.push(Q(Z.LinkMark, n, s)));
	} else if (o == 91) {
		let n = dL(a, i - e.offset, e.offset, !1);
		n && (t.push(n), s = n.to);
	}
	return Q(n, r, s, t);
}
function lL(e, t, n) {
	if (e.charCodeAt(t) == 60) {
		for (let r = t + 1, i = !1; r < e.length; r++) {
			let a = e.charCodeAt(r);
			if (a == 62 && !i) return Q(Z.URL, t + n, r + 1 + n);
			if (a == 60 && !i || a == 10) return !1;
			i = !i && a == 92;
		}
		return null;
	}
	{
		let r = 0, i = t;
		for (let t = !1; i < e.length; i++) {
			let n = e.charCodeAt(i);
			if (vF(n)) break;
			if (t) t = !1;
			else if (n == 40) r++;
			else if (n == 41) {
				if (!r) break;
				r--;
			} else n == 92 && (t = !0);
		}
		return i > t ? Q(Z.URL, t + n, i + n) : i == e.length && null;
	}
}
function uL(e, t, n) {
	let r = e.charCodeAt(t);
	if (r != 39 && r != 34 && r != 40) return !1;
	let i = r == 40 ? 41 : r;
	for (let r = t + 1, a = !1; r < e.length; r++) {
		let o = e.charCodeAt(r);
		if (a) a = !1;
		else if (o == i) return Q(Z.LinkTitle, t + n, r + 1 + n);
		else o == 92 && (a = !0);
	}
	return null;
}
function dL(e, t, n, r) {
	for (let i = !1, a = t + 1, o = Math.min(e.length, a + 1e3); a < o; a++) {
		let o = e.charCodeAt(a);
		if (i) i = !1;
		else if (o == 93) return !r && Q(Z.LinkLabel, t + n, a + 1 + n);
		else {
			if (r && !vF(o) && (r = !1), o == 91) return !1;
			o == 92 && (i = !0);
		}
	}
	return null;
}
var fL = class {
	constructor(e, t, n) {
		this.parser = e, this.text = t, this.offset = n, this.parts = [];
	}
	char(e) {
		return e >= this.end ? -1 : this.text.charCodeAt(e - this.offset);
	}
	get end() {
		return this.offset + this.text.length;
	}
	slice(e, t) {
		return this.text.slice(e - this.offset, t - this.offset);
	}
	append(e) {
		return this.parts.push(e), e.to;
	}
	addDelimiter(e, t, n, r, i) {
		return this.append(new iL(e, t, n, !!r | (i ? 2 : 0)));
	}
	get hasOpenLink() {
		for (let e = this.parts.length - 1; e >= 0; e--) {
			let t = this.parts[e];
			if (t instanceof iL && (t.type == nL || t.type == rL)) return !0;
		}
		return !1;
	}
	addElement(e) {
		return this.append(e);
	}
	resolveMarkers(e) {
		for (let t = e; t < this.parts.length; t++) {
			let n = this.parts[t];
			if (!(n instanceof iL && n.type.resolve && n.side & 2)) continue;
			let r = n.type == eL || n.type == tL, i = n.to - n.from, a, o = t - 1;
			for (; o >= e; o--) {
				let e = this.parts[o];
				if (e instanceof iL && e.side & 1 && e.type == n.type && !(r && (n.side & 1 || e.side & 2) && (e.size + n.size) % 3 == 0 && (e.size % 3 || n.size % 3))) {
					a = e;
					break;
				}
			}
			if (!a) continue;
			let s = n.type.resolve, c = [], l = a.from, u = n.to;
			if (r) {
				let e = Math.min(2, a.to - a.from, i);
				l = a.to - e, u = n.from + e, s = e == 1 ? "Emphasis" : "StrongEmphasis";
			}
			a.type.mark && c.push(this.elt(a.type.mark, l, a.to));
			for (let e = o + 1; e < t; e++) this.parts[e] instanceof TI && c.push(this.parts[e]), this.parts[e] = null;
			n.type.mark && c.push(this.elt(n.type.mark, n.from, u));
			let d = this.elt(s, l, u, c);
			this.parts[o] = r && a.from != l ? new iL(a.type, a.from, l, a.side, a.size) : null, (this.parts[t] = r && n.to != u ? new iL(n.type, u, n.to, n.side, n.size) : null) ? this.parts.splice(t, 0, d) : this.parts[t] = d;
		}
		let t = [];
		for (let n = e; n < this.parts.length; n++) {
			let e = this.parts[n];
			e instanceof TI && t.push(e);
		}
		return t;
	}
	findOpeningDelimiter(e) {
		for (let t = this.parts.length - 1; t >= 0; t--) {
			let n = this.parts[t];
			if (n instanceof iL && n.type == e && n.side & 1) return t;
		}
		return null;
	}
	takeContent(e) {
		let t = this.resolveMarkers(e);
		return this.parts.length = e, t;
	}
	getDelimiterAt(e) {
		let t = this.parts[e];
		return t instanceof iL ? t : null;
	}
	skipSpace(e) {
		return yF(this.text, e - this.offset) + this.offset;
	}
	elt(e, t, n, r) {
		return typeof e == "string" ? Q(this.parser.getNodeType(e), t, n, r) : new EI(e, t);
	}
};
fL.linkStart = nL, fL.imageStart = rL, fL.emphasisAsterisk = tL, fL.emphasisUnderscore = eL;
function pL(e, t) {
	if (!t.length) return e;
	if (!e.length) return t;
	let n = e.slice(), r = 0;
	for (let e of t) {
		for (; r < n.length && n[r].to < e.to;) r++;
		if (r < n.length && n[r].from < e.from) {
			let t = n[r];
			t instanceof TI && (n[r] = new TI(t.type, t.from, t.to, pL(t.children, [e])));
		} else n.splice(r++, 0, e);
	}
	return n;
}
var mL = [
	Z.CodeBlock,
	Z.ListItem,
	Z.OrderedList,
	Z.BulletList
], hL = class {
	constructor(e, t) {
		this.fragments = e, this.input = t, this.i = 0, this.fragment = null, this.fragmentEnd = -1, this.cursor = null, e.length && (this.fragment = e[this.i++]);
	}
	nextFragment() {
		this.fragment = this.i < this.fragments.length ? this.fragments[this.i++] : null, this.cursor = null, this.fragmentEnd = -1;
	}
	moveTo(e, t) {
		for (; this.fragment && this.fragment.to <= e;) this.nextFragment();
		if (!this.fragment || this.fragment.from > (e ? e - 1 : 0)) return !1;
		this.fragmentEnd < 0 && (this.fragmentEnd = this.fragment.openEnd ? function(e, t, n) {
			for (let r = t, i = !1; r > e;) {
				let t = Math.max(e, r - 256), a = n.read(t, r);
				for (let e = a.length - 1; e >= 0; e--) {
					let n = a.charCodeAt(e);
					if (n == 10) {
						if (i) return t + e;
						i = !0;
					} else !vF(n) && n != 62 && (i = !1);
				}
				r = t;
			}
			return e;
		}(this.fragment.from, this.fragment.to, this.input) : this.fragment.to);
		let n = this.cursor;
		n || (n = this.cursor = this.fragment.tree.cursor(K.IncludeAnonymous | K.IgnoreMounts)).firstChild();
		let r = e + this.fragment.offset;
		for (; n.to <= r;) if (!n.parent()) return !1;
		for (;;) {
			if (n.from >= r) return this.fragment.from <= t;
			if (!n.childAfter(r)) return !1;
		}
	}
	matches(e) {
		let t = this.cursor.tree;
		for (; t && t.type.isAnonymous && t.children[0] instanceof q;) t = t.children[0];
		return t && t.prop(G.contextHash) == e;
	}
	takeNodes(e) {
		let t = this.cursor, n = this.fragment.offset, r = this.fragmentEnd - +!!this.fragment.openEnd, i = e.absoluteLineStart, a = i, o = e.block.children.length, s = e.lineStart - e.block.from >> 2, c = a, l = o;
		e: for (;;) {
			if (t.to - n > Math.min(r, e.to) || t.type.isAnonymous && t.tree && (t.to - t.from > s || !gL(t.tree))) {
				if (t.type.isAnonymous && t.firstChild()) continue;
				break;
			}
			let i = _L(t.from - n, e.ranges);
			if (t.to - n <= e.ranges[e.rangeI].to) e.addNode(t.tree, i);
			else {
				let n = new q(e.parser.nodeSet.types[Z.Paragraph], [], [], 0, e.block.hashProp);
				e.reusePlaceholders.set(n, t.tree), e.addNode(n, i);
			}
			for ((t.type.isAnonymous || t.type.is("Block")) && (t.type.isAnonymous || mL.indexOf(t.type.id) < 0 ? (a = c = t.to - n, o = l = e.block.children.length) : (a = c, o = l, t.type.id == Z.ListItem && (c = t.to - n, l = e.block.children.length)));;) {
				if (t.nextSibling()) continue e;
				if (!t.parent() || !t.type.isAnonymous) break e;
			}
		}
		for (; e.block.children.length > o;) e.block.children.pop(), e.block.positions.pop();
		return a - i;
	}
};
function gL(e) {
	for (; e.type.isAnonymous;) {
		let t = e.children[e.children.length - 1];
		if (t instanceof q) e = t;
		else return !1;
	}
	return e.type.is("Block") && mL.indexOf(e.type.id) < 0;
}
function _L(e, t) {
	let n = e;
	for (let r = 1; r < t.length; r++) {
		let i = t[r - 1].to, a = t[r].from;
		i < e && (n -= a - i);
	}
	return n;
}
var vL = px({
	"Blockquote/...": Y.quote,
	HorizontalRule: Y.contentSeparator,
	"ATXHeading1/... SetextHeading1/...": Y.heading1,
	"ATXHeading2/... SetextHeading2/...": Y.heading2,
	"ATXHeading3/...": Y.heading3,
	"ATXHeading4/...": Y.heading4,
	"ATXHeading5/...": Y.heading5,
	"ATXHeading6/...": Y.heading6,
	"Comment CommentBlock": Y.comment,
	Escape: Y.escape,
	Entity: Y.character,
	"Emphasis/...": Y.emphasis,
	"StrongEmphasis/...": Y.strong,
	"Link/... Image/...": Y.link,
	"OrderedList/... BulletList/...": Y.list,
	"BlockQuote/...": Y.quote,
	"InlineCode CodeText": Y.monospace,
	"URL Autolink": Y.url,
	"HeaderMark HardBreak QuoteMark ListMark LinkMark EmphasisMark CodeMark": Y.processingInstruction,
	"CodeInfo LinkLabel": Y.labelName,
	LinkTitle: Y.string,
	Paragraph: Y.content
}), yL = new vI(new Sb(SI).extend(vL), Object.keys(lI).map((e) => lI[e]), Object.keys(lI).map((e) => pI[e]), Object.keys(lI), mI, _F, Object.keys(sL).map((e) => sL[e]), Object.keys(sL), []), bL = {
	resolve: "Strikethrough",
	mark: "StrikethroughMark"
}, xL = {
	defineNodes: [{
		name: "Strikethrough",
		style: { "Strikethrough/...": Y.strikethrough }
	}, {
		name: "StrikethroughMark",
		style: Y.processingInstruction
	}],
	parseInline: [{
		name: "Strikethrough",
		parse(e, t, n) {
			if (t != 126 || e.char(n + 1) != 126 || e.char(n + 2) == 126) return -1;
			let r = e.slice(n - 1, n), i = e.slice(n + 2, n + 3), a = /\s|^$/.test(r), o = /\s|^$/.test(i), s = oL.test(r), c = oL.test(i);
			return e.addDelimiter(bL, n, n + 2, !o && (!c || a || s), !a && (!s || o || c));
		},
		after: "Emphasis"
	}]
};
function SL(e, t, n = 0, r, i = 0) {
	let a = 0, o = !0, s = -1, c = -1, l = !1, u = () => {
		r.push(e.elt("TableCell", i + s, i + c, e.parser.parseInline(t.slice(s, c), i + s)));
	};
	for (let d = n; d < t.length; d++) {
		let n = t.charCodeAt(d);
		n == 124 && !l ? ((!o || s > -1) && a++, o = !1, r && (s > -1 && u(), r.push(e.elt("TableDelimiter", d + i, d + i + 1))), s = c = -1) : (l || n != 32 && n != 9) && (s < 0 && (s = d), c = d + 1), l = !l && n == 92;
	}
	return s > -1 && (a++, r && u()), a;
}
function CL(e, t) {
	for (let n = t; n < e.length; n++) {
		let t = e.charCodeAt(n);
		if (t == 124) return !0;
		t == 92 && n++;
	}
	return !1;
}
var wL = /^(?:\s*>)*(?:\s*\|)?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/, TL = class {
	constructor() {
		this.rows = null;
	}
	nextLine(e, t, n) {
		if (this.rows == null) {
			this.rows = !1;
			let r;
			if ((t.next == 45 || t.next == 58 || t.next == 124) && wL.test(r = t.text.slice(t.pos))) {
				let i = [];
				SL(e, n.content, 0, i, n.start) == SL(e, r, 0) && (this.rows = [e.elt("TableHeader", n.start, n.start + n.content.length, i), e.elt("TableDelimiter", e.lineStart + t.pos, e.lineStart + t.text.length)]);
			}
		} else if (this.rows) {
			let n = [];
			SL(e, t.text, t.pos, n, e.lineStart), this.rows.push(e.elt("TableRow", e.lineStart + t.pos, e.lineStart + t.text.length, n));
		}
		return !1;
	}
	finish(e, t) {
		return this.rows ? (e.addLeafElement(t, e.elt("Table", t.start, t.start + t.content.length, this.rows)), !0) : !1;
	}
}, EL = {
	defineNodes: [
		{
			name: "Table",
			block: !0
		},
		{
			name: "TableHeader",
			style: { "TableHeader/...": Y.heading }
		},
		"TableRow",
		{
			name: "TableCell",
			style: Y.content
		},
		{
			name: "TableDelimiter",
			style: Y.processingInstruction
		}
	],
	parseBlock: [{
		name: "Table",
		leaf(e, t) {
			return CL(t.content, 0) ? new TL() : null;
		},
		endLeaf(e, t, n) {
			if (n.parsers.some((e) => e instanceof TL) || !CL(t.text, t.basePos)) return !1;
			let r = e.peekLine();
			return wL.test(r) && SL(e, t.text, t.basePos) == SL(e, r, t.basePos);
		},
		before: "SetextHeading"
	}]
}, eR = class {
	nextLine() {
		return !1;
	}
	finish(e, t) {
		return e.addLeafElement(t, e.elt("Task", t.start, t.start + t.content.length, [e.elt("TaskMarker", t.start, t.start + 3), ...e.parser.parseInline(t.content.slice(3), t.start + 3)])), !0;
	}
}, tR = {
	defineNodes: [{
		name: "Task",
		block: !0,
		style: Y.list
	}, {
		name: "TaskMarker",
		style: Y.atom
	}],
	parseBlock: [{
		name: "TaskList",
		leaf(e, t) {
			return /^\[[ xX]\][ \t]/.test(t.content) && e.parentType().name == "ListItem" ? new eR() : null;
		},
		after: "SetextHeading"
	}]
}, nR = /(www\.)|(https?:\/\/)|([\w.+-]{1,100}@)|(mailto:|xmpp:)/gy, rR = /[\w-]+(\.[\w-]+)+(:\d+)?(\/[^\s<]*)?/gy, iR = /[\w-]+\.[\w-]+($|[/:])/, aR = /[\w.+-]+@[\w-]+(\.[\w.-]+)+/gy, oR = /\/[a-zA-Z\d@.]+/gy;
function sR(e, t, n, r) {
	let i = 0;
	for (let a = t; a < n; a++) e[a] == r && i++;
	return i;
}
function cR(e, t) {
	aR.lastIndex = t;
	let n = aR.exec(e);
	if (!n) return -1;
	let r = n[0][n[0].length - 1];
	return r == "_" || r == "-" ? -1 : t + n[0].length - +(r == ".");
}
var lR = [
	EL,
	tR,
	xL,
	{ parseInline: [{
		name: "Autolink",
		parse(e, t, n) {
			let r = n - e.offset;
			if (r && /\w/.test(e.text[r - 1])) return -1;
			nR.lastIndex = r;
			let i = nR.exec(e.text), a = -1;
			return !i || (i[1] || i[2] ? (a = function(e, t) {
				rR.lastIndex = t;
				let n = rR.exec(e);
				if (!n || iR.exec(n[0])[0].indexOf("_") > -1) return -1;
				let r = t + n[0].length;
				for (;;) {
					let n = e[r - 1], i;
					if (/[?!.,:*_~]/.test(n) || n == ")" && sR(e, t, r, ")") > sR(e, t, r, "(")) r--;
					else if (n == ";" && (i = /&(?:#\d+|#x[a-f\d]+|\w+);$/.exec(e.slice(t, r)))) r = t + i.index;
					else break;
				}
				return r;
			}(e.text, r + i[0].length)) > -1 && e.hasOpenLink && (a = r + /([^\[\]]|\[[^\]]*\])*/.exec(e.text.slice(r, a))[0].length) : i[3] ? a = cR(e.text, r) : (a = cR(e.text, r + i[0].length)) > -1 && i[0] == "xmpp:" && (oR.lastIndex = a, i = oR.exec(e.text)) && (a = i.index + i[0].length), a < 0) ? -1 : (e.addElement(e.elt("URL", n, a + e.offset)), a + e.offset);
		}
	}] }
];
function uR(e, t, n) {
	return (r, i, a) => {
		if (i != e || r.char(a + 1) == e) return -1;
		let o = [r.elt(n, a, a + 1)];
		for (let i = a + 1; i < r.end; i++) {
			let s = r.char(i);
			if (s == e) return r.addElement(r.elt(t, a, i + 1, o.concat(r.elt(n, i, i + 1))));
			if (s == 92 && o.push(r.elt("Escape", i, i++ + 2)), vF(s)) break;
		}
		return -1;
	};
}
var dR = {
	defineNodes: [{
		name: "Superscript",
		style: Y.special(Y.content)
	}, {
		name: "SuperscriptMark",
		style: Y.processingInstruction
	}],
	parseInline: [{
		name: "Superscript",
		parse: uR(94, "Superscript", "SuperscriptMark")
	}]
}, fR = {
	defineNodes: [{
		name: "Subscript",
		style: Y.special(Y.content)
	}, {
		name: "SubscriptMark",
		style: Y.processingInstruction
	}],
	parseInline: [{
		name: "Subscript",
		parse: uR(126, "Subscript", "SubscriptMark")
	}]
}, pR = {
	defineNodes: [{
		name: "Emoji",
		style: Y.character
	}],
	parseInline: [{
		name: "Emoji",
		parse(e, t, n) {
			let r;
			return t != 58 || !(r = /^[a-zA-Z_0-9]+:/.exec(e.slice(n + 1, e.end))) ? -1 : e.addElement(e.elt("Emoji", n, n + 1 + r[0].length));
		}
	}]
}, 
// node_modules/@codemirror/lang-markdown/dist/index.js
mR = /*@__PURE__*/ l5({ commentTokens: { block: {
	open: "<!--",
	close: "-->"
} } }), hR = /*@__PURE__*/ new G(), gR = /*@__PURE__*/ yL.configure({ props: [
	/*@__PURE__*/ h7.add((e) => !e.is("Block") || e.is("Document") || _R(e) != null || e.name == "OrderedList" || e.name == "BulletList" ? void 0 : (e, t) => ({
		from: t.doc.lineAt(e.from).to,
		to: e.to
	})),
	/*@__PURE__*/ hR.add(_R),
	/*@__PURE__*/ a7.add({ Document: () => null }),
	/*@__PURE__*/ c5.add({ Document: mR })
] });
function _R(e) {
	let t = /^(?:ATX|Setext)Heading(\d)$/.exec(e.name);
	return t ? +t[1] : void 0;
}
function vR(e, t) {
	let n = e;
	for (;;) {
		let e = n.nextSibling, r;
		if (!e || (r = _R(e.type)) != null && r <= t) break;
		n = e;
	}
	return n.to;
}
var yR = /*@__PURE__*/ m7.of((e, t, n) => {
	for (let r = m5(e).resolveInner(n, -1); r && !(r.from < t); r = r.parent) {
		let e = r.type.prop(hR);
		if (e == null) continue;
		let t = vR(r, e);
		if (t > n) return {
			from: n,
			to: t
		};
	}
	return null;
});
function bR(e) {
	return new d5(mR, e, [], "markdown");
}
var xR = /*@__PURE__*/ bR(gR), SR = /*@__PURE__*/ bR(/*@__PURE__*/ gR.configure([
	lR,
	fR,
	dR,
	pR,
	{ props: [/*@__PURE__*/ h7.add({ Table: (e, t) => ({
		from: t.doc.lineAt(e.from).to,
		to: e.to
	}) })] }
])), CR = class {
	constructor(e, t, n, r, i, a, o) {
		this.node = e, this.from = t, this.to = n, this.spaceBefore = r, this.spaceAfter = i, this.type = a, this.item = o;
	}
	blank(e, t = !0) {
		let n = this.spaceBefore + (this.node.name == "Blockquote" ? ">" : "");
		if (e != null) {
			for (; n.length < e;) n += " ";
			return n;
		}
		for (let e = this.to - this.from - n.length - this.spaceAfter.length; e > 0; e--) n += " ";
		return n + (t ? this.spaceAfter : "");
	}
	marker(e, t) {
		let n = this.node.name == "OrderedList" ? String(+TR(this.item, e)[2] + t) : "";
		return this.spaceBefore + n + this.type + this.spaceAfter;
	}
};
function wR(e, t) {
	let n = [], r = [];
	for (let t = e; t; t = t.parent) {
		if (t.name == "FencedCode") return r;
		(t.name == "ListItem" || t.name == "Blockquote") && n.push(t);
	}
	for (let e = n.length - 1; e >= 0; e--) {
		let i = n[e], a, o = t.lineAt(i.from), s = i.from - o.from;
		if (i.name == "Blockquote" && (a = /^ *>( ?)/.exec(o.text.slice(s)))) r.push(new CR(i, s, s + a[0].length, "", a[1], ">", null));
		else if (i.name == "ListItem" && i.parent.name == "OrderedList" && (a = /^( *)\d+([.)])( *)/.exec(o.text.slice(s)))) {
			let e = a[3], t = a[0].length;
			e.length >= 4 && (e = e.slice(0, e.length - 4), t -= 4), r.push(new CR(i.parent, s, s + t, a[1], e, a[2], i));
		} else if (i.name == "ListItem" && i.parent.name == "BulletList" && (a = /^( *)([-+*])( {1,4}\[[ xX]\])?( +)/.exec(o.text.slice(s)))) {
			let e = a[4], t = a[0].length;
			e.length > 4 && (e = e.slice(0, e.length - 4), t -= 4);
			let n = a[2];
			a[3] && (n += a[3].replace(/[xX]/, " ")), r.push(new CR(i.parent, s, s + t, a[1], e, n, i));
		}
	}
	return r;
}
function TR(e, t) {
	return /^(\s*)(\d+)(?=[.)])/.exec(t.sliceString(e.from, e.from + 10));
}
function ER(e, t, n, r = 0) {
	for (let i = -1, a = e;;) {
		if (a.name == "ListItem") {
			let e = TR(a, t), o = +e[2];
			if (i >= 0) {
				if (o != i + 1) return;
				n.push({
					from: a.from + e[1].length,
					to: a.from + e[0].length,
					insert: String(i + 2 + r)
				});
			}
			i = o;
		}
		let e = a.nextSibling;
		if (!e) break;
		a = e;
	}
}
function ez(e, t) {
	let n = /^[ \t]*/.exec(e)[0].length;
	if (!n || t.facet(e7) != "	") return e;
	let r = Th(e, 4, n), i = "";
	for (let e = r; e > 0;) e >= 4 ? (i += "	", e -= 4) : (i += " ", e--);
	return i + e.slice(n);
}
function tz(e) {
	return e.name == "QuoteMark" || e.name == "ListMark";
}
function nz(e, t, n) {
	let r = "";
	for (let t = 0, i = e.length - 2; t <= i; t++) r += e[t].blank(t < i ? Th(n.text, 4, e[t + 1].from) - r.length : null, t < i);
	return ez(r, t);
}
var rz = [{
	key: "Enter",
	run: /*@__PURE__*/ ((e = {}) => ({ state: t, dispatch: n }) => {
		let r = m5(t), { doc: i } = t, a = null, o = t.changeByRange((n) => {
			if (!n.empty || !SR.isActiveAt(t, n.from, -1) && !SR.isActiveAt(t, n.from, 1)) return a = { range: n };
			let o = n.from, s = i.lineAt(o), c = wR(r.resolveInner(o, -1), i);
			for (; c.length && c[c.length - 1].from > o - s.from;) c.pop();
			if (!c.length) return a = { range: n };
			let l = c[c.length - 1];
			if (l.to - l.spaceAfter.length > o - s.from) return a = { range: n };
			let u = o >= l.to - l.spaceAfter.length && !/\S/.test(s.text.slice(l.to));
			if (l.item && u) {
				if (l.item.from < s.from && !/^[\s>]*$/.test(s.text.slice(0, l.to))) return a = { range: n };
				let r = l.node.firstChild, u = l.node.getChild("ListItem", "ListItem");
				if (r.to >= o || u && u.to < o || s.from > 0 && !/[^\s>]/.test(i.lineAt(s.from - 1).text) || e.nonTightLists === !1) {
					let e = c.length > 1 ? c[c.length - 2] : null, t, n = "";
					e && e.item ? (t = s.from + e.from, n = e.marker(i, 1)) : t = s.from + (e ? e.to : 0);
					let r = [{
						from: t,
						to: o,
						insert: n
					}];
					return l.node.name == "OrderedList" && ER(l.item, i, r, -2), e && e.node.name == "OrderedList" && ER(e.item, i, r), {
						range: B.cursor(t + n.length),
						changes: r
					};
				}
				{
					let e = nz(c, t, s);
					return {
						range: B.cursor(o + e.length + 1),
						changes: {
							from: s.from,
							insert: e + t.lineBreak
						}
					};
				}
			}
			if (l.node.name == "Blockquote" && u && s.from) {
				let e = i.lineAt(s.from - 1), r = />\s*$/.exec(e.text);
				if (r && r.index == l.from) {
					let i = t.changes([{
						from: e.from + r.index,
						to: e.to
					}, {
						from: s.from + l.from,
						to: s.to
					}]);
					return {
						range: n.map(i),
						changes: i
					};
				}
			}
			let d = [];
			l.node.name == "OrderedList" && ER(l.item, i, d);
			let f = l.item && l.item.from < s.from, p = "";
			if (!f || /^[\s\d.)\-+*>]*/.exec(s.text)[0].length >= l.to) for (let e = 0, t = c.length - 1; e <= t; e++) p += e == t && !f ? c[e].marker(i, 1) : c[e].blank(e < t ? Th(s.text, 4, c[e + 1].from) - p.length : null);
			let m = o;
			for (; m > s.from && /\s/.test(s.text.charAt(m - s.from - 1));) m--;
			return p = ez(p, t), function(e, t) {
				if (e.name != "OrderedList" && e.name != "BulletList") return !1;
				let n = e.firstChild, r = e.getChild("ListItem", "ListItem");
				if (!r) return !1;
				let i = t.lineAt(n.to), a = t.lineAt(r.from), o = /^[\s>]*$/.test(i.text);
				return i.number + +!o < a.number;
			}(l.node, t.doc) && (p = nz(c, t, s) + t.lineBreak + p), d.push({
				from: m,
				to: o,
				insert: t.lineBreak + p
			}), {
				range: B.cursor(m + p.length + 1),
				changes: d
			};
		});
		return !a && (n(t.update(o, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0);
	})()
}, {
	key: "Backspace",
	run: ({ state: e, dispatch: t }) => {
		let n = m5(e), r = null, i = e.changeByRange((t) => {
			let i = t.from, { doc: a } = e;
			if (t.empty && SR.isActiveAt(e, t.from)) {
				let t = a.lineAt(i), r = wR(function(e, t) {
					let n = e.resolveInner(t, -1), r = t;
					tz(n) && (r = n.from, n = n.parent);
					for (let e; e = n.childBefore(r);) if (tz(e)) r = e.from;
					else if (e.name == "OrderedList" || e.name == "BulletList") n = e.lastChild, r = n.to;
					else break;
					return n;
				}(n, i), a);
				if (r.length) {
					let n = r[r.length - 1], a = n.to - n.spaceAfter.length + +!!n.spaceAfter;
					if (i - t.from > a && !/\S/.test(t.text.slice(a, i - t.from))) return {
						range: B.cursor(t.from + a),
						changes: {
							from: t.from + a,
							to: i
						}
					};
					if (i - t.from == a && (n.item && t.from <= n.item.from || /^[\s>]*$/.test(t.text.slice(0, n.to)))) {
						let r = t.from + n.from;
						if (n.item && n.node.from < n.item.from && /\S/.test(t.text.slice(n.from, n.to))) {
							let i = n.blank(Th(t.text, 4, n.to) - Th(t.text, 4, n.from));
							return r == t.from && (i = ez(i, e)), {
								range: B.cursor(r + i.length),
								changes: {
									from: r,
									to: t.from + n.to,
									insert: i
								}
							};
						}
						if (r < i) return {
							range: B.cursor(r),
							changes: {
								from: r,
								to: i
							}
						};
					}
				}
			}
			return r = { range: t };
		});
		return !r && (t(e.update(i, {
			scrollIntoView: !0,
			userEvent: "delete"
		})), !0);
	}
}], iz = /*@__PURE__*/ oF({ matchClosingTags: !1 });
function az(e = {}) {
	let { codeLanguages: t, defaultCodeLanguage: n, addKeymap: r = !0, base: { parser: i } = xR, completeHTMLTags: a = !0, pasteURLAsLink: o = !0, htmlTagLanguage: s = iz } = e;
	if (!(i instanceof vI)) throw RangeError("Base parser provided to `markdown` should be a Markdown parser");
	let c = e.extensions ? [e.extensions] : [], l = [s.support, yR], u;
	o && l.push(uz), n instanceof w5 ? (l.push(n.support), u = n.language) : n && (u = n);
	let d = t || u ? function(e, t) {
		return (n) => {
			if (n && e) {
				let t = null;
				if (n = /\S*/.exec(n)[0], (t = typeof e == "function" ? e(n) : T5.matchLanguageName(e, n, !0)) instanceof T5) return t.support ? t.support.language.parser : _5.getSkippingParser(t.load());
				if (t) return t.parser;
			}
			return t ? t.parser : null;
		};
	}(t, u) : void 0;
	c.push(function(e) {
		let { codeParser: t, htmlParser: n } = e;
		return { wrap: b8((e, r) => {
			let i = e.type.id;
			if (t && (i == Z.CodeBlock || i == Z.FencedCode)) {
				let n = "";
				if (i == Z.FencedCode) {
					let t = e.node.getChild(Z.CodeInfo);
					t && (n = r.read(t.from, t.to));
				}
				let a = t(n);
				if (a) return {
					parser: a,
					overlay: (e) => e.type.id == Z.CodeText,
					bracketed: i == Z.FencedCode
				};
			} else if (n && (i == Z.HTMLBlock || i == Z.HTMLTag || i == Z.CommentBlock)) return {
				parser: n,
				overlay: function(e, t, n) {
					let r = [];
					for (let i = e.firstChild, a = t;; i = i.nextSibling) {
						let e = i ? i.from : n;
						if (e > a && r.push({
							from: a,
							to: e
						}), !i) break;
						a = i.to;
					}
					return r;
				}(e.node, e.from, e.to)
			};
			return null;
		}) };
	}({
		codeParser: d,
		htmlParser: s.language.parser
	})), r && l.push(nm.high(n6.of(rz)));
	let f = bR(i.configure(c));
	return a && l.push(f.data.of({ autocomplete: oz })), new w5(f, l);
}
function oz(e) {
	let { state: t, pos: n } = e, r = /<[:\-\.\w\u00b7-\uffff]*$/.exec(t.sliceDoc(n - 25, n));
	if (!r) return null;
	let i = m5(t).resolveInner(n, -1);
	for (; i && !i.type.isTop;) {
		if (i.name == "CodeBlock" || i.name == "FencedCode" || i.name == "ProcessingInstructionBlock" || i.name == "CommentBlock" || i.name == "Link" || i.name == "Image") return null;
		i = i.parent;
	}
	return {
		from: n - r[0].length,
		to: n,
		options: function() {
			if (sz) return sz;
			let e = function(e) {
				return eF(yP.default, e);
			}(new xM(ih.create({ extensions: iz }), 0, !0));
			return sz = e ? e.options : [];
		}(),
		validFor: /^<[:\-\.\w\u00b7-\uffff]*$/
	};
}
var sz = null, cz = /link|processing|image|url/i;
function lz(e, t) {
	let { from: n, to: r } = e;
	if (r <= t.from || n >= t.to || n < t.from && r > t.to) return !1;
	let i = e.node, a = i.firstChild, o = i.lastChild;
	return a && o && a.from == n && o.to == r && /Mark/.test(a.name) && o.name == a.name && (n = a.to, r = o.from), (t.from < n || t.to > r) && (n < t.from || r > t.to);
}
var uz = /*@__PURE__*/ W.domEventHandlers({ paste: (e, t) => {
	let { main: n } = t.state.selection;
	if (n.empty) return !1;
	let r = e.clipboardData?.getData("text/plain");
	if (!r || !/^(https?:\/\/|mailto:|xmpp:|www\.)/.test(r) || (/^www\./.test(r) && (r = "https://" + r), !SR.isActiveAt(t.state, n.from, 1))) return !1;
	let i = m5(t.state), a = !1;
	return i.iterate({
		from: n.from,
		to: n.to,
		enter: (e) => {
			(cz.test(e.name) || lz(e, n)) && (a = !0);
		},
		leave: (e) => {
			(cz.test(e.name) || lz(e, n)) && (a = !0);
		}
	}), !a && (t.dispatch({
		changes: [{
			from: n.from,
			insert: "["
		}, {
			from: n.to,
			insert: `](${r})`
		}],
		userEvent: "input.paste",
		scrollIntoView: !0
	}), !0);
} }), 
// node_modules/@lezer/xml/dist/index.js
dz = 1, fz = 2, pz = 3, mz = 4, hz = 5, gz = 11, _z = 13;
function vz(e) {
	return e == 45 || e == 46 || e == 58 || e >= 65 && e <= 90 || e == 95 || e >= 97 && e <= 122 || e >= 161;
}
function yz(e) {
	return e == 9 || e == 10 || e == 13 || e == 32;
}
var bz = /* @__PURE__ */ new WeakMap(), xz = 0, Sz = null, Cz = -1, wz = 0;
function Tz(e, t) {
	var n;
	let r = e.pos + t, i = ((n = bz.get(e)) ?? bz.set(e, n = xz++), n);
	if (i == Cz && wz == r) return Sz;
	for (; yz(e.peek(t));) t++;
	let a = "";
	for (;;) {
		let n = e.peek(t);
		if (!vz(n)) break;
		a += String.fromCharCode(n), t++;
	}
	return Cz = i, wz = r, Sz = a || null;
}
function Ez(e, t) {
	this.name = e, this.parent = t;
}
var eB = new uD({
	start: null,
	shift(e, t, n, r) {
		return t == dz ? new Ez(Tz(r, 1) || "", e) : e;
	},
	reduce(e, t) {
		return t == gz && e ? e.parent : e;
	},
	reuse(e, t, n, r) {
		let i = t.type.id;
		return i == dz || i == _z ? new Ez(Tz(r, 1) || "", e) : e;
	},
	strict: !1
}), tB = new CE((e, t) => {
	if (e.next == 60) {
		if (e.advance(), e.next == 47) {
			e.advance();
			let n = Tz(e, 0);
			if (!n) return e.acceptToken(hz);
			if (t.context && n == t.context.name) return e.acceptToken(fz);
			for (let r = t.context; r; r = r.parent) if (r.name == n) return e.acceptToken(pz, -2);
			e.acceptToken(mz);
		} else if (e.next != 33 && e.next != 63) return e.acceptToken(dz);
	}
}, { contextual: !0 });
function nB(e, t) {
	return new CE((n) => {
		let r = 0, i = t.charCodeAt(0);
		e: for (; !(n.next < 0); n.advance(), r++) if (n.next == i) {
			for (let e = 1; e < t.length; e++) if (n.peek(e) != t.charCodeAt(e)) continue e;
			break;
		}
		r && n.acceptToken(e);
	});
}
var rB = nB(36, "-->"), iB = nB(37, "?>"), aB = nB(38, "]]>"), oB = px({
	Text: Y.content,
	"StartTag StartCloseTag EndTag SelfCloseEndTag": Y.angleBracket,
	TagName: Y.tagName,
	"MismatchedCloseTag/TagName": [Y.tagName, Y.invalid],
	AttributeName: Y.attributeName,
	AttributeValue: Y.attributeValue,
	Is: Y.definitionOperator,
	"EntityReference CharacterReference": Y.character,
	Comment: Y.blockComment,
	ProcessingInst: Y.processingInstruction,
	DoctypeDecl: Y.documentMeta,
	Cdata: Y.special(Y.string)
}), sB = dD.deserialize({
	version: 14,
	states: ",lOQOaOOOrOxO'#CfOzOpO'#CiO!tOaO'#CgOOOP'#Cg'#CgO!{OrO'#CrO#TOtO'#CsO#]OpO'#CtOOOP'#DT'#DTOOOP'#Cv'#CvQQOaOOOOOW'#Cw'#CwO#eOxO,59QOOOP,59Q,59QOOOO'#Cx'#CxO#mOpO,59TO#uO!bO,59TOOOP'#C|'#C|O$TOaO,59RO$[OpO'#CoOOOP,59R,59ROOOQ'#C}'#C}O$dOrO,59^OOOP,59^,59^OOOS'#DO'#DOO$lOtO,59_OOOP,59_,59_O$tOpO,59`O$|OpO,59`OOOP-E6t-E6tOOOW-E6u-E6uOOOP1G.l1G.lOOOO-E6v-E6vO%UO!bO1G.oO%UO!bO1G.oO%dOpO'#CkO%lO!bO'#CyO%zO!bO1G.oOOOP1G.o1G.oOOOP1G.w1G.wOOOP-E6z-E6zOOOP1G.m1G.mO&VOpO,59ZO&_OpO,59ZOOOQ-E6{-E6{OOOP1G.x1G.xOOOS-E6|-E6|OOOP1G.y1G.yO&gOpO1G.zO&gOpO1G.zOOOP1G.z1G.zO&oO!bO7+$ZO&}O!bO7+$ZOOOP7+$Z7+$ZOOOP7+$c7+$cO'YOpO,59VO'bOpO,59VO'mO!bO,59eOOOO-E6w-E6wO'{OpO1G.uO'{OpO1G.uOOOP1G.u1G.uO(TOpO7+$fOOOP7+$f7+$fO(]O!bO<<GuOOOP<<Gu<<GuOOOP<<G}<<G}O'bOpO1G.qO'bOpO1G.qO(hO#tO'#CnO(vO&jO'#CnOOOO1G.q1G.qO)UOpO7+$aOOOP7+$a7+$aOOOP<<HQ<<HQOOOPAN=aAN=aOOOPAN=iAN=iO'bOpO7+$]OOOO7+$]7+$]OOOO'#Cz'#CzO)^O#tO,59YOOOO,59Y,59YOOOO'#C{'#C{O)lO&jO,59YOOOP<<G{<<G{OOOO<<Gw<<GwOOOO-E6x-E6xOOOO1G.t1G.tOOOO-E6y-E6y",
	stateData: ")z~OPQOSVOTWOVWOWWOXWOiXOyPO!QTO!SUO~OvZOx]O~O^`Oz^O~OPQOQcOSVOTWOVWOWWOXWOyPO!QTO!SUO~ORdO~P!SOteO!PgO~OuhO!RjO~O^lOz^O~OvZOxoO~O^qOz^O~O[vO`sOdwOz^O~ORyO~P!SO^{Oz^O~OteO!P}O~OuhO!R!PO~O^!QOz^O~O[!SOz^O~O[!VO`sOd!WOz^O~Oa!YOz^O~Oz^O[mX`mXdmX~O[!VO`sOd!WO~O^!]Oz^O~O[!_Oz^O~O[!aOz^O~O[!cO`sOd!dOz^O~O[!cO`sOd!dO~Oa!eOz^O~Oz^O{!gO}!hO~Oz^O[ma`madma~O[!kOz^O~O[!lOz^O~O[!mO`sOd!nO~OW!qOX!qO{!sO|!qO~OW!tOX!tO}!sO!O!tO~O[!vOz^O~OW!qOX!qO{!yO|!qO~OW!tOX!tO}!yO!O!tO~O",
	goto: "%cxPPPPPPPPPPyyP!PP!VPP!`!jP!pyyyP!v!|#S$[$k$q$w$}%TPPPP%ZXWORYbXRORYb_t`qru!T!U!bQ!i!YS!p!e!fR!w!oQdRRybXSORYbQYORmYQ[PRn[Q_QQkVjp_krz!R!T!X!Z!^!`!f!j!oQr`QzcQ!RlQ!TqQ!XsQ!ZtQ!^{Q!`!QQ!f!YQ!j!]R!o!eQu`S!UqrU![u!U!bR!b!TQ!r!gR!x!rQ!u!hR!z!uQbRRxbQfTR|fQiUR!OiSXOYTaRb",
	nodeNames: "⚠ StartTag StartCloseTag MissingCloseTag StartCloseTag StartCloseTag Document Text EntityReference CharacterReference Cdata Element EndTag OpenTag TagName Attribute AttributeName Is AttributeValue CloseTag SelfCloseEndTag SelfClosingTag Comment ProcessingInst MismatchedCloseTag DoctypeDecl",
	maxTerm: 50,
	context: eB,
	nodeProps: [
		[
			"closedBy",
			1,
			"SelfCloseEndTag EndTag",
			13,
			"CloseTag MissingCloseTag"
		],
		[
			"openedBy",
			12,
			"StartTag StartCloseTag",
			19,
			"OpenTag",
			20,
			"StartTag"
		],
		[
			"isolate",
			-6,
			13,
			18,
			19,
			21,
			22,
			24,
			""
		]
	],
	propSources: [oB],
	skippedNodes: [0],
	repeatNodeCount: 9,
	tokenData: "!)v~R!YOX$qXY)iYZ)iZ]$q]^)i^p$qpq)iqr$qrs*vsv$qvw+fwx/ix}$q}!O0[!O!P$q!P!Q2z!Q![$q![!]4n!]!^$q!^!_8U!_!`!#t!`!a!$l!a!b!%d!b!c$q!c!}4n!}#P$q#P#Q!'W#Q#R$q#R#S4n#S#T$q#T#o4n#o%W$q%W%o4n%o%p$q%p&a4n&a&b$q&b1p4n1p4U$q4U4d4n4d4e$q4e$IS4n$IS$I`$q$I`$Ib4n$Ib$Kh$q$Kh%#t4n%#t&/x$q&/x&Et4n&Et&FV$q&FV;'S4n;'S;:j8O;:j;=`)c<%l?&r$q?&r?Ah4n?Ah?BY$q?BY?Mn4n?MnO$qi$zXVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qa%nVVP!O`Ov%gwx&Tx!^%g!^!_&o!_;'S%g;'S;=`'W<%lO%gP&YTVPOv&Tw!^&T!_;'S&T;'S;=`&i<%lO&TP&lP;=`<%l&T`&tS!O`Ov&ox;'S&o;'S;=`'Q<%lO&o`'TP;=`<%l&oa'ZP;=`<%l%gX'eWVP|WOr'^rs&Tsv'^w!^'^!^!_'}!_;'S'^;'S;=`(i<%lO'^W(ST|WOr'}sv'}w;'S'};'S;=`(c<%lO'}W(fP;=`<%l'}X(lP;=`<%l'^h(vV|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oh)`P;=`<%l(oi)fP;=`<%l$qo)t`VP|W!O`zUOX$qXY)iYZ)iZ]$q]^)i^p$qpq)iqr$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk+PV{YVP!O`Ov%gwx&Tx!^%g!^!_&o!_;'S%g;'S;=`'W<%lO%g~+iast,n![!]-r!c!}-r#R#S-r#T#o-r%W%o-r%p&a-r&b1p-r4U4d-r4e$IS-r$I`$Ib-r$Kh%#t-r&/x&Et-r&FV;'S-r;'S;:j/c?&r?Ah-r?BY?Mn-r~,qQ!Q![,w#l#m-V~,zQ!Q![,w!]!^-Q~-VOX~~-YR!Q![-c!c!i-c#T#Z-c~-fS!Q![-c!]!^-Q!c!i-c#T#Z-c~-ug}!O-r!O!P-r!Q![-r![!]-r!]!^/^!c!}-r#R#S-r#T#o-r$}%O-r%W%o-r%p&a-r&b1p-r1p4U-r4U4d-r4e$IS-r$I`$Ib-r$Je$Jg-r$Kh%#t-r&/x&Et-r&FV;'S-r;'S;:j/c?&r?Ah-r?BY?Mn-r~/cOW~~/fP;=`<%l-rk/rW}bVP|WOr'^rs&Tsv'^w!^'^!^!_'}!_;'S'^;'S;=`(i<%lO'^k0eZVP|W!O`Or$qrs%gsv$qwx'^x}$q}!O1W!O!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk1aZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a2S!a;'S$q;'S;=`)c<%lO$qk2_X!PQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qm3TZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a3v!a;'S$q;'S;=`)c<%lO$qm4RXdSVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qo4{!P`S^QVP|W!O`Or$qrs%gsv$qwx'^x}$q}!O4n!O!P4n!P!Q$q!Q![4n![!]4n!]!^$q!^!_(o!_!c$q!c!}4n!}#R$q#R#S4n#S#T$q#T#o4n#o$}$q$}%O4n%O%W$q%W%o4n%o%p$q%p&a4n&a&b$q&b1p4n1p4U4n4U4d4n4d4e$q4e$IS4n$IS$I`$q$I`$Ib4n$Ib$Je$q$Je$Jg4n$Jg$Kh$q$Kh%#t4n%#t&/x$q&/x&Et4n&Et&FV$q&FV;'S4n;'S;:j8O;:j;=`)c<%l?&r$q?&r?Ah4n?Ah?BY$q?BY?Mn4n?MnO$qo8RP;=`<%l4ni8]Y|W!O`Oq(oqr8{rs&osv(owx'}x!a(o!a!b!#U!b;'S(o;'S;=`)]<%lO(oi9S_|W!O`Or(ors&osv(owx'}x}(o}!O:R!O!f(o!f!g;e!g!}(o!}#ODh#O#W(o#W#XLp#X;'S(o;'S;=`)]<%lO(oi:YX|W!O`Or(ors&osv(owx'}x}(o}!O:u!O;'S(o;'S;=`)]<%lO(oi;OV!QP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oi;lX|W!O`Or(ors&osv(owx'}x!q(o!q!r<X!r;'S(o;'S;=`)]<%lO(oi<`X|W!O`Or(ors&osv(owx'}x!e(o!e!f<{!f;'S(o;'S;=`)]<%lO(oi=SX|W!O`Or(ors&osv(owx'}x!v(o!v!w=o!w;'S(o;'S;=`)]<%lO(oi=vX|W!O`Or(ors&osv(owx'}x!{(o!{!|>c!|;'S(o;'S;=`)]<%lO(oi>jX|W!O`Or(ors&osv(owx'}x!r(o!r!s?V!s;'S(o;'S;=`)]<%lO(oi?^X|W!O`Or(ors&osv(owx'}x!g(o!g!h?y!h;'S(o;'S;=`)]<%lO(oi@QY|W!O`Or?yrs@psv?yvwA[wxBdx!`?y!`!aCr!a;'S?y;'S;=`Db<%lO?ya@uV!O`Ov@pvxA[x!`@p!`!aAy!a;'S@p;'S;=`B^<%lO@pPA_TO!`A[!`!aAn!a;'SA[;'S;=`As<%lOA[PAsOiPPAvP;=`<%lA[aBQSiP!O`Ov&ox;'S&o;'S;=`'Q<%lO&oaBaP;=`<%l@pXBiX|WOrBdrsA[svBdvwA[w!`Bd!`!aCU!a;'SBd;'S;=`Cl<%lOBdXC]TiP|WOr'}sv'}w;'S'};'S;=`(c<%lO'}XCoP;=`<%lBdiC{ViP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oiDeP;=`<%l?yiDoZ|W!O`Or(ors&osv(owx'}x!e(o!e!fEb!f#V(o#V#WIr#W;'S(o;'S;=`)]<%lO(oiEiX|W!O`Or(ors&osv(owx'}x!f(o!f!gFU!g;'S(o;'S;=`)]<%lO(oiF]X|W!O`Or(ors&osv(owx'}x!c(o!c!dFx!d;'S(o;'S;=`)]<%lO(oiGPX|W!O`Or(ors&osv(owx'}x!v(o!v!wGl!w;'S(o;'S;=`)]<%lO(oiGsX|W!O`Or(ors&osv(owx'}x!c(o!c!dH`!d;'S(o;'S;=`)]<%lO(oiHgX|W!O`Or(ors&osv(owx'}x!}(o!}#OIS#O;'S(o;'S;=`)]<%lO(oiI]V|W!O`yPOr(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oiIyX|W!O`Or(ors&osv(owx'}x#W(o#W#XJf#X;'S(o;'S;=`)]<%lO(oiJmX|W!O`Or(ors&osv(owx'}x#T(o#T#UKY#U;'S(o;'S;=`)]<%lO(oiKaX|W!O`Or(ors&osv(owx'}x#h(o#h#iK|#i;'S(o;'S;=`)]<%lO(oiLTX|W!O`Or(ors&osv(owx'}x#T(o#T#UH`#U;'S(o;'S;=`)]<%lO(oiLwX|W!O`Or(ors&osv(owx'}x#c(o#c#dMd#d;'S(o;'S;=`)]<%lO(oiMkX|W!O`Or(ors&osv(owx'}x#V(o#V#WNW#W;'S(o;'S;=`)]<%lO(oiN_X|W!O`Or(ors&osv(owx'}x#h(o#h#iNz#i;'S(o;'S;=`)]<%lO(oi! RX|W!O`Or(ors&osv(owx'}x#m(o#m#n! n#n;'S(o;'S;=`)]<%lO(oi! uX|W!O`Or(ors&osv(owx'}x#d(o#d#e!!b#e;'S(o;'S;=`)]<%lO(oi!!iX|W!O`Or(ors&osv(owx'}x#X(o#X#Y?y#Y;'S(o;'S;=`)]<%lO(oi!#_V!SP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(ok!$PXaQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qo!$wX[UVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk!%mZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a!&`!a;'S$q;'S;=`)c<%lO$qk!&kX!RQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk!'aZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_#P$q#P#Q!(S#Q;'S$q;'S;=`)c<%lO$qk!(]ZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a!)O!a;'S$q;'S;=`)c<%lO$qk!)ZXxQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$q",
	tokenizers: [
		tB,
		rB,
		iB,
		aB,
		0,
		1,
		2,
		3,
		4
	],
	topRules: { Document: [0, 6] },
	tokenPrec: 0
});
// node_modules/@codemirror/lang-xml/dist/index.js
function cB(e, t) {
	let n = t && t.getChild("TagName");
	return n ? e.sliceString(n.from, n.to) : "";
}
function lB(e, t) {
	let n = t && t.firstChild;
	return !n || n.name != "OpenTag" ? "" : cB(e, n);
}
function uB(e) {
	for (let t = e && e.parent; t; t = t.parent) if (t.name == "Element") return t;
	return null;
}
var dB = class {
	constructor(e, t, n) {
		this.attrs = t, this.attrValues = n, this.children = [], this.name = e.name, this.completion = Object.assign(Object.assign({ type: "type" }, e.completion || {}), { label: this.name }), this.openCompletion = Object.assign(Object.assign({}, this.completion), { label: "<" + this.name }), this.closeCompletion = Object.assign(Object.assign({}, this.completion), {
			label: "</" + this.name + ">",
			boost: 2
		}), this.closeNameCompletion = Object.assign(Object.assign({}, this.completion), { label: this.name + ">" }), this.text = e.textContent ? e.textContent.map((e) => ({
			label: e,
			type: "text"
		})) : [];
	}
}, fB = /^[:\-\.\w\u00b7-\uffff]*$/;
function pB(e) {
	return Object.assign(Object.assign({ type: "property" }, e.completion || {}), { label: e.name });
}
function mB(e) {
	return typeof e == "string" ? {
		label: `"${e}"`,
		type: "constant"
	} : /^"/.test(e.label) ? e : Object.assign(Object.assign({}, e), { label: `"${e.label}"` });
}
var hB = /*@__PURE__*/ p5.define({
	name: "xml",
	parser: /*@__PURE__*/ sB.configure({ props: [
		/*@__PURE__*/ a7.add({
			Element(e) {
				let t = /^\s*<\//.test(e.textAfter);
				return e.lineIndent(e.node.from) + (t ? 0 : e.unit);
			},
			"OpenTag CloseTag SelfClosingTag"(e) {
				return e.column(e.node.from) + e.unit;
			}
		}),
		/*@__PURE__*/ h7.add({ Element(e) {
			let t = e.firstChild, n = e.lastChild;
			return !t || t.name != "OpenTag" ? null : {
				from: t.to,
				to: n.name == "CloseTag" ? n.from : e.to
			};
		} }),
		/*@__PURE__*/ e9.add({ "OpenTag CloseTag": (e) => e.getChild("TagName") })
	] }),
	languageData: {
		commentTokens: { block: {
			open: "<!--",
			close: "-->"
		} },
		indentOnInput: /^\s*<\/$/
	}
});
function gB(e = {}) {
	let t = [hB.data.of({ autocomplete: function(e, t) {
		let n = [], r = [], i = Object.create(null);
		for (let e of t) {
			let t = pB(e);
			n.push(t), e.global && r.push(t), e.values && (i[e.name] = e.values.map(mB));
		}
		let a = [], o = [], s = Object.create(null);
		for (let t of e) {
			let e = r, c = i;
			t.attributes && (e = e.concat(t.attributes.map((e) => typeof e == "string" ? n.find((t) => t.label == e) || {
				label: e,
				type: "property"
			} : (e.values && (c == i && (c = Object.create(c)), c[e.name] = e.values.map(mB)), pB(e)))));
			let l = new dB(t, e, c);
			s[l.name] = l, a.push(l), t.top && o.push(l);
		}
		o.length || (o = a);
		for (let t = 0; t < a.length; t++) {
			let n = e[t], r = a[t];
			if (n.children) for (let e of n.children) s[e] && r.children.push(s[e]);
			else r.children = a;
		}
		return (e) => {
			let { doc: t } = e.state, n = function(e, t) {
				let n = m5(e).resolveInner(t, -1), r = null;
				for (let e = n; !r && e.parent; e = e.parent) (e.name == "OpenTag" || e.name == "CloseTag" || e.name == "SelfClosingTag" || e.name == "MismatchedCloseTag") && (r = e);
				if (r && (r.to > t || r.lastChild.type.isError)) {
					let e = r.parent;
					if (n.name == "TagName") return r.name == "CloseTag" || r.name == "MismatchedCloseTag" ? {
						type: "closeTag",
						from: n.from,
						context: e
					} : {
						type: "openTag",
						from: n.from,
						context: uB(e)
					};
					if (n.name == "AttributeName") return {
						type: "attrName",
						from: n.from,
						context: r
					};
					if (n.name == "AttributeValue") return {
						type: "attrValue",
						from: n.from,
						context: r
					};
					let i = n == r || n.name == "Attribute" ? n.childBefore(t) : n;
					return i?.name == "StartTag" ? {
						type: "openTag",
						from: t,
						context: uB(e)
					} : i?.name == "StartCloseTag" && i.to <= t ? {
						type: "closeTag",
						from: t,
						context: e
					} : i?.name == "Is" ? {
						type: "attrValue",
						from: t,
						context: r
					} : i ? {
						type: "attrName",
						from: t,
						context: r
					} : null;
				}
				if (n.name == "StartCloseTag") return {
					type: "closeTag",
					from: t,
					context: n.parent
				};
				for (; n.parent && n.to == t && !n.lastChild?.type.isError;) n = n.parent;
				return n.name == "Element" || n.name == "Text" || n.name == "Document" ? {
					type: "tag",
					from: t,
					context: n.name == "Element" ? n : uB(n)
				} : null;
			}(e.state, e.pos);
			if (!n || n.type == "tag" && !e.explicit) return null;
			let { type: c, from: l, context: u } = n;
			if (c == "openTag") {
				let e = o, n = lB(t, u);
				return n && (e = s[n]?.children || a), {
					from: l,
					options: e.map((e) => e.completion),
					validFor: fB
				};
			}
			if (c == "closeTag") {
				let n = lB(t, u);
				return n ? {
					from: l,
					to: e.pos + +(t.sliceString(e.pos, e.pos + 1) == ">"),
					options: [s[n]?.closeNameCompletion || {
						label: n + ">",
						type: "type"
					}],
					validFor: fB
				} : null;
			}
			if (c == "attrName") return {
				from: l,
				options: s[cB(t, u)]?.attrs || r,
				validFor: fB
			};
			if (c == "attrValue") {
				let n = function(e, t, n) {
					let r = t && t.getChildren("Attribute").find((e) => e.from <= n && e.to >= n), i = r && r.getChild("AttributeName");
					return i ? e.sliceString(i.from, i.to) : "";
				}(t, u, l);
				if (!n) return null;
				let r = (s[cB(t, u)]?.attrValues || i)[n];
				return !r || !r.length ? null : {
					from: l,
					to: e.pos + +(t.sliceString(e.pos, e.pos + 1) == "\""),
					options: r,
					validFor: /^"[^"]*"?$/
				};
			}
			if (c == "tag") {
				let n = lB(t, u), r = s[n], i = [], c = u && u.lastChild;
				n && (!c || c.name != "CloseTag" || cB(t, c) != n) && i.push(r ? r.closeCompletion : {
					label: "</" + n + ">",
					type: "type",
					boost: 2
				});
				let d = i.concat((r?.children || (u ? a : o)).map((e) => e.openCompletion));
				if (u && r?.text.length) {
					let t = u.firstChild;
					t.to > e.pos - 20 && !/\S/.test(e.state.sliceDoc(t.to, e.pos)) && (d = d.concat(r.text));
				}
				return {
					from: l,
					options: d,
					validFor: /^<\/?[:\-\.\w\u00b7-\uffff]*$/
				};
			}
			return null;
		};
	}(e.elements || [], e.attributes || []) })];
	return e.autoCloseTags !== !1 && t.push(vB), new w5(hB, t);
}
function _B(e, t, n = e.length) {
	if (!t) return "";
	let r = t.firstChild, i = r && r.getChild("TagName");
	return i ? e.sliceString(i.from, Math.min(i.to, n)) : "";
}
var vB = /*@__PURE__*/ W.inputHandler.of((e, t, n, r, i) => {
	if (e.composing || e.state.readOnly || t != n || r != ">" && r != "/" || !hB.isActiveAt(e.state, t, -1)) return !1;
	let a = i(), { state: o } = a, s = o.changeByRange((e) => {
		let { head: t } = e, n = o.doc.sliceString(t - 1, t) == r, i = m5(o).resolveInner(t, -1), a;
		if (n && r == ">" && i.name == "EndTag") {
			let n = i.parent;
			if (n.parent?.lastChild?.name != "CloseTag" && (a = _B(o.doc, n.parent, t))) return {
				range: e,
				changes: {
					from: t,
					to: t + +(o.doc.sliceString(t, t + 1) === ">"),
					insert: `</${a}>`
				}
			};
		} else if (n && r == "/" && i.name == "StartCloseTag") {
			let e = i.parent;
			if (i.from == t - 2 && e.lastChild?.name != "CloseTag" && (a = _B(o.doc, e, t))) {
				let e = t + +(o.doc.sliceString(t, t + 1) === ">"), n = `${a}>`;
				return {
					range: B.cursor(t + n.length, -1),
					changes: {
						from: t,
						to: e,
						insert: n
					}
				};
			}
		}
		return { range: e };
	});
	return !s.changes.empty && (e.dispatch([a, o.update(s, {
		userEvent: "input.complete",
		scrollIntoView: !0
	})]), !0);
});
// node_modules/@babel/runtime/helpers/esm/extends.js
function yB() {
	return (yB = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
// node_modules/@uiw/codemirror-themes/esm/index.js
var bB = (e) => {
	var t = e.theme, n = e.settings, r = n === void 0 ? {} : n, i = e.styles, a = i === void 0 ? [] : i, o = { ".cm-gutters": {} }, s = {};
	r.background && (s.backgroundColor = r.background), r.backgroundImage && (s.backgroundImage = r.backgroundImage), r.foreground && (s.color = r.foreground), r.fontSize && (s.fontSize = r.fontSize), (r.background || r.foreground) && (o["&"] = s), r.fontFamily && (o["&.cm-editor .cm-scroller"] = { fontFamily: r.fontFamily }), r.gutterBackground && (o[".cm-gutters"].backgroundColor = r.gutterBackground), r.gutterForeground && (o[".cm-gutters"].color = r.gutterForeground), r.gutterBorder && (o[".cm-gutters"].borderRightColor = r.gutterBorder), r.caret && (o[".cm-content"] = { caretColor: r.caret }, o[".cm-cursor, .cm-dropCursor"] = { borderLeftColor: r.caret });
	var c = {};
	return r.gutterActiveForeground && (c.color = r.gutterActiveForeground), r.lineHighlight && (o[".cm-activeLine"] = { backgroundColor: r.lineHighlight }, c.backgroundColor = r.lineHighlight), o[".cm-activeLineGutter"] = c, r.selection && (o["&.cm-focused .cm-selectionBackground, & .cm-line::selection, & .cm-selectionLayer .cm-selectionBackground, .cm-content ::selection"] = { background: r.selection + " !important" }), r.selectionMatch && (o["& .cm-selectionMatch"] = { backgroundColor: r.selectionMatch }), [W.theme(o, { dark: t === "dark" }), x7(_7.define(a))];
}, 
// node_modules/@uiw/codemirror-theme-vscode/esm/light.js
xB = {
	background: "#ffffff",
	foreground: "#383a42",
	caret: "#000",
	selection: "#add6ff",
	selectionMatch: "#a8ac94",
	lineHighlight: "#99999926",
	gutterBackground: "#fff",
	gutterForeground: "#237893",
	gutterActiveForeground: "#0b216f",
	fontFamily: "Menlo, Monaco, Consolas, \"Andale Mono\", \"Ubuntu Mono\", \"Courier New\", monospace"
}, SB = [
	{
		tag: [
			Y.keyword,
			Y.operatorKeyword,
			Y.modifier,
			Y.color,
			Y.constant(Y.name),
			Y.standard(Y.name),
			Y.standard(Y.tagName),
			Y.special(Y.brace),
			Y.atom,
			Y.bool,
			Y.special(Y.variableName)
		],
		color: "#0000ff"
	},
	{
		tag: [Y.moduleKeyword, Y.controlKeyword],
		color: "#af00db"
	},
	{
		tag: [
			Y.name,
			Y.deleted,
			Y.character,
			Y.macroName,
			Y.propertyName,
			Y.variableName,
			Y.labelName,
			Y.definition(Y.name)
		],
		color: "#0070c1"
	},
	{
		tag: Y.heading,
		fontWeight: "bold",
		color: "#0070c1"
	},
	{
		tag: [
			Y.typeName,
			Y.className,
			Y.tagName,
			Y.number,
			Y.changed,
			Y.annotation,
			Y.self,
			Y.namespace
		],
		color: "#267f99"
	},
	{
		tag: [Y.function(Y.variableName), Y.function(Y.propertyName)],
		color: "#795e26"
	},
	{
		tag: [Y.number],
		color: "#098658"
	},
	{
		tag: [
			Y.operator,
			Y.punctuation,
			Y.separator,
			Y.url,
			Y.escape,
			Y.regexp
		],
		color: "#383a42"
	},
	{
		tag: [Y.regexp],
		color: "#af00db"
	},
	{
		tag: [
			Y.special(Y.string),
			Y.processingInstruction,
			Y.string,
			Y.inserted
		],
		color: "#a31515"
	},
	{
		tag: [Y.angleBracket],
		color: "#383a42"
	},
	{
		tag: Y.strong,
		fontWeight: "bold"
	},
	{
		tag: Y.emphasis,
		fontStyle: "italic"
	},
	{
		tag: Y.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: [Y.meta, Y.comment],
		color: "#008000"
	},
	{
		tag: Y.link,
		color: "#4078f2",
		textDecoration: "underline"
	},
	{
		tag: Y.invalid,
		color: "#e45649"
	}
], CB = function(e) {
	var t = {}, n = t.theme, r = n === void 0 ? "light" : n, i = t.settings, a = i === void 0 ? {} : i, o = t.styles, s = o === void 0 ? [] : o;
	return bB({
		theme: r,
		settings: yB({}, xB, a),
		styles: [...SB, ...s]
	});
}(), 
// node_modules/@uiw/codemirror-theme-vscode/esm/dark.js
wB = {
	background: "#1e1e1e",
	foreground: "#9cdcfe",
	caret: "#c6c6c6",
	selection: "#6199ff2f",
	selectionMatch: "#72a1ff59",
	lineHighlight: "#ffffff0f",
	gutterBackground: "#1e1e1e",
	gutterForeground: "#838383",
	gutterActiveForeground: "#fff",
	fontFamily: "Menlo, Monaco, Consolas, \"Andale Mono\", \"Ubuntu Mono\", \"Courier New\", monospace"
}, TB = [
	{
		tag: [
			Y.keyword,
			Y.operatorKeyword,
			Y.modifier,
			Y.color,
			Y.constant(Y.name),
			Y.standard(Y.name),
			Y.standard(Y.tagName),
			Y.special(Y.brace),
			Y.atom,
			Y.bool,
			Y.special(Y.variableName)
		],
		color: "#569cd6"
	},
	{
		tag: [Y.controlKeyword, Y.moduleKeyword],
		color: "#c586c0"
	},
	{
		tag: [
			Y.name,
			Y.deleted,
			Y.character,
			Y.macroName,
			Y.propertyName,
			Y.variableName,
			Y.labelName,
			Y.definition(Y.name)
		],
		color: "#9cdcfe"
	},
	{
		tag: Y.heading,
		fontWeight: "bold",
		color: "#9cdcfe"
	},
	{
		tag: [
			Y.typeName,
			Y.className,
			Y.tagName,
			Y.number,
			Y.changed,
			Y.annotation,
			Y.self,
			Y.namespace
		],
		color: "#4ec9b0"
	},
	{
		tag: [Y.function(Y.variableName), Y.function(Y.propertyName)],
		color: "#dcdcaa"
	},
	{
		tag: [Y.number],
		color: "#b5cea8"
	},
	{
		tag: [
			Y.operator,
			Y.punctuation,
			Y.separator,
			Y.url,
			Y.escape,
			Y.regexp
		],
		color: "#d4d4d4"
	},
	{
		tag: [Y.regexp],
		color: "#d16969"
	},
	{
		tag: [
			Y.special(Y.string),
			Y.processingInstruction,
			Y.string,
			Y.inserted
		],
		color: "#ce9178"
	},
	{
		tag: [Y.angleBracket],
		color: "#808080"
	},
	{
		tag: Y.strong,
		fontWeight: "bold"
	},
	{
		tag: Y.emphasis,
		fontStyle: "italic"
	},
	{
		tag: Y.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: [Y.meta, Y.comment],
		color: "#6a9955"
	},
	{
		tag: Y.link,
		color: "#6a9955",
		textDecoration: "underline"
	},
	{
		tag: Y.invalid,
		color: "#ff0000"
	}
], EB = function(e) {
	var t = {}, n = t.theme, r = n === void 0 ? "dark" : n, i = t.settings, a = i === void 0 ? {} : i, o = t.styles, s = o === void 0 ? [] : o;
	return bB({
		theme: r,
		settings: yB({}, wB, a),
		styles: [...TB, ...s]
	});
}(), 
// node_modules/@codemirror/legacy-modes/mode/turtle.js
eV;
function tV(e) {
	return RegExp("^(?:" + e.join("|") + ")$", "i");
}
tV([]);
var nV = tV([
	"@prefix",
	"@base",
	"a"
]), rV = /[*+\-<>=&|]/;
function iV(e, t) {
	var n = e.next();
	if (eV = null, n == "<" && !e.match(/^[\s\u00a0=]/, !1)) return e.match(/^[^\s\u00a0>]*>?/), "atom";
	if (n == "\"" || n == "'") return t.tokenize = function(e) {
		return function(t, n) {
			for (var r = !1, i; (i = t.next()) != null;) {
				if (i == e && !r) {
					n.tokenize = iV;
					break;
				}
				r = !r && i == "\\";
			}
			return "string";
		};
	}(n), t.tokenize(e, t);
	if (/[{}\(\),\.;\[\]]/.test(n)) return eV = n, null;
	if (n == "#") return e.skipToEnd(), "comment";
	if (rV.test(n)) return e.eatWhile(rV), null;
	if (n == ":") return "operator";
	if (e.eatWhile(/[_\w\d]/), e.peek() == ":") return "variableName.special";
	var r = e.current();
	return nV.test(r) ? "meta" : n >= "A" && n <= "Z" ? "comment" : "keyword";
	var r;
}
function aV(e, t, n) {
	e.context = {
		prev: e.context,
		indent: e.indent,
		col: n,
		type: t
	};
}
function oV(e) {
	e.indent = e.context.indent, e.context = e.context.prev;
}
var sV = {
	name: "turtle",
	startState: function() {
		return {
			tokenize: iV,
			context: null,
			indent: 0,
			col: 0
		};
	},
	token: function(e, t) {
		if (e.sol() && (t.context && t.context.align == null && (t.context.align = !1), t.indent = e.indentation()), e.eatSpace()) return null;
		var n = t.tokenize(e, t);
		if (n != "comment" && t.context && t.context.align == null && t.context.type != "pattern" && (t.context.align = !0), eV == "(") aV(t, ")", e.column());
		else if (eV == "[") aV(t, "]", e.column());
		else if (eV == "{") aV(t, "}", e.column());
		else if (/[\]\}\)]/.test(eV)) {
			for (; t.context && t.context.type == "pattern";) oV(t);
			t.context && eV == t.context.type && oV(t);
		} else eV == "." && t.context && t.context.type == "pattern" ? oV(t) : /atom|string|variable/.test(n) && t.context && (/[\}\]]/.test(t.context.type) ? aV(t, "pattern", e.column()) : t.context.type == "pattern" && !t.context.align && (t.context.align = !0, t.context.col = e.column()));
		return n;
	},
	indent: function(e, t, n) {
		var r = t && t.charAt(0), i = e.context;
		if (/[\]\}]/.test(r)) for (; i && i.type == "pattern";) i = i.prev;
		var a = i && r == i.type;
		return i ? i.type == "pattern" ? i.col : i.align ? i.col + +!a : i.indent + (a ? 0 : n.unit) : 0;
	},
	languageData: { commentTokens: { line: "#" } }
}, 
// node_modules/@codemirror/legacy-modes/mode/sparql.js
cV;
function lV(e) {
	return RegExp("^(?:" + e.join("|") + ")$", "i");
}
var uV = lV(/* @__PURE__ */ "str.lang.langmatches.datatype.bound.sameterm.isiri.isuri.iri.uri.bnode.count.sum.min.max.avg.sample.group_concat.rand.abs.ceil.floor.round.concat.substr.strlen.replace.ucase.lcase.encode_for_uri.contains.strstarts.strends.strbefore.strafter.year.month.day.hours.minutes.seconds.timezone.tz.now.uuid.struuid.md5.sha1.sha256.sha384.sha512.coalesce.if.strlang.strdt.isnumeric.regex.exists.isblank.isliteral.a.bind".split(".")), dV = lV(/* @__PURE__ */ "base.prefix.select.distinct.reduced.construct.describe.ask.from.named.where.order.limit.offset.filter.optional.graph.by.asc.desc.as.having.undef.values.group.minus.in.not.service.silent.using.insert.delete.union.true.false.with.data.copy.to.move.add.create.drop.clear.load.into".split(".")), fV = /[*+\-<>=&|\^\/!\?]/, pV = "[A-Za-z_\\-0-9]", mV = /* @__PURE__ */ RegExp("[A-Za-z]"), hV = RegExp("((" + pV + "|\\.)*(" + pV + "))?:");
function gV(e, t) {
	var n = e.next();
	if (cV = null, n == "$" || n == "?") return n == "?" && e.match(/\s/, !1) ? "operator" : (e.match(/^[A-Za-z0-9_\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][A-Za-z0-9_\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*/), "variableName.local");
	if (n == "<" && !e.match(/^[\s\u00a0=]/, !1)) return e.match(/^[^\s\u00a0>]*>?/), "atom";
	if (n == "\"" || n == "'") return t.tokenize = function(e) {
		return function(t, n) {
			for (var r = !1, i; (i = t.next()) != null;) {
				if (i == e && !r) {
					n.tokenize = gV;
					break;
				}
				r = !r && i == "\\";
			}
			return "string";
		};
	}(n), t.tokenize(e, t);
	if (/[{}\(\),\.;\[\]]/.test(n)) return cV = n, "bracket";
	if (n == "#") return e.skipToEnd(), "comment";
	if (fV.test(n)) return "operator";
	if (n == ":") return _V(e), "atom";
	if (n == "@") return e.eatWhile(/[a-z\d\-]/i), "meta";
	if (mV.test(n) && e.match(hV)) return _V(e), "atom";
	e.eatWhile(/[_\w\d]/);
	var r = e.current();
	return uV.test(r) ? "builtin" : dV.test(r) ? "keyword" : "variable";
}
function _V(e) {
	e.match(/(\.(?=[\w_\-\\%])|[:\w_-]|\\[-\\_~.!$&'()*+,;=/?#@%]|%[a-f\d][a-f\d])+/i);
}
function vV(e, t, n) {
	e.context = {
		prev: e.context,
		indent: e.indent,
		col: n,
		type: t
	};
}
function yV(e) {
	e.indent = e.context.indent, e.context = e.context.prev;
}
var bV = {
	name: "sparql",
	startState: function() {
		return {
			tokenize: gV,
			context: null,
			indent: 0,
			col: 0
		};
	},
	token: function(e, t) {
		if (e.sol() && (t.context && t.context.align == null && (t.context.align = !1), t.indent = e.indentation()), e.eatSpace()) return null;
		var n = t.tokenize(e, t);
		if (n != "comment" && t.context && t.context.align == null && t.context.type != "pattern" && (t.context.align = !0), cV == "(") vV(t, ")", e.column());
		else if (cV == "[") vV(t, "]", e.column());
		else if (cV == "{") vV(t, "}", e.column());
		else if (/[\]\}\)]/.test(cV)) {
			for (; t.context && t.context.type == "pattern";) yV(t);
			t.context && cV == t.context.type && (yV(t), cV == "}" && t.context && t.context.type == "pattern" && yV(t));
		} else cV == "." && t.context && t.context.type == "pattern" ? yV(t) : /atom|string|variable/.test(n) && t.context && (/[\}\]]/.test(t.context.type) ? vV(t, "pattern", e.column()) : t.context.type == "pattern" && !t.context.align && (t.context.align = !0, t.context.col = e.column()));
		return n;
	},
	indent: function(e, t, n) {
		var r = t && t.charAt(0), i = e.context;
		if (/[\]\}]/.test(r)) for (; i && i.type == "pattern";) i = i.prev;
		var a = i && r == i.type;
		return i ? i.type == "pattern" ? i.col : i.align ? i.col + +!a : i.indent + (a ? 0 : n.unit) : 0;
	},
	languageData: { commentTokens: { line: "#" } }
}, 
// node_modules/@codemirror/legacy-modes/mode/ntriples.js
$ = {
	PRE_SUBJECT: 0,
	WRITING_SUB_URI: 1,
	WRITING_BNODE_URI: 2,
	PRE_PRED: 3,
	WRITING_PRED_URI: 4,
	PRE_OBJ: 5,
	WRITING_OBJ_URI: 6,
	WRITING_OBJ_BNODE: 7,
	WRITING_OBJ_LITERAL: 8,
	WRITING_LIT_LANG: 9,
	WRITING_LIT_TYPE: 10,
	POST_OBJ: 11,
	ERROR: 12
};
function xV(e, t) {
	var n = e.location;
	e.location = n == $.PRE_SUBJECT && t == "<" ? $.WRITING_SUB_URI : n == $.PRE_SUBJECT && t == "_" ? $.WRITING_BNODE_URI : n == $.PRE_PRED && t == "<" ? $.WRITING_PRED_URI : n == $.PRE_OBJ && t == "<" ? $.WRITING_OBJ_URI : n == $.PRE_OBJ && t == "_" ? $.WRITING_OBJ_BNODE : n == $.PRE_OBJ && t == "\"" ? $.WRITING_OBJ_LITERAL : n == $.WRITING_SUB_URI && t == ">" || n == $.WRITING_BNODE_URI && t == " " ? $.PRE_PRED : n == $.WRITING_PRED_URI && t == ">" ? $.PRE_OBJ : n == $.WRITING_OBJ_URI && t == ">" || n == $.WRITING_OBJ_BNODE && t == " " || n == $.WRITING_OBJ_LITERAL && t == "\"" || n == $.WRITING_LIT_LANG && t == " " || n == $.WRITING_LIT_TYPE && t == ">" ? $.POST_OBJ : n == $.WRITING_OBJ_LITERAL && t == "@" ? $.WRITING_LIT_LANG : n == $.WRITING_OBJ_LITERAL && t == "^" ? $.WRITING_LIT_TYPE : t == " " && (n == $.PRE_SUBJECT || n == $.PRE_PRED || n == $.PRE_OBJ || n == $.POST_OBJ) ? n : n == $.POST_OBJ && t == "." ? $.PRE_SUBJECT : $.ERROR;
}
var SV = {
	name: "ntriples",
	startState: function() {
		return {
			location: $.PRE_SUBJECT,
			uris: [],
			anchors: [],
			bnodes: [],
			langs: [],
			types: []
		};
	},
	token: function(e, t) {
		var n = e.next();
		if (n == "<") {
			xV(t, n);
			var r = "";
			return e.eatWhile(function(e) {
				return e != "#" && e != ">" && (r += e, !0);
			}), t.uris.push(r), e.match("#", !1) || (e.next(), xV(t, ">")), "variable";
		}
		if (n == "#") {
			var i = "";
			return e.eatWhile(function(e) {
				return e != ">" && e != " " && (i += e, !0);
			}), t.anchors.push(i), "url";
		}
		if (n == ">") return xV(t, ">"), "variable";
		if (n == "_") {
			xV(t, n);
			var a = "";
			return e.eatWhile(function(e) {
				return e != " " && (a += e, !0);
			}), t.bnodes.push(a), e.next(), xV(t, " "), "builtin";
		}
		if (n == "\"") return xV(t, n), e.eatWhile(function(e) {
			return e != "\"";
		}), e.next(), e.peek() != "@" && e.peek() != "^" && xV(t, "\""), "string";
		if (n == "@") {
			xV(t, "@");
			var o = "";
			return e.eatWhile(function(e) {
				return e != " " && (o += e, !0);
			}), t.langs.push(o), e.next(), xV(t, " "), "string.special";
		}
		if (n == "^") {
			e.next(), xV(t, "^");
			var s = "";
			return e.eatWhile(function(e) {
				return e != ">" && (s += e, !0);
			}), t.types.push(s), e.next(), xV(t, ">"), "variable";
		}
		n == " " && xV(t, n), n == "." && xV(t, n);
	}
}, 
// src/lib/code-editor/CodeEditor.ts
CV = class {
	_view = null;
	_languageCompartment = null;
	_editableCompartment = null;
	_readOnlyCompartment = null;
	_accessibilityCompartment = null;
	_accessibility = {};
	_onDirtyChange;
	_isDirty = !1;
	_initializationGeneration = 0;
	_languageGeneration = 0;
	async initialize(e, t = "", n = "text/turtle", r = "dark", i, a) {
		let o = ++this._initializationGeneration;
		this._languageGeneration++, this._view &&= (this._view.destroy(), null), this._languageCompartment = new im(), this._editableCompartment = new im(), this._readOnlyCompartment = new im(), this._accessibilityCompartment = new im(), this._accessibility = a ?? {}, this._onDirtyChange = i, this._isDirty = !1;
		let s = await this._getLanguageExtension(n);
		if (o !== this._initializationGeneration) return;
		let c = ih.create({
			doc: t,
			extensions: [
				r === "dark" ? EB : CB,
				W.theme({ "&": { minHeight: "6lh" } }),
				this._languageCompartment.of(s),
				this._editableCompartment.of(W.editable.of(!0)),
				this._readOnlyCompartment.of(ih.readOnly.of(!1)),
				this._accessibilityCompartment.of(W.contentAttributes.of(this._contentAttributes(this._accessibility, !1))),
				x7(w7, { fallback: !0 }),
				mb(),
				lS(),
				_6(),
				W.lineWrapping,
				W.updateListener.of((e) => {
					e.docChanged && !this._isDirty && (this._isDirty = !0, this._onDirtyChange?.(!0));
				}),
				n6.of([
					fE,
					...dE,
					...TS
				])
			]
		});
		this._view = new W({
			state: c,
			parent: e
		});
	}
	destroy() {
		this._initializationGeneration++, this._languageGeneration++, this._view?.destroy(), this._view = null, this._isDirty = !1;
	}
	getValue() {
		return this._view ? this._view.state.doc.toString() : "";
	}
	replaceContent(e) {
		this._view && this._view.state.doc.toString() !== e && this._view.dispatch({ changes: {
			from: 0,
			to: this._view.state.doc.length,
			insert: e
		} });
	}
	resetDirtyState() {
		this._isDirty = !1;
	}
	setReadOnly(e) {
		if (!this._view) return;
		let t = this._editableCompartment, n = this._readOnlyCompartment, r = this._accessibilityCompartment;
		t && n && r && this._view.dispatch({ effects: [
			t.reconfigure(W.editable.of(!e)),
			n.reconfigure(ih.readOnly.of(e)),
			r.reconfigure(W.contentAttributes.of(this._contentAttributes(this._accessibility, e)))
		] });
	}
	setAccessibility(e) {
		this._view && this._accessibilityCompartment && (this._accessibility = e, this._view.dispatch({ effects: this._accessibilityCompartment.reconfigure(W.contentAttributes.of({ ...this._contentAttributes(e, this._view.state.readOnly) })) }));
	}
	focusEditor() {
		this._view?.focus();
	}
	_contentAttributes(e, t) {
		let n = t ? void 0 : "Press Escape, then Tab to move focus out of the editor.", r = [e.description, n].filter(Boolean).join(" ");
		return {
			...e.label ? { "aria-label": e.label } : {},
			...r ? { "aria-description": r } : {},
			...t ? { "aria-readonly": "true" } : {},
			...t ? { tabindex: "0" } : {}
		};
	}
	async setLanguage(e) {
		if (!this._view) return;
		let t = this._languageCompartment;
		if (!t) return;
		let n = ++this._languageGeneration, r = await this._getLanguageExtension(e);
		n === this._languageGeneration && this._view && this._view.dispatch({ effects: t.reconfigure(r) });
	}
	async _getLanguageExtension(e) {
		switch (e) {
			case "text/turtle":
			case "text/n3": return s9.define(sV);
			case "application/sparql-update":
			case "application/sparql-query": return s9.define(bV);
			case "application/nquads":
			case "application/n-quads":
			case "application/n-triples": return s9.define(SV);
			case "application/json":
			case "application/ld+json": return fF();
			case "text/html":
			case "application/xhtml+xml": return oF();
			case "text/markdown":
			case "text/x-markdown":
			case "text/md": return az();
			case "application/rdf+xml":
			case "application/xml": return gB();
			case "text/css": return ok();
			case "text/javascript":
			case "application/javascript":
			case "application/ecmascript": return sP();
			default: return [];
		}
	}
}, 
// src/index.ts
wV = typeof window < "u" ? window.document : null;
export { Tt as C, dr as S, xr as _, lf as a, pr as b, of as c, ld as d, cd as f, ll as g, hl as h, uf as i, rf as l, Cu as m, CV as n, cf as o, wu as p, df as r, sf as s, wV as t, bd as u, yr as v, ur as x, hr as y };

//# sourceMappingURL=src-Bgd3JySY.js.map