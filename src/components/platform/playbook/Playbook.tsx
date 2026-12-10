"use client";

// Playbook (Marco 2026-12-06): six boxes, one per kind: Prompts, Skills, Connectors, Kilder, GitHub and YouTube. Each box
// shows how many there are for your job title and the first few names, and opens /playbook/<slug> with all the content.
// "Alle" counts everything instead of only your stilling. Same system as the dashboard: grey page, white boxes.
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { minStilling } from "@/lib/profil/stilling";
import { CATEGORIES, PLAYS } from "./data";
import { Tabs } from "./parts";

export function Playbook() {
  const stilling = minStilling();
  const [scope, setScope] = useState<"Min stilling" | "Alle">("Min stilling");
  const mine = (k: string) => PLAYS.filter((x) => x.kind === k && (scope === "Alle" || x.roles.includes(stilling)));

  return (
    <div data-pf-cream data-pf-dash className="flex flex-col pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:pb-5">
      <h1 className="sr-only">Playbook</h1>
      <div className="flex min-h-9 shrink-0 flex-wrap items-center justify-between gap-3">
        <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{scope === "Alle" ? "Hele Playbook" : "Din skræddersyede playbook"}</h2>
        <Tabs label="Vis" items={["Min stilling", "Alle"] as const} value={scope} onChange={setScope} />
      </div>

      <ul data-tour="pb-liste" className="mt-[clamp(8px,1.4vh,14px)] grid min-h-0 flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {CATEGORIES.map((c) => {
          const items = mine(c.kind);
          return (
            <li key={c.slug} className="min-h-0">
              <Link href={`/playbook/${c.slug}${scope === "Alle" ? "?vis=alle" : ""}`} className="group flex h-full min-h-[190px] flex-col rounded-[10px] border border-[#ececef] bg-pf-white p-5 transition hover:-translate-y-0.5 hover:border-[#141416]/30">
                {/* No icon tiles (Marco 2026-12-10): title and count on one line. */}
                <span className="flex items-center justify-between gap-3">
                  <b className="block text-[20px] font-semibold tracking-[-0.02em]">{c.t}</b>
                  <span className="rounded-full bg-[#141416]/[0.05] px-2.5 py-1 text-[12.5px] font-semibold tabular-nums">{items.length}</span>
                </span>
                <span className="mt-1 text-[13.5px] leading-snug text-heading/60">{c.d}</span>
                <ul className="mt-3 flex min-h-0 flex-col gap-1 overflow-hidden text-[13px] text-heading/75">
                  {items.slice(0, 3).map((x) => <li key={x.id} className="truncate">· {x.t}</li>)}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13.5px] font-semibold text-heading">Åbn {c.t.toLowerCase()}<ArrowRightIcon size={14} weight="bold" className="transition group-hover:translate-x-0.5" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
