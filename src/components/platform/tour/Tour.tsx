"use client";

// Sofia's guided tour (Marco 2026-12-16): one flow for everyone in his order (src/lib/tour.ts) — dashboard, top bar,
// every sidebar page, every Indstillinger tab, Hjælp — with extra steps for company admins. It starts by
// itself once (seen is stored per user in the database), and Hjælp › Kom i gang (?tur=1) starts it again.
// Never moves on by itself: Næste, Tilbage and Luk on every step, Esc closes and the arrow keys move. Every step points at
// a real element; one that is not visible (e.g. on a phone) is skipped. On phones the bubble is a sheet at the bottom
// (thumb reach) and the target is scrolled into the free space above it. It lives in the app frame, so it survives page
// changes; the current step is kept in sessionStorage while it walks across pages.
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from "@phosphor-icons/react";
import { markTourSeen } from "@/app/(learner)/tour-actions";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";
import { COMMUNITY_ENABLED, LEADERBOARD_ENABLED } from "@/lib/config/features";
import { nextShown, onStepPage, parseSaved, pickTarget, selectorFor, shouldAutoStart, tourSteps, type SavedTour, type TourKind } from "@/lib/tour";

const SAVED = "mf-tour";
const AUTO = "mf-tour-auto"; // the tour already started by itself in this browser session
const INK = "var(--pf-201613)";
const WAIT_MS = 10_000; // how long a step waits for its target after the page has opened, before it is skipped
const PHONE = "(max-width: 639px)";
const PAD = 8; // space between the target and the highlight ring
const TOP_BAR = 72;

type Box = { top: number; left: number; width: number; height: number };

/** The first element with this data-tour value that is actually on screen (not display:none, not zero size). */
function findVisible(target: string): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(selectorFor(target))) {
    if (el.closest("[data-mf-tour]")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    // The whole page (phones' fallback for sidebar steps) only counts once its content has loaded.
    if (target === "side-indhold" && r.height < 320) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    return el;
  }
  return null;
}
const isVisible = (target: string) => findVisible(target) !== null;

/** Scroll the target into the free space: under the top bar, and above the bottom sheet on phones. */
function bringIntoView(el: HTMLElement, bottomFree: number) {
  el.scrollIntoView({ block: "nearest", inline: "nearest" });
  const r = el.getBoundingClientRect();
  const top = TOP_BAR + PAD + 4;
  const bottom = window.innerHeight - bottomFree - PAD - 4;
  let dy = 0;
  if (r.height > bottom - top || r.top < top) dy = r.top - top;
  else if (r.bottom > bottom) dy = r.bottom - bottom;
  if (Math.abs(dy) > 1) window.scrollBy({ top: dy, behavior: "instant" as ScrollBehavior });
}

function Face({ size }: { size: number }) {
  return <Image src="/img/sofia-avatar.webp" alt="" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#141416]/10" style={{ width: size, height: size }} />;
}

