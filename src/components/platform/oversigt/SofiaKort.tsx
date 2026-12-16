"use client";

// "Mød Sofia" on the dashboard (Marco 2026-12-06): dark card with the headline, Sofia waving on the right and a glass
// input bar at the bottom. Sofia answers right in the card, in the space between the headline and the input bar. She is
// the same Sofia as the chat (Marco 2026-12-16): questions about the learner's own progress, next lesson and learning
// time are answered from their real course data; everything else goes to the same AI backend as the chat panel
// (miwaReply: rate limit, PII gate, daily cap). Only if the AI fails does she fall back to a short local answer.
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowUpIcon, PlusIcon } from "@phosphor-icons/react";
import { useVelkomst } from "./Velkomst";
import { useT } from "@/components/i18n/I18nProvider";
import { format, type Messages } from "@/lib/i18n/client";
import { formatDuration } from "@/components/platform/gamification/names";
import { miwaReply } from "@/app/(learner)/miwa-actions";
import { recordClientEvent } from "@/app/(learner)/gamification-actions";
import { gamification } from "@/components/platform/gamification/store";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
export interface SofiaKontekst { course: string; done: number; total: number; nextTitle: string | null; nextHref: string; weekMinutes: number }
type Reply = { text: string; go?: { label: string; href: string } };
type Msg = { q: string; r: Reply | null };

// Pages Sofia can send you to, found by the words people use for them (t.app.sofia.pages, "|"-separated). Short answers
// + one button (Marco 2026-12-10: "kort tekst og en knap").
const PAGES = [
  { key: "courses", href: "/forloeb" },
  { key: "playbook", href: "/playbook" },
  { key: "achievements", href: "/praestationer" },
  { key: "settings", href: "/konto" },
  { key: "help", href: "/hjaelp" },
] as const;

/** Questions about the learner's own data, answered from it (null = not one of those; ask the AI). */
function ownData(q: string, k: SofiaKontekst, t: Messages): Reply | null {
  const ts = t.app.sofia;
  const s = q.toLowerCase();
  const has = (src: string) => new RegExp(src).test(s);
  const pct = k.total ? Math.round((k.done / k.total) * 100) : 0;
  // Progress only means something with a next step (Marco 2026-12-10: "Du er 0% inde" is useless).
  if (has(ts.match.progress))
    return k.done === 0
      ? { text: ts.ready, go: { label: t.app.common.start, href: k.nextHref } }
      : { text: format(ts.progress, { done: k.done, total: k.total, cheer: pct >= 50 ? ts.cheerHigh : ts.cheerLow }), go: { label: t.app.common.continue, href: k.nextHref } };
  if (has(ts.match.next)) return { text: k.nextTitle ? format(ts.next, { title: k.nextTitle }) : ts.nextFallback, go: { label: t.app.common.start, href: k.nextHref } };
  if (has(ts.match.time)) return { text: k.weekMinutes ? format(ts.time, { time: formatDuration(t, k.weekMinutes) }) : ts.timeNone };
  return null;
}

/** Short local answer when the AI cannot answer (never silent). */
function fallback(q: string, t: Messages): Reply {
  const ts = t.app.sofia, nav = t.app.nav;
  const s = q.toLowerCase();
  const page = PAGES.find((p) => ts.pages[p.key].words.split("|").some((w) => s.includes(w)));
  if (page) return { text: ts.pages[page.key].text, go: { label: nav[page.key], href: page.href } };
  if (new RegExp(ts.match.greeting).test(s)) return { text: ts.hello };
  if (new RegExp(ts.match.thanks).test(s)) return { text: ts.thanks };
  return { text: ts.unknown, go: { label: nav.courses, href: "/forloeb" } };
}

