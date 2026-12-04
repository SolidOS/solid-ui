// @vitest-environment jsdom

import { axe } from 'vitest-axe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { LitElement } from 'lit'
import type AccessControlGeneralAccess from '../../src/components/access-control-modal/AccessControlGeneralAccess'
import '../../src/components/access-control-modal/AccessControlGeneralAccess'

describe('access control accessibility', () => {
  beforeEach(() => {
    const attachInternals = HTMLElement.prototype.attachInternals
    vi.spyOn(HTMLElement.prototype, 'attachInternals').mockImplementation(function (this: HTMLElement) {
      return Object.assign(attachInternals.call(this), {
        setFormValue: vi.fn(),
        setValidity: vi.fn()
      })
    })
  })

  afterEach(() => {
    document.body.replaceChildren()
    vi.restoreAllMocks()
  })

  it.each([false, true])('checks General Access with Advanced %s', async advanced => {
    const element = document.createElement('solid-ui-access-control-general-access') as AccessControlGeneralAccess
    element.subjectUri = 'https://example.com/folder/'
    element.advancedSharingOpen = advanced
    element.showContainerScope = advanced
    document.body.appendChild(element)
    await element.updateComplete

    const controls = element.shadowRoot!.querySelectorAll<LitElement>('solid-ui-button, solid-ui-combobox')
    await Promise.all(Array.from(controls, control => control.updateComplete))
    expect(element.shadowRoot!.querySelectorAll('.access-scope-select')).toHaveLength(advanced ? 2 : 0)

    const results = await axe(element, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      // jsdom cannot calculate color contrast; the browser axe tests cover it.
      rules: { 'color-contrast': { enabled: false } }
    })
    expect(results.passes.some(result => result.id === 'button-name')).toBe(true)
    expect(results.violations).toEqual([])
  })
})
