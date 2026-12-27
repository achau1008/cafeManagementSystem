"use client";

import { forwardRef, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import Input from "./Input";

type PasswordInputProps = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  "type" | "icon" | "rightElement"
>;

const PasswordInput = forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(function PasswordInput(props, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      ref={ref}
      type={visible ? "text" : "password"}
      icon={<LockKeyhole size={18} strokeWidth={1.7} />}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          aria-label={
            visible ? "Hide password" : "Show password"
          }
          aria-pressed={visible}
          className="
            flex h-8 w-8 shrink-0 cursor-pointer
            items-center justify-center rounded-lg
            text-muted transition-colors
            hover:bg-white/5 hover:text-brand-primary
            focus-visible:outline-2
            focus-visible:outline-brand-primary
          "
        >
          {visible ? (
            <EyeOff size={18} strokeWidth={1.7} />
          ) : (
            <Eye size={18} strokeWidth={1.7} />
          )}
        </button>
      }
    />
  );
});

export default PasswordInput;