declare const meta: {
    readonly title: "Solid/Access Control Modal";
    readonly args: {
        readonly layout: "desktop";
    };
    readonly argTypes: {
        readonly layout: {
            readonly control: "inline-radio";
            readonly options: readonly ["desktop", "mobile"];
        };
    };
    readonly render: ({ layout }: {
        layout: "desktop" | "mobile";
    }) => import('lit-html').TemplateResult<1>;
};
export declare const Primary: {};
export default meta;
//# sourceMappingURL=AccessControlModal.stories.d.ts.map