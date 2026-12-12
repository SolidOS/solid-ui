import { DialogComponent } from '../../lib/components';
export default class MessageDialog extends DialogComponent<boolean> {
    static styles: import('lit').CSSResult;
    accessor title: string;
    accessor message: string;
    private closing;
    private restoreFocus;
    private readonly opener;
    constructor();
    private handleFocusIn;
    private closeDialog;
    private markFocusForRestoration;
    disconnectedCallback(): void;
    protected firstUpdated(): Promise<void>;
    private handleKeyDown;
    protected render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=MessageDialog.d.ts.map