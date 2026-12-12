import { DialogComponent } from '../../lib/components';
export default class DeleteResourceDialog extends DialogComponent<boolean> {
    static styles: import('lit').CSSResult;
    accessor resourceName: string;
    accessor isContainer: boolean;
    accessor onConfirm: (() => Promise<void>) | undefined;
    accessor isPending: boolean;
    accessor errorMessage: string;
    private closing;
    private restoreFocus;
    private readonly opener;
    constructor();
    private handleFocusIn;
    private closeDialog;
    private markFocusForRestoration;
    private cancel;
    private confirm;
    private clearError;
    private get message();
    protected firstUpdated(): Promise<void>;
    disconnectedCallback(): void;
    private handleKeyDown;
    protected render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=DeleteResourceDialog.d.ts.map