import { Compartment as e, EditorState as t } from "@codemirror/state";
import { EditorView as n, drawSelection as r, keymap as i, lineNumbers as a } from "@codemirror/view";
import { StreamLanguage as o, defaultHighlightStyle as s, syntaxHighlighting as c } from "@codemirror/language";
import { defaultKeymap as l, history as u, historyKeymap as d, indentWithTab as f } from "@codemirror/commands";
import { css as p } from "@codemirror/lang-css";
import { html as m } from "@codemirror/lang-html";
import { javascript as h } from "@codemirror/lang-javascript";
import { json as g } from "@codemirror/lang-json";
import { markdown as _ } from "@codemirror/lang-markdown";
import { xml as v } from "@codemirror/lang-xml";
import { vscodeDark as y, vscodeLight as b } from "@uiw/codemirror-theme-vscode";
import { turtle as x } from "@codemirror/legacy-modes/mode/turtle";
import { sparql as S } from "@codemirror/legacy-modes/mode/sparql";
import { ntriples as C } from "@codemirror/legacy-modes/mode/ntriples";
// src/lib/code-editor/CodeEditor.ts
var w = class {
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
	async initialize(o, p = "", m = "text/turtle", h = "dark", g, _) {
		let v = ++this._initializationGeneration;
		this._languageGeneration++, this._view &&= (this._view.destroy(), null), this._languageCompartment = new e(), this._editableCompartment = new e(), this._readOnlyCompartment = new e(), this._accessibilityCompartment = new e(), this._accessibility = _ ?? {}, this._onDirtyChange = g, this._isDirty = !1;
		let x = await this._getLanguageExtension(m);
		if (v !== this._initializationGeneration) return;
		let S = t.create({
			doc: p,
			extensions: [
				h === "dark" ? y : b,
				n.theme({ "&": { minHeight: "6lh" } }),
				this._languageCompartment.of(x),
				this._editableCompartment.of(n.editable.of(!0)),
				this._readOnlyCompartment.of(t.readOnly.of(!1)),
				this._accessibilityCompartment.of(n.contentAttributes.of(this._contentAttributes(this._accessibility, !1))),
				c(s, { fallback: !0 }),
				a(),
				u(),
				r(),
				n.lineWrapping,
				n.updateListener.of((e) => {
					e.docChanged && !this._isDirty && (this._isDirty = !0, this._onDirtyChange?.(!0));
				}),
				i.of([
					f,
					...l,
					...d
				])
			]
		});
		this._view = new n({
			state: S,
			parent: o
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
		let r = this._editableCompartment, i = this._readOnlyCompartment, a = this._accessibilityCompartment;
		r && i && a && this._view.dispatch({ effects: [
			r.reconfigure(n.editable.of(!e)),
			i.reconfigure(t.readOnly.of(e)),
			a.reconfigure(n.contentAttributes.of(this._contentAttributes(this._accessibility, e)))
		] });
	}
	setAccessibility(e) {
		this._view && this._accessibilityCompartment && (this._accessibility = e, this._view.dispatch({ effects: this._accessibilityCompartment.reconfigure(n.contentAttributes.of({ ...this._contentAttributes(e, this._view.state.readOnly) })) }));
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
			case "text/n3": return o.define(x);
			case "application/sparql-update":
			case "application/sparql-query": return o.define(S);
			case "application/nquads":
			case "application/n-quads":
			case "application/n-triples": return o.define(C);
			case "application/json":
			case "application/ld+json": return g();
			case "text/html":
			case "application/xhtml+xml": return m();
			case "text/markdown":
			case "text/x-markdown":
			case "text/md": return _();
			case "application/rdf+xml":
			case "application/xml": return v();
			case "text/css": return p();
			case "text/javascript":
			case "application/javascript":
			case "application/ecmascript": return h();
			default: return [];
		}
	}
};
export { w as CodeEditor };

//# sourceMappingURL=CodeEditor.esm.js.map