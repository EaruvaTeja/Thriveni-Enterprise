import React from 'react'
import { FAQ_ITEMS, type FaqGroup, type FaqItem } from '@/content/faq'
import { solarConfig } from '@/content/solar'
import { faqVisible, shownFaq, subsidyShown } from '@/lib/faq'

const GROUP_LABEL: Record<FaqGroup, string> = { solar: 'Solar', general: 'General' }

// Plan 14: native details and summary (works without JavaScript). Plus and minus are text, not icons.
export const FaqList: React.FC<{ items: FaqItem[] }> = ({ items }) => (
  <div className="max-w-[760px] flex flex-col gap-12">
    {(['solar', 'general'] as FaqGroup[]).map((group) => {
      const groupItems = items.filter((item) => item.group === group)
      if (groupItems.length === 0) return null
      return (
        <div key={group}>
          <h3 className="font-bricolage text-2xl font-semibold text-[var(--ink)] m-0 mb-4">{GROUP_LABEL[group]}</h3>
          <ul className="list-none p-0 m-0 border-t border-[var(--line)]">
            {groupItems.map((item) => (
              <li key={item.id} className="border-b border-[var(--line)]">
                <details className="group py-5">
                  <summary className="flex cursor-pointer items-start justify-between gap-6 font-bricolage text-xl font-semibold text-[var(--ink)] list-none [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="font-mono text-lg shrink-0">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="mt-4 mb-0 font-instrument text-[1.0625rem] leading-[1.6] text-[var(--soft)]">{item.answer}</p>
                  {item.subsidy && solarConfig.subsidyCheckedOn && (
                    <p className="mt-3 mb-0 font-mono text-xs text-[var(--soft)]">Checked {solarConfig.subsidyCheckedOn}</p>
                  )}
                </details>
              </li>
            ))}
          </ul>
        </div>
      )
    })}
  </div>
)

// Plan 14: heading "Questions". Hidden until at least four answers are confirmed.
export const FaqSection: React.FC = () => {
  const subsidyOk = subsidyShown(new Date())
  if (!faqVisible(FAQ_ITEMS, subsidyOk)) return null

  return (
    <section id="faq" className="relative py-24 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10">
        <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] mb-12 m-0">
          Questions
        </h2>
        <FaqList items={shownFaq(FAQ_ITEMS, subsidyOk)} />
      </div>
    </section>
  )
}
