import { customElement, DialogComponent } from '@/lib/components'
import { html } from 'lit'
import '@/components/button'
import '@/components/dialog'
import '@/components/dialog-content'
import '@/components/dialog-footer'
import styles from './AdvancedSharingExitConfirmation.styles.css'

export type AdvancedExitChoice = 'save' | 'discard'

@customElement('solid-ui-advanced-sharing-exit-confirmation')
export default class AdvancedSharingExitConfirmation extends DialogComponent<AdvancedExitChoice> {
  static styles = styles

  dismiss () {
    this.close()
  }

  protected render () {
    return html`
      <solid-ui-dialog title="Leave Advanced mode?">
        <solid-ui-dialog-content>
          <div class="access-control-mode-confirmation-content">
            <p>
              You need to save your changes or discard them before leaving Advanced mode.
            </p>
          </div>
        </solid-ui-dialog-content>
        <solid-ui-dialog-footer>
          <div class="access-control-mode-actions">
            <solid-ui-button type="button" variant="secondary" @click=${() => this.close('discard')}>
              Discard
            </solid-ui-button>
            <solid-ui-button type="button" @click=${() => this.close('save')}>
              Save Changes
            </solid-ui-button>
          </div>
        </solid-ui-dialog-footer>
      </solid-ui-dialog>
    `
  }
}
