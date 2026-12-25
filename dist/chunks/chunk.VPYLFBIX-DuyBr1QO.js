import { i as e, l as a, p as t, s as o, u as i } from "./components-CDI_-Q0w.js";
import { t as n } from "./query-vH8svLrb.js";
// node_modules/@lit/reactive-element/decorators/custom-element.js
var r = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, 
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js
s = class extends Event {
	constructor() {
		super("wa-reposition", {
			bubbles: !0,
			cancelable: !1,
			composed: !0
		});
	}
}, 
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js
c = t`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`, 
// node_modules/@shoelace-style/localize/dist/index.js
l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = "ltr", p = "en", m = typeof MutationObserver < "u" && typeof document < "u" && document.documentElement !== void 0;
if (m) {
	let e = new MutationObserver(g);
	f = document.documentElement.dir || "ltr", p = document.documentElement.lang || navigator.language, e.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["dir", "lang"]
	});
}
function h(...e) {
	e.map((e) => {
		let t = e.$code.toLowerCase();
		u.has(t) ? u.set(t, Object.assign(Object.assign({}, u.get(t)), e)) : u.set(t, e), d ||= e;
	}), g();
}
function g() {
	m && (f = document.documentElement.dir || "ltr", p = document.documentElement.lang || navigator.language), [...l.keys()].map((e) => {
		typeof e.requestUpdate == "function" && e.requestUpdate();
	});
}
var _ = class {
	constructor(e) {
		this.host = e, this.host.addController(this);
	}
	hostConnected() {
		l.add(this.host);
	}
	hostDisconnected() {
		l.delete(this.host);
	}
	dir() {
		return `${this.host.dir || f}`.toLowerCase();
	}
	lang() {
		let e = `${this.host.lang || p}`.toLowerCase().replace(/_/g, "-");
		try {
			return new Intl.Locale(e), e;
		} catch {
			return d ? d.$code.toLowerCase() : "en";
		}
	}
	getTranslationData(e) {
		let t;
		try {
			t = new Intl.Locale(e.replace(/_/g, "-"));
		} catch {
			return {
				locale: void 0,
				language: "",
				region: "",
				primary: void 0,
				secondary: void 0
			};
		}
		let n = t.language.toLowerCase(), r = t.region?.toLowerCase() ?? "", i = u.get(`${n}-${r}`), a = u.get(n);
		return {
			locale: t,
			language: n,
			region: r,
			primary: i,
			secondary: a
		};
	}
	exists(e, t) {
		let { primary: n, secondary: r } = this.getTranslationData(t.lang ?? this.lang());
		return t = Object.assign({ includeFallback: !1 }, t), !!(n && n[e] || r && r[e] || t.includeFallback && d && d[e]);
	}
	term(e, ...t) {
		let { primary: n, secondary: r } = this.getTranslationData(this.lang()), i;
		if (n && n[e]) i = n[e];
		else if (r && r[e]) i = r[e];
		else if (d && d[e]) i = d[e];
		else return console.error(`No translation found for: ${String(e)}`), String(e);
		return typeof i == "function" ? i(...t) : i;
	}
	date(e, t) {
		return e = new Date(e), new Intl.DateTimeFormat(this.lang(), t).format(e);
	}
	number(e, t) {
		return e = Number(e), isNaN(e) ? "" : new Intl.NumberFormat(this.lang(), t).format(e);
	}
	relativeTime(e, t, n) {
		return new Intl.RelativeTimeFormat(this.lang(), n).format(e, t);
	}
}, 
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.6A2QCYWV.js
v = {
	$code: "en",
	$name: "English",
	$dir: "ltr",
	alignCenter: "Align center",
	alignEnd: "Align end",
	alignJustify: "Justify",
	alignment: "Alignment",
	alignStart: "Align start",
	allTagsRemoved: "All tags removed",
	alternativeText: "Alternative text",
	am: "AM",
	apply: "Apply",
	autosizeColumn: "Autosize column",
	blockquote: "Blockquote",
	bold: "Bold",
	bulletList: "Bulleted list",
	caption: "Caption",
	captions: "Captions",
	carousel: "Carousel",
	cell: "Cell",
	chooseDate: "Choose date",
	chooseDecade: "Choose decade",
	chooseMonth: "Choose month",
	chooseTime: "Choose time",
	chooseYear: "Choose year",
	clearEntry: "Clear entry",
	clearFilter: "Clear filter",
	clearFormatting: "Clear formatting",
	clearSort: "Clear sort",
	close: "Close",
	closeCalendar: "Close calendar",
	closeTimeInput: "Close time picker",
	code: "Code",
	codeBlock: "Code block",
	collapseRow: "Collapse row",
	colorBlue: "Blue",
	colorGray: "Gray",
	colorGreen: "Green",
	colorOrange: "Orange",
	colorPink: "Pink",
	colorPurple: "Purple",
	colorRed: "Red",
	colorYellow: "Yellow",
	column: "Column",
	columnMenu: "Column options",
	columnMovedToPosition: (e, t, n) => `${e} moved to position ${t} of ${n}`,
	columns: "Columns",
	compactPageXOfY: (e, t) => `${e} of ${t}`,
	completed: "Completed",
	copied: "Copied",
	copy: "Copy",
	createOption: (e) => `Create "${e}"`,
	currentlyPlaying: "currently playing",
	currentValue: "Current value",
	date: "Date",
	datePickerKeyboardHelp: "Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",
	day: "Day",
	dayPeriod: "AM/PM",
	decrement: "Decrement",
	deleteColumn: "Delete column",
	deleteRow: "Delete row",
	deleteTable: "Delete table",
	deselectAllRows: "Deselect all rows",
	disabled: "Disabled",
	dropFileHere: "Drop file here or click to browse",
	dropFilesHere: "Drop files here or click to browse",
	editEmbed: "Edit embed",
	editImage: "Edit image",
	editLink: "Edit link",
	embed: "Embed",
	embedPlaceholder: "Paste a URL or embed code",
	embedRemoved: "Embed removed",
	embedUrl: "Embed URL",
	empty: "Empty",
	endDate: "End date",
	enterAtLeastNumCharacters: (e) => `Enter at least ${e} characters`,
	enterFullscreen: "Enter fullscreen",
	enterUpToNumCharacters: (e) => `Enter up to ${e} characters`,
	error: "Error",
	exitFullscreen: "Exit fullscreen",
	expandRow: "Expand row",
	filterByColumn: (e) => `Filter by ${e}`,
	filterFrom: "From",
	filterMax: "Max",
	filterMin: "Min",
	filterTo: "To",
	firstPage: "First page",
	formatMenu: "More formatting",
	formatting: "Formatting",
	goToSlide: (e, t) => `Go to slide ${e} of ${t}`,
	heading: "Heading",
	headingLevel: (e) => `Heading ${e}`,
	hideColumn: "Hide column",
	hidePassword: "Hide password",
	highlight: "Highlight",
	highlightColor: "Highlight color",
	horizontalRule: "Horizontal rule",
	hour: "Hour",
	image: "Image",
	imageRemoved: "Image removed",
	imageUrl: "Image URL",
	incompleteDate: "Enter a valid date.",
	increment: "Increment",
	indent: "Indent",
	inlineWithText: "In line with text",
	insertColumnAfter: "Insert column after",
	insertColumnBefore: "Insert column before",
	insertEmbed: "Insert embed",
	insertImage: "Insert image",
	insertLink: "Insert link",
	insertRowAbove: "Insert row above",
	insertRowBelow: "Insert row below",
	insertTable: "Insert table",
	insertTableOfSize: (e, t) => `Insert ${e} by ${t} table`,
	italic: "Italic",
	jumpBackwardX: (e) => `Jump back ${e} pages`,
	jumpForwardX: (e) => `Jump forward ${e} pages`,
	keyAlt: "Alt",
	keyCtrl: "Ctrl",
	keyShift: "Shift",
	lastPage: "Last page",
	lightbox: "Lightbox",
	link: "Link",
	linkRemoved: "Link removed",
	linkUrl: "Link URL",
	lists: "Lists",
	loading: "Loading",
	locked: "Locked",
	mediaLoadError: "Unable to load media",
	mergeCells: "Merge cells",
	minute: "Minute",
	month: "Month",
	moreOptions: "More Options",
	moveColumnAfter: "Move column after",
	moveColumnBefore: "Move column before",
	moveRowDown: "Move row down",
	moveRowUp: "Move row up",
	mute: "Mute",
	nextDecade: "Next decade",
	nextMonth: "Next month",
	nextPage: "Next page",
	nextSlide: "Next slide",
	nextVideo: "Next Video",
	nextYear: "Next year",
	noColor: "No color",
	noData: "No data",
	noOptions: "No options",
	noResults: "No matching results",
	noSuggestions: "No suggestions",
	notCompleted: "Not completed",
	now: "Now",
	numCharacters: (e) => e === 1 ? "1 character" : `${e} characters`,
	numCharactersRemaining: (e) => e === 1 ? "1 character remaining" : `${e} characters remaining`,
	numOptionsAvailable: (e) => e === 0 ? "No options available" : e === 1 ? "1 option available" : `${e} options available`,
	numOptionsSelected: (e) => e === 0 ? "No options selected" : e === 1 ? "1 option selected" : `${e} options selected`,
	numRowsCopied: (e) => e === 1 ? "1 row copied" : `${e} rows copied`,
	numRowsSelected: (e) => e === 1 ? "1 row selected" : `${e} rows selected`,
	openInNewTab: "Open in new tab",
	openLink: "Open link",
	optionPosition: (e, t, n) => `${e}, ${t} of ${n}`,
	optionsLoadError: "Options could not be loaded",
	orderedList: "Numbered list",
	outdent: "Outdent",
	pageXOfY: (e, t) => `Page ${e} of ${t}`,
	pagination: "Pagination",
	paragraph: "Paragraph",
	pasteAsPlainText: "Paste as plain text",
	pause: "Pause",
	pauseAnimation: "Pause animation",
	pictureInPicture: "Picture in picture",
	pinLeft: "Pin left",
	pinRight: "Pin right",
	play: "Play",
	playAnimation: "Play animation",
	playbackSpeed: "Playback speed",
	playlist: "Playlist",
	pm: "PM",
	previousDecade: "Previous decade",
	previousMonth: "Previous month",
	previousPage: "Previous page",
	previousSlide: "Previous slide",
	previousVideo: "Previous video",
	previousYear: "Previous year",
	progress: "Progress",
	rangeTooLong: (e) => e === 1 ? "Select a range no longer than 1 day" : `Select a range no longer than ${e} days`,
	rangeTooShort: (e) => e === 1 ? "Select a range at least 1 day long" : `Select a range at least ${e} days long`,
	readonly: "Read-only",
	redo: "Redo",
	remove: "Remove",
	removeLink: "Remove link",
	resetColumns: "Reset columns",
	resetColumnWidths: "Reset column widths",
	resize: "Resize",
	resizeColumn: "Resize column",
	row: "Row",
	rowsAndColumns: (e, t) => `${e} rows, ${t} columns`,
	rowsPerPage: "Rows per page",
	scrollableRegion: "Scrollable region",
	scrollToEnd: "Scroll to end",
	scrollToStart: "Scroll to start",
	search: "Search",
	second: "Second",
	seek: "Seek",
	seekProgress: (e, t) => `${e} of ${t}`,
	selectAColorFromTheScreen: "Select a color from the screen",
	selectAllRows: "Select all rows",
	selectCell: "Select cell",
	selectColumn: "Select column",
	selected: "Selected",
	selectedDateLabel: (e) => `Selected: ${e}`,
	selectedRangeLabel: (e) => `Selected range: ${e}`,
	selectGroup: "Select group",
	selectionCleared: "Selection cleared",
	selectRow: "Select row",
	selectTable: "Select table",
	showingNofMRows: (e, t) => `Showing ${e} of ${t} rows`,
	showingXtoYofZ: (e, t, n) => `${e}–${t} of ${n}`,
	showPassword: "Show password",
	slideNum: (e) => `Slide ${e}`,
	sortAscending: "Sort ascending",
	sortColumn: "Sort column",
	sortDescending: "Sort descending",
	splitCell: "Split cell",
	startDate: "Start date",
	steps: "Steps",
	stepXOfY: (e, t) => `Step ${e} of ${t}`,
	strikethrough: "Strikethrough",
	subscript: "Subscript",
	suggestions: "Suggestions",
	suggestionsAvailable: (e) => e === 1 ? "1 suggestion available" : `${e} suggestions available`,
	suggestionsLoadError: "Suggestions could not be loaded",
	superscript: "Superscript",
	tableInserted: "Table inserted",
	tableOptions: "Table options",
	tableSize: "Table size",
	tagAdded: (e) => `${e} added`,
	tagAlreadyAdded: (e) => `${e} is already added`,
	tagInputKeyboardHelp: "Press Backspace or Delete to remove this tag.",
	tagRemoved: (e) => `${e} removed`,
	textColor: "Text color",
	textStyle: "Text style",
	time: "Time",
	timeInputKeyboardHelp: "Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",
	title: "Title",
	today: "Today",
	toggleColorFormat: "Toggle color format",
	toggleHeaderColumn: "Header column",
	toggleHeaderRow: "Header row",
	tooFewTags: (e) => e === 1 ? "Add at least 1 tag" : `Add at least ${e} tags`,
	tooManyTags: (e) => e === 1 ? "Add no more than 1 tag" : `Add no more than ${e} tags`,
	underline: "Underline",
	undo: "Undo",
	unmute: "Unmute",
	unpin: "Unpin",
	unpinColumn: "Unpin column",
	url: "URL",
	videoPlayer: "Video player",
	volume: "Volume",
	wrapTextEnd: "Image at end, text wraps",
	wrapTextStart: "Image at start, text wraps",
	year: "Year",
	zoomIn: "Zoom in",
	zoomOut: "Zoom out"
};
h(v);
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.I44XFDAB.js
var y = class extends _ {
	lang() {
		return this.host.didSSR && !this.host.hasUpdated ? this.host.lang || "en" : super.lang();
	}
};
h(v);
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js
var b = Object.defineProperty, x = Object.getOwnPropertyDescriptor, S = (e) => {
	throw TypeError(e);
}, C = (e, t, n, r) => {
	for (var i = r > 1 ? void 0 : r ? x(t, n) : t, a = e.length - 1, o; a >= 0; a--) (o = e[a]) && (i = (r ? o(t, n, i) : o(i)) || i);
	return r && i && b(t, n, i), i;
}, w = (e, t, n) => t.has(e) || S("Cannot " + n), 
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js
T = t`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`, E = /;\s+$/;
function D(e) {
	let { property: t, value: n, element: r } = e;
	if (n) {
		let e = r.getAttribute("style") || "";
		e && (e.match(E) || (e += ";"), e += " ");
		let i = `${t}: ${n}`;
		return e.includes(i) ? void 0 : `${e}${i};`;
	}
	return null;
}
var O, k = class extends o {
	constructor() {
		super(), ((e, t, n) => t.has(e) ? S("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n))(this, O, !1), this.initialReflectedProperties = /* @__PURE__ */ new Map(), this.didSSR = !!this.shadowRoot, this.customStates = {
			set: (e, t) => {
				if (this.internals?.states) try {
					t ? this.internals.states.add(e) : this.internals.states.delete(e);
				} catch (e) {
					if (String(e).includes("must start with '--'")) console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");
					else throw e;
				}
			},
			has: (e) => {
				if (!this.internals?.states) return !1;
				try {
					return this.internals.states.has(e);
				} catch {
					return !1;
				}
			}
		};
		try {
			this.internals = this.attachInternals();
		} catch {
			console.error("Element internals are not supported in your browser. Consider using a polyfill");
		}
		this.customStates.set("wa-defined", !0);
		let e = this.constructor;
		for (let [t, n] of e.elementProperties) n.default === "inherit" && n.initial !== void 0 && typeof t == "string" && this.customStates.set(`initial-${t}-${n.initial}`, !0);
	}
	static get styles() {
		return [T, ...Array.isArray(this.css) ? this.css : this.css ? [this.css] : []];
	}
	connectedCallback() {
		super.connectedCallback(), this.didSSR || this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-", "")} `)), this.didSSR && this.updateComplete.then(() => {
			this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-", "")} `));
		});
	}
	attributeChangedCallback(e, t, n) {
		((e, t, n) => (w(e, t, "read from private field"), t.get(e)))(this, O) || (this.constructor.elementProperties.forEach((e, t) => {
			e.reflect && this[t] != null && this.initialReflectedProperties.set(t, this[t]);
		}), ((e, t, n, r) => (w(e, t, "write to private field"), t.set(e, n), n))(this, O, !0)), super.attributeChangedCallback(e, t, n);
	}
	willUpdate(e) {
		super.willUpdate(e), this.initialReflectedProperties.forEach((t, n) => {
			e.has(n) && this[n] == null && (this[n] = t);
		});
	}
	firstUpdated(e) {
		super.firstUpdated(e), this.didSSR && this.shadowRoot?.querySelectorAll("slot").forEach((e) => {
			e.dispatchEvent(new Event("slotchange", {
				bubbles: !0,
				composed: !1,
				cancelable: !1
			}));
		});
	}
	update(e) {
		try {
			super.update(e);
		} catch (e) {
			if (this.didSSR && !this.hasUpdated) {
				let t = new Event("lit-hydration-error", {
					bubbles: !0,
					composed: !0,
					cancelable: !1
				});
				t.error = e, this.dispatchEvent(t);
			}
			throw e;
		}
	}
	setStyle(e, t) {
		if (this.style) this.style[e] = t;
		else {
			let n = D({
				property: e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`),
				value: t,
				element: this
			});
			n && this.setAttribute("style", n);
		}
	}
	setStyleProperty(e, t) {
		if (this.style) this.style.setProperty(e, t);
		else {
			let n = D({
				property: e,
				value: t,
				element: this
			});
			n && this.setAttribute("style", n);
		}
	}
	relayNativeEvent(e, t) {
		e.stopImmediatePropagation(), this.dispatchEvent(new e.constructor(e.type, {
			...e,
			...t
		}));
	}
};
O = /* @__PURE__ */ new WeakMap(), C([e()], k.prototype, "dir", 2), C([e()], k.prototype, "lang", 2), C([e({
	type: Boolean,
	reflect: !0,
	attribute: "did-ssr"
})], k.prototype, "didSSR", 2);
// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var A = Math.min, j = Math.max, ee = Math.round, te = Math.floor, M = (e) => ({
	x: e,
	y: e
}), ne = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function re(e, t, n) {
	return j(e, A(t, n));
}
function N(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function P(e) {
	return e.split("-")[0];
}
function F(e) {
	return e.split("-")[1];
}
function ie(e) {
	return e === "x" ? "y" : "x";
}
function ae(e) {
	return e === "y" ? "height" : "width";
}
function I(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function oe(e) {
	return ie(I(e));
}
function se(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function L(e) {
	let t = P(e);
	return ne[t] + e.slice(t.length);
}
function ce(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function R(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function le(e, t, n) {
	let { reference: r, floating: i } = e, a = I(t), o = oe(t), s = ae(a), c = ae(o), l = P(t), u = F(t), d = r[c] / 2 - i[c] / 2;
	return {
		[a]: l === "top" || l === "left" ? r[a] - i[s] : r[a] + r[s],
		[o]: r[o] + r[c] / 2 - i[c] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
	};
}
async function ue(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = N(t, e), p = ce(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = R(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = R(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g), y = g.width ? v.width / g.width : 0, b = g.height ? v.height / g.height : 0, x = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: y || b || 1,
		y: b || y || 1
	};
	return {
		top: (h.top - v.top + p.top) / x.y,
		bottom: (v.bottom - h.bottom + p.bottom) / x.y,
		left: (h.left - v.left + p.left) / x.x,
		right: (v.right - h.right + p.right) / x.x
	};
}
var de = 50, et = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: ue
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = le(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < de && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = le(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, tt = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { placement: n, rects: r, platform: i, elements: a, middlewareData: o } = t, { element: s, padding: c = 0 } = N(e, t) || {};
		if (s == null) return {};
		let l = ce(c), u = oe(n), d = ae(u), f = await i.getDimensions(s), p = u === "y", m = p ? "top" : "left", h = p ? "bottom" : "right", g = p ? "clientHeight" : "clientWidth", _ = r.reference[d] + r.reference[u] - t[u] - r.floating[d], v = t[u] - r.reference[u], y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s)), b = y ? y[g] : 0;
		b && await (i.isElement == null ? void 0 : i.isElement(y)) || (b = a.floating[g] || r.floating[d]);
		let x = _ / 2 - v / 2, S = b / 2 - f[d] / 2 - 1, C = A(l[m], S), w = A(l[h], S), T = b - f[d] - w, E = b / 2 - f[d] / 2 + x, D = re(C, E, T), O = !o.arrow && F(n) != null && E !== D && r.reference[d] / 2 - (E < C ? C : w) - f[d] / 2 < 0, k = O ? E < C ? E - C : E - T : 0;
		return {
			[u]: t[u] + k,
			data: {
				[u]: D,
				centerOffset: E - D - k,
				...O && { alignmentOffset: k }
			},
			reset: O
		};
	}
}), nt = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = N(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = P(a), y = I(c), b = P(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [L(c)] : (n = c, r = L(n), [
				se(n),
				r,
				se(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = F(e), a = function(e, t, n) {
					return I(e) === "y" ? t === !!n ? ["right", "left"] : ["left", "right"] : t ? ["top", "bottom"] : ["bottom", "top"];
				}(e, n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(se)))), a;
			}(c, g, h, x));
			let w = [c, ...S], T = await l.detectOverflow(t, _), E = [], D = o.flip?.overflows || [];
			if (d && E.push(T[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = F(e), i = oe(e), a = ae(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = L(o)), [o, L(o)];
				}(a, s, x);
				E.push(T[e[0]], T[e[1]]);
			}
			if (D = [...D, {
				placement: a,
				overflows: E
			}], !E.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === I(t) || D.every((e) => I(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: D
					},
					reset: { placement: t }
				};
				let n = D.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (n || (m === "bestFit" ? n = D.filter((e) => {
					let t = I(e.placement);
					return !C || t === y || t === "y";
				}).map((e) => [e.placement, e.overflows.reduce((e, t) => e + (t > 0 ? t : 0), 0)]).sort((e, t) => e[1] - t[1])[0]?.[0] : m === "initialPlacement" && (n = c)), a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, rt = /*#__PURE__*/ new Set(["left", "top"]);
async function it(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = P(n), s = F(n), c = I(n) === "y", l = rt.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = N(t, e), f, p = 0, m;
	return typeof d == "number" ? f = d : (f = d.mainAxis || 0, p = d.crossAxis || 0, m = d.alignmentAxis), s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var at = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await it(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, ot = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = N(e, t), u = await a.detectOverflow(t, l), d = I(i), f = ie(d), p = t[f], m = t[d], h = (e, t) => re(t + u[e === "y" ? "top" : "left"], t, t - u[e === "y" ? "bottom" : "right"]);
			o && (p = h(f, p)), s && (m = h(d, m));
			let g = c.fn({
				...t,
				[f]: p,
				[d]: m
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[f]: o,
						[d]: s
					}
				}
			};
		}
	};
}, st = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = N(e, t), c = await i.detectOverflow(t, s), l = P(n), u = F(n), d = I(n) === "y", { width: f, height: p } = r.floating, m, h;
			d ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = A(p - c[m], g), y = A(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * j(c.left, c.right) : S = p - 2 * j(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function ct() {
	return typeof window < "u";
}
function z(e) {
	return lt(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function B(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function V(e) {
	return ((lt(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function lt(e) {
	return ct() ? e instanceof Node || e instanceof B(e).Node : !1;
}
function H(e) {
	return ct() ? e instanceof Element || e instanceof B(e).Element : !1;
}
function U(e) {
	return ct() ? e instanceof HTMLElement || e instanceof B(e).HTMLElement : !1;
}
function ut(e) {
	return !ct() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof B(e).ShadowRoot;
}
function dt(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = J(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function en(e) {
	return /^(table|td|th)$/.test(z(e));
}
var tn = [":popover-open", ":modal"];
function W(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < tn.length;) try {
		if (e.matches(tn[t])) return !0;
		t++;
	} catch {
		tn.splice(t, 1);
	}
	return !1;
}
var nn = /transform|translate|scale|rotate|perspective|filter/, rn = /paint|layout|strict|content/, G = (e) => !!e && e !== "none", an;
function K(e) {
	let t = H(e) ? J(e) : e;
	return G(t.transform) || G(t.translate) || G(t.scale) || G(t.rotate) || G(t.perspective) || !on() && (G(t.backdropFilter) || G(t.filter)) || nn.test(t.willChange || "") || rn.test(t.contain || "");
}
function on() {
	return an ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function q(e) {
	return /^(html|body|#document)$/.test(z(e));
}
function J(e) {
	return B(e).getComputedStyle(e);
}
function sn(e) {
	return H(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Y(e) {
	if (z(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ut(e) && e.host || V(e);
	return ut(t) ? t.host : t;
}
function cn(e) {
	let t = Y(e);
	return q(t) ? (e.ownerDocument || e).body || V(e) : U(t) && dt(t) ? t : cn(t);
}
function X(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = cn(e), i = r === e.ownerDocument?.body || r === V(e), a = B(r);
	if (i) {
		let e = ln(a);
		return t.concat(a, a.visualViewport || [], r && dt(r) ? r : [], e && n ? X(e) : []);
	}
	return t.concat(r, X(r, [], n));
}
function ln(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function un(e) {
	let t = J(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = U(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = ee(n) !== a || ee(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function dn(e) {
	return H(e) ? e : e.contextElement;
}
function Z(e) {
	let t = dn(e);
	if (!U(t)) return M(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = un(t), o = (a ? ee(n.width) : n.width) / r, s = (a ? ee(n.height) : n.height) / i;
	return {
		x: o && Number.isFinite(o) ? o : 1,
		y: s && Number.isFinite(s) ? s : 1
	};
}
var er = /*#__PURE__*/ M(0);
function tr(e) {
	let t = B(e);
	return !on() || !t.visualViewport ? er : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Q(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = dn(e), o = t && (!r || H(r)) ? Z(r || e) : M(1), s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === B(e);
	}(a, n, r) ? tr(a) : M(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = B(a), t = H(r) ? B(r) : r, n = e, i = ln(n);
		for (; i && t !== n;) {
			let e = Z(i), t = i.getBoundingClientRect(), r = J(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = B(i), i = ln(n);
		}
	}
	return R({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function nr(e) {
	return e.currentCSSZoom || 1;
}
function rr(e, t) {
	return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ir(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - rr(e, n),
		y: n.top + t.scrollTop
	};
}
function ar(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = function(e, t, n) {
		n === void 0 && (n = "viewport");
		let r = n === "layoutViewport", i = B(e), a = V(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
		if (o) {
			let e = !on() || t === "fixed";
			r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
		}
		let d = rr(a, a.getBoundingClientRect()), f = i.document.compatMode === "BackCompat" ? s - a.clientWidth : a.clientWidth - a.offsetWidth * nr(a);
		if (d <= 0 && f > 0 && f / nr(a.ownerDocument.body || a) <= 25) {
			let e = J(a).scrollbarGutter;
			e && e !== "auto" && (s -= f);
		}
		return {
			width: s,
			height: c,
			x: l,
			y: u
		};
	}(e, n, t);
	else if (t === "document") r = function(e) {
		let t = sn(e), n = e.ownerDocument.body || e, r = j(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = j(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + rr(e), o = -t.scrollTop;
		return J(n).direction === "rtl" && (a += j(e.clientWidth, n.clientWidth) - r), {
			width: r,
			height: i,
			x: a,
			y: o
		};
	}(V(e));
	else if (H(t)) r = function(e, t) {
		let n = Q(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Z(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = tr(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return R(r);
}
function or(e) {
	return J(e).position === "static";
}
function sr(e, t) {
	if (!U(e) || J(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return V(e) === n && (n = n.ownerDocument.body), n;
}
function cr(e, t) {
	let n = B(e);
	if (W(e)) return n;
	if (!U(e)) {
		let t = Y(e);
		for (; t && !q(t);) {
			if (H(t) && !or(t)) return t;
			t = Y(t);
		}
		return n;
	}
	let r = sr(e, t);
	for (; r && en(r) && or(r);) r = sr(r, t);
	return r && q(r) && or(r) && !K(r) ? n : r || function(e) {
		let t = Y(e);
		for (; U(t) && !q(t);) {
			if (K(t)) return t;
			if (W(t)) return null;
			t = Y(t);
		}
		return null;
	}(e) || n;
}
var lr = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = V(r);
		if (r === o) return n;
		let s = {
			scrollLeft: 0,
			scrollTop: 0
		}, c = M(1), l = 0, u = 0, d = U(r);
		if ((d || !a) && ((z(r) !== "body" || dt(o)) && (s = sn(r)), d)) {
			let e = Q(r);
			c = Z(r), l = e.x + r.clientLeft * c.x, u = e.y + r.clientTop * c.y;
		}
		let f = !d && !a ? ir(o, s) : M(0);
		return !H(r) && t && (c = M(nr(t.floating))), {
			width: n.width * c.x,
			height: n.height * c.y,
			x: n.x * c.x - s.scrollLeft * (d ? c.x : 1) + l + f.x,
			y: n.y * c.y - s.scrollTop * (d ? c.y : 1) + u + f.y
		};
	},
	getDocumentElement: V,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? W(t) ? [] : function(e, t) {
			let n = t.get(e);
			if (n) return n;
			let r = X(e, [], !1).filter((e) => H(e) && !q(e)), i = null, a = J(e).position === "fixed", o = a ? Y(e) : e;
			for (; H(o) && !q(o);) {
				let e = J(o), t = K(o), n = i ? i.position : a ? "fixed" : "";
				if (!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, W(o)) {
					let e = X(o, [], !1);
					r = r.filter((t) => !e.includes(t));
					break;
				}
				o = Y(o);
			}
			return t.set(e, r), r;
		}(t, this._c) : [].concat(n), r], o = ar(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = ar(t, a[e], i);
			s = j(n.top, s), c = A(n.right, c), l = A(n.bottom, l), u = j(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: cr,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || cr, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: function(e, t, n, r) {
				let i = U(t), a = V(t), o = n === "fixed", s = Q(e, !0, o, t), c = {
					scrollLeft: 0,
					scrollTop: 0
				}, l = 0, u = 0;
				if ((i || !o) && ((z(t) !== "body" || dt(a)) && (c = sn(t)), i)) {
					let e = Q(t, !0, o, t);
					l = e.x + t.clientLeft, u = e.y + t.clientTop;
				}
				i || (l = rr(a));
				let d = !i && !o ? ir(a, c) : M(0), f = H(t) ? 1 : nr(r);
				return {
					x: (s.left + c.scrollLeft - l - d.x) / f,
					y: (s.top + c.scrollTop - u - d.y) / f,
					width: s.width / f,
					height: s.height / f
				};
			}(e.reference, await t(e.floating), e.strategy, e.floating),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = un(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: Z,
	isElement: H,
	isRTL: function(e) {
		return J(e).direction === "rtl";
	}
};
function ur(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function dr(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = dn(e), u = i || a ? [...l ? X(l) : [], ...t ? X(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? function(e, t, n) {
		let r = null, i, a = V(e);
		function o() {
			var e;
			clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
		}
		function s(n, c) {
			n === void 0 && (n = !1), c === void 0 && (c = 1), o();
			let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
			if (n || t(), !f || !p) return;
			let m = te(d), h = te(a.clientWidth - (u + f)), g = te(a.clientHeight - (d + p)), _ = te(u), v = {
				rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
				threshold: re(0, c, 1) || 1
			}, y = !0;
			function b(t) {
				let n = t[0].intersectionRatio;
				if (!ur(l, e.getBoundingClientRect())) return s();
				if (n !== c) {
					if (!y) return s();
					n ? s(!1, n) : i = setTimeout(() => {
						s(!1, 1e-7);
					}, 1e3);
				}
				y = !1;
			}
			try {
				r = new IntersectionObserver(b, {
					...v,
					root: a.ownerDocument
				});
			} catch {
				r = new IntersectionObserver(b, v);
			}
			r.observe(e);
		}
		let c = B(e), l = () => s(n);
		return c.addEventListener("resize", l), s(!0), () => {
			c.removeEventListener("resize", l), o();
		};
	}(l, n, a) : null, f = -1, p = null, m = -1, h = -1, g = !1;
	o && (p = new ResizeObserver((e) => {
		let r = !1, i = !1;
		e.forEach((e) => {
			let { target: n, contentRect: a } = e;
			if (n !== t) {
				r = !0, i = !0;
				return;
			}
			g && (g = !1, r = !0);
			let { width: o, height: s } = a;
			(o !== m || s !== h) && (r = !0), m = o, h = s;
		}), r && (p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		}), g = i), n());
	}), l && !c && p.observe(l), t && p.observe(t));
	let _, v = null, y = !1;
	function b() {
		let t = Q(e);
		v && !ur(v, t) && n(), v = t, y || (_ = requestAnimationFrame(b));
	}
	return c && b(), n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && (y = !0, cancelAnimationFrame(_));
	};
}
var ei = at, ti = ot, ni = nt, ri = st, ii = tt, ai = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...lr,
		...i.platform,
		_c: r
	};
	return et(e, t, {
		...i,
		platform: a
	});
};
// node_modules/composed-offset-position/dist/composed-offset-position.browser.min.mjs
function oi(e) {
	return function(e) {
		for (let t = e; t; t = si(t)) if (t instanceof Element && getComputedStyle(t).display === "none") return null;
		for (let t = si(e); t; t = si(t)) {
			if (!(t instanceof Element)) continue;
			let e = getComputedStyle(t);
			if (e.display !== "contents" && (e.position !== "static" || K(e) || t.tagName === "BODY")) return t;
		}
		return null;
	}(e);
}
function si(e) {
	return e.assignedSlot ? e.assignedSlot : e.parentNode instanceof ShadowRoot ? e.parentNode.host : e.parentNode;
}
// node_modules/lit-html/directive.js
var ci = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, li = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, 
// node_modules/lit-html/directives/class-map.js
ui = ((e) => (...t) => ({
	_$litDirective$: e,
	values: t
}))(class extends li {
	constructor(e) {
		if (super(e), e.type !== ci.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return " " + Object.keys(e).filter((t) => e[t]).join(" ") + " ";
	}
	update(e, [t]) {
		if (this.st === void 0) {
			this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter((e) => e !== "")));
			for (let e in t) t[e] && !this.nt?.has(e) && this.st.add(e);
			return this.render(t);
		}
		let n = e.element.classList;
		for (let e of this.st) e in t || (n.remove(e), this.st.delete(e));
		for (let e in t) {
			let r = !!t[e];
			r === this.st.has(e) || this.nt?.has(e) || (r ? (n.add(e), this.st.add(e)) : (n.remove(e), this.st.delete(e)));
		}
		return a;
	}
});
// node_modules/@awesome.me/webawesome/dist/chunks/chunk.VPYLFBIX.js
function di(e) {
	return typeof e == "object" && !!e && "getBoundingClientRect" in e && ("contextElement" in e ? e instanceof Element : !0);
}
var ea = !!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"), $ = class extends k {
	constructor() {
		super(...arguments), this.localize = new y(this), this.SUPPORTS_POPOVER = !1, this.active = !1, this.placement = "top", this.boundary = "viewport", this.distance = 0, this.skidding = 0, this.arrow = !1, this.arrowPlacement = "anchor", this.arrowPadding = 10, this.flip = !1, this.flipFallbackPlacements = "", this.flipFallbackStrategy = "best-fit", this.flipPadding = 0, this.shift = !1, this.shiftPadding = 0, this.autoSizePadding = 0, this.hoverBridge = !1, this.updateHoverBridge = () => {
			if (this.hoverBridge && this.anchorEl && this.popup) {
				let e = this.anchorEl.getBoundingClientRect(), t = this.popup.getBoundingClientRect(), n = this.placement.includes("top") || this.placement.includes("bottom"), r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0;
				n ? e.top < t.top ? (r = e.left, i = e.bottom, a = e.right, o = e.bottom, s = t.left, c = t.top, l = t.right, u = t.top) : (r = t.left, i = t.bottom, a = t.right, o = t.bottom, s = e.left, c = e.top, l = e.right, u = e.top) : e.left < t.left ? (r = e.right, i = e.top, a = t.left, o = t.top, s = e.right, c = e.bottom, l = t.left, u = t.bottom) : (r = t.right, i = t.top, a = e.left, o = e.top, s = t.right, c = t.bottom, l = e.left, u = e.bottom), this.style.setProperty("--hover-bridge-top-left-x", `${r}px`), this.style.setProperty("--hover-bridge-top-left-y", `${i}px`), this.style.setProperty("--hover-bridge-top-right-x", `${a}px`), this.style.setProperty("--hover-bridge-top-right-y", `${o}px`), this.style.setProperty("--hover-bridge-bottom-left-x", `${s}px`), this.style.setProperty("--hover-bridge-bottom-left-y", `${c}px`), this.style.setProperty("--hover-bridge-bottom-right-x", `${l}px`), this.style.setProperty("--hover-bridge-bottom-right-y", `${u}px`);
			}
		};
	}
	async connectedCallback() {
		super.connectedCallback(), await this.updateComplete, this.SUPPORTS_POPOVER = ea, this.start();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.stop();
	}
	async updated(e) {
		super.updated(e), e.has("active") && (this.active ? this.start() : this.stop()), e.has("anchor") && this.handleAnchorChange(), this.active && (await this.updateComplete, this.reposition());
	}
	async handleAnchorChange() {
		if (await this.stop(), this.anchor && typeof this.anchor == "string") {
			let e = this.getRootNode();
			this.anchorEl = e.getElementById(this.anchor);
		} else this.anchorEl = this.anchor instanceof Element || di(this.anchor) ? this.anchor : this.querySelector("[slot=\"anchor\"]");
		this.anchorEl instanceof HTMLSlotElement && (this.anchorEl = this.anchorEl.assignedElements({ flatten: !0 })[0]), this.anchorEl && this.start();
	}
	start() {
		if (!this.anchorEl || !this.active || !this.isConnected) return;
		this.cleanup?.(), this.cleanup = void 0, this.popup?.showPopover?.();
		let e = dr(this.anchorEl, this.popup, () => {
			this.reposition();
		});
		!this.active || !this.isConnected ? e() : this.cleanup = e;
	}
	async stop() {
		return new Promise((e) => {
			this.popup?.hidePopover?.(), this.cleanup ? (this.cleanup(), this.cleanup = void 0, this.removeAttribute("data-current-placement"), this.style.removeProperty("--auto-size-available-width"), this.style.removeProperty("--auto-size-available-height"), requestAnimationFrame(() => e())) : e();
		});
	}
	reposition() {
		if (!this.active || !this.anchorEl || !this.popup) return;
		let e = [ei({
			mainAxis: this.distance,
			crossAxis: this.skidding
		})], t;
		this.sync ? e.push(ri({ apply: ({ rects: e }) => {
			let t = this.sync === "width" || this.sync === "both", n = this.sync === "height" || this.sync === "both";
			this.popup.style.width = t ? `${e.reference.width}px` : "", this.popup.style.height = n ? `${e.reference.height}px` : "";
		} })) : (this.popup.style.width = "", this.popup.style.height = ""), this.SUPPORTS_POPOVER && !di(this.anchor) && this.boundary === "scroll" && (t = X(this.anchorEl).filter((e) => e instanceof Element)), this.flip && e.push(ni({
			boundary: this.flipBoundary || t,
			fallbackPlacements: this.flipFallbackPlacements,
			fallbackStrategy: this.flipFallbackStrategy === "best-fit" ? "bestFit" : "initialPlacement",
			padding: this.flipPadding
		})), this.shift && e.push(ti({
			boundary: this.shiftBoundary || t,
			padding: this.shiftPadding
		})), this.autoSize ? e.push(ri({
			boundary: this.autoSizeBoundary || t,
			padding: this.autoSizePadding,
			apply: ({ availableWidth: e, availableHeight: t }) => {
				this.autoSize === "vertical" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-height", `${t}px`) : this.style.removeProperty("--auto-size-available-height"), this.autoSize === "horizontal" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-width", `${e}px`) : this.style.removeProperty("--auto-size-available-width");
			}
		})) : (this.style.removeProperty("--auto-size-available-width"), this.style.removeProperty("--auto-size-available-height")), this.arrow && e.push(ii({
			element: this.arrowEl,
			padding: this.arrowPadding
		}));
		let n = this.SUPPORTS_POPOVER ? (e) => lr.getOffsetParent(e, oi) : lr.getOffsetParent;
		ai(this.anchorEl, this.popup, {
			placement: this.placement,
			middleware: e,
			strategy: this.SUPPORTS_POPOVER ? "absolute" : "fixed",
			platform: {
				...lr,
				getOffsetParent: n
			}
		}).then(({ x: e, y: t, middlewareData: n, placement: r }) => {
			let i = this.localize.dir() === "rtl", a = {
				top: "bottom",
				right: "left",
				bottom: "top",
				left: "right"
			}[r.split("-")[0]];
			if (this.setAttribute("data-current-placement", r), Object.assign(this.popup.style, {
				left: `${e}px`,
				top: `${t}px`
			}), this.arrow) {
				let e = n.arrow.x, t = n.arrow.y, r = "", o = "", s = "", c = "";
				if (this.arrowPlacement === "start") {
					let n = typeof e == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
					r = typeof t == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "", o = i ? n : "", c = i ? "" : n;
				} else if (this.arrowPlacement === "end") {
					let n = typeof e == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
					o = i ? "" : n, c = i ? n : "", s = typeof t == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
				} else this.arrowPlacement === "center" ? (c = typeof e == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "", r = typeof t == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "") : (c = typeof e == "number" ? `${e}px` : "", r = typeof t == "number" ? `${t}px` : "");
				Object.assign(this.arrowEl.style, {
					top: r,
					right: o,
					bottom: s,
					left: c,
					[a]: "calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"
				});
			}
		}), requestAnimationFrame(() => this.updateHoverBridge()), this.dispatchEvent(new s());
	}
	render() {
		return i`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${ui({
			"popup-hover-bridge": !0,
			"popup-hover-bridge-visible": this.hoverBridge && this.active
		})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${ui({
			popup: !0,
			"popup-active": this.active,
			"popup-fixed": !this.SUPPORTS_POPOVER,
			"popup-has-arrow": this.arrow
		})}
      >
        <slot></slot>
        ${this.arrow ? i`<div part="arrow" class="arrow" role="presentation"></div>` : ""}
      </div>
    `;
	}
};
$.css = c, C([n(".popup")], $.prototype, "popup", 2), C([n(".arrow")], $.prototype, "arrowEl", 2), C([e({
	attribute: !1,
	type: Boolean
})], $.prototype, "SUPPORTS_POPOVER", 2), C([e()], $.prototype, "anchor", 2), C([e({
	type: Boolean,
	reflect: !0
})], $.prototype, "active", 2), C([e({ reflect: !0 })], $.prototype, "placement", 2), C([e()], $.prototype, "boundary", 2), C([e({ type: Number })], $.prototype, "distance", 2), C([e({ type: Number })], $.prototype, "skidding", 2), C([e({ type: Boolean })], $.prototype, "arrow", 2), C([e({ attribute: "arrow-placement" })], $.prototype, "arrowPlacement", 2), C([e({
	attribute: "arrow-padding",
	type: Number
})], $.prototype, "arrowPadding", 2), C([e({ type: Boolean })], $.prototype, "flip", 2), C([e({
	attribute: "flip-fallback-placements",
	converter: {
		fromAttribute: (e) => e.split(" ").map((e) => e.trim()).filter((e) => e !== ""),
		toAttribute: (e) => e.join(" ")
	}
})], $.prototype, "flipFallbackPlacements", 2), C([e({ attribute: "flip-fallback-strategy" })], $.prototype, "flipFallbackStrategy", 2), C([e({ type: Object })], $.prototype, "flipBoundary", 2), C([e({
	attribute: "flip-padding",
	type: Number
})], $.prototype, "flipPadding", 2), C([e({ type: Boolean })], $.prototype, "shift", 2), C([e({ type: Object })], $.prototype, "shiftBoundary", 2), C([e({
	attribute: "shift-padding",
	type: Number
})], $.prototype, "shiftPadding", 2), C([e({ attribute: "auto-size" })], $.prototype, "autoSize", 2), C([e()], $.prototype, "sync", 2), C([e({ type: Object })], $.prototype, "autoSizeBoundary", 2), C([e({
	attribute: "auto-size-padding",
	type: Number
})], $.prototype, "autoSizePadding", 2), C([e({
	attribute: "hover-bridge",
	type: Boolean
})], $.prototype, "hoverBridge", 2), $ = C([r("wa-popup")], $);
export { ti as a, y as c, ei as i, r as l, ai as n, k as o, ni as r, C as s, dr as t };

//# sourceMappingURL=chunk.VPYLFBIX-DuyBr1QO.js.map