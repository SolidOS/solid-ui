import type { ThemeMode } from 'pane-registry'
import { Compartment, EditorState } from '@codemirror/state'
import { EditorView, drawSelection, keymap, lineNumbers } from '@codemirror/view'
import { defaultHighlightStyle, syntaxHighlighting, StreamLanguage } from '@codemirror/language'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { css } from '@codemirror/lang-css'
import { html } from '@codemirror/lang-html'
import { javascript } from '@codemirror/lang-javascript'
import { json } from '@codemirror/lang-json'
import { markdown } from '@codemirror/lang-markdown'
import { xml } from '@codemirror/lang-xml'
import { vscodeDark, vscodeLight } from '@uiw/codemirror-theme-vscode'
import { turtle } from '@codemirror/legacy-modes/mode/turtle'
import { sparql } from '@codemirror/legacy-modes/mode/sparql'
import { ntriples } from '@codemirror/legacy-modes/mode/ntriples'

export class CodeEditor {
  private _view: EditorView | null = null
  private _languageCompartment: Compartment | null = null
  private _editableCompartment: Compartment | null = null
  private _readOnlyCompartment: Compartment | null = null
  private _accessibilityCompartment: Compartment | null = null
  private _accessibility: { label?: string, description?: string } = {}
  private _onDirtyChange?: (dirty: boolean) => void
  private _isDirty = false
  private _initializationGeneration = 0
  private _languageGeneration = 0

  async initialize (
    container: HTMLElement,
    initialDoc = '',
    contentType: string = 'text/turtle',
    theme: ThemeMode = 'dark',
    onDirtyChange?: (dirty: boolean) => void,
    accessibility?: { label?: string, description?: string }
  ) {
    const initializationGeneration = ++this._initializationGeneration
    this._languageGeneration++
    if (this._view) {
      this._view.destroy()
      this._view = null
    }

    this._languageCompartment = new Compartment()
    this._editableCompartment = new Compartment()
    this._readOnlyCompartment = new Compartment()
    this._accessibilityCompartment = new Compartment()
    this._accessibility = accessibility ?? {}
    this._onDirtyChange = onDirtyChange
    this._isDirty = false
    const languageExtension = await this._getLanguageExtension(contentType)
    if (initializationGeneration !== this._initializationGeneration) return

    const state = EditorState.create({
      doc: initialDoc,
      extensions: [
        theme === 'dark' ? vscodeDark : vscodeLight,
        EditorView.theme({
          '&': {
            minHeight: '6lh'
          }
        }),
        this._languageCompartment.of(languageExtension),
        this._editableCompartment.of(EditorView.editable.of(true)),
        this._readOnlyCompartment.of(EditorState.readOnly.of(false)),
        this._accessibilityCompartment.of(EditorView.contentAttributes.of(
          this._contentAttributes(this._accessibility, false)
        )),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        lineNumbers(),
        history(),
        drawSelection(),
        EditorView.lineWrapping,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !this._isDirty) {
            this._isDirty = true
            this._onDirtyChange?.(true)
          }
        }),
        keymap.of([
          indentWithTab,
          ...defaultKeymap,
          ...historyKeymap
        ])
      ]
    })

    this._view = new EditorView({
      state,
      parent: container
    })
  }

  destroy () {
    this._initializationGeneration++
    this._languageGeneration++
    this._view?.destroy()
    this._view = null
    this._isDirty = false
  }

  getValue (): string {
    return this._view ? this._view.state.doc.toString() : ''
  }

  replaceContent (text: string) {
    if (!this._view) return
    const current = this._view.state.doc.toString()
    if (current === text) return
    this._view.dispatch({
      changes: { from: 0, to: this._view.state.doc.length, insert: text }
    })
  }

  resetDirtyState () {
    this._isDirty = false
  }

  setReadOnly (readOnly: boolean) {
    if (!this._view) return
    const editableCompartment = this._editableCompartment
    const readOnlyCompartment = this._readOnlyCompartment
    const accessibilityCompartment = this._accessibilityCompartment
    if (!editableCompartment || !readOnlyCompartment || !accessibilityCompartment) return
    this._view.dispatch({
      effects: [
        editableCompartment.reconfigure(EditorView.editable.of(!readOnly)),
        readOnlyCompartment.reconfigure(EditorState.readOnly.of(readOnly)),
        accessibilityCompartment.reconfigure(EditorView.contentAttributes.of(
          this._contentAttributes(this._accessibility, readOnly)
        ))
      ]
    })
  }

  setAccessibility (accessibility: { label?: string, description?: string }) {
    if (!this._view || !this._accessibilityCompartment) return
    this._accessibility = accessibility
    this._view.dispatch({
      effects: this._accessibilityCompartment.reconfigure(EditorView.contentAttributes.of({
        ...this._contentAttributes(accessibility, this._view.state.readOnly)
      }))
    })
  }

  focusEditor () {
    this._view?.focus()
  }

  private _contentAttributes (
    accessibility: { label?: string, description?: string },
    readOnly: boolean
  ): Record<string, string> {
    const keyboardDescription = !readOnly
      ? 'Press Escape, then Tab to move focus out of the editor.'
      : undefined
    const description = [accessibility.description, keyboardDescription]
      .filter(Boolean)
      .join(' ')
    return {
      ...(accessibility.label ? { 'aria-label': accessibility.label } : {}),
      ...(description ? { 'aria-description': description } : {}),
      ...(readOnly ? { 'aria-readonly': 'true' } : {}),
      ...(readOnly ? { tabindex: '0' } : {})
    }
  }

  async setLanguage (contentType: string) {
    if (!this._view) return
    const languageCompartment = this._languageCompartment
    if (!languageCompartment) return

    const languageGeneration = ++this._languageGeneration
    const extension = await this._getLanguageExtension(contentType)
    if (languageGeneration !== this._languageGeneration || !this._view) return
    this._view.dispatch({
      effects: languageCompartment.reconfigure(extension)
    })
  }

  private async _getLanguageExtension (contentType: string) {
    switch (contentType) {
      case 'text/turtle':
      case 'text/n3':
        return StreamLanguage.define(turtle)

      case 'application/sparql-update':
      case 'application/sparql-query':
        return StreamLanguage.define(sparql)

      case 'application/nquads':
      case 'application/n-quads':
      case 'application/n-triples':
        return StreamLanguage.define(ntriples)

      case 'application/json':
      case 'application/ld+json':
        return json()

      case 'text/html':
      case 'application/xhtml+xml':
        return html()

      case 'text/markdown':
      case 'text/x-markdown':
      case 'text/md':
        return markdown()

      case 'application/rdf+xml':
      case 'application/xml':
        return xml()

      case 'text/css':
        return css()

      case 'text/javascript':
      case 'application/javascript':
      case 'application/ecmascript':
        return javascript()

      default:
        return []
    }
  }
}