export function SofiaKort({ k, name = "" }: { k: SofiaKontekst; name?: string }) {
  // Welcome + Mød Sofia in one card (Marco 2026-12-12): the session's welcome line as the headline, Sofia under it.
  const welcome = useVelkomst(name, k.done > 0);
  const t = useT();
  const ts = t.app.sofia;
  const [draft, setDraft] = useState("");
  const [ideas, setIdeas] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = usePathname();
  // The card keeps a short conversation, so follow-up questions make sense to the AI (like the chat panel).
  const turns = useRef<{ from: "me" | "miwa"; text: string }[]>([]);
  const asked = useRef(0);
  const area = useRef<HTMLDivElement>(null);
  // Keep the newest answer (and its button) in view when the space is small.
  useEffect(() => { area.current?.scrollTo({ top: area.current.scrollHeight }); }, [msg]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setDraft("");
    setIdeas(false);
    setMsg({ q: text, r: null }); // "Sofia skriver …" while she answers
    if (timer.current) clearTimeout(timer.current);
    const own = ownData(text, k, t);
    if (own) { timer.current = setTimeout(() => setMsg({ q: text, r: own }), 450); return; }
    const id = ++asked.current;
    const history = [...turns.current, { from: "me" as const, text }].slice(-20);
    void miwaReply(history, path)
      .then((r) => (r.ok ? { text: r.text } : r.error === "PII" ? { text: t.app.miwa.pii } : r.error === "LIMIT" ? { text: t.app.miwa.limit } : fallback(text, t)))
      .catch(() => fallback(text, t))
      .then((reply) => {
        if (id !== asked.current) return; // a newer question is on its way
        turns.current = [...history, { from: "miwa" as const, text: reply.text }].slice(-20);
        setMsg({ q: text, r: reply });
      });
    // Gamification v1: questions to the tutor count, as in the chat panel.
    void recordClientEvent({ type: "TUTOR_QUESTION" }).then((r) => r.ok && gamification.announce(r.gamification));
  };

  return (
    <section aria-label={ts.section} className="relative flex h-full min-h-[150px] gap-[clamp(12px,2vw,28px)] overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[clamp(18px,2.6vh,28px)] text-heading">
      {/* Left: headline, Sofia's answer and the input bar. Right: Sofia as in the lessons (Marco 2026-12-10), larger
          (about 1.75× the card, Marco: "gør Sofia større"), from the top edge down, cut off at the card's bottom. */}
      <div className="relative flex min-w-0 flex-1 flex-col">
      {/* Top row: the headline is always there (Marco 2026-12-10); Sofia's answer sits beside it, up by her. */}
      <div className="relative flex items-start gap-4">
        <div className="max-lg:pr-16">
        <h2 className={`font-extrabold leading-[1.08] tracking-[-0.025em] text-[clamp(22px,3.4vh,32px)] transition-opacity duration-300 ${welcome ? "opacity-100" : "opacity-0"}`}>{welcome ?? "\u00a0"}</h2>
        <p className="mt-1.5 text-[clamp(13px,1.8vh,15.5px)] leading-snug text-heading/65">{ts.intro}</p>
        </div>
      </div>

      {/* Sofia's answer, between the headline and the input bar. Only the latest question and answer. */}
      <div ref={area} aria-live="polite" className="relative min-h-[40px] flex-1 pt-1 pr-2">
        {/* Sofia's answer in the free space under the subtitle, right side by her; plain text and a button, no bubble
            (Marco 2026-12-10: "hvad hvis du fjerner tale bubblen"). */}
        {msg && (
          <div className="absolute inset-y-0 right-[4%] z-10 flex max-w-[58%] flex-col overflow-y-auto [scrollbar-width:thin] max-lg:static max-lg:max-w-none max-lg:pb-2">
            <div className="my-auto py-1">
            {msg.r === null
              ? <p className="text-[13px] text-heading/55">{ts.typing}</p>
              : (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <p className="line-clamp-6 whitespace-pre-line text-[14px] leading-snug text-heading">{msg.r.text}</p>
                  {/* A long answer continues in the chat panel with the whole conversation. */}
                  {msg.r.text.length > 240 && <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("mf-miwa", { detail: { turns: turns.current } }))} className="text-[12.5px] font-semibold text-heading underline decoration-heading/30 underline-offset-2 hover:decoration-heading">{ts.fullAnswer}</button>}
                  {msg.r.go && <Link href={msg.r.go.href} className="inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-[12.5px] font-semibold text-white transition hover:-translate-y-px" style={{ background: ORANGE }}>{msg.r.go.label}<ArrowRightIcon size={13} weight="bold" /></Link>}
                </div>
              )}
            </div>
          </div>
        )}
        {msg && (
          <div className="flex min-h-full flex-col gap-2">
            {/* Your question: bottom left, just above the + button (Marco 2026-12-10). */}
            <p className="mt-auto self-start truncate rounded-[8px] rounded-bl-[2px] bg-[#141416]/[0.06] px-3 py-1 text-[12.5px] text-heading/80 max-w-[40%] max-lg:max-w-full max-lg:text-[14px]">{msg.q}</p>
          </div>
        )}
      </div>

      <div className="relative pt-2">
        {ideas && (
          <div className="absolute bottom-[calc(100%-4px)] left-0 z-10 flex flex-col items-start gap-1.5 pb-2">
            {ts.suggest.map((s) => <button key={s} type="button" onClick={() => ask(s)} className="rounded-[10px] border border-[#e6e6e9] bg-pf-white px-3.5 py-1.5 text-left text-[13px] font-medium text-heading shadow-[0_4px_14px_-6px_rgba(20,20,22,.18)] hover:bg-[#f7f7f8] max-lg:min-h-11 max-lg:text-[15px]">{s}</button>)}
          </div>
        )}
        <form data-tour="sofia-chat" onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex h-[42px] items-center gap-2 rounded-[10px] border border-[#e6e6e9] bg-[#f7f7f8] pl-1.5 pr-1.5 focus-within:border-[#141416]/30 max-lg:h-12">
          <button type="button" onClick={() => setIdeas((o) => !o)} aria-expanded={ideas} aria-label={ts.ideas} className="grid size-7 shrink-0 place-items-center rounded-[4px] bg-[#141416] text-white transition hover:bg-[#2a2a2e]"><PlusIcon size={14} weight="bold" className={`transition-transform ${ideas ? "rotate-45" : ""}`} /></button>
          <label htmlFor="sofia-kort" className="sr-only">{ts.inputLabel}</label>
          <input id="sofia-kort" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={ts.placeholder} className="min-w-0 flex-1 bg-transparent px-1 text-[13px] text-heading outline-none placeholder:text-heading/45 max-lg:text-[16px]" />
          <button type="submit" aria-label={t.app.common.send} disabled={!draft.trim()} className="grid size-7 shrink-0 place-items-center rounded-[4px] text-white transition disabled:opacity-45" style={{ background: ORANGE }}><ArrowUpIcon size={14} weight="bold" /></button>
        </form>
      </div>
      </div>
      {/* Phones (FEJLLISTE 64): the full figure covered the text, so a small round Sofia sits in the corner instead. */}
      <Image src="/img/sofia-avatar.webp" alt="" width={192} height={192} className="pointer-events-none absolute right-3 top-3 size-14 rounded-full object-cover ring-2 ring-[#141416]/10 lg:hidden" />
      <Image src="/img/sofia-4.webp" alt="" width={574} height={1800} priority className="pointer-events-none max-lg:hidden relative -mt-[calc(clamp(18px,2.6vh,28px)-14px)] -mb-[calc(var(--sofia-h)-100%-clamp(18px,2.6vh,28px)+14px)] h-[var(--sofia-h)] w-auto shrink-0 self-start select-none drop-shadow-[0_10px_24px_rgba(26,15,12,.18)]" style={{ ["--sofia-h" as string]: "calc((100% + 2 * clamp(18px, 2.6vh, 28px)) * 1.75)" }} />
    </section>
  );
}
