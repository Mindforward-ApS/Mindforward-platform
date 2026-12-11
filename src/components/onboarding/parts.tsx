"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";

// Building blocks of the approved onboarding (Marco 2026-12-11): white bordered fields (8px), big answer cards that
// are real radio inputs (10px, grey when chosen, never orange), the family's black button (8px) that disables itself
// while the form is pending.

export const fieldClass =
  "h-[clamp(40px,5.6vh,48px)] w-full rounded-[8px] border border-web-line-strong bg-web-white px-4 text-[0.9375rem] text-web-ink outline-none transition placeholder:text-web-muted/70 focus:border-web-ink focus:ring-2 focus:ring-web-ink/10 aria-[invalid=true]:border-[#b42318]";

export function Field({ label, className = "", ...p }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`grid content-start gap-[clamp(3px,0.6vh,6px)] text-[0.875rem] font-medium text-web-ink ${className}`}>
      {label}
      <input {...p} className={fieldClass} />
    </label>
  );
}

const CHOSEN = "border-web-stage-muted bg-[#f4f2f1]";
const OPEN = "border-web-line-strong bg-web-white hover:border-web-stage-muted/50";

export function Choice({
  name,
  value,
  checked,
  onSelect,
  title,
  sub,
  icon,
  badge,
  required,
  bareIcon,
}: {
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  title: string;
  sub?: string;
  icon?: ReactNode;
  badge?: string;
  required?: boolean;
  /** The icon without the grey box around it (tool logos). */
  bareIcon?: boolean;
}) {
  return (
    <label className={`flex w-full cursor-pointer items-center gap-5 rounded-[10px] border-[1.5px] p-[clamp(12px,2.2vh,20px)] text-left transition has-focus-visible:ring-2 has-focus-visible:ring-web-ink/20 ${checked ? CHOSEN : OPEN}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} required={required} className="sr-only" />
      {icon && (
        <span aria-hidden="true" className={`hidden size-[clamp(44px,6.2vh,56px)] shrink-0 place-items-center rounded-[8px] text-web-ink sm:grid ${bareIcon ? "" : checked ? "bg-[#e9e5e3]" : "bg-[#f3eeeb]"}`}>
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2.5 text-[1.125rem] leading-tight font-semibold text-web-ink">
          {title}
          {badge && <span className="rounded-[4px] bg-[#141416]/[0.06] px-2.5 py-0.5 text-[0.75rem] font-semibold text-web-ink/75">{badge}</span>}
        </span>
        {sub && <span className="mt-1 block text-[0.9375rem] leading-snug text-web-muted">{sub}</span>}
      </span>
      <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${checked ? "border-web-muted" : "border-web-line-strong"}`}>
        {checked && <span className="size-3 rounded-full bg-web-muted" />}
      </span>
    </label>
  );
}

/** Same look as Choice, but a link (for choices that navigate). */
export function ChoiceLinkBody({ title, sub, icon }: { title: string; sub?: string; icon?: ReactNode }) {
  return (
    <>
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-[1.125rem] font-semibold text-web-ink">{title}</span>
        {sub && <span className="mt-1 block text-[0.9375rem] text-web-muted">{sub}</span>}
      </span>
      <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-web-line-strong" />
    </>
  );
}

export const choiceLinkClass =
  "flex w-full items-center gap-5 rounded-[10px] border-[1.5px] border-web-line-strong bg-web-white p-[clamp(12px,2.2vh,20px)] text-left transition hover:border-web-stage-muted/50 focus-visible:ring-2 focus-visible:ring-web-ink/20 focus-visible:outline-none";

/** The family's black button. */
export const PRIMARY_CLASS =
  "group flex h-[clamp(44px,6vh,56px)] w-full items-center justify-center gap-2 rounded-[8px] bg-[#201613] text-[1rem] font-semibold text-web-white transition hover:bg-[#2e1f1c] disabled:opacity-40";

export function Primary({ children, disabled, name, value, arrow = true }: { children: ReactNode; disabled?: boolean; name?: string; value?: string; arrow?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" name={name} value={value} disabled={disabled || pending} aria-disabled={disabled || pending} className={PRIMARY_CLASS}>
      {children}
      {arrow && <ArrowRightIcon size={18} weight="bold" aria-hidden="true" className="transition-transform group-enabled:group-hover:translate-x-0.5" />}
    </button>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-[8px] border border-[#b42318]/25 bg-[#fdf3f2] px-4 py-3 text-[0.875rem] text-[#b42318]">
      {children}
    </p>
  );
}

export function SoftNote({ children, role }: { children: ReactNode; role?: "status" }) {
  return (
    <p role={role} className="rounded-[10px] bg-web-white p-4 text-[0.875rem] text-web-muted ring-1 ring-web-line">
      {children}
    </p>
  );
}

export function IconCircle({ children }: { children: ReactNode }) {
  return <span className="grid size-10 shrink-0 place-items-center rounded-full bg-web-bg text-web-ink ring-1 ring-web-line">{children}</span>;
}

/** "ELLER" between the e-mail form and Google/Microsoft. */
export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.08em] text-web-muted uppercase">
      <span className="h-px flex-1 bg-web-line-strong" />
      {children}
      <span className="h-px flex-1 bg-web-line-strong" />
    </div>
  );
}
