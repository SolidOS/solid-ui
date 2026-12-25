import type AccessControlModal from '../components/access-control-modal/AccessControlModal'
import type Account from '../components/account/Account'
import type Avatar from '../components/avatar/Avatar'
import type Button from '../components/button/Button'
import type ButtonAddFriend from '../components/button-add-friend/ButtonAddFriend'
import type Combobox from '../components/combobox/Combobox'
import type ComboboxOption from '../components/combobox-option/ComboboxOption'
import type Dialog from '../components/dialog/Dialog'
import type DialogContent from '../components/dialog-content/DialogContent'
import type DialogFooter from '../components/dialog-footer/DialogFooter'
import type DialogHeader from '../components/dialog-header/DialogHeader'
import type DialogProvider from '../components/dialog-provider/DialogProvider'
import type DialogsRoot from '../components/dialogs-root/DialogsRoot'
import type ErrorState from '../components/error-state/ErrorState'
import type FileExplorerHeader from '../components/file-explorer-header/FileExplorerHeader'
import type FileExplorerProvider from '../components/file-explorer-provider/FileExplorerProvider'
import type Guard from '../components/guard/Guard'
import type Input from '../components/input/Input'
import type LoginButton from '../components/login-button/LoginButton'
import type LoginModal from '../components/login-modal/LoginModal'
import type LogoutButton from '../components/logout-button/LogoutButton'
import type Menu from '../components/menu/Menu'
import type MenuItem from '../components/menu-item/MenuItem'
import type MessageDialog from '../components/message-dialog/MessageDialog'
import type PeoplePicker from '../components/people-picker/PeoplePicker'
import type PhotoCapture from '../components/photo-capture/PhotoCapture'
import type PhotoCaptureModal from '../components/photo-capture-modal/PhotoCaptureModal'
import type Provider from '../components/provider/Provider'
import type RDFForm from '../components/rdf-form/RDFForm'
import type RDFInput from '../components/rdf-input/RDFInput'
import type ResourceActionsMenu from '../components/resource-actions-menu/ResourceActionsMenu'
import type Select from '../components/select/Select'
import type SelectOption from '../components/select-option/SelectOption'
import type SignupButton from '../components/signup-button/SignupButton'
import type SolidEmblem from '../components/solid-emblem/SolidEmblem'
import type Spinner from '../components/spinner/Spinner'

declare global {
  interface HTMLElementTagNameMap {
    'solid-ui-access-control-modal': AccessControlModal
    'solid-ui-account': Account
    'solid-ui-avatar': Avatar
    'solid-ui-button': Button
    'solid-ui-button-add-friend': ButtonAddFriend
    'solid-ui-combobox': Combobox
    'solid-ui-combobox-option': ComboboxOption
    'solid-ui-dialog': Dialog
    'solid-ui-dialog-content': DialogContent
    'solid-ui-dialog-footer': DialogFooter
    'solid-ui-dialog-header': DialogHeader
    'solid-ui-dialog-provider': DialogProvider
    'solid-ui-dialogs-root': DialogsRoot
    'solid-ui-error-state': ErrorState
    'solid-ui-file-explorer-header': FileExplorerHeader
    'solid-ui-file-explorer-provider': FileExplorerProvider
    'solid-ui-guard': Guard
    'solid-ui-input': Input
    'solid-ui-login-button': LoginButton
    'solid-ui-login-modal': LoginModal
    'solid-ui-logout-button': LogoutButton
    'solid-ui-menu': Menu
    'solid-ui-menu-item': MenuItem
    'solid-ui-message-dialog': MessageDialog
    'solid-ui-people-picker': PeoplePicker
    'solid-ui-photo-capture': PhotoCapture
    'solid-ui-photo-capture-modal': PhotoCaptureModal
    'solid-ui-provider': Provider
    'solid-ui-rdf-form': RDFForm
    'solid-ui-rdf-input': RDFInput
    'solid-ui-resource-actions-menu': ResourceActionsMenu
    'solid-ui-select': Select
    'solid-ui-select-option': SelectOption
    'solid-ui-signup-button': SignupButton
    'solid-ui-solid-emblem': SolidEmblem
    'solid-ui-spinner': Spinner
  }
}
