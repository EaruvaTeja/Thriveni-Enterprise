'use client'

import React, { useEffect, useId, useRef, useState } from 'react'

// The dropdown the finals use on phones for prices and FAQ topics (.tsel). A button opens a list of options;
// arrows, Home, End and Escape work as in a listbox.

export type TopicItem = { key: string; label: string }

export function TopicSelect({ items, value, onPick, label }: { items: TopicItem[]; value: string; onPick: (key: string) => void; label: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [])

  const options = () => [...(list.current?.querySelectorAll<HTMLElement>('.tsel-o') ?? [])]

  const onKey = (e: React.KeyboardEvent) => {
    const o = options()
    const cur = (e.target as HTMLElement).closest<HTMLElement>('.tsel-o')
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
      btn.current?.focus()
    } else if (e.key === 'ArrowDown' && e.target === btn.current) {
      e.preventDefault()
      setOpen(true)
      requestAnimationFrame(() => (list.current?.querySelector<HTMLElement>('[aria-selected=true]') ?? options()[0])?.focus())
    } else if (cur && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault()
      o[(o.indexOf(cur) + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length]?.focus()
    } else if (cur && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault()
      ;(e.key === 'Home' ? o[0] : o[o.length - 1])?.focus()
    }
  }

  return (
    // F22 C-19: the list also closes when focus leaves the control (Tab out), not only on Escape or a tap outside.
    <div
      className="tsel"
      ref={root}
      onKeyDown={onKey}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      {/* F22 C-18: the name is the label plus the chosen value, so a screen reader hears the current choice. */}
      <button type="button" className="tsel-btn" ref={btn} aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}-label ${id}-value`} onClick={() => setOpen((v) => !v)}>
        <span id={`${id}-label`} hidden>
          {label}
        </span>
        <span id={`${id}-value`} className="tsel-l">{(items.find((i) => i.key === value) ?? items[0]).label}</span>
        <svg className="tsel-chev" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="tsel-list" role="listbox" aria-label={label} ref={list} hidden={!open}>
        {items.map((i) => (
          <button
            key={i.key}
            type="button"
            role="option"
            className="tsel-o"
            data-k={i.key}
            aria-selected={i.key === value}
            onClick={() => {
              setOpen(false)
              onPick(i.key)
              btn.current?.focus()
            }}
          >
            <span>{i.label}</span>
            <i className="tsel-d" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
