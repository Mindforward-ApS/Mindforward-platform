"use client";

// Search in the top bar (Marco 2026-12-02: "samme koncept som med streak"): the magnifier opens a field right in the
// bar; Spørg Miwa and the streak step aside while it is open. It finds pages, courses and Playbook templates as you
// type; Enter with no match searches the help center. Esc or clicking outside closes it.
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { PLAYS } from "@/components/platform/playbook/Playbook";

type Hit = { t: string; sub: string; href: string };
const PAGES: Hit[] = [
  { t: "Dashboard", sub: "Side", href: "/hjem" },
  { t: "Kurser", sub: "Side", href: "/forloeb" },
  { t: "Playbook", sub: "Side", href: "/playbook" },
  { t: "Øvemiljø", sub: "Side", href: "/sandkasse" },
  { t: "Præstationer", sub: "Side", href: "/praestationer" },
  { t: "Certifikater", sub: "Side", href: "/certifikater" },
  { t: "Indstillinger", sub: "Side", href: "/konto" },
  { t: "Hjælp", sub: "Side", href: "/hjaelp" },
];
const ALL: Hit[] = [
  ...PAGES,
  ...LAB_KURSER.map((k) => ({ t: k.t, sub: k.locked ? "Kursus · låst" : "Kursus", href: k.locked ? "/forloeb" : k.href })),
  ...PLAYS.map((p) => ({ t: p.t, sub: `Playbook · ${p.kind}`, href: `/playbook?p=${p.id}` })),
];
const norm = (s: string) => s.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa");

export function TopSearch({ open, onOpen, onClose }: { open: boolean; onOpen: () => void; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => (q.trim() ? ALL.filter((h) => norm(`${h.t} ${h.sub}`).includes(norm(q.trim()))).slice(0, 7) : []), [q]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const down = (e: MouseEvent) => { if ((e.target as Element).closest?.('[aria-label="Rundvisning"]')) return; if (!box.current?.contains(e.target as Node)) onClose(); };
    document.addEventListener("mousedown", down);
    return () => document.removeEventListener("mousedown", down);
  }, [open, onClose]);

  const go = (href: string) => { setQ(""); onClose(); router.push(href); };
  const submit = () => { if (hits[at]) go(hits[at].href); else if (q.trim()) go(`/hjaelp?q=${encodeURIComponent(q.trim())}`); };

  if (!open)
    return <button type="button" data-tour="soeg" onClick={onOpen} aria-label="Søg" className="grid size-10 place-items-center rounded-full hover:bg-[#141416]/[0.06]"><MagnifyingGlassIcon size={21} /></button>;

  return (
    <div ref={box} data-tour="soeg-aaben" className="relative">
      <form role="search" onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex h-10 w-[360px] items-center gap-2 rounded-full bg-[#f4f4f5] pl-3.5 pr-1.5 ring-1 ring-[#e6e6e9] focus-within:ring-[#FF7A2F]">
        <MagnifyingGlassIcon size={18} className="shrink-0 text-[#141416]/70" />
        <label htmlFor="top-q" className="sr-only">Søg</label>
        <input ref={input} id="top-q" value={q} autoComplete="off" onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={(e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowDown") { e.preventDefault(); setAt((a) => Math.min(a + 1, hits.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAt((a) => Math.max(a - 1, 0)); } }} placeholder="Søg i kurser, Playbook og sider …" className="min-w-0 flex-1 bg-transparent text-[14px] text-[#141416] outline-none placeholder:text-[#141416]/45" />
        <button type="button" onClick={onClose} aria-label="Luk søgning" className="grid size-7 place-items-center rounded-full text-[#141416]/70 hover:bg-[#141416]/[0.06] hover:text-[#141416]"><XIcon size={14} weight="bold" /></button>
      </form>
      {q.trim() && (
        <ul role="listbox" className="absolute right-0 top-[calc(100%+10px)] z-50 w-[360px] rounded-[14px] border border-[#e6e6e9] bg-pf-white p-1.5 shadow-[0_18px_40px_-16px_rgba(20,20,22,.25)]">
          {hits.map((h, k) => (
            <li key={h.href + h.t}>
              <button type="button" role="option" aria-selected={k === at} onMouseEnter={() => setAt(k)} onClick={() => go(h.href)} className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left ${k === at ? "bg-[#141416]/[0.05]" : ""}`}>
                <span className="truncate text-[14px] font-medium text-[#141416]">{h.t}</span>
                <span className="shrink-0 text-[12px] text-[#141416]/50">{h.sub}</span>
              </button>
            </li>
          ))}
          {hits.length === 0 && <li className="px-3 py-2.5 text-[13.5px] text-[#141416]/60">Ingen direkte match. Tryk Enter for at søge i Hjælp.</li>}
        </ul>
      )}
    </div>
  );
}