export function Tour({ kind, seen, name, tool, lessonHref, personal = false }: { kind: TourKind; seen: boolean; name: string; tool: string | null; lessonHref: string; personal?: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const search = useSearchParams().toString();
  const t = useT();
  const tt = t.app.tour;
  const steps = useMemo(() => tourSteps(kind, { community: COMMUNITY_ENABLED, leaderboard: LEADERBOARD_ENABLED }), [kind]);
  const total = steps.length;

  const [state, setState] = useState<SavedTour | null>(null);
  const [box, setBox] = useState<Box | null>(null); // the highlighted target, in viewport pixels
  const [phone, setPhone] = useState(false);
  const [sheetH, setSheetH] = useState(220);
  const [bubbleH, setBubbleH] = useState(210);
  const card = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLElement | null>(null);
  const before = useRef<Element | null>(null); // focus to give back when the tour closes

  const i = state?.i ?? null;
  const step = i === null ? undefined : steps[i];
  const here = useMemo(() => ({ pathname: path, search }), [path, search]);
  const onPage = step ? onStepPage(step, path, search) : false;

  const save = (s: SavedTour | null) => {
    try { if (s) sessionStorage.setItem(SAVED, JSON.stringify(s)); else sessionStorage.removeItem(SAVED); } catch { /* private mode */ }
  };
  const go = useCallback((n: number, dir: 1 | -1) => {
    target.current = null;
    setBox(null);
    const s = { kind, i: n, dir };
    setState(s);
    save(s);
  }, [kind]);
  const close = useCallback(() => {
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: false }));
    target.current = null;
    setBox(null);
    setState(null);
    save(null);
    const back = before.current as HTMLElement | null;
    if (back && typeof back.focus === "function" && document.contains(back)) back.focus();
  }, []);
  const move = useCallback((dir: 1 | -1) => {
    if (i === null) return;
    const n = nextShown(steps, i, dir, here, isVisible);
    if (n === null) { if (dir === 1) close(); return; }
    go(n, dir);
  }, [i, steps, here, go, close]);

  // Phone or not (the bubble is a bottom sheet on phones).
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const f = () => setPhone(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);

  // Start: continue a tour that is walking across pages, start again from Hjælp (?tur=1), or start by itself once on
  // the page the role lands on. This also runs when Next shows a kept page again (a hidden copy of the frame keeps its
  // old state), so sessionStorage is the one truth: no saved step means no tour.
  useEffect(() => {
    let saved: SavedTour | null = null;
    let autoDone = false;
    try {
      saved = parseSaved(sessionStorage.getItem(SAVED), kind, total);
      autoDone = sessionStorage.getItem(AUTO) === kind;
    } catch { /* private mode */ }
    const params = new URLSearchParams(window.location.search);
    const restart = params.has("tur");
    if (restart) {
      params.delete("tur");
      const q = params.toString();
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${q ? `?${q}` : ""}${window.location.hash}`);
    }
    const auto = !autoDone && shouldAutoStart({ kind, seen, pathname: window.location.pathname, restart, resuming: Boolean(saved) });
    const next = restart || auto ? { kind, i: 0, dir: 1 as const } : saved;
    if ((restart || auto) && next) {
      before.current = document.activeElement;
      save(next);
      try { sessionStorage.setItem(AUTO, kind); } catch { /* private mode */ }
      if (!seen) void markTourSeen(kind);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the browser after hydration / when shown again
    setState(next);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount (the frame re-mounts between route groups)
  }, []);

  // Open the step's page, then wait for its target; a target that never shows is skipped.
  useEffect(() => {
    if (!step) return;
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: false }));
    if (!onPage) { router.push(step.href); return; }
    // The profile step opens the profile menu to show what is in it.
    if (step.menu) window.setTimeout(() => window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: true })), 60);
    const started = Date.now();
    let alive = true;
    const look = () => {
      if (!alive) return;
      const found = pickTarget(step.targets, isVisible);
      if (found) {
        const el = findVisible(found)!;
        target.current = el;
        bringIntoView(el, phone ? sheetH : 0);
        return;
      }
      if (Date.now() - started > WAIT_MS) {
        const n = nextShown(steps, i!, state!.dir, here, isVisible);
        if (n === null || n === i) close(); else go(n, state!.dir);
        return;
      }
      window.setTimeout(look, 120);
    };
    look();
    return () => { alive = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run per step and page; sheet height only matters on arrival
  }, [i, onPage, path, search]);

  // Follow the target while it moves (scrolling, late layout, fonts): measure every frame, update only on change.
  useEffect(() => {
    if (i === null) return;
    let raf = 0;
    let last = "";
    const tick = () => {
      const el = target.current;
      if (el && document.contains(el)) {
        const r = el.getBoundingClientRect();
        const key = `${r.top}|${r.left}|${r.width}|${r.height}`;
        if (key !== last) { last = key; setBox({ top: r.top, left: r.left, width: r.width, height: r.height }); }
      } else if (last) { last = ""; setBox(null); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [i]);

  // The bubble's real height (for placing it on desktop and for the free space above the sheet on phones).
  useLayoutEffect(() => {
    const el = card.current;
    if (!el) return;
    const ro = new ResizeObserver(() => { const h = el.getBoundingClientRect().height; if (phone) setSheetH(h); else setBubbleH(h); });
    ro.observe(el);
    return () => ro.disconnect();
  });

  // Phones: room under the page, so even the last card can scroll up above the sheet; once the sheet's real height is
  // known, keep the target in the free space above it.
  const open = i !== null;
  useEffect(() => {
    if (!open || !phone) return;
    const body = document.body;
    const was = body.style.paddingBottom;
    body.style.paddingBottom = `${sheetH + 16}px`;
    if (target.current) bringIntoView(target.current, sheetH);
    return () => { body.style.paddingBottom = was; };
  }, [open, phone, sheetH]);

  // Each new step: focus the bubble, so a screen reader reads the title and text and Tab reaches the buttons.
  const shown = Boolean(step && onPage && box);
  useEffect(() => {
    if (shown) card.current?.focus({ preventScroll: true });
  }, [shown, i]);

  // Keyboard: Esc closes, the arrow keys move, Tab stays inside the bubble.
  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable=true]");
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (typing) return;
      if (e.key === "ArrowRight" && i < total - 1) { e.preventDefault(); move(1); }
      if (e.key === "ArrowLeft" && i > 0) { e.preventDefault(); move(-1); }
      if (e.key === "Tab" && card.current) {
        const f = [...card.current.querySelectorAll<HTMLElement>("button, a[href]")];
        if (!f.length) return;
        const first = f[0]!, lastEl = f[f.length - 1]!;
        if (!card.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && (document.activeElement === first || document.activeElement === card.current)) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i, total, move, close]);

  if (i === null || !step) return null;

  const first = i === 0;
  const last = i === total - 1;
  const words = tt.steps[step.id];
  const vars = { name: name || tt.fallbackName, tool: tool || tt.toolFallback };
  const title = format(words.title, vars);
  const text =
    step.id === "forYou" && personal ? tt.forYouPersonal
    : step.id === "navCommunity" && COMMUNITY_ENABLED ? tt.communityOpen
    : step.id === "navLeaderboard" && LEADERBOARD_ENABLED ? tt.leaderboardOpen
    : format(words.text, vars);

  // The end: everyone starts lesson 1.1; admins can go to the invite form instead.
  const finish = () => {
    close();
    router.push(lessonHref);
  };
  const invite = () => {
    close();
    router.push("/konto?fane=teams");
    const started = Date.now();
    const focus = () => {
      const field = document.querySelector<HTMLElement>(`${selectorFor("inviter-form")} textarea`);
      if (field && field.getClientRects().length) { field.scrollIntoView({ block: "center" }); field.focus(); return; }
      if (Date.now() - started < 8000) window.setTimeout(focus, 150);
    };
    focus();
  };

  // The highlight: the target plus a little air, kept inside the free part of the screen.
  const freeTop = 4;
  const freeBottom = window.innerHeight - (phone ? sheetH + 4 : 4);
  const hole = box && (() => {
    const top = Math.max(box.top - PAD, freeTop);
    const bottom = Math.min(box.top + box.height + PAD, freeBottom);
    const left = Math.max(box.left - PAD, 4);
    const right = Math.min(box.left + box.width + PAD, window.innerWidth - 4);
    return bottom - top > 8 && right - left > 8 ? { top, left, width: right - left, height: bottom - top } : null;
  })();

  // Desktop: beside the target where there is room (below, above, right, left), else in the corner.
  const W = 360;
  const GAP = 14;
  const vw = window.innerWidth, vh = window.innerHeight;
  const clampX = (x: number) => Math.max(16, Math.min(x, vw - W - 16));
  const clampY = (y: number) => Math.max(16, Math.min(y, vh - bubbleH - 16));
  const place: React.CSSProperties | null = phone || !hole ? null
    : hole.top + hole.height + GAP + bubbleH < vh - 12 ? { top: hole.top + hole.height + GAP, left: clampX(hole.left + hole.width / 2 - W / 2) }
    : hole.top - GAP - bubbleH > 12 ? { top: hole.top - GAP - bubbleH, left: clampX(hole.left + hole.width / 2 - W / 2) }
    : hole.left + hole.width + GAP + W < vw - 12 ? { top: clampY(hole.top), left: hole.left + hole.width + GAP }
    : hole.left - GAP - W > 12 ? { top: clampY(hole.top), left: hole.left - GAP - W }
    : { top: vh - bubbleH - 16, left: vw - W - 16 };

  const btn = "inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[14px] font-semibold transition max-sm:h-11";
  const ghost = `${btn} border border-[var(--pf-ebe4e0)] bg-pf-white text-heading hover:border-[#141416]/30`;

  return (
    <div className="fixed inset-0 z-[100]" data-mf-tour>
      {/* Dim everything except the target; clicks outside the bubble do nothing (the tour is modal). */}
      {hole ? (
        <div aria-hidden className="pointer-events-none fixed rounded-[10px] transition-[top,left,width,height] duration-200 ease-out motion-reduce:transition-none" style={{ ...hole, boxShadow: "0 0 0 3px rgba(255,255,255,.95), 0 0 0 9999px rgba(26,15,12,.6)" }} />
      ) : (
        <div aria-hidden className="fixed inset-0 bg-[#1a0f0c]/60" />
      )}
      <div aria-hidden className="fixed inset-0" />

      {!shown ? (
        // Between pages: never a bubble pointing at nothing, but always a way out.
        <div role="status" className="fixed bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-[10px] bg-pf-white py-2 pl-4 pr-2 text-[14px] text-heading shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]">
          <span>{tt.loading}</span>
          <button type="button" onClick={close} className={ghost}>{t.app.common.close}</button>
        </div>
      ) : (
        <div
          ref={card}
          role="dialog"
          aria-modal="true"
          aria-label={`${tt.dialog}: ${title}`}
          aria-describedby="mf-tour-text"
          tabIndex={-1}
          data-tour-bubble
          className={`fixed bg-pf-white text-heading outline-none shadow-[0_24px_60px_-20px_rgba(0,0,0,.55)] ${phone ? "inset-x-0 bottom-0 rounded-t-[14px] border-t border-[var(--pf-ebe4e0)] px-4 pt-4 pb-[max(16px,env(safe-area-inset-bottom))]" : "w-[360px] rounded-[10px] border border-[var(--pf-ebe4e0)] p-4"}`}
          style={place ?? undefined}
        >
          <div className="flex items-start gap-3">
            <Face size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-heading/60">Sofia · <span className="tabular-nums">{format(tt.stepOf, { n: i + 1, total })}</span></p>
              <h2 id="mf-tour-title" className="text-[17px] font-extrabold leading-tight tracking-[-0.01em]">{title}</h2>
            </div>
            <button type="button" onClick={close} aria-label={tt.close} title={tt.close} className="grid size-9 shrink-0 place-items-center rounded-full text-heading/60 hover:bg-[#141416]/[0.06]"><XIcon size={16} weight="bold" /></button>
          </div>
          <p id="mf-tour-text" className="mt-2.5 text-[14.5px] leading-relaxed text-heading/80">{text}</p>
          <div aria-hidden className="mt-3.5 h-1 overflow-hidden rounded-full bg-heading/10"><span className="block h-full rounded-full bg-heading/60 transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((i + 1) / total) * 100}%` }} /></div>
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {first
              ? <button type="button" onClick={close} className={ghost}>{tt.later}</button>
              : <button type="button" onClick={() => move(-1)} className={ghost}><ArrowLeftIcon size={14} weight="bold" aria-hidden />{tt.back}</button>}
            <span className="flex-1" />
            {last && kind === "admin" && <button type="button" data-tour-invite onClick={invite} className={ghost}>{tt.inviteTeam}</button>}
            {last
              ? <button type="button" data-tour-next onClick={finish} data-ink className={`${btn} text-pf-white`} style={{ background: INK }}>{tt.startLesson}<ArrowRightIcon size={14} weight="bold" aria-hidden /></button>
              : <button type="button" data-tour-next onClick={() => move(1)} data-ink className={`${btn} text-pf-white`} style={{ background: INK }}>{first ? tt.showMe : tt.next}<ArrowRightIcon size={14} weight="bold" aria-hidden /></button>}
          </div>
        </div>
      )}
    </div>
  );
}
