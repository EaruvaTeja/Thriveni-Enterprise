// T5.1.3 (plan 10): "See prices" opens the matching pricing tab. A window event lets the rows
// and the pricing section stay separate components; the link's href still works without JavaScript.

export const PRICES_EVENT = 'te:prices'

export function openPriceTab(service: string) {
  window.dispatchEvent(new CustomEvent<string>(PRICES_EVENT, { detail: service }))
}
