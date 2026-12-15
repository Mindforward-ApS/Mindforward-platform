"use client";

// Submit button in the platform's button family (Marco 2026-12-11): orange (the one main action), black or white.
// Disabled while its form is sending.
import type { ButtonHTMLAttributes } from "react";
import { useFormStatus } from "react-dom";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

export function PfSubmit({ tone = "white", className = "", children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "orange" | "ink" | "white" | "danger" }) {
  const { pending } = useFormStatus();
  const look =
    tone === "orange" ? "text-pf-white" :
    tone === "ink" ? "text-pf-white" :
    tone === "danger" ? "border border-[#e6e6e9] bg-pf-white text-[#b42318] hover:border-[#b42318]/40" :
    "border border-[#e6e6e9] bg-pf-white text-heading hover:border-[#141416]/30";
  const style = tone === "orange" ? { background: ORANGE } : tone === "ink" ? { background: "var(--pf-201613)" } : undefined;
  return (
    <button type="submit" {...rest} aria-disabled={pending} disabled={pending || rest.disabled} style={style} className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold transition disabled:opacity-60 ${look} ${className}`}>
      {children}
    </button>
  );
}

/** A submit button whose look the page sets itself; only adds "disabled while sending". */
export function PfSubmitBare({ disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { pending } = useFormStatus();
  return <button type="submit" aria-disabled={pending} disabled={pending || disabled} {...props} />;
}
