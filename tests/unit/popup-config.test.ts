import { describe, it, expect } from 'vitest'
import { POPUP } from '../../content/site'

// F15 (plan 16.1, 27): the popup is off until Teja approves its wording. It is turned on only by the Netlify
// variable NEXT_PUBLIC_POPUP_ENABLED (or by editing `enabled` in content/site.ts after approval).
describe('popup switch', () => {
  it('follows the variable: on only when it is set to true, off otherwise', () => {
    // F21 (U-A01): the old test returned early when the variable was 'true' and checked nothing.
    expect(POPUP.enabled).toBe(process.env.NEXT_PUBLIC_POPUP_ENABLED === 'true')
  })
})
