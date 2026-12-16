"use client";

// A locked module or level (Marco 2026-12-16): the card keeps its size, its content is blurred and greyed, and a lock
// with one short line sits on top. Nothing inside can be clicked, hovered or focused (`inert`), and the lock itself is
// not a button. Switched off with KURSER_LAAST_SLOER=0 (then the old look is shown).
import type { ReactNode } from "react";
import { LockSimpleIcon } from "@phosphor-icons/react";
import { moduleGate, type ExamMeta } from "@/lib/kurser-eksamen";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

/** The short line under the lock for a module that cannot be opened yet, or null when it is open. */
export function useLockLabel(exams: readonly ExamMeta[], done: readonly string[], maxOpen: number, introOnly = false) {
  const tc = useT().learn.course;
  return (nr: number, level: number): string | null => {
    const gate = moduleGate(nr, level, exams, done, maxOpen, introOnly);
    if (!gate) return null;
    return gate.kind === "closed" ? tc.opensSoon : format(tc.passExamFirst, { level: gate.exam.level });
  };
}

export function LaastSloer({
  label,
  name,
  className = "",
  innerClassName = "",
  top = false,
  children,
}: {
  label: string;
  /** The card's title for screen readers (the blurred content is hidden from them). */
  name?: string;
  /** The card frame (border, background, padding): stays sharp. */
  className?: string;
  /** Layout of the content inside the frame: this part is blurred. */
  innerClassName?: string;
  /** Tall cards: on phones the lock sits near the top, so it is seen before scrolling past the card. */
  top?: boolean;
  children: ReactNode;
}) {
  return (
    <div aria-disabled="true" data-testid="laast-modul" className={`relative overflow-hidden ${className}`}>
      <div inert className={`pointer-events-none select-none blur-[6px] saturate-[.55] ${innerClassName}`}>
        {children}
      </div>
      <div className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 px-4 text-center ${top ? "max-lg:justify-start max-lg:pt-12" : ""}`}>
        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-white text-heading shadow-[0_2px_12px_rgba(20,20,22,0.16)] ring-1 ring-[#e6e6e9]">
          <LockSimpleIcon size={18} weight="bold" />
        </span>
        <span className="rounded-full bg-pf-white px-2.5 py-0.5 text-[13px] font-semibold text-heading/80">
          {name && <span className="sr-only">{name}: </span>}
          {label}
        </span>
      </div>
    </div>
  );
}
