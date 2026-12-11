"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowSquareOutIcon, CheckIcon, LockSimpleIcon, SparkleIcon } from "@phosphor-icons/react";
import { streamProfileDemo } from "./demo-api";
import { DemoPanel, type DemoPanelData, type DemoPanelText } from "./demo-panel";

// Ranked connectors in the platform look (Marco 2026-12-11): white rows with a number, small square chips, "Prøv den" as
// the orange button. No icon tiles.

export interface RecommendationCard {
  id: string;
  name: string;
  status: "OFFICIAL" | "THIRD_PARTY";
  sourceUrl: string | null;
  useCase: string | null;
  coveredTasks: string[];
  matchedSystems: string[];
  demo: DemoPanelData | null;
}

export interface RecommendationText {
  official: string;
  thirdParty: string;
  covers: string;
  usesYourSystem: string;
  source: string;
  tryIt: string;
  tryLocked: string;
  demo: DemoPanelText;
}

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CHIP = "inline-flex items-center gap-1 rounded-[6px] border border-[#e6e6e9] bg-pf-white px-2 py-0.5 text-[12.5px] font-medium";
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

export function RecommendationList({ items, platform, platformName, canDemo, t }: { items: RecommendationCard[]; platform: string; platformName: string; canDemo: boolean; t: RecommendationText }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ol className="flex flex-col gap-3" data-testid="recommendations">
      {items.map((c, i) => (
        <li key={c.id} className="flex flex-col gap-3">
          <article className="flex gap-4 rounded-[8px] border border-[#ececef] bg-pf-white p-4">
            <span className="w-6 shrink-0 pt-0.5 font-mono text-[13px] tabular-nums text-heading/40">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[16px] font-bold">{c.name}</h3>
                <span className={CHIP}>
                  {c.status === "OFFICIAL" && <CheckIcon size={12} weight="bold" className="text-[#2f9b67]" />}
                  {fill(c.status === "OFFICIAL" ? t.official : t.thirdParty, { platform: platformName })}
                </span>
              </div>
              {c.useCase && <p className="text-[14px] text-heading/70">{c.useCase}</p>}
              <div className="flex flex-wrap items-center gap-1.5 text-[12.5px]">
                <span className="text-heading/55">{t.covers}:</span>
                {c.coveredTasks.map((task) => (
                  <span key={task} className={CHIP}>{task}</span>
                ))}
                {c.matchedSystems.map((s) => (
                  <span key={s} className={`${CHIP} bg-[#f7f7f8]`}>{fill(t.usesYourSystem, { system: s })}</span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {c.demo &&
                  (canDemo ? (
                    <button type="button" onClick={() => setOpen(open === c.id ? null : c.id)} aria-expanded={open === c.id} className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3.5 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}>
                      <SparkleIcon size={14} weight="fill" />
                      {t.tryIt}
                    </button>
                  ) : (
                    <Link href="/konto?fane=abonnement" className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3.5 text-[13px] font-semibold transition hover:border-[#141416]/30">
                      <LockSimpleIcon size={14} />
                      {t.tryLocked}
                    </Link>
                  ))}
                {c.sourceUrl && (
                  <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[13px] font-semibold underline decoration-heading/25 underline-offset-2 hover:decoration-heading">
                    {fill(t.source, { platform: platformName })}
                    <ArrowSquareOutIcon size={13} />
                  </a>
                )}
              </div>
            </div>
          </article>
          {open === c.id && c.demo && <DemoPanel demo={c.demo} stream={(prompt, onDelta) => streamProfileDemo(c.demo!.demoId, { prompt, platform }, onDelta)} sourceUrl={c.sourceUrl} t={{ ...t.demo, label: fill(t.demo.label, { platform: platformName }), setup: fill(t.demo.setup, { platform: platformName }), note: fill(t.demo.note, { platform: platformName }) }} onClose={() => setOpen(null)} />}
        </li>
      ))}
    </ol>
  );
}
