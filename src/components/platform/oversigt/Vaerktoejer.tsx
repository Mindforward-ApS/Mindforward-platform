"use client";

// "Værktøjer" under Mine kurser (Marco 2026-12-06: skills, connectors and prompts, like the old "Værktøjer til din
// stilling" card with connectors for your role; no box around it). Three tabs; each shows three tiles that fit the role
// chosen at sign-up; the tiles grow on taller screens so there is no big empty gap at the bottom. Example role: Ledelse,
// example content until roles and the catalogue are wired in.
import Link from "next/link";
import { useState } from "react";
import { ChartBarIcon, ChatTextIcon, ClipboardTextIcon, UsersThreeIcon, type Icon } from "@phosphor-icons/react";

type Tab = "Skills" | "Connectors" | "Prompts";
type Tile = { n: string; d: string; href: string; logo?: string; Icon?: Icon };

const TILES: Record<Tab, Tile[]> = {
  // Connector names from the sandbox catalogue; they only connect to practice data in Øvemiljø.
  Connectors: [
    { n: "Notion", d: "Noter, planer og dokumenter", href: "/playbook/connectors#c-notion", logo: "/img/logos/notion.png" },
    { n: "Fireflies", d: "Referater af dine møder", href: "/playbook/connectors#c-fireflies", logo: "/img/logos/fireflies.png" },
    { n: "Gamma", d: "Præsentationer på minutter", href: "/playbook/connectors#c-gamma", logo: "/img/logos/gamma.png" },
  ],
  Skills: [
    { n: "Mødereferat", d: "Beslutninger og ansvarlige på 1 minut", href: "/playbook/skills#skill-referat", Icon: ClipboardTextIcon },
    { n: "Ugerapport", d: "Fra stikord til en klar rapport", href: "/playbook/skills#skill-ugerapport", Icon: ChartBarIcon },
    { n: "Feedback til teamet", d: "Konkret, venlig og ligetil", href: "/playbook/skills#skill-feedback", Icon: UsersThreeIcon },
  ],
  Prompts: [
    { n: "Beslutningsoplæg på én side", d: "Prompt · 8 min", href: "/playbook/prompts#beslutning", Icon: ChartBarIcon },
    { n: "Kommentér månedens tal", d: "Prompt · 5 min", href: "/playbook/prompts#tal", Icon: ClipboardTextIcon },
    { n: "Besked til hele firmaet", d: "Prompt · 4 min", href: "/playbook/prompts#firmabesked", Icon: ChatTextIcon },
  ],
};
// "Se alle" opens that Playbook category (Playbook is the library of everything for your job title).
const MORE: Record<Tab, string> = { Skills: "/playbook/skills", Connectors: "/playbook/connectors", Prompts: "/playbook/prompts" };

export function Vaerktoejer() {
  const [tab, setTab] = useState<Tab>("Connectors"); // Connectors first (Marco 2026-12-06)
  return (
    <section data-tour="vaerktoejer" aria-label="Værktøjer" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Værktøjer</h2>
        <div className="flex items-center gap-2">
          <div role="tablist" aria-label="Vis" className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {(Object.keys(TILES) as Tab[]).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${tab === t ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>{t}</button>
            ))}
          </div>
          <Link href={MORE[tab]} className="ml-1 text-[13px] font-semibold text-heading/70 hover:text-heading hover:underline">Se alle</Link>
        </div>
      </div>
      <ul role="tabpanel" aria-label={tab} className="mt-[clamp(8px,1.4vh,14px)] grid gap-3 sm:grid-cols-3">
        {TILES[tab].map((x) => (
          <li key={x.n} className="min-w-0">
            <Link href={x.href} className="flex h-[clamp(62px,calc((100vh-720px)*0.2+62px),82px)] items-center gap-3.5 rounded-[14px] border border-[#ececef] bg-pf-white px-3 transition hover:border-[#FF7A2F]/50">
              {x.logo
                ? <img src={x.logo} alt="" className="size-[clamp(40px,calc((100vh-720px)*0.05+40px),46px)] shrink-0 rounded-[10px] object-contain" />
                : x.Icon && <span className="grid size-[clamp(40px,calc((100vh-720px)*0.05+40px),46px)] shrink-0 place-items-center rounded-[12px] bg-[#fff1e6] text-[#d9541e]"><x.Icon size={24} weight="duotone" /></span>}
              <span className="min-w-0 leading-tight"><b className="block truncate text-[15px] font-semibold">{x.n}</b><span className="mt-1 block truncate text-[12.5px] text-heading/60">{x.d}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
