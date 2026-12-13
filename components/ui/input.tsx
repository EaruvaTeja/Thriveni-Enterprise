import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    const reactId = React.useId();
    const errorId = `${inputId ?? reactId}-error`;
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={inputId} className="font-instrument text-sm font-medium text-[var(--ink)]">
            {label}
          </label>
        )}
        <input
          id={inputId}
          className={cn(
            "h-12 w-full px-4 rounded-[12px] bg-[var(--white)] border font-instrument text-base text-[var(--ink)] placeholder:text-[var(--soft)]/60 transition-all duration-200 focus:outline-none focus:border-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--ink)]",
            error ? "border-[var(--error)]" : "border-[var(--field-line)] hover:border-[var(--ink)]",
            className
          )}
          ref={ref}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {error && <span id={errorId} className="font-instrument text-xs text-[var(--error)] mt-0.5">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
