declare const meta: {
    readonly title: "Advanced/Message Dialog";
    readonly args: {
        readonly title: "Changes saved";
        readonly message: "Your changes were saved successfully.";
    };
    readonly argTypes: {
        readonly title: {
            readonly control: "text";
        };
        readonly message: {
            readonly control: "text";
        };
    };
    readonly render: ({ title, message }: {
        title: string;
        message: string;
    }) => import('lit-html').TemplateResult<1>;
};
export declare const Primary: {};
export default meta;
//# sourceMappingURL=MessageDialog.stories.d.ts.map