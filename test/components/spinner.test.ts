// @vitest-environment jsdom

import { describe, expect, it } from 'vitest'
import '../../src/components/spinner'

describe('solid-ui-spinner', () => {
  it('renders an accessible loading label', async () => {
    const element = document.createElement('solid-ui-spinner')
    element.setAttribute('label', 'Saving...')
    document.body.append(element)

    await (element as unknown as { updateComplete: Promise<boolean> }).updateComplete

    expect(element.shadowRoot?.querySelector('.spinner')).not.toBeNull()
    expect(element.shadowRoot?.querySelector('.sr-only')?.textContent).toBe('Saving...')
  })
})
