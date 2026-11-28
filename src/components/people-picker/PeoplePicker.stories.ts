import type { DirectoryEntry, DirectorySearchOptions, DirectorySource } from 'solid-logic'
import { solidLogicSingleton } from 'solid-logic'
import { html } from 'lit'
import type { Meta, StoryObj } from '@storybook/web-components-vite'
import type { PeoplePickerSelectionAction } from './PeoplePicker'
import './PeoplePicker'

type PeoplePickerStoryArgs = {
  directorySources: DirectorySource[]
  disabled: boolean
  label: string
  maxFriendDistance: number
  placeholder: string
  selectionAction: PeoplePickerSelectionAction
}

const directoryEntries: DirectoryEntry[] = [
  {
    kind: 'person',
    uri: 'https://pod.example/profile/card#alice',
    label: 'Alice Example',
    relationshipLabel: 'Friend',
    subjectType: 'agent',
    sources: ['friends']
  },
  {
    kind: 'person',
    uri: 'https://pod.example/profile/card#bob',
    label: 'Bob Example',
    relationshipLabel: 'Contact',
    subjectType: 'agent',
    sources: ['contacts']
  },
  {
    kind: 'group',
    uri: 'https://pod.example/groups/team',
    label: 'Example Team',
    relationshipLabel: 'Group',
    subjectType: 'agentGroup',
    sources: ['groups']
  },
  {
    kind: 'person',
    uri: 'https://catalog.example/people/carol',
    label: 'Carol Example',
    relationshipLabel: 'People',
    subjectType: 'agent',
    sources: ['catalog']
  }
]

const meta: Meta<PeoplePickerStoryArgs> = {
  title: 'Components/People Picker',
  component: 'solid-ui-people-picker',
  parameters: {
    docs: {
      description: {
        component: `
Searches configured Solid directory sources. By default, the picker emits
\`person-selected\` but takes no action; handle the event to use the selection.

\`\`\`html
<solid-ui-people-picker id="people" label="Find people" placeholder="Search people"></solid-ui-people-picker>
<script type="module">
  import 'solid-ui/components/people-picker'

  const picker = document.querySelector('#people')
  picker.directorySources = ['friends', 'contacts', 'groups']
  picker.addEventListener('person-selected', (event) => {
    const { option, metadata } = event.detail
    // Add the consuming application's action here.
  })
</script>
\`\`\`

Directory results include \`metadata.relationshipLabel\`, \`metadata.sources\`
and \`metadata.subjectType\`; metadata is undefined for pasted URLs. The event
bubbles and crosses shadow boundaries. TypeScript consumers can import
\`PeoplePickerSelectedEvent\` from \`solid-ui/components/people-picker\`.

When the \`friends\` source is enabled, \`max-friend-distance\` controls how far
the picker follows \`foaf:knows\` relationships. It defaults to \`3\`; contacts,
groups, and catalog results are not affected.

Alternatively, set \`selection-action="open-profile"\` to open the selected
HTTP(S) URL in a new tab. This applies to **all** selected URLs, including
groups and websites, not only verified WebIDs. The event is still emitted, so
leave the action as \`none\` if a custom handler should replace navigation.
Browser popup settings may prevent the tab from opening.
`
      }
    }
  },
  argTypes: {
    directorySources: {
      control: 'check',
      options: ['contacts', 'friends', 'groups', 'catalog'],
      description: 'Directory sources searched by the picker.'
    },
    disabled: {
      control: 'boolean'
    },
    label: {
      control: 'text'
    },
    maxFriendDistance: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Maximum FOAF friend distance searched when the friends source is enabled.'
    },
    placeholder: {
      control: 'text'
    },
    selectionAction: {
      control: 'select',
      options: ['none', 'open-profile'],
      description: 'Optionally open any selected HTTP(S) URL in a new tab; person-selected is still emitted.'
    }
  },
  args: {
    directorySources: ['friends', 'contacts', 'groups', 'catalog'],
    disabled: false,
    label: 'Search for people',
    maxFriendDistance: 3,
    placeholder: 'Search people',
    selectionAction: 'none'
  },
  render: args => {
    // Storybook has no Solid pod, so provide deterministic directory results.
    solidLogicSingleton.directory.search = async (options?: DirectorySearchOptions) => {
      const query = options?.query?.trim().toLowerCase() ?? ''
      const sources = options?.sources ?? []

      return directoryEntries.filter(entry =>
        entry.sources.some(source => sources.includes(source)) &&
        (query.length === 0 || entry.label.toLowerCase().includes(query) || entry.uri.toLowerCase().includes(query))
      )
    }

    return html`
      <solid-ui-people-picker
        .directorySources=${args.directorySources}
        .disabled=${args.disabled}
        .maxFriendDistance=${args.maxFriendDistance}
        label=${args.label}
        placeholder=${args.placeholder}
        selection-action=${args.selectionAction}
      ></solid-ui-people-picker>
    `
  }
}

export default meta

type Story = StoryObj<PeoplePickerStoryArgs>

export const AllDirectorySources: Story = {}

export const FriendsOnly: Story = {
  args: {
    directorySources: ['friends']
  }
}

export const ContactsAndGroups: Story = {
  args: {
    directorySources: ['contacts', 'groups']
  }
}

export const Disabled: Story = {
  args: {
    disabled: true
  }
}
