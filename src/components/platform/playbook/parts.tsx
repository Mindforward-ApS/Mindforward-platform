"use client";

// Small pieces shared by the Playbook grid and each item's own page.
import { BookOpenTextIcon, ChatTextIcon, GithubLogoIcon, LightningIcon, NewspaperIcon, PlugsConnectedIcon, YoutubeLogoIcon, type Icon } from "@phosphor-icons/react";
import type { Item, Kind } from "./data";

const ICON: Record<Kind, Icon> = { Prompt: ChatTextIcon, Skill: LightningIcon, Connector: PlugsConnectedIcon, Kilde: BookOpenTextIcon, GitHub: GithubLogoIcon, YouTube: YoutubeLogoIcon, Nyhed: NewspaperIcon };

/** The icon for a kind on a soft orange tile. */
export function KindMark({ kind, size = 40 }: { kind: Kind; size?: number }) {
  const I = ICON[kind];
  return <span className="grid shrink-0 place-items-center rounded-[10px] bg-[#f4f4f6] text-heading" style={{ width: size, height: size }}><I size={size / 2} weight="duotone" /></span>;
}

/** The item's logo (connectors) or the icon for its kind. */
export function Mark({ x, size = 40 }: { x: Item; size?: number }) {
  if (x.logo) return <img src={x.logo} alt="" className="shrink-0 rounded-[10px] object-contain" style={{ width: size, height: size }} />;
  return <KindMark kind={x.kind} size={size} />;
}

/** Small segmented tabs, the same look as Værktøjer on the dashboard. `labels` gives the visible text per item. */
export function Tabs<T extends string>({ items, value, onChange, label, labels }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string; labels?: Record<T, string> }) {
  return (
    <div role="tablist" aria-label={label} className="flex max-w-full overflow-x-auto rounded-[8px] bg-[#141416]/[0.05] p-0.5 [scrollbar-width:none]">
      {items.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={value === t} onClick={() => onChange(t)} className={`h-7 shrink-0 rounded-[6px] px-2.5 text-[12.5px] font-semibold transition ${value === t ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>{labels?.[t] ?? t}</button>
      ))}
    </div>
  );
}
