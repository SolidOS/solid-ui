import { WebComponent } from '../../lib/components';
import { PropertyValues } from 'lit';
import { AccessRole, DirectorySource } from 'solid-logic';
import { PendingAccessGrant } from './types';
export default class AccessControlAddAccess extends WebComponent {
    static styles: import('lit').CSSResult;
    accessor layout: 'desktop' | 'mobile';
    accessor principalInputValue: string;
    accessor addAccessRoleValue: AccessRole;
    accessor pendingAccessGrants: PendingAccessGrant[];
    accessor inputError: string;
    accessor disabled: boolean;
    accessor directorySources: DirectorySource[];
    accessor showAdvancedToggle: boolean;
    accessor advancedSharingOpen: boolean;
    private accessor roleCombobox;
    focusAdvancedToggle(): void;
    protected updated(changedProperties: PropertyValues<this>): void;
    private onAdvancedSharingToggle;
    private onPeopleInput;
    private onPersonSelected;
    private onRoleChange;
    protected render(): import('lit-html').TemplateResult<1>;
    private onPendingGrantRemove;
    private renderPendingAccessGrants;
}
//# sourceMappingURL=AccessControlAddAccess.d.ts.map