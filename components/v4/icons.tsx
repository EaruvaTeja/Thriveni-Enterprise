import React from 'react'

// Line icons of the final designs (24 px grid, stroke set by .te4 .ic svg in te4.css).
export type IconKey = 'solar' | 'construction' | 'drawings' | 'accounts' | 'websites' | 'other'

const PATHS: Record<IconKey, React.ReactNode> = {
  solar: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
    </>
  ),
  construction: (
    <>
      <path d="M3 11l9-7 9 7v9H3z" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  drawings: (
    <>
      <path d="M3 17L17 3l4 4L7 21z" />
      <path d="M7 13l2 2M10 10l2 2M13 7l2 2" />
    </>
  ),
  accounts: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  websites: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
    </>
  ),
  other: (
    <>
      <circle cx="6" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="18" cy="12" r="1.4" />
    </>
  ),
}

export function ServiceIcon({ k }: { k: IconKey }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[k]}
    </svg>
  )
}

export function ArrowIcon() {
  return (
    <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}
