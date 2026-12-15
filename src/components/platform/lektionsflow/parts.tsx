"use client";

// Small building blocks for lesson flow v2: Sofia's bubble (Sofia is the tutor in the courses, Marco 2026-12-06), the segmented step bar, typed text and keyboard-friendly
// segmented controls (tablist / radiogroup with arrow keys).
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CheckIcon } from "@phosphor-icons/react";
import { BAR } from "@/components/platform/gamification/tokens";
import { useT } from "@/components/i18n/I18nProvider";

/** The four steps; the names are in t.learn.flow.steps. */
export const STEPS = ["learn", "try", "quiz", "done"] as const;

/** Segmented progress with the step names under it; the active step is orange, done steps have a tick. */
export function StepBar({ at }: { at: number }) {
  const tt = useT().learn;
  return (
    <ol aria-label={tt.lesson.stepsAria} className="grid shrink-0 grid-cols-4 gap-2">
      {STEPS.map((t, i) => {
        const done = i < at, now = i === at;
        return (
          <li key={t} aria-current={now ? "step" : undefined} className="min-w-0">
            <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[#ececef]">
              <span className="block h-full rounded-full" style={{ width: done || now ? "100%" : "0%", background: now ? BAR : done ? "#141416" : undefined, opacity: done ? 0.75 : 1 }} />
            </span>
            <span className={`mt-1.5 flex items-center gap-1 text-[12.5px] ${now ? "font-bold text-heading" : done ? "font-medium text-heading/75" : "text-heading/60"}`}>
              {done && <CheckIcon size={12} weight="bold" aria-hidden />}
              {i + 1}. {tt.flow.steps[t]}
              <span className="sr-only">{done ? tt.common.stepDone : now ? tt.common.stepNow : ""}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Sofia, the tutor in the courses: one short line per step, reacting to what the learner does. Polite live region.
 * `full`: Sofia full body in the grey beside the lesson, the speech bubble above her head (Marco 2026-12-07). */
export function TutorBubble({ line, full = false, figure }: { line: string; full?: boolean; figure?: ReactNode }) {
  const t = useT();
  const bubble = (
    <p aria-live="polite" className={`relative w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3.5 py-2.5 text-[13.5px] leading-snug shadow-[0_10px_30px_-18px_rgba(26,15,12,.45)] ${full ? "" : "min-w-0 flex-1"}`}>
      <span className="sr-only">{t.learn.flow.sofiaPrefix}</span>
      {line}
      {full && <span aria-hidden className="absolute -bottom-[7px] left-1/2 size-3.5 -translate-x-1/2 rotate-45 border-b border-r border-[var(--pf-ebe4e0)] bg-pf-white" />}
    </p>
  );
  if (!full) return <div data-testid="tutor">{bubble}</div>;
  return (
    <div className="flex h-full min-h-0 flex-col items-center gap-3" data-testid="tutor">
      {bubble}
      <div className="relative min-h-0 w-full flex-1">
        {figure}
      </div>
    </div>
  );
}

/** Types the text out (respects calm mode: shown at once). The full text is in the DOM for screen readers. */
export function Typed({ text, calm, onDone }: { text: string; calm: boolean; onDone?: () => void }) {
  const [n, setN] = useState(calm ? text.length : 0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (calm) {
      done.current?.();
      return;
    }
    let i = 0;
    const step = Math.max(2, Math.round(text.length / 90));
    const t = window.setInterval(() => {
      i = Math.min(text.length, i + step);
      setN(i);
      if (i >= text.length) {
        window.clearInterval(t);
        done.current?.();
      }
    }, 18);
    return () => window.clearInterval(t);
  }, [text, calm]);
  const shown = calm ? text : text.slice(0, n);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className={`whitespace-pre-line ${!calm && n < text.length ? "lf-caret" : ""}`}>{shown}</span>
    </>
  );
}

/** Segmented control. role "tablist" (switches a panel) or "radiogroup" (picks a value); arrow keys move. */
export function Segmented<T extends string>({
  label, value, options, onChange, role, panelId, size = "md",
}: {
  label: string;
  value: T;
  options: readonly { id: T; label: ReactNode }[];
  onChange: (v: T) => void;
  role: "tablist" | "radiogroup";
  panelId?: string;
  size?: "md" | "sm";
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + options.length) % options.length;
    onChange(options[j]!.id);
    refs.current[j]?.focus();
  };
  const item = role === "tablist" ? "tab" : "radio";
  return (
    <div role={role} aria-label={label} className={`inline-flex rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] p-[3px] font-semibold ${size === "sm" ? "text-[12.5px]" : "text-[13.5px]"}`}>
      {options.map((o, i) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role={item}
            {...(role === "tablist" ? { "aria-selected": on, "aria-controls": panelId } : { "aria-checked": on })}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`inline-flex items-center gap-1.5 rounded-[9px] ${size === "sm" ? "h-8 px-3" : "h-9 px-4"} ${on ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.12),0_0_0_1px_rgba(20,20,22,.08)]" : "text-heading/70 hover:text-heading"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
