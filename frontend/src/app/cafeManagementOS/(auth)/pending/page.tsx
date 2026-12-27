import type { Metadata } from "next";
import Link from "next/link";

import {
  Clock3,
  ArrowLeft,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Approval Pending",
};

export default function PendingPage() {
  return (
    <div
      className="
        animate-auth-enter flex flex-col
        items-center gap-6 py-6 text-center
      "
    >
      {/* Status icon */}

      <div
        className="
          flex h-24 w-24 items-center
          justify-center rounded-full
          border border-brand-accent/25
          bg-brand-accent/8
          text-brand-accent
          shadow-[0_0_40px_rgba(244,186,104,0.08)]
        "
      >
        <Clock3
          size={40}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      {/* Status heading */}

      <div>
        <p
          className="
            mb-3 text-[10px] font-semibold
            uppercase tracking-[0.24em]
            text-brand-accent
          "
        >
          Account review
        </p>

        <h1
          className="
            text-3xl font-semibold
            tracking-tight text-white
          "
        >
          Approval pending.
        </h1>

        <p
          className="
            mt-4 text-sm leading-relaxed
            text-muted
          "
        >
          Your administrator must approve your
          account before you can access the
          café workspace.
        </p>
      </div>

      {/* Approval status */}

      <div
        className="
          inline-flex items-center gap-2
          rounded-full border
          border-brand-accent/20
          bg-brand-accent/5 px-4 py-2.5
          text-xs font-medium
          text-brand-accent
        "
      >
        <span
          aria-hidden="true"
          className="
            h-2 w-2 rounded-full
            bg-brand-accent
          "
        />

        Awaiting administrator approval
      </div>

      {/* Back to login */}

      <Link
        href={ROUTES.AUTH.LOGIN}
        className="
          flex min-h-[54px] w-full
          items-center justify-center
          gap-3 rounded-input
          border border-white/15
          bg-white/5 px-5 py-3
          text-sm font-semibold text-white
          transition-all duration-200
          hover:border-brand-primary/40
          hover:bg-white/10
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-brand-primary
        "
      >
        <ArrowLeft
          size={18}
          aria-hidden="true"
        />

        Back to Sign In
      </Link>

      <p
        className="
          text-xs leading-relaxed
          text-muted
        "
      >
        Contact your administrator for assistance.
      </p>
    </div>
  );
}