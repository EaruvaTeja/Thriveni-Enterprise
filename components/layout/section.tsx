import React from 'react'

export interface SectionProps {
  id?: string
  tone?: 'bg' | 'paper'
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export const Section: React.FC<SectionProps> = ({
  id,
  tone = 'bg',
  title,
  subtitle,
  children,
  className = '',
}) => {
  return (
    <section
      id={id}
      className={`py-[clamp(72px,10vw,140px)] px-[clamp(16px,4vw,40px)] transition-colors duration-300 ${
        tone === 'paper' ? 'bg-[var(--paper)]' : 'bg-[var(--bg)]'
      } ${className}`}
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--line)] mb-12">
          <h2 className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold tracking-[-0.04em] leading-[1.0] font-[family-name:var(--font-bricolage)] text-[var(--ink)]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[1.0625rem] text-[var(--soft)] max-w-xl leading-[1.55]">
              {subtitle}
            </p>
          )}
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
