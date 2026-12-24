import { BlankNode as e, st as t } from "rdflib";
import { CrossOriginForbiddenError as n, FetchError as r, NotEditableError as i, SameOriginForbiddenError as a, UnauthorizedError as o, WebOperationError as s, authSession as c, authn as l, getSuggestedIssuers as u, offlineTestID as d, solidLogicSingleton as f } from "solid-logic";
import { log as p, warn as m } from "../lib/debug.esm.js";
import { style as h } from "../lib/style.esm.js";
import { label as g } from "../utils/label.esm.js";
import { alert as _ } from "../lib/log.esm.js";
import v from "../lib/ns.esm.js";
import { Signup as y } from "../signup/signup.esm.js";
import { errorMessageBlock as b } from "../widgets/error.esm.js";
import { askName as x, clearElement as S, personTR as C } from "../widgets/buttons.esm.js";
import { buildCheckboxForm as w, newThing as T } from "../widgets/forms.esm.js";
import "../utils/index.esm.js";
import "../widgets/index.esm.js";
// src/login/login.ts
var E = f.store, { loadPreferences: D, loadProfile: O } = f.profile, { getScopedAppInstances: k, getRegistrations: A, loadAllTypeIndexes: j, getScopedAppsFromIndex: M, deleteTypeIndexRegistration: N } = f.typeIndex;
function P(e) {
	let t = l.currentUser();
	return t ? (l.saveUser(t, e), Promise.resolve(e)) : new Promise((t) => {
		l.checkUser().then((n) => {
			if (n) return p(`logIn: Already logged in as ${n}`), t(e);
			if (!e.div || !e.dom) return t(e);
			let r = W(e.dom, (n) => {
				l.saveUser(n, e), t(e);
			});
			e.div.appendChild(r);
		}).catch((n) => {
			if (p(`logIn: session check failed, showing login (${n})`), !e.div || !e.dom) return t(e);
			let r = W(e.dom, (n) => {
				l.saveUser(n, e), t(e);
			});
			e.div.appendChild(r);
		});
	});
}
async function F(e) {
	if (e.preferencesFile) return Promise.resolve(e);
	try {
		e = await I(e);
		let t = await D(e.me);
		e.preferencesFile = t;
	} catch (t) {
		let c;
		if (t instanceof o) c = "Oops — you are not authenticated (properly logged in), so SolidOS cannot read your preferences file. Try logging out and then logging back in.", _(c);
		else if (t instanceof n) return c = `Unauthorized: Assuming preference file blocked for origin ${window.location.origin}`, e.preferencesFileError = c, e;
		else if (t instanceof a) return c = "You are not authorized to read your preference file. This may be because you are using an untrusted web app.", m(c), e;
		else if (t instanceof i) return c = "You are not authorized to edit your preference file. This may be because you are using an untrusted web app.", m(c), e;
		else if (t instanceof s) c = "You are not authorized to edit your preference file. This may be because you are using an untrusted web app.", m(c);
		else if (t instanceof r) c = `Strange: Error ${t.status} trying to read your preference file.${t.message}`, _(c);
		else throw Error(`(via loadPrefs) ${t}`);
		e.preferencesFileError = c;
	}
	return e;
}
async function I(e) {
	if (e.publicProfile) return e;
	try {
		let t = await P(e);
		if (!t.me) throw Error("Could not log in");
		e.publicProfile = await O(t.me);
	} catch (t) {
		throw e.div && e.dom && e.div.appendChild(b(e.dom, t.message)), Error(`Can't log in: ${t}`);
	}
	return e;
}
async function L(e, t, n) {
	let r = e.me ? await k(t, e.me) : [];
	return n === !0 ? r = r.filter((e) => e.scope.label === "public") : n === !1 && (r = r.filter((e) => e.scope.label === "private")), e.instances = r.map((e) => e.instance), e;
}
function R(e, t) {
	return `${e.me && e.me.sameTerm(t.agent) ? "" : g(t.agent) + " "}${t.label}`;
}
async function z(n, r, i) {
	function a(e) {
		var a = e.index, o = A(r, i), s = o.length ? o[0] : T(a);
		let c = [t(s, v.solid("instance"), r, a), t(s, v.solid("forClass"), i, a)], l = `${R(n, e)} link to this ${n.noun}`;
		return w(n.dom, f.store, l, null, c, m, e.index);
	}
	let o = n.dom;
	if (!o || !n.div) throw Error("registrationControl: need dom and div");
	let s = o.createElement("div");
	n.div.appendChild(s), n.me = l.currentUser();
	let c = n.me, u;
	if (!c) return s.innerHTML = "<p style=\"margin:2em;\">(Log in to save a link to this)</p>", n;
	try {
		u = await j(c);
	} catch (e) {
		let t;
		return n.div && n.preferencesFileError ? (t = "(Lists of stuff not available)", n.div.appendChild(o.createElement("p")).textContent = t) : n.div && (t = `registrationControl: Type indexes not available: ${e}`, n.div.appendChild(b(n.dom, e))), p(t), n;
	}
	s.innerHTML = "<table><tbody></tbody></table>", s.setAttribute("style", "font-size: 120%; text-align: right; padding: 1em; border: solid gray 0.05em;");
	let d = s.children[0].children[0], m = new e();
	for (let e of u) d.appendChild(o.createElement("tr")).appendChild(a(e));
	return n;
}
function B(e, t, n) {
	let r = {
		private: "#fee",
		public: "#efe"
	}, { dom: i } = e, a = R(e, n), o = i.createElement("tr"), s = o.appendChild(i.createElement("td"));
	s.setAttribute("colspan", "3"), s.style.backgoundColor = r[n.label] || "white";
	let c = s.appendChild(i.createElement("h3"));
	return c.textContent = a + " links", c.style.textAlign = "left", o;
}
async function V(e, t) {
	let n = e.dom, r = e.div, i = n.createElement("div");
	if (r.appendChild(i), e.me = l.currentUser(), !e.me) return i.innerHTML = "<p style=\"margin:2em;\">(Log in list your stuff)</p>", e;
	let a = await j(e.me);
	i.innerHTML = "<table><tbody></tbody></table>", i.setAttribute("style", "font-size: 120%; text-align: right; padding: 1em; border: solid #eee 0.5em;");
	let o = i.firstChild.firstChild;
	for (let r of a) {
		let i = B(e, E, r);
		o.appendChild(i);
		let a = await M(r, t.type || null);
		a.length === 0 && (i.style.display = "none");
		for (let e of a) {
			let t = C(n, v.solid("instance"), e.instance, { deleteFunction: async () => {
				await N(e), o.removeChild(t);
			} });
			t.children[0].style.paddingLeft = "3em", o.appendChild(t);
		}
	}
	return e;
}
function H(e, t, n = {}) {
	n ||= {};
	let r = n.buttonStyle || h.signInAndUpButtonStyle, i = e.createElement("div"), a = "SolidSignInOrSignUpBox";
	p("widgets.signInOrSignUpBox"), i.setUserCallback = t, i.setAttribute("class", a), i.setAttribute("style", "display:flex;");
	let o = e.createElement("input");
	i.appendChild(o), o.setAttribute("type", "button"), o.setAttribute("value", "Log in"), o.setAttribute("style", `${r}${h.headerBannerLoginInput}` + h.signUpBackground), c.events.on("login", () => {
		let t = l.currentUser();
		if (t) {
			let n = t.uri, r = e.getElementsByClassName(a);
			p(`Logged in, ${r.length} panels to be serviced`);
			for (let t = 0; t < r.length; t++) {
				let i = r[t];
				if (i.setUserCallback) try {
					i.setUserCallback(n);
					let e = i.parentNode;
					e && e.removeChild(i);
				} catch (t) {
					p(`## Error satisfying login box: ${t}`), i.appendChild(b(e, t));
				}
			}
		}
	}), o.addEventListener("click", () => {
		let n = d();
		if (n) return t(n.uri);
		U(e);
	}, !1);
	let s = e.createElement("input");
	return i.appendChild(s), s.setAttribute("type", "button"), s.setAttribute("value", "Sign Up for Solid"), s.setAttribute("style", `${r}${h.headerBannerLoginInput}` + h.signInBackground), s.addEventListener("click", function(e) {
		new y().signup().then(function(e) {
			p("signInOrSignUpBox signed up " + e), t(e);
		});
	}, !1), i;
}
function U(e) {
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
			f.store.updater.flagAuthorizationMetadata();
			let t = new URL(window.location.href).hash;
			t && window.localStorage.setItem("preLoginRedirectHash", t), window.localStorage.setItem("loginIssuer", e);
			let n = new URL(window.location.href);
			n.hash = "", await c.login(e, n.href);
		} catch (e) {
			_(e.message);
		}
	}, s = e.createElement("div");
	s.setAttribute("style", "\n      border-bottom: 1px solid #DDD;\n      display: flex;\n      flex-direction: column;\n      padding-top: 10px;\n    ");
	let l = e.createElement("div");
	l.setAttribute("style", "\n      display: flex;\n      flex-direction: row;\n    ");
	let d = e.createElement("label");
	d.innerText = "Enter the URL of your identity provider:", d.setAttribute("style", "color: #888");
	let p = e.createElement("input");
	p.setAttribute("type", "text"), p.setAttribute("style", "margin-left: 0 !important; flex: 1; margin-right: 5px !important"), p.setAttribute("placeholder", "https://example.com"), p.value = typeof localStorage < "u" && localStorage.getItem("loginIssuer") || u()[0]?.uri || "";
	let m = e.createElement("button");
	m.innerText = "Go", m.setAttribute("style", "margin-top: 12px; margin-bottom: 12px;"), m.addEventListener("click", () => {
		o(p.value);
	}), s.appendChild(d), l.appendChild(p), l.appendChild(m), s.appendChild(l), n.appendChild(s);
	let h = e.createElement("div");
	h.setAttribute("style", "\n      display: flex;\n      flex-direction: column;\n      padding-top: 10px;\n    ");
	let g = e.createElement("label");
	g.innerText = "Or pick an identity provider from the list below:", g.setAttribute("style", "color: #888"), h.appendChild(g), u().forEach((t) => {
		let n = e.createElement("button");
		n.innerText = t.name, n.setAttribute("style", "height: 38px; margin-top: 10px"), n.addEventListener("click", () => {
			o(t.uri);
		}), h.appendChild(n);
	}), n.appendChild(h);
}
function W(e, t = null, n = {}) {
	let r = d(), i = e.createElement("div");
	function a(e) {
		e && (r = l.saveUser(e), i.refresh(), t && t(r.uri));
	}
	function o(e) {
		let n = r;
		c.logout().then(function() {
			let e = `Your WebID was ${n}. It has been forgotten.`;
			r = null;
			try {
				_(e);
			} catch {
				window.alert(e);
			}
			i.refresh(), t && t(null);
		}, (e) => {
			_("Fail to log out:" + e);
		});
	}
	function s() {
		r = l.currentUser(), i.refresh();
	}
	return i.refresh = function() {
		let t = c.webId;
		((r = t ? f.store.sym(t) : null) && i.me !== r.uri || !r && i.me) && (S(i), r ? i.appendChild(function(t, n) {
			let r = n.buttonStyle || h.signInAndUpButtonStyle, i = "WebID logout";
			if (t) {
				let e = f.store.any(t, v.foaf("nick")) || f.store.any(t, v.foaf("name"));
				e && (i = "Logout " + e.value);
			}
			let a = e.createElement("input");
			return a.setAttribute("type", "button"), a.setAttribute("value", i), a.setAttribute("style", `${r}`), a.addEventListener("click", o, !1), a;
		}(r, n)) : i.appendChild(H(e, a, n))), i.me = r ? r.uri : null;
	}, i.refresh(), s(), c.events.on("login", s), c.events.on("logout", s), i.me = "99999", i.refresh(), i;
}
c.events.on("logout", async () => {
	let e = window.localStorage.getItem("loginIssuer");
	if (e) try {
		f.store.updater.flagAuthorizationMetadata();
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
function G(e, n, r) {
	let i = n.noun, a = n.appPathSegment, o = d(), s = e.createElement("div"), c = {
		me: o,
		dom: e,
		div: s
	};
	function l(t, n) {
		s.appendChild(b(e, t, n));
	}
	function u(e) {
		let t = f.store.any(e, v.space("uriPrefix")), n;
		return (n = t ? t.value : e.uri.split("#")[0]).slice(-1) !== "/" && (p(`${a}: No / at end of uriPrefix ${n}`), n = `${n}/`), n += `${a}/id${(/* @__PURE__ */ new Date()).getTime()}/`;
	}
	return F(c).then(function(n) {
		let a = n.me, o = n.preferencesFile, c = null, d = f.store.each(a, v.space("workspace"), void 0, o), p = f.store.each(a, v.space("storage"));
		d.length === 0 && p && (l(`You don't seem to have any workspaces. You have ${p.length} storage spaces.`, "white"), d = p.flatMap((e) => f.store.each(e, v.ldp("contains"))).filter((e) => {
			let t = e.termType === "NamedNode" && new URL(e.value).pathname.replace(/\/+$/, "").split("/").pop() || "";
			return ["public", "private"].includes(t.toLowerCase());
		})), d.length === 1 && (l(`Workspace used: ${d[0].uri}`, "white"), c = u(d[0]));
		let m = e.createElement("table");
		m.setAttribute("style", "border-collapse:separate; border-spacing: 0.5em;"), s.appendChild(m), s.appendChild(e.createElement("hr"));
		let g = s.appendChild(e.createElement("p"));
		g.setAttribute("style", h.commentStyle), g.textContent = `Where would you like to store the data for the ${i}?
    Give the URL of the folder where you would like the data stored.
    It can be anywhere in solid world - this URI is just an idea.`;
		let _ = s.appendChild(e.createElement("input"));
		_.setAttribute("type", "text"), _.setAttribute("style", h.textInputStyle), _.size = 80, _.label = "base URL", _.autocomplete = "on", c && (_.value = c), n.baseField = _, s.appendChild(e.createElement("br"));
		let y = s.appendChild(e.createElement("button"));
		y.setAttribute("style", h.buttonStyle), y.textContent = `Start new ${i} at this URI`, y.addEventListener("click", function(e) {
			let t = _.value.replace(" ", "%20");
			t.slice(-1) !== "/" && (t += "/"), r(null, t);
		}), d = d.filter(function(e) {
			return !f.store.holds(e, v.rdf("type"), v.space("MasterWorkspace"));
		});
		let b, S, C, w, E, D, O, k = "height: 3em; margin: 1em; padding: 1em white; border-radius: 0.3em;", A = `${k}border: 0px;`;
		for (let t = 0; t < d.length; t++) {
			E = d[t], w = e.createElement("tr"), t === 0 && ((b = e.createElement("td")).setAttribute("rowspan", `${d.length}`), b.textContent = "Choose a workspace for this:", b.setAttribute("style", "vertical-align:middle;"), w.appendChild(b)), S = e.createElement("td"), D = f.store.anyValue(E, v.ui("style")), D ||= `color: black ; background-color: #${(E.uri.split("").reduce(function(e, t) {
				return (e = (e << 5) - e + t.charCodeAt(0)) & e;
			}, 0) & 0xffffff | 0xc0c0c0).toString(16)};`, S.setAttribute("style", A + D), w.target = E.uri;
			let n = f.store.any(E, v.rdfs("label"));
			n ||= E.uri.split("/").slice(-1)[0] || E.uri.split("/").slice(-2)[0], S.textContent = n || "???", w.appendChild(S), t === 0 && ((C = e.createElement("td")).setAttribute("rowspan", `${d.length}1`), C.setAttribute("style", "width:50%;"), w.appendChild(C)), m.appendChild(w), O = f.store.any(E, v.rdfs("comment")), O = O ? O.value : "Use this workspace", S.addEventListener("click", function(t) {
				C.textContent = O ? O.value : "", C.setAttribute("style", A + D);
				let n = e.createElement("button");
				n.textContent = "Continue";
				let i = u(E);
				_.value = i, n.addEventListener("click", function(e) {
					n.disabled = !0, r(E, i), n.textContent = "---->";
				}, !0), C.appendChild(n);
			}, !0);
		}
		let j = e.createElement("tr");
		(S = e.createElement("td")).setAttribute("style", k), S.textContent = "+ Make a new workspace", S.addEventListener("click", async function(r) {
			let i = m.appendChild(e.createElement("tr")), a = i.appendChild(e.createElement("td"));
			a.setAttribute("colspan", "3"), a.style.padding = "0.5em";
			let o = await x(e, f.store, a, v.solid("URL"), v.space("Workspace"), "Workspace");
			if (!o) {
				i.remove();
				return;
			}
			let s = encodeURI(o), c = T(n.preferencesFile), l = [t(n.me, v.space("workspace"), c, n.preferencesFile), t(c, v.space("uriPrefix"), s, n.preferencesFile)];
			if (!f.store.updater) throw Error("store has no updater");
			await f.store.updater.update([], l);
		}), j.appendChild(S), m.appendChild(j);
	}).catch((e) => {
		s.appendChild(b(c.dom, e));
	}), s;
}
function K(e, t, n) {
	let r = function(e, t) {
		n(e, t);
	}, i = e.createElement("div"), a = e.createElement("button");
	return a.setAttribute("type", "button"), i.appendChild(a), a.innerHTML = `Make new ${t.noun}`, a.addEventListener("click", (n) => {
		i.appendChild(G(e, t, r));
	}, !1), i.appendChild(a), i;
}
async function q() {
	try {
		let e = l.currentUser();
		if (!e) return [];
		let { preferencesFile: t, preferencesFileError: n } = await F({});
		if (!t || n) throw Error(n);
		return f.store.each(e, v.rdf("type"), null, t.doc());
	} catch (e) {
		m("Unable to fetch your preferences - this was the error: ", e);
	}
	return [];
}
async function J(e) {
	let t = await q();
	return e.filter((e) => function(e, t) {
		return (e.audience || []).reduce((e, n) => e && !!t.find((e) => e.equals(n)), !0);
	}(e, t));
}
export { F as ensureLoadedPreferences, I as ensureLoadedProfile, P as ensureLoggedIn, J as filterAvailablePanes, L as findAppInstances, q as getUserRoles, W as loginStatusBox, K as newAppInstance, z as registrationControl, V as registrationList, B as renderScopeHeadingRow, U as renderSignInPopup, R as scopeLabel, G as selectWorkspace };

//# sourceMappingURL=login.esm.js.map