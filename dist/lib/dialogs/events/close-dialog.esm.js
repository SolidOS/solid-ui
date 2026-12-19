var e = class e extends Event {
	id;
	data;
	static eventName = "solid-ui:close-dialog";
	constructor(t, n) {
		super(e.eventName, {
			bubbles: !0,
			composed: !0
		}), this.id = t, this.data = n;
	}
};
export { e as CloseDialogEvent };

//# sourceMappingURL=close-dialog.esm.js.map