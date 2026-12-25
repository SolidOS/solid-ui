import { A as l, C as c, G as e, I as u, M as i, P as a, R as o, T as s, U as t, W as n, l as r, t as d, w as f, z as p } from "./solidLogicSingleton.esm-2bni0w7x.js";
import { i as m, n as h, t as g } from "./debug-DqaivJV4.js";
import { a as _, c as v, f as y, i as b, n as x, o as S, p as C, s as w, t as T, u as E } from "./style-qNI_xj4o.js";
import { t as D } from "./ns-KgEx267v.js";
import { r as O, t as k } from "./index.esm-YoE5Pn5i.js";
import "./square-arrow-out-up-right-CyTmaQNA.js";
import "./error-state-2iqsEeme.js";
// node_modules/escape-html/index.js
var A = /* @__PURE__ */ t(((e, t) => {
	var n = /["'&<>]/;
	t.exports = function(e) {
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
	};
})), 
// node_modules/uuid/dist/stringify.js
j = [];
for (let e = 0; e < 256; ++e) j.push((e + 256).toString(16).slice(1));
function M(e, t = 0) {
	return (j[e[t + 0]] + j[e[t + 1]] + j[e[t + 2]] + j[e[t + 3]] + "-" + j[e[t + 4]] + j[e[t + 5]] + "-" + j[e[t + 6]] + j[e[t + 7]] + "-" + j[e[t + 8]] + j[e[t + 9]] + "-" + j[e[t + 10]] + j[e[t + 11]] + j[e[t + 12]] + j[e[t + 13]] + j[e[t + 14]] + j[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/rng.js
var N = /* @__PURE__ */ new Uint8Array(16), 
// src/widgets/dragAndDrop.js
P = /* @__PURE__ */ e(A()), ee = /* @__PURE__ */ e(r());
function F(e, t, n) {
	let r = function(e) {
		return e.split("\n").map((e) => e.trim()).filter((e) => e && e[0] !== "#");
	};
	e || h("@@@ addTargetListeners: ele " + e), e.addEventListener("dragover", function(e) {
		e.preventDefault(), e.stopPropagation(), e.dataTransfer.dropEffect = "copy";
	}), e.addEventListener("dragenter", function(e) {
		e.preventDefault(), e.stopPropagation(), h("dragenter event dropEffect: " + e.dataTransfer.dropEffect), this.localStyle && (this.savedStyle ||= T.dragEvent), e.dataTransfer.dropEffect = "link", h("dragenter event dropEffect 2: " + e.dataTransfer.dropEffect);
	}), e.addEventListener("dragleave", function(e) {
		e.stopPropagation(), h("dragleave event dropEffect: " + e.dataTransfer.dropEffect), this.localStyle = this.savedStyle ? this.savedStyle : T.dropEvent;
	}), e.addEventListener("drop", function(e) {
		e.preventDefault && e.preventDefault(), e.stopPropagation && e.stopPropagation(), h("Drop event. dropEffect: " + e.dataTransfer.dropEffect), h("Drop event. types: " + (e.dataTransfer.types ? e.dataTransfer.types.join(", ") : "NOPE"));
		let i = null, a;
		if (e.dataTransfer.types) {
			for (let t = 0; t < e.dataTransfer.types.length; t++) {
				let o = e.dataTransfer.types[t];
				if (o === "text/uri-list") i = r(e.dataTransfer.getData(o)), h("Dropped text/uri-list: " + i);
				else if (o === "text/plain") a = e.dataTransfer.getData(o);
				else if (o === "Files" && n) {
					let t = e.dataTransfer.files;
					for (let e = 0; t[e]; e++) {
						let n = t[e];
						h("Filename: " + n.name + ", type: " + (n.type || "n/a") + " size: " + n.size + " bytes, last modified: " + (n.lastModifiedDate ? n.lastModifiedDate.toLocaleDateString() : "n/a"));
					}
					n(t);
				}
			}
			let t = a ? a.trim() : "";
			i === null && t && t.slice(0, 4) === "http" && (i = [t], h("Warning: Poor man's drop: using text for URI"));
		} else i = r(e.dataTransfer.getData("Text")), h("WARNING non-standard drop event: " + i[0]);
		return h("Dropped URI list (2): " + i), i && t(i), this.localStyle = T.restoreStyle, !1;
	});
}
function I(e, t) {
	e.setAttribute("draggable", "true"), e.addEventListener("dragstart", function(n) {
		e.style.fontWeight = "bold", n.dataTransfer.setData("text/uri-list", t.uri), n.dataTransfer.setData("text/plain", t.uri), n.dataTransfer.setData("text/html", e.outerHTML), h("Dragstart: " + e + " -> " + t + "de: " + n.dataTransfer.dropEffect);
	}, !1), e.addEventListener("drag", function(e) {
		e.preventDefault(), e.stopPropagation();
	}, !1), e.addEventListener("dragend", function(n) {
		e.style.fontWeight = "normal", h("Dragend dropeffect: " + n.dataTransfer.dropEffect), h("Dragend: " + e + " -> " + t);
	}, !1);
}
function te(e, t, n, r, i) {
	let a = function(e, t) {
		let n = t?.response?.status ?? t?.status, r = t?.message || String(t), i = `Upload failed while putting ${e}`;
		return n === 413 ? `${i}: storage quota was exceeded. ${r}` : n ? `${i} (HTTP ${n}). ${r}` : `${i}. ${r}`;
	};
	for (let o = 0; t[o]; o++) {
		let s = t[o];
		h(" dropped: Filename: " + s.name + ", type: " + (s.type || "n/a") + " size: " + s.size + " bytes, last modified: " + (s.lastModifiedDate ? s.lastModifiedDate.toLocaleDateString() : "n/a"));
		let c = new FileReader();
		c.onload = function(t) {
			return function(o) {
				let s = o.target.result, c = "";
				h(" File read byteLength : " + s.byteLength);
				let l = t.type;
				if (!t.type || t.type === "") {
					if (!(l = ee.lookup(t.name))) {
						let e = "Filename needs to have an extension which gives a type we know: " + t.name;
						throw h(e), alert(e), Error(e);
					}
				} else {
					let e = ee.extension(t.type);
					e && e !== "false" && !t.name.endsWith("." + e) && t.type !== ee.lookup(t.name) && (c = "_." + e);
				}
				let u = t.type.startsWith("image/") && r || n, d = u + (u.endsWith("/") ? "" : "/") + encodeURIComponent(t.name) + c;
				e.webOperation("PUT", d, {
					data: s,
					contentType: l
				}).then((e) => {
					h(" Upload: put OK: " + d), i(t, d);
				}, (e) => {
					let t = a(d, e);
					throw h(t), alert(t), Error(t);
				});
			};
		}(s), c.readAsArrayBuffer(s);
	}
}
// src/widgets/error.ts
function L(e, t, n, r) {
	let i = e.createElement("div"), a = r || t instanceof Error ? t : null;
	return a ? (console.error(`errorMessageBlock: ${a} at: ${a.stack || "??"}`, a), i.textContent = a.message) : i.textContent = t, i.appendChild(H(e, () => {
		i.parentNode && i.parentNode.removeChild(i);
	})).style = T.errorCancelButton, i.setAttribute("style", T.errorMessageBlockStyle), i.style.backgroundColor = n || x.defaultErrorBackgroundColor, i;
}
// src/lib/iconBase.ts
var ne = "https://solidos.github.io/solid-ui/src", R = typeof module < "u" && module.scriptURI ? {
	iconBase: module.scriptURI.slice(0, module.scriptURI.lastIndexOf("/")) + "/icons/",
	originalIconBase: module.scriptURI.slice(0, module.scriptURI.lastIndexOf("/")) + "/originalIcons/"
} : typeof $SolidTestEnvironment < "u" && $SolidTestEnvironment.iconBase ? {
	iconBase: $SolidTestEnvironment.iconBase,
	originalIconBase: $SolidTestEnvironment.originalIconBase
} : {
	iconBase: ne + "/icons/",
	originalIconBase: ne + "/originalIcons/"
};
h("   icons.iconBase is set to : " + R.iconBase);
var re = R.iconBase;
R.originalIconBase;
// src/widgets/peoplePicker.js
var z = d.store, ie = class {
	constructor(e, t, n, r) {
		this.options = r || {}, this.element = e, this.typeIndex = t, this.groupPickedCb = n, this.selectedgroup = this.options.selectedgroup, this.onSelectGroup = this.onSelectGroup.bind(this);
	}
	render() {
		let e = document.createElement("div");
		if (e.style.maxWidth = "350px", e.style.minHeight = "200px", e.style.outline = "1px solid black", e.style.display = "flex", this.selectedgroup) {
			e.style.flexDirection = "column";
			let t = document.createElement("div");
			new oe(t, this.selectedgroup).render();
			let n = document.createElement("button");
			n.textContent = (0, P.default)("Change group"), n.addEventListener("click", (e) => {
				this.selectedgroup = null, this.render();
			}), e.appendChild(t), e.appendChild(n);
		} else this.findAddressBook(this.typeIndex).then(({ book: t }) => {
			let n = document.createElement("button");
			n.textContent = (0, P.default)("Pick an existing group"), n.style.margin = "auto", n.addEventListener("click", (n) => {
				new ae(e, t, this.onSelectGroup).render();
			});
			let r = document.createElement("button");
			r.textContent = (0, P.default)("Create a new group"), r.style.margin = "auto", r.addEventListener("click", (e) => {
				this.createNewGroup(t, this.options.defaultNewGroupName).then(({ group: e }) => {
					new se(this.element, t, e, this.onSelectGroup).render();
				}).catch((e) => {
					this.element.appendChild(L(document, (0, P.default)(`Error creating a new group. (${e})`)));
				});
			}), e.appendChild(n), e.appendChild(r), this.element.innerHTML = "", this.element.appendChild(e);
		}).catch((e) => {
			this.element.appendChild(L(document, (0, P.default)(`Could find your groups. (${e})`)));
		});
		return this.element.innerHTML = "", this.element.appendChild(e), this;
	}
	findAddressBook(e) {
		return new Promise((t, n) => {
			z.fetcher.nowOrWhenFetched(e, (r, i) => {
				if (!r) return n(i);
				let a = z.any(null, D.solid("forClass"), D.vcard("AddressBook"));
				if (!a) return n(/* @__PURE__ */ Error("no address book registered in the solid type index " + e));
				let o = z.any(a, D.solid("instance"));
				if (!o) return n(/* @__PURE__ */ Error("incomplete address book registration"));
				z.fetcher.load(o).then(function(e) {
					return t({ book: o });
				}).catch(function(e) {
					return n(/* @__PURE__ */ Error("Could not load address book " + e));
				});
			});
		});
	}
	createNewGroup(e, t) {
		let { groupIndex: n, groupContainer: r } = de(e), i = f(`${r.uri}${(crypto.randomUUID ? crypto.randomUUID() : function(e, t, n) {
			e ||= {};
			let r = e.random ?? e.rng?.() ?? crypto.getRandomValues(N);
			if (r.length < 16) throw Error("Random bytes length must be >= 16");
			return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, M(r);
		}(void 0, void 0, void 0)).slice(0, 8)}.ttl#this`), a = t || "Untitled Group", o = [i.doc(), n].map((t) => {
			let r = s(i, D.rdf("type"), D.vcard("Group"), t), o = s(i, D.vcard("fn"), a, i.doc(), t), c = s(e, D.vcard("includesGroup"), i, t), l = t.equals(n) ? [
				r,
				o,
				c
			] : [r, o];
			return ue(t.uri, { toIns: l }).then(() => {
				l.forEach((e) => {
					z.add(e);
				});
			});
		});
		return Promise.all(o).then(() => ({ group: i })).catch((e) => {
			throw h("Could not create new group.  PATCH failed " + e), Error(`Couldn't create new group.  PATCH failed for (${e.xhr ? e.xhr.responseURL : ""} )`);
		});
	}
	onSelectGroup(e) {
		this.selectedgroup = e, this.groupPickedCb(e), this.render();
	}
}, ae = class {
	constructor(e, t, n) {
		this.element = e, this.book = t, this.onSelectGroup = n;
	}
	render() {
		return this.loadGroups().then((e) => {
			let t = document.createElement("div");
			t.style.display = "flex", t.style.flexDirection = "column", e.forEach((e) => {
				let n = document.createElement("button");
				n.addEventListener("click", this.handleClickGroup(e)), new oe(n, e).render(), t.appendChild(n);
			}), this.element.innerHTML = "", this.element.appendChild(t);
		}).catch((e) => {
			this.element.appendChild(L(document, (0, P.default)(`There was an error loading your groups. (${e})`)));
		}), this;
	}
	loadGroups() {
		return new Promise((e, t) => {
			let { groupIndex: n } = de(this.book);
			z.fetcher.nowOrWhenFetched(n, (n, r) => n ? e(z.each(this.book, D.vcard("includesGroup"))) : t(r));
		});
	}
	handleClickGroup(e) {
		return (t) => {
			this.onSelectGroup(e);
		};
	}
}, oe = class {
	constructor(e, t) {
		this.element = e, this.group = t;
	}
	render() {
		let e = document.createElement("div");
		return e.textContent = (0, P.default)(le(this.group, D.vcard("fn"), `[${this.group.value}]`)), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
}, se = class {
	constructor(e, t, n, r, i) {
		this.element = e, this.book = t, this.group = n, this.onGroupChanged = (e, t, n) => {
			i && i(e, t, n);
		}, this.groupChangedCb = i, this.doneBuildingCb = r;
	}
	refresh() {}
	render() {
		let e = document.createElement("div");
		e.style.maxWidth = "350px", e.style.minHeight = "200px", e.style.outline = "1px solid black", e.style.display = "flex", e.style.flexDirection = "column", F(e, (e) => {
			e.forEach((e) => {
				this.add(e).catch((e) => {
					this.element.appendChild(L(document, (0, P.default)(`Could not add the given WebId. (${e})`)));
				});
			});
		});
		let t = document.createElement("input");
		t.type = "text", t.value = le(this.group, D.vcard("fn"), "Untitled Group"), t.addEventListener("change", (e) => {
			this.setGroupName(e.target.value).catch((e) => {
				this.element.appendChild(L(document, `Error changing group name. (${e})`));
			});
		});
		let n = document.createElement("label");
		if (n.textContent = (0, P.default)("Group Name:"), n.appendChild(t), e.appendChild(n), z.any(this.group, D.vcard("hasMember"))) z.match(this.group, D.vcard("hasMember")).forEach((t) => {
			let n = t.object, r = document.createElement("div");
			new ce(r, n, this.handleRemove(n)).render(), e.appendChild(r);
		});
		else {
			let t = document.createElement("p");
			t.textContent = (0, P.default)`
        To add someone to this group, drag and drop their WebID URL onto the box.
      `, e.appendChild(t);
		}
		let r = document.createElement("button");
		return r.textContent = (0, P.default)("Done"), r.addEventListener("click", (e) => {
			this.doneBuildingCb(this.group);
		}), e.appendChild(r), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
	add(e) {
		return new Promise((t, n) => {
			z.fetcher.nowOrWhenFetched(e, (r, i) => {
				if (!r) return this.onGroupChanged(i), n(i);
				let a = f(e), o = z.any(a, D.rdf("type"));
				return !o || !o.equals(D.foaf("Person")) ? n(/* @__PURE__ */ Error(`Only people supported right now. (tried to add something of type ${o.value})`)) : t(a);
			});
		}).then((e) => {
			let t = s(this.group, D.vcard("hasMember"), e);
			return z.holdsStatement(t) ? e : ue(this.group.doc().uri, { toIns: [t] }).then(() => {
				t.why = this.group.doc(), z.add(t), this.onGroupChanged(null, "added", e), this.render();
			});
		});
	}
	handleRemove(e) {
		return (t) => {
			let n = s(this.group, D.vcard("hasMember"), e);
			return ue(this.group.doc().uri, { toDel: [n] }).then(() => (z.remove(n), this.onGroupChanged(null, "removed", e), this.render(), !0)).catch((t) => {
				let n = z.any(e, D.foaf("name")), r = n && n.value ? `Could not remove ${n.value}. (${t})` : `Could not remove ${e.value}. (${t})`;
				throw Error(r);
			});
		};
	}
	setGroupName(e) {
		let { groupIndex: t } = de(this.book), n = [this.group.doc(), t].map((t) => {
			let n = z.match(this.group, D.vcard("fn"), null, t), r = s(this.group, D.vcard("fn"), c(e));
			return ue(t.value, {
				toDel: n,
				toIns: [r]
			}).then((e) => {
				z.removeStatements(n), r.why = t, z.add(r);
			});
		});
		return Promise.all(n);
	}
}, ce = class {
	constructor(e, t, n) {
		this.webIdNode = t, this.element = e, this.handleRemove = n;
	}
	render() {
		let e = document.createElement("div");
		e.style.display = "flex";
		let t = le(this.webIdNode, D.foaf("img"), re + "noun_15059.svg"), n = document.createElement("img");
		n.src = (0, P.default)(t), n.width = "50", n.height = "50", n.style.margin = "5px";
		let r = le(this.webIdNode, D.foaf("name"), `[${this.webIdNode}]`), i = document.createElement("span");
		i.innerHTML = (0, P.default)(r), i.style.flexGrow = "1", i.style.margin = "auto 0";
		let a = document.createElement("button");
		return a.textContent = "Remove", a.addEventListener("click", (e) => this.handleRemove().catch((e) => {
			this.element.appendChild(L(document, (0, P.default)(`${e}`)));
		})), a.style.margin = "5px", e.appendChild(n), e.appendChild(i), e.appendChild(a), this.element.innerHTML = "", this.element.appendChild(e), this;
	}
};
function le(e, t, n) {
	let r = z.any(e, t);
	return r ? r.value : n;
}
function ue(e, { toDel: t, toIns: n }) {
	return new Promise((e, r) => {
		z.updater.update(t, n, (t, n, i) => {
			if (!n) return r(/* @__PURE__ */ Error(`PATCH failed for resource <${t}>: ${i}`));
			e();
		});
	});
}
function de(e) {
	return {
		groupIndex: z.any(e, D.vcard("groupIndex")),
		groupContainer: z.sym(e.dir().uri + "Group/")
	};
}
// src/lib/newperson.js
var et = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEzLjAxNTcgOS4yNzM2M0MxNC4yOTU0IDguMzQwMzEgMTUuMTI4OCA2LjgyOTg0IDE1LjEyODggNS4xMjgyQzE1LjEyODggMi4zMDA1MSAxMi44MjgzIDAgMTAuMDAwNiAwQzcuMTcyODkgMCA0Ljg3MjM4IDIuMzAwNTEgNC44NzIzOCA1LjEyODJDNC44NzIzOCA2LjgyOTg0IDUuNzA1NyA4LjM0MDMxIDYuOTg1NDcgOS4yNzM2M0MzLjgwNDIyIDEwLjQ5MSAxLjUzOTA2IDEzLjU3NTQgMS41MzkwNiAxNy4xNzk1QzEuNTM5MDYgMTguNzM0NyAyLjgwNDM0IDIwIDQuMzU5NTcgMjBIMTUuNjQxNkMxNy4xOTY4IDIwIDE4LjQ2MjEgMTguNzM0NyAxOC40NjIxIDE3LjE3OTVDMTguNDYyMSAxMy41NzU0IDE2LjE5NyAxMC40OTEgMTMuMDE1NyA5LjI3MzYzWk02LjQxMDg2IDUuMTI4MkM2LjQxMDg2IDMuMTQ4ODMgOC4wMjEyMSAxLjUzODQ4IDEwLjAwMDYgMS41Mzg0OEMxMS45OCAxLjUzODQ4IDEzLjU5MDMgMy4xNDg4MyAxMy41OTAzIDUuMTI4MkMxMy41OTAzIDcuMTA3NTggMTEuOTggOC43MTc5NyAxMC4wMDA2IDguNzE3OTdDOC4wMjEyMSA4LjcxNzk3IDYuNDEwODYgNy4xMDc1OCA2LjQxMDg2IDUuMTI4MlpNMTUuNjQxNiAxOC40NjE1SDQuMzU5NTdDMy42NTI2NiAxOC40NjE1IDMuMDc3NTQgMTcuODg2NCAzLjA3NzU0IDE3LjE3OTVDMy4wNzc1NCAxMy4zNjIgNi4xODMxNiAxMC4yNTY0IDEwLjAwMDYgMTAuMjU2NEMxMy44MTgxIDEwLjI1NjQgMTYuOTIzNyAxMy4zNjIgMTYuOTIzNyAxNy4xNzk1QzE2LjkyMzcgMTcuODg2NCAxNi4zNDg2IDE4LjQ2MTUgMTUuNjQxNiAxOC40NjE1WiIgZmlsbD0iIzMxNDE1OCIvPgo8L3N2Zz4K", 
// src/widgets/widgetHelpers.ts
tt = (e, t, n) => {
	let r = e.createElement("tr");
	return r.appendChild(e.createElement("td")).appendChild(t), r.subject = n, r;
}, nt = (e, t) => {
	e.addEventListener("click", t);
}, rt = (e, t, n) => {
	let r = t.appendChild(e.createElement("div"));
	r.setAttribute("style", T.imageDivStyle), r.appendChild(n), n.setAttribute("draggable", "false");
};
// src/widgets/buttons/iconLinks.ts
function it(e, t, n) {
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
var at = (e, t, n) => {
	let r = it(e, n);
	t.appendChild(r).classList.add("HoverControlHide"), t.appendChild(e.createElement("br"));
}, 
// src/widgets/buttons.ts
{ iconBase: B } = R, ot = B + "noun_1180156.svg", st = B + "noun_1180158.svg";
function ct(e, t) {
	if (!t) return;
	let n = function(e) {
		let t = e && e.statusArea || e && e.div || null;
		if (t) return t;
		let n = e && e.dom;
		if (!n && typeof document < "u" && (n = document), n) {
			let r = n.getElementsByTagName("body")[0];
			return t = n.createElement("div"), r.insertBefore(t, r.firstElementChild), e && (e.statusArea = t), t;
		}
		return null;
	}(e);
	h("Complaint: " + t), n ? n.appendChild(L(e && e.dom || document, t)) : alert(t);
}
function lt(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
	return e;
}
function ut(e) {
	let t = e.search(/logFile=/), n = e.search(/&rulesFile=/);
	return e.substring(t + 8, n);
}
function dt(e, t) {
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
function en(e, t) {
	return t.split("{").map(function(t) {
		let n = t.split("}")[0];
		return t ? ("000" + (e["get" + n]() + ({ Month: 1 }[n] || 0))).slice(-({
			Milliseconds: 3,
			FullYear: 4
		}[n] || 2)) + t.split("}")[1] : "";
	}).join("");
}
function tn() {
	return en(/* @__PURE__ */ new Date(), "{FullYear}-{Month}-{Date}T{Hours}:{Minutes}:{Seconds}.{Milliseconds}");
}
function nn() {
	return en(/* @__PURE__ */ new Date(), "{Hours}:{Minutes}:{Seconds}.{Milliseconds}");
}
function rn(e, t) {
	let n = O, r = function(e) {
		let t = n.any(e, D.vcard("fn")) || n.any(e, D.foaf("name")) || n.any(e, D.vcard("organization-name"));
		return t ? t.value : null;
	}, i = t.sameTerm(D.foaf("Agent")) ? "Everyone" : r(t);
	if (e.textContent = i || E(t), !i && t.uri) {
		if (!n.fetcher) throw Error("kb has no fetcher");
		n.fetcher.nowOrWhenFetched(t.doc(), void 0, function(n) {
			e.textContent = r(t) || E(t);
		});
	}
}
function an(e, t) {
	return t.each(e, D.sioc("avatar")).concat(t.each(e, D.foaf("img"))).concat(t.each(e, D.vcard("logo"))).concat(t.each(e, D.vcard("hasPhoto"))).concat(t.each(e, D.vcard("photo"))).concat(t.each(e, D.foaf("depiction")));
}
var on = {
	"solid:AppProviderClass": "noun_144.svg",
	"solid:AppProvider": "noun_15177.svg",
	"solid:Pod": "noun_Cabinet_1434380.svg",
	"vcard:Group": "noun_339237.svg",
	"vcard:Organization": "noun_143899.svg",
	"vcard:Individual": et,
	"schema:Person": et,
	"foaf:Person": et,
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
function sn(e) {
	let t = e.uri.split("#")[0], n = t.indexOf("//");
	if (n < 0) throw Error("This URI does not have a web site part (origin)");
	let r = t.indexOf("/", n + 2);
	return r < 0 ? t.slice(0) + "/" : t.slice(0, r + 1);
}
function cn(e) {
	let t = B;
	return typeof e != "string" && e.uri ? e.uri.split("/").length === 4 && !e.uri.split("/")[1] && !e.uri.split("/")[3] ? t + "noun_15177.svg" : e.uri.startsWith("message:") || e.uri.startsWith("mid:") ? t + "noun_480183.svg" : e.uri.startsWith("mailto:") ? t + "noun_567486.svg" : e.uri.startsWith("https:") && e.uri.indexOf("#") < 0 ? sn(e) + "favicon.ico" : null : t + "noun_10636_grey.svg";
}
function ln(e) {
	let t = O, n = B;
	if (e.sameTerm(D.foaf("Agent")) || e.sameTerm(D.rdf("Resource"))) return n + "noun_98053.svg";
	let r = t.any(e, D.sioc("avatar")) || t.any(e, D.foaf("img")) || t.any(e, D.vcard("logo")) || t.any(e, D.vcard("hasPhoto")) || t.any(e, D.vcard("photo")) || t.any(e, D.foaf("depiction"));
	return r ? r.uri : null;
}
function un(e, t, n) {
	let r = O, i = ln(t);
	if (i) return e.setAttribute("src", i), !0;
	let a = n[t.uri];
	if (a) return e.setAttribute("src", a), e.style = T.classIconStyle, !0;
	let o = cn(t);
	if (o) return e.setAttribute("src", o), !0;
	let s = r.findTypeURIs(t);
	for (let t in s) if (n[t]) return e.setAttribute("src", n[t]), !1;
	return e.setAttribute("src", B + "noun_10636_grey.svg"), !1;
}
function dn(e, t) {
	let n = O, r = {};
	for (let e in on) {
		let t = e.split(":")[0], n = e.split(":")[1], i = D[t](n), a = on[e];
		a.startsWith("data:") ? r[i.uri] = a : r[i.uri] = u(a, B);
	}
	if (!un(e, t, r) && t.uri) {
		if (!n.fetcher) throw Error("kb has no fetcher");
		n.fetcher.nowOrWhenFetched(t.doc(), void 0, (n) => {
			n && un(e, t, r);
		});
	}
}
function er(e, t) {
	let n = e.createElement("img");
	if (n.style = T.iconStyle, n.setAttribute("src", B + (function(e) {
		if (!e.uri) return !1;
		let t = e.uri.split("/");
		return t.length === 3 || t.length === 4 && t[3] === "";
	}(t) ? "noun_15177.svg" : "noun_681601.svg")), t.uri && t.uri.startsWith("https:") && t.uri.indexOf("#") < 0) {
		let r = e.createElement("object");
		return r.setAttribute("data", sn(t) + "favicon.ico"), r.setAttribute("type", "image/x-icon"), r.appendChild(n), r;
	}
	return dn(n, t), n;
}
function tr(e, t, n, r, i) {
	let a = B + "noun_2188_red.svg", o = e.createElement("img");
	o.setAttribute("src", a), o.tabIndex = 0, o.setAttribute("role", "button"), o.setAttribute("style", T.smallButtonStyle), o.style.float = "right";
	let s = "Remove this " + n;
	return o.title = s, o.setAttribute("aria-label", s), o.classList.add("hoverControlHide"), o.addEventListener("click", function() {
		let n = "button:not([disabled]), solid-ui-button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", a = [];
		function c(e) {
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
				index: t.indexOf(o)
			});
		}
		let l = e.createElement("div");
		i ? (i.querySelector(":scope > [data-delete-confirmation]")?.remove(), l.setAttribute("data-delete-confirmation", ""), l.setAttribute("role", "dialog"), l.setAttribute("aria-label", s), i.appendChild(l)) : (t.insertBefore(l, o), l.style.position = "relative");
		let u = function(e, t, n, r, i) {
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
			s.style.cssText = T.confirmPopupStyle, s.style.position = "absolute", s.style.top = "-1em", s.style.display = "grid", s.style.gridTemplateColumns = "auto auto";
			let c = e.createElement("div");
			c.style.gridColumn = "1/2", c.style.gridRow = "1";
			let l = e.createElement("div");
			l.style.gridColumn = "1/2", l.style.gridRow = "2";
			let u = H(e, a);
			s.appendChild(u), u.style.gridColumn = "1", u.style.gridRow = "2";
			let d = s.appendChild(e.createElement("button"));
			d.style.cssText = T.buttonStyle, d.style.gridRow = "2", d.style.gridColumn = "2", d.textContent = "Cancel";
			let f = V(e, R.iconBase + "noun_925021.svg", "Delete it");
			s.appendChild(f), f.style.gridRow = "1", f.style.gridColumn = "1";
			let p = s.appendChild(e.createElement("button"));
			return p.style.cssText = T.buttonStyle, p.style.gridRow = "1", p.style.gridColumn = "2", p.textContent = n, s.appendChild(p), f.addEventListener("click", o), p.addEventListener("click", o), d.addEventListener("click", a), s;
		}(e, l, s, r, function() {
			if (!i) return;
			if (o.isConnected) {
				c(o);
				return;
			}
			for (let e of a) {
				if (!e.element.isConnected) continue;
				let t = e.element.querySelectorAll(n);
				if (t.length) {
					c(t[Math.min(Math.max(e.index, 0), t.length - 1)]);
					return;
				}
			}
			let e = a.find((e) => e.element.isConnected);
			e && (e.element.tabIndex = -1, e.element.focus());
		});
		l.appendChild(u), i && (u.style.position = "static", u.style.top = "", Array.from(u.querySelectorAll("button")).find((e) => e.textContent === "Cancel")?.focus());
	}), o.addEventListener("keydown", (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), o.click());
	}), t.classList.add("hoverControl"), t.appendChild(o), o.setAttribute("data-testid", "deleteButtonWithCheck"), o;
}
function V(e, t, n, r, i = {
	buttonColor: "Primary",
	needsBorder: !1
}) {
	let a = e.createElement("button");
	if (a.setAttribute("type", "button"), t) {
		let r = a.appendChild(e.createElement("img"));
		r.setAttribute("src", t), r.setAttribute("style", "width: 2em; height: 2em;"), r.title = n, a.setAttribute("style", T.buttonStyle);
	} else a.textContent = n.toLocaleUpperCase(), a.onmouseover = function() {
		i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", T.secondaryButtonNoBorderHover) : a.setAttribute("style", T.secondaryButtonHover) : i.needsBorder ? a.setAttribute("style", T.primaryButtonNoBorderHover) : a.setAttribute("style", T.primaryButtonHover);
	}, a.onmouseout = function() {
		i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", T.secondaryButtonNoBorder) : a.setAttribute("style", T.secondaryButton) : i.needsBorder ? a.setAttribute("style", T.primaryButtonNoBorder) : a.setAttribute("style", T.primaryButton);
	}, i.buttonColor === "Secondary" ? i.needsBorder ? a.setAttribute("style", T.secondaryButtonNoBorder) : a.setAttribute("style", T.secondaryButton) : i.needsBorder ? a.setAttribute("style", T.primaryButtonNoBorder) : a.setAttribute("style", T.primaryButton);
	return r && a.addEventListener("click", r, !1), a;
}
function H(e, t) {
	let n = V(e, ot, "Cancel", t);
	return n.firstChild && (n.firstChild.style.opacity = "0.3"), n;
}
function nr(e, t) {
	return V(e, st, "Continue", t);
}
function rr(e, t, n, r, i, a) {
	return new Promise(function(t, o) {
		let s = e.createElement("div");
		r ||= D.foaf("name"), a ||= i ? E(i) : "  ";
		let c = a + " " + E(r) + ": ";
		s.appendChild(e.createElement("p")).textContent = c;
		let l = e.createElement("input");
		function u() {
			let e = l.value.trim();
			e ? (s.remove(), t(e)) : (l.setCustomValidity(`Enter ${c.replace(/:\s*$/, "").trim()}.`), l.reportValidity());
		}
		l.setAttribute("type", "text"), l.setAttribute("size", "100"), l.setAttribute("maxLength", "2048"), l.setAttribute("style", T.textInputStyle), l.select(), s.appendChild(l), n.appendChild(s), l.addEventListener("input", function() {
			l.setCustomValidity("");
		}, !1), l.addEventListener("keyup", function(e) {
			e.keyCode === 13 && u();
		}, !1), s.appendChild(e.createElement("br")), s.appendChild(H(e, function(e) {
			s.parentNode.removeChild(s), t(null);
		})), s.appendChild(nr(e, function(e) {
			u();
		})), l.focus();
	});
}
var ir = ar;
function ar(e, t, n, r) {
	let i = e.createElement("tr");
	r ||= {};
	let a = i.appendChild(e.createElement("td")), o = i.appendChild(e.createElement("td")), s = i.appendChild(e.createElement("td")), c = r.image || er(e, n);
	a.setAttribute("style", "vertical-align: middle; width:2.5em; padding:0.5em; height: 2.5em;"), o.setAttribute("style", "vertical-align: middle; text-align:left;"), s.setAttribute("style", "vertical-align: middle; width:2em; padding:0.5em; height: 4em;"), a.appendChild(c);
	let l = o.appendChild(e.createElement("div")), u = l.appendChild(e.createElement("span"));
	if (r.title ? u.textContent = r.title : rn(u, n), typeof r.renderNameSuffix == "function") {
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
	return r.deleteFunction && tr(e, s, r.noun || "one", r.deleteFunction, r.confirmationContainer), n.uri && (r.link !== !1 && (s.appendChild(it(e, n)).classList.add("HoverControlHide"), s.appendChild(e.createElement("br"))), r.draggable !== !1 && (c.setAttribute("draggable", "false"), I(i, n))), i.subject = n, i;
}
function or(e, t, n, r) {
	let i = t.appendChild(e.createElement("div"));
	n ? i.textContent = n : rn(i, r);
}
function sr(e, t, n, r) {
	let i = t.appendChild(e.createElement("div"));
	i.setAttribute("style", T.linkDivStyle), r.deleteFunction && tr(e, i, r.noun || "one", r.deleteFunction, r.confirmationContainer), n.uri && (r.link !== !1 && at(e, i, n), I(t, n));
}
function cr(e, t, n) {
	let r = e.createElement("div");
	return r.setAttribute("style", T.renderAsDivStyle), n ||= {}, rt(e, r, n.image || er(e, t)), or(e, r, n.title, t), sr(e, r, t, n), n.clickable && n.onClickFunction && nt(r, n.onClickFunction), n.wrapInATR ? tt(e, r, t) : r;
}
function lr(e) {
	if (e.refresh) e.refresh();
	else for (let t = 0; t < e.children.length; t++) lr(e.children[t]);
}
function ur(e, t, n, r = {}) {
	let i = /* @__PURE__ */ new Set(), a = !!(r.renderSupportingInfo || r.renderNameSuffix), o = r.refreshOnDocumentLoad ?? !0, c = function(e) {
		let n = b.updater;
		if (!n) throw Error("kb has no updater");
		return new Promise((r) => n.update(s(t, v, e, m), [], function(e, t, n, i) {
			t ? u() : ct(void 0, "Error deleting one: " + n), r();
		}));
	};
	function l(t) {
		let n = t, s = { noun: y };
		if (s.renderSupportingInfo = r.renderSupportingInfo, s.renderNameSuffix = r.renderNameSuffix, s.confirmationContainer = r.confirmationContainer, a && o && t?.uri && b.fetcher) {
			let e = t.doc(), n = e?.uri ? b.fetcher.requested?.[e.uri] : void 0, r = n !== "done" && n !== "failed";
			e?.uri && r && !i.has(e.uri) && (i.add(e.uri), b.fetcher.nowOrWhenFetched(e, void 0, () => {
				i.delete(e.uri), u();
			}));
		}
		return g && (s.deleteFunction = function() {
			return c(n);
		}), ir(e, v, t, s);
	}
	let u = function() {
		let e = b.each(t, v);
		e.sort(), w(T, e, l, a ? function(e, t) {
			return l(t);
		} : void 0);
	};
	function d(e) {
		let n = [];
		if (e.forEach(function(e) {
			let r = f(e);
			h("Dropped on attachemnt " + e), n.push(s(t, v, r, m));
		}), !b.updater) throw Error("kb has no updater");
		b.updater.update([], n, function(e, t, n, r) {
			t ? u() : ct(void 0, "Error adding one: " + n);
		});
	}
	function p(e) {
		te(b.fetcher, e, r.uploadFolder?.uri, r.uploadFolder?.uri, function(e, n) {
			let r = [s(t, v, b.sym(n), m)];
			if (!b.updater) throw Error("kb has no updater");
			b.updater.update([], r, function(e, t, n, r) {
				t ? u() : ct(void 0, "Error adding link to uploaded file: " + n);
			});
		});
	}
	let m = r.doc || t.doc();
	r.modify === void 0 && (r.modify = !0);
	let g = r.modify, _ = r.promptIcon || B + "noun_748003.svg", v = r.predicate || D.wf("attachment"), y = r.noun || "attachment", b = O, x = n.appendChild(e.createElement("table"));
	x.setAttribute("style", "margin-top: 1em; margin-bottom: 1em;");
	let S = x.appendChild(e.createElement("tr")), C = S.appendChild(e.createElement("td")), T = S.appendChild(e.createElement("td")).appendChild(e.createElement("table"));
	if (T.appendChild(e.createElement("tr")), x.refresh = u, u(), g) {
		let t = V(e, _, "Drop attachments here");
		C.appendChild(t);
		let n = r.uploadFolder ? p : null;
		F(t, d, n);
		let i = t.querySelector("img");
		if (i && F(i, d, n), F(C, d, n), r.uploadFolder) {
			let t = di(e, p);
			C.appendChild(t);
		}
	}
	return x;
}
function dr(e) {
	e.preventDefault(), e.stopPropagation();
	let t = _(e).getAttribute("href");
	if (!t) return h("openHrefInOutlineMode: No href found!\n");
	let n = window.document;
	n.outlineManager ? n.outlineManager.GotoSubject(O.sym(t), !0, void 0, !0, void 0) : window && window.panes && window.panes.getOutliner ? window.panes.getOutliner().GotoSubject(O.sym(t), !0, void 0, !0, void 0) : h("ERROR: Can't access outline manager in this config");
}
function ei(e) {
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
function ti() {
	let e = {};
	return O.statementsMatching(void 0, D.rdf("type"), void 0).forEach(function(t) {
		t.object.value && (e[t.object.value] = !0);
	}), O.statementsMatching(void 0, D.rdfs("subClassOf"), void 0).forEach(function(t) {
		t.object.value && (e[t.object.value] = !0), t.subject.value && (e[t.subject.value] = !0);
	}), O.each(void 0, D.rdf("type"), D.rdfs("Class")).forEach(function(t) {
		t.value && (e[t.value] = !0);
	}), e;
}
function ni(e) {
	let t = {}, n = {}, r = {}, i = 0, a = 0, o = 0, s = e.predicateIndex;
	for (let e in s) s[e][0].object.termType === "Literal" ? (n[e] = !0, a++) : (r[e] = !0, i++);
	let c = e.each(void 0, D.rdf("type"), D.rdf("Property"));
	for (let e = 0; e < c.length; e++) {
		let t = c[e].toNT();
		!r[t] && !n[t] && (n[t] = !0, r[t] = !0, o++);
	}
	return t.op = r, t.dp = n, C(`propertyTriage: ${i} non-lit, ${a} literal. ${o} unknown.`), t;
}
function ri(e, t) {
	let n = e.createElement("button");
	return n.setAttribute("type", "button"), n.textContent = "Goto " + E(t), n.addEventListener("click", function(n) {
		e.outlineManager.GotoSubject(t, !0, void 0, !0, void 0);
	}, !0), n;
}
function ii(e, t) {
	let n = e.createElement("button");
	return n.setAttribute("type", "button"), n.textContent = "✕", n.addEventListener("click", function(e) {
		t.parentNode.removeChild(t);
	}, !0), n;
}
function ai(e, t, n, r, i, a, o, s, c) {
	return oi(e.createElement("div"), e, t, n, r, i, a, o, s, c);
}
function oi(e, t, n, r, i, a, o, s, c, l) {
	let u = "border: 0.1em solid #ddd; border-bottom: none; width: 95%; height: 2em; padding: 0.5em;", d = null;
	e.innerHTML = "";
	let f = function(e, o) {
		let f, p, m = function() {
			let e = a ? n.each(void 0, i, o) : n.each(o, i);
			_.setAttribute("class", e.length === 0 ? "hideTillHover" : ""), p.setAttribute("src", s.connectIcon || B + "noun_25830.svg"), p.setAttribute("title", e.length ? e.length : "attach");
		};
		(f = U.twoLine.widgetForClass(r)(t, o)).setAttribute("style", u);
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
var U = {};
function si(e, t) {
	let n = e.querySelectorAll("link");
	for (let e = 0; e < n.length; e++) if ((n[e].getAttribute("rel") || "") === "stylesheet" && (n[e].getAttribute("href") || "") === t) return;
	let r = e.createElement("link");
	r.setAttribute("rel", "stylesheet"), r.setAttribute("type", "text/css"), r.setAttribute("href", t), e.getElementsByTagName("head")[0].appendChild(r);
}
function ci(e) {
	return ui(e, "audio");
}
function li(e) {
	return ui(e, "video");
}
function ui(e, t) {
	let n = {
		audio: "http://purl.org/dc/dcmitype/Sound",
		image: "http://purl.org/dc/dcmitype/Image",
		video: "http://purl.org/dc/dcmitype/MovingImage"
	}, r = t || "image", i = O.findTypeURIs(e), o = a(r + "/*").uri.split("*")[0];
	for (let e in i) if (e.startsWith(o)) return !0;
	return n[r] in i;
}
function di(e, t) {
	let n = e.createElement("div"), r = n.appendChild(e.createElement("input"));
	return r.setAttribute("type", "file"), r.setAttribute("multiple", "true"), r.addEventListener("change", (e) => {
		h("File drop event: ", e), e.files ? t(e.files) : e.target && e.target.files ? t(e.target.files) : alert("Sorry no files .. internal error?");
	}, !1), r.style = "display:none", F(n.appendChild(V(e, B + "noun_Upload_76574_000000.svg", "Upload files", (e) => {
		r.click();
	})), null, t), n;
}
U = {
	line: {},
	twoLine: {
		"": function(e, t) {
			let n = e.createElement("div");
			return n.textContent = E(t), n;
		},
		"http://www.w3.org/2000/10/swap/pim/qif#Transaction": function(e, t) {
			let n = "", r = function(e) {
				let r = O.any(t, D.qu(e));
				return r || (n += "@@ No value for " + e + "! "), r ? b(r.value) : "?";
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
        <td><a href="${b(t.uri)}">${b(n)}</a></td>
      </tr>`), i;
		},
		"http://www.w3.org/ns/pim/trip#Trip": function(e, t) {
			let n = function(e) {
				let n = O.any(t, e);
				return n ? b(n.value) : "?";
			}, r = e.createElement("table");
			return r.innerHTML = `
    <tr>
      <td colspan="2">${n(D.dc("title"))}</td>
    </tr>
    <tr style="color: #777">
      <td>${n(D.cal("dtstart"))}</td>
      <td>${n(D.cal("dtend"))}</td>
    </tr>`, r;
		},
		widgetForClass: function(e) {
			let t = U.twoLine[e.uri], n = O;
			if (t) return t;
			let r = n.findSuperClassesNT(e);
			for (let e in r) if (t = U.twoLine[n.fromNT(e).uri]) return t;
			return U.twoLine[""];
		}
	}
};
// src/widgets/forms/fieldParams.ts
var ea = {
	[D.ui("ColorField").uri]: {
		size: 9,
		type: "color",
		style: "height: 3em;",
		dt: "color",
		pattern: /^\s*#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]([0-9a-f][0-9a-f])?\s*$/
	},
	[D.ui("DateField").uri]: {
		size: 20,
		type: "date",
		dt: "date",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?Z?\s*$/
	},
	[D.ui("DateTimeField").uri]: {
		size: 20,
		type: "datetime-local",
		dt: "dateTime",
		pattern: /^\s*[0-9][0-9][0-9][0-9](-[0-1]?[0-9]-[0-3]?[0-9])?(T[0-2][0-9]:[0-5][0-9](:[0-5][0-9])?)?Z?\s*$/
	},
	[D.ui("TimeField").uri]: {
		size: 10,
		type: "time",
		dt: "time",
		pattern: /^\s*([0-2]?[0-9]:[0-5][0-9](:[0-5][0-9])?)\s*$/
	},
	[D.ui("IntegerField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "integer",
		pattern: /^\s*-?[0-9]+\s*$/
	},
	[D.ui("DecimalField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "decimal",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?\s*$/
	},
	[D.ui("FloatField").uri]: {
		size: 12,
		style: "text-align: right;",
		dt: "float",
		pattern: /^\s*-?[0-9]*(\.[0-9]*)?((e|E)-?[0-9]*)?\s*$/
	},
	[D.ui("SingleLineTextField").uri]: {},
	[D.ui("NamedNodeURIField").uri]: { namedNode: !0 },
	[D.ui("TextField").uri]: {},
	[D.ui("PhoneField").uri]: {
		size: 20,
		uriPrefix: "tel:",
		pattern: /^\+?[\d-]+[\d]*$/
	},
	[D.ui("EmailField").uri]: {
		size: 30,
		uriPrefix: "mailto:",
		pattern: /^\s*.*@.*\..*\s*$/
	},
	[D.ui("Group").uri]: { style: T.formGroupStyle },
	[D.ui("Comment").uri]: {
		element: "p",
		style: T.commentStyle
	},
	[D.ui("Heading").uri]: {
		element: "h3",
		style: T.formHeadingStyle
	}
}, 
// src/widgets/forms/fieldFunction.ts
ta = d.store, W = {};
function G(e) {
	let t = ta, n = t.findTypeURIs(e), r = t.bottomTypeURIs(n), i = [];
	for (let e in r) i.push(e);
	return i[0];
}
function K(e, t) {
	let n = G(t), r = W[n];
	return y("paneUtils: Going to implement field " + t + " of type " + n), r || function(e, r) {
		let i = L(e, "No handler for field " + t + " of type " + n);
		return r && r.appendChild(i), i;
	};
}
// src/widgets/forms/formStyle.ts
var na = "https://www.w3.org/ns/css#", 
// src/widgets/forms/basic.ts
q = d.store;
function ra(e, t, n, r, i) {
	n.style.display = "flex", n.style.flexDirection = "row";
	let a = n.appendChild(e.createElement("div"));
	a.style.width = x.formFieldNameBoxWidth;
	let o = n.appendChild(e.createElement("div"));
	return a.setAttribute("class", "formFieldName"), a.setAttribute("style", T.formFieldNameBoxStyle), o.setAttribute("class", "formFieldValue"), i ? a.appendChild(e.createTextNode(i)) : t.any(r, D.ui("property")) ? a.appendChild(J(e, t.any(r, D.ui("property")), r)) : (o.appendChild(L(e, "No property or label given for form field: " + r)), a.appendChild(e.createTextNode("???"))), o;
}
function J(e, t, n) {
	let r = q.any(n, D.ui("label"));
	if (r ||= E(t, !0), t === void 0) return e.createTextNode("@@Internal error: undefined property");
	let i = e.createElement("a");
	return t.uri && i.setAttribute("href", t.uri), i.setAttribute("style", "color: #3B5998; text-decoration: none;"), i.textContent = r, i;
}
function ia(e, t, n) {
	let r = q.statementsMatching(e, t);
	if (r.length === 0) return n;
	if (!q.updater) throw Error("Store has no updater");
	return r.length > 0 && r[0].why.value && q.updater.editable(r[0].why.value, q) ? q.sym(r[0].why.value) : n;
}
function Y(e, t, n, r, i, a, o) {
	let c = q, l = i.doc ? i.doc() : null, u = e.createElement("div"), d = c.any(i, D.ui("property"));
	if (t && t.appendChild(u), !d) return u.appendChild(L(e, "Error: No property given for text field: " + i));
	let f = ra(e, c, u, i), m = c.anyJS(i, D.ui("suppressEmptyUneditable"), null, l), h = ea[G(i)];
	h === void 0 && (h = { style: "" });
	let g = h.style || "", _ = T.textInputStyle + g, v = e.createElement("input");
	v.style = _, f.appendChild(v), v.setAttribute("type", h.type ? h.type : "text");
	let y = (v.getAttribute("type") || "").toLowerCase(), b = y === "date" || y === "datetime-local", S = c.anyJS(i, D.ui("size")) || x.textInputSize || 20;
	v.setAttribute("size", S);
	let C = c.any(i, D.ui("maxLength"));
	v.setAttribute("maxLength", C ? "" + C : x.basicMaxLength), a ||= ia(r, d, a);
	let w = c.any(r, d, void 0, a);
	if ((w ||= c.any(i, D.ui("default"))) && w.value && h.uriPrefix ? v.value = decodeURIComponent(w.value.replace(h.uriPrefix, "")).replace(/ /g, "") : w && (v.value = w.value || w.value || ""), v.setAttribute("style", _), !c.updater) throw Error("kb has no updater");
	return c.updater.editable(a.uri) ? (v.addEventListener("keyup", function(e) {
		h.pattern && v.setAttribute("style", _ + (v.value.match(h.pattern) ? "color: green;" : "color: red;"));
	}, !0), v.addEventListener("change", function(t) {
		if (b && e.activeElement === v) {
			v.dataset && (v.dataset.deferredChange = "true");
			return;
		}
		if (h.pattern && !v.value.match(h.pattern)) return;
		let n = !b;
		n && (v.disabled = !0), v.setAttribute("style", _ + "color: gray;");
		let i = c.statementsMatching(r, d), l;
		h.namedNode ? l = c.sym(v.value) : h.uriPrefix ? (l = encodeURIComponent(v.value.replace(/ /g, "")), l = c.sym(h.uriPrefix + v.value)) : l = h.dt ? new p(v.value.trim(), void 0, D.xsd(h.dt)) : new p(v.value);
		let f = i.map((e) => s(e.subject, e.predicate, l, e.why));
		function m(e, t, n) {
			let r = [];
			/* istanbul ignore next */
			if (t.forEach((e) => {
				r.includes(e.why.uri) || r.push(e.why.uri);
			}), e.forEach((e) => {
				/* istanbul ignore next */
				r.includes(e.why.uri) || r.push(e.why.uri);
			}), r.length === 0) throw Error("updateMany has no docs to patch");
			if (!c.updater) throw Error("kb has no updater");
			if (r.length === 1) return c.updater.update(e, t, n);
			let i = r.pop(), a = t.filter((e) => e.why.uri === i), o = t.filter((e) => e.why.uri !== i), s = e.filter((e) => e.why.uri === i), l = e.filter((e) => e.why.uri !== i);
			c.updater.update(s, a, function(e, t, r) {
				t ? m(l, o, n) : n(e, t, r);
			});
		}
		f.length === 0 && (f = [s(r, d, l, a)]), m(i, f, function(t, r, i) {
			r ? (n && (v.disabled = !1), v.setAttribute("style", _)) : u.appendChild(L(e, i)), o(r, i);
		});
	}, !0), v.addEventListener("blur", function(e) {
		if (b && v.dataset && v.dataset.deferredChange === "true") {
			delete v.dataset.deferredChange;
			let e = new Event("change", { bubbles: !0 });
			v.dispatchEvent(e);
		}
	}, !0)) : (v.readOnly = !0, v.style = T.textInputStyleUneditable + g, m && v.value === "" && (u.style.display = "none")), u;
}
// src/widgets/forms/autocomplete/language.ts
var aa = /* @__PURE__ */ n({
	addDefaults: () => sa,
	defaultPreferredLanguages: () => X,
	filterByLanguage: () => ua,
	getPreferredLanguages: () => la,
	getPreferredLanguagesFor: () => ca,
	languageCodeURIBase: () => oa
}), oa = "https://www.w3.org/ns/iana/language-code/", X = [
	"en",
	"fr",
	"de",
	"it",
	"ar"
];
function sa(e) {
	return (e ||= []).concat(X.filter((t) => !e.includes(t)));
}
async function ca(e) {
	let t = e.doc();
	await O.fetcher?.load(t);
	let n = O.any(e, D.schema("knowsLanguage"), null, t);
	if (!n) return X;
	let r = [];
	return n.elements.forEach((e) => {
		let n = O.any(e, D.solid("publicId"), null, t);
		if (!n) {
			console.warn("getPreferredLanguages: No publiID of language.");
			return;
		}
		if (!n.value.startsWith("https://www.w3.org/ns/iana/language-code/")) {
			console.error(`What should be a language code ${n.value} does not start with ${oa}`);
			return;
		}
		let i = n.value.slice(41);
		r.push(i);
	}), r.length > 0 ? (console.log(`     User knows languages with codes: "${r.join(",")}"`), sa(r)) : null;
}
async function la() {
	let e = await k.currentUser();
	if (e) {
		let t = await ca(e);
		if (t) return t;
	}
	if (typeof navigator < "u") {
		if (navigator.languages) return sa(navigator.languages.map((e) => e.split("-")[0]));
		if (navigator.language) return sa([navigator.language.split("-")[0]]);
	}
	return X;
}
function ua(e, t) {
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
	return h(` Filter by language: ${e.length} -> ${i.length}`), i;
}
// src/widgets/forms/autocomplete/publicData.ts
var da = /* @__PURE__ */ n({
	AUTOCOMPLETE_LIMIT: () => 200,
	ESCOResultToBindings: () => ns,
	bindingToTerm: () => es,
	dbPediaTypeMap: () => oo,
	dbpediaParameters: () => ao,
	escoParameters: () => io,
	fetcherOptionsJsonPublicData: () => ro,
	getDbpediaDetails: () => ec,
	getWikidataDetails: () => ls,
	getWikidataDetailsOld: () => us,
	getWikidataLocation: () => ds,
	instituteDetailsWikidataQuery: () => no,
	loadFromBindings: () => ts,
	loadPublicDataThing: () => cs,
	queryESCODataByName: () => rs,
	queryPublicDataByName: () => as,
	queryPublicDataConstruct: () => ss,
	queryPublicDataSelect: () => os,
	variableNameToPredicateMap: () => uo,
	wikidataClasses: () => to,
	wikidataIncomingClassMap: () => lo,
	wikidataOutgoingClassMap: () => so,
	wikidataParameters: () => co
}), eo = /\$\(subject\)/g, to = {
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
}, no = "prefix vcard: <http://www.w3.org/2006/vcard/ns#>\nCONSTRUCT\n{  wd:Q49108 vcard:fn ?itemLabel.\nwd:Q49108 rdf:type ?klass. ?klass rdfs:label ?klassLabel; rdfs:comment ?klassDescription .\nwd:Q49108 schema:logo ?logo;\n   schema:image ?image;\n   schema:logo  ?sealImage;\n   schema:subOrganization  ?subsidiary .\n      ?subsidiary rdfs:label ?subsidiaryLabel .\n ?supersidiary schema:subOrganization wd:Q49108 .\n      ?supersidiary rdfs:label ?supersidiaryLabel .\n  wd:Q49108 schema:location ?location .\n     ?location  schema:elevation  ?elevation .\n     ?location  wdt:P131  ?region .  ?region rdfs:label ?regionLabel .\n     ?location wdt:P625 ?coordinates .\n     ?location  schema:country  ?country . ?country rdfs:label ?countryLabel .\n}\nWHERE\n{  optional {wd:Q49108 rdfs:label ?itemLabel} .\n  optional {wd:Q49108 wdt:P154 ?logo .}\n  optional {wd:Q49108 wdt:P31 ?klass .}\n  optional {wd:Q49108 wdt:P158  ?sealImage .}\n  optional {wd:Q49108 wdt:P18 ?image .}\n\n  optional { wd:Q49108       wdt:P355 ?subsidiary . }\n  optional { ?supersidiary   wdt:P355 wd:Q49108. }\n\n  optional { wd:Q49108 wdt:P276 ?location .\n\n    optional { ?location  schema:eleveation  ?elevation }\n    optional { ?location  wdt:P131  ?region }\n    optional { ?location wdt:P625 ?coordinates }\n    optional {  ?location  wdt:P17  ?country }\n  }\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\". }\n}", ro = {
	credentials: "omit",
	headers: new Headers({ Accept: "application/json" })
}, io = {
	label: "ESCO",
	logo: O.sym("https://ec.europa.eu/esco/portal/static_resource2/images/logo/logo_en.gif"),
	searchByNameURI: "https://ec.europa.eu/esco/api/search?language=$(language)&type=occupation&text=$(name)"
}, ao = {
	label: "DBPedia",
	logo: O.sym("https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/DBpediaLogo.svg/263px-DBpediaLogo.svg.png"),
	searchByNameQuery: "select distinct ?subject, ?name where {\n    ?subject a $(targetClass); rdfs:label ?name\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit)",
	endpoint: "https://dbpedia.org/sparql/"
}, oo = { AcademicInsitution: "http://umbel.org/umbel/rc/EducationalOrganization" }, so = {
	AcademicInsitution: "http://www.wikidata.org/entity/Q4671277",
	Enterprise: "http://www.wikidata.org/entity/Q6881511",
	Business: "http://www.wikidata.org/entity/Q4830453",
	NGO: "http://www.wikidata.org/entity/Q79913",
	CharitableOrganization: "http://www.wikidata.org/entity/Q708676",
	Insitute: "http://www.wikidata.org/entity/Q1664720"
}, co = {
	label: "WikiData",
	limit: 3e3,
	logo: O.sym("https://www.wikimedia.org/static/images/project-logos/wikidatawiki.png"),
	endpoint: "https://query.wikidata.org/sparql",
	searchByNameQuery: "SELECT ?subject ?name\n  WHERE {\n    ?klass wdt:P279* $(targetClass) .\n    ?subject wdt:P31 ?klass .\n    ?subject rdfs:label ?name.\n    FILTER regex(?name, \"$(name)\", \"i\")\n  } LIMIT $(limit) ",
	insitituteDetailsQuery: "CONSTRUCT\n{  wd:Q49108 schema:name ?itemLabel;\n             schema:logo ?logo;\n              schema:logo  ?sealImage;\n             schema:subOrganization  ?subsidiary .\n                 ?subsidiary schema:name ?subsidiaryLabel .\n}\nWHERE\n{\n   wd:Q49108 # rdfs:label ?itemLabel ;\n             wdt:P154 ?logo;\n              wdt:P158  ?sealImage ;\n             wdt:P355  ?subsidiary .\n          #  ?subsidiary rdfs:label ?subsidiaryLabel .\n\n  SERVICE wikibase:label { bd:serviceParam wikibase:language \"[AUTO_LANGUAGE], fr\". }\n}"
}, lo = {
	"http://www.wikidata.org/entity/Q15936437": D.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q1664720": D.schema("EducationalOrganization"),
	"http://www.wikidata.org/entity/Q43229": D.schema("Organization"),
	"http://www.wikidata.org/entity/Q3918": D.schema("CollegeOrUniversity"),
	"http://www.wikidata.org/entity/Q170584": D.schema("Project"),
	"http://www.wikidata.org/entity/Q327333": D.schema("GovernmentOrganization"),
	"http://www.wikidata.org/entity/Q2221906": D.schema("Place"),
	"http://www.wikidata.org/entity/Q167037": D.schema("Corporation")
}, uo = {
	targetClass: D.rdf("type"),
	sealImage: D.schema("logo"),
	shortName: D.foaf("nick"),
	subsidiary: D.schema("subOrganization"),
	city: D.vcard("locality"),
	state: D.vcard("region"),
	country: D.vcard("country-name"),
	homepage: D.foaf("homepage"),
	lat: D.schema("latitude"),
	long: D.schema("longitude")
};
function es(e) {
	let t = e.type.toLowerCase();
	if (t === "uri" || t === "iri") return O.sym(e.value);
	if (t === "literal") return e["xml:lang"] ? new p(e.value, e["xml:lang"]) : new p(e.value);
	throw Error(`bindingToTerm: Unexpected type "${e.type}" in sparql binding}`);
}
function ts(e, t, n, r, i = uo) {
	let a = {};
	h(`loadFromBindings:  subject: ${t}`), h(`                       doc: ${r}`), n.forEach((e) => {
		for (let t in e) {
			let n = e[t], r = JSON.stringify(n);
			a[t] = a[t] || /* @__PURE__ */ new Set(), a[t].add(r);
		}
	});
	for (let n in a) {
		let o = a[n];
		h(`    results ${n} -> ${o}`), o.forEach((a) => {
			let o = JSON.parse(a), { type: s, value: c } = o, l;
			if (s === "uri") l = e.sym(c);
			else if (s === "literal") l = new p(c, o.language, o.datatype);
			else throw Error(`loadFromBindings:  unexpected type: ${s}`);
			if (n === "type") lo[c] ? l = lo[c] : m("Unmapped Wikidata Class: " + c);
			else if (n === "coordinates") {
				h("         @@@ hey a point: " + c);
				let n = /.*\(([-0-9.-]*) ([-0-9.-]*)\)/.exec(c);
				if (n) {
					let i = D.xsd("float"), a = new p(n[1], null, i), o = new p(n[2], null, i);
					e.add(t, D.schema("longitude"), o, r), e.add(t, D.schema("latitude"), a, r);
				} else h("Bad coordinates syntax: " + c);
			} else {
				let a = i[n] || D.schema(n);
				e.add(t, a, l, r), h(`  public data ${a} ${l}.`);
			}
		});
	}
}
function ns(e) {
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
async function rs(e, t, n) {
	if (!n.searchByNameURI) throw Error("Missing queryTarget.searchByNameURI on queryESCODataByName");
	let r = n.limit || 200, i = n.searchByNameURI.replace("$(name)", e).replace("$(limit)", "" + r).replace("$(targetClass)", t.toNT());
	h("Querying ESCO data - uri: " + i);
	let a = (await O.fetcher?.webOperation("GET", i, ro))?.responseText || "";
	if (h("    Query result  text" + a.slice(0, 500) + "..."), a.length === 0) throw Error("Wot no text back from ESCO query " + i);
	let o = JSON.parse(a);
	return h("    ESCO Query result JSON" + JSON.stringify(o, null, 4).slice(0, 500) + "..."), ns(o);
}
function is(e) {
	let t = e.indexOf("SPARQL-QUERY");
	if (t < 0) return e;
	m("  ### Fixing JSON with wikidata error code injection " + e.slice(t, t + 200));
	let n = e.lastIndexOf("}, {");
	return e.slice(0, n) + " } ] } } ";
}
async function as(e, t, n, r) {
	function i(n) {
		let i = r.limit || 200;
		return n.replace("$(name)", e).replace("$(limit)", "" + i).replace("$(language)", a).replace("$(targetClass)", t.toNT());
	}
	if (!t) throw Error("queryPublicDataByName: No class provided");
	let a = (await la() || X)[0] || "en";
	if (r.searchByNameQuery) {
		let e = i(r.searchByNameQuery);
		return h("Querying public data - sparql: " + e), os(e, r);
	}
	if (r.searchByNameURI) {
		let e = i(r.searchByNameURI), t;
		try {
			t = await O.fetcher?.webOperation("GET", e, ro);
		} catch (t) {
			throw Error(`Exception when trying to fetch ${e} 
 ${t}`);
		}
		let n = t.responseText || "";
		if (t.status !== 200) throw Error(`HTTP error status ${t.status} trying to fetch ${e} `);
		if (h("    Query result  text" + n.slice(0, 500) + "..."), n.length === 0) throw Error("queryPublicDataByName: No text back from public data query " + e);
		let a = is(n), o = JSON.parse(a);
		if (h("    API Query result JSON" + JSON.stringify(o, null, 4).slice(0, 500) + "..."), o._embedded) return h("      Looks like ESCO"), ns(o);
		throw alert("Code me: unrecognized API return format"), Error(`*** Need to add code to parse unrecognized API JSON return
${JSON.stringify(o, null, 4)}`);
	}
	throw Error("Query source must have either rest API or SPARQL endpoint.");
}
async function os(e, t) {
	if (!t.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataSelect");
	let n = new URL(t.endpoint);
	n.searchParams.append("query", e);
	let r = n.href;
	h(" queryPublicDataSelect uri: " + r);
	let i = new Headers();
	i.append("Accept", "application/json");
	let a = {
		credentials: "omit",
		headers: i
	}, o = (await O.fetcher?.webOperation("GET", r, a))?.responseText || "";
	if (o.length === 0) throw Error("No text back from query " + r);
	let s = is(o), c = JSON.parse(s);
	return h("    Query result JSON" + JSON.stringify(c, null, 4).slice(0, 100) + "..."), c.results.bindings;
}
async function ss(e, t, n) {
	if (h("queryPublicDataConstruct: sparql:", e), !n.endpoint) throw Error("Missing queryTarget.endpoint required for queryPublicDataConstruct");
	let r = new URL(n.endpoint);
	r.searchParams.append("query", e);
	let i = r.href;
	h(" queryPublicDataConstruct uri: " + i);
	let a = new Headers();
	a.append("Accept", "text/turtle");
	let o = {
		credentials: "omit",
		headers: a
	}, s = (await O.fetcher?.webOperation("GET", i, o))?.responseText || "No response text?", c = s.length > 500 ? s.slice(0, 200) + " ... " + s.slice(-200) : s;
	if (h("    queryPublicDataConstruct result text:" + c), s.length === 0) throw Error("queryPublicDataConstruct: No text back from construct query:" + i);
	l(s, O, t.uri, "text/turtle");
}
async function cs(e, t, n) {
	if (n.uri.startsWith("https://dbpedia.org/resource/")) return ec(e, t, n);
	if (n.uri.match(/^https?:\/\/www\.wikidata\.org\/entity\/.*/)) await ls(e, t, n);
	else {
		let t = n.uri.startsWith("http:") ? e.sym("https:" + n.uri.slice(5)) : n, r = new Headers();
		return r.append("Accept", "text/turtle"), e.fetcher.load(t, {
			credentials: "omit",
			headers: r
		});
	}
}
async function ls(e, t, n) {
	await ss(no.replace(/wd:Q49108/g, n.toNT()), n, co), h("getWikidataDetails: loaded.", n);
}
async function us(e, t, n) {
	ts(e, n, await os("select distinct *  where {\n  optional { $(subject)  wdt:P31  ?targetClass } # instance of\n  optional { $(subject)  wdt:P154  ?logo }\n  optional { $(subject)  wdt:P158  ?sealImage }\n# optional { $(subject)  wdt:P159  ?headquartersLocation }\n\noptional { $(subject)  wdt:P17  ?country }\noptional { $(subject)  wdt:P18  ?image }\noptional { $(subject)  wdt:P1813  ?shortName }\n\noptional { $(subject)  wdt:P355  ?subsidiary }\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(eo, n.toNT()), co), n.doc());
}
async function ds(e, t, n) {
	let r = "select distinct *  where {\n\n  $(subject) wdt:P276 ?location .\n\n  optional { ?location  wdt:P2044  ?elevation }\n  optional { ?location  wdt:P131  ?region }\n  optional { ?location wdt:P625 ?coordinates }\noptional {  ?location  wdt:P17  ?country }\n\n# SERVICE wikibase:label { bd:serviceParam wikibase:language \"fr,en,de,it\" }\n}".replace(eo, n.toNT());
	h(" location query sparql:" + r);
	let i = await os(r, co);
	h(" location query bindings:", i), ts(e, n, i, n.doc());
}
async function ec(e, t, n) {
	ts(e, n, await os(`select distinct ?city, ?state, ?country, ?homepage, ?logo, ?lat, ?long,  WHERE {
    OPTIONAL { <${n}> <http://dbpedia.org/ontology/city> ?city }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/state> ?state }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
    OPTIONAL { ${n} foaf:homepage ?homepage }
    OPTIONAL { ${n} foaf:lat ?lat; foaf:long ?long }
    OPTIONAL { ${n} <http://dbpedia.org/ontology/country> ?country }
   }`, ao), n.doc()), h("Finished getDbpediaDetails.");
}
// src/widgets/forms/autocomplete/autocompletePicker.ts
var tc = 4, nc = 20, rc = 40;
function Z(e, t) {
	e.style.display = t ? "" : "none";
}
async function ic(e, t, n, r) {
	function i(t) {
		let n = w.appendChild(e.createElement("tr"));
		h(t);
		let r = Error(t);
		n.appendChild(L(e, r, "pink")), T.setStyle(n, "autocompleteRowStyle"), n.style.padding = "1em";
	}
	function a(e, n) {
		h("Auto complete: finish! " + e), e.termType === "Literal" && t.queryParams.objectURIBase && (e = O.sym(t.queryParams.objectURIBase.value + e.value)), c(), r(e, n);
	}
	async function o(e, t) {
		n.acceptButton ? (n.acceptButton.disbaled = !1, Z(n.acceptButton, !0), D.value = t.value, S = t, C = e, h("Auto complete: name: " + t), h("Auto complete: waiting for accept " + e), c()) : (Z(n.cancelButton, !0), a(e, t));
	}
	async function s(e) {
		S && D.value === S.value && a(C, S);
	}
	function c() {
		for (; w.children.length > 1;) w.removeChild(w.lastChild);
	}
	async function l(e, n) {
		let r;
		try {
			r = await as(e, f, n || X, t.queryParams);
		} catch (e) {
			i("Error querying db of organizations: " + e), g = !1;
			return;
		}
		return m = r.length < 200, v = m ? e : void 0, c(), ua(r, n) || [];
	}
	async function u() {
		function t(t) {
			let n = e.createElement("tr");
			T.setStyle(n, "autocompleteRowStyle"), n.setAttribute("style", "padding: 0.3em;"), n.style.color = _ ? "#080" : "#088", n.textContent = t.name.value;
			let r = es(t.subject), i = es(t.name);
			return n.addEventListener("click", async (e) => {
				h("       click row textContent: " + n.textContent), h("       click name: " + i.value), r && i && o(r, i);
			}), n;
		}
		if (g) {
			h(`Ignoring "${D.value}" because of lock `);
			return;
		}
		h(`Setting lock at "${D.value}"`), g = !0;
		let n = await la(), r = D.value.trim().toLowerCase();
		if (r.length < tc) c(), y = nc;
		else {
			_ && v && r.startsWith(v) || (h(`   Querying database at "${r}" cf last "${v}".`), p = await l(r, n) || []);
			let e = function(e, t) {
				return (t || []).filter((t) => function(e, t) {
					let n = e.split(" ");
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						if (t.toLowerCase().indexOf(r) < 0) return !1;
					}
					return !0;
				}(e, t.name.value));
			}(r, p);
			m && e.length <= rc && (y = e.length), _ = m && e.length <= y, h(` Filter:"${r}" lastBindings: ${p.length}, slimmed to ${e.length}; rows: ${y}, Enough? ${m}, All displayed? ${_}`);
			let i = e.slice(0, y);
			i.sort(function(e, t) {
				return t.name.value > e.name.value ? 1 : t.name.name < e.name.value ? -1 : 0;
			}), c();
			for (let e of i) w.appendChild(t(e));
			e.length === 1 && o(es(e[0].subject), es(e[0].name));
		}
		g = !1;
	}
	function d() {
		t.currentObject ? (D.value = t.currentName ? t.currentName.value : "??? wot no name for " + t.currentObject, S = t.currentName, v = t.currentName ? t.currentName.value : void 0, C = t.currentObject) : (D.value = "", v = void 0, C = void 0), n.deleteButton && Z(n.deleteButton, !!t.currentObject), n.acceptButton && Z(n.acceptButton, !1), n.editButton && Z(n.editButton, !0), n.cancelButton && Z(n.cancelButton, !1), g = !1, c();
	}
	let f = t.targetClass;
	if (!f) throw Error("renderAutoComplete: missing targetClass");
	n.acceptButton && n.acceptButton.addEventListener("click", s, !1), n.cancelButton && n.cancelButton.addEventListener("click", async function(e) {
		h("Auto complete: Canceled by user! "), t.permanent ? d() : b.parentNode && b.parentNode.removeChild(b);
	}, !1);
	let p, m = !1, g = !1, _ = !1, v, y = nc, b = e.createElement("div"), S, C, w = b.appendChild(e.createElement("table"));
	w.setAttribute("data-testid", "autocomplete-table"), w.setAttribute("style", "max-width: 30em; margin: 0.5em;");
	let E = w.appendChild(e.createElement("tr"));
	T.setStyle(E, "autocompleteRowStyle");
	let D = E.appendChild(e.createElement("td")).appendChild(e.createElement("input"));
	D.setAttribute("type", "text"), d();
	let k = t.size || x.textInputSize || 20;
	D.setAttribute("size", k), D.setAttribute("data-testid", "autocomplete-input");
	let A = T.textInputStyle || "border: 0.1em solid #444; border-radius: 0.5em; width: 100%; font-size: 100%; padding: 0.1em 0.6em";
	return D.setAttribute("style", A), D.addEventListener("keyup", function(e) {
		e.keyCode === 13 && s(e);
	}, !1), D.addEventListener("input", async function(e) {
		Z(n.cancelButton, !0), u();
	}), b;
}
// src/widgets/forms/autocomplete/autocompleteBar.ts
var ac = "Solid ID", oc = R.iconBase + "noun_34653_green.svg", sc = R.iconBase + "noun_Search_875351.svg", cc = R.iconBase + "noun_253504.svg";
async function lc(e, t, n, r, i, a) {
	async function o(e, t) {
		return r.permanent ? (Z(f, !0), Z(c, !1), Z(l, !1)) : g &&= (_.removeChild(g), void 0), i(e, t);
	}
	async function s() {
		g = e.createElement("div"), g.setAttribute("style", "display: flex; flex-flow: wrap;"), g.appendChild(await ic(e, r, h, o)), g.appendChild(c), g.appendChild(l), g.appendChild(f), g.appendChild(u), _.appendChild(g);
	}
	let c = nr(e);
	c.setAttribute("data-testid", "accept-button");
	let l = H(e);
	l.setAttribute("data-testid", "cancel-button");
	let u = e.createElement("div"), d = tr(e, u, r.targetClass ? E(r.targetClass) : "item", a);
	d.setAttribute("data-testid", "delete-button");
	let f = V(e, cc, "Edit", (e) => {
		p = !p, m();
	});
	f.setAttribute("data-testid", "edit-button");
	let p = !0;
	function m() {
		p ? Z(f, !1) : Z(f, !0), Z(c, !1), Z(l, !1);
	}
	let h = {
		acceptButton: c,
		cancelButton: l,
		editButton: f,
		deleteButton: d
	}, g, _ = e.createElement("div");
	return _.style.display = "flex", _.style.flexDirection = "row", (r.permanent || r.currentObject) && await s(), n.editable && (_.style.width = "100%", n.manualURIEntry && F(_.appendChild(V(e, oc, n.idNoun, async function(n) {
		let r = await rr(e, O, _, D.vcard("url"), void 0, ac);
		if (r) return i(t, r);
	})), async function(e) {
		for (let n of e) await i(t, n);
	}, void 0), n.dbLookup && !r.currentObject && !r.permanent && _.appendChild(V(e, sc, n.idNoun, async function(e) {
		g ? (_.removeChild(g), g = void 0) : await s();
	}))), m(), _;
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
var uc = class {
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
				if (t.classList.remove("arrow-selected"), t.setAttribute("style", Q.multiselect__options_ul_li), !(t = t[r[e.key] + "ElementSibling"])) {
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
			n = n.replace(`\${${i}}`, this._data[t][i] ?? "");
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
}, 
// src/widgets/forms.js
dc = "✓", el = "✕", tl = "-", nl = O;
function rl(e, t, n, r, i, a, o) {
	let s = a.children;
	for (let c = 0; c < o.length; c++) {
		let l = o[c];
		if (G(l) === D.ui("Options").uri) {
			let o = K(e, l)(e, null, t, n, l, r, i);
			h("Refreshing Options field by replacing it."), a.insertBefore(o, s[c]), a.removeChild(s[c + 1]);
		}
	}
}
function il(e, t, n, r, i, a, o, c) {
	let l = D.ui, u = O, d = u.any(i, l("property"));
	if (!d) {
		let n = L(e, "No property to boolean field: " + i);
		return t && t.appendChild(n), n;
	}
	let f = u.any(i, l("label"));
	f ||= E(d, !0), a = ia(r, d, a);
	let p = u.any(r, d);
	p === void 0 && (p = !1);
	let m = s(r, d, !0, a), h = s(r, d, !1, a), g = cu(e, u, f, h, m, i, a, c);
	return t && t.appendChild(g), g;
}
function al(e, t, n, r, i, a, o) {
	K(e, i)(e, t, n, r, i, a, o);
}
W[D.ui("AutocompleteField").uri] = 
// src/widgets/forms/autocomplete/autocompleteField.ts
function(e, t, n, r, i, a, o) {
	if (r.termType !== "NamedNode") throw Error("Sorry this field only works on NamedNode subjects (for editable)");
	let c = O, l = i.doc ? i.doc() : null, u = e.createElement("div");
	t && t.appendChild(u);
	let d = e.createElement("div");
	d.setAttribute("class", "formFieldName"), d.setAttribute("style", T.formFieldNameBoxStyle), u.appendChild(d);
	let f = e.createElement("div");
	f.setAttribute("class", "formFieldValue"), u.appendChild(f);
	let p = c.any(i, D.ui("property"));
	if (!p) return u.appendChild(L(e, "Error: No property given for autocomplete field: " + i));
	let m = c.any(i, D.ui("labelProperty")) || D.schema("name"), h = c.any(i, D.ui("dataSource"));
	if (!h) return u.appendChild(L(e, "Error: No data source given for autocomplete field: " + i));
	let g = {
		label: c.anyJS(h, D.schema("name"), null, h.doc()),
		logo: c.any(h, D.schema("logo"), null, h.doc())
	}, _ = c.any(i, D.ui("targetClass"), null, i.doc()) || c.any(h, D.ui("targetClass"), null, h.doc());
	_ && (g.targetClass = _), g.objectURIBase = c.any(h, D.ui("objectURIBase"), null, h.doc()) || void 0;
	let v = c.anyJS(h, D.ui("endpoint"), null, h.doc());
	if (v) {
		if (g.endpoint = v, g.searchByNameQuery = c.anyJS(h, D.ui("searchByNameQuery"), null, h.doc()), !g.searchByNameQuery) return u.appendChild(L(e, "Error: No searchByNameQuery given for endpoint data Source: " + i));
		g.insitituteDetailsQuery = c.anyJS(h, D.ui("insitituteDetailsQuery"), null, h.doc());
	} else {
		let t = c.anyJS(h, D.ui("searchByNameURI"));
		if (!t) return u.appendChild(L(e, "Error: No searchByNameURI OR sparql endpoint given for dataSource: " + h));
		g.searchByNameURI = t;
	}
	let y = c.anyJS(i, D.ui("suppressEmptyUneditable"), null, l), b = c.updater?.editable(a.uri), x = {
		permanent: !0,
		targetClass: g.targetClass,
		queryParams: g
	};
	x.size = c.anyJS(i, D.ui("size"), null, l) || void 0;
	let S = c.any(r, p, void 0, a);
	if (S) x.currentObject = S, x.currentName = c.any(x.currentObject, m, null, a);
	else if (S = c.any(i, D.ui("default"))) x.currentObject = S, x.currentName = c.any(x.currentObject, m, null, a);
	else if (y && !b) return u.style.display = "none", u;
	return d.appendChild(J(e, p, i)), lc(e, r, {
		editable: b,
		dbLookup: !0
	}, x, async function(t, n) {
		if (!n) throw Error("autocompleteField:  No name set.");
		let i = c.the(r, p, null, a);
		if (i) {
			let e = c.any(i, m, null, a);
			if (i.equals(t) && e && e.sameTerm(n)) return;
		}
		let l = i ? c.statementsMatching(r, p, i, a).concat(c.statementsMatching(i, m, null, a)) : [], d = [s(r, p, t, a), s(t, m, n, a)];
		try {
			await c.updater?.updateMany(l, d);
		} catch (t) {
			o(!1, t), u.appendChild(L(e, "Autocomplete form data update error:" + t, null, t));
			return;
		}
		o(!0, "");
	}, async function(t, n) {
		let i = c.the(r, p, null, a);
		if (!i) {
			o(!1, "NO data to elete"), u.appendChild(L(e, "Autocomplete delete: no old data!"));
			return;
		}
		let s = c.statementsMatching(r, p, i, a).concat(c.statementsMatching(i, m, null, a)), l = [];
		try {
			await c.updater?.updateMany(s, l);
		} catch (t) {
			let n = /* @__PURE__ */ Error("Autocomplete form data delete error:" + t);
			o(!1, t), u.appendChild(L(e, n, null, t));
			return;
		}
		o(!0, "");
	}).then((e) => {
		f.appendChild(e);
	}, (t) => {
		f.appendChild(L(e, `Error rendering autocomplete ${i}: ${t}`, "#fee", t));
	}), u;
}, W[D.ui("Form").uri] = W[D.ui("Group").uri] = function(e, t, n, r, i, a, o) {
	let s = e.createElement("div"), c = D.ui;
	if (t && t.appendChild(s), !i) return;
	let l = r.toNT() + "|" + i.toNT();
	if (n[l]) return s.appendChild(e.createTextNode("Group: see above " + l)), s;
	let u = {};
	for (let e in n) u[e] = 1;
	u[l] = 1;
	let d = i.doc ? i.doc() : null, f = nl.any(i, c("weight"), null, d), p = f ? Number(f.value) : 1;
	if (p > 3 || p < 0) return s.appendChild(L(e, `Form Group weight ${p} should be 0-3`));
	s.setAttribute("style", T.formGroupStyle[p]), s.style.display = "flex", s.style.flexDirection = "column", s.class = "form-weight-" + p;
	let m = nl.any(i, c("parts"), null, d), h;
	if (m ? h = m.elements : (m = nl.each(i, c("part"), null, d), h = dl(m)), !m) return s.appendChild(L(e, "No parts to form! "));
	for (let t = 0; t < h.length; t++) {
		let i = h[t], c = K(e, i);
		s.appendChild(c(e, null, u, r, i, a, function(t, i) {
			t && i && i.widget && i.widget === "select" && rl(e, n, r, a, o, s, h), o(t, {
				widget: "group",
				change: i
			});
		}));
	}
	return s;
}, W[D.ui("Options").uri] = function(e, t, n, r, i, a, o) {
	let s = O, c = e.createElement("div"), l = i.doc ? i.doc() : null, u = D.ui;
	t && t.appendChild(c);
	let d = s.any(i, u("dependingOn"));
	d ||= D.rdf("type");
	let p = s.each(i, u("case"), null, l), m;
	p || c.appendChild(L(e, "No cases to Options form. ")), m = d.sameTerm(D.rdf("type")) ? Object.keys(s.findTypeURIs(r)).map((e) => f(e)) : s.each(r, d);
	for (let t = 0; t < p.length; t++) {
		let d = p[t], f = s.each(d, u("for"), null, l), h = !1;
		for (let e = 0; e < f.length; e++) for (let t of m) {
			let n = f[e];
			(t.sameTerm(f) || t.termType === n.termType && t.value === n.value) && (h = !0);
		}
		if (h) {
			let t = s.the(d, u("use"));
			if (t) sl(e, c, n, r, t, a, o);
			else return c.appendChild(L(e, "No \"use\" part for case in form " + i)), c;
			break;
		}
	}
	return c;
}, W[D.ui("Multiple").uri] = function(e, t, n, r, a, c, l) {
	function u(e) {
		return e.map((e) => e.toString().slice(-7)).join(", ");
	}
	async function d() {
		let t = $(c);
		if (C) ee(), N.elements.push(t), await F();
		else {
			let n = T ? [s(t, w, r, c)] : [s(r, w, t, c)];
			try {
				await m.updater.update([], n);
			} catch (t) {
				let n = "Error adding to unordered multiple: " + t;
				b.appendChild(L(e, n)), g(n);
			}
			I();
		}
	}
	function f(t) {
		async function i(e, n) {
			h("pre move: " + u(N.elements));
			let r = 0;
			for (; r < N.elements.length && !N.elements[r].sameTerm(t); r++);
			if (r === N.elements.length && alert("list move: not found element for " + t), n) {
				if (r === 0) {
					alert("@@ boop - already at top   -temp message");
					return;
				}
				N.elements.splice(r - 1, 2, N.elements[r], N.elements[r - 1]);
			} else {
				if (r === N.elements.length - 1) {
					alert("@@ boop - already at bottom   -temp message");
					return;
				}
				N.elements.splice(r, 2, N.elements[r + 1], N.elements[r]);
			}
			await F();
		}
		y("Multiple: render object: " + t);
		let a = K(e, j)(e, null, n, t, j, c, function(e, n) {
			h(`Item done callback for item ${t.toString()}`), e || g("  Item done callback: Error: " + n), l(e, n);
		});
		if (a.subject = t, m.updater.editable(c.uri) && (tr(e, a, k, async function() {
			if (C) {
				h("pre delete: " + u(N.elements));
				for (let e = 0; e < N.elements.length; e++) if (N.elements[e].sameTerm(t)) {
					N.elements.splice(e, 1), await F();
					return;
				}
			} else if (m.holds(r, w, t, c)) {
				let n = [s(r, w, t, c)];
				m.updater.update(n, [], function(t, n, r) {
					n ? M.removeChild(a) : M.appendChild(function(e, t, n) {
						let r = e.createElement("solid-ui-error-state");
						return r.title = t, r.message = String(n), r.addEventListener("close", () => r.remove()), r;
					}(e, "Unable to remove item", "The item could not be removed from the remote store: " + r));
				});
			}
		}), C)) {
			let t = e.createElement("div");
			t.style.display = "grid", t.style.gridTemplateColumns = "auto 3em", t.style.gridTemplateRows = "50% 50%";
			let n = V(e, R.iconBase + "noun_1369237.svg", "Move Up", async (e) => i(e, !0)), r = V(e, R.iconBase + "noun_1369241.svg", "Move Down", async (e) => i(e, !1)), o = e.createElement("div");
			return o.appendChild(a), t.appendChild(o), t.appendChild(n), t.appendChild(r), n.style.gridColumn = 2, r.style.gridColumn = 2, n.style.gridRow = 1, r.style.padding = "0em", n.style.padding = "0em", r.style.gridRow = 2, o.style.gridColumn = 1, o.style.gridRowStart = "span 2", t;
		}
		return a;
	}
	let p = R.iconBase + "noun_19460_green.svg", m = O, _ = a.doc ? a.doc() : null, b = e.createElement("div"), x = D.ui;
	t && t.appendChild(b);
	let S = m.any(a, x("ordered")), C = S ? i.toJS(S) : !1, w = m.any(a, x("property")), T = m.anyJS(a, x("reverse"), null, _);
	if (!w) return b.appendChild(L(e, "No property to multiple: " + a)), b;
	let k = m.any(a, x("label"));
	k ||= E(w);
	let A = m.any(a, x("min"));
	A = A ? 0 + A.value : 0;
	let j = m.any(a, x("part"));
	if (!j) return b.appendChild(L(e, "No part to multiple: " + a)), b;
	let M = b.appendChild(e.createElement("div"));
	M.style.display = "flex", M.style.flexDirection = "column";
	let N, P;
	if (P = T ? m.any(null, w, r, c) : m.any(r, w, null, c), C ? (N = T ? m.any(null, w, r, c) : m.any(r, w, null, c), P = N ? N.elements : []) : (P = T ? m.each(null, w, r, c) : m.each(r, w, null, c), N = null), m.updater.editable(c.uri)) {
		let t = b.appendChild(e.createElement("div"));
		t.style.padding = "0.5em";
		let n = t.appendChild(e.createElement("img"));
		n.setAttribute("src", p), n.setAttribute("style", "margin: 0.2em; width: 1.5em; height:1.5em"), n.title = "Click to add another " + k;
		let r = e.createElement("span");
		r.textContent = (P.length === 0 ? "Add another " : "Add ") + k, t.addEventListener("click", async (e) => {
			await d();
		}, !0), t.appendChild(r);
	}
	function ee() {
		N || (N = new o(), T ? m.add(N, w, r, c) : m.add(r, w, N, c));
	}
	async function F() {
		h("save list: " + u(N.elements)), ee();
		try {
			await m.fetcher.putBack(c);
		} catch (t) {
			b.appendChild(L(e, "Error trying to put back a list: " + t));
			return;
		}
		I();
	}
	function I() {
		let e;
		if (C) {
			let t = T ? m.the(null, w, r, c) : m.the(r, w, null, c);
			e = t ? t.elements : [];
		} else (e = T ? m.each(null, w, r, c) : m.each(r, w, null, c)).sort();
		v(M, e, f);
	}
	return M.refresh = I, I(), async function() {
		let e = A - P.length;
		if (e > 0) {
			for (let t = 0; t < e; t++) h("Adding extra: min " + A), await d();
			await F();
		}
	}().then(() => {
		h(" Multiple render: async stuff ok");
	}, (e) => {
		g(" Multiple render: async stuff fails. #### ", e);
	}), b;
}, W[D.ui("PhoneField").uri] = Y, W[D.ui("EmailField").uri] = Y, W[D.ui("ColorField").uri] = Y, W[D.ui("DateField").uri] = Y, W[D.ui("DateTimeField").uri] = Y, W[D.ui("TimeField").uri] = Y, W[D.ui("NumericField").uri] = Y, W[D.ui("IntegerField").uri] = Y, W[D.ui("DecimalField").uri] = Y, W[D.ui("FloatField").uri] = Y, W[D.ui("TextField").uri] = Y, W[D.ui("SingleLineTextField").uri] = Y, W[D.ui("NamedNodeURIField").uri] = Y, W[D.ui("MultiLineTextField").uri] = function(e, t, n, r, i, a, o) {
	let s = D.ui, c = O, l = i.doc ? i.doc() : null, u = c.any(i, s("property"));
	if (!u) return L(e, "No property to text field: " + i);
	let d = e.createElement("div");
	d.style.display = "flex", d.style.flexDirection = "row";
	let f = d.appendChild(e.createElement("div"));
	f.style.width = x.formFieldNameBoxWidth;
	let p = d.appendChild(e.createElement("div"));
	f.appendChild(J(e, u, i)), a = ia(r, u, a);
	let m = c.anyJS(r, u, null, a) || "", h = c.updater.editable(a.uri), g = i && c.anyJS(i, D.ui("suppressEmptyUneditable"), null, l);
	!h && g && m === "" && (d.style.display = "none");
	let _ = ru(e, c, r, u, a, o);
	return p.appendChild(_), t && t.appendChild(d), d;
}, W[D.ui("BooleanField").uri] = function(e, t, n, r, i, a, o) {
	return il(e, t, n, r, i, a, o, !1);
}, W[D.ui("TristateField").uri] = function(e, t, n, r, i, a, o) {
	return il(e, t, n, r, i, a, o, !0);
}, W[D.ui("Classifier").uri] = function(e, t, n, r, i, a, o) {
	let s = O, c = D.ui, l = s.any(i, c("category"));
	if (!l) return L(e, "No category for classifier: " + i);
	y("Classifier: dataDoc=" + a);
	let u = function(e, t) {
		return o(e, t);
	}, d = e.createElement("div");
	d.setAttribute("class", "classifierBox");
	let f = e.createElement("div");
	f.setAttribute("class", "formFieldName classifierBox-label"), f.appendChild(J(e, l, i)), d.appendChild(f);
	let p = e.createElement("div");
	p.setAttribute("class", "formFieldValue classifierBox-selectBox");
	let m = su(e, s, r, l, a, u);
	if (m && m.querySelectorAll) {
		let e = m.querySelectorAll("select");
		e.length && !s.updater.editable(a.uri) && e.forEach((e) => {
			e.readOnly = !0, e.style = T.textInputStyleUneditable;
		});
	}
	return p.appendChild(m), d.appendChild(p), t && t.appendChild(d), d;
}, W[D.ui("Choice").uri] = function(e, t, n, r, i, a, o) {
	let c = D.ui, l = O, u = i.doc ? i.doc() : null, d, p = e.createElement("div");
	p.setAttribute("class", "choiceBox"), t && t.appendChild(p);
	let m = e.createElement("div");
	m.setAttribute("class", "formFieldName choiceBox-label"), p.appendChild(m);
	let h = e.createElement("div");
	h.setAttribute("class", "formFieldValue choiceBox-selectBox"), p.appendChild(h);
	let g = l.any(i, c("property"));
	if (!g) return p.appendChild(L(e, "No property for Choice: " + i));
	m.appendChild(J(e, g, i));
	let _ = l.any(i, c("from"));
	if (!_) return L(e, "No 'from' for Choice: " + i);
	let v = l.any(i, c("use")), y = {
		form: i,
		subForm: v,
		disambiguate: !1
	};
	l.any(i, c("canMintNew")) && (y.mint = "* Create new *");
	let b = l.any(i, c("multiselect"));
	b && (y.multiSelect = !0);
	let x = l.each(i, c("search-full-store")).length ? null : a, S;
	return h.refresh = function() {
		let t = l.each(r, g, null, a).map((e) => e.value), n = function(e) {
			let t = [], n;
			t = l.each(void 0, D.rdf("type"), _, u);
			for (let n in du(l, _, e)) t.push(l.fromNT(n));
			if (_.sameTerm(D.rdfs("Class"))) for (d in ti()) t.push(l.sym(d));
			else if (_.sameTerm(D.rdf("Property"))) {
				for (d in (n = ni(l)).op) t.push(l.fromNT(d));
				for (d in n.dp) t.push(l.fromNT(d));
				y.disambiguate = !0;
			} else if (_.sameTerm(D.owl("ObjectProperty"))) {
				for (d in (n = ni(l)).op) t.push(l.fromNT(d));
				y.disambiguate = !0;
			} else if (_.sameTerm(D.owl("DatatypeProperty"))) {
				for (d in (n = ni(l)).dp) t.push(l.fromNT(d));
				y.disambiguate = !0;
			}
			return t;
		}(x);
		if (n.push(t), n = eu(n), S = lu(e, h, l, r, g, n, t, _, y, a, o), h.innerHTML = "", h.appendChild(S), b) {
			let n = new uc({
				placeholder: S.selected,
				select: S,
				container: h,
				textField: "textField",
				valueField: "valueField"
			});
			n.init(), n.subscribe(function(n) {
				if (n.action === "REMOVE_OPTION" && (t = t.filter(function(e) {
					return e !== n.value;
				})), n.action === "CLEAR_ALL_OPTIONS" && (t = []), n.action === "ADD_OPTION") {
					if ((n.value + "").includes("Create new")) {
						let n = $(a), i = [];
						i.push(s(r, g, l.sym(n), a)), _ && i.push(s(n, D.rdf("type"), l.sym(_), a)), v && al(e, h, {}, f(n), v, a, function(r, a) {
							r ? (l.updater.update([], i, function(t, n, r) {
								n || h.appendChild(L(e, "Error updating select: " + r));
							}), t.push(n), o && o(r, {
								widget: "select",
								event: "new"
							})) : h.appendChild(L(e, "Error updating data in field of select: " + a));
						});
					} else t.push(n.value);
				}
				S.update(t);
			});
		}
	}, h.refresh(), S && S.refresh && S.refresh(), p;
}, W[D.ui("Comment").uri] = W[D.ui("Heading").uri] = function(e, t, n, r, i, a, o) {
	let s = D.ui, c = O, l = c.any(i, s("contents"));
	l ||= "Error: No contents in comment field.";
	let u = i.doc ? i.doc() : null, d = ea[G(i)] || {}, f = e.createElement("div");
	t && t.appendChild(f);
	let p = f.appendChild(e.createElement(d.element));
	p.textContent = l, function(e, t) {
		let n = ea[G(t)] || {}, r = O.any(t, D.ui("style"));
		r ? r.termType === "Literal" ? r && e.setAttribute("style", r.value) : O.statementsMatching(r, null, null, t.doc()).forEach((t) => {
			if (t.predicate.uri && t.predicate.uri.startsWith(na)) {
				let n = t.predicate.uri.slice(26);
				try {
					e.style[n] = t.object.value;
				} catch {
					console.warn(`setFieldStyle: Error setting element style ${n} to "${t.object.value}"`), console.warn(`setFieldStyle:   ... Element tagName was "${e.tagName || "???"}"`);
				}
			}
		}) : n.style && e.setAttribute("style", n.style);
	}(p, i);
	let m = c.anyJS(i, D.ui("suppressIfUneditable"), null, u), h = c.updater.editable(a.uri);
	return m && !h && (f.style.display = "none"), f;
};
function ol(e, t, n, r, i) {
	let a = e.createElement("button");
	return a.setAttribute("type", "button"), a.innerHTML = "Edit " + E(D.ui("Form")), a.addEventListener("click", function(o) {
		sl(e, t, {}, n, D.ui("FormForm"), r, i).setAttribute("style", D.ui("FormForm").sameTerm(n) ? "background-color: #fee;" : "background-color: #ffffe7;"), a.parentNode.removeChild(a);
	}, !0), a;
}
function sl(e, t, n, r, i, a, o) {
	return K(e, i)(e, t, n, r, i, a, o);
}
function cl(e, t) {
	let n = e.each(void 0, D.rdf("range"), t);
	[
		D.rdfs("comment"),
		D.dc("title"),
		D.foaf("name"),
		D.foaf("homepage")
	].forEach(function(e) {
		n.push(e);
	});
	let r = e.each(void 0, D.rdf("type"), t);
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
function ll(e, t, n) {
	let r = [e.sym(t)];
	for (; r.length > 0;) {
		let t = r.shift(), i = e.each(t, n);
		if (y("Lists for " + t + ", " + n + ": " + i.length), i.length !== 0) return i;
		let a = e.each(t, D.rdfs("subClassOf"));
		for (let e = 0; e < a.length; e++) r.push(a[e]), y("findClosest: add super: " + a[e]);
	}
	return [];
}
function ul(e) {
	let t = O;
	y("formsFor: subject=" + e);
	let n = t.findTypeURIs(e), r;
	for (r in n) y("   type: " + r);
	let i = t.bottomTypeURIs(n), a = [];
	for (let e in i) y("candidatesFor: trying bottom type =" + e), a = a.concat(ll(t, e, D.ui("creationForm"))), a = a.concat(ll(t, e, D.ui("annotationForm")));
	return a;
}
function dl(e) {
	let t = e.map(function(e) {
		return [nl.any(e, D.ui("sequence")) || 9999, e];
	});
	return t.sort(function(e, t) {
		return e[0] - t[0];
	}), t.map(function(e) {
		return e[1];
	});
}
function eu(e) {
	let t = e.map(function(e) {
		return [E(e).toLowerCase(), e];
	});
	return t.sort(), t.map(function(e) {
		return e[1];
	});
}
function tu(e, t, n, r, i, a, o, s) {
	let c = e.createElement("button");
	return c.setAttribute("type", "button"), c.innerHTML = "New " + E(i), c.addEventListener("click", function(l) {
		c.parentNode.appendChild(nu(e, t, n, r, i, a, o, s));
	}, !1), c;
}
function nu(e, t, n, r, i, a, o, c) {
	let l = e.createElement("form");
	if (!a) {
		let n = ll(t, i.uri, D.ui("creationForm"));
		if (n.length === 0) {
			let t = l.appendChild(e.createElement("p"));
			t.textContent = "I am sorry, you need to provide information about a " + E(i) + " but I don't know enough information about those to ask you.";
			let n = l.appendChild(e.createElement("button"));
			return n.setAttribute("type", "button"), n.setAttribute("style", "float: right;"), n.innerHTML = "Goto " + E(i), n.addEventListener("click", function(t) {
				e.outlineManager.GotoSubject(i, !0, void 0, !0, void 0);
			}, !1), l;
		}
		y("lists[0] is " + n[0]), a = n[0];
	}
	y("form is " + a), l.setAttribute("style", `border: 0.05em solid ${x.formBorderColor}; color: ${x.formBorderColor}`), l.innerHTML = "<h3>New " + E(i) + "</h3>";
	let u = K(e, a), d = $(o), f = !1;
	function p(e, t, n) {
		return c(t, n);
	}
	return C("paneUtils Object is " + d), ii(e, u(e, l, {}, d, a, o, function(a, u) {
		if (!a) return c(a, u);
		let m = [];
		n && !t.holds(n, r, d, o) && m.push(s(n, r, d, o)), n && !t.holds(d, D.rdf("type"), i, o) && m.push(s(d, D.rdf("type"), i, o)), m.length ? t.updater.update([], m, p) : c(!0, u), f ||= l.appendChild(ri(e, d));
	})).setAttribute("style", "float: right;"), l.AJAR_subject = d, l;
}
function ru(e, t, n, r, i, a) {
	let o = e.createElement("div"), c = t.anyJS(n, r, null, i) || "", l = e.createElement("textarea");
	o.appendChild(l), l.rows = c ? c.split("\n").length + 2 : 2, l.cols = 80, l.setAttribute("style", T.multilineTextInputStyle), c === null ? l.select() : l.value = c, o.refresh = function() {
		let e = t.any(n, r, null, i);
		e && e.value !== l.value && (l.value = e.value);
	};
	function u(c) {
		f.disabled = !0, f.setAttribute("style", "visibility: hidden; float: right;"), l.disabled = !0, l.style.color = x.textInputColorPending;
		let u = t.statementsMatching(n, r, null, i), d = s(n, r, l.value, i);
		t.updater.update(u, d, function(t, n, r) {
			n ? (l.style.color = x.textInputColor, l.disabled = !1) : o.appendChild(L(e, "Error (while saving change to " + i.uri + "): " + r)), a && a(n, r);
		});
	}
	let d = t.updater.editable(i.uri), f;
	return d ? (f = nr(e, u), f.disabled = !0, f.style.visibility = "hidden", f.style.float = "right", o.appendChild(f), l.addEventListener("keyup", function(e) {
		l.style.color = "green", f && (f.disabled = !1, f.style.visibility = "");
	}, !0), l.addEventListener("change", u, !0)) : (l.disabled = !0, l.style.backgroundColor = x.textInputBackgroundColorUneditable), o;
}
function iu(e, t, n, r, i, a, o, c) {
	y("Select list length now " + i.length);
	let l = 0, u = {}, d = t.updater.editable(o.uri);
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		t.uri || m(`makeSelectForClassifierOptions: option does not have an uri: ${t}, with predicate: ${r}`), !t.uri || t.uri in u || (u[t.uri] = !0, l++);
	}
	if (l === 0 && !a.mint) return L(e, "Can't do selector with no options, subject= " + n + " property = " + r + ".");
	y("makeSelectForClassifierOptions: dataDoc=" + o);
	let f, p = function() {
		return f = {}, r.sameTerm(D.rdf("type")) ? f = t.findTypeURIs(n) : t.each(n, r, null, o).forEach(function(e) {
			f[e.uri] = !0;
		}), f;
	};
	f = p();
	let h = function(i) {
		g.disabled = !0;
		let l = [], u = [], d = function(e) {
			t.holds(n, r, e, o) && l.push(s(n, r, e, o));
		}, m;
		for (let i = 0; i < g.options.length; i++) {
			let l = g.options[i];
			if (l.selected && l.AJAR_mint) {
				if (a.mintClass) {
					let i = nu(e, t, n, r, a.mintClass, null, o, function(e, t) {
						e || c(e, t, { change: "new" });
					});
					g.parentNode.appendChild(i), m = i.AJAR_subject;
				} else m = $(o);
				u.push(s(n, r, m, o)), a.mintStatementsFun && (u = u.concat(a.mintStatementsFun(m)));
			}
			l.AJAR_uri && (l.selected && !(l.AJAR_uri in f) && u.push(s(n, r, t.sym(l.AJAR_uri), o)), !l.selected && l.AJAR_uri in f && d(t.sym(l.AJAR_uri)), l.selected && (g.currentURI = l.AJAR_uri));
		}
		let h = g.subSelect;
		for (; h && h.currentURI;) d(t.sym(h.currentURI)), h = h.subSelect;
		for (h = g.superSelect; h && h.currentURI;) d(t.sym(h.currentURI)), h = h.superSelect;
		function _(e, t) {
			c(e, {
				widget: "select",
				event: "new"
			});
		}
		C("makeSelectForClassifierOptions: data doc = " + o), t.updater.update(l, u, function(t, n, r) {
			if (f = p(), n) g.disabled = !1, m && K(e, a.subForm)(e, g.parentNode, {}, m, a.subForm, o, _);
			else return g.parentNode.appendChild(L(e, "Error updating data in select: " + r));
			c && c(n, {
				widget: "select",
				event: "change"
			});
		});
	}, g = e.createElement("select");
	g.setAttribute("style", T.formSelectStyle), a.multiple && g.setAttribute("multiple", "true"), g.currentURI = null, g.refresh = function() {
		f = p();
		for (let e = 0; e < g.children.length; e++) {
			let t = g.children[e];
			t.AJAR_uri && (t.selected = t.AJAR_uri in f);
		}
		g.disabled = !1;
	};
	for (let n in u) {
		let r = t.sym(n), i = e.createElement("option");
		a.disambiguate ? i.appendChild(e.createTextNode(S(r, !0))) : i.appendChild(e.createTextNode(E(r, !0)));
		let o = t.any(r, t.sym("http://www.w3.org/ns/ui#backgroundColor"));
		o && i.setAttribute("style", "background-color: " + o.value + "; "), i.AJAR_uri = n, n in f && (i.setAttribute("selected", "true"), g.currentURI = n), g.appendChild(i);
	}
	if (d && a.mint) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(a.mint)), t.AJAR_mint = !0, g.insertBefore(t, g.firstChild);
	}
	if (g.currentURI == null && !a.multiple) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(a.nullLabel)), g.insertBefore(t, g.firstChild), t.selected = !0;
	}
	return d && g.addEventListener("change", h, !1), g;
}
function au(e, t, n, r, i, a, o, c) {
	y("Select list length now " + i.length);
	let l = 0, u = {}, d = t.updater.editable(o.uri);
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		t.uri || m(`makeSelectForOptions: option does not have an uri: ${t}, with predicate: ${r}`), !t.uri || t.uri in u || (u[t.uri] = !0, l++);
	}
	if (l === 0) return L(e, "Can't do selector with no options, subject= " + n + " property = " + r + ".");
	y("makeSelectForOptions: dataDoc=" + o);
	let f, p = function() {
		return f = {}, r.sameTerm(D.rdf("type")) ? f = t.findTypeURIs(n) : t.each(n, r, null, o).forEach(function(e) {
			e.uri && (f[e.uri] = !0);
		}), f;
	};
	f = p();
	let h = function(i) {
		g.disabled = !0;
		let a = [], l = [], u = function(e) {
			t.holds(n, r, e, o) && a.push(s(n, r, e, o));
		};
		for (let e = 0; e < g.options.length; e++) {
			let i = g.options[e];
			i.AJAR_uri && (i.selected && !(i.AJAR_uri in f) && l.push(s(n, r, t.sym(i.AJAR_uri), o)), !i.selected && i.AJAR_uri in f && u(t.sym(i.AJAR_uri)), i.selected && (g.currentURI = i.AJAR_uri));
		}
		let d = g.subSelect;
		for (; d && d.currentURI;) u(t.sym(d.currentURI)), d = d.subSelect;
		for (d = g.superSelect; d && d.currentURI;) u(t.sym(d.currentURI)), d = d.superSelect;
		C("selectForOptions: data doc = " + o), t.updater.update(a, l, function(t, n, r) {
			if (f = p(), n) g.disabled = !1;
			else return g.parentNode.appendChild(L(e, "Error updating data in select: " + r));
			c && c(n, {
				widget: "select",
				event: "change"
			});
		});
	}, g = e.createElement("select");
	g.setAttribute("style", T.formSelectStyle), g.currentURI = null, g.refresh = function() {
		f = p();
		for (let e = 0; e < g.children.length; e++) {
			let t = g.children[e];
			t.AJAR_uri && (t.selected = t.AJAR_uri in f);
		}
		g.disabled = !1;
	};
	for (let n in u) {
		let r = t.sym(n), i = e.createElement("option");
		a.disambiguate ? i.appendChild(e.createTextNode(S(r, !0))) : i.appendChild(e.createTextNode(E(r, !0)));
		let o = t.any(r, t.sym("http://www.w3.org/ns/ui#backgroundColor"));
		o && i.setAttribute("style", "background-color: " + o.value + "; "), i.AJAR_uri = n, n in f && (i.setAttribute("selected", "true"), g.currentURI = n), g.appendChild(i);
	}
	if (!g.currentURI) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(a.nullLabel)), g.insertBefore(t, g.firstChild), t.selected = !0;
	}
	return d && g.addEventListener("change", h, !1), g;
}
function ou(e, t, n, r, i, a) {
	let o = t.any(r, D.owl("disjointUnionOf")), s, c = !1;
	return o ? s = o.elements : (s = t.each(void 0, D.rdfs("subClassOf"), r), c = !0), y("Select list length " + s.length), s.length === 0 ? L(e, "Can't do " + (c ? "multiple " : "") + "selector with no subclasses of category: " + r) : s.length === 1 ? L(e, "Can't do " + (c ? "multiple " : "") + "selector with only 1 subclass of category: " + r + ":" + s[1]) : iu(e, t, n, D.rdf("type"), s, {
		multiple: c,
		nullLabel: "* Select type *"
	}, i, a);
}
function su(e, t, n, r, i, a) {
	function o() {
		c &&= (s.removeChild(c), null), l.currentURI && t.any(t.sym(l.currentURI), D.owl("disjointUnionOf")) && (c = su(e, t, n, t.sym(l.currentURI), i, a), l.subSelect = c.firstChild, l.subSelect.superSelect = l, s.appendChild(c));
	}
	let s = e.createElement("span"), c = null, l = ou(e, t, n, r, i, function(e, t) {
		e && o(), a(e, t);
	});
	return s.appendChild(l), o(), s;
}
function cu(e, t, n, r, i, a, o, s) {
	let c = e.createElement("div"), l = ra(e, t, c, a, n), u = t.updater.editable(o.uri), d = e.createElement("button"), f = d;
	function p(e) {
		if (!e) return [];
		if (e.object) return e.why ||= o, [e];
		if (e instanceof Array) return e;
		throw Error("buildCheckboxForm: bad param " + e);
	}
	function m(e) {
		return e.filter((e) => !t.holds(e.subject, e.predicate, e.object, e.why)).length === 0;
	}
	if (d.style = T.checkboxInputStyle, l.appendChild(d), i = p(i), r = p(r), function() {
		let n = m(i), o = n;
		if (r.length) {
			let l = m(r);
			if (n && l) return c.appendChild(L(e, "Inconsistent data in dataDoc!\n" + i + " and\n" + r)), c;
			if (!n && !l) {
				n = null;
				let e = t.any(a, D.ui("default"));
				o = e ? e.value === "1" : s ? null : !1;
			}
		}
		d.state = n, d.textContent = {
			true: dc,
			false: s ? el : " ",
			null: tl
		}[o];
	}(), !u) return c;
	let g = !1;
	return d.addEventListener("click", function(n) {
		if (g) return;
		g = !0, d.disabled = !0;
		let a = !1, o = function() {
			return !a && (a = !0, g = !1, d.disabled = !1, !0);
		}, l = function(t) {
			f.style.color = "#000", f.style.backgroundColor = "#fee", c.appendChild(L(e, `Checkbox: Error updating dataDoc from ${d.state} to ${d.newState}:

${t}`));
		};
		f.style.color = "#bbb";
		let u = d.state === !0 ? i : d.state === !1 ? r : [];
		d.newState = d.state === null ? !0 : d.state === !0 ? !1 : !s || null;
		let p = d.newState === !0 ? i : d.newState === !1 ? r : [];
		h(`  Deleting  ${u}`), h(`  Inserting ${p}`);
		try {
			let e = t.updater.update(u, p, function(e, n, r) {
				o() && (n ? (f.style.color = "#000", d.state = d.newState, d.textContent = {
					true: dc,
					false: el,
					null: tl
				}[d.state]) : (u.why && t.holds(u.subject, u.predicate, u.object, u.why) && h(" @@@@@ weird if 409 - does hold statement"), l(r)));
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
	return f(e.uri + "#id" + t.getTime());
}
function lu(e, t, n, r, i, a, o, c, l, u, d) {
	let p = {}, m = n.updater.editable(u.uri);
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		!t.uri || t.uri in p || (p[t.uri] = !0);
	}
	if (Object.keys(p).length === 0 && !l.mint) return L(e, "Can't do selector with no options, subject= " + r + " property = " + i + ".");
	y("makeSelectForChoice: dataDoc=" + u);
	let h = function(e) {
		t.removeChild(t.lastChild), g.refresh();
	}, g = e.createElement("select");
	g.setAttribute("style", T.formSelectStyle), g.setAttribute("id", "formSelect"), g.currentURI = null;
	for (let e in p) g.appendChild(_(e));
	if (m && l.mint) {
		let t = e.createElement("option");
		t.appendChild(e.createTextNode(l.mint)), t.AJAR_mint = !0, g.insertBefore(t, g.firstChild);
	}
	function _(t) {
		let r = e.createElement("option"), i = n.sym(t), a;
		a = l.disambiguate ? S(i, !0) : E(i, !0), r.appendChild(e.createTextNode(a)), r.setAttribute("value", t);
		let s = n.any(i, n.sym("http://www.w3.org/ns/ui#backgroundColor"));
		return s && r.setAttribute("style", "background-color: " + s.value + "; "), r.AJAR_uri = t, uu(i.value, o) && r.setAttribute("selected", "true"), r;
	}
	return g.children.length === 0 && g.insertBefore(function() {
		let t = e.createElement("option");
		return t.appendChild(e.createTextNode(function() {
			let e = "--- choice ---";
			return i && i.termType !== "BlankNode" && (e = "* Select for property: " + E(i) + " *"), r && r.termType !== "BlankNode" && (e = "* Select for " + E(r, !0) + " *"), e;
		}())), t.disabled = !0, t.value = !0, t.hidden = !0, t.selected = !0, t;
	}(), g.firstChild), g.update = function(t) {
		o = t;
		let a = [], l = [], p = function(e) {
			n.holds(r, i, e, u) && a.push(s(r, i, e, u));
		}, m = function(e) {
			n.holds(r, i, e, u) || l.push(s(r, i, e, u)), c && !n.holds(e, D.rdf("type"), n.sym(c), u) && l.push(s(e, D.rdf("type"), n.sym(c), u));
		}, h = n.each(r, i, null, u).map((e) => e.value);
		for (let e of h) uu(e, o) || p(f(e));
		for (let e of o) e in h || m(f(e));
		n.updater.update(a, l, function(t, n, r) {
			if (!n) return g.parentNode.appendChild(L(e, "Error updating data in select: " + r));
			g.refresh(), d && d(n, {
				widget: "select",
				event: "change"
			});
		});
	}, g.refresh = function() {
		g.disabled = !0;
		let a = [], p;
		for (let t = 0; t < g.options.length; t++) {
			let f = g.options[t];
			if (f.selected && f.AJAR_mint) {
				if (l.mintClass) {
					let t = nu(e, n, r, i, c, l.subForm, u, function(e, t) {
						e || d(e, t, { change: "new" });
					});
					g.parentNode.appendChild(t), p = t.AJAR_subject;
				} else p = $(u);
				a.push(s(r, i, n.sym(p), u)), c && a.push(s(p, D.rdf("type"), n.sym(c), u)), l.mintStatementsFun && (a = a.concat(l.mintStatementsFun(p))), g.currentURI = p;
			}
			f.AJAR_uri && (f.selected && uu(f.AJAR_uri, o) && (g.currentURI = f.AJAR_uri), uu(f.AJAR_uri, o) || f.removeAttribute("selected"), uu(f.AJAR_uri, o) && f.setAttribute("selected", "true"));
		}
		C("selectForOptions: data doc = " + u), g.currentURI && l.subForm && !l.multiSelect && al(e, t, {}, f(g.currentURI), l.subForm, u, function(r, i) {
			r ? (n.updater.update([], a, function(n, r, i) {
				r || t.appendChild(L(e, "Error updating select: " + i));
			}), d && d(r, {
				widget: "select",
				event: "new"
			})) : t.appendChild(L(e, "Error updating data in field of select: " + i));
		}), g.disabled = !1;
	}, m && g.addEventListener("change", h, !1), g;
}
function uu(e, t) {
	let n = 0;
	for (; n < t.length; n++) if (t[n] === e) return !0;
	return !1;
}
function du(e, t, n) {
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
var ed = /* @__PURE__ */ n({
	Group: () => oe,
	GroupBuilder: () => se,
	GroupPicker: () => ae,
	PeoplePicker: () => ie,
	Person: () => ce,
	addStyleSheet: () => si,
	allClassURIs: () => ti,
	appendForm: () => sl,
	askName: () => rr,
	attachmentList: () => ur,
	basicField: () => Y,
	buildCheckboxForm: () => cu,
	button: () => V,
	cancelButton: () => H,
	clearElement: () => lt,
	complain: () => ct,
	continueButton: () => nr,
	createLinkDiv: () => sr,
	createLinkForURI: () => at,
	createNameDiv: () => or,
	defaultAnnotationStore: () => ei,
	deleteButtonWithCheck: () => tr,
	editFormButton: () => ol,
	errorMessageBlock: () => L,
	extractLogURI: () => ut,
	faviconOrDefault: () => er,
	field: () => W,
	fieldFunction: () => K,
	fieldLabel: () => J,
	fieldParams: () => ea,
	fieldStore: () => ia,
	fileUploadButtonDiv: () => di,
	findClosest: () => ll,
	findImage: () => ln,
	findImageFromURI: () => cn,
	formatDateTime: () => en,
	formsFor: () => ul,
	iconForClass: () => on,
	imagesOf: () => an,
	index: () => U,
	isAudio: () => ci,
	isImage: () => ui,
	isVideo: () => li,
	linkButton: () => ri,
	linkIcon: () => it,
	makeDescription: () => ru,
	makeDraggable: () => I,
	makeDropTarget: () => F,
	makeSelectForCategory: () => ou,
	makeSelectForChoice: () => lu,
	makeSelectForClassifierOptions: () => iu,
	makeSelectForNestedCategory: () => su,
	makeSelectForOptions: () => au,
	mostSpecificClassURI: () => G,
	newButton: () => tu,
	newThing: () => $,
	openHrefInOutlineMode: () => dr,
	personTR: () => ir,
	promptForNew: () => nu,
	propertiesForClass: () => cl,
	propertyTriage: () => ni,
	publicData: () => da,
	refreshTree: () => lr,
	removeButton: () => ii,
	renderAsDiv: () => cr,
	renderAsRow: () => ar,
	renderAutoComplete: () => ic,
	renderAutocompleteControl: () => lc,
	renderNameValuePair: () => ra,
	selectorPanel: () => ai,
	selectorPanelRefresh: () => oi,
	setImage: () => dn,
	setName: () => rn,
	setVisible: () => Z,
	shortDate: () => dt,
	shortTime: () => nn,
	sortByLabel: () => eu,
	sortBySequence: () => dl,
	timestamp: () => tn,
	uploadFiles: () => te
});
export { F as C, I as S, lr as _, aa as a, R as b, H as c, nr as d, tr as f, ir as g, dr as h, $ as i, lt as l, on as m, sl as n, rr as o, ln as p, cu as r, V as s, ed as t, ct as u, dn as v, te as w, L as x, dt as y };

//# sourceMappingURL=widgets-BKVhe-sK.js.map