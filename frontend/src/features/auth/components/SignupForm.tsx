"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import { authApi } from "../api/auth.api";
import { getApiErrorMessage } from "@/lib/api-error";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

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

    const fullName = String(
      formData.get("fullName") ?? "",
    ).trim();

    const email = String(
      formData.get("email") ?? "",
    ).trim();

    const password = String(
      formData.get("password") ?? "",
    );

    const confirmPassword = String(
      formData.get("confirmPassword") ?? "",
    );

    // Frontend validation

    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (fullName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);

      await authApi.register({
        fullName,
        email,
        password,
      });

      setSuccess(
        "Your access request has been submitted successfully. " +
          "Please wait for administrator approval.",
      );

      form.reset();

      setShowPassword(false);
      setShowConfirmPassword(false);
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
          Staff registration
        </p>

        <h1
          className="
            auth-heading font-semibold
            tracking-tight text-white
          "
        >
          Join your team.
        </h1>

        <p className="mt-2 text-sm text-muted">
          Request access to your café workspace.
        </p>
      </div>

      {/* Registration form */}

      <form
        method="post"
        onSubmit={handleSubmit}
        className="auth-form flex flex-col"
        aria-busy={isLoading}
      >
        {/* Full name */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="fullName"
            className="text-sm font-medium text-slate-200"
          >
            Full name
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
            <UserRound
              size={18}
              strokeWidth={1.7}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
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

        {/* Email address */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="signup-email"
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
              id="signup-email"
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
            htmlFor="signup-password"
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
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
              disabled={isLoading}
              aria-describedby="password-hint"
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

          <p
            id="password-hint"
            className="text-[11px] text-muted"
          >
            Use at least 8 characters.
          </p>
        </div>

        {/* Confirm password */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-slate-200"
          >
            Confirm password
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
              id="confirmPassword"
              name="confirmPassword"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm your password"
              autoComplete="new-password"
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
                setShowConfirmPassword(
                  (previous) => !previous,
                )
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirmation password"
                  : "Show confirmation password"
              }
              disabled={isLoading}
              className="
                shrink-0 rounded p-1 text-muted
                transition-colors hover:text-white
                focus-visible:outline-2
                focus-visible:outline-brand-primary
              "
            >
              {showConfirmPassword ? (
                <EyeOff size={18} aria-hidden="true" />
              ) : (
                <Eye size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Administrator approval notice */}

        <div
          className="
            flex items-start gap-2.5
            rounded-lg
            border border-brand-accent/20
            bg-brand-accent/[0.05]
            px-3 py-2.5
          "
        >
          <ShieldCheck
            size={17}
            strokeWidth={1.7}
            className="mt-0.5 shrink-0 text-brand-accent"
            aria-hidden="true"
          />

          <div>
            <p
              className="
                text-xs font-medium text-brand-accent
              "
            >
              Administrator approval required
            </p>

            <p
              className="
                mt-1 text-[11px]
                leading-relaxed text-muted
              "
            >
              Your account will be activated once an
              administrator approves your request.
            </p>
          </div>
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

              Submitting request...
            </>
          ) : (
            <>
              Request Access

              <ArrowRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      {/* Sign-in navigation */}

      <p className="mt-4 text-center text-sm text-muted">
        Already have an account?{" "}

        <Link
          href="/cafeManagementOS/access"
          className="
            font-semibold text-brand-primary
            transition-colors
            hover:text-cyan-300 hover:underline
          "
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}