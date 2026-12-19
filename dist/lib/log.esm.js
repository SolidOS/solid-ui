var e = /* @__PURE__ */ function(e) {
	return e[e.Error = 1] = "Error", e[e.Warning = 2] = "Warning", e[e.Message = 4] = "Message", e[e.Success = 8] = "Success", e[e.Info = 16] = "Info", e[e.Debug = 32] = "Debug", e[e.All = 63] = "All", e;
}({}), t = 7, n = !1, r = document, i = window;
function a(e, i = 4, a = "mesg") {
	if (t & i) {
		if (r !== void 0) {
			let t = r.getElementById("status");
			if (!t) return;
			let i = r.createElement("span");
			i.setAttribute("class", a);
			let o = /* @__PURE__ */ new Date();
			i.innerHTML = `${o.getHours()}:${o.getMinutes()}:${o.getSeconds()} [${a}] ${v(e)}<br/>`, n ? t.insertBefore(i, t.firstChild) : t.appendChild(i);
		} else typeof console < "u" && console.log(e);
	}
}
function o(e) {
	a(e);
}
function s(e) {
	a(e, 2, "warn");
}
function c(e) {
	a(e, 32, "dbug");
}
function l(e) {
	a(e, 16, "info");
}
function u(e) {
	a(e, 1, "eror");
}
function d(e) {
	a(e, 8, "good");
}
function f(e) {
	i && i.alert !== void 0 ? i.alert(e) : s(e);
}
function p() {
	let e = r?.getElementById("status");
	e && (e.innerHTML = "");
}
function m(e) {
	t = 63, c("Log level is now " + e), t = e;
}
function h() {
	if (!r) return;
	let e = t;
	t = 63, c(r?.body?.innerHTML || ""), t = e;
}
function g() {
	n = !0;
}
function _() {
	n = !1;
}
function v(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function y(e, t) {
	i = e, r = t;
}
export { e as LogLevel, f as alert, p as clear, c as debug, h as dumpHTML, u as error, v as escapeForXML, l as info, g as logAscending, _ as logDescending, o as msg, y as setInternals, m as setLevel, d as success, s as warn };

//# sourceMappingURL=log.esm.js.map