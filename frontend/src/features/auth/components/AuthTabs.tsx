import Link from "next/link";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";

interface AuthTabsProps {
  active: "login" | "signup";
}

const tabs = [
  {
    label: "Sign In",
    value: "login",
    href: ROUTES.AUTH.LOGIN,
  },
  {
    label: "Sign Up",
    value: "signup",
    href: ROUTES.AUTH.SIGNUP,
  },
] as const;

export default function AuthTabs({
  active,
}: AuthTabsProps) {
  return (
    <nav
      aria-label="Authentication navigation"
      className="
        auth-tabs grid grid-cols-2 gap-1
        rounded-full border border-white/15
        bg-black/10 p-1
      "
    >
      {tabs.map((tab) => (
        <Link
          key={tab.value}
          href={tab.href}
          aria-current={
            active === tab.value ? "page" : undefined
          }
          className={cn(
            "flex min-h-9 items-center justify-center",
            "rounded-full border border-transparent",
            "text-sm font-medium",
            "transition-all duration-200",
            "focus-visible:outline-2",
            "focus-visible:outline-brand-primary",
            active === tab.value
              ? `
                border-brand-primary/70
                bg-brand-primary/10 text-white
                shadow-[0_0_18px_rgba(0,201,220,0.12)]
              `
              : "text-muted hover:text-white"
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}