import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-instrument font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 active:scale-[0.97] cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-[var(--ink)] text-[var(--white)] hover:bg-[#2B3B34]",
        secondary: "bg-[var(--white)] text-[var(--ink)] border border-[var(--field-line)] hover:bg-[#F4F6F1]",
        deep: "bg-[var(--deep)] text-[var(--white)] hover:opacity-90",
      },
      size: {
        default: "h-12 px-6 text-base",
        header: "h-10 px-5 text-sm",
        sm: "h-9 px-4 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
