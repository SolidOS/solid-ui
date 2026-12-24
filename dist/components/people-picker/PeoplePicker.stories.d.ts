import { DirectorySource } from 'solid-logic';
import { Meta, StoryObj } from '@storybook/web-components-vite';
import { PeoplePickerSelectionAction } from './PeoplePicker';
type PeoplePickerStoryArgs = {
    directorySources: DirectorySource[];
    disabled: boolean;
    label: string;
    maxFriendDistance: number;
    placeholder: string;
    selectionAction: PeoplePickerSelectionAction;
};
declare const meta: Meta<PeoplePickerStoryArgs>;
export default meta;
type Story = StoryObj<PeoplePickerStoryArgs>;
export declare const AllDirectorySources: Story;
export declare const FriendsOnly: Story;
export declare const ContactsAndGroups: Story;
export declare const Disabled: Story;
//# sourceMappingURL=PeoplePicker.stories.d.ts.map