import { describe, it, expect } from 'vitest'
import {
  POPUP_DELAY_MS, POPUP_HOLD_MS, POPUP_KEY, clampPopupDelay, markPopupShown, popupStep, resetPopupMemoryForTests, wasPopupShown,
} from '../../lib/popup'

// F15 (plan 16.1): the popup's rules, tested one by one.
const base = { visibleMs: 0, delayMs: POPUP_DELAY_MS, holdUntilMs: 0, shown: false, cancelled: false, blocked: false }

function memoryStorage(initial: Record<string, string> = {}, broken = false) {
  const data = { ...initial }
  return {
    getItem: (key: string) => {
      if (broken) throw new Error('blocked')
      return key in data ? data[key] : null
    },
    setItem: (key: string, value: string) => {
      if (broken) throw new Error('blocked')
      data[key] = value
    },
    data,
  }
}

describe('timing (plan 16.1: 15 s of visible time, allowed 10 to 20 s)', () => {
  it('waits until the delay has passed, then opens', () => {
    expect(popupStep({ ...base, visibleMs: 14_999 }).action).toBe('wait')
    expect(popupStep({ ...base, visibleMs: 15_000 }).action).toBe('open')
  })

  it('the default delay is 15 seconds', () => {
    expect(POPUP_DELAY_MS).toBe(15_000)
  })

  it('a delay outside 10 to 20 seconds is clamped into the range', () => {
    expect(clampPopupDelay(1_000)).toBe(10_000)
    expect(clampPopupDelay(60_000)).toBe(20_000)
    expect(clampPopupDelay(12_500)).toBe(12_500)
    expect(clampPopupDelay(Number.NaN)).toBe(15_000)
  })
})

describe('once only', () => {
  it('never opens again once it was shown', () => {
    expect(popupStep({ ...base, visibleMs: 60_000, shown: true }).action).toBe('stop')
  })

  it('remembers the shown state in storage, and reads it back', () => {
    const storage = memoryStorage()
    resetPopupMemoryForTests()
    expect(wasPopupShown(storage)).toBe(false)
    markPopupShown(storage)
    expect(storage.data[POPUP_KEY]).toBe('1')
    resetPopupMemoryForTests()
    expect(wasPopupShown(storage)).toBe(true)
  })

  it('if storage is blocked, it is still shown only once per page load', () => {
    const broken = memoryStorage({}, true)
    resetPopupMemoryForTests()
    expect(wasPopupShown(broken)).toBe(false)
    markPopupShown(broken) // must not throw
    expect(wasPopupShown(broken)).toBe(true)
    resetPopupMemoryForTests()
    expect(wasPopupShown(broken)).toBe(false) // a new page load may show it again
  })
})

describe('cancel for good', () => {
  it('a cancel (the form reached, a quote or form button pressed, or typing in a form) stops it for this load', () => {
    expect(popupStep({ ...base, visibleMs: 60_000, cancelled: true }).action).toBe('stop')
  })
})

describe('wait 5 s and retry', () => {
  it('a field, the menu, a dialog or the calculator slider in the way holds the check for 5 s', () => {
    const first = popupStep({ ...base, visibleMs: 15_000, blocked: true })
    expect(first.action).toBe('hold')
    expect(first.holdUntilMs).toBe(15_000 + POPUP_HOLD_MS)
    expect(popupStep({ ...base, visibleMs: 19_999, holdUntilMs: first.holdUntilMs }).action).toBe('wait')
  })

  it('opens at the next check once nothing is in the way', () => {
    const held = popupStep({ ...base, visibleMs: 15_000, blocked: true })
    const later = popupStep({ ...base, visibleMs: held.holdUntilMs, holdUntilMs: held.holdUntilMs, blocked: false })
    expect(later.action).toBe('open')
  })

  it('stays on hold while the obstacle is still there', () => {
    const held = popupStep({ ...base, visibleMs: 15_000, blocked: true })
    const again = popupStep({ ...base, visibleMs: held.holdUntilMs, holdUntilMs: held.holdUntilMs, blocked: true })
    expect(again.action).toBe('hold')
    expect(again.holdUntilMs).toBe(held.holdUntilMs + POPUP_HOLD_MS)
  })
})
