import { SolidLogic } from 'solid-logic';
import { WebComponent } from '../../lib/components';
import { PaneIcon, FileExplorerResourceMetadata } from './types';
export default class FileExplorerHeader extends WebComponent {
    static styles: import('lit').CSSResult;
    private _loadedMetadataForUri;
    private _loadedMetadataLogic;
    private _loadedMetadataStore;
    private _metadataGeneration;
    private _authSession;
    accessor fileExplorerContext: import('../../lib/file-explorer/context').FileExplorerContext;
    accessor menuItems: Array<{
        label: string;
        action: (event: Event) => void;
    }>;
    accessor paneIcon: PaneIcon;
    accessor logic: SolidLogic | undefined;
    accessor showBack: boolean;
    accessor responseMetadata: Pick<FileExplorerResourceMetadata, 'modified' | 'isPublic' | 'canEdit' | 'canManageAccess' | 'aclUri'> & {
        canDelete: boolean;
    };
    private handleBack;
    private getDefaultResponseMetadata;
    private handleAuthChange;
    private setAuthSession;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected willUpdate(): void;
    private loadResponseMetadata;
    render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=FileExplorerHeader.d.ts.map