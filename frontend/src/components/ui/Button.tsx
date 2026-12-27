import type { ComponentPropsWithoutRef } from "react";
import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

interface ButtonProps
  extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary" | "outline";
  isLoading?: boolean;
}

const variants = {
  primary: `
    bg-linear-to-r from-brand-primary to-[#22b7c7]
    text-brand-dark
    shadow-[0_6px_24px_rgba(0,201,220,0.15)]
    hover:shadow-[0_6px_30px_rgba(0,201,220,0.3)]
    hover:brightness-110
  `,

  secondary: `
    border border-white/15
    bg-white/8 text-white
    hover:bg-white/12
  `,

  outline: `
    border border-brand-primary/40
    bg-transparent text-brand-primary
    hover:bg-brand-primary/10
  `,
};

export default function Button({
  children,
  className,
  variant = "primary",
  isLoading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        "auth-button inline-flex items-center justify-center",
        "gap-3 rounded-input px-6 py-2",
        "text-sm font-semibold tracking-wide",
        "cursor-pointer transition-all duration-200",
        "motion-safe:hover:-translate-y-0.5",
        "active:translate-y-0",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        "focus-visible:outline-brand-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "disabled:transform-none",
        variants[variant],
        className
      )}
    >
      {isLoading && (
        <LoaderCircle
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}