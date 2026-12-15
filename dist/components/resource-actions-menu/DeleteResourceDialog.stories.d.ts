declare const meta: {
    readonly title: "Advanced/Delete Resource Dialog";
    readonly args: {
        readonly resourceName: "Project notes";
        readonly isContainer: false;
    };
    readonly argTypes: {
        readonly resourceName: {
            readonly control: "text";
        };
        readonly isContainer: {
            readonly control: "boolean";
        };
    };
    readonly render: ({ resourceName, isContainer }: {
        resourceName: string;
        isContainer: boolean;
    }) => import('lit-html').TemplateResult<1>;
};
export declare const Primary: {};
export declare const Container: {
    args: {
        resourceName: string;
        isContainer: boolean;
    };
};
export default meta;
//# sourceMappingURL=DeleteResourceDialog.stories.d.ts.map