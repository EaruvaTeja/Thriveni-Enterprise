import type { Plan } from '@/content/pricing'

// The quote sheet (plan 12, T7.1.2): one column per confirmed plan on desktop, a ruled block per plan
// on phones. Only plans that pass canShowPrice reach this component, so a number never shows unconfirmed.

const rule = 'border-[var(--line)]'

function PlanPrice({ plan }: { plan: Plan }) {
  // F22 C-10: a plan without a confirmed price never shows a rupee figure.
  if (plan.price == null) return <>Quote after a call</>
  return (
    <>
      {plan.prefix === 'from' && <span className="text-sm font-normal text-[var(--soft)] mr-1">from</span>}
      ₹{plan.price.toLocaleString('en-IN')}
    </>
  )
}

function PlanList({ items, empty, tone }: { items: string[]; empty: string; tone: 'ink' | 'soft' }) {
  if (items.length === 0) return <span className="text-[var(--soft)]">{empty}</span>
  return (
    <ul className={`list-none p-0 m-0 space-y-1.5 font-instrument text-sm ${tone === 'ink' ? 'text-[var(--ink)]' : 'text-[var(--soft)]'}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function QuoteLink({ plan }: { plan: Plan }) {
  return (
    <a
      href="#contact"
      data-quote
      data-service={plan.service}
      data-source="pricing"
      data-message={`Plan: ${plan.name}`}
      className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-[var(--ink)] text-[var(--white)] font-instrument font-medium text-sm hover:bg-[#2B3B34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2"
    >
      Get this quote
    </a>
  )
}

export function QuoteSheet({ plans, caption }: { plans: Plan[]; caption: string }) {
  const shown = plans.slice(0, 4)
  return (
    <div>
      {/* Desktop: a ruled table, one column per plan */}
      <table className="hidden md:table w-full border-collapse font-instrument text-[var(--ink)]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className={`border-t border-b ${rule}`}>
            <th scope="col" className="w-40 py-4 text-left font-medium text-sm text-[var(--soft)]">
              <span className="sr-only">Detail</span>
            </th>
            {shown.map((plan) => (
              <th key={plan.id} scope="col" className="py-4 px-4 text-left font-bricolage text-xl font-semibold">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className={`border-b border-dashed ${rule}`}>
            <th scope="row" className="py-4 text-left font-medium text-sm text-[var(--soft)]">Price</th>
            {shown.map((plan) => (
              <td key={plan.id} className="py-4 px-4 align-top font-mono text-2xl font-bold">
                <PlanPrice plan={plan} />
              </td>
            ))}
          </tr>
          <tr className={`border-b border-dashed ${rule}`}>
            <th scope="row" className="py-4 text-left font-medium text-sm text-[var(--soft)]">Unit</th>
            {shown.map((plan) => (
              <td key={plan.id} className="py-4 px-4 align-top font-mono text-sm">
                {plan.unit}
                {plan.gst && <span className="block text-xs text-[var(--soft)] mt-1">GST {plan.gst}</span>}
              </td>
            ))}
          </tr>
          <tr className={`border-b border-dashed ${rule}`}>
            <th scope="row" className="py-4 text-left font-medium text-sm text-[var(--soft)]">Included</th>
            {shown.map((plan) => (
              <td key={plan.id} className="py-4 px-4 align-top">
                <PlanList items={plan.includes} empty="Not listed yet" tone="ink" />
              </td>
            ))}
          </tr>
          <tr className={`border-b border-dashed ${rule}`}>
            <th scope="row" className="py-4 text-left font-medium text-sm text-[var(--soft)]">Not included</th>
            {shown.map((plan) => (
              <td key={plan.id} className="py-4 px-4 align-top">
                <PlanList items={plan.excludes ?? []} empty="Not listed yet" tone="soft" />
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row" className="py-4 text-left font-medium text-sm text-[var(--soft)]">
              <span className="sr-only">Next step</span>
            </th>
            {shown.map((plan) => (
              <td key={plan.id} className="py-4 px-4 align-top">
                <QuoteLink plan={plan} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/* Phones: each plan is a ruled block, stacked */}
      <div className="md:hidden space-y-6">
        {shown.map((plan) => (
          <section key={plan.id} aria-label={plan.name} className={`border-t border-b ${rule} py-5`}>
            <h3 className="font-bricolage text-xl font-semibold m-0 mb-3">{plan.name}</h3>
            <dl className="m-0 font-instrument">
              <div className={`flex justify-between gap-4 py-2 border-b border-dashed ${rule}`}>
                <dt className="text-sm text-[var(--soft)]">Price</dt>
                <dd className="m-0 font-mono text-xl font-bold text-right">
                  <PlanPrice plan={plan} />
                </dd>
              </div>
              <div className={`flex justify-between gap-4 py-2 border-b border-dashed ${rule}`}>
                <dt className="text-sm text-[var(--soft)]">Unit</dt>
                <dd className="m-0 font-mono text-sm text-right">
                  {plan.unit}
                  {plan.gst && <span className="block text-xs text-[var(--soft)]">GST {plan.gst}</span>}
                </dd>
              </div>
              <div className={`py-2 border-b border-dashed ${rule}`}>
                <dt className="text-sm text-[var(--soft)] mb-1">Included</dt>
                <dd className="m-0">
                  <PlanList items={plan.includes} empty="Not listed yet" tone="ink" />
                </dd>
              </div>
              <div className={`py-2 border-b border-dashed ${rule}`}>
                <dt className="text-sm text-[var(--soft)] mb-1">Not included</dt>
                <dd className="m-0">
                  <PlanList items={plan.excludes ?? []} empty="Not listed yet" tone="soft" />
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <QuoteLink plan={plan} />
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
