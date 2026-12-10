import { describe, it, expect } from 'vitest'
import { POPUP } from '../../content/site'

// F15 (plan 16.1, 27): the popup is off until Teja approves its wording. It is turned on only by the Netlify
// variable NEXT_PUBLIC_POPUP_ENABLED (or by editing `enabled` in content/site.ts after approval).
describe('popup switch', () => {
  it('is off when the variable is not set to true', () => {
    if (process.env.NEXT_PUBLIC_POPUP_ENABLED === 'true') return // a preview build that turned it on
    expect(POPUP.enabled).toBe(false)
  })
})
