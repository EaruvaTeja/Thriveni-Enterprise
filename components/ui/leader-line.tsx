import React from 'react'

export interface LeaderLineProps {
  label: string
  className?: string
}

export const LeaderLine: React.FC<LeaderLineProps> = ({ label, className = '' }) => {
  return (
    <div className={`flex items-center gap-2 w-full font-mono text-xs text-[var(--soft)] ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--edge)] shrink-0" />
      <span className="h-[1px] flex-grow border-t border-dashed border-[var(--edge)]" />
      <span className="shrink-0 uppercase tracking-wider">{label}</span>
    </div>
  )
}
