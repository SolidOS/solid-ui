import { WebComponent } from '../../lib/components';
import { DirectoryEntry, DirectorySource } from 'solid-logic';
import { ComboboxChangeEvent, ComboboxOptionData } from '../combobox';
export type PeoplePickerSelectionMetadata = Pick<DirectoryEntry, 'relationshipLabel' | 'sources' | 'subjectType'>;
export type PeoplePickerInputEvent = CustomEvent<{
    value: string;
}>;
export type PeoplePickerSelectedEvent = CustomEvent<ComboboxChangeEvent['detail'] & {
    metadata?: PeoplePickerSelectionMetadata;
}>;
export type PeoplePickerSelectionAction = 'none' | 'open-profile';
export type PeoplePickerOptionsProvider = (query: string, options?: {
    maxFriendDistance: number;
}) => Promise<ComboboxOptionData[]>;
export default class PeoplePicker extends WebComponent {
    static styles: import('lit').CSSResult;
    accessor value: string;
    accessor directorySources: DirectorySource[];
    accessor maxFriendDistance: number;
    accessor disabled: boolean;
    accessor label: string;
    accessor placeholder: string;
    /** Opt in to opening the selected HTTP(S) URL in a new tab; the selection event is always emitted. */
    accessor selectionAction: PeoplePickerSelectionAction;
    accessor optionsProvider: PeoplePickerOptionsProvider | null;
    private readonly comboboxOptionsProvider;
    private latestInputValue;
    private getOptions;
    private getTypedHttpUrl;
    private directoryEntryToOption;
    private directoryEntryOptionIcon;
    private onInput;
    private onSelect;
    protected render(): import('lit-html').TemplateResult<1>;
}
//# sourceMappingURL=PeoplePicker.d.ts.map