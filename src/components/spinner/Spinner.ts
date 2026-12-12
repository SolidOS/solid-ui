import { customElement, WebComponent } from '@/lib/components'
import { html } from 'lit'
import { property } from 'lit/decorators.js'

import styles from './Spinner.styles.css'

@customElement('solid-ui-spinner')
export default class Spinner extends WebComponent {
  static styles = styles

  @property({ type: String })
  accessor label = 'Loading'

  render () {
    return html`
      <span class="spinner" aria-hidden="true"></span>
      <span class="sr-only">${this.label}</span>
    `
  }
}
