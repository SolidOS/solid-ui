import { NamedNode } from 'rdflib';
import { SolidLogic } from 'solid-logic';
interface DeleteResourceOptions {
    logic: SolidLogic['resource'];
    subject: NamedNode;
    resourceName: string;
    isContainer: boolean;
    eventTarget: EventTarget;
    onPendingChange?: (pending: boolean) => void;
    onSuccess?: () => void;
    onError?: (error: unknown) => void;
}
export declare function requestResourceDeletion({ logic, subject, resourceName, isContainer, eventTarget, onPendingChange, onSuccess, onError }: DeleteResourceOptions): void;
export {};
//# sourceMappingURL=deleteResource.d.ts.map