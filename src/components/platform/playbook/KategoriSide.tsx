"use client";

// One Playbook category on its own page (/playbook/<slug>, Marco 2026-12-06): back link, the category heading, and every
// item of that kind in its own white box with all its content: the prompt to copy, the steps, the tip, and the action
// (Kopiér prompt, Prøv i øvemiljøet, or open the source on GitHub/YouTube/the web). Only your job title by default.
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, ArrowSquareOutIcon, CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { CATEGORIES } from "./data";
import { Tabs } from "./parts";
import type { PbItem, PbJob } from "./types";

const INK = "var(--pf-201613)";

function ItemBox({ x, tool }: { x: PbItem; tool: string | null }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { if (!x.prompt) return; try { await navigator.clipboard.writeText(x.prompt); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* not allowed */ } };
  const openLabel = x.kind === "GitHub" ? "Åbn på GitHub" : x.kind === "YouTube" ? "Se på YouTube" : x.kind === "Nyhed" ? "Læs nyheden" : x.kind === "Connector" ? "Læs om forbindelsen" : "Læs kilden";
  return (
    <article id={x.id} className="flex scroll-mt-4 flex-col rounded-[10px] border border-[#ececef] bg-pf-white p-5 target:border-[#141416]/30">
      <div className="flex items-start gap-3.5">
        {/* The service's own logo (connectors), unchanged (Marco 2026-12-12). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {x.logo && <img src={x.logo} alt="" width={44} height={44} className="size-11 shrink-0 rounded-[8px] border border-[#ececef] bg-pf-white object-contain p-1.5" />}
        <div className="min-w-0">
          <h3 className="text-[17px] font-semibold leading-snug">{x.t}</h3>
          <p className="mt-0.5 text-[13.5px] text-heading/65">{x.d}</p>
          <p className="mt-1 text-[12px] text-heading/45">{x.meta ?? x.area}{x.min ? ` · ${x.min} min` : ""}</p>
        </div>
      </div>
      {x.steps && (
        <ol className="mt-4 flex flex-col gap-2">
          {x.steps.map((s, i) => <li key={s} className="flex gap-3 text-[13.5px]"><b className="grid size-5 shrink-0 place-items-center rounded-full bg-[#141416]/[0.07] text-[11px] text-heading">{i + 1}</b><span>{s}</span></li>)}
        </ol>
      )}
      {x.prompt && <pre className="mt-4 whitespace-pre-wrap rounded-[10px] bg-[#f4f4f6] p-3.5 font-sans text-[13.5px] leading-relaxed text-heading/85">{x.prompt}</pre>}
      {x.brug && tool && <p className="mt-3 text-[13px] text-heading/65"><b className="text-heading">I {tool}:</b> {x.brug}</p>}
      {x.tip && <p className="mt-3 text-[13px] text-heading/65"><b className="text-heading">Tip:</b> {x.tip}</p>}
      <div className="mt-auto flex flex-wrap gap-2.5 pt-4">
        {x.prompt && <button type="button" onClick={copy} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-4 text-[13.5px] font-semibold hover:bg-[#f7f7f8]">{copied ? <CheckIcon size={15} weight="bold" className="text-heading" /> : <CopyIcon size={15} />}{copied ? "Kopieret" : "Kopiér prompt"}</button>}
        {x.url
          ? <a href={x.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: INK }}>{openLabel}<ArrowSquareOutIcon size={14} weight="bold" /></a>
          : <Link href="/sandkasse" className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: INK }}>Prøv i øvemiljøet<ArrowRightIcon size={14} weight="bold" /></Link>}
      </div>
    </article>
  );
}

export function KategoriSide({ slug, mine, alle, job }: { slug: string; mine: PbItem[]; alle: PbItem[]; job: PbJob }) {
  const c = CATEGORIES.find((x) => x.slug === slug) ?? CATEGORIES[0];
  const [scope, setScope] = useState<"Min stilling" | "Alle">(useSearchParams().get("vis") === "alle" || !job.stilling ? "Alle" : "Min stilling");
  const items = scope === "Alle" ? alle : mine;

  return (
    <div data-pf-cream data-pf-dash className="flex flex-col pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:pb-5">
      <Link href="/playbook" className="inline-flex w-fit shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-heading/70 hover:text-heading"><ArrowLeftIcon size={14} weight="bold" />Playbook</Link>
      <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div>
            <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.02em]">{c.t} <span className="text-[15px] font-medium text-heading/45">({items.length})</span></h1>
            <p className="text-[13.5px] text-heading/60">{c.d} {scope === "Alle" || !job.stilling ? "Alle stillinger" : `Udvalgt til dig som ${job.stilling.toLowerCase()}`}{job.vaerktoej ? ` i ${job.vaerktoej}.` : "."}</p>
          </div>
        </div>
        <Tabs label="Vis" items={["Min stilling", "Alle"] as const} value={scope} onChange={setScope} />
      </div>

      {/* Every item in its own box with all its content; the boxes scroll inside, the page doesn't. */}
      <div className="mt-[clamp(10px,1.8vh,18px)] grid min-h-0 flex-1 auto-rows-max content-start gap-5 overflow-y-auto pb-1 [scrollbar-width:none] md:grid-cols-2">
        {items.map((x) => <ItemBox key={x.id} x={x} tool={job.vaerktoej} />)}
        {items.length === 0 && <p className="col-span-full py-10 text-center text-[14px] text-heading/60">Intet her til din stilling endnu. Vælg Alle for at se resten.</p>}
      </div>
    </div>
  );
}
