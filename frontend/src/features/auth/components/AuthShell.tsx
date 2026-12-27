import type { ReactNode } from "react";

import { ShieldCheck } from "lucide-react";

import AuthHero from "./AuthHero";

interface AuthShellProps {
  children: ReactNode;
}

export default function AuthShell({
  children,
}: AuthShellProps) {
  return (
    <main
      className="
        auth-theme relative isolate
        grid min-h-dvh grid-cols-1
        bg-brand-dark text-foreground

        lg:h-dvh
        lg:min-h-0
        lg:grid-cols-[55%_45%]
        lg:grid-rows-[minmax(0,1fr)]
        lg:overflow-hidden

        xl:grid-cols-[57%_43%]
      "
    >
      {/* =====================================
          Full-screen ambient background
          ===================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-20 overflow-hidden
        "
      >
        {/* Cyan ambient lighting */}

        <div
          className="
            absolute -right-40 -top-40
            h-[440px] w-[440px]
            rounded-full
            bg-brand-primary/10
            blur-[120px]
          "
        />

        {/* Gold ambient lighting */}

        <div
          className="
            absolute -bottom-40 -right-32
            h-[350px] w-[350px]
            rounded-full
            bg-brand-accent/10
            blur-[110px]
          "
        />
      </div>

      {/* =====================================
          Branding and café background
          ===================================== */}

      <AuthHero />

      {/* =====================================
          Authentication workspace
          ===================================== */}

      <section
        aria-label="Account authentication"
        className="
          relative z-10
          min-h-0 min-w-0
          px-5 py-4

          sm:px-8

          lg:h-full
          lg:overflow-y-auto
          lg:px-8 lg:py-4

          xl:px-12
        "
      >
        {/* Vertically centered card */}

        <div
          className="
            flex min-h-full flex-col
            items-center justify-center
          "
        >
          <div
            className="
              auth-card relative
              w-full max-w-[490px]
              shrink-0
              rounded-card
              border border-white/15

              bg-linear-to-br
              from-[#173541]/85
              via-[#0b222c]/90
              to-[#081b24]/95

              shadow-[0_30px_100px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
            "
          >
            {/* Top edge highlight */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-x-10 top-0 h-px
                bg-linear-to-r
                from-transparent
                via-brand-primary/60
                to-transparent
              "
            />

            {/* Login / Signup / Pending approval */}

            {children}

            {/* Security footer */}

            <footer
              className="
                mt-4 flex items-center
                justify-center gap-2
                border-t border-white/10
                pt-3 text-xs text-muted
              "
            >
              <ShieldCheck
                size={16}
                strokeWidth={1.7}
                className="text-brand-primary"
                aria-hidden="true"
              />

              <span>
                Authorized personnel only
              </span>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}