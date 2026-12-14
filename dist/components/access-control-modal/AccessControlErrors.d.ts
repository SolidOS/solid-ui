import { WebComponent } from '../../lib/components';
import { AccessSaveError } from './types';
export default class AccessControlErrors extends WebComponent {
    static styles: import('lit').CSSResult;
    accessor layout: 'desktop' | 'mobile';
    accessor errors: AccessSaveError[];
    accessor successfulChangesRefreshed: boolean;
    private onClose;
    private getScopeLabel;
    private getErrorDetail;
    protected render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=AccessControlErrors.d.ts.map