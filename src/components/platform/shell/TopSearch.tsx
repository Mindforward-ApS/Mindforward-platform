"use client";

// Search in the top bar (Marco 2026-12-03): one wide field, always visible in the middle of the bar. It finds pages,
// courses and Playbook templates as you type; Enter with no match searches the help center. Esc closes the results.
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { CATEGORIES, categoryText, playFor, PLAYS } from "@/components/platform/playbook/data";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import type { Locale, Messages } from "@/lib/i18n";
import { mentionsOtherTool, type Tool } from "@/lib/kurser-retning";
import { searchKurser, type SoegHit } from "@/app/(learner)/soeg-actions";

type Hit = { t: string; sub: string; href: string };
// Page names are dictionary keys (t.app.nav), so search finds them in the viewer's language.
const PAGES: { key: keyof Messages["app"]["nav"]; href: string }[] = [
  { key: "dashboard", href: "/hjem" },
  { key: "courses", href: "/forloeb" },
  { key: "playbook", href: "/playbook" },
  { key: "sandbox", href: "/sandkasse" },
  { key: "achievements", href: "/praestationer" },
  { key: "certificates", href: "/certifikater" },
  { key: "settings", href: "/konto" },
  { key: "help", href: "/hjaelp" },
];
const allHits = (t: Messages, locale: Locale): Hit[] => [
  ...PAGES.map((p) => ({ t: t.app.nav[p.key], sub: t.app.search.page, href: p.href })),
  // No example courses (Marco 2026-12-15): the learner's own courses are found through Kurser.
  // Only kinds that still have a Playbook category (Kilder became AI-nyheder, Marco 2026-12-12).
  ...PLAYS.flatMap((p) => {
    const c = CATEGORIES.find((x) => x.kind === p.kind);
    return c ? [{ t: playFor(p, locale).t, sub: `Playbook · ${categoryText(c, locale).t}`, href: `/playbook/${c.slug}?vis=alle#${p.id}` }] : [];
  }),
];
const norm = (s: string) => s.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa");

export function TopSearch({ open, onOpen, onClose }: { open: boolean; onOpen: () => void; onClose: () => void }) {
  const router = useRouter();
  const t = useT();
  const locale = useLocale();
  // The learner's own courses and lessons (only their tool + Forstå AI), loaded once when the search is first used.
  const [own, setOwn] = useState<{ tool: Tool | null; hits: SoegHit[] } | null>(null);
  useEffect(() => {
    if (!open || own) return;
    let live = true;
    searchKurser().then((r) => { if (live) setOwn(r); }).catch(() => { if (live) setOwn({ tool: null, hits: [] }); });
    return () => { live = false; };
  }, [open, own]);
  const ALL = useMemo(() => [...(own?.hits ?? []), ...allHits(t, locale).filter((h) => !mentionsOtherTool(`${h.t} ${h.sub}`, own?.tool ?? null))], [t, locale, own]);
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => (q.trim() ? ALL.filter((h) => norm(`${h.t} ${h.sub}`).includes(norm(q.trim()))).slice(0, 7) : []), [q, ALL]);

  // Focus only when the search opens. (Before: this ran on every parent re-render while open, because onClose is a new
  // function each time, and pulled keyboard focus back to the field — a keyboard trap.)
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if ((e.target as Element).closest?.("[data-mf-tour]")) return; if (!box.current?.contains(e.target as Node)) onClose(); };
    document.addEventListener("mousedown", down);
    return () => document.removeEventListener("mousedown", down);
  }, [open, onClose]);

  const go = (href: string) => { setQ(""); onClose(); input.current?.blur(); router.push(href); };
  const submit = () => { if (hits[at]) go(hits[at].href); else if (q.trim()) go(`/hjaelp?q=${encodeURIComponent(q.trim())}`); };

  // Always visible in the middle of the bar; the orange round button searches.
  return (
    <div ref={box} data-tour="soeg-aaben" className="relative hidden min-w-0 max-w-[300px] flex-1 lg:block">
      <form role="search" onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex h-10 items-center gap-2 rounded-[4px] border border-[#e6e6e9] bg-pf-white pl-4 pr-1.5 transition focus-within:border-[#141416]/35">
        <label htmlFor="top-q" className="sr-only">{t.app.common.search}</label>
        <input ref={input} id="top-q" data-tour="soeg" value={q} autoComplete="off" onFocus={onOpen} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); onClose(); input.current?.blur(); } if (e.key === "ArrowDown") { e.preventDefault(); setAt((a) => Math.min(a + 1, hits.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAt((a) => Math.max(a - 1, 0)); } }} placeholder={t.app.search.placeholder} className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#141416] outline-none placeholder:text-[#141416]/50" />
        <button type="submit" aria-label={t.app.common.search} className="grid size-8 shrink-0 place-items-center text-[#141416]/50 transition hover:text-[#141416]/80"><MagnifyingGlassIcon size={19} weight="bold" /></button>
      </form>
      {open && q.trim() && (
        <ul role="listbox" className="absolute right-0 top-[calc(100%+8px)] w-[380px] max-w-[calc(100vw-2rem)] z-50 rounded-[10px] border border-[#e6e6e9] bg-pf-white p-1.5 shadow-[0_18px_40px_-16px_rgba(20,20,22,.25)]">
          {hits.map((h, k) => (
            <li key={h.href + h.t}>
              <button type="button" role="option" aria-selected={k === at} onMouseEnter={() => setAt(k)} onClick={() => go(h.href)} className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left ${k === at ? "bg-[#141416]/[0.05]" : ""}`}>
                <span className="truncate text-[14px] font-medium text-[#141416]">{h.t}</span>
                <span className="shrink-0 text-[12px] text-[#141416]/50">{h.sub}</span>
              </button>
            </li>
          ))}
          {hits.length === 0 && <li className="px-3 py-2.5 text-[13.5px] text-[#141416]/60">{t.app.search.noMatch}</li>}
        </ul>
      )}
    </div>
  );
}
