"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { darkButton, lightButton, type FamilySize } from "./family";

type Props = { children: ReactNode; size?: FamilySize; className?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "type">;

/** Black submit button; disables itself while its form is pending, so a double click cannot submit twice. */
export function DarkSubmit({ children, size = "auth", className = "", disabled, ...rest }: Props) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || disabled} aria-disabled={pending || disabled} className={darkButton(size, className)} {...rest}>
      {children}
    </button>
  );
}

/** White submit button with the same pending guard. */
export function LightSubmit({ children, size = "auth", className = "", disabled, ...rest }: Props) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || disabled} aria-disabled={pending || disabled} className={lightButton(size, className)} {...rest}>
      {children}
    </button>
  );
}
