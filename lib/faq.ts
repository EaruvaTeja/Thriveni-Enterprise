import { subsidyStillShown } from '@/lib/estimate'
import { solarConfig } from '@/content/solar'
import type { FaqItem } from '@/content/faq'

// Plan 14: the FAQ shows only when at least four answers are confirmed.
export const FAQ_MIN_CONFIRMED = 4

// The subsidy answer follows the subsidy flag and its expiry date (plan 11.5 and 14).
export function subsidyShown(now: Date): boolean {
  return solarConfig.subsidyVerified && subsidyStillShown(now, solarConfig.subsidyExpiryDate)
}

export function shownFaq(items: FaqItem[], subsidyOk: boolean): FaqItem[] {
  return items.filter((item) => item.confirmed && (!item.subsidy || subsidyOk))
}

export function faqVisible(items: FaqItem[], subsidyOk: boolean): boolean {
  return shownFaq(items, subsidyOk).length >= FAQ_MIN_CONFIRMED
}
