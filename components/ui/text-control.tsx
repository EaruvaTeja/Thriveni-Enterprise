import React from 'react'
import Link from 'next/link'

export interface TextControlProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: React.ReactNode
}

export const TextControl: React.FC<TextControlProps> = ({ href, children, className = '', ...props }) => {
  return (
    <Link
      href={href}
      className={`relative inline-block pb-1 font-medium text-[var(--ink)] group ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--green)]" />
      <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--ink)] transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
    </Link>
  )
}
