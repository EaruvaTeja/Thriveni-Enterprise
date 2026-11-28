'use client'

import React, { useState } from 'react'

export const CallBox: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const done = () => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText('+91 97046 18853').then(done, done)
    } else {
      done()
    }
  }

  return (
    <div className="flex items-stretch mt-5 max-w-[min(100%,430px)] border border-[var(--line)] rounded-xl bg-[var(--white)]/80 overflow-hidden text-sm">
      <code className="flex-1 min-w-0 px-4 py-3 font-mono text-[0.88rem] leading-tight whitespace-nowrap overflow-hidden text-ellipsis text-[var(--ink)]">
        <b className="font-normal text-[var(--soft)] mr-1.5">$</b>
        <a href="tel:+919704618853" className="hover:underline focus-visible:outline-none">
          call +91 97046 18853
        </a>
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="border-0 border-l border-[var(--line)] bg-[var(--ink)]/5 px-4 sm:px-5 cursor-pointer font-medium text-[var(--ink)] hover:bg-[var(--ink)]/10 transition-colors duration-150 focus-visible:outline-none select-none text-xs sm:text-sm"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
