import { AccessControlSubjectKind, DirectorySource } from 'solid-logic';
import { PeoplePickerOptionsProvider } from '../people-picker';
export type ResolvedAccessTarget = {
    subjectType: AccessControlSubjectKind;
    subjectValue: string;
    label: string;
    targetKind?: 'origin' | 'trustedApp';
};
export declare const ACCESS_DIRECTORY_SOURCES: DirectorySource[];
export declare function resolveAccessTarget(principal: string, preferredLabel?: string): Promise<ResolvedAccessTarget | undefined>;
export declare const accessPrincipalOptionsProvider: PeoplePickerOptionsProvider;
//# sourceMappingURL=accessTargetResolver.d.ts.map