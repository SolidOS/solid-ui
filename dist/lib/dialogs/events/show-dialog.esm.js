var e = class e extends Event {
	dialog;
	static eventName = "solid-ui:show-dialog";
	constructor(t) {
		super(e.eventName, {
			bubbles: !0,
			composed: !0
		}), this.dialog = t;
	}
};
export { e as ShowDialogEvent };

//# sourceMappingURL=show-dialog.esm.js.map