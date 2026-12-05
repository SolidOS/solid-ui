import { WebComponent } from '../../lib/components';
import { AccessRole, ContainerAccessScope } from 'solid-logic';
import { GeneralAccessEntry } from './types';
export default class AccessControlGeneralAccess extends WebComponent {
    static styles: import('lit').CSSResult;
    accessor subjectUri: string | undefined;
    accessor authenticatedAccessRoleValue: AccessRole;
    accessor publicAccessRoleValue: AccessRole;
    accessor disabled: boolean;
    accessor showContainerScope: boolean;
    accessor advancedSharingOpen: boolean;
    accessor layout: 'desktop' | 'mobile';
    accessor authenticatedAccessScope: ContainerAccessScope;
    accessor publicAccessScope: ContainerAccessScope;
    accessor authenticatedAccessEntries: GeneralAccessEntry[];
    accessor publicAccessEntries: GeneralAccessEntry[];
    private accessor informationMessage;
    private accessor informationTriggerId;
    private informationAnchor;
    private accessor informationDialog;
    private onAuthenticatedRoleChange;
    private onPublicRoleChange;
    private dispatchGeneralRoleChange;
    private dispatchRoleChange;
    private onCopyLinkClick;
    private renderAuthenticatedRoleOptions;
    private renderPublicRoleOptions;
    private renderAuthenticatedModeSelector;
    private renderPublicModeSelector;
    private renderGeneralAccessIcon;
    private onScopeChange;
    private renderScopeSelector;
    private showInformation;
    private closeInformation;
    private renderGeneralShareRow;
    protected render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=AccessControlGeneralAccess.d.ts.map