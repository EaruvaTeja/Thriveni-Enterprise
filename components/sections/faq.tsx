'use client'

import React, { useState, useSyncExternalStore } from 'react'
import { FAQ_GROUPS, FAQ_ITEMS, type FaqItem } from '@/content/faq'
import { solarConfig } from '@/content/solar'
import { faqVisible, shownFaq, subsidyShown } from '@/lib/faq'
import { TopicSelect } from '@/components/v4/topic-select'

// T11 (design/contact.html): topic tabs (a dropdown on phones) and native details and summary.
// Plan 14 still rules: nothing shows until at least four answers are confirmed.
export const FaqList: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const groups = FAQ_GROUPS.filter((g) => items.some((i) => i.group === g.id))
  const [topic, setTopic] = useState(groups[0]?.id ?? 'solar')
  const current = groups.some((g) => g.id === topic) ? topic : groups[0]?.id
  if (!current) return null
  const topics = groups.map((g) => ({ key: g.id, label: g.label }))

  return (
    <div className="fq">
      <TopicSelect items={topics} value={current} onPick={(k) => setTopic(k as typeof topic)} label="Topic" />
      {/* F22 C-06: id "ft" is the design's hook for these pills (design/contact.html, te4.css #ft rules). */}
      <div className="seg" id="ft" role="group" aria-label="Topic">
        {topics.map((t) => (
          <button key={t.key} type="button" className="ft-b" data-k={t.key} aria-pressed={t.key === current} onClick={() => setTopic(t.key as typeof topic)}>
            {t.label}
          </button>
        ))}
      </div>
      <div>
        {items
          .filter((i) => i.group === current)
          .map((item) => (
            <details key={item.id}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
              {item.subsidy && solarConfig.subsidyCheckedOn && <p className="fine">Checked {solarConfig.subsidyCheckedOn}</p>}
            </details>
          ))}
      </div>
    </div>
  )
}

// The answers come from content/faq.ts and the subsidy state from the solar config and today's date. The props let a
// test render both states; the page uses the defaults.
const noSubscribe = () => () => {}

export const FaqSection: React.FC<{ items?: FaqItem[]; subsidyOk?: boolean }> = ({ items = FAQ_ITEMS, subsidyOk }) => {
  // F22 C-05: the date is read in the browser, as in the calculator, so the page does not show a server-built answer
  // that the visitor's date would change. The server shows the subsidy answer (as the design does) until the browser decides.
  const todayOk = useSyncExternalStore(
    noSubscribe,
    () => subsidyShown(new Date()),
    () => true,
  )
  const shownSubsidy = subsidyOk ?? todayOk
  if (!faqVisible(items, shownSubsidy)) return null

  return (
    <>
      <div className="dash" role="separator" />
      <section id="faq">
        <div className="fx">
          <div>
            <h2>Common questions</h2>
            <p className="lead">Short answers. For anything else, call or WhatsApp us.</p>
          </div>
          <FaqList items={shownFaq(items, shownSubsidy)} />
        </div>
      </section>
    </>
  )
}
