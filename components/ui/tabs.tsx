'use client'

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
  // F22 C-20: the name of this tab list, so each use is announced with its own name.
  label?: string
}

/* Press feedback from plan 6.4: a green circle from the press point, 650 ms, removed afterwards. */
/* The clip layer is its own element, so the button itself can keep its 44 px touch extension unclipped. */
function ripple(clip: HTMLElement | null, x: number, y: number) {
  if (!clip) return
  const box = clip.getBoundingClientRect()
  const size = Math.max(box.width, box.height) * 2
  const dot = document.createElement('span')
  dot.className = 'rp'
  dot.style.cssText = `width:${size}px;height:${size}px;left:${x - box.left - size / 2}px;top:${y - box.top - size / 2}px`
  clip.appendChild(dot)
  window.setTimeout(() => dot.remove(), 650)
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = '', label = 'Tabs' }) => {
  // F22 C-20: arrows, Home and End move between tabs and select them, and only the selected tab is in the Tab order.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const list = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
    const index = list.indexOf(document.activeElement as HTMLButtonElement)
    if (index < 0) return
    let next = -1
    if (event.key === 'ArrowRight') next = (index + 1) % list.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + list.length) % list.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = list.length - 1
    if (next < 0) return
    event.preventDefault()
    list[next].focus()
    onChange(tabs[next].id)
  }
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`inline-flex max-w-full flex-wrap items-center gap-1.5 p-1 bg-[var(--paper)] rounded-full border border-[var(--line)] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onPointerDown={(event) =>
              ripple(
                event.currentTarget.querySelector<HTMLElement>('[data-ripple-clip]'),
                event.clientX,
                event.clientY,
              )
            }
            className={`relative h-[34px] px-5 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-[44px] before:absolute before:inset-x-0 before:-inset-y-[5px] before:content-[''] ${
              isActive
                ? 'bg-[var(--ink)] text-[var(--white)]'
                : 'text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)]/50'
            }`}
          >
            <span
              data-ripple-clip
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            />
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
