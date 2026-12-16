"use client";

// Spørg Sofia (the tutor is Sofia everywhere, Marco 2026-12-16; no Miwa) as a chat you can open from every page (Marco 2026-12-02: "en chatbot man kan åbne alle steder fra, men
// ikke nede i hjørnet"): a button in the top bar opens a panel that slides in from the right over the page you are on.
// Esc or the cross closes it; the conversation stays while you move around. Real AI via the gateway; example answers only as fallback.
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PaperPlaneTiltIcon, XIcon } from "@phosphor-icons/react";
import { answer } from "./sofia-svar";
import { miwaReply } from "@/app/(learner)/miwa-actions";
import { recordClientEvent } from "@/app/(learner)/gamification-actions";
import { gamification } from "@/components/platform/gamification/store";
import { useLocale, useT } from "@/components/i18n/I18nProvider";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
type Msg = { from: "me" | "miwa"; text: string };

export function MiwaButton() {
  const all = useT();
  const t = all.app.miwa;
  const common = all.app.common;
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  const path = usePathname();
  const [busy, setBusy] = useState(false);
  const history = useRef<Msg[]>([]);
  useEffect(() => { history.current = msgs; }, [msgs]);

  // Real AI answer (Marco 2026-12-10); the example answers only when the AI fails, so Sofia never stays silent.
  const send = (q: string) => {
    const text = q.trim();
    if (!text || busy) return;
    const turns: Msg[] = [...history.current, { from: "me" as const, text }].slice(-20);
    setMsgs((m) => [...m, { from: "me" as const, text }]);
    setDraft("");
    setBusy(true);
    void miwaReply(turns, path).then((r) => {
      const reply = r.ok ? r.text : r.error === "PII" ? t.pii : r.error === "LIMIT" ? t.limit : answer(text, locale);
      setMsgs((m) => [...m, { from: "miwa" as const, text: reply }]);
    }).catch(() => setMsgs((m) => [...m, { from: "miwa" as const, text: answer(text, locale) }])).finally(() => setBusy(false));
    // Gamification v1: "Hej Sofia" and "Spørgelysten" count questions to the tutor.
    void recordClientEvent({ type: "TUTOR_QUESTION" }).then((r) => r.ok && gamification.announce(r.gamification));
  };
  const sendRef = useRef(send);
  useEffect(() => { sendRef.current = send; });

  // Where the card sits: from the top of the Mød Sofia card (dashboard) or under the top bar, down to the bottom.
  const [place, setPlace] = useState<React.CSSProperties>({ top: 72, right: 0, bottom: 0, width: 492 });
  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const sofia = document.querySelector('[data-tour="miwa-kort"]')?.getBoundingClientRect();
      // The right-hand column's cards start 20 px inside the column (pl-5); the panel reaches 8 px past them.
      const col = document.querySelector("[data-miwa-cover]")?.getBoundingClientRect();
      setPlace(sofia && sofia.height > 0 && col && col.width > 0
        ? { top: sofia.top, right: 0, bottom: 0, width: window.innerWidth - (col.left + 20 - 8) }
        : { top: 72, right: 0, bottom: 0, width: 492 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs.length]);
  // Other parts of the platform can open the chat (e.g. the dashboard): window.dispatchEvent(new Event("mf-miwa")).
  useEffect(() => {
    // An event with a question as detail (the dashboard chat card) also asks it right away.
    // Or the conversation so far (the dashboard's Sofia card, "Se hele svaret"): the chat continues where it left off.
    const o = (e: Event) => {
      setOpen(true);
      const d = (e as CustomEvent<unknown>).detail;
      if (typeof d === "string" && d.trim()) sendRef.current(d);
      else if (d && typeof d === "object" && Array.isArray((d as { turns?: unknown }).turns)) {
        const turns = (d as { turns: unknown[] }).turns.flatMap((x) => {
          const m = x as { from?: unknown; text?: unknown };
          return (m.from === "me" || m.from === "miwa") && typeof m.text === "string" ? [{ from: m.from, text: m.text } as Msg] : [];
        });
        if (turns.length) setMsgs(turns.slice(-20));
      }
    };
    const c = () => setOpen(false);
    window.addEventListener("mf-miwa", o); window.addEventListener("mf-miwa-close", c);
    return () => { window.removeEventListener("mf-miwa", o); window.removeEventListener("mf-miwa-close", c); };
  }, []);


  return (
    <>
      <button type="button" data-tour="miwa" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="miwa-panel" aria-label={t.ask} title={t.ask} className={`grid size-10 place-items-center rounded-full transition ${open ? "bg-[#141416]/[0.08]" : "hover:bg-[#141416]/[0.06]"}`}>
        {/* Two AI sparkles as a black outline like the bell next to it, the small one above the big one (Marco 2026-12-10). */}
        <svg viewBox="0 0 24 24" className="size-[26px] text-[#141416]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" aria-hidden>
          <path d="M9 7.5c.5 3.9 2.6 6 6.5 6.5-3.9.5-6 2.6-6.5 6.5-.5-3.9-2.6-6-6.5-6.5 3.9-.5 6-2.6 6.5-6.5Z" />
          <path d="M17.5 1.5c.4 2.8 1.7 4.1 4.5 4.5-2.8.4-4.1 1.7-4.5 4.5-.4-2.8-1.7-4.1-4.5-4.5 2.8-.4 4.1-1.7 4.5-4.5Z" />
        </svg>
      </button>

      {/* Floating chat card (Marco 2026-12-10): on the dashboard it starts level with the top of the Mød Sofia card,
          runs to the right edge and the bottom of the window and covers the right-hand column; the page behind is dimmed.
          Elsewhere it starts under the top bar. Clicking outside closes it. */}
      <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
        <button type="button" tabIndex={-1} aria-label={t.closeMiwa} onClick={() => setOpen(false)} className={`absolute inset-0 cursor-default bg-[#1a0f0c]/25 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside id="miwa-panel" aria-label={t.ask} style={place} className={`absolute flex max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-tl-[10px] bg-pf-white text-[#141416] shadow-[-24px_0_48px_-20px_rgba(32,22,19,.45)] transition duration-200 ease-[cubic-bezier(.2,.7,.2,1)] ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>
          <header className="flex shrink-0 items-center gap-3 border-b border-[#f0f0f2] px-5 py-4">
            <Image src="/img/sofia-avatar.webp" alt="" width={192} height={192} className="size-11 shrink-0 rounded-full ring-2 ring-[#141416]/10" />
            <span className="min-w-0 flex-1 leading-tight"><b className="block text-[16px] font-semibold">Sofia</b><span className="text-[12.5px] text-[#141416]/55">{t.subtitle}</span></span>
            <button type="button" onClick={() => setOpen(false)} aria-label={common.close} className="grid size-9 place-items-center rounded-full hover:bg-[#f0f0f2]"><XIcon size={17} weight="bold" /></button>
          </header>
          <div ref={box} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-5 [scrollbar-width:none]" aria-live="polite">
            <p className="max-w-[85%] rounded-[10px] rounded-bl-[6px] bg-[#f4f4f5] px-4 py-2.5 text-[14px] leading-relaxed">{t.hello}</p>
            {msgs.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {t.suggest.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-[8px] border border-[#e6e6e9] px-3.5 py-1.5 text-left text-[13px] font-medium hover:bg-[#f7f7f8]">{s}</button>)}
              </div>
            )}
            {msgs.map((m, i) => m.from === "me"
              ? <div key={i} className="flex justify-end"><p className="max-w-[85%] rounded-[10px] rounded-br-[6px] px-4 py-2.5 text-[14px] leading-relaxed text-white" style={{ background: ORANGE }}>{m.text}</p></div>
              : <p key={i} className="max-w-[85%] whitespace-pre-line rounded-[10px] rounded-bl-[6px] bg-[#f4f4f5] px-4 py-2.5 text-[14px] leading-relaxed">{m.text}</p>)}
            {busy && <p className="w-fit rounded-[10px] rounded-bl-[6px] bg-[#f4f4f5] px-4 py-2.5 text-[14px] text-[#141416]/55">{t.typing}</p>}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="shrink-0 border-t border-[#f0f0f2] p-4">
            <div className="flex items-end gap-2 rounded-[10px] border border-[#e6e6e9] p-1.5 pl-3 focus-within:border-[#141416]/35">
              <label htmlFor="miwa-draft-panel" className="sr-only">{t.inputLabel}</label>
              <textarea ref={input} id="miwa-draft-panel" rows={1} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(draft); } }} placeholder={t.placeholder} className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-[#141416]/45" />
              <button type="submit" aria-label={common.send} disabled={!draft.trim() || busy} className="grid size-10 shrink-0 place-items-center rounded-full text-white disabled:opacity-45" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" /></button>
            </div>
            <p className="mt-1.5 px-1 text-[11.5px] text-[#141416]/50">{t.privacy}</p>
          </form>
        </aside>
      </div>
    </>
  );
}
