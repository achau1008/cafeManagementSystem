"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import { authApi } from "../api/auth.api";
import { getApiErrorMessage } from "@/lib/api-error";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (isLoading) return;

    setError("");
    setSuccess("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const email = String(
      formData.get("email") ?? "",
    ).trim();

    const password = String(
      formData.get("password") ?? "",
    );

    const rememberMe = formData.has("rememberMe");

    // Frontend validation

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setIsLoading(true);

      await authApi.login({
        email,
        password,
        rememberMe,
      });

      setSuccess("Signed in successfully.");

      form.reset();
      setShowPassword(false);

      /*
       * Dashboard navigation will be added
       * when the dashboard routes and backend
       * authentication are ready.
       *
       * The backend will determine the
       * authenticated user's role.
       */
    } catch (error: unknown) {
      setError(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-auth-enter">
      {/* Form heading */}

      <div className="auth-section-gap">
        <p
          className="
            mb-2 text-[10px] font-semibold
            uppercase tracking-[0.22em]
            text-brand-primary
          "
        >
          Staff &amp; Administration
        </p>

        <h1
          className="
            auth-heading font-semibold
            tracking-tight text-white
          "
        >
          Welcome back.
        </h1>

        <p className="mt-2 text-sm text-muted">
          Sign in to your café management workspace.
        </p>
      </div>

      {/* Login form */}

      <form
        method="post"
        onSubmit={handleSubmit}
        className="auth-form flex flex-col"
        aria-busy={isLoading}
      >
        {/* Email address */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="text-sm font-medium text-slate-200"
          >
            Email address
          </label>

          <div
            className="
              auth-input-wrapper
              flex items-center gap-3
              rounded-input border border-white/15
              bg-white/[0.04] px-3.5
              transition-colors
              focus-within:border-brand-primary/70
              focus-within:ring-2
              focus-within:ring-brand-primary/10
            "
          >
            <Mail
              size={18}
              strokeWidth={1.7}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
              disabled={isLoading}
              className="
                auth-input min-w-0 w-full
                bg-transparent text-sm text-white
                outline-none placeholder:text-muted/80
                disabled:opacity-60
              "
            />
          </div>
        </div>

        {/* Password */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="text-sm font-medium text-slate-200"
          >
            Password
          </label>

          <div
            className="
              auth-input-wrapper
              flex items-center gap-3
              rounded-input border border-white/15
              bg-white/[0.04] px-3.5
              transition-colors
              focus-within:border-brand-primary/70
              focus-within:ring-2
              focus-within:ring-brand-primary/10
            "
          >
            <LockKeyhole
              size={18}
              strokeWidth={1.7}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled={isLoading}
              className="
                auth-input min-w-0 w-full
                bg-transparent text-sm text-white
                outline-none placeholder:text-muted/80
                disabled:opacity-60
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              disabled={isLoading}
              className="
                shrink-0 rounded p-1 text-muted
                transition-colors hover:text-white
                focus-visible:outline-2
                focus-visible:outline-brand-primary
              "
            >
              {showPassword ? (
                <EyeOff size={18} aria-hidden="true" />
              ) : (
                <Eye size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me */}

        <div className="flex items-center justify-between">
          <label
            htmlFor="rememberMe"
            className="
              flex cursor-pointer select-none
              items-center gap-2
              text-sm text-slate-300
            "
          >
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              disabled={isLoading}
              className="
                h-4 w-4 cursor-pointer
                rounded accent-brand-primary
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-brand-primary
              "
            />

            Remember me
          </label>
        </div>

        {/* Error message */}

        {error && (
          <div
            role="alert"
            className="
              flex items-start gap-2
              rounded-lg border border-red-500/20
              bg-red-500/10 px-3 py-2.5
              text-xs leading-relaxed text-red-300
            "
          >
            <CircleAlert
              size={16}
              className="shrink-0"
              aria-hidden="true"
            />

            <span>{error}</span>
          </div>
        )}

        {/* Success message */}

        {success && (
          <div
            role="status"
            className="
              flex items-start gap-2
              rounded-lg border border-emerald-500/20
              bg-emerald-500/10 px-3 py-2.5
              text-xs leading-relaxed text-emerald-300
            "
          >
            <CircleCheck
              size={16}
              className="shrink-0"
              aria-hidden="true"
            />

            <span>{success}</span>
          </div>
        )}

        {/* Submit button */}

        <button
          type="submit"
          disabled={isLoading}
          className="
            auth-button
            flex w-full items-center justify-center
            gap-2.5 rounded-input
            bg-linear-to-r
            from-brand-primary to-[#20b5c4]
            px-4 text-sm font-semibold
            text-brand-dark
            shadow-[0_8px_25px_rgba(0,201,220,0.12)]
            transition-all duration-200
            hover:brightness-110
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-brand-primary
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {isLoading ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin"
                aria-hidden="true"
              />

              Signing in...
            </>
          ) : (
            <>
              Sign In

              <ArrowRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      {/* Registration navigation */}

      <p className="mt-4 text-center text-sm text-muted">
        New to the team?{" "}

        <Link
          href="/cafeManagementOS/enroll"
          className="
            font-semibold text-brand-primary
            transition-colors
            hover:text-cyan-300 hover:underline
          "
        >
          Request access
        </Link>
      </p>
    </div>
  );
}