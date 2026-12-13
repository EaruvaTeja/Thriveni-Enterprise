import { describe, it, expect, vi, afterEach } from 'vitest'

// F15 (plan 16.1, 27): the popup is off until Teja approves its wording. It is turned on only by the Netlify
// variable NEXT_PUBLIC_POPUP_ENABLED. Editing `enabled` in content/site.ts by hand would make the unset case
// below fail, which is intended: any other way of turning the popup on needs a change to this test as well.
//
// F22 (T1-15): the old test compared content/site.ts with the same expression it contains, so it could not
// detect a wrong switch. This version sets the variable, reloads the module and reads the real value.
const NAME = 'NEXT_PUBLIC_POPUP_ENABLED'

async function popupEnabledWith(value: string | undefined): Promise<boolean> {
  const before = process.env[NAME]
  if (value === undefined) delete process.env[NAME]
  else process.env[NAME] = value
  try {
    vi.resetModules()
    const { POPUP } = await import('../../content/site')
    return POPUP.enabled
  } finally {
    if (before === undefined) delete process.env[NAME]
    else process.env[NAME] = before
    vi.resetModules()
  }
}

afterEach(() => {
  vi.resetModules()
})

describe('popup switch', () => {
  it('is on only when the variable is the string true', async () => {
    expect(await popupEnabledWith('true')).toBe(true)
  })

  it('is off when the variable is false', async () => {
    expect(await popupEnabledWith('false')).toBe(false)
  })

  it('is off when the variable is not set', async () => {
    expect(await popupEnabledWith(undefined)).toBe(false)
  })

  it('is off for any value other than true', async () => {
    expect(await popupEnabledWith('TRUE')).toBe(false)
    expect(await popupEnabledWith('1')).toBe(false)
  })
})
