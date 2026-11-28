import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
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
            "h-12 w-full px-4 rounded-[12px] bg-[var(--white)] border font-instrument text-base text-[var(--ink)] placeholder:text-[var(--soft)]/60 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-1",
            error ? "border-[var(--error)]" : "border-[var(--field-line)] hover:border-[var(--ink)]",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <span className="font-instrument text-xs text-[var(--error)] mt-0.5">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
