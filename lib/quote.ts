// Plan 15.4: quote links carry their values as data attributes, never in the address
// (`#contact?service=...` points to nothing). One click listener saves the values and sends
// the window event `te:prefill`; the form (T10) reads the saved value when it loads.

const QUOTE_KEY = 'te.quote.v1'
export const PREFILL_EVENT = 'te:prefill'

export type QuoteValues = { service: string; message: string; source: string }

export function quoteFromLink(link: HTMLAnchorElement): QuoteValues {
  return {
    service: link.dataset.service ?? '',
    message: link.dataset.message ?? '',
    source: link.dataset.source ?? 'direct',
  }
}

// Storage can be blocked (private windows); the event still works without it.
function saveQuote(values: QuoteValues) {
  try {
    sessionStorage.setItem(QUOTE_KEY, JSON.stringify(values))
  } catch {
    // ignored on purpose
  }
}

export function readQuote(): QuoteValues | null {
  try {
    const raw = sessionStorage.getItem(QUOTE_KEY)
    return raw ? (JSON.parse(raw) as QuoteValues) : null
  } catch {
    return null
  }
}

// Called after a successful submit, so a later page load does not refill the form with the old quote.
export function clearQuote() {
  try {
    sessionStorage.removeItem(QUOTE_KEY)
  } catch {
    // ignored on purpose
  }
}

let started = false

export function initQuote() {
  if (started || typeof document === 'undefined') return
  started = true
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-quote]')
    if (!link) return
    const values = quoteFromLink(link)
    saveQuote(values)
    window.dispatchEvent(new CustomEvent<QuoteValues>(PREFILL_EVENT, { detail: values }))
  })
}
