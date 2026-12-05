import { AccessRole, AccessSubject, ContainerAccessScope } from 'solid-logic';
import { AccessAuthorization, AccessGrantDraft, AccessGrantViewModel, ChangedAccessGrant, GeneralAccessEntry, InputAccessControlError, PendingAccessGrant } from './types';
export declare function getSharedAuthorization(authorization: AccessAuthorization): AccessAuthorization;
export declare function getAuthorizationSubjectEntries(authorization: AccessAuthorization): AccessSubject[];
export declare function getAccessGrantId(authorization: AccessAuthorization): string;
export declare function getAccessGrantIds(authorizations: AccessAuthorization[]): string[];
export declare function getAuthorizationSubjectLabel(authorization: AccessAuthorization): string;
export declare function getAuthorizationRole(authorization: AccessAuthorization): AccessRole;
export declare function getMixedPermissionsMessage(authorizations?: AccessAuthorization[]): string;
export declare function accessScopesOverlap(left: ContainerAccessScope | undefined, right: ContainerAccessScope | undefined): boolean;
export declare function createAccessGrantDraft(authorization: AccessAuthorization): AccessGrantDraft;
export declare function authorizationForSubjects(authorization: AccessAuthorization, subjects: AccessSubject[]): AccessAuthorization;
export declare function getAuthorizationContainerScope(container: string, authorization: AccessAuthorization, inherited?: boolean): ContainerAccessScope;
export declare function getGeneralAccessScope(accessGrants: AccessAuthorization[], subjectIri: string, container: string | undefined, inherited?: boolean): ContainerAccessScope;
export declare function getGeneralAccessEntries(accessGrants: AccessAuthorization[], subjectIri: string, container: string | undefined, inherited?: boolean): GeneralAccessEntry[];
export declare function createAccessGrantDrafts(authorizations: AccessAuthorization[], options?: {
    resource?: string;
    inherited?: boolean;
}): AccessGrantDraft[];
export declare function getAccessGrantViewModels(drafts: AccessGrantDraft[]): AccessGrantViewModel[];
export declare function getChangedAccessGrants(drafts: AccessGrantDraft[]): ChangedAccessGrant[];
export declare function getAuthenticatedAccessRole(accessGrants: AccessAuthorization[]): AccessRole;
export declare function getPublicAccessRole(accessGrants: AccessAuthorization[]): AccessRole;
export declare function getAccessSubjectLabel(subject: AccessSubject): string;
export declare function validateAccessGrantScopes(entries: AccessGrantViewModel[]): InputAccessControlError | undefined;
export declare function stagePendingAccessGrant(drafts: AccessGrantDraft[], pending: PendingAccessGrant[], addition: PendingAccessGrant, advanced: boolean, splitId: string): {
    drafts: AccessGrantDraft[];
    pending: PendingAccessGrant[];
} | {
    error: InputAccessControlError;
};
//# sourceMappingURL=accessGrantDrafts.d.ts.map