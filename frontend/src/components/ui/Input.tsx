import { forwardRef, useId } from "react";

import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface InputProps
  extends ComponentPropsWithoutRef<"input"> {
  label: string;
  icon?: ReactNode;
  error?: string;
  hint?: string;
  rightElement?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      id,
      label,
      icon,
      error,
      hint,
      rightElement,
      className,
      ...props
    },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const descriptionId =
      error || hint
        ? `${inputId}-description`
        : undefined;

    return (
      <div className="flex w-full flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-slate-200"
        >
          {label}
        </label>

        <div
          className={cn(
            "auth-input-wrapper",
            "group flex items-center gap-3",
            "rounded-input border border-white/15",
            "bg-white/[0.045] px-3.5",
            "transition-all duration-200",
            "hover:border-white/30",
            "focus-within:border-brand-primary/80",
            "focus-within:bg-white/[0.07]",
            "focus-within:ring-4",
            "focus-within:ring-brand-primary/8",
            error &&
              "border-danger/70 focus-within:border-danger focus-within:ring-danger/10"
          )}
        >
          {icon && (
            <span
              aria-hidden="true"
              className="
                shrink-0 text-muted
                transition-colors
                group-focus-within:text-brand-primary
              "
            >
              {icon}
            </span>
          )}

          <input
            {...props}
            id={inputId}
            ref={ref}
            aria-invalid={Boolean(error)}
            aria-describedby={descriptionId}
            className={cn(
              "auth-input",
              "w-full min-w-0",
              "border-none bg-transparent",
              "text-base text-foreground sm:text-sm",
              "outline-none placeholder:text-muted/80",
              "disabled:cursor-not-allowed",
              "autofill:shadow-[0_0_0_1000px_#102b36_inset]",
              className
            )}
          />

          {rightElement}
        </div>

        {(error || hint) && (
          <p
            id={descriptionId}
            className={cn(
              "text-xs leading-snug",
              error ? "text-danger" : "text-muted"
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  }
);

export default Input;