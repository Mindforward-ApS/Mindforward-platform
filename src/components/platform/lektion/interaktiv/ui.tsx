"use client";

// Shared building blocks for the interactive lessons (Marco's spec 2026-12-01): Sofia (the tutor) speaks in brown cards
// with her face; same colours and buttons as the rest of the platform.
import Image from "next/image";
import { CheckIcon } from "@phosphor-icons/react";
import { useT } from "@/components/i18n/I18nProvider";
import type { Outcome } from "./indhold";

export const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
export const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
export const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
export const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
export const BTN = "inline-flex h-11 items-center justify-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105 disabled:opacity-45";
export const GHOST = "inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[#141416]/20 bg-pf-white px-5 text-[14px] font-semibold transition hover:bg-[#f7f7f8] disabled:opacity-45";

export type Phase = "se" | "proev" | "videre";
export const OUTCOME: Record<Outcome, { label: string; tone: string }> = {
  loest: { label: "Løst", tone: "bg-[#fff1c2] text-[#7a5600]" },
  naesten: { label: "Næsten", tone: "bg-[#ececef] text-heading" },
  proev_igen: { label: "Prøv igen", tone: "bg-[#f0f0f2] text-[#141416]/75" },
};
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function Sofia({ size = 40 }: { size?: number }) {
  return <Image src="/img/sofia-avatar.webp" alt="Sofia" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#141416]/15" style={{ width: size, height: size }} />;
}

/** Sofia speaks in brown cards, never as a chat bubble, so it is always clear who is talking. */
export function SofiaCard({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="flex gap-3 rounded-[10px] p-4 text-pf-white" style={{ background: BROWN }}>
      <Sofia size={38} />
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold text-[#FFC542]">Sofia{title ? ` · ${title}` : ""}</p>
        <div className="mt-1 text-[14px] leading-relaxed text-pf-white/90">{children}</div>
      </div>
    </div>
  );
}

export function Steps({ phase, assessed }: { phase: Phase; assessed: boolean }) {
  const t = useT().learn;
  const n = t.old.steps;
  const steps = [[n.se, phase !== "se"], [n.proev, assessed || phase === "videre"], [n.feedback, phase === "videre"], [n.videre, false]] as const;
  const at = phase === "se" ? 0 : phase === "videre" ? 3 : assessed ? 2 : 1;
  return (
    <ol aria-label={t.lesson.stepsAria} className="flex items-center gap-1.5">
      {steps.map(([t, done], i) => (
        <li key={t} className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold ${i === at ? "text-pf-white" : done ? "bg-pf-white text-heading" : "bg-pf-white/60 text-heading/45"}`} style={i === at ? { background: ORANGE } : undefined}>
          {done && i !== at && <CheckIcon size={12} weight="bold" className="text-heading" />}{t}
        </li>
      ))}
    </ol>
  );
}

