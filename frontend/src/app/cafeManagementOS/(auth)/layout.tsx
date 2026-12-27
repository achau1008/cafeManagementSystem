import type { Metadata } from "next";
import type { ReactNode } from "react";

import AuthShell from "@/features/auth/components/AuthShell";

export const metadata: Metadata = {
  title: {
    default: "Mentroid Café",
    template: "%s | Mentroid Café",
  },

  description:
    "Authorized staff and administrator workspace.",

  robots: {
    index: false,
    follow: false,
  },
};

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return <AuthShell>{children}</AuthShell>;
}