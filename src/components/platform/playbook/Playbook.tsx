"use client";

// Playbook (Marco 2026-12-06/12): six boxes, one per kind: Prompts, Skills, Connectors, AI-nyheder, GitHub and YouTube. Each box
// shows how many there are for your job title and the first few names, and opens /playbook/<slug> with all the content.
// "Alle" counts everything instead of only your stilling. Same system as the dashboard: grey page, white boxes.
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, ChatTextIcon, LightningIcon, NewspaperIcon, PlugsConnectedIcon } from "@phosphor-icons/react";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";
import { CATEGORIES, categoryText } from "./data";
import { Tabs } from "./parts";
import type { PbJob } from "./types";

type Summary = Record<string, { n: number; top: string[]; logos?: string[] }>;

// A small mark before each title (Marco 2026-12-12): GitHub's and YouTube's own logos, plain black icons for the rest.
function Mark({ kind }: { kind: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (kind === "GitHub" || kind === "YouTube") return <img src={`/img/logos/${kind.toLowerCase()}.svg`} alt="" width={24} height={24} className="size-6 shrink-0" />;
  const I = kind === "Prompt" ? ChatTextIcon : kind === "Skill" ? LightningIcon : kind === "Nyhed" ? NewspaperIcon : kind === "Connector" ? PlugsConnectedIcon : null;
  return I ? <I size={24} weight="regular" aria-hidden="true" className="shrink-0" /> : null;
}

export function Playbook({ mine: mineSum, alle: alleSum, job }: { mine: Summary; alle: Summary; job: PbJob }) {
  const [scope, setScope] = useState<"mine" | "all">(job.stilling ? "mine" : "all");
  const mine = (k: string) => (scope === "all" ? alleSum : mineSum)[k] ?? { n: 0, top: [] };
  const locale = useLocale();
  const t = useT().pages.playbook;
  // Danish writes the job title in lower case mid-sentence; English keeps it as it is.
  const role = job.stilling ? (locale === "da" ? job.stilling.toLowerCase() : job.stilling) : "";

  return (
    <div data-pf-cream data-pf-dash className="flex flex-col pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:pb-5">
      <h1 className="sr-only">Playbook</h1>
      <div className="flex min-h-9 shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{scope === "all" ? t.titleAll : t.titleMine}</h2>
          <p className="mt-0.5 text-[13.5px] text-heading/60">
            {job.stilling ? `${format(t.tailored, { role, industry: job.branche ?? "" })}${job.vaerktoej ? ` · ${job.vaerktoej}` : ""}. ` : t.chooseLead}
            <Link href="/konto/job" className="font-semibold text-heading hover:underline">{job.stilling ? t.changeJob : t.chooseJob}</Link>
          </p>
        </div>
        <Tabs label={t.scopeLabel} items={["mine", "all"] as const} labels={{ mine: t.scopeMine, all: t.scopeAll }} value={scope} onChange={setScope} />
      </div>

      <ul data-tour="pb-liste" className="mt-[clamp(8px,1.4vh,14px)] grid min-h-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {CATEGORIES.map((c) => {
          const items = mine(c.kind);
          const ct = categoryText(c, locale);
          return (
            <li key={c.slug} className="min-h-0 min-w-0">
              <Link href={`/playbook/${c.slug}${scope === "all" ? "?vis=alle" : ""}`} className="group flex h-full min-h-[190px] flex-col rounded-[10px] border border-[#ececef] bg-pf-white p-5 transition hover:-translate-y-0.5 hover:border-[#141416]/30">
                {/* No icon tiles (Marco 2026-12-10): a small mark, title and count on one line. */}
                <span className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5"><Mark kind={c.kind} /><b className="block text-[20px] font-semibold tracking-[-0.02em]">{ct.t}</b></span>
                  <span className="rounded-[4px] bg-[#141416]/[0.05] px-2.5 py-1 text-[12.5px] font-semibold tabular-nums">{items.n}</span>
                </span>
                <span className="mt-1 text-[13.5px] leading-snug text-heading/60">{ct.d}</span>
                <ul className="mt-3 flex min-h-0 flex-col gap-1 overflow-hidden text-[13px] text-heading/75">
                  {items.top.map((t, i) => {
                    const logo = items.logos?.[i];
                    // eslint-disable-next-line @next/next/no-img-element
                    return logo ? <li key={t} className="flex items-center gap-2 truncate"><img src={logo} alt="" width={18} height={18} className="size-[18px] shrink-0 rounded-[4px] object-contain" />{t}</li> : <li key={t} className="truncate">· {t}</li>;
                  })}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13.5px] font-semibold text-heading">{format(t.open, { name: ["prompts", "skills", "connectors"].includes(c.slug) ? ct.t.toLowerCase() : ct.t })}<ArrowRightIcon size={14} weight="bold" className="transition group-hover:translate-x-0.5" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
