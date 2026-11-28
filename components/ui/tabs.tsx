import React from 'react'

export interface TabItem {
  id: string
  label: string
}

export interface TabsProps {
  tabs: TabItem[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = '' }) => {
  return (
    <div
      role="tablist"
      aria-label="Service tabs"
      className={`inline-flex items-center gap-1.5 p-1 bg-[var(--paper)] rounded-full border border-[var(--line)] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative h-[34px] px-5 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-[44px] ${
              isActive
                ? 'bg-[var(--ink)] text-[var(--white)]'
                : 'text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)]/50'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              {tab.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--green)] inline-block"
                />
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
