import { sym as e } from "rdflib";
import { ACLbyCombination as t, readACL as n } from "./acl.esm.js";
import "../widgets/index.esm.js";
import r from "../lib/ns.esm.js";
import { AddAgentButtons as i } from "./add-agent-buttons.esm.js";
import { makeDropTarget as a } from "../widgets/dragAndDrop.esm.js";
import { personTR as o } from "../widgets/buttons.esm.js";
import { error as s, log as c } from "../lib/debug.esm.js";
import { style as l } from "../lib/style.esm.js";
// src/acl/access-groups.ts
var u = r.acl, d = {
	13: "Owners",
	9: "Admins",
	5: "Editors",
	3: "Commenters",
	2: "Appenders",
	1: "Viewers"
}, f = {
	13: !0,
	5: !0,
	3: !0,
	2: !0,
	1: !0
}, p = {
	13: "can read, write, and control sharing.",
	9: "can read and control sharing, currently write-locked.",
	5: "can read and change information",
	3: "can add new information, and read but not change existing information",
	2: "can add new information but not read any",
	1: "can read but not change information"
}, m = class {
	doc;
	aclDoc;
	controller;
	_options;
	defaults;
	byCombo;
	aclMap;
	addAgentButton;
	rootElement;
	_store;
	constructor(e, r, a, o, s = {}) {
		this.doc = e, this.aclDoc = r, this.controller = a, this._options = s, this.defaults = this._options.defaults || !1, this._store = o, this.aclMap = n(e, r, o, this.defaults), this.byCombo = t(this.aclMap), this.addAgentButton = new i(this), this.rootElement = this.controller.dom.createElement("div"), this.rootElement.setAttribute("style", l.accessGroupList);
	}
	get store() {
		return this._store;
	}
	set store(e) {
		this._store = e, this.aclMap = n(this.doc, this.aclDoc, e, this.defaults), this.byCombo = t(this.aclMap);
	}
	render() {
		return this.rootElement.innerHTML = "", this.renderGroups().forEach((e) => this.rootElement.appendChild(e)), this.controller.isEditable && this.rootElement.appendChild(this.addAgentButton.render()), this.rootElement;
	}
	renderGroups() {
		let e = [];
		for (let t = 15; t > 0; t--) {
			let n = h(t);
			(this.controller.isEditable && f[t] || this.byCombo[n]) && e.push(this.renderGroup(t, n));
		}
		return e;
	}
	renderGroup(e, t) {
		let n = this.controller.dom.createElement("div");
		return n.setAttribute("style", l.accessGroupListItem), a(n, (e) => this.handleDroppedUris(e, t).then(() => this.controller.render()).catch((e) => this.controller.renderStatus(e))), this.renderGroupElements(e, t).forEach((e) => n.appendChild(e)), n;
	}
	renderGroupElements(e, t) {
		let n = this.controller.dom.createElement("div");
		if (n.setAttribute("style", l.group), this.controller.isEditable) switch (e) {
			case 1:
				n.setAttribute("style", l.group1);
				break;
			case 2:
				n.setAttribute("style", l.group2);
				break;
			case 3:
				n.setAttribute("style", l.group3);
				break;
			case 5:
				n.setAttribute("style", l.group5);
				break;
			case 9:
				n.setAttribute("style", l.group9);
				break;
			case 13:
				n.setAttribute("style", l.group13);
				break;
			default: n.setAttribute("style", l.group);
		}
		n.innerText = d[e] || function(e) {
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
		if (r.setAttribute("style", l.group), this.controller.isEditable) switch (e) {
			case 1:
				r.setAttribute("style", l.group1);
				break;
			case 2:
				r.setAttribute("style", l.group2);
				break;
			case 3:
				r.setAttribute("style", l.group3);
				break;
			case 5:
				r.setAttribute("style", l.group5);
				break;
			case 9:
				r.setAttribute("style", l.group9);
				break;
			case 13:
				r.setAttribute("style", l.group13);
				break;
			default: r.setAttribute("style", l.group);
		}
		let i = r.appendChild(this.controller.dom.createElement("table"));
		(this.byCombo[t] || []).map(([e, n]) => this.renderAgent(i, t, e, n)).forEach((e) => i.appendChild(e));
		let a = this.controller.dom.createElement("div");
		if (a.setAttribute("style", l.group), this.controller.isEditable) switch (e) {
			case 1:
				a.setAttribute("style", l.group1);
				break;
			case 2:
				a.setAttribute("style", l.group2);
				break;
			case 3:
				a.setAttribute("style", l.group3);
				break;
			case 5:
				a.setAttribute("style", l.group5);
				break;
			case 9:
				a.setAttribute("style", l.group9);
				break;
			case 13:
				a.setAttribute("style", l.group13);
				break;
			default: a.setAttribute("style", l.group);
		}
		return a.innerText = p[e] || "Unusual combination", [
			n,
			r,
			a
		];
	}
	renderAgent(t, n, r, i) {
		let a = o(this.controller.dom, u(r), e(i), this.controller.isEditable ? { deleteFunction: () => this.deleteAgent(n, r, i).then(() => t.removeChild(a)).catch((e) => this.controller.renderStatus(e)) } : {});
		return a;
	}
	async deleteAgent(e, t, n) {
		let r = this.byCombo[e] || [], i = r.find(([e, r]) => e === t && r === n);
		i && r.splice(r.indexOf(i), 1), await this.controller.save();
	}
	async addNewURI(e) {
		await this.handleDroppedUri(e, h(1)), await this.controller.save();
	}
	async handleDroppedUris(e, t) {
		try {
			await Promise.all(e.map((e) => this.handleDroppedUri(e, t))), await this.controller.save();
		} catch (e) {
			return Promise.reject(e);
		}
	}
	async handleDroppedUri(t, n, i = !1) {
		let a = function(t, n) {
			let i = e(t), a = n.findTypeURIs(i);
			for (let e in a) c("    drop object type includes: " + e);
			if (t.startsWith("http") && t.split("/").length === 3) return {
				pred: "origin",
				obj: i
			};
			if (t.startsWith("http") && t.split("/").length === 4 && t.endsWith("/")) return c("Assuming final slash on dragged origin URI was unintended!"), {
				pred: "origin",
				obj: e(t.slice(0, -1))
			};
			if (r.vcard("WebID").uri in a) return {
				pred: "agent",
				obj: i
			};
			if (r.vcard("Group").uri in a) return {
				pred: "agentGroup",
				obj: i
			};
			if (i.sameTerm(r.foaf("Agent")) || i.sameTerm(r.acl("AuthenticatedAgent")) || i.sameTerm(r.rdf("Resource")) || i.sameTerm(r.owl("Thing"))) return {
				pred: "agentClass",
				obj: i
			};
			if (r.vcard("Individual").uri in a || r.foaf("Person").uri in a || r.foaf("Agent").uri in a) {
				let t = n.any(i, r.foaf("preferredURI"));
				return t ? {
					pred: "agent",
					obj: e(t)
				} : {
					pred: "agent",
					obj: i
				};
			}
			return r.solid("AppProvider").uri in a ? {
				pred: "origin",
				obj: i
			} : r.solid("AppProviderClass").uri in a ? {
				pred: "originClass",
				obj: i
			} : (c("    Triage fails for " + t), null);
		}(t, this.store), o = e(t);
		if (!a && !i) {
			c(`   Not obvious: looking up dropped thing ${o}`);
			try {
				await this._store?.fetcher?.load(o.doc());
			} catch (e) {
				let t = `Ignore error looking up dropped thing: ${e}`;
				return s(t), Promise.reject(Error(t));
			}
			return this.handleDroppedUri(t, n, !0);
		}
		if (!a) {
			let e = Object.keys(this.store.findTypeURIs(o)), n = e.length > 0 ? `Detected RDF types: ${e.join(", ")}` : "No RDF type was detected for this URI.", r = `Error: Failed to add access target: ${t} is not a recognized ACL target type. Expected one of: vcard:WebID, vcard:Group, foaf:Person, foaf:Agent, solid:AppProvider, solid:AppProviderClass, or recognized ACL classes. Hint: try dropping a WebID profile URI, a vcard:Group URI, or a web app origin.` + n;
			return s(r), Promise.reject(Error(r));
		}
		this.setACLCombo(n, t, a, this.controller.subject);
	}
	setACLCombo(e, t, n, r) {
		e in this.byCombo || (this.byCombo[e] = []), this.removeAgentFromCombos(t), this.byCombo[e].push([n.pred, n.obj.uri]), c(`ACL: setting access to ${r} by ${n.pred}: ${n.obj}`);
	}
	removeAgentFromCombos(e) {
		for (let t = 0; t < 16; t++) {
			let n = this.byCombo[h(t)];
			if (n) for (let t = 0; t < n.length; t++) for (; t < n.length && n[t][1] === e;) n.splice(t, 1);
		}
	}
};
function h(e) {
	let t = [
		"Read",
		"Append",
		"Write",
		"Control"
	], n = [];
	for (let r = 0; r < 4; r++) e & 1 << r && n.push("http://www.w3.org/ns/auth/acl#" + t[r]);
	return n.sort(), n.join("\n");
}
export { m as AccessGroups };

//# sourceMappingURL=access-groups.esm.js.map