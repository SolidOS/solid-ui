import { AccessControlSubjectKind, AccessMode, AccessRole, AccessSubject, Authorization, ContainerAccessScope } from 'solid-logic';
export type AccessAuthorization = Omit<Pick<Authorization, 'agent' | 'agentGroup' | 'agentClass' | 'origin' | 'mode'>, 'mode'> & {
    id?: string;
    mode: readonly AccessMode[];
} & Partial<Pick<Authorization, 'accessTo' | 'default' | 'condition'>>;
export type AccessDisplayRole = AccessRole | 'Mixed permissions';
export type TargetInputDetail = {
    value: string;
};
export type TargetSelectedDetail = {
    value: string;
    label: string;
    subjectType?: AccessControlSubjectKind;
    targetKind?: 'origin' | 'trustedApp';
};
export type RoleChangedDetail = {
    role: AccessRole;
};
export type PendingGrantRemovedDetail = {
    index: number;
};
export type TargetInputEvent = CustomEvent<TargetInputDetail>;
export type TargetSelectedEvent = CustomEvent<TargetSelectedDetail>;
export type RoleChangedEvent = CustomEvent<RoleChangedDetail>;
export type GeneralAccessVariant = 'authenticated' | 'public';
export type GeneralAccessEntry = {
    id?: string;
    scope: ContainerAccessScope;
    role: AccessDisplayRole;
    authorizations?: AccessAuthorization[];
};
export type GeneralAccessScopeChangedDetail = {
    variant: GeneralAccessVariant;
    index: number;
    scope: ContainerAccessScope;
};
export type GeneralAccessScopeChangedEvent = CustomEvent<GeneralAccessScopeChangedDetail>;
export type GeneralAccessRoleChangedDetail = {
    variant: GeneralAccessVariant;
    index: number;
    role: AccessRole;
};
export type GeneralAccessRoleChangedEvent = CustomEvent<GeneralAccessRoleChangedDetail>;
export type PendingGrantRemovedEvent = CustomEvent<PendingGrantRemovedDetail>;
export type ContainerScopeChangedDetail = {
    scope: ContainerAccessScope;
};
export type ContainerScopeChangedEvent = CustomEvent<ContainerScopeChangedDetail>;
export type AdvancedSharingChangedDetail = {
    open: boolean;
};
export type AdvancedSharingChangedEvent = CustomEvent<AdvancedSharingChangedDetail>;
export type AccessGrantScopeChangedDetail = {
    id: string;
    scope: ContainerAccessScope;
};
export type AccessGrantScopeChangedEvent = CustomEvent<AccessGrantScopeChangedDetail>;
export type AccessGrantRoleChangedDetail = {
    id: string;
    role: AccessRole;
};
export type AccessGrantRoleChangedEvent = CustomEvent<AccessGrantRoleChangedDetail>;
export type PendingAccessGrant = {
    subjectType: AccessControlSubjectKind;
    subjectValue: string;
    role: AccessRole;
    label: string;
    scope?: ContainerAccessScope;
    targetKind?: 'origin' | 'trustedApp';
    automaticSplit?: {
        draftId?: string;
        previousScope?: ContainerAccessScope;
    };
};
export type AccessGrantEntry = {
    id: string;
    authorization: AccessAuthorization;
    role: AccessDisplayRole;
    subjectLabel: string;
};
export type AccessGrantViewModel = AccessGrantEntry & {
    initialRole: AccessDisplayRole;
    initialScope?: ContainerAccessScope;
    subjects: AccessSubject[];
    scope?: ContainerAccessScope;
    authorizations?: AccessAuthorization[];
};
export type AccessGrantDraft = AccessGrantViewModel;
export type ChangedAccessGrant = {
    authorization: AccessAuthorization;
    authorizations?: AccessAuthorization[];
    subjects: AccessSubject[];
    role: AccessDisplayRole;
    scope?: ContainerAccessScope;
    initialScope?: ContainerAccessScope;
    initialRole?: AccessDisplayRole;
};
export type AuthorizationSubjectSet = {
    type: AccessControlSubjectKind;
    iris: string[];
};
export type AccessChange = {
    subject: AccessSubject;
    role: AccessDisplayRole;
    label: string;
    scope?: ContainerAccessScope;
    previousScope?: ContainerAccessScope;
    authorizationIds?: string[];
};
export type AccessSaveScope = 'folder+contents' | 'container' | 'contents' | 'file';
export type InputAccessControlError = {
    action: 'input';
    targetUri: string;
    label: string;
    message: string;
};
export type AccessSaveError = {
    action: 'grant' | 'revoke';
    targetUri: string;
    label: string;
    role: AccessDisplayRole;
    scope: AccessSaveScope;
    message: string;
} | {
    action: 'save' | 'reset';
    targetUri: string;
    label: string;
    message: string;
} | {
    action: 'validation';
    targetUri: string;
    label: string;
    message: string;
};
export type AccessControlError = InputAccessControlError | AccessSaveError;
//# sourceMappingURL=types.d.ts.map