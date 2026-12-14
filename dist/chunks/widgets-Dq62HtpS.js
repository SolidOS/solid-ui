import { B as e, E as t, F as n, G as r, L as i, N as a, T as o, U as s, W as c, j as l, l as u, t as d, v as f, w as p, z as m } from "./solidLogicSingleton.esm-CLX1dflz.js";
import { i as h, n as g, t as _ } from "./square-arrow-out-up-right-Btefs1T1.js";
import { a as v, c as y, f as b, i as x, n as S, o as C, p as w, s as T, t as E, u as D } from "./style-CKfB4jkJ.js";
import { r as O, t as k } from "./index.esm-dt5gptsg.js";
import "./error-state-aGnkkdj2.js";
// node_modules/escape-html/index.js
var A = /* @__PURE__ */ s(((e, t) => {
	var n = /["'&<>]/;
	t.exports = r;
	function r(e) {
		var t = "" + e, r = n.exec(t);
		if (!r) return t;
		var i, a = "", o = 0, s = 0;
		for (o = r.index; o < t.length; o++) {
			switch (t.charCodeAt(o)) {
				case 34:
					i = "&quot;";
					break;
				case 38:
					i = "&amp;";
					break;
				case 39:
					i = "&#39;";
					break;
				case 60:
					i = "&lt;";
					break;
				case 62:
					i = "&gt;";
					break;
				default: continue;
			}
			s !== o && (a += t.substring(s, o)), s = o + 1, a += i;
		}
		return s === o ? a : a + t.substring(s, o);
	}
})), j = [];
for (let e = 0; e < 256; ++e) j.push((e + 256).toString(16).slice(1));
function M(e, t = 0) {
	return (j[e[t + 0]] + j[e[t + 1]] + j[e[t + 2]] + j[e[t + 3]] + "-" + j[e[t + 4]] + j[e[t + 5]] + "-" + j[e[t + 6]] + j[e[t + 7]] + "-" + j[e[t + 8]] + j[e[t + 9]] + "-" + j[e[t + 10]] + j[e[t + 11]] + j[e[t + 12]] + j[e[t + 13]] + j[e[t + 14]] + j[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/rng.js
var N = /* @__PURE__ */ new Uint8Array(16);
function P() {
	return crypto.getRandomValues(N);
}
// node_modules/uuid/dist/v4.js
function F(e, t, n) {
	return !t && !e && crypto.randomUUID ? crypto.randomUUID() : ee(e, t, n);
}
function ee(e, t, n) {
	e ||= {};
	let r = e.random ?? e.rng?.() ?? P();
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return M(r);
}
// src/widgets/dragAndDrop.js
var I = /* @__PURE__ */ r(u());
function L(e, t, n) {
	let r = function(e) {
		return e.split("\n").map((e) => e.trim()).filter((e) => e && e[0] !== "#");
	}, i = function(e) {
		e.preventDefault(), e.stopPropagation(), e.dataTransfer.dropEffect = "copy";
	}, a = function(e) {
		e.preventDefault(), e.stopPropagation(), g("dragenter event dropEffect: " + e.dataTransfer.dropEffect), this.localStyle && (this.savedStyle ||= E.dragEvent), e.dataTransfer.dropEffect = "link", g("dragenter event dropEffect 2: " + e.dataTransfer.dropEffect);
	}, o = function(e) {
		e.stopPropagation(), g("dragleave event dropEffect: " + e.dataTransfer.dropEffect), this.localStyle = this.savedStyle ? this.savedStyle : E.dropEvent;
	}, s = function(e) {
		e.preventDefault && e.preventDefault(), e.stopPropagation && e.stopPropagation(), g("Drop event. dropEffect: " + e.dataTransfer.dropEffect), g("Drop event. types: " + (e.dataTransfer.types ? e.dataTransfer.types.join(", ") : "NOPE"));
		let i = null, a;
		if (e.dataTransfer.types) {
			for (let t = 0; t < e.dataTransfer.types.length; t++) {
				let o = e.dataTransfer.types[t];
				if (o === "text/uri-list") i = r(e.dataTransfer.getData(o)), g("Dropped text/uri-list: " + i);
				else if (o === "text/plain") a = e.dataTransfer.getData(o);
				else if (o === "Files" && n) {
					let t = e.dataTransfer.files;
					for (let e = 0; t[e]; e++) {
						let n = t[e];
						g("Filename: " + n.name + ", type: " + (n.type || "n/a") + " size: " + n.size + " bytes, last modified: " + (n.lastModifiedDate ? n.lastModifiedDate.toLocaleDateString() : "n/a"));
					}
					n(t);
				}
			}
			let t = a ? a.trim() : "";
			i === null && t && t.slice(0, 4) === "http" && (i = [t], g("Warning: Poor man's drop: using text for URI"));
		} else i = r(e.dataTransfer.getData("Text")), g("WARNING non-standard drop event: " + i[0]);
		return g("Dropped URI list (2): " + i), i && t(i), this.localStyle = E.restoreStyle, !1;
	};
	(function(e) {
		e || g("@@@ addTargetListeners: ele " + e), e.addEventListener("dragover", i), e.addEventListener("dragenter", a), e.addEventListener("dragleave", o), e.addEventListener("drop", s);
	})(e, t);
}
function te(e, t) {
	e.setAttribute("draggable", "true"), e.addEventListener("dragstart", function(n) {
		e.style.fontWeight = "bold", n.dataTransfer.setData("text/uri-list", t.uri), n.dataTransfer.setData("text/plain", t.uri), n.dataTransfer.setData("text/html", e.outerHTML), g("Dragstart: " + e + " -> " + t + "de: " + n.dataTransfer.dropEffect);
	}, !1), e.addEventListener("drag", function(e) {
		e.preventDefault(), e.stopPropagation();
	}, !1), e.addEventListener("dragend", function(n) {
		e.style.fontWeight = "normal", g("Dragend dropeffect: " + n.dataTransfer.dropEffect), g("Dragend: " + e + " -> " + t);
	}, !1);
}
function ne(e, t, n, r, i) {
	let a = function(e, t) {
		let n = t?.response?.status ?? t?.status, r = t?.message || String(t), i = `Upload failed while putting ${e}`;
		return n === 413 ? `${i}: storage quota was exceeded. ${r}` : n ? `${i} (HTTP ${n}). ${r}` : `${i}. ${r}`;
	};
	for (let o = 0; t[o]; o++) {
		let s = t[o];
		g(" dropped: Filename: " + s.name + ", type: " + (s.type || "n/a") + " size: " + s.size + " bytes, last modified: " + (s.lastModifiedDate ? s.lastModifiedDate.toLocaleDateString() : "n/a"));
		let c = new FileReader();
		c.onload = function(t) {
			return function(o) {
				let s = o.target.result, c = "";
				g(" File read byteLength : " + s.byteLength);
				let l = t.type;
				if (!t.type || t.type === "") {
					if (l = I.lookup(t.name), !l) {
						let e = "Filename needs to have an extension which gives a type we know: " + t.name;
						throw g(e), alert(e), Error(e);
					}
				} else {
					let e = I.extension(t.type);
					e && e !== "false" && !t.name.endsWith("." + e) && t.type !== I.lookup(t.name) && (c = "_." + e);
				}
				let u = t.type.startsWith("image/") && r || n, d = u + (u.endsWith("/") ? "" : "/") + encodeURIComponent(t.name) + c;
				e.webOperation("PUT", d, {
					data: s,
					contentType: l
				}).then((e) => {
					g(" Upload: put OK: " + d), i(t, d);
				}, (e) => {
					let t = a(d, e);
					throw g(t), alert(t), Error(t);
				});
			};
		}(s), c.readAsArrayBuffer(s);
	}
}
// src/widgets/error.ts
function R(e, t, n, r) {
	let i = e.createElement("div"), a = r || t instanceof Error ? t : null;
	return a ? (console.error(`errorMessageBlock: ${a} at: ${a.stack || "??"}`, a), i.textContent = a.message) : i.textContent = t, i.appendChild(G(e, () => {
		i.parentNode && i.parentNode.removeChild(i);
	})).style = E.errorCancelButton, i.setAttribute("style", E.errorMessageBlockStyle), i.style.backgroundColor = n || S.defaultErrorBackgroundColor, i;
}
// src/lib/iconBase.ts
var re = "https://solidos.github.io/solid-ui/src", z = typeof module < "u" && module.scriptURI ? {
	iconBase: module.scriptURI.slice(0, module.scriptURI.lastIndexOf("/")) + "/icons/",
	originalIconBase: module.scriptURI.slice(0, module.scriptURI.lastIndexOf("/")) + "/originalIcons/"
} : typeof $SolidTestEnvironment < "u" && $SolidTestEnvironment.iconBase ? {
	iconBase: $SolidTestEnvironment.iconBase,
	originalIconBase: $SolidTestEnvironment.originalIconBase
} : {
	iconBase: re + "/icons/",
	originalIconBase: re + "/originalIcons/"
};
g("   icons.iconBase is set to : " + z.iconBase);
var ie = z.iconBase;
z.originalIconBase;
// src/widgets/peoplePicker.js
var B = /* @__PURE__ */ r(A()), V = d.store, ae = class {
	constructor(e, t, n, r) {
		this.options = r || {}, this.element = e, this.typeIndex = t, this.groupPickedCb = n, this.selectedgroup = this.options.selectedgroup, this.onSelectGroup = this.onSelectGroup.bind(this);
	}
	render() {
		let e = document.createElement("div");
		if (e.style.maxWidth = "350px", e.style.minHeight = "200px", e.style.outline = "1px solid black", e.style.display = "flex", this.selectedgroup) {
			e.style.flexDirection = "column";
			let t = document.createElement("div");
			new se(t, this.selectedgroup).render();
			let n = document.createElement("button");
			n.textContent = (0, B.default)("Change group"), n.addEventListener("click", (e) => {
				this.selectedgroup = null, this.render();
			}), e.appendChild(t), e.appendChild(n);
		} else this.findAddressBook(this.typeIndex).then(({ book: t }) => {
			let n = document.createElement("button");
			n.textContent = (0, B.default)("Pick an existing group"), n.style.margin = "auto", n.addEventListener("click", (n) => {
				new oe(e, t, this.onSelectGroup).render();
			});
			let r = document.createElement("button");
			r.textContent = (0, B.default)("Create a new group"), r.style.margin = "auto", r.addEventListener("click", (e) => {
				this.createNewGroup(t, this.options.defaultNewGroupName).then(({ group: e }) => {
					new ce(this.element, t, e, this.onSelectGroup).render();
				}).catch((e) => {
					this.element.appendChild(R(document, (0, B.default)(`Error creating a new group. (${e})`)));
				});
			}), e.appendChild(n), e.appendChild(r), this.element.innerHTML = "", this.element.appendChild(e);
		}).catch((e) => {
			this.element.appendChild(R(document, (0, B.default)(`Could find your groups. (${e})`)));
		});
		return this.element.innerHTML = "", this.element.appendChild(e), this;
	}
	findAddressBook(e) {
		return new Promise((t, n) => {
			V.fetcher.nowOrWhenFetched(e, (r, i) => {
				if (!r) return n(i);
				let a = V.any(null, f.solid("forClass"), f.vcard("AddressBook"));
				if (!a) return n(/* @__PURE__ */ Error("no address book registered in the solid type index " + e));
				let o = V.any(a, f.solid("instance"));
				if (!o) return n(/* @__PURE__ */ Error("incomplete address book registration"));
				V.fetcher.load(o).then(function(e) {
					return t({ book: o });
				}).catch(function(e) {
					return n(/* @__PURE__ */ Error("Could not load address book " + e));
				});
			});
		});
	}
	createNewGroup(e, n) {
		let { groupIndex: r, groupContainer: i } = fe(e), a = o(`${i.uri}${F().slice(0, 8)}.ttl#this`), s = n || "Untitled Group", c = [a.doc(), r].map((n) => {
			let i = t(a, f.rdf("type"), f.vcard("Group"), n), o = t(a, f.vcard("fn"), s, a.doc(), n), c = t(e, f.vcard("includesGroup"), a, n), l = n.equals(r) ? [
				i,
				o,
				c
			] : [i, o];
			return de(n.uri, { toIns: l }).then(() => {
				l.forEach((e) => {
					V.add(e);
				});
			});
		});
		return Promise.all(c).then(() => ({ group: a })).catch((e) => {
			throw g("Could not create new group.  PATCH failed " + e), Error(`Couldn't create new group.  PATCH failed for (${e.xhr ? e.xhr.responseURL : ""} )`);
		});
	}
	onSelectGroup(e) {
		this.selectedgroup = e, this.groupPickedCb(e), this.render();
	}
}, oe = class {
	constructor(e, t, n) {
		this.element = e, this.book = t, this.onSelectGroup = n;
	}
	render() {
		return this.loadGroups().then((e) => {
			let t = document.createElement("div");
			t.style.display = "flex", t.style.flexDirection = "column", e.forEach((e) => {
				let n = document.createElement("button");
				n.addEventListener("click", this.handleClickGroup(e)), new se(n, e).render(), t.appendChild(n);
			}), this.element.innerHTML = "", this.element.appendChild(t);
		}).catch((e) => {
			this.element.appendChild(R(document, (0, B.default)(`There was an error loading your groups. (${e})`)));
		}), this;
	}
	loadGroups() {
		return new Promise((e, t) => {
			let { groupIndex: n } = fe(this.book);
			V.fetcher.nowOrWhenFetched(n, (n, r) => n ? e(V.each(this.book, f.vcard("includesGroup"))) : t(r));
		});
	}
	handleClickGroup(e) {
		return (t) => {
			this.onSelectGroup(e);
		};
	}
}, se = class {
	constructor(e, t) {
		this.element = e, this.group = t;
	}
	render() {
		let e = document.createElement("div");
		return e.textContent = (0, B.default)(ue(this.group, f.vcard("fn"), `[${this.group.value}]`)), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
}, ce = class {
	constructor(e, t, n, r, i) {
		this.element = e, this.book = t, this.group = n, this.onGroupChanged = (e, t, n) => {
			i && i(e, t, n);
		}, this.groupChangedCb = i, this.doneBuildingCb = r;
	}
	refresh() {}
	render() {
		let e = document.createElement("div");
		e.style.maxWidth = "350px", e.style.minHeight = "200px", e.style.outline = "1px solid black", e.style.display = "flex", e.style.flexDirection = "column", L(e, (e) => {
			e.forEach((e) => {
				this.add(e).catch((e) => {
					this.element.appendChild(R(document, (0, B.default)(`Could not add the given WebId. (${e})`)));
				});
			});
		});
		let t = document.createElement("input");
		t.type = "text", t.value = ue(this.group, f.vcard("fn"), "Untitled Group"), t.addEventListener("change", (e) => {
			this.setGroupName(e.target.value).catch((e) => {
				this.element.appendChild(R(document, `Error changing group name. (${e})`));
			});
		});
		let n = document.createElement("label");
		if (n.textContent = (0, B.default)("Group Name:"), n.appendChild(t), e.appendChild(n), V.any(this.group, f.vcard("hasMember"))) V.match(this.group, f.vcard("hasMember")).forEach((t) => {
			let n = t.object, r = document.createElement("div");
			new le(r, n, this.handleRemove(n)).render(), e.appendChild(r);
		});
		else {
			let t = document.createElement("p");
			t.textContent = B.default`
        To add someone to this group, drag and drop their WebID URL onto the box.
      `, e.appendChild(t);
		}
		let r = document.createElement("button");
		return r.textContent = (0, B.default)("Done"), r.addEventListener("click", (e) => {
			this.doneBuildingCb(this.group);
		}), e.appendChild(r), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
	add(e) {
		return new Promise((t, n) => {
			V.fetcher.nowOrWhenFetched(e, (r, i) => {
				if (!r) return this.onGroupChanged(i), n(i);
				let a = o(e), s = V.any(a, f.rdf("type"));
				return !s || !s.equals(f.foaf("Person")) ? n(/* @__PURE__ */ Error(`Only people supported right now. (tried to add something of type ${s.value})`)) : t(a);
			});
		}).then((e) => {
			let n = t(this.group, f.vcard("hasMember"), e);
			return V.holdsStatement(n) ? e : de(this.group.doc().uri, { toIns: [n] }).then(() => {
				n.why = this.group.doc(), V.add(n), this.onGroupChanged(null, "added", e), this.render();
			});
		});
	}
	handleRemove(e) {
		return (n) => {
			let r = t(this.group, f.vcard("hasMember"), e);
			return de(this.group.doc().uri, { toDel: [r] }).then(() => (V.remove(r), this.onGroupChanged(null, "removed", e), this.render(), !0)).catch((t) => {
				let n = V.any(e, f.foaf("name")), r = n && n.value ? `Could not remove ${n.value}. (${t})` : `Could not remove ${e.value}. (${t})`;
				throw Error(r);
			});
		};
	}
	setGroupName(e) {
		let { groupIndex: n } = fe(this.book), r = [this.group.doc(), n].map((n) => {
			let r = V.match(this.group, f.vcard("fn"), null, n), i = t(this.group, f.vcard("fn"), p(e));
			return de(n.value, {
				toDel: r,
				toIns: [i]
			}).then((e) => {
				V.removeStatements(r), i.why = n, V.add(i);
			});
		});
		return Promise.all(r);
	}
}, le = class {
	constructor(e, t, n) {
		this.webIdNode = t, this.element = e, this.handleRemove = n;
	}
	render() {
		let e = document.createElement("div");
		e.style.display = "flex";
		let t = ue(this.webIdNode, f.foaf("img"), ie + "noun_15059.svg"), n = document.createElement("img");
		n.src = (0, B.default)(t), n.width = "50", n.height = "50", n.style.margin = "5px";
		let r = ue(this.webIdNode, f.foaf("name"), `[${this.webIdNode}]`), i = document.createElement("span");
		i.innerHTML = (0, B.default)(r), i.style.flexGrow = "1", i.style.margin = "auto 0";
		let a = document.createElement("button");
		return a.textContent = "Remove", a.addEventListener("click", (e) => this.handleRemove().catch((e) => {
			this.element.appendChild(R(document, (0, B.default)(`${e}`)));
		})), a.style.margin = "5px", e.appendChild(n), e.appendChild(i), e.appendChild(a), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
};
function ue(e, t, n) {
	let r = V.any(e, t);
	return r ? r.value : n;
}
function de(e, { toDel: t, toIns: n }) {
	return new Promise((e, r) => {
		V.updater.update(t, n, (t, n, i) => {
			if (!n) return r(/* @__PURE__ */ Error(`PATCH failed for resource <${t}>: ${i}`));
			e();
		});
	});
}
function fe(e) {
	return {
		groupIndex: V.any(e, f.vcard("groupIndex")),
		groupContainer: V.sym(e.dir().uri + "Group/")
	};
}
// src/lib/newperson.js
var pe = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEzLjAxNTcgOS4yNzM2M0MxNC4yOTU0IDguMzQwMzEgMTUuMTI4OCA2LjgyOTg0IDE1LjEyODggNS4xMjgyQzE1LjEyODggMi4zMDA1MSAxMi44MjgzIDAgMTAuMDAwNiAwQzcuMTcyODkgMCA0Ljg3MjM4IDIuMzAwNTEgNC44NzIzOCA1LjEyODJDNC44NzIzOCA2LjgyOTg0IDUuNzA1NyA4LjM0MDMxIDYuOTg1NDcgOS4yNzM2M0MzLjgwNDIyIDEwLjQ5MSAxLjUzOTA2IDEzLjU3NTQgMS41MzkwNiAxNy4xNzk1QzEuNTM5MDYgMTguNzM0NyAyLjgwNDM0IDIwIDQuMzU5NTcgMjBIMTUuNjQxNkMxNy4xOTY4IDIwIDE4LjQ2MjEgMTguNzM0NyAxOC40NjIxIDE3LjE3OTVDMTguNDYyMSAxMy41NzU0IDE2LjE5NyAxMC40OTEgMTMuMDE1NyA5LjI3MzYzWk02LjQxMDg2IDUuMTI4MkM2LjQxMDg2IDMuMTQ4ODMgOC4wMjEyMSAxLjUzODQ4IDEwLjAwMDYgMS41Mzg0OEMxMS45OCAxLjUzODQ4IDEzLjU5MDMgMy4xNDg4MyAxMy41OTAzIDUuMTI4MkMxMy41OTAzIDcuMTA3NTggMTEuOTggOC43MTc5NyAxMC4wMDA2IDguNzE3OTdDOC4wMjEyMSA4LjcxNzk3IDYuNDEwODYgNy4xMDc1OCA2LjQxMDg2IDUuMTI4MlpNMTUuNjQxNiAxOC40NjE1SDQuMzU5NTdDMy42NTI2NiAxOC40NjE1IDMuMDc3NTQgMTcuODg2NCAzLjA3NzU0IDE3LjE3OTVDMy4wNzc1NCAxMy4zNjIgNi4xODMxNiAxMC4yNTY0IDEwLjAwMDYgMTAuMjU2NEMxMy44MTgxIDEwLjI1NjQgMTYuOTIzNyAxMy4zNjIgMTYuOTIzNyAxNy4xNzk1QzE2LjkyMzcgMTcuODg2NCAxNi4zNDg2IDE4LjQ2MTUgMTUuNjQxNiAxOC40NjE1WiIgZmlsbD0iIzMxNDE1OCIvPgo8L3N2Zz4K", me = (e, t, n) => {
	let r = e.createElement("tr");
	return r.appendChild(e.createElement("td")).appendChild(t), r.subject = n, r;
}, he = (e, t) => {
	e.addEventListener("click", t);
}, ge = (e, t, n) => {
	let r = t.appendChild(e.createElement("div"));
	r.setAttribute("style", E.imageDivStyle), r.appendChild(n), n.setAttribute("draggable", "false");
};
// src/widgets/buttons/iconLinks.ts
function _e(e, t, n) {
	let r = e.createElement("a");
	if (r.setAttribute("href", t.uri), t.uri.startsWith("http") && r.setAttribute("target", "_blank"), n) {
		let t = r.appendChild(e.createElement("img"));
		t.setAttribute("src", n), t.setAttribute("style", "margin: 0.3em;");
	} else {
		r.setAttribute("aria-label", "Open resource");
		let t = r.appendChild(e.createElement("icon-lucide-square-arrow-out-up-right"));
		t.setAttribute("aria-hidden", "true"), t.setAttribute("style", "display: inline-block; width: 1em; height: 1em; margin: 0.2em; color: var(--color-text-secondary, #4A5565);");
	}
	return r;
}
var ve = (e, t, n) => {
	let r = _e(e, n);
	t.appendChild(r).classList.add("HoverControlHide"), t.appendChild(e.createElement("br"));
}, { iconBase: H } = z, ye = H + "noun_1180156.svg", be = H + "noun_1180158.svg";
function xe(e) {
	let t = e && e.statusArea || e && e.div || null;
	if (t) return t;
	let n = e && e.dom;
	if (!n && typeof document < "u" && (n = document), n) {
		let r = n.getElementsByTagName("body")[0];
		return t = n.createElement("div"), r.insertBefore(t, r.firstElementChild), e && (e.statusArea = t), t;
	}
	return null;
}
function Se(e, t) {
	if (!t) return;
	let n = xe(e);
	g("Complaint: " + t), n ? n.appendChild(R(e && e.dom || document, t)) : alert(t);
}
function Ce(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
	return e;
}
function we(e) {
	let t = e.search(/logFile=/), n = e.search(/&rulesFile=/);
	return e.substring(t + 8, n);
}
function Te(e, t) {
	if (!e) return "???";
	let n = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	];
	try {
		let r = (/* @__PURE__ */ new Date()).toISOString();
		return e.slice(0, 10) === r.slice(0, 10) && !t ? e.slice(11, 16) : e.slice(0, 4) === r.slice(0, 4) ? n[parseInt(e.slice(5, 7), 10) - 1] + " " + parseInt(e.slice(8, 10), 10) : e.slice(0, 10);
	} catch (e) {
		return "shortdate:" + e;
	}
}
function Ee(e, t) {
	return t.split("{").map(function(t) {
		let n = t.split("}")[0];
		return t ? ("000" + (e["get" + n]() + ({ Month: 1 }[n] || 0))).slice(-({
			Milliseconds: 3,
			FullYear: 4
		}[n] || 2)) + t.split("}")[1] : "";
	}).join("");
}
function De() {
	return Ee(/* @__PURE__ */ new Date(), "{FullYear}-{Month}-{Date}T{Hours}:{Minutes}:{Seconds}.{Milliseconds}");
}
function Oe() {
	return Ee(/* @__PURE__ */ new Date(), "{Hours}:{Minutes}:{Seconds}.{Milliseconds}");
}
function ke(e, t) {
	let n = O, r = function(e) {
		let t = n.any(e, f.vcard("fn")) || n.any(e, f.foaf("name")) || n.any(e, f.vcard("organization-name"));
		return t ? t.value : null;
	}, i = t.sameTerm(f.foaf("Agent")) ? "Everyone" : r(t);
	if (e.textContent = i || D(t), !i && t.uri) {
		if (!n.fetcher) throw Error("kb has no fetcher");
		n.fetcher.nowOrWhenFetched(t.doc(), void 0, function(n) {
			e.textContent = r(t) || D(t);
		});
	}
}
function Ae(e, t) {
	return t.each(e, f.sioc("avatar")).concat(t.each(e, f.foaf("img"))).concat(t.each(e, f.vcard("logo"))).concat(t.each(e, f.vcard("hasPhoto"))).concat(t.each(e, f.vcard("photo"))).concat(t.each(e, f.foaf("depiction")));
}
var je = {
	"solid:AppProviderClass": "noun_144.svg",
	"solid:AppProvider": "noun_15177.svg",
	"solid:Pod": "noun_Cabinet_1434380.svg",
	"vcard:Group": "noun_339237.svg",
	"vcard:Organization": "noun_143899.svg",
	"vcard:Individual": pe,
	"schema:Person": pe,
	"foaf:Person": pe,
	"foaf:Agent": "noun_98053.svg",
	"acl:AuthenticatedAgent": "noun_99101.svg",
	"prov:SoftwareAgent": "noun_Robot_849764.svg",
	"vcard:AddressBook": "noun_15695.svg",
	"trip:Trip": "noun_581629.svg",
	"meeting:LongChat": "noun_1689339.svg",
	"meeting:Meeting": "noun_66617.svg",
	"meeting:Project": "noun_1036577.svg",
	"ui:Form": "noun_122196.svg",
	"rdfs:Class": "class-rectangle.svg",
	"rdf:Property": "property-diamond.svg",
	"owl:Ontology": "noun_classification_1479198.svg",
	"wf:Tracker": "noun_122196.svg",
	"wf:Task": "noun_17020_gray-tick.svg",
	"wf:Open": "noun_17020_sans-tick.svg",
	"wf:Closed": "noun_17020.svg"
};
function Me(e) {
	let t = e.uri.split("#")[0], n = t.indexOf("//");
	if (n < 0) throw Error("This URI does not have a web site part (origin)");
	let r = t.indexOf("/", n + 2);
	return r < 0 ? t.slice(0) + "/" : t.slice(0, r + 1);
}
function Ne(e) {
	let t = H;
	return typeof e != "string" && e.uri ? e.uri.split("/").length === 4 && !e.uri.split("/")[1] && !e.uri.split("/")[3] ? t + "noun_15177.svg" : e.uri.startsWith("message:") || e.uri.startsWith("mid:") ? t + "noun_480183.svg" : e.uri.startsWith("mailto:") ? t + "noun_567486.svg" : e.uri.startsWith("https:") && e.uri.indexOf("#") < 0 ? Me(e) + "favicon.ico" : null : t + "noun_10636_grey.svg";
}
function Pe(e) {
	let t = O, n = H;
	if (e.sameTerm(f.foaf("Agent")) || e.sameTerm(f.rdf("Resource"))) return n + "noun_98053.svg";
	let r = t.any(e, f.sioc("avatar")) || t.any(e, f.foaf("img")) || t.any(e, f.vcard("logo")) || t.any(e, f.vcard("hasPhoto")) || t.any(e, f.vcard("photo")) || t.any(e, f.foaf("depiction"));
	return r ? r.uri : null;
}
function Fe(e, t, n) {
	let r = O, i = Pe(t);
	if (i) return e.setAttribute("src", i), !0;
	let a = n[t.uri];
	if (a) return e.setAttribute("src", a), e.style = E.classIconStyle, !0;
	let o = Ne(t);
	if (o) return e.setAttribute("src", o), !0;
	let s = r.findTypeURIs(t);
	for (let t in s) if (n[t]) return e.setAttribute("src", n[t]), !1;
	return e.setAttribute("src", H + "noun_10636_grey.svg"), !1;
}
function Ie(e, t) {
	let n = O, r = {};
	for (let e in je) {
		let t = e.split(":")[0], n = e.split(":")[1], a = f[t](n), o = je[e];
		o.startsWith("data:") ? r[a.uri] = o : r[a.uri] = i(o, H);
	}
	if (!Fe(e, t, r) && t.uri) {
		if (!n.fetcher) throw Error("kb has no fetcher");
		n.fetcher.nowOrWhenFetched(t.doc(), void 0, (n) => {
			n && Fe(e, t, r);
		});
	}
}
function Le(e, t) {
	let n = e.createElement("img");
	if (n.style = E.iconStyle, n.setAttribute("src", H + (function(e) {
		if (!e.uri) return !1;
		let t = e.uri.split("/");
		return t.length === 3 || t.length === 4 && t[3] === "";
	}(t) ? "noun_15177.svg" : "noun_681601.svg")), t.uri && t.uri.startsWith("https:") && t.uri.indexOf("#") < 0) {
		let r = e.createElement("object");
		return r.setAttribute("data", Me(t) + "favicon.ico"), r.setAttribute("type", "image/x-icon"), r.appendChild(n), r;
	}
	return Ie(n, t), n;
}
function Re(e, t, n, r, i) {
	function a() {
		t.remove(), i();
	}
	function o() {
		a();
		let e = r();
		if (e && typeof e.then == "function") return e.then(i);
		i();
	}
	let s = e.createElement("div");
	s.style.cssText = E.confirmPopupStyle, s.style.position = "absolute", s.style.top = "-1em", s.style.display = "grid", s.style.gridTemplateColumns = "auto auto";
	let c = e.createElement("div");
	c.style.gridColumn = "1/2", c.style.gridRow = "1";
	let l = e.createElement("div");
	l.style.gridColumn = "1/2", l.style.gridRow = "2";
	let u = G(e, a);
	s.appendChild(u), u.style.gridColumn = "1", u.style.gridRow = "2";
	let d = s.appendChild(e.createElement("button"));
	d.style.cssText = E.buttonStyle, d.style.gridRow = "2", d.style.gridColumn = "2", d.textContent = "Cancel";
	let f = W(e, z.iconBase + "noun_925021.svg", "Delete it");
	s.appendChild(f), f.style.gridRow = "1", f.style.gridColumn = "1";
	let p = s.appendChild(e.createElement("button"));
	return p.style.cssText = E.buttonStyle, p.style.gridRow = "1", p.style.gridColumn = "2", p.textContent = n, s.appendChild(p), f.addEventListener("click", o), p.addEventListener("click", o), d.addEventListener("click", a), s;
}
function U(e, t, n, r, i) {
	function a() {
		let n = "button:not([disabled]), solid-ui-button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", a = [];
		function o(e) {
			if (e.matches("solid-ui-button")) {
				let t = e.shadowRoot?.querySelector("button");
				if (t) {
					t.focus();
					return;
				}
			}
			e.focus();
		}
		if (i) for (let e = t; e; e = e.parentElement) {
			let t = Array.from(e.querySelectorAll(n));
			a.push({
				element: e,
				index: t.indexOf(s)
			});
		}
		function l() {
			if (!i) return;
			if (s.isConnected) {
				o(s);
				return;
			}
			for (let e of a) {
				if (!e.element.isConnected) continue;
				let t = e.element.querySelectorAll(n);
				if (t.length) {
					o(t[Math.min(Math.max(e.index, 0), t.length - 1)]);
					return;
				}
			}
			let e = a.find((e) => e.element.isConnected);
			e && (e.element.tabIndex = -1, e.element.focus());
		}
		let u = e.createElement("div");
		i ? (i.querySelector(":scope > [data-delete-confirmation]")?.remove(), u.setAttribute("data-delete-confirmation", ""), u.setAttribute("role", "dialog"), u.setAttribute("aria-label", c), i.appendChild(u)) : (t.insertBefore(u, s), u.style.position = "relative");
		let d = Re(e, u, c, r, l);
		u.appendChild(d), i && (d.style.position = "static", d.style.top = "", Array.from(d.querySelectorAll("button")).find((e) => e.textContent === "Cancel")?.focus());
	}
	let o = H + "noun_2188_red.svg", s = e.createElement("img");
	s.setAttribute("src", o), s.tabIndex = 0, s.setAttribute("role", "button"), s.setAttribute("style", E.smallButtonStyle), s.style.float = "right";
	let c = "Remove this " + n;
	return s.title = c, s.setAttribute("aria-label", c), s.classList.add("hoverControlHide"), s.addEventListener("click", a), s.addEventListener("keydown", (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), s.click());
	}), t.classList.add("hoverControl"), t.appendChild(s), s.setAttribute("data-testid", "deleteButtonWithCheck"), s;
}
function W(e, t, n, r, i = {
	buttonColor: "Primary",
	needsBorder: !1
}) {
	let a = e.createElement("button");
	if (a.setAttribute("type", "button"), t) {
		let r = a.appendChild(e.createElement("img"));
		r.setAttribute("src", t), r.setAttribute("style", "width: 2em; height: 2em;"), r.title = n, a.setAttribute("style", E.buttonStyle);
	} else a.textContent = n.toLocaleUpperCase(), a.onmouseover = function() {
		i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", E.secondaryButtonNoBorderHover) : a.setAttribute("style", E.secondaryButtonHover) : i.needsBorder ? a.setAttribute("style", E.primaryButtonNoBorderHover) : a.setAttribute("style", E.primaryButtonHover);
	}, a.onmouseout = function() {
		i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", E.secondaryButtonNoBorder) : a.setAttribute("style", E.secondaryButton) : i.needsBorder ? a.setAttribute("style", E.primaryButtonNoBorder) : a.setAttribute("style", E.primaryButton);
	}, i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", E.secondaryButtonNoBorder) : a.setAttribute("style", E.secondaryButton) : i.needsBorder ? a.setAttribute("style", E.primaryButtonNoBorder) : a.setAttribute("style", E.primaryButton);
	return r && a.addEventListener("click", r, !1), a;
}
function G(e, t) {
	let n = W(e, ye, "Cancel", t);
	return n.firstChild && (n.firstChild.style.opacity = "0.3"), n;
}
function ze(e, t) {
	return W(e, be, "Continue", t);
}
function Be(e, t, n, r, i, a) {
	return new Promise(function(t, o) {
		let s = e.createElement("div");
		r ||= f.foaf("name"), a ||= i ? D(i) : "  ";
		let c = a + " " + D(r) + ": ";
		s.appendChild(e.createElement("p")).textContent = c;
		let l = e.createElement("input");
		l.setAttribute("type", "text"), l.setAttribute("size", "100"), l.setAttribute("maxLength", "2048"), l.setAttribute("style", E.textInputStyle), l.select(), s.appendChild(l), n.appendChild(s);
		function u() {
			let e = l.value.trim();
			e ? (s.remove(), t(e)) : (l.setCustomValidity(`Enter ${c.replace(/:\s*$/, "").trim()}.`), l.reportValidity());
		}
		l.addEventListener("input", function() {
			l.setCustomValidity("");
		}, !1), l.addEventListener("keyup", function(e) {
			e.keyCode === 13 && u();
		}, !1), s.appendChild(e.createElement("br")), s.appendChild(G(e, function(e) {
			s.parentNode.removeChild(s), t(null);
		})), s.appendChild(ze(e, function(e) {
			u();
		})), l.focus();
	});
}
var Ve = He;
function He(e, t, n, r) {
	let i = e.createElement("tr");
	r ||= {};
	let a = i.appendChild(e.createElement("td")), o = i.appendChild(e.createElement("td")), s = i.appendChild(e.createElement("td")), c = r.image || Le(e, n);
	a.setAttribute("style", "vertical-align: middle; width:2.5em; padding:0.5em; height: 2.5em;"), o.setAttribute("style", "vertical-align: middle; text-align:left;"), s.setAttribute("style", "vertical-align: middle; width:2em; padding:0.5em; height: 4em;"), a.appendChild(c);
	let l = o.appendChild(e.createElement("div")), u = l.appendChild(e.createElement("span"));
	if (r.title ? u.textContent = r.title : ke(u, n), typeof r.renderNameSuffix == "function") {
		let t = r.renderNameSuffix(n, e);
		if (t) {
			let n = l.appendChild(e.createElement("span"));
			n.setAttribute("style", "margin-left: 0.4em; opacity: 0.8;"), typeof t == "string" ? n.textContent = t : n.appendChild(t);
		}
	}
	if (typeof r.renderSupportingInfo == "function") {
		let t = r.renderSupportingInfo(n, e);
		if (t) {
			let n = o.appendChild(e.createElement("div"));
			n.setAttribute("style", "font-size: 90%; opacity: 0.8;"), typeof t == "string" ? n.textContent = t : n.appendChild(t);
		}
	}
	return r.deleteFunction && U(e, s, r.noun || "one", r.deleteFunction, r.confirmationContainer), n.uri && (r.link !== !1 && (s.appendChild(_e(e, n)).classList.add("HoverControlHide"), s.appendChild(e.createElement("br"))), r.draggable !== !1 && (c.setAttribute("draggable", "false"), te(i, n))), i.subject = n, i;
}
function Ue(e, t, n, r) {
	let i = t.appendChild(e.createElement("div"));
	n ? i.textContent = n : ke(i, r);
}
function We(e, t, n, r) {
	let i = t.appendChild(e.createElement("div"));
	i.setAttribute("style", E.linkDivStyle), r.deleteFunction && U(e, i, r.noun || "one", r.deleteFunction, r.confirmationContainer), n.uri && (r.link !== !1 && ve(e, i, n), te(t, n));
}
function Ge(e, t, n) {
	let r = e.createElement("div");
	return r.setAttribute("style", E.renderAsDivStyle), n ||= {}, ge(e, r, n.image || Le(e, t)), Ue(e, r, n.title, t), We(e, r, t, n), n.clickable && n.onClickFunction && he(r, n.onClickFunction), n.wrapInATR ? me(e, r, t) : r;
}
function Ke(e) {
	if (e.refresh) e.refresh();
	else for (let t = 0; t < e.children.length; t++) Ke(e.children[t]);
}
function qe(e, n, r, i = {}) {
	let a = /* @__PURE__ */ new Set(), s = !!(i.renderSupportingInfo || i.renderNameSuffix), c = i.refreshOnDocumentLoad ?? !0, l = function(e) {
		let r = x.updater;
		if (!r) throw Error("kb has no updater");
		return new Promise((i) => r.update(t(n, y, e, h), [], function(e, t, n, r) {
			t ? d() : Se(void 0, "Error deleting one: " + n), i();
		}));
	};
	function u(t) {
		let n = t, r = { noun: b };
		if (r.renderSupportingInfo = i.renderSupportingInfo, r.renderNameSuffix = i.renderNameSuffix, r.confirmationContainer = i.confirmationContainer, s && c && t?.uri && x.fetcher) {
			let e = t.doc(), n = e?.uri ? x.fetcher.requested?.[e.uri] : void 0, r = n !== "done" && n !== "failed";
			e?.uri && r && !a.has(e.uri) && (a.add(e.uri), x.fetcher.nowOrWhenFetched(e, void 0, () => {
				a.delete(e.uri), d();
			}));
		}
		return _ && (r.deleteFunction = function() {
			return l(n);
		}), Ve(e, y, t, r);
	}
	let d = function() {
		let e = x.each(n, y);
		e.sort(), T(E, e, u, s ? function(e, t) {
			return u(t);
		} : void 0);
	};
	function p(e) {
		let r = [];
		if (e.forEach(function(e) {
			let i = o(e);
			g("Dropped on attachemnt " + e), r.push(t(n, y, i, h));
		}), !x.updater) throw Error("kb has no updater");
		x.updater.update([], r, function(e, t, n, r) {
			t ? d() : Se(void 0, "Error adding one: " + n);
		});
	}
	function m(e) {
		ne(x.fetcher, e, i.uploadFolder?.uri, i.uploadFolder?.uri, function(e, r) {
			let i = [t(n, y, x.sym(r), h)];
			if (!x.updater) throw Error("kb has no updater");
			x.updater.update([], i, function(e, t, n, r) {
				t ? d() : Se(void 0, "Error adding link to uploaded file: " + n);
			});
		});
	}
	let h = i.doc || n.doc();
	i.modify === void 0 && (i.modify = !0);
	let _ = i.modify, v = i.promptIcon || H + "noun_748003.svg", y = i.predicate || f.wf("attachment"), b = i.noun || "attachment", x = O, S = r.appendChild(e.createElement("table"));
	S.setAttribute("style", "margin-top: 1em; margin-bottom: 1em;");
	let C = S.appendChild(e.createElement("tr")), w = C.appendChild(e.createElement("td")), E = C.appendChild(e.createElement("td")).appendChild(e.createElement("table"));
	if (E.appendChild(e.createElement("tr")), S.refresh = d, d(), _) {
		let t = W(e, v, "Drop attachments here");
		w.appendChild(t);
		let n = i.uploadFolder ? m : null;
		L(t, p, n);
		let r = t.querySelector("img");
		if (r && L(r, p, n), L(w, p, n), i.uploadFolder) {
			let t = dt(e, m);
			w.appendChild(t);
		}
	}
	return S;
}
function Je(e) {
	e.preventDefault(), e.stopPropagation();
	let t = v(e).getAttribute("href");
	if (!t) return g("openHrefInOutlineMode: No href found!\n");
	let n = window.document;
	n.outlineManager ? n.outlineManager.GotoSubject(O.sym(t), !0, void 0, !0, void 0) : window && window.panes && window.panes.getOutliner ? window.panes.getOutliner().GotoSubject(O.sym(t), !0, void 0, !0, void 0) : g("ERROR: Can't access outline manager in this config");
}
function Ye(e) {
	if (e.uri === void 0) return;
	let t = e.uri;
	if (t.slice(0, 7) !== "http://") return;
	t = t.slice(7);
	let n = t.indexOf("#");
	if (n >= 0) t = t.slice(0, n);
	else {
		let e = t.lastIndexOf("/");
		if (e < 0) return;
		t = t.slice(0, e);
	}
	return O.sym("http://tabulator.org/wiki/annnotation/" + t);
}
function Xe() {
	let e = {};
	return O.statementsMatching(void 0, f.rdf("type"), void 0).forEach(function(t) {
		t.object.value && (e[t.object.value] = !0);
	}), O.statementsMatching(void 0, f.rdfs("subClassOf"), void 0).forEach(function(t) {
		t.object.value && (e[t.object.value] = !0), t.subject.value && (e[t.subject.value] = !0);
	}), O.each(void 0, f.rdf("type"), f.rdfs("Class")).forEach(function(t) {
		t.value && (e[t.value] = !0);
	}), e;
}
function Ze(e) {
	let t = {}, n = {}, r = {}, i = 0, a = 0, o = 0, s = e.predicateIndex;
	for (let e in s) s[e][0].object.termType === "Literal" ? (n[e] = !0, a++) : (r[e] = !0, i++);
	let c = e.each(void 0, f.rdf("type"), f.rdf("Property"));
	for (let e = 0; e < c.length; e++) {
		let t = c[e].toNT();
		!r[t] && !n[t] && (n[t] = !0, r[t] = !0, o++);
	}
	return t.op = r, t.dp = n, w(`propertyTriage: ${i} non-lit, ${a} literal. ${o} unknown.`), t;
}
function Qe(e, t) {
	let n = e.createElement("button");
	return n.setAttribute("type", "button"), n.textContent = "Goto " + D(t), n.addEventListener("click", function(n) {
		e.outlineManager.GotoSubject(t, !0, void 0, !0, void 0);
	}, !0), n;
}
function $e(e, t) {
	let n = e.createElement("button");
	return n.setAttribute("type", "button"), n.textContent = "✕", n.addEventListener("click", function(e) {
		t.parentNode.removeChild(t);
	}, !0), n;
}
function et(e, t, n, r, i, a, o, s, c) {
	return tt(e.createElement("div"), e, t, n, r, i, a, o, s, c);
}
function tt(e, t, n, r, i, a, o, s, c, l) {
	let u = "border: 0.1em solid #ddd; border-bottom: none; width: 95%; height: 2em; padding: 0.5em;", d = null;
	e.innerHTML = "";
	let f = function(e, o) {
		let f, p, m = function() {
			let e = a ? n.each(void 0, i, o) : n.each(o, i);
			_.setAttribute("class", e.length === 0 ? "hideTillHover" : ""), p.setAttribute("src", s.connectIcon || H + "noun_25830.svg"), p.setAttribute("title", e.length ? e.length : "attach");
		};
		f = nt.twoLine.widgetForClass(r)(t, o), f.setAttribute("style", u);
		let h = t.createElement("div");
		h.setAttribute("class", "hideTillHover"), h.setAttribute("style", "float:right; width:10%");
		let g = t.createElement("a");
		g.setAttribute("href", o.uri), g.setAttribute("style", "float:right"), h.appendChild(g).textContent = ">", e.appendChild(h);
		let _ = t.createElement("div");
		return _.setAttribute("style", (a ? "float:left;" : "float:right;") + " width:30px;"), p = t.createElement("img"), m(), _.appendChild(p), e.appendChild(_), f.addEventListener("click", function(e) {
			d === f ? (f.setAttribute("style", u), d = null) : (d && d.setAttribute("style", u), f.setAttribute("style", u + "background-color: #ccc; color:black;"), d = f), c(o, e, d === f), m();
		}, !1), p.addEventListener("click", function(e) {
			l(o, e, a, m);
		}, !1), e.appendChild(f), e;
	};
	for (let n = 0; n < o.length; n++) {
		let r = t.createElement("div");
		e.appendChild(r), f(r, o[n]);
	}
	return e;
}
var nt = {};
function rt(e, t) {
	let n = e.createElement("div");
	return n.textContent = D(t), n;
}
function it(e) {
	let t = nt.twoLine[e.uri], n = O;
	if (t) return t;
	let r = n.findSuperClassesNT(e);
	for (let e in r) if (t = nt.twoLine[n.fromNT(e).uri]) return t;
	return nt.twoLine[""];
}
function at(e, t) {
	let n = "", r = function(e) {
		let r = O.any(t, f.qu(e));
		return r || (n += "@@ No value for " + e + "! "), r ? x(r.value) : "?";
	}, i = e.createElement("table");
	return i.innerHTML = `
      <tr>
      <td colspan="2"> ${r("payee")}</td>
      < /tr>
      < tr >
      <td>${r("date").slice(0, 10)}</td>
      <td style = "text-align: right;">${r("amount")}</td>
      </tr>`, n && (i.innerHTML = `
      <tr>
        <td><a href="${x(t.uri)}">${x(n)}</a></td>
      </tr>`), i;
}
function ot(e, t) {
	let n = function(e) {
		let n = O.any(t, e);
		return n ? x(n.value) : "?";
	}, r = e.createElement("table");
	return r.innerHTML = `
    <tr>
      <td colspan="2">${n(f.dc("title"))}</td>
    </tr>
    <tr style="color: #777">
      <td>${n(f.cal("dtstart"))}</td>
      <td>${n(f.cal("dtend"))}</td>
    </tr>`, r;
}
function st(e, t) {
	let n = e.querySelectorAll("link");
	for (let e = 0; e < n.length; e++) if ((n[e].getAttribute("rel") || "") === "stylesheet" && (n[e].getAttribute("href") || "") === t) return;
	let r = e.createElement("link");
	r.setAttribute("rel", "stylesheet"), r.setAttribute("type", "text/css"), r.setAttribute("href", t), e.getElementsByTagName("head")[0].appendChild(r);
}
function ct(e) {
	return ut(e, "audio");
}
function lt(e) {
	return ut(e, "video");
}
function ut(e, t) {
	let r = {
		audio: "http://purl.org/dc/dcmitype/Sound",
		image: "http://purl.org/dc/dcmitype/Image",
		video: "http://purl.org/dc/dcmitype/MovingImage"
	}, i = t || "image", a = O.findTypeURIs(e), o = n(i + "/*").uri.split("*")[0];
	for (let e in a) if (e.startsWith(o)) return !0;
	return r[i] in a;
}
function dt(e, t) {
	let n = e.createElement("div"), r = n.appendChild(e.createElement("input"));
	return r.setAttribute("type", "file"), r.setAttribute("multiple", "true"), r.addEventListener("change", (e) => {
		g("File drop event: ", e), e.files ? t(e.files) : e.target && e.target.files ? t(e.target.files) : alert("Sorry no files .. internal error?");
	}, !1), r.style = "display:none", L(n.appendChild(W(e, H + "noun_Upload_76574_000000.svg", "Upload files", (e) => {
		r.click();
	})), null, t), n;
}
nt = {
	line: {},
	twoLine: {
		"": rt,
		"http://www.w3.org/2000/10/swap/pim/qif#Transaction": at,
		"http://www.w3.org/ns/pim/trip#Trip": ot,
		widgetForClass: it
	}
};
// src/widgets/forms/fieldParams.ts
var ft = {
	[f.ui("ColorField").uri]: {
		size: 9,
		type: "color",
		style: "height: 3em;",
		dt: "color",
		pattern: /^\s*#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]([0-9a-f][0-9a-f])?\s*$/
	},
	[f.ui("DateField").uri]: {
		size: 20,
		type: "date",
		dt: "date",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?Z?\s*$/
	},
	[f.ui("DateTimeField").uri]: {
		size: 20,
		type: "datetime-local",
		dt: "dateTime",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?(T[0-2][0-9]:[0-5][0-9](:[0-5][0-9])?)?Z?\s*$/
	},
	[f.ui("TimeField").uri]: {
		size: 10,
		type: "time",
		dt: "time",
		pattern: /^\s*([0-2]?[0-9]:[0-5][0-9](:[0-5][0-9])?)\s*$/
	},
	[f.ui("IntegerField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "integer",
		pattern: /^\s*-?[0-9]+\s*$/
	},
	[f.ui("DecimalField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "decimal",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?\s*$/
	},
	[f.ui("FloatField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "float",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?((e|E)-?[0-9]*)?\s*$/
	},
	[f.ui("SingleLineTextField").uri]: {},
	[f.ui("NamedNodeURIField").uri]: { namedNode: !0 },
	[f.ui("TextField").uri]: {},
	[f.ui("PhoneField").uri]: {
		size: 20,
		uriPrefix: "tel:",
		pattern: /^\+?[\d-]+[\d]*$/
	},
	[f.ui("EmailField").uri]: {
		size: 30,
		uriPrefix: "mailto:",
		pattern: /^\s*.*@.*\..*\s*$/
	},
	[f.ui("Group").uri]: { style: E.formGroupStyle },
	[f.ui("Comment").uri]: {
		element: "p",
		style: E.commentStyle
	},
	[f.ui("Heading").uri]: {
		element: "h3",
		style: E.formHeadingStyle
	}
}, pt = d.store, K = {};
function mt(e) {
	let t = pt, n = t.findTypeURIs(e), r = t.bottomTypeURIs(n), i = [];
	for (let e in r) i.push(e);
	return i[0];
}
function q(e, t) {
	let n = mt(t), r = K[n];
	return b("paneUtils: Going to implement field " + t + " of type " + n), r || function(e, r) {
		let i = R(e, "No handler for field " + t + " of type " + n);
		return r && r.appendChild(i), i;
	};
}
// src/widgets/forms/formStyle.ts
var ht = "https://www.w3.org/ns/css#";
function gt(e, t) {
	let n = ft[mt(t)] || {}, r = O.any(t, f.ui("style"));
	r ? r.termType === "Literal" ? r && e.setAttribute("style", r.value) : O.statementsMatching(r, null, null, t.doc()).forEach((t) => {
		if (t.predicate.uri && t.predicate.uri.startsWith(ht)) {
			let n = t.predicate.uri.slice(26);
			try {
				e.style[n] = t.object.value;
			} catch {
				console.warn(`setFieldStyle: Error setting element style ${n} to "${t.object.value}"`), console.warn(`setFieldStyle:   ... Element tagName was "${e.tagName || "???"}"`);
			}
		}
	}) : n.style && e.setAttribute("style", n.style);
}
// src/widgets/forms/basic.ts
var J = d.store;
function _t(e, t, n, r, i) {
	n.style.display = "flex", n.style.flexDirection = "row";
	let a = n.appendChild(e.createElement("div"));
	a.style.width = S.formFieldNameBoxWidth;
	let o = n.appendChild(e.createElement("div"));
	return a.setAttribute("class", "formFieldName"), a.setAttribute("style", E.formFieldNameBoxStyle), o.setAttribute("class", "formFieldValue"), i ? a.appendChild(e.createTextNode(i)) : t.any(r, f.ui("property")) ? a.appendChild(vt(e, t.any(r, f.ui("property")), r)) : (o.appendChild(R(e, "No property or label given for form field: " + r)), a.appendChild(e.createTextNode("???"))), o;
}
function vt(e, t, n) {
	let r = J.any(n, f.ui("label"));
	if (r ||= D(t, !0), t === void 0) return e.createTextNode("@@Internal error: undefined property");
	let i = e.createElement("a");
	return t.uri && i.setAttribute("href", t.uri), i.setAttribute("style", "color: #3B5998; text-decoration: none;"), i.textContent = r, i;
}
function yt(e, t, n) {
	let r = J.statementsMatching(e, t);
	if (r.length === 0) return n;
	if (!J.updater) throw Error("Store has no updater");
	return r.length > 0 && r[0].why.value && J.updater.editable(r[0].why.value, J) ? J.sym(r[0].why.value) : n;
}
function Y(n, r, i, a, o, s, c) {
	let l = J, u = o.doc ? o.doc() : null, d = n.createElement("div"), p = l.any(o, f.ui("property"));
	if (r && r.appendChild(d), !p) return d.appendChild(R(n, "Error: No property given for text field: " + o));
	let m = _t(n, l, d, o), h = l.anyJS(o, f.ui("suppressEmptyUneditable"), null, u), g = ft[mt(o)];
	g === void 0 && (g = { style: "" });
	let _ = g.style || "", v = E.textInputStyle + _, y = n.createElement("input");
	y.style = v, m.appendChild(y), y.setAttribute("type", g.type ? g.type : "text");
	let b = (y.getAttribute("type") || "").toLowerCase(), x = b === "date" || b === "datetime-local", C = l.anyJS(o, f.ui("size")) || S.textInputSize || 20;
	y.setAttribute("size", C);
	let w = l.any(o, f.ui("maxLength"));
	y.setAttribute("maxLength", w ? "" + w : S.basicMaxLength), s ||= yt(a, p, s);
	let T = l.any(a, p, void 0, s);
	if (T ||= l.any(o, f.ui("default")), T && T.value && g.uriPrefix ? y.value = decodeURIComponent(T.value.replace(g.uriPrefix, "")).replace(/ /g, "") : T && 
	/* istanbul ignore next */
	(y.value = T.value || T.value || ""), y.setAttribute("style", v), !l.updater) throw Error("kb has no updater");
	return l.updater.editable(s.uri) ? (y.addEventListener("keyup", function(e) {
		g.pattern && y.setAttribute("style", v + (y.value.match(g.pattern) ? "color: green;" : "color: red;"));
	}, !0), y.addEventListener("change", function(r) {
		if (x && n.activeElement === y) {
			y.dataset && (y.dataset.deferredChange = "true");
			return;
		}
		if (g.pattern && !y.value.match(g.pattern)) return;
		let i = !x;
		i && (y.disabled = !0), y.setAttribute("style", v + "color: gray;");
		let o = l.statementsMatching(a, p), u;
		g.namedNode ? u = l.sym(y.value) : g.uriPrefix ? (u = encodeURIComponent(y.value.replace(/ /g, "")), u = l.sym(g.uriPrefix + y.value)) : u = g.dt ? new e(y.value.trim(), void 0, f.xsd(g.dt)) : new e(y.value);
		let m = o.map((e) => t(e.subject, e.predicate, u, e.why));
		m.length === 0 && (m = [t(a, p, u, s)]);
		function h(e, t, n) {
			let r = [];
			/* istanbul ignore next */
			if (t.forEach((e) => {
				r.includes(e.why.uri) || r.push(e.why.uri);
			}), e.forEach((e) => {
				/* istanbul ignore next */
				r.includes(e.why.uri) || r.push(e.why.uri);
			}), r.length === 0) throw Error("updateMany has no docs to patch");
			if (!l.updater) throw Error("kb has no updater");
			if (r.length === 1) return l.updater.update(e, t, n);
			let i = r.pop(), a = t.filter((e) => e.why.uri === i), o = t.filter((e) => e.why.uri !== i), s = e.filter((e) => e.why.uri === i), c = e.filter((e) => e.why.uri !== i);
			l.updater.update(s, a, function(e, t, r) {
				t ? h(c, o, n) : n(e, t, r);
			});
		}
		h(o, m, function(e, t, r) {
			t ? (i && (y.disabled = !1), y.setAttribute("style", v)) : d.appendChild(R(n, r)), c(t, r);
		});
	}, !0), y.addEventListener("blur", function(e) {
		if (x && y.dataset && y.dataset.deferredChange === "true") {
			delete y.dataset.deferredChange;
			let e = new Event("change", { bubbles: !0 });
			y.dispatchEvent(e);
		}
	}, !0), d) : (y.readOnly = !0, y.style = E.textInputStyleUneditable + _, h && y.value === "" && (d.style.display = "none"), d);
}
// src/widgets/forms/autocomplete/language.ts
var bt = /* @__PURE__ */ c({
	addDefaults: () => St,
	defaultPreferredLanguages: () => X,
	filterByLanguage: () => Tt,
	getPreferredLanguages: () => wt,
	getPreferredLanguagesFor: () => Ct,
	languageCodeURIBase: () => xt
}), xt = "https://www.w3.org/ns/iana/language-code/", X = [
	"en",
	"fr",
	"de",
	"it",
	"ar"
];
function St(e) {
	return e ||= [], e.concat(X.filter((t) => !e.includes(t)));
}
async function Ct(e) {
	let t = e.doc();
	await O.fetcher?.load(t);
	let n = O.any(e, f.schema("knowsLanguage"), null, t);
	if (!n) return X;
	let r = [];
	return n.elements.forEach((e) => {
		let n = O.any(e, f.solid("publicId"), null, t);
		if (!n) {
			console.warn("getPreferredLanguages: No publiID of language.");
			return;
		}
		if (!n.value.startsWith("https://www.w3.org/ns/iana/language-code/")) {
			console.error(`What should be a language code ${n.value} does not start with ${xt}`);
			return;
		}
		let i = n.value.slice(41);
		r.push(i);
	}), r.length > 0 ? (console.log(`     User knows languages with codes: "${r.join(",")}"`), St(r)) : null;
}
async function wt() {
	let e = await k.currentUser();
	if (e) {
		let t = await Ct(e);
		if (t) return t;
	}
	if (typeof navigator < "u") {
		if (navigator.languages) return St(navigator.languages.map((e) => e.split("-")[0]));
		if (navigator.language) return St([navigator.language.split("-")[0]]);
	}
	return X;
}
function Tt(e, t) {
	let n = {};
	e.forEach((e) => {
		let t = e.subject.value;
		n[t] = n[t] || [], n[t].push(e);
	});
	let r = t || X;
	r.reverse();
	let i = [];
	for (let e in n) {
		let t = n[e].map((e) => {
			let t = e.name["xml:lang"];
			return [r.indexOf(t), e];
		});
		t.sort(), t.reverse(), i.push(t[0][1]);
	}
	return g(` Filter by language: ${e.length} -> ${i.length}`), i;
}
// src/widgets/forms/autocomplete/publicData.ts
var Et = /* @__PURE__ */ c({
	AUTOCOMPLETE_LIMIT: () => 200,
	ESCOResultToBindings: () => Bt,
	bindingToTerm: () => Rt,
	dbPediaTypeMap: () => Nt,
	dbpediaParameters: () => Mt,
	escoParameters: () => jt,
	fetcherOptionsJsonPublicData: () => At,
	getDbpediaDetails: () => Xt,
	getWikidataDetails: () => qt,
	getWikidataDetailsOld: () => Jt,
	getWikidataLocation: () => Yt,
	instituteDetailsWikidataQuery: () => kt,
	loadFromBindings: () => zt,
	loadPublicDataThing: () => Kt,
	queryESCODataByName: () => Vt,
	queryPublicDataByName: () => Ut,
	queryPublicDataConstruct: () => Gt,
	queryPublicDataSelect: () => Wt,
	variableNameToPredicateMap: () => Lt,
	wikidataClasses: () => Ot,
	wikidataIncomingClassMap: () => It,
	wikidataOutgoingClassMap: () => Pt,
	wikidataParameters: () => Ft
}), Dt = /\$\(subject\)/g, Ot = {
	Corporation: "http://www.wikidata.org/entity/Q6881511",
	EducationalOrganization: "http://www.wikidata.org/entity/Q178706",
	GovernmentOrganization: "http://www.wikidata.org/entity/Q327333",
	MedicalOrganization: "http://www.wikidata.org/entity/Q4287745",
	MusicGroup: "http://www.wikidata.org/entity/Q32178211",
	NGO: "http://www.wikidata.org/entity/Q163740",
	Occupation: "http://www.wikidata.org/entity/Q28640",
	Project: "http://www.wikidata.org/entity/Q170584",
	ResearchOrganization: "http://www.wikidata.org/entity/Q31855",
	SportsOrganization: "http://www.wikidata.org/entity/Q4438121"
}, kt = "prefix vcard: <http://www.w3.org/2006/vcard/ns#>\nCONSTRUCT\n{  wd:Q49108 vcard:fn ?itemLabel.\nwd:Q49108 rdf:type ?klass. ?klass rdfs:label ?klassLabel; rdfs:comment ?klassDescription .\nwd:Q49108 schema:logo ?logo;\n   schema:image ?image;\n   schema:logo  ?sealImage;\n   schema:subOrganization  ?subsidiary .\n      ?subsidiary rdfs:label ?subsidiaryLabel .\n ?supersidiary schema:subOrganization wd:Q49108 .\n      ?supersidiary rdfs:label ?supersidiaryLabel .\n  wd:Q49108 schema:location ?location .\n     ?location  schema:elevation  ?elevation .\n     ?location  wdt:P131  ?region .  ?region rdfs:label ?regionLabel .\n     ?location wdt:P625 ?coordinates .\n     ?location  schema:country  ?country . ?country rdfs:label ?countryLabel .\n}\nWHERE\n{  optional {wd:Q49108 rdfs:label ?itemLabel} .\n  optional {wd:Q49108 wdt:P154 ?logo .}\n  optional {wd:Q49108 wdt:P31 ?klass .}\n  optional {wd:Q49108 wdt:P158  ?sealImage .}\n  optional {wd:Q49108 wdt:P18 ?image .}\n\n  optional { wd:Q49108       wdt:P355 ?subsidiary . }\n  optional { ?supersidiary   wdt:P355 wd:Q49108. }\n\n  optional { wd:Q49108 wdt:P276 ?location .\n\n    optional { ?location  schema:eleveation  ?elevation }\n    optional { ?location  wdt:P131  ?region }\n    optional { ?location wdt:P625 ?coordinates }\n    optional {  ?location  wdt:P17  ?country }\n  }\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\". }\n}", At = {
	credentials: "omit",
	headers: new Headers({ Accept: "application/json" })
}, jt = {
	label: "ESCO",
	logo: O.sym("https://ec.europa.eu/esco/portal/static_resource2/images/logo/logo_en.gif"),
	searchByNameURI: "https://ec.europa.eu/esco/api/search?language=$(language)&type=occupation&text=$(name)"
}, Mt = {
	label: "DBPedia",
	logo: O.sym("https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/DBpediaLogo.svg/263px-DBpediaLogo.svg.png"),
	searchByNameQuery: "select distinct ?subject, ?name where {\n    ?subject a $(targetClass); rdfs:label ?name\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit)",
	endpoint: "https://dbpedia.org/sparql/"
}, Nt = { AcademicInsitution: "http://umbel.org/umbel/rc/EducationalOrganization" }, Pt = {
	AcademicInsitution: "http://www.wikidata.org/entity/Q4671277",
	Enterprise: "http://www.wikidata.org/entity/Q6881511",
	Business: "http://www.wikidata.org/entity/Q4830453",
	NGO: "http://www.wikidata.org/entity/Q79913",
	CharitableOrganization: "http://www.wikidata.org/entity/Q708676",
	Insitute: "http://www.wikidata.org/entity/Q1664720"
}, Ft = {
	label: "WikiData",
	limit: 3e3,
	logo: O.sym("https://www.wikimedia.org/static/images/project-logos/wikidatawiki.png"),
	endpoint: "https://query.wikidata.org/sparql",
	searchByNameQuery: "SELECT ?subject ?name\n  WHERE {\n    ?klass wdt:P279* $(targetClass) .\n    ?subject wdt:P31 ?klass .\n    ?subject rdfs:label ?name.\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit) ",
	insitituteDetailsQuery: "CONSTRUCT\n{  wd:Q49108 schema:name ?itemLabel;\n             schema:logo ?logo;\n              schema:logo  ?sealImage;\n             schema:subOrganization  ?subsidiary .\n                 ?subsidiary schema:name ?subsidiaryLabel .\n}\nWHERE\n{\n   wd:Q49108 # rdfs:label ?itemLabel ;\n             wdt:P154 ?logo;\n              wdt:P158  ?sealImage ;\n             wdt:P355  ?subsidiary .\n          #  ?subsidiary rdfs:label ?subsidiaryLabel .\n\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"[AUTO_LANGUAGE], fr\". }\n}"
}, It = {
	"http://www.wikidata.org/entity/Q15936437": f.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q1664720": f.schema("EducationalOrganization"),
	"http://www.wikidata.org/entity/Q43229": f.schema("Organization"),
	"http://www.wikidata.org/entity/Q3918": f.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q170584": f.schema("Project"),
	"http://www.wikidata.org/entity/Q327333": f.schema("GovernmentOrganization"),
	"http://www.wikidata.org/entity/Q2221906": f.schema("Place"),
	"http://www.wikidata.org/entity/Q167037": f.schema("Corporation")
}, Lt = {
	targetClass: f.rdf("type"),
	sealImage: f.schema("logo"),
	shortName: f.foaf("nick"),
	subsidiary: f.schema("subOrganization"),
	city: f.vcard("locality"),
	state: f.vcard("region"),
	country: f.vcard("country-name"),
	homepage: f.foaf("homepage"),
	lat: f.schema("latitude"),
	long: f.schema("longitude")
};
function Rt(t) {
	let n = t.type.toLowerCase();
	if (n === "uri" || n === "iri") return O.sym(t.value);
	if (n === "literal") return t["xml:lang"] ? new e(t.value, t["xml:lang"]) : new e(t.value);
	throw Error(`bindingToTerm: Unexpected type "${t.type}" in sparql binding}`);
}
function zt(t, n, r, i, a = Lt) {
	let o = {};
	g(`loadFromBindings:  subject: ${n}`), g(`                       doc: ${i}`), r.forEach((e) => {
		for (let t in e) {
			let n = e[t], r = JSON.stringify(n);
			o[t] = o[t] || /* @__PURE__ */ new Set(), o[t].add(r);
		}
	});
	for (let r in o) {
		let s = o[r];
		g(`    results ${r} -> ${s}`), s.forEach((o) => {
			let s = JSON.parse(o), { type: c, value: l } = s, u;
			if (c === "uri") u = t.sym(l);
			else if (c === "literal") u = new e(l, s.language, s.datatype);
			else throw Error(`loadFromBindings:  unexpected type: ${c}`);
			if (r === "type") It[l] ? u = It[l] : h("Unmapped Wikidata Class: " + l);
			else if (r === "coordinates") {
				g("         @@@ hey a point: " + l);
				let r = /.*\(([-0-9.-]*) ([-0-9.-]*)\)/.exec(l);
				if (r) {
					let a = f.xsd("float"), o = new e(r[1], null, a), s = new e(r[2], null, a);
					t.add(n, f.schema("longitude"), s, i), t.add(n, f.schema("latitude"), o, i);
				} else g("Bad coordinates syntax: " + l);
			} else {
				let e = a[r] || f.schema(r);
				t.add(n, e, u, i), g(`  public data ${e} ${u}.`);
			}
		});
	}
}
function Bt(e) {
	return e._embedded.results.map((e) => {
		let t = e.title, n = e.uri;
		return {
			name: {
				value: t,
				type: "literal"
			},
			subject: {
				type: "IRI",
				value: n
			}
		};
	});
}
async function Vt(e, t, n) {
	if (!n.searchByNameURI) throw Error("Missing queryTarget.searchByNameURI on queryESCODataByName");
	let r = n.limit || 200, i = n.searchByNameURI.replace("$(name)", e).replace("$(limit)", "" + r).replace("$(targetClass)", t.toNT());
	g("Querying ESCO data - uri: " + i);
	let a = (await O.fetcher?.webOperation("GET", i, At))?.responseText || "";
	if (g("    Query result  text" + a.slice(0, 500) + "..."), a.length === 0) throw Error("Wot no text back from ESCO query " + i);
	let o = JSON.parse(a);
	return g("    ESCO Query result JSON" + JSON.stringify(o, null, 4).slice(0, 500) + "..."), Bt(o);
}
function Ht(e) {
	let t = e.indexOf("SPARQL-QUERY");
	if (t < 0) return e;
	h("  ### Fixing JSON with wikidata error code injection " + e.slice(t, t + 200));
	let n = e.lastIndexOf("}, {");
	return e.slice(0, n) + " } ] } } ";
}
async function Ut(e, t, n, r) {
	function i(n) {
		let i = r.limit || 200;
		return n.replace("$(name)", e).replace("$(limit)", "" + i).replace("$(language)", a).replace("$(targetClass)", t.toNT());
	}
	if (!t) throw Error("queryPublicDataByName: No class provided");
	let a = (await wt() || X)[0] || "en";
	if (r.searchByNameQuery) {
		let e = i(r.searchByNameQuery);
		return g("Querying public data - sparql: " + e), Wt(e, r);
	}
	if (r.searchByNameURI) {
		let e = i(r.searchByNameURI), t;
		try {
			t = await O.fetcher?.webOperation("GET", e, At);
		} catch (t) {
			throw Error(`Exception when trying to fetch ${e} \n ${t}`);
		}
		let n = t.responseText || "";
		if (t.status !== 200) throw Error(`HTTP error status ${t.status} trying to fetch ${e} `);
		if (g("    Query result  text" + n.slice(0, 500) + "..."), n.length === 0) throw Error("queryPublicDataByName: No text back from public data query " + e);
		let a = Ht(n), o = JSON.parse(a);
		if (g("    API Query result JSON" + JSON.stringify(o, null, 4).slice(0, 500) + "..."), o._embedded) return g("      Looks like ESCO"), Bt(o);
		throw alert("Code me: unrecognized API return format"), Error(`*** Need to add code to parse unrecognized API JSON return\n${JSON.stringify(o, null, 4)}`);
	}
	throw Error("Query source must have either rest API or SPARQL endpoint.");
}
async function Wt(e, t) {
	if (!t.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataSelect");
	let n = new URL(t.endpoint);
	n.searchParams.append("query", e);
	let r = n.href;
	g(" queryPublicDataSelect uri: " + r);
	let i = new Headers();
	i.append("Accept", "application/json");
	let a = {
		credentials: "omit",
		headers: i
	}, o = (await O.fetcher?.webOperation("GET", r, a))?.responseText || "";
	if (o.length === 0) throw Error("No text back from query " + r);
	let s = Ht(o), c = JSON.parse(s);
	return g("    Query result JSON" + JSON.stringify(c, null, 4).slice(0, 100) + "..."), c.results.bindings;
}
async function Gt(e, t, n) {
	if (g("queryPublicDataConstruct: sparql:", e), !n.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataConstruct");
	let r = new URL(n.endpoint);
	r.searchParams.append("query", e);
	let i = r.href;
	g(" queryPublicDataConstruct uri: " + i);
	let a = new Headers();
	a.append("Accept", "text/turtle");
	let o = {
		credentials: "omit",
		headers: a
	}, s = (await O.fetcher?.webOperation("GET", i, o))?.responseText || "No response text?", c = s.length > 500 ? s.slice(0, 200) + " ... " + s.slice(-200) : s;
	if (g("    queryPublicDataConstruct result text:" + c), s.length === 0) throw Error("queryPublicDataConstruct: No text back from construct query:" + i);
	l(s, O, t.uri, "text/turtle");
}
async function Kt(e, t, n) {
	if (n.uri.startsWith("https://dbpedia.org/resource/")) return Xt(e, t, n);
	if (n.uri.match(/^https?:\/\/www\.wikidata\.org\/entity\/.*/)) await qt(e, t, n);
	else {
		let t = n.uri.startsWith("http:") ? e.sym("https:" + n.uri.slice(5)) : n, r = new Headers();
		return r.append("Accept", "text/turtle"), e.fetcher.load(t, {
			credentials: "omit",
			headers: r
		});
	}
}
async function qt(e, t, n) {
	await Gt(kt.replace(/wd:Q49108/g, n.toNT()), n, Ft), g("getWikidataDetails: loaded.", n);
}
async function Jt(e, t, n) {
	zt(e, n, await Wt("select distinct *  where {\n  optional { $(subject)  wdt:P31  ?targetClass } # instance of\n  optional { $(subject)  wdt:P154  ?logo }\n  optional { $(subject)  wdt:P158  ?sealImage }\n# optional { $(subject)  wdt:P159  ?headquartersLocation }\n\noptional { $(subject)  wdt:P17  ?country }\noptional { $(subject)  wdt:P18  ?image }\noptional { $(subject)  wdt:P1813  ?shortName }\n\noptional { $(subject)  wdt:P355  ?subsidiary }\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(Dt, n.toNT()), Ft), n.doc());
}
async function Yt(e, t, n) {
	let r = "select distinct *  where {\n\n  $(subject) wdt:P276 ?location .\n\n  optional { ?location  wdt:P2044  ?elevation }\n  optional { ?location  wdt:P131  ?region }\n  optional { ?location wdt:P625 ?coordinates }\noptional {  ?location  wdt:P17  ?country }\n\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(Dt, n.toNT());
	g(" location query sparql:" + r);
	let i = await Wt(r, Ft);
	g(" location query bindings:", i), zt(e, n, i, n.doc());
}
async function Xt(e, t, n) {
	zt(e, n, await Wt(`select distinct ?city, ?state, ?country, ?homepage, ?logo, ?lat, ?long,  WHERE {
    OPTIONAL { <${n}> <http://dbpedia.org/ontology/city> ?city }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/state> ?state }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
    OPTIONAL { ${n} foaf:homepage ?homepage }
    OPTIONAL { ${n} foaf:lat ?lat; foaf:long ?long }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
   }`, Mt), n.doc()), g("Finished getDbpediaDetails.");
}
// src/widgets/forms/autocomplete/autocompletePicker.ts
var Zt = 4, Qt = 20, $t = 40;
function Z(e, t) {
	e.style.display = t ? "" : "none";
}
async function en(e, t, n, r) {
	function i(t) {
		let n = A.appendChild(e.createElement("tr"));
		g(t);
		let r = Error(t);
		n.appendChild(R(e, r, "pink")), E.setStyle(n, "autocompleteRowStyle"), n.style.padding = "1em";
	}
	function a(e, n) {
		g("Auto complete: finish! " + e), e.termType === "Literal" && t.queryParams.objectURIBase && (e = O.sym(t.queryParams.objectURIBase.value + e.value)), u(), r(e, n);
	}
	async function o(e, t) {
		n.acceptButton ? (n.acceptButton.disbaled = !1, Z(n.acceptButton, !0), M.value = t.value, D = t, k = e, g("Auto complete: name: " + t), g("Auto complete: waiting for accept " + e), u()) : (Z(n.cancelButton, !0), a(e, t));
	}
	async function s(e) {
		D && M.value === D.value && a(k, D);
	}
	async function c(e) {
		g("Auto complete: Canceled by user! "), t.permanent ? h() : T.parentNode && T.parentNode.removeChild(T);
	}
	function l(e, t) {
		let n = e.split(" ");
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (t.toLowerCase().indexOf(r) < 0) return !1;
		}
		return !0;
	}
	function u() {
		for (; A.children.length > 1;) A.removeChild(A.lastChild);
	}
	async function d(e) {
		Z(n.cancelButton, !0), m();
	}
	async function f(e, n) {
		let r;
		try {
			r = await Ut(e, _, n || X, t.queryParams);
		} catch (e) {
			i("Error querying db of organizations: " + e), b = !1;
			return;
		}
		return y = r.length < 200, C = y ? e : void 0, u(), Tt(r, n) || [];
	}
	function p(e, t) {
		return (t || []).filter((t) => l(e, t.name.value));
	}
	async function m() {
		function t(t) {
			let n = e.createElement("tr");
			E.setStyle(n, "autocompleteRowStyle"), n.setAttribute("style", "padding: 0.3em;"), n.style.color = x ? "#080" : "#088", n.textContent = t.name.value;
			let r = Rt(t.subject), i = Rt(t.name);
			return n.addEventListener("click", async (e) => {
				g("       click row textContent: " + n.textContent), g("       click name: " + i.value), r && i && o(r, i);
			}), n;
		}
		function n(e, t) {
			return t.name.value > e.name.value ? 1 : t.name.name < e.name.value ? -1 : 0;
		}
		if (b) {
			g(`Ignoring "${M.value}" because of lock `);
			return;
		}
		g(`Setting lock at "${M.value}"`), b = !0;
		let r = await wt(), i = M.value.trim().toLowerCase();
		if (i.length < Zt) u(), w = Qt;
		else {
			x && C && i.startsWith(C) || (g(`   Querying database at "${i}" cf last "${C}".`), v = await f(i, r) || []);
			let e = p(i, v);
			y && e.length <= $t && (w = e.length), x = y && e.length <= w, g(` Filter:"${i}" lastBindings: ${v.length}, slimmed to ${e.length}; rows: ${w}, Enough? ${y}, All displayed? ${x}`);
			let a = e.slice(0, w);
			a.sort(n), u();
			for (let e of a) A.appendChild(t(e));
			e.length === 1 && o(Rt(e[0].subject), Rt(e[0].name));
		}
		b = !1;
	}
	function h() {
		t.currentObject ? (M.value = t.currentName ? t.currentName.value : "??? wot no name for " + t.currentObject, D = t.currentName, C = t.currentName ? t.currentName.value : void 0, k = t.currentObject) : (M.value = "", C = void 0, k = void 0), n.deleteButton && Z(n.deleteButton, !!t.currentObject), n.acceptButton && Z(n.acceptButton, !1), n.editButton && Z(n.editButton, !0), n.cancelButton && Z(n.cancelButton, !1), b = !1, u();
	}
	let _ = t.targetClass;
	if (!_) throw Error("renderAutoComplete: missing targetClass");
	n.acceptButton && n.acceptButton.addEventListener("click", s, !1), n.cancelButton && n.cancelButton.addEventListener("click", c, !1);
	let v, y = !1, b = !1, x = !1, C, w = Qt, T = e.createElement("div"), D, k, A = T.appendChild(e.createElement("table"));
	A.setAttribute("data-testid", "autocomplete-table"), A.setAttribute("style", "max-width: 30em; margin: 0.5em;");
	let j = A.appendChild(e.createElement("tr"));
	E.setStyle(j, "autocompleteRowStyle");
	let M = j.appendChild(e.createElement("td")).appendChild(e.createElement("input"));
	M.setAttribute("type", "text"), h();
	let N = t.size || S.textInputSize || 20;
	M.setAttribute("size", N), M.setAttribute("data-testid", "autocomplete-input");
	let P = E.textInputStyle || "border: 0.1em solid #444; border-radius: 0.5em; width: 100%; font-size: 100%; padding: 0.1em 0.6em";
	return M.setAttribute("style", P), M.addEventListener("keyup", function(e) {
		e.keyCode === 13 && s(e);
	}, !1), M.addEventListener("input", d), T;
}
// src/widgets/forms/autocomplete/autocompleteBar.ts
var tn = "Solid ID", nn = z.iconBase + "noun_34653_green.svg", rn = z.iconBase + "noun_Search_875351.svg", an = z.iconBase + "noun_253504.svg";
async function on(e, t, n, r, i, a) {
	async function o(e, t) {
		return r.permanent ? (Z(_, !0), Z(p, !1), Z(m, !1)) : c(), i(e, t);
	}
	async function s(n) {
		let r = await Be(e, O, S, f.vcard("url"), void 0, tn);
		if (r) return i(t, r);
	}
	function c() {
		x &&= (S.removeChild(x), void 0);
	}
	async function l() {
		x = e.createElement("div"), x.setAttribute("style", "display: flex; flex-flow: wrap;"), x.appendChild(await en(e, r, b, o)), x.appendChild(p), x.appendChild(m), x.appendChild(_), x.appendChild(h), S.appendChild(x);
	}
	async function u(e) {
		x ? (S.removeChild(x), x = void 0) : await l();
	}
	async function d(e) {
		for (let n of e) await i(t, n);
	}
	let p = ze(e);
	p.setAttribute("data-testid", "accept-button");
	let m = G(e);
	m.setAttribute("data-testid", "cancel-button");
	let h = e.createElement("div"), g = U(e, h, r.targetClass ? D(r.targetClass) : "item", a);
	g.setAttribute("data-testid", "delete-button");
	let _ = W(e, an, "Edit", (e) => {
		v = !v, y();
	});
	_.setAttribute("data-testid", "edit-button");
	let v = !0;
	function y() {
		v ? (Z(_, !1), Z(p, !1), Z(m, !1)) : (Z(_, !0), Z(p, !1), Z(m, !1));
	}
	let b = {
		acceptButton: p,
		cancelButton: m,
		editButton: _,
		deleteButton: g
	}, x, S = e.createElement("div");
	return S.style.display = "flex", S.style.flexDirection = "row", (r.permanent || r.currentObject) && await l(), n.editable && (S.style.width = "100%", n.manualURIEntry && L(S.appendChild(W(e, nn, n.idNoun, s)), d, void 0), n.dbLookup && !r.currentObject && !r.permanent && S.appendChild(W(e, rn, n.idNoun, u))), y(), S;
}
// src/lib/style_multiSelect.js
var Q = {
	multiselect__container: "\n        -webkit-box-align: center;\n        -ms-flex-align: center;\n            align-items: center;\n        background-color: #fff;\n        border-radius: 2px;\n        -webkit-box-shadow: 0 1px 3px 0 #d1d1d2, 0 0 0 1px #d1d1d2;\n                box-shadow: 0 1px 3px 0 #d1d1d2, 0 0 0 1px #d1d1d2;\n        -webkit-box-sizing: border-box;\n                box-sizing: border-box;\n        display: -webkit-box;\n        display: -ms-flexbox;\n        display: flex;\n        min-height: 36px;\n        padding: 4px 8px 0 8px;\n        position: relative;\n        width: 354px;\n        margin-bottom: 5px;\n        font-size: 100%\n    ",
	multiselect__wrapper: "\n        display: -webkit-box;\n        display: -ms-flexbox;\n        display: flex;\n        -ms-flex-wrap: wrap;\n            flex-wrap: wrap;\n        height: 100%;\n        width: 100%;\n    ",
	multiselect__clear_btn: "\n        cursor: pointer;\n        align-items: center;\n        margin-bottom: 4px;\n        margin-left: 4px;\n    ",
	multiselect__options: "\n        background-color: #f6f6f6;\n        border-radius: 2px;\n        left: 0;\n        max-height: 0;\n        overflow: hidden;\n        position: absolute;\n        top: calc(100% + 3px);\n        z-index: 9999;\n        width: 100%;\n        opacity: 0;\n        transition: max-height 0.1s ease;\n    ",
	multiselect__options_visible: "\n        background-color: #f6f6f6;\n        border-radius: 2px;\n        left: 0;\n        max-height: 0;\n        overflow: hidden;\n        position: absolute;\n        top: calc(100% + 3px);\n        z-index: 9999;\n        width: 100%;\n        opacity: 0;\n        transition: max-height 0.1s ease;\n        max-height: 200px;\n        -webkit-box-shadow: 0 1px 3px 0 #d1d1d2, 0 0 0 1px #d1d1d2;\n        box-shadow: 0 1px 3px 0 #d1d1d2, 0 0 0 1px #d1d1d2;\n        opacity: 1;\n        transition: max-height 0.2s ease;\n    ",
	multiselect__options_ul: "\n        list-style: none;\n        margin: 0;\n        padding: 2px 0;\n        max-height: 200px;\n        overflow: auto;\n    ",
	multiselect__options_ul_li: "\n        cursor: pointer;\n        padding: 4px 8px;\n    ",
	multiselect__options_ul_li_hover: "\n        background-color: #dedede;\n    ",
	multiselect__options_ul_p_multiselect__options_no_results: "\n        margin: 0;\n        padding: 8px;\n        text-align: center;\n    ",
	multiselect__options_ul_p_multiselect__options_no_data: "\n        margin: 0;\n        padding: 8px;\n        text-align: center;\n    ",
	multiselect__options_ul_li_multiselect__options_selected: "\n        background-color: #656565;\n        color: #fff;\n    ",
	multiselect__options_ul_li_multiselect__options_selected_hover: "\n    background-color: #656565;\n    ",
	multiselect__options_ul_li_arrow_selected: "\n        border: 2px solid rgba(101, 101, 101, 0.5);\n    ",
	multiselect__selected: "\n        background-color: #656565;\n        border-radius: 2px;\n        color: #fff;\n        margin-bottom: 4px;\n        margin-right: 4px;\n        padding: 4px 8px;\n        display: -webkit-box;\n        display: -ms-flexbox;\n        display: flex;\n        -webkit-box-align: center;\n        -ms-flex-align: center;\n        align-items: center;\n    ",
	multiselect__selected_multiselect__remove_btn: "\n        cursor: pointer;\n        display: flex;\n        margin-left: 6px;\n    ",
	multiselect__input: "\n        border: none;\n        -ms-flex-preferred-size: 40%;\n            flex-basis: 40%;\n        -webkit-box-flex: 1;\n            -ms-flex-positive: 1;\n                flex-grow: 1;\n        height: 5px;        \n        margin-bottom: 4px;\n        min-width: 40%;\n        outline: none;      \n    "
};
Q.setStyle = function(e, t) {
	e.style = Q[t];
};
// src/widgets/multiSelect.js
var sn = class {
	_data;
	_domElements;
	_event = () => {};
	_itemTemplate;
	_multiselect;
	_noData;
	_noResults;
	_options = [];
	_placeholder;
	_select;
	_selectContainer;
	_selectedOptions = [];
	_tagTemplate;
	_textField;
	_valueField;
	_cross = "\n    <svg\n      width=\"24\"\n      height=\"24\"\n      viewBox=\"0 0 24 24\"\n      fill=\"none\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <path\n        d=\"M6.2253 4.81108C5.83477 4.42056 5.20161 4.42056 4.81108 4.81108C4.42056 5.20161 4.42056 5.83477 4.81108 6.2253L10.5858 12L4.81114 17.7747C4.42062 18.1652 4.42062 18.7984 4.81114 19.1889C5.20167 19.5794 5.83483 19.5794 6.22535 19.1889L12 13.4142L17.7747 19.1889C18.1652 19.5794 18.7984 19.5794 19.1889 19.1889C19.5794 18.7984 19.5794 18.1652 19.1889 17.7747L13.4142 12L19.189 6.2253C19.5795 5.83477 19.5795 5.20161 19.189 4.81108C18.7985 4.42056 18.1653 4.42056 17.7748 4.81108L12 10.5858L6.2253 4.81108Z\"\n        fill=\"currentColor\"\n      />\n    </svg>\n    ";
	constructor({ data: e, itemTemplate: t, noData: n, noResults: r, placeholder: i, select: a, container: o, tagTemplate: s, textField: c, valueField: l }) {
		this._data = e ?? [], this._itemTemplate = t ?? null, this._noData = n ?? "No data found.", this._noResults = r ?? "No results found.", this._placeholder = i ?? "Select...", this._select = a, this._selectContainer = o, this._tagTemplate = s ?? null, this._textField = c ?? null, this._valueField = l ?? null;
	}
	init() {
		if (this._select && this._select.nodeName === "SELECT") {
			if (this._itemTemplate && this._data.length === 0) throw Error("itemTemplate must be initialized with data from the component settings");
			if (this._tagTemplate && this._data.length === 0) throw Error("tagTemplate must be initialized with data from the component settings");
			this._options = this._data.length > 0 ? this._getDataFromSettings() : this._getDataFromSelectTag(), this._renderMultiselect(), this._renderOptionsList(), this._domElements = {
				clear: this._multiselect.querySelector(".multiselect__clear-btn"),
				input: this._multiselect.querySelector(".multiselect__input"),
				optionsContainer: this._multiselect.querySelector(".multiselect__options"),
				optionsContainerList: this._multiselect.querySelector(".multiselect__options > ul"),
				options: {
					list: this._multiselect.querySelectorAll(".multiselect__options > ul > li"),
					find: function(e) {
						for (let t = 0; t < this.list.length; t++) {
							let n = this.list[t];
							if (e(n)) return n;
						}
					},
					some: function(e) {
						for (let t = 0; t < this.list.length; t++) if (e(this.list[t], t)) return !0;
						return !1;
					}
				}
			}, this._enableEventListenners(), this._initSelectedList();
		} else throw Error(`The selector '${this._select}' did not select any valid select tag.`);
	}
	subscribe(e) {
		if (typeof e == "function") this._event = e;
		else throw Error("parameter in the subscribe method is not a function");
	}
	_addOptionToList(e, t) {
		let n = `<span class="multiselect__selected" style="${Q.multiselect__selected}" data-value="${e.value}">${this._tagTemplate ? this._processTemplate(this._tagTemplate, t) : e.text}<span class="multiselect__remove-btn" style="${Q.multiselect__remove_btn}">${this._cross}</span></span>`;
		this._domElements.input.insertAdjacentHTML("beforebegin", n);
		let { lastElementChild: r } = this._multiselect.querySelector(`span[data-value="${e.value}"]`);
		r.addEventListener("click", () => {
			let t = this._domElements.options.find((t) => t.dataset.value === e.value);
			this._handleOption(t);
		});
	}
	_clearSelection() {
		for (let e = 0; e < this._selectedOptions.length; e++) {
			let t = this._selectedOptions[e], n = this._domElements.options.find((e) => e.dataset.value === t.value);
			n.classList.remove("multiselect__options--selected"), n.setAttribute("style", Q.multiselect__options), this._removeOptionFromList(n.dataset.value);
		}
		this._selectedOptions = [], this._handleClearSelectionBtn(), this._handlePlaceholder(), this._dispatchEvent({
			action: "CLEAR_ALL_OPTIONS",
			selection: this._selectedOptions
		});
	}
	_closeList() {
		this._domElements.input.value = "", this._domElements.optionsContainer.classList.remove("visible"), this._domElements.optionsContainer.setAttribute("style", Q.multiselect__options), this._filterOptions(""), this._removeAllArrowSelected();
	}
	_dispatchEvent(e) {
		this._event(e);
	}
	_enableEventListenners() {
		document.addEventListener("mouseup", ({ target: e }) => {
			this._multiselect.contains(e) || (this._filterOptions(""), this._closeList(), this._handlePlaceholder());
		}), this._domElements.clear.addEventListener("click", () => {
			this._clearSelection();
		});
		for (let e = 0; e < this._domElements.options.list.length; e++) this._domElements.options.list[e].addEventListener("click", ({ target: e }) => {
			this._handleOption(e), this._closeList();
		});
		this._domElements.input.addEventListener("focus", () => {
			this._domElements.optionsContainer.classList.add("visible"), this._domElements.optionsContainer.setAttribute("style", Q.multiselect__options_visible);
		}), this._domElements.input.addEventListener("input", ({ target: { value: e } }) => {
			this._domElements.options.list.length > 0 && this._filterOptions(e);
		}), this._domElements.input.addEventListener("keydown", (e) => {
			this._handleArrows(e), this._handleBackspace(e), this._handleEnter(e);
		});
	}
	_filterOptions(e) {
		let t = this._domElements.optionsContainer.classList.contains("visible"), n = e.toLowerCase();
		if (!t && e.length > 0 && (this._domElements.optionsContainer.classList.add("visible"), this._domElements.optionsContainer.setAttribute("style", Q.multiselect__options_visible)), this._domElements.options.list.length > 0) {
			for (let e = 0; e < this._domElements.options.list.length; e++) {
				let t = this._domElements.options.list[e];
				(this._itemTemplate ? this._data[e][this._textField] : t.textContent).toLowerCase().substring(0, n.length) === n ? this._domElements.optionsContainerList.appendChild(t) : t.parentNode && t.parentNode.removeChild(t);
			}
			let e = this._domElements.options.some((e, t) => (this._itemTemplate ? this._data[t][this._textField] : e.textContent).toLowerCase().substring(0, n.length) === n);
			this._showNoResults(!e);
		}
	}
	_generateId(e) {
		let t = "";
		for (let n = 0; n < e; n++) t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(Math.random() * 62));
		return t;
	}
	_getDataFromSelectTag() {
		let e = [], { options: t } = this._select;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			e.push({
				text: r.text,
				value: r.value,
				selected: r.hasAttribute("selected")
			});
		}
		return e;
	}
	_getDataFromSettings() {
		if (this._data.length > 0 && this._valueField && this._textField) {
			let e = typeof this._valueField == "string", t = typeof this._textField == "string", n = [];
			if (!e || !t) throw Error("textField and valueField must be of type string");
			for (let e = 0; e < this._data.length; e++) {
				let t = this._data[e];
				n.push({
					value: t[this._valueField],
					text: t[this._textField],
					selected: typeof t.selected == "boolean" && t.selected
				});
			}
			return n;
		}
		return null;
	}
	_handleArrows(e) {
		if (e.keyCode === 40 || e.keyCode === 38) {
			e.preventDefault();
			let t = this._domElements.optionsContainer.classList.contains("visible"), n = this._multiselect.querySelector(".multiselect__options > ul");
			if (!t) this._domElements.optionsContainer.classList.add("visible"), this._domElements.optionsContainer.setAttribute("style", Q.multiselect__options_visible), n.firstElementChild.classList.add("arrow-selected"), n.firstElementChild.setAttribute("style", Q.multiselect__options_ul_li_arrow_selected), n.firstElementChild.scrollIntoView(!1);
			else {
				let t = this._multiselect.querySelector(".multiselect__options ul li.arrow-selected"), r = {
					ArrowUp: "previous",
					Up: "previous",
					ArrowDown: "next",
					Down: "next"
				};
				if (!t) {
					n.firstElementChild.classList.add("arrow-selected"), n.firstElementChild.setAttribute("style", Q.multiselect__options_ul_li_arrow_selected), n.firstElementChild.scrollIntoView(!1);
					return;
				}
				if (t.classList.remove("arrow-selected"), t.setAttribute("style", Q.multiselect__options_ul_li), t = t[r[e.key] + "ElementSibling"], !t) {
					t = n.children[r[e.key] === "next" ? 0 : n.children.length - 1], t.classList.add("arrow-selected"), t.setAttribute("style", Q.multiselect__options_ul_li_arrow_selected), this._scrollIntoView(n, t);
					return;
				}
				t.classList.add("arrow-selected"), t.setAttribute("style", Q.multiselect__options_ul_li_arrow_selected), this._scrollIntoView(n, t);
			}
		}
	}
	_handleBackspace(e) {
		if (e.keyCode === 8 && e.target.value === "") {
			let e = this._selectedOptions.length > 0 ? this._selectedOptions[this._selectedOptions.length - 1] : null;
			if (e) {
				let t = this._multiselect.querySelector(`li[data-value="${e.value}"]`);
				this._handleOption(t), this._selectedOptions.length === 0 && (this._domElements.optionsContainer.classList.remove("visible"), this._domElements.optionsContainer.setAttribute("style", Q.multiselect__options));
			}
		}
	}
	_handleClearSelectionBtn() {
		this._selectedOptions.length > 0 ? this._domElements.clear.style.display = "flex" : this._domElements.clear.style.display = "none";
	}
	_handleEnter(e) {
		if (e.keyCode === 13) {
			let e = this._multiselect.querySelector(".multiselect__options ul li.arrow-selected");
			e && (this._handleOption(e), this._closeList());
		}
	}
	_handleOption(e, t = !0) {
		for (let n = 0; n < this._selectedOptions.length; n++) if (this._selectedOptions[n].value === e.dataset.value) return e.classList.remove("multiselect__options--selected"), e.setAttribute("style", Q.multiselect__options), this._selectedOptions.splice(n, 1), this._removeOptionFromList(e.dataset.value), this._handleClearSelectionBtn(), this._handlePlaceholder(), t && this._dispatchEvent({
			action: "REMOVE_OPTION",
			value: e.dataset.value,
			selection: this._selectedOptions
		});
		for (let n = 0; n < this._options.length; n++) {
			let r = this._options[n];
			if (r.value === e.dataset.value) return e.classList.add("multiselect__options--selected"), e.setAttribute("style", Q.multiselect__options_selected), this._selectedOptions = [...this._selectedOptions, r], this._addOptionToList(r, n), this._handleClearSelectionBtn(), this._handlePlaceholder(), t && this._dispatchEvent({
				action: "ADD_OPTION",
				value: e.dataset.value,
				selection: this._selectedOptions
			});
		}
	}
	_handlePlaceholder() {
		this._domElements.input.placeholder = this._placeholder;
	}
	_initSelectedList() {
		let e = !1;
		for (let t = 0; t < this._options.length; t++) {
			let n = this._options[t];
			if (n.selected) {
				e = !0;
				let r = this._domElements.options.find((e) => e.dataset.value === n.value);
				r.classList.add("multiselect__options--selected"), r.setAttribute("style", Q.multiselect__options_selected), this._selectedOptions = [...this._selectedOptions, n], this._addOptionToList(n, t);
			}
		}
		e && this._handleClearSelectionBtn(), this._handlePlaceholder();
	}
	_processTemplate(e, t) {
		let n = e, r = e.match(/\$\{(\w+)\}/g).map((e) => e.replace(/\$\{|\}/g, ""));
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			n = n.replace(`\$\{${i}\}`, this._data[t][i] ?? "");
		}
		return n;
	}
	_removeAllArrowSelected() {
		let e = "arrow-selected", t = this._domElements.options.find((t) => t.classList.contains(e));
		t && t.classList.remove(e) && t.setAttribute("style", Q.multiselect__options_ul_li);
	}
	_removeOptionFromList(e) {
		let t = this._multiselect.querySelector(`span[data-value="${e}"]`);
		t && t.parentNode && t.parentNode.removeChild(t);
	}
	_renderOptionsList() {
		let e = `
        <div class="multiselect__options" style="${Q.multiselect__options}">
          <ul style="${Q.multiselect__options_ul}">
          ${this._options.length > 0 && !this._itemTemplate ? this._options.map((e) => `
              <li data-value="${e.value}" style="${Q.multiselect__options_ul_li}">${e.text}</li>
            `).join("") : ""}

          ${this._options.length > 0 && this._itemTemplate ? this._options.map((e, t) => `
              <li data-value="${e.value}" style="${Q.multiselect__options_ul_li}">${this._processTemplate(this._itemTemplate, t)}</li>
            `).join("") : ""}
          ${this._showNoData(this._options.length === 0)}
          </ul>
        </div>
      `;
		this._multiselect.insertAdjacentHTML("beforeend", e);
	}
	_renderMultiselect() {
		this._select.style.display = "none";
		let e = "iconic-" + this._generateId(20);
		this._multiselect = document.createElement("div"), this._multiselect.setAttribute("id", e), this._multiselect.setAttribute("class", "multiselect__container"), this._multiselect.setAttribute("style", Q.multiselect__container);
		let t = `
        <div class="multiselect__wrapper" style="${Q.multiselect__wrapper}">
          <input class="multiselect__input" style="${Q.multiselect__input}" placeholder="${this._placeholder}" />
        </div>
        <span style="display: none;" class="multiselect__clear-btn" style="${Q.multiselect__clear_btn}">${this._cross}</span>
    `;
		this._multiselect.innerHTML = t, this._selectContainer.appendChild(this._multiselect);
	}
	_scrollIntoView(e, t) {
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		n.top < r.bottom - t.offsetHeight || (e.scrollTop = t.clientHeight + (t.offsetTop - t.offsetHeight)), n.bottom > r.top + t.offsetHeight || (e.scrollTop = t.clientHeight + (t.offsetTop - t.offsetHeight) - (e.offsetHeight - (t.offsetHeight + (t.offsetHeight - t.clientHeight))));
	}
	_showNoData(e) {
		return e ? `<p class="multiselect__options--no-data" style="${Q.multiselect__options_ul_p_multiselect__options_no_data}">${this._noData}</p>` : "";
	}
	_showNoResults(e) {
		let t = this._multiselect.querySelector(".multiselect__options--no-results");
		if (e) {
			let e = `<p class="multiselect__options--no-results" style="${Q.multiselect__options_ul_p_multiselect__options_no_results}">${this._noResults}</p>`;
			!t && this._domElements.optionsContainerList.insertAdjacentHTML("beforeend", e);
		} else t && t.parentNode && t.parentNode.removeChild(t);
	}
}, cn = "✓", ln = "✕", un = "-", dn = O;
function fn(e, t, n) {
	let r = e.createElement("solid-ui-error-state");
	return r.title = t, r.message = String(n), r.addEventListener("close", () => r.remove()), r;
}
K[f.ui("AutocompleteField").uri] = function(e, n, r, i, a, o, s) {
	async function c(n, r) {
		if (!r) throw Error("autocompleteField:  No name set.");
		let a = u.the(i, g, null, o);
		if (a) {
			let e = u.any(a, _, null, o);
			if (a.equals(n) && e && e.sameTerm(r)) return;
		}
		let c = a ? u.statementsMatching(i, g, a, o).concat(u.statementsMatching(a, _, null, o)) : [], l = [t(i, g, n, o), t(n, _, r, o)];
		try {
			await u.updater?.updateMany(c, l);
		} catch (t) {
			s(!1, t), p.appendChild(R(e, "Autocomplete form data update error:" + t, null, t));
			return;
		}
		s(!0, "");
	}
	async function l(t, n) {
		let r = u.the(i, g, null, o);
		if (!r) {
			s(!1, "NO data to elete"), p.appendChild(R(e, "Autocomplete delete: no old data!"));
			return;
		}
		let a = u.statementsMatching(i, g, r, o).concat(u.statementsMatching(r, _, null, o)), c = [];
		try {
			await u.updater?.updateMany(a, c);
		} catch (t) {
			let n = /* @__PURE__ */ Error("Autocomplete form data delete error:" + t);
			s(!1, t), p.appendChild(R(e, n, null, t));
			return;
		}
		s(!0, "");
	}
	if (i.termType !== "NamedNode") throw Error("Sorry this field only works on NamedNode subjects (for editable)");
	let u = O, d = a.doc ? a.doc() : null, p = e.createElement("div");
	n && n.appendChild(p);
	let m = e.createElement("div");
	m.setAttribute("class", "formFieldName"), m.setAttribute("style", E.formFieldNameBoxStyle), p.appendChild(m);
	let h = e.createElement("div");
	h.setAttribute("class", "formFieldValue"), p.appendChild(h);
	let g = u.any(a, f.ui("property"));
	if (!g) return p.appendChild(R(e, "Error: No property given for autocomplete field: " + a));
	let _ = u.any(a, f.ui("labelProperty")) || f.schema("name"), v = u.any(a, f.ui("dataSource"));
	if (!v) return p.appendChild(R(e, "Error: No data source given for autocomplete field: " + a));
	let y = {
		label: u.anyJS(v, f.schema("name"), null, v.doc()),
		logo: u.any(v, f.schema("logo"), null, v.doc())
	}, b = u.any(a, f.ui("targetClass"), null, a.doc()) || u.any(v, f.ui("targetClass"), null, v.doc());
	b && (y.targetClass = b), y.objectURIBase = u.any(v, f.ui("objectURIBase"), null, v.doc()) || void 0;
	let x = u.anyJS(v, f.ui("endpoint"), null, v.doc());
	if (x) {
		if (y.endpoint = x, y.searchByNameQuery = u.anyJS(v, f.ui("searchByNameQuery"), null, v.doc()), !y.searchByNameQuery) return p.appendChild(R(e, "Error: No searchByNameQuery given for endpoint data Source: " + a));
		y.insitituteDetailsQuery = u.anyJS(v, f.ui("insitituteDetailsQuery"), null, v.doc());
	} else {
		let t = u.anyJS(v, f.ui("searchByNameURI"));
		if (!t) return p.appendChild(R(e, "Error: No searchByNameURI OR sparql endpoint given for dataSource: " + v));
		y.searchByNameURI = t;
	}
	let S = u.anyJS(a, f.ui("suppressEmptyUneditable"), null, d), C = u.updater?.editable(o.uri), w = {
		permanent: !0,
		targetClass: y.targetClass,
		queryParams: y
	};
	w.size = u.anyJS(a, f.ui("size"), null, d) || void 0;
	let T = u.any(i, g, void 0, o);
	if (T) w.currentObject = T, w.currentName = u.any(w.currentObject, _, null, o);
	else if (T = u.any(a, f.ui("default"))) w.currentObject = T, w.currentName = u.any(w.currentObject, _, null, o);
	else if (S && !C) return p.style.display = "none", p;
	return m.appendChild(vt(e, g, a)), on(e, i, {
		editable: C,
		dbLookup: !0
	}, w, c, l).then((e) => {
		h.appendChild(e);
	}, (t) => {
		h.appendChild(R(e, `Error rendering autocomplete ${a}: ${t}`, "#fee", t));
	}), p;
};
function pn(e, t, n, r, i, a, o) {
	let s = a.children;
	for (let c = 0; c < o.length; c++) {
		let l = o[c];
		if (mt(l) === f.ui("Options").uri) {
			let o = q(e, l)(e, null, t, n, l, r, i);
			g("Refreshing Options field by replacing it."), a.insertBefore(o, s[c]), a.removeChild(s[c + 1]);
		}
	}
}
K[f.ui("Form").uri] = K[f.ui("Group").uri] = function(e, t, n, r, i, a, o) {
	let s = e.createElement("div"), c = f.ui;
	if (t && t.appendChild(s), !i) return;
	let l = r.toNT() + "|" + i.toNT();
	if (n[l]) return s.appendChild(e.createTextNode("Group: see above " + l)), s;
	let u = {};
	for (let e in n) u[e] = 1;
	u[l] = 1;
	let d = i.doc ? i.doc() : null, p = dn.any(i, c("weight"), null, d), m = p ? Number(p.value) : 1;
	if (m > 3 || m < 0) return s.appendChild(R(e, `Form Group weight ${m} should be 0-3`));
	s.setAttribute("style", E.formGroupStyle[m]), s.style.display = "flex", s.style.flexDirection = "column", s.class = "form-weight-" + m;
	let h = dn.any(i, c("parts"), null, d), g;
	if (h ? g = h.elements : (h = dn.each(i, c("part"), null, d), g = xn(h)), !h) return s.appendChild(R(e, "No parts to form! "));
	for (let t = 0; t < g.length; t++) {
		let i = g[t], c = q(e, i);
		s.appendChild(c(e, null, u, r, i, a, function(t, i) {
			t && i && i.widget && i.widget === "select" && pn(e, n, r, a, o, s, g), o(t, {
				widget: "group",
				change: i
			});
		}));
	}
	return s;
}, K[f.ui("Options").uri] = function(e, t, n, r, i, a, s) {
	let c = O, l = e.createElement("div"), u = i.doc ? i.doc() : null, d = f.ui;
	t && t.appendChild(l);
	let p = c.any(i, d("dependingOn"));
	p ||= f.rdf("type");
	let m = c.each(i, d("case"), null, u);
	m || l.appendChild(R(e, "No cases to Options form. "));
	let h;
	h = p.sameTerm(f.rdf("type")) ? Object.keys(c.findTypeURIs(r)).map((e) => o(e)) : c.each(r, p);
	for (let t = 0; t < m.length; t++) {
		let o = m[t], f = c.each(o, d("for"), null, u), p = !1;
		for (let e = 0; e < f.length; e++) for (let t of h) {
			let n = f[e];
			(t.sameTerm(f) || t.termType === n.termType && t.value === n.value) && (p = !0);
		}
		if (p) {
			let t = c.the(o, d("use"));
			if (t) _n(e, l, n, r, t, a, s);
			else return l.appendChild(R(e, "No \"use\" part for case in form " + i)), l;
			break;
		}
	}
	return l;
}, K[f.ui("Multiple").uri] = function(e, n, r, i, o, s, c) {
	function l(e) {
		return e.map((e) => e.toString().slice(-7)).join(", ");
	}
	async function u() {
		let n = $(s);
		if (T) ee(), P.elements.push(n), await I();
		else {
			let r = k ? [t(n, E, i, s)] : [t(i, E, n, s)];
			try {
				await h.updater.update([], r);
			} catch (t) {
				let n = "Error adding to unordered multiple: " + t;
				x.appendChild(R(e, n)), _(n);
			}
			L();
		}
	}
	function d(n) {
		async function a() {
			if (T) {
				g("pre delete: " + l(P.elements));
				for (let e = 0; e < P.elements.length; e++) if (P.elements[e].sameTerm(n)) {
					P.elements.splice(e, 1), await I();
					return;
				}
			} else if (h.holds(i, E, n, s)) {
				let r = [t(i, E, n, s)];
				h.updater.update(r, [], function(t, n, r) {
					n ? N.removeChild(d) : N.appendChild(fn(e, "Unable to remove item", "The item could not be removed from the remote store: " + r));
				});
			}
		}
		async function o(e, t) {
			g("pre move: " + l(P.elements));
			let r = 0;
			for (; r < P.elements.length && !P.elements[r].sameTerm(n); r++);
			if (r === P.elements.length && alert("list move: not found element for " + n), t) {
				if (r === 0) {
					alert("@@ boop - already at top   -temp message");
					return;
				}
				P.elements.splice(r - 1, 2, P.elements[r], P.elements[r - 1]);
			} else {
				if (r === P.elements.length - 1) {
					alert("@@ boop - already at bottom   -temp message");
					return;
				}
				P.elements.splice(r, 2, P.elements[r + 1], P.elements[r]);
			}
			await I();
		}
		function u(e, t) {
			g(`Item done callback for item ${n.toString()}`), e || _("  Item done callback: Error: " + t), c(e, t);
		}
		b("Multiple: render object: " + n);
		let d = q(e, M)(e, null, r, n, M, s, u);
		if (d.subject = n, h.updater.editable(s.uri) && (U(e, d, A, a), T)) {
			let t = e.createElement("div");
			t.style.display = "grid", t.style.gridTemplateColumns = "auto 3em", t.style.gridTemplateRows = "50% 50%";
			let n = W(e, z.iconBase + "noun_1369237.svg", "Move Up", async (e) => o(e, !0)), r = W(e, z.iconBase + "noun_1369241.svg", "Move Down", async (e) => o(e, !1)), i = e.createElement("div");
			return i.appendChild(d), t.appendChild(i), t.appendChild(n), t.appendChild(r), n.style.gridColumn = 2, r.style.gridColumn = 2, n.style.gridRow = 1, r.style.padding = "0em", n.style.padding = "0em", r.style.gridRow = 2, i.style.gridColumn = 1, i.style.gridRowStart = "span 2", t;
		}
		return d;
	}
	let p = z.iconBase + "noun_19460_green.svg", h = O, v = o.doc ? o.doc() : null, x = e.createElement("div"), S = x, C = f.ui;
	n && n.appendChild(x);
	let w = h.any(o, C("ordered")), T = w ? a.toJS(w) : !1, E = h.any(o, C("property")), k = h.anyJS(o, C("reverse"), null, v);
	if (!E) return x.appendChild(R(e, "No property to multiple: " + o)), S;
	let A = h.any(o, C("label"));
	A ||= D(E);
	let j = h.any(o, C("min"));
	j = j ? 0 + j.value : 0;
	let M = h.any(o, C("part"));
	if (!M) return x.appendChild(R(e, "No part to multiple: " + o)), S;
	let N = x.appendChild(e.createElement("div"));
	N.style.display = "flex", N.style.flexDirection = "column";
	let P, F;
	if (F = k ? h.any(null, E, i, s) : h.any(i, E, null, s), T ? (P = k ? h.any(null, E, i, s) : h.any(i, E, null, s), F = P ? P.elements : []) : (F = k ? h.each(null, E, i, s) : h.each(i, E, null, s), P = null), h.updater.editable(s.uri)) {
		let t = x.appendChild(e.createElement("div"));
		t.style.padding = "0.5em";
		let n = t.appendChild(e.createElement("img"));
		n.setAttribute("src", p), n.setAttribute("style", "margin: 0.2em; width: 1.5em; height:1.5em"), n.title = "Click to add another " + A;
		let r = e.createElement("span");
		r.textContent = (F.length === 0 ? "Add another " : "Add ") + A, t.addEventListener("click", async (e) => {
			await u();
		}, !0), t.appendChild(r);
	}
	function ee() {
		P || (P = new m(), k ? h.add(P, E, i, s) : h.add(i, E, P, s));
	}
	async function I() {
		g("save list: " + l(P.elements)), ee();
		try {
			await h.fetcher.putBack(s);
		} catch (t) {
			x.appendChild(R(e, "Error trying to put back a list: " + t));
			return;
		}
		L();
	}
	function L() {
		let e;
		if (T) {
			let t = k ? h.the(null, E, i, s) : h.the(i, E, null, s);
			e = t ? t.elements : [];
		} else e = k ? h.each(null, E, i, s) : h.each(i, E, null, s), e.sort();
		y(N, e, d);
	}
	N.refresh = L, L();
	async function te() {
		let e = j - F.length;
		if (e > 0) {
			for (let t = 0; t < e; t++) g("Adding extra: min " + j), await u();
			await I();
		}
	}
	return te().then(() => {
		g(" Multiple render: async stuff ok");
	}, (e) => {
		_(" Multiple render: async stuff fails. #### ", e);
	}), S;
}, K[f.ui("PhoneField").uri] = Y, K[f.ui("EmailField").uri] = Y, K[f.ui("ColorField").uri] = Y, K[f.ui("DateField").uri] = Y, K[f.ui("DateTimeField").uri] = Y, K[f.ui("TimeField").uri] = Y, K[f.ui("NumericField").uri] = Y, K[f.ui("IntegerField").uri] = Y, K[f.ui("DecimalField").uri] = Y, K[f.ui("FloatField").uri] = Y, K[f.ui("TextField").uri] = Y, K[f.ui("SingleLineTextField").uri] = Y, K[f.ui("NamedNodeURIField").uri] = Y, K[f.ui("MultiLineTextField").uri] = function(e, t, n, r, i, a, o) {
	let s = f.ui, c = O, l = i.doc ? i.doc() : null, u = c.any(i, s("property"));
	if (!u) return R(e, "No property to text field: " + i);
	let d = e.createElement("div");
	d.style.display = "flex", d.style.flexDirection = "row";
	let p = d.appendChild(e.createElement("div"));
	p.style.width = S.formFieldNameBoxWidth;
	let m = d.appendChild(e.createElement("div"));
	p.appendChild(vt(e, u, i)), a = yt(r, u, a);
	let h = c.anyJS(r, u, null, a) || "", g = c.updater.editable(a.uri), _ = i && c.anyJS(i, f.ui("suppressEmptyUneditable"), null, l);
	!g && _ && h === "" && (d.style.display = "none");
	let v = Tn(e, c, r, u, a, o);
	return m.appendChild(v), t && t.appendChild(d), d;
};
function mn(e, n, r, i, a, o, s, c) {
	let l = f.ui, u = O, d = u.any(a, l("property"));
	if (!d) {
		let t = R(e, "No property to boolean field: " + a);
		return n && n.appendChild(t), t;
	}
	let p = u.any(a, l("label"));
	p ||= D(d, !0), o = yt(i, d, o);
	let m = u.any(i, d);
	m === void 0 && (m = !1);
	let h = t(i, d, !0, o), g = t(i, d, !1, o), _ = An(e, u, p, g, h, a, o, c);
	return n && n.appendChild(_), _;
}
K[f.ui("BooleanField").uri] = function(e, t, n, r, i, a, o) {
	return mn(e, t, n, r, i, a, o, !1);
}, K[f.ui("TristateField").uri] = function(e, t, n, r, i, a, o) {
	return mn(e, t, n, r, i, a, o, !0);
}, K[f.ui("Classifier").uri] = function(e, t, n, r, i, a, o) {
	let s = O, c = f.ui, l = s.any(i, c("category"));
	if (!l) return R(e, "No category for classifier: " + i);
	b("Classifier: dataDoc=" + a);
	let u = function(e, t) {
		return o(e || e, t);
	}, d = e.createElement("div");
	d.setAttribute("class", "classifierBox");
	let p = e.createElement("div");
	p.setAttribute("class", "formFieldName classifierBox-label"), p.appendChild(vt(e, l, i)), d.appendChild(p);
	let m = e.createElement("div");
	m.setAttribute("class", "formFieldValue classifierBox-selectBox");
	let h = kn(e, s, r, l, a, u);
	if (h && h.querySelectorAll) {
		let e = h.querySelectorAll("select");
		e.length && !s.updater.editable(a.uri) && e.forEach((e) => {
			e.readOnly = !0, e.style = E.textInputStyleUneditable;
		});
	}
	return m.appendChild(h), d.appendChild(m), t && t.appendChild(d), d;
}, K[f.ui("Choice").uri] = function(e, n, r, i, a, s, c) {
	let l = f.ui, u = O, d = a.doc ? a.doc() : null, p, m = e.createElement("div");
	m.setAttribute("class", "choiceBox"), n && n.appendChild(m);
	let h = e.createElement("div");
	h.setAttribute("class", "formFieldName choiceBox-label"), m.appendChild(h);
	let g = e.createElement("div");
	g.setAttribute("class", "formFieldValue choiceBox-selectBox"), m.appendChild(g);
	let _ = u.any(a, l("property"));
	if (!_) return m.appendChild(R(e, "No property for Choice: " + a));
	h.appendChild(vt(e, _, a));
	let v = u.any(a, l("from"));
	if (!v) return R(e, "No 'from' for Choice: " + a);
	let y = u.any(a, l("use")), b = {
		form: a,
		subForm: y,
		disambiguate: !1
	};
	function x(e) {
		let t = [], n;
		t = u.each(void 0, f.rdf("type"), v, d);
		for (let n in Nn(u, v, e)) t.push(u.fromNT(n));
		if (v.sameTerm(f.rdfs("Class"))) for (p in Xe()) t.push(u.sym(p));
		else if (v.sameTerm(f.rdf("Property"))) {
			for (p in n = Ze(u), n.op) t.push(u.fromNT(p));
			for (p in n.dp) t.push(u.fromNT(p));
			b.disambiguate = !0;
		} else if (v.sameTerm(f.owl("ObjectProperty"))) {
			for (p in n = Ze(u), n.op) t.push(u.fromNT(p));
			b.disambiguate = !0;
		} else if (v.sameTerm(f.owl("DatatypeProperty"))) {
			for (p in n = Ze(u), n.dp) t.push(u.fromNT(p));
			b.disambiguate = !0;
		}
		return t;
	}
	u.any(a, l("canMintNew")) && (b.mint = "* Create new *");
	let S = u.any(a, l("multiselect"));
	S && (b.multiSelect = !0);
	let C = u.each(a, l("search-full-store")).length ? null : s, w;
	return g.refresh = function() {
		let n = u.each(i, _, null, s).map((e) => e.value), r = x(C);
		if (r.push(n), r = Sn(r), w = jn(e, g, u, i, _, r, n, v, b, s, c), g.innerHTML = "", g.appendChild(w), S) {
			let r = new sn({
				placeholder: w.selected,
				select: w,
				container: g,
				textField: "textField",
				valueField: "valueField"
			});
			r.init(), r.subscribe(function(r) {
				if (r.action === "REMOVE_OPTION" && (n = n.filter(function(e) {
					return e !== r.value;
				})), r.action === "CLEAR_ALL_OPTIONS" && (n = []), r.action === "ADD_OPTION") {
					if ((r.value + "").includes("Create new")) {
						let r = $(s), a = [];
						a.push(t(i, _, u.sym(r), s)), v && a.push(t(r, f.rdf("type"), u.sym(v), s)), y && hn(e, g, {}, o(r), y, s, function(t, i) {
							t ? (u.updater.update([], a, function(t, n, r) {
								n || g.appendChild(R(e, "Error updating select: " + r));
							}), n.push(r), c && c(t, {
								widget: "select",
								event: "new"
							})) : g.appendChild(R(e, "Error updating data in field of select: " + i));
						});
					} else n.push(r.value);
				}
				w.update(n);
			});
		}
	}, g.refresh(), w && w.refresh && w.refresh(), m;
};
function hn(e, t, n, r, i, a, o) {
	q(e, i)(e, t, n, r, i, a, o);
}
K[f.ui("Comment").uri] = K[f.ui("Heading").uri] = function(e, t, n, r, i, a, o) {
	let s = f.ui, c = O, l = c.any(i, s("contents"));
	l ||= "Error: No contents in comment field.";
	let u = i.doc ? i.doc() : null, d = ft[mt(i)] || {}, p = e.createElement("div");
	t && t.appendChild(p);
	let m = p.appendChild(e.createElement(d.element));
	m.textContent = l, gt(m, i);
	let h = c.anyJS(i, f.ui("suppressIfUneditable"), null, u), g = c.updater.editable(a.uri);
	return h && !g && (p.style.display = "none"), p;
};
function gn(e, t, n, r, i) {
	let a = e.createElement("button");
	return a.setAttribute("type", "button"), a.innerHTML = "Edit " + D(f.ui("Form")), a.addEventListener("click", function(o) {
		_n(e, t, {}, n, f.ui("FormForm"), r, i).setAttribute("style", f.ui("FormForm").sameTerm(n) ? "background-color: #fee;" : "background-color: #ffffe7;"), a.parentNode.removeChild(a);
	}, !0), a;
}
function _n(e, t, n, r, i, a, o) {
	return q(e, i)(e, t, n, r, i, a, o);
}
function vn(e, t) {
	let n = e.each(void 0, f.rdf("range"), t);
	[
		f.rdfs("comment"),
		f.dc("title"),
		f.foaf("name"),
		f.foaf("homepage")
	].forEach(function(e) {
		n.push(e);
	});
	let r = e.each(void 0, f.rdf("type"), t);
	r.length > 60 && (r = r.slice(0, 60));
	let i = {};
	for (let t = 0; t < (r.length > 60 ? 60 : r.length); t++) e.statementsMatching(r[t], void 0, void 0).forEach(function(e) {
		i[e.predicate.uri] = !0;
	});
	n.forEach(function(e) {
		i[e.uri] = !0;
	});
	let a = [];
	for (let t in i) a.push(e.sym(t));
	return a;
}
function yn(e, t, n) {
	let r = [e.sym(t)];
	for (; r.length > 0;) {
		let t = r.shift(), i = e.each(t, n);
		if (b("Lists for " + t + ", " + n + ": " + i.length), i.length !== 0) return i;
		let a = e.each(t, f.rdfs("subClassOf"));
		for (let e = 0; e < a.length; e++) r.push(a[e]), b("findClosest: add super: " + a[e]);
	}
	return [];
}
function bn(e) {
	let t = O;
	b("formsFor: subject=" + e);
	let n = t.findTypeURIs(e), r;
	for (r in n) b("   type: " + r);
	let i = t.bottomTypeURIs(n), a = [];
	for (let e in i) b("candidatesFor: trying bottom type =" + e), a = a.concat(yn(t, e, f.ui("creationForm"))), a = a.concat(yn(t, e, f.ui("annotationForm")));
	return a;
}
function xn(e) {
	let t = e.map(function(e) {
		return [dn.any(e, f.ui("sequence")) || 9999, e];
	});
	return t.sort(function(e, t) {
		return e[0] - t[0];
	}), t.map(function(e) {
		return e[1];
	});
}
function Sn(e) {
	let t = e.map(function(e) {
		return [D(e).toLowerCase(), e];
	});
	return t.sort(), t.map(function(e) {
		return e[1];
	});
}
function Cn(e, t, n, r, i, a, o, s) {
	let c = e.createElement("button");
	return c.setAttribute("type", "button"), c.innerHTML = "New " + D(i), c.addEventListener("click", function(l) {
		c.parentNode.appendChild(wn(e, t, n, r, i, a, o, s));
	}, !1), c;
}
function wn(e, n, r, i, a, o, s, c) {
	let l = e.createElement("form");
	if (!o) {
		let t = yn(n, a.uri, f.ui("creationForm"));
		if (t.length === 0) {
			let t = l.appendChild(e.createElement("p"));
			t.textContent = "I am sorry, you need to provide information about a " + D(a) + " but I don't know enough information about those to ask you.";
			let n = l.appendChild(e.createElement("button"));
			return n.setAttribute("type", "button"), n.setAttribute("style", "float: right;"), n.innerHTML = "Goto " + D(a), n.addEventListener("click", function(t) {
				e.outlineManager.GotoSubject(a, !0, void 0, !0, void 0);
			}, !1), l;
		}
		b("lists[0] is " + t[0]), o = t[0];
	}
	b("form is " + o), l.setAttribute("style", `border: 0.05em solid ${S.formBorderColor}; color: ${S.formBorderColor}`), l.innerHTML = "<h3>New " + D(a) + "</h3>";
	let u = q(e, o), d = $(s), p = !1, m = function(o, u) {
		if (!o) return c(o, u);
		let m = [];
		r && !n.holds(r, i, d, s) && m.push(t(r, i, d, s)), r && !n.holds(d, f.rdf("type"), a, s) && m.push(t(d, f.rdf("type"), a, s)), m.length ? n.updater.update([], m, h) : c(!0, u), p ||= l.appendChild(Qe(e, d));
	};
	function h(e, t, n) {
		return c(t, n);
	}
	return w("paneUtils Object is " + d), $e(e, u(e, l, {}, d, o, s, m)).setAttribute("style", "float: right;"), l.AJAR_subject = d, l;
}
function Tn(e, n, r, i, a, o) {
	let s = e.createElement("div"), c = n.anyJS(r, i, null, a) || "", l = e.createElement("textarea");
	s.appendChild(l), l.rows = c ? c.split("\n").length + 2 : 2, l.cols = 80, l.setAttribute("style", E.multilineTextInputStyle), c === null ? l.select() : l.value = c, s.refresh = function() {
		let e = n.any(r, i, null, a);
		e && e.value !== l.value && (l.value = e.value);
	};
	function u(c) {
		f.disabled = !0, f.setAttribute("style", "visibility: hidden; float: right;"), l.disabled = !0, l.style.color = S.textInputColorPending;
		let u = n.statementsMatching(r, i, null, a), d = t(r, i, l.value, a);
		n.updater.update(u, d, function(t, n, r) {
			n ? (l.style.color = S.textInputColor, l.disabled = !1) : s.appendChild(R(e, "Error (while saving change to " + a.uri + "): " + r)), o && o(n, r);
		});
	}
	let d = n.updater.editable(a.uri), f;
	return d ? (f = ze(e, u), f.disabled = !0, f.style.visibility = "hidden", f.style.float = "right", s.appendChild(f), l.addEventListener("keyup", function(e) {
		l.style.color = "green", f && (f.disabled = !1, f.style.visibility = "");
	}, !0), l.addEventListener("change", u, !0)) : (l.disabled = !0, l.style.backgroundColor = S.textInputBackgroundColorUneditable), s;
}
function En(e, n, r, i, a, o, s, c) {
	b("Select list length now " + a.length);
	let l = 0, u = {}, d = n.updater.editable(s.uri);
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		t.uri || h(`makeSelectForClassifierOptions: option does not have an uri: ${t}, with predicate: ${i}`), !t.uri || t.uri in u || (u[t.uri] = !0, l++);
	}
	if (l === 0 && !o.mint) return R(e, "Can't do selector with no options, subject= " + r + " property = " + i + ".");
	b("makeSelectForClassifierOptions: dataDoc=" + s);
	let p, m = function() {
		return p = {}, i.sameTerm(f.rdf("type")) ? p = n.findTypeURIs(r) : n.each(r, i, null, s).forEach(function(e) {
			p[e.uri] = !0;
		}), p;
	};
	p = m();
	let g = function(a) {
		_.disabled = !0;
		let l = [], u = [], d = function(e) {
			n.holds(r, i, e, s) && l.push(t(r, i, e, s));
		}, f;
		for (let a = 0; a < _.options.length; a++) {
			let l = _.options[a];
			if (l.selected && l.AJAR_mint) {
				if (o.mintClass) {
					let t = wn(e, n, r, i, o.mintClass, null, s, function(e, t) {
						e || c(e, t, { change: "new" });
					});
					_.parentNode.appendChild(t), f = t.AJAR_subject;
				} else f = $(s);
				u.push(t(r, i, f, s)), o.mintStatementsFun && (u = u.concat(o.mintStatementsFun(f)));
			}
			l.AJAR_uri && (l.selected && !(l.AJAR_uri in p) && u.push(t(r, i, n.sym(l.AJAR_uri), s)), !l.selected && l.AJAR_uri in p && d(n.sym(l.AJAR_uri)), l.selected && (_.currentURI = l.AJAR_uri));
		}
		let h = _.subSelect;
		for (; h && h.currentURI;) d(n.sym(h.currentURI)), h = h.subSelect;
		for (h = _.superSelect; h && h.currentURI;) d(n.sym(h.currentURI)), h = h.superSelect;
		function g(e, t) {
			c(e, {
				widget: "select",
				event: "new"
			});
		}
		w("makeSelectForClassifierOptions: data doc = " + s), n.updater.update(l, u, function(t, n, r) {
			if (p = m(), n) _.disabled = !1, f && q(e, o.subForm)(e, _.parentNode, {}, f, o.subForm, s, g);
			else return _.parentNode.appendChild(R(e, "Error updating data in select: " + r));
			c && c(n, {
				widget: "select",
				event: "change"
			});
		});
	}, _ = e.createElement("select");
	_.setAttribute("style", E.formSelectStyle), o.multiple && _.setAttribute("multiple", "true"), _.currentURI = null, _.refresh = function() {
		p = m();
		for (let e = 0; e < _.children.length; e++) {
			let t = _.children[e];
			t.AJAR_uri && (t.selected = t.AJAR_uri in p);
		}
		_.disabled = !1;
	};
	for (let t in u) {
		let r = n.sym(t), i = e.createElement("option");
		o.disambiguate ? i.appendChild(e.createTextNode(C(r, !0))) : i.appendChild(e.createTextNode(D(r, !0)));
		let a = n.any(r, n.sym("http://www.w3.org/ns/ui#backgroundColor"));
		a && i.setAttribute("style", "background-color: " + a.value + "; "), i.AJAR_uri = t, t in p && (i.setAttribute("selected", "true"), _.currentURI = t), _.appendChild(i);
	}
	if (d && o.mint) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(o.mint)), t.AJAR_mint = !0, _.insertBefore(t, _.firstChild);
	}
	if (_.currentURI == null && !o.multiple) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(o.nullLabel)), _.insertBefore(t, _.firstChild), t.selected = !0;
	}
	return d && _.addEventListener("change", g, !1), _;
}
function Dn(e, n, r, i, a, o, s, c) {
	b("Select list length now " + a.length);
	let l = 0, u = {}, d = n.updater.editable(s.uri);
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		t.uri || h(`makeSelectForOptions: option does not have an uri: ${t}, with predicate: ${i}`), !t.uri || t.uri in u || (u[t.uri] = !0, l++);
	}
	if (l === 0) return R(e, "Can't do selector with no options, subject= " + r + " property = " + i + ".");
	b("makeSelectForOptions: dataDoc=" + s);
	let p, m = function() {
		return p = {}, i.sameTerm(f.rdf("type")) ? p = n.findTypeURIs(r) : n.each(r, i, null, s).forEach(function(e) {
			e.uri && (p[e.uri] = !0);
		}), p;
	};
	p = m();
	let g = function(a) {
		_.disabled = !0;
		let o = [], l = [], u = function(e) {
			n.holds(r, i, e, s) && o.push(t(r, i, e, s));
		};
		for (let e = 0; e < _.options.length; e++) {
			let a = _.options[e];
			a.AJAR_uri && (a.selected && !(a.AJAR_uri in p) && l.push(t(r, i, n.sym(a.AJAR_uri), s)), !a.selected && a.AJAR_uri in p && u(n.sym(a.AJAR_uri)), a.selected && (_.currentURI = a.AJAR_uri));
		}
		let d = _.subSelect;
		for (; d && d.currentURI;) u(n.sym(d.currentURI)), d = d.subSelect;
		for (d = _.superSelect; d && d.currentURI;) u(n.sym(d.currentURI)), d = d.superSelect;
		w("selectForOptions: data doc = " + s), n.updater.update(o, l, function(t, n, r) {
			if (p = m(), n) _.disabled = !1;
			else return _.parentNode.appendChild(R(e, "Error updating data in select: " + r));
			c && c(n, {
				widget: "select",
				event: "change"
			});
		});
	}, _ = e.createElement("select");
	_.setAttribute("style", E.formSelectStyle), _.currentURI = null, _.refresh = function() {
		p = m();
		for (let e = 0; e < _.children.length; e++) {
			let t = _.children[e];
			t.AJAR_uri && (t.selected = t.AJAR_uri in p);
		}
		_.disabled = !1;
	};
	for (let t in u) {
		let r = n.sym(t), i = e.createElement("option");
		o.disambiguate ? i.appendChild(e.createTextNode(C(r, !0))) : i.appendChild(e.createTextNode(D(r, !0)));
		let a = n.any(r, n.sym("http://www.w3.org/ns/ui#backgroundColor"));
		a && i.setAttribute("style", "background-color: " + a.value + "; "), i.AJAR_uri = t, t in p && (i.setAttribute("selected", "true"), _.currentURI = t), _.appendChild(i);
	}
	if (!_.currentURI) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(o.nullLabel)), _.insertBefore(t, _.firstChild), t.selected = !0;
	}
	return d && _.addEventListener("change", g, !1), _;
}
function On(e, t, n, r, i, a) {
	let o = t.any(r, f.owl("disjointUnionOf")), s, c = !1;
	return o ? s = o.elements : (s = t.each(void 0, f.rdfs("subClassOf"), r), c = !0), b("Select list length " + s.length), s.length === 0 ? R(e, "Can't do " + (c ? "multiple " : "") + "selector with no subclasses of category: " + r) : s.length === 1 ? R(e, "Can't do " + (c ? "multiple " : "") + "selector with only 1 subclass of category: " + r + ":" + s[1]) : En(e, t, n, f.rdf("type"), s, {
		multiple: c,
		nullLabel: "* Select type *"
	}, i, a);
}
function kn(e, t, n, r, i, a) {
	function o() {
		c &&= (s.removeChild(c), null), u.currentURI && t.any(t.sym(u.currentURI), f.owl("disjointUnionOf")) && (c = kn(e, t, n, t.sym(u.currentURI), i, a), u.subSelect = c.firstChild, u.subSelect.superSelect = u, s.appendChild(c));
	}
	let s = e.createElement("span"), c = null;
	function l(e, t) {
		e && o(), a(e, t);
	}
	let u = On(e, t, n, r, i, l);
	return s.appendChild(u), o(), s;
}
function An(e, t, n, r, i, a, o, s) {
	let c = e.createElement("div"), l = _t(e, t, c, a, n), u = t.updater.editable(o.uri), d = e.createElement("button"), p = d;
	d.style = E.checkboxInputStyle, l.appendChild(d);
	function m(e) {
		if (!e) return [];
		if (e.object) return e.why ||= o, [e];
		if (e instanceof Array) return e;
		throw Error("buildCheckboxForm: bad param " + e);
	}
	i = m(i), r = m(r);
	function h(e) {
		return e.filter((e) => !t.holds(e.subject, e.predicate, e.object, e.why)).length === 0;
	}
	function _() {
		let n = h(i), o = n;
		if (r.length) {
			let l = h(r);
			if (n && l) return c.appendChild(R(e, "Inconsistent data in dataDoc!\n" + i + " and\n" + r)), c;
			if (!n && !l) {
				n = null;
				let e = t.any(a, f.ui("default"));
				o = e ? e.value === "1" : s ? null : !1;
			}
		}
		d.state = n, d.textContent = {
			true: cn,
			false: s ? ln : " ",
			null: un
		}[o];
	}
	if (_(), !u) return c;
	let v = !1;
	return d.addEventListener("click", function(n) {
		if (v) return;
		v = !0, d.disabled = !0;
		let a = !1, o = function() {
			return !a && (a = !0, v = !1, d.disabled = !1, !0);
		}, l = function(t) {
			p.style.color = "#000", p.style.backgroundColor = "#fee", c.appendChild(R(e, `Checkbox: Error updating dataDoc from ${d.state} to ${d.newState}:\n\n${t}`));
		};
		p.style.color = "#bbb";
		let u = d.state === !0 ? i : d.state === !1 ? r : [];
		d.newState = d.state === null ? !0 : d.state === !0 ? !1 : !s || null;
		let f = d.newState === !0 ? i : d.newState === !1 ? r : [];
		g(`  Deleting  ${u}`), g(`  Inserting ${f}`);
		try {
			let e = t.updater.update(u, f, function(e, n, r) {
				o() && (n ? (p.style.color = "#000", d.state = d.newState, d.textContent = {
					true: cn,
					false: ln,
					null: un
				}[d.state]) : (u.why && t.holds(u.subject, u.predicate, u.object, u.why) && g(" @@@@@ weird if 409 - does hold statement"), l(r)));
			});
			e && typeof e.then == "function" && e.catch(function(e) {
				o() && l(e instanceof Error ? e.message : e);
			}).finally(function() {
				o();
			});
		} catch (e) {
			throw o(), e;
		}
	}, !1), c;
}
function $(e) {
	let t = /* @__PURE__ */ new Date();
	return o(e.uri + "#id" + t.getTime());
}
function jn(e, n, r, i, a, s, c, l, u, d, p) {
	let m = {}, h = r.updater.editable(d.uri);
	for (let e = 0; e < s.length; e++) {
		let t = s[e];
		!t.uri || t.uri in m || (m[t.uri] = !0);
	}
	if (Object.keys(m).length === 0 && !u.mint) return R(e, "Can't do selector with no options, subject= " + i + " property = " + a + ".");
	b("makeSelectForChoice: dataDoc=" + d);
	function g() {
		let e = "--- choice ---";
		return a && a.termType !== "BlankNode" && (e = "* Select for property: " + D(a) + " *"), i && i.termType !== "BlankNode" && (e = "* Select for " + D(i, !0) + " *"), e;
	}
	function _() {
		let t = e.createElement("option");
		return t.appendChild(e.createTextNode(g())), t.disabled = !0, t.value = !0, t.hidden = !0, t.selected = !0, t;
	}
	let v = function(e) {
		n.removeChild(n.lastChild), y.refresh();
	}, y = e.createElement("select");
	y.setAttribute("style", E.formSelectStyle), y.setAttribute("id", "formSelect"), y.currentURI = null;
	for (let e in m) y.appendChild(x(e));
	if (h && u.mint) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(u.mint)), t.AJAR_mint = !0, y.insertBefore(t, y.firstChild);
	}
	y.children.length === 0 && y.insertBefore(_(), y.firstChild), y.update = function(n) {
		c = n;
		let s = [], u = [], m = function(e) {
			r.holds(i, a, e, d) && s.push(t(i, a, e, d));
		}, h = function(e) {
			r.holds(i, a, e, d) || u.push(t(i, a, e, d)), l && !r.holds(e, f.rdf("type"), r.sym(l), d) && u.push(t(e, f.rdf("type"), r.sym(l), d));
		}, g = r.each(i, a, null, d).map((e) => e.value);
		for (let e of g) Mn(e, c) || m(o(e));
		for (let e of c) e in g || h(o(e));
		r.updater.update(s, u, function(t, n, r) {
			if (!n) return y.parentNode.appendChild(R(e, "Error updating data in select: " + r));
			y.refresh(), p && p(n, {
				widget: "select",
				event: "change"
			});
		});
	}, y.refresh = function() {
		y.disabled = !0;
		let s = [], m;
		for (let n = 0; n < y.options.length; n++) {
			let o = y.options[n];
			if (o.selected && o.AJAR_mint) {
				if (u.mintClass) {
					let t = wn(e, r, i, a, l, u.subForm, d, function(e, t) {
						e || p(e, t, { change: "new" });
					});
					y.parentNode.appendChild(t), m = t.AJAR_subject;
				} else m = $(d);
				s.push(t(i, a, r.sym(m), d)), l && s.push(t(m, f.rdf("type"), r.sym(l), d)), u.mintStatementsFun && (s = s.concat(u.mintStatementsFun(m))), y.currentURI = m;
			}
			o.AJAR_uri && (o.selected && Mn(o.AJAR_uri, c) && (y.currentURI = o.AJAR_uri), Mn(o.AJAR_uri, c) || o.removeAttribute("selected"), Mn(o.AJAR_uri, c) && o.setAttribute("selected", "true"));
		}
		w("selectForOptions: data doc = " + d), y.currentURI && u.subForm && !u.multiSelect && hn(e, n, {}, o(y.currentURI), u.subForm, d, function(t, i) {
			t ? (r.updater.update([], s, function(t, r, i) {
				r || n.appendChild(R(e, "Error updating select: " + i));
			}), p && p(t, {
				widget: "select",
				event: "new"
			})) : n.appendChild(R(e, "Error updating data in field of select: " + i));
		}), y.disabled = !1;
	};
	function x(t) {
		let n = e.createElement("option"), i = r.sym(t), a;
		a = u.disambiguate ? C(i, !0) : D(i, !0), n.appendChild(e.createTextNode(a)), n.setAttribute("value", t);
		let o = r.any(i, r.sym("http://www.w3.org/ns/ui#backgroundColor"));
		return o && n.setAttribute("style", "background-color: " + o.value + "; "), n.AJAR_uri = t, Mn(i.value, c) && n.setAttribute("selected", "true"), n;
	}
	return h && y.addEventListener("change", v, !1), y;
}
function Mn(e, t) {
	let n = 0;
	for (; n < t.length; n++) if (t[n] === e) return !0;
	return !1;
}
function Nn(e, t, n) {
	let r, i, a, o, s, c, l, u, d, f, p, m = {};
	m[t.toNT()] = !0;
	let h = {}, g = e.transitiveClosure(m, e.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#subClassOf"), !0);
	for (let t in g) {
		s = e.statementsMatching(null, e.rdfFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), e.fromNT(t), n);
		for (let e = 0, t = s.length; e < t; e++) f = s[e], h[f.subject.toNT()] = f;
		c = e.each(null, e.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#domain"), e.fromNT(t), n);
		for (let t = 0, i = c.length; t < i; t++) for (o = c[t], l = e.statementsMatching(null, o, null, n), a = 0, r = l.length; a < r; a++) f = l[a], h[f.subject.toNT()] = f;
		u = e.each(null, e.rdfFactory.namedNode("http://www.w3.org/2000/01/rdf-schema#range"), e.fromNT(t), n);
		for (let t = 0, r = u.length; t < r; t++) for (o = u[t], d = e.statementsMatching(null, o, null, n), p = 0, i = d.length; p < i; p++) f = d[p], h[f.object.toNT()] = f;
	}
	return h;
}
// src/widgets/index.js
var Pn = /* @__PURE__ */ c({
	Group: () => se,
	GroupBuilder: () => ce,
	GroupPicker: () => oe,
	PeoplePicker: () => ae,
	Person: () => le,
	addStyleSheet: () => st,
	allClassURIs: () => Xe,
	appendForm: () => _n,
	askName: () => Be,
	attachmentList: () => qe,
	basicField: () => Y,
	buildCheckboxForm: () => An,
	button: () => W,
	cancelButton: () => G,
	clearElement: () => Ce,
	complain: () => Se,
	continueButton: () => ze,
	createLinkDiv: () => We,
	createLinkForURI: () => ve,
	createNameDiv: () => Ue,
	defaultAnnotationStore: () => Ye,
	deleteButtonWithCheck: () => U,
	editFormButton: () => gn,
	errorMessageBlock: () => R,
	extractLogURI: () => we,
	faviconOrDefault: () => Le,
	field: () => K,
	fieldFunction: () => q,
	fieldLabel: () => vt,
	fieldParams: () => ft,
	fieldStore: () => yt,
	fileUploadButtonDiv: () => dt,
	findClosest: () => yn,
	findImage: () => Pe,
	findImageFromURI: () => Ne,
	formatDateTime: () => Ee,
	formsFor: () => bn,
	iconForClass: () => je,
	imagesOf: () => Ae,
	index: () => nt,
	isAudio: () => ct,
	isImage: () => ut,
	isVideo: () => lt,
	linkButton: () => Qe,
	linkIcon: () => _e,
	makeDescription: () => Tn,
	makeDraggable: () => te,
	makeDropTarget: () => L,
	makeSelectForCategory: () => On,
	makeSelectForChoice: () => jn,
	makeSelectForClassifierOptions: () => En,
	makeSelectForNestedCategory: () => kn,
	makeSelectForOptions: () => Dn,
	mostSpecificClassURI: () => mt,
	newButton: () => Cn,
	newThing: () => $,
	openHrefInOutlineMode: () => Je,
	personTR: () => Ve,
	promptForNew: () => wn,
	propertiesForClass: () => vn,
	propertyTriage: () => Ze,
	publicData: () => Et,
	refreshTree: () => Ke,
	removeButton: () => $e,
	renderAsDiv: () => Ge,
	renderAsRow: () => He,
	renderAutoComplete: () => en,
	renderAutocompleteControl: () => on,
	renderNameValuePair: () => _t,
	selectorPanel: () => et,
	selectorPanelRefresh: () => tt,
	setImage: () => Ie,
	setName: () => ke,
	setVisible: () => Z,
	shortDate: () => Te,
	shortTime: () => Oe,
	sortByLabel: () => Sn,
	sortBySequence: () => xn,
	timestamp: () => De,
	uploadFiles: () => ne
});
export { L as C, te as S, Ke as _, bt as a, z as b, G as c, ze as d, U as f, Ve as g, Je as h, $ as i, Ce as l, je as m, _n as n, Be as o, Pe as p, An as r, W as s, Pn as t, Se as u, Ie as v, ne as w, R as x, Te as y };

//# sourceMappingURL=widgets-Dq62HtpS.js.map