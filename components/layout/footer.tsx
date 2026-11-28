import React from 'react'

export interface FooterProps {
  className?: string
}

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={`relative border-t border-[var(--line)] bg-[var(--bg)] px-[clamp(16px,4vw,40px)] py-[clamp(48px,8vh,96px)] ${className}`}>
      <div className="max-w-[1360px] mx-auto flex flex-col justify-between items-start gap-12">
        {/* Interactive Wordmark */}
        <div
          className="font-bricolage text-[clamp(4rem,14vw,12rem)] font-bold tracking-[-0.05em] flex flex-wrap gap-0 text-[var(--ink)] select-none"
          role="img"
          aria-label="Thriveni"
        >
          {['T', 'h', 'r', 'i', 'v', 'e', 'n', 'i'].map((char, index) => (
            <span
              key={index}
              className="inline-block transition-transform duration-300 ease-[var(--ease)] hover:-translate-y-3 hover:text-[var(--green)] cursor-default"
            >
              {char}
            </span>
          ))}
        </div>

        {/* Footer Bottom info */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-8 border-t border-[var(--line)] text-sm text-[var(--soft)] font-instrument">
          <p className="m-0">
            © {currentYear} Thriveni Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-[var(--ink)] transition-colors underline underline-offset-4">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-[var(--ink)] transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
