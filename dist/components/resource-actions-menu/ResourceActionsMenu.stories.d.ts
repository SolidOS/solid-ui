declare const meta: {
    readonly title: "Advanced/Resource Actions Menu";
    readonly args: {
        readonly isMobile: false;
        readonly paneSupportsEditing: true;
        readonly canEdit: true;
        readonly canManageAccess: true;
        readonly showAccessInMenu: true;
        readonly subjectUri: "https://example.com/project-notes.ttl";
    };
    readonly argTypes: {
        readonly isMobile: {
            readonly control: "boolean";
        };
        readonly paneSupportsEditing: {
            readonly control: "boolean";
        };
        readonly canEdit: {
            readonly control: "boolean";
        };
        readonly canManageAccess: {
            readonly control: "boolean";
        };
        readonly showAccessInMenu: {
            readonly control: "boolean";
        };
        readonly subjectUri: {
            readonly control: "text";
        };
    };
    readonly render: ({ isMobile, paneSupportsEditing, canEdit, canManageAccess, showAccessInMenu, subjectUri }: {
        isMobile: boolean;
        paneSupportsEditing: boolean;
        canEdit: boolean;
        canManageAccess: boolean;
        showAccessInMenu: boolean;
        subjectUri: string;
    }) => import('lit-html').TemplateResult<1>;
};
export declare const Primary: {};
export default meta;
//# sourceMappingURL=ResourceActionsMenu.stories.d.ts.map