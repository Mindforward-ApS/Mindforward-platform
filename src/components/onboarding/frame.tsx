"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import type { OnboardingKind, SideStep } from "@/lib/config/onboarding";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";
import { LegalLine } from "./legal-line";

// Sign-up, log-in and onboarding frame (Marco 2026-12-11, the approved onboarding): the brown brand panel on the left
// from 1024px with the headline and the step list, the step on the right with "Trin n af N", percent and the orange
// progress bar. One question per screen; never scrolls on desktop.

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CURRENT = "linear-gradient(160deg, #FF8A3D 0%, #F2602F 55%, #E2453A 100%)";

function SideSteps({ steps }: { steps: SideStep[] }) {
  const p = useT().practice.frame;
  return (
    <ol aria-label={p.steps} className="relative grid gap-[clamp(2px,0.8vh,16px)]">
      {steps.map((s, i) => (
        <li key={s.label} aria-current={s.state === "current" ? "step" : undefined} className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className={`grid size-[clamp(24px,3.4vh,32px)] shrink-0 place-items-center rounded-full text-[clamp(0.75rem,1.6vh,0.875rem)] font-semibold ${
              s.state === "current" ? "text-web-white" : s.state === "done" ? "bg-web-white/10 text-web-white" : "text-web-white/80 ring-1 ring-web-white/30"
            }`}
            style={s.state === "current" ? { background: CURRENT } : undefined}
          >
            {s.state === "done" ? <CheckIcon size={14} weight="bold" /> : i + 1}
          </span>
          <span className="min-w-0 leading-tight">
            <span className={`block text-[0.9375rem] ${s.state === "current" ? "font-semibold text-web-white" : "text-web-white/85"}`}>{s.label}</span>
            {s.state === "current" && s.sub && <span className="mt-0.5 block text-[0.75rem] text-web-white/50">{s.sub}</span>}
          </span>
          {s.state === "done" && <span className="sr-only">{p.done}</span>}
        </li>
      ))}
    </ol>
  );
}

/** The brown panel: logo, headline and (when given) the step list. Shared by sign-up, log-in and the onboarding. */
export function BrandPanel({ steps = [] }: { steps?: SideStep[] }) {
  const m = useT();
  const p = m.practice.frame;
  return (
    <aside className="relative hidden flex-col gap-[clamp(14px,2.4vh,36px)] overflow-hidden bg-linear-160 from-web-stage-raised to-web-stage-deep px-12 py-[clamp(24px,4.4vh,56px)] lg:sticky lg:top-0 lg:flex lg:h-svh">
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-16 -bottom-10 w-[70%] opacity-90">
        <defs>
          <linearGradient id="bue" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FF7A2F" stopOpacity="0" />
            <stop offset="0.55" stopColor="#FF7A2F" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFC542" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <path d="M40 400 C 120 250, 230 140, 400 90" fill="none" stroke="url(#bue)" strokeWidth="3" />
        <path d="M90 400 C 170 270, 270 175, 400 140" fill="none" stroke="url(#bue)" strokeWidth="1.5" opacity="0.6" />
      </svg>
      <div aria-hidden="true" className="absolute -right-24 bottom-0 size-[24rem] rounded-full bg-[#FF7A2F] opacity-15 blur-3xl" />
      <Link href="/" aria-label={m.logoLabel} className="relative self-start text-[22px] leading-none font-extrabold tracking-[-0.03em] text-web-white">
        Mindforward
      </Link>
      <div className="relative mt-[clamp(4px,3vh,40px)]">
        <p className="max-w-[30rem] text-[clamp(1.625rem,min(3.2vw,4.4vh),2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-web-white">
          {p.headline1}
          <br />
          {p.headline2}
        </p>
        <p className="mt-3 max-w-[26rem] text-[clamp(0.9375rem,2vh,1.0625rem)] leading-relaxed text-web-white/65">{p.panelLead}</p>
      </div>
      {steps.length > 0 && (
        <>
          <hr className="relative w-[85%] border-web-white/10" />
          {/* The step list sits midway between the divider and the bottom edge. */}
          <div className="relative -mt-[clamp(14px,2.4vh,36px)] -mb-[clamp(24px,4.4vh,56px)] flex min-h-0 flex-1 flex-col justify-center">
            <SideSteps steps={steps} />
          </div>
        </>
      )}
    </aside>
  );
}

export function OnboardingFrame({
  pct,
  backHref,
  title,
  lead,
  steps = [],
  children,
}: {
  kind?: OnboardingKind | null;
  pct: number;
  backHref?: string | null;
  title: ReactNode;
  lead?: ReactNode;
  steps?: SideStep[];
  children: ReactNode;
}) {
  const m = useT();
  const t = m.onboarding;
  const p = m.practice.frame;
  const at = steps.findIndex((s) => s.state === "current");
  const n = at < 0 ? steps.length : at + 1;
  const shownPct = steps.length ? Math.round((n / steps.length) * 100) : pct;
  return (
    <div className="grid min-h-svh bg-web-bg font-site lg:h-svh lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:overflow-hidden">
      <BrandPanel steps={steps} />
      <main id="indhold" className="flex flex-col px-5 py-6 sm:px-10 lg:h-svh lg:overflow-y-auto lg:px-[clamp(40px,7vw,120px)] lg:py-[clamp(16px,3.4vh,56px)]">
        <div className="mx-auto w-full max-w-[42rem]">
          <div className="flex items-center justify-between gap-4 text-[0.9375rem] font-medium text-web-ink">
            <span className="flex items-center gap-3">
              {backHref && (
                <Link href={backHref} aria-label={t.back} className="-ml-2 grid size-8 shrink-0 place-items-center rounded-[4px] text-web-ink hover:bg-web-surface">
                  <ArrowLeftIcon size={18} />
                </Link>
              )}
              {steps.length > 0 && (
                <span>{format(p.stepOf, { n, total: steps.length })}</span>
              )}
            </span>
            <span className="tabular-nums">{format(p.pct, { pct: shownPct })}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#141416]/[0.07]" role="progressbar" aria-valuenow={shownPct} aria-valuemin={0} aria-valuemax={100} aria-label={p.progress}>
            <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${shownPct}%`, background: BAR }} />
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[42rem] flex-1 flex-col justify-center py-[clamp(8px,2.4vh,40px)]">
          <h1 className="text-[clamp(1.625rem,min(3vw,4vh),2.625rem)] leading-[1.1] font-bold tracking-[-0.03em] text-web-ink">{title}</h1>
          {lead && <div className="mt-[clamp(4px,1vh,12px)] text-[clamp(0.9375rem,2vh,1.0625rem)] text-web-muted">{lead}</div>}
          <div className="mt-[clamp(14px,3vh,32px)]">{children}</div>
        </div>
        <LegalLine />
      </main>
    </div>
  );
}
