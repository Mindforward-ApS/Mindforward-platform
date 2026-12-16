"use client";

// "Værktøjer" under Mine kurser (Marco 2026-12-06: skills, connectors and prompts, like the old "Værktøjer til din
// stilling" card with connectors for your role; no box around it). Three tabs; each shows three tiles that fit the role
// chosen at sign-up; the tiles grow on taller screens so there is no big empty gap at the bottom. Example role: Ledelse,
// example content until roles and the catalogue are wired in.
import Link from "next/link";
import { useState } from "react";
import { ChartBarIcon, ChatTextIcon, ClipboardTextIcon, UsersThreeIcon, type Icon } from "@phosphor-icons/react";
import { useT } from "@/components/i18n/I18nProvider";
import { format, type Messages } from "@/lib/i18n/client";

type Tab = "Skills" | "Connectors" | "Prompts";
type Tile = { n: string; d: string; href: string; logo?: string; Icon?: Icon };

// Tile texts are t.app.tools (same order); connector names stay as they are.

const tilesFor = (t: Messages["app"]["tools"]): Record<Tab, Tile[]> => ({
  // Connector names from the sandbox catalogue; they only connect to practice data in Øvemiljø.
  Connectors: [
    { n: "Notion", d: t.connectors[0], href: "/playbook/connectors#c-notion", logo: "/img/logos/notion.png" },
    { n: "Fireflies", d: t.connectors[1], href: "/playbook/connectors#c-fireflies", logo: "/img/logos/fireflies.png" },
    { n: "Gamma", d: t.connectors[2], href: "/playbook/connectors#c-gamma", logo: "/img/logos/gamma.png" },
  ],
  Skills: [
    { n: t.skills[0].n, d: t.skills[0].d, href: "/playbook/skills#skill-referat", Icon: ClipboardTextIcon },
    { n: t.skills[1].n, d: t.skills[1].d, href: "/playbook/skills#skill-ugerapport", Icon: ChartBarIcon },
    { n: t.skills[2].n, d: t.skills[2].d, href: "/playbook/skills#skill-feedback", Icon: UsersThreeIcon },
  ],
  Prompts: [
    { n: t.prompts[0], d: format(t.promptMeta, { min: 8 }), href: "/playbook/prompts#beslutning", Icon: ChartBarIcon },
    { n: t.prompts[1], d: format(t.promptMeta, { min: 5 }), href: "/playbook/prompts#tal", Icon: ClipboardTextIcon },
    { n: t.prompts[2], d: format(t.promptMeta, { min: 4 }), href: "/playbook/prompts#firmabesked", Icon: ChatTextIcon },
  ],
});
const TABS: Tab[] = ["Connectors", "Skills", "Prompts"];
// "Se alle" opens that Playbook category (Playbook is the library of everything for your job title).
const MORE: Record<Tab, string> = { Skills: "/playbook/skills", Connectors: "/playbook/connectors", Prompts: "/playbook/prompts" };

export function Vaerktoejer() {
  const all = useT();
  const tt = all.app.tools;
  const TILES = tilesFor(tt);
  const [tab, setTab] = useState<Tab>("Connectors"); // Connectors first (Marco 2026-12-06)
  return (
    <section data-tour="vaerktoejer" aria-label={tt.title} className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{tt.title}</h2>
        <div className="flex items-center gap-2">
          <div role="tablist" aria-label={tt.show} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {TABS.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${tab === t ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>{tt.tabs[t]}</button>
            ))}
          </div>
          <Link href={MORE[tab]} className="ml-1 text-[13px] font-semibold text-heading/70 hover:text-heading hover:underline">{all.app.common.seeAll}</Link>
        </div>
      </div>
      <ul role="tabpanel" aria-label={tt.tabs[tab]} className="mt-[clamp(8px,1.4vh,14px)] grid gap-3 sm:grid-cols-3">
        {TILES[tab].map((x) => (
          <li key={x.n} className="min-w-0">
            <Link href={x.href} className="flex h-[clamp(62px,calc((100vh-720px)*0.2+62px),82px)] items-center gap-3.5 rounded-[10px] border border-[#ececef] bg-pf-white px-3 transition hover:border-[#141416]/25">
              {x.logo
                ? <img src={x.logo} alt="" className="size-[clamp(40px,calc((100vh-720px)*0.05+40px),46px)] shrink-0 rounded-[6px] object-contain" />
                : x.Icon && <span className="grid size-[clamp(40px,calc((100vh-720px)*0.05+40px),46px)] shrink-0 place-items-center rounded-[10px] bg-[#f4f4f6] text-heading"><x.Icon size={24} weight="duotone" /></span>}
              <span className="min-w-0 leading-tight"><b className="block truncate text-[15px] font-semibold">{x.n}</b><span className="mt-1 block truncate text-[12.5px] text-heading/60">{x.d}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
