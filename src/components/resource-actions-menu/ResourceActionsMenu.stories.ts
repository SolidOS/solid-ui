import { html } from 'lit'
import { LiveStore } from 'rdflib'

import './ResourceActionsMenu'

const store = new LiveStore([])

const meta = {
  title: 'Advanced/Resource Actions Menu',
  args: {
    isMobile: false,
    paneSupportsEditing: true,
    canEdit: true,
    canManageAccess: true,
    showAccessInMenu: true,
    subjectUri: 'https://example.com/project-notes.ttl'
  },
  argTypes: {
    isMobile: { control: 'boolean' },
    paneSupportsEditing: { control: 'boolean' },
    canEdit: { control: 'boolean' },
    canManageAccess: { control: 'boolean' },
    showAccessInMenu: { control: 'boolean' },
    subjectUri: { control: 'text' }
  },
  render ({
    isMobile,
    paneSupportsEditing,
    canEdit,
    canManageAccess,
    showAccessInMenu,
    subjectUri
  }: {
    isMobile: boolean
    paneSupportsEditing: boolean
    canEdit: boolean
    canManageAccess: boolean
    showAccessInMenu: boolean
    subjectUri: string
  }) {
    return html`
      <solid-ui-resource-actions-menu
        .store=${store}
        .subjectUri=${subjectUri}
        .isMobile=${isMobile}
        .paneSupportsEditing=${paneSupportsEditing}
        .canEdit=${canEdit}
        .canManageAccess=${canManageAccess}
        .showAccessInMenu=${showAccessInMenu}
        .handleAccessClick=${() => {}}
        .handleEditingClick=${() => {}}
        .handleDeleteClick=${() => {}}
      ></solid-ui-resource-actions-menu>
    `
  }
} as const

export const Primary = {}

export default meta
