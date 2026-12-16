"use client";

// Accessibility settings (spec 6): larger text, high contrast, dyslexia-friendly, calm mode. Saved on the user and
// applied everywhere (GamificationLayer sets them on <html>). Calm mode also follows prefers-reduced-motion by itself.
import { useEffect, useId, useRef, useState } from "react";
import { WheelchairIcon, XIcon } from "@phosphor-icons/react";
import { updatePreferences } from "@/app/(learner)/gamification-actions";
import { gamification, useGamification, type Prefs } from "./store";
import { ACCENT_TEXT } from "./tokens";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

type Key = "largeText" | "highContrast" | "dyslexia" | "calm";
// Labels and help texts: t.app.a11y.options[key].
const OPTIONS: Key[] = ["largeText", "highContrast", "dyslexia", "calm"];

export function A11ySettings() {
  const prefs = useGamification((s) => s.prefs);
  const ta = useT().app.a11y;
  const [saved, setSaved] = useState("");
  const toggle = async (key: Key) => {
    const value = !prefs[key];
    const patch: Partial<Prefs> = { [key]: value };
    gamification.setPrefs(patch);
    const r = await updatePreferences(patch);
    setSaved(r.ok ? format(value ? ta.savedOn : ta.savedOff, { label: ta.options[key].label }) : ta.error);
  };
  return (
    <div>
      <ul className="flex flex-col gap-2">
        {OPTIONS.map((key) => {
          const o = { key, ...ta.options[key] };
          const on = prefs[o.key];
          return (
            <li key={o.key}>
              <button type="button" role="switch" aria-checked={on} onClick={() => toggle(o.key)} className="flex w-full items-center gap-4 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3 text-left hover:bg-[#f7f7f8]">
                <span className="min-w-0 flex-1">
                  <b className="block text-[14.5px] font-semibold">{o.label}</b>
                  <span className="block text-[13px] text-heading/70">{o.help}</span>
                </span>
                <span className="text-[12.5px] font-semibold" style={{ color: on ? ACCENT_TEXT : undefined }}>{on ? ta.on : ta.off}</span>
                <span aria-hidden className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "" : "bg-[#d4d4d8]"}`} style={on ? { background: ACCENT_TEXT } : undefined}>
                  <span className={`absolute top-0.5 size-5 rounded-full bg-pf-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-2 min-h-5 text-[12.5px] text-heading/70">{saved}</p>
    </div>
  );
}

/** Button + popover for the lesson top bar. */
export function A11yButton() {
  const [open, setOpen] = useState(false);
  const t = useT().app;
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const down = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("mousedown", down);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("mousedown", down);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#141416]/15 bg-pf-white px-3.5 text-[13.5px] font-semibold hover:border-[#141416]/35">
        <WheelchairIcon size={17} weight="bold" />{t.a11y.title}
      </button>
      {open && (
        <div id={id} role="region" aria-label={t.a11y.title} className="absolute right-0 top-12 z-50 w-[340px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4 shadow-[0_24px_60px_-20px_rgba(26,15,12,.35)]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-bold">{t.a11y.title}</h2>
            <button type="button" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label={t.common.close} className="grid size-8 place-items-center rounded-full hover:bg-[#f4f4f5]"><XIcon size={16} weight="bold" /></button>
          </div>
          <A11ySettings />
        </div>
      )}
    </div>
  );
}
