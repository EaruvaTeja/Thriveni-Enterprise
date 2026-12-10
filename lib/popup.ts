// Plan 16.1 (F15): the enquiry popup's rules. Pure functions and a small storage helper, so the rules can be unit
// tested without a browser. The component (components/lead/popup.tsx) only wires these to the page.

export const POPUP_KEY = 'te.popup.v1'
export const POPUP_DELAY_MS = 15_000
export const POPUP_MIN_DELAY_MS = 10_000
export const POPUP_MAX_DELAY_MS = 20_000
export const POPUP_HOLD_MS = 5_000
export const POPUP_TICK_MS = 250
export const POPUP_HINT_MS = 4_000

// The delay is always inside the allowed range (plan 16.1: 10,000 to 20,000 ms).
export function clampPopupDelay(ms: number): number {
  if (!Number.isFinite(ms)) return POPUP_DELAY_MS
  return Math.min(POPUP_MAX_DELAY_MS, Math.max(POPUP_MIN_DELAY_MS, Math.round(ms)))
}

export interface PopupStepInput {
  visibleMs: number // time the page has been visible (a hidden tab does not count)
  delayMs: number
  holdUntilMs: number // a blocked check waits this long before it looks again
  shown: boolean // already shown in this browser (or this page load, if storage is blocked)
  cancelled: boolean // the visitor has reached the form, used a quote or form button, or typed in a form
  blocked: boolean // a field is focused, the menu or a dialog is open, or the calculator slider is held
}

export type PopupAction = 'stop' | 'wait' | 'hold' | 'open'

// One check of the popup rules. 'stop' means it will never open on this page load. 'hold' means the check ran while
// something was in the way: it tries again 5 s later.
export function popupStep(input: PopupStepInput): { action: PopupAction; holdUntilMs: number } {
  if (input.shown || input.cancelled) return { action: 'stop', holdUntilMs: input.holdUntilMs }
  if (input.visibleMs < Math.max(input.delayMs, input.holdUntilMs)) return { action: 'wait', holdUntilMs: input.holdUntilMs }
  if (input.blocked) return { action: 'hold', holdUntilMs: input.visibleMs + POPUP_HOLD_MS }
  return { action: 'open', holdUntilMs: input.holdUntilMs }
}

// Storage can be blocked (private windows). Then the popup is remembered for this page load only (plan 16.1).
let shownThisLoad = false

export function wasPopupShown(storage: Pick<Storage, 'getItem'> | null | undefined = safeStorage()): boolean {
  if (shownThisLoad) return true
  try {
    return storage?.getItem(POPUP_KEY) === '1'
  } catch {
    return false
  }
}

export function markPopupShown(storage: Pick<Storage, 'setItem'> | null | undefined = safeStorage()): void {
  shownThisLoad = true
  try {
    storage?.setItem(POPUP_KEY, '1')
  } catch {
    // ignored on purpose: the page-load memory above still stops a second opening on this load
  }
}

function safeStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

// Test helper only: forget the page-load memory.
export function resetPopupMemoryForTests(): void {
  shownThisLoad = false
}

// Fired when the popup closes. The floating form button then shows "Form is here" for a few seconds (plan 16.1).
export const POPUP_CLOSED_EVENT = 'te:popup-closed'
