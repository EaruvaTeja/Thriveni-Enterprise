import React from 'react'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
    const reactId = React.useId()
    const errorId = `${textareaId ?? reactId}-error`

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-[var(--soft)] select-none">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={`w-full min-h-[120px] rounded-[12px] bg-[var(--white)] p-4 text-base text-[var(--ink)] border border-[var(--field-line)] transition-colors duration-200 placeholder:text-[var(--soft)]/50 focus:outline-none focus:border-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--ink)] resize-y ${
            error ? 'border-[var(--error)] focus:border-[var(--error)]' : ''
          } ${className}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {error && <span id={errorId} className="text-xs text-[var(--error)] font-medium">{error}</span>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
