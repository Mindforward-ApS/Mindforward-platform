"use client";

// Unlock experience (spec 5.2), mounted once in the learner layout:
// - COMMON badge → toast at the top for ~3 s, never interrupts.
// - RARE badge and level up → full scene (dark overlay, pop, orange confetti, "Kun X % har denne", Del på LinkedIn /
//   Fortsæt, Sofia).
// - Afterwards the badge flies to the badge counter (data-badge-target) and the counter hops.
// - One at a time from the queue; every unlock is also announced as text in a polite live region.
// - Calm mode (setting or prefers-reduced-motion) removes all movement.
// Also applies the accessibility preferences to <html> so they hold everywhere.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LinkedinLogoIcon, TrophyIcon, XIcon } from "@phosphor-icons/react";
import { markBadgesSeen, pullUnlocks } from "@/app/(learner)/gamification-actions";
import { HexBadge, toneFor } from "./HexBadge";
import { gamification, useCalm, useGamification, type QueueItem } from "./store";
import { ORANGE_AA } from "./tokens";
import { badgeText, levelName } from "./names";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

const TOAST_MS = 6000;

function useApplyPrefs() {
  const prefs = useGamification((s) => s.prefs);
  useEffect(() => {
    const el = document.documentElement;
    el.toggleAttribute("data-a11y-large", prefs.largeText);
    el.toggleAttribute("data-a11y-contrast", prefs.highContrast);
    el.toggleAttribute("data-a11y-dyslexia", prefs.dyslexia);
    el.toggleAttribute("data-a11y-calm", prefs.calm);
  }, [prefs]);
}

/** Moves a copy of the badge from `from` to the counter, then calls done. Skipped in calm mode. */
function flyToCounter(from: DOMRect | null, icon: string, calm: boolean, done: () => void) {
  const target = document.querySelector<HTMLElement>("[data-badge-target]");
  const to = target?.getBoundingClientRect();
  if (calm || !from || !to || to.width === 0) return done();
  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  ghost.className = "gm-fly";
  ghost.dataset.icon = icon;
  Object.assign(ghost.style, { left: `${from.left + from.width / 2 - 20}px`, top: `${from.top + from.height / 2 - 22}px` });
  document.body.appendChild(ghost);
  requestAnimationFrame(() => {
    ghost.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(.35)`;
    ghost.style.opacity = "0.2";
  });
  window.setTimeout(() => {
    ghost.remove();
    done();
  }, 720);
}

function Toast({ item, calm, onDone }: { item: Extract<QueueItem, { kind: "badge" }>; calm: boolean; onDone: (r: DOMRect | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  const [paused, setPaused] = useState(false);
  const t = useT();
  const bt = badgeText(t, item.badge.id, item.badge);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => done.current(ref.current?.getBoundingClientRect() ?? null), TOAST_MS);
    return () => window.clearTimeout(t);
  }, [paused]);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="gm-toast pointer-events-auto fixed inset-x-0 top-4 z-[80] mx-auto flex w-[min(420px,calc(100vw-32px))] items-center gap-4 overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white py-3.5 pl-4 pr-3 text-heading shadow-[0_24px_50px_-14px_rgba(26,15,12,.4)]"
    >
      <span className={calm ? "" : "gm-pop"}><HexBadge icon={item.badge.icon} tone={toneFor(item.badge.tier, true)} size={60} /></span>
      <div className="min-w-0 flex-1 leading-tight">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-heading">{t.app.unlock.toast}</p>
        <p className="mt-0.5 text-[17px] font-extrabold">{bt.name}</p>
        {bt.description && <p className="mt-1 text-[13px] leading-snug text-heading/70">{bt.description}</p>}
      </div>
      <button type="button" onClick={() => done.current(ref.current?.getBoundingClientRect() ?? null)} aria-label={t.app.common.close} className="grid size-8 shrink-0 self-start place-items-center rounded-full hover:bg-[#f4f4f5]"><XIcon size={15} weight="bold" /></button>
      {/* Time left before it closes (stops while paused). */}
      {!calm && <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#141416]/40" style={{ animation: `gm-shrink ${TOAST_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }} />}
    </div>
  );
}

const CONFETTI = Array.from({ length: 36 }, (_, i) => i);

function Scene({ item, calm, onDone }: { item: QueueItem; calm: boolean; onDone: (r: DOMRect | null) => void }) {
  const go = useRef<HTMLButtonElement>(null);
  const share = useRef<HTMLAnchorElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  const close = () => onDone(badge.current?.getBoundingClientRect() ?? null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    go.current?.focus();
    return () => prev?.focus?.();
  }, []);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      // Focus stays in the dialog: two buttons.
      e.preventDefault();
      (document.activeElement === go.current ? share.current : go.current)?.focus();
    }
  };
  const t = useT();
  const tu = t.app.unlock;
  const isLevel = item.kind === "level";
  const title = isLevel ? levelName(t, item.level.title) : badgeText(t, item.badge.id, item.badge).name;
  const url = typeof window === "undefined" ? "" : `${window.location.origin}/praestationer`;
  const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-[#1a0f0c]/80 p-4" onKeyDown={onKey}>
      {!calm && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {CONFETTI.map((i) => <span key={i} className="gm-confetti" style={{ left: `${(i * 97) % 100}%`, animationDelay: `${(i % 9) * 0.09}s`, background: ["#FFC542", "#FF7A2F", "#EC333B", "#FF9A3C"][i % 4] }} />)}
        </div>
      )}
      <div role="dialog" aria-modal="true" aria-labelledby="gm-scene-title" aria-describedby="gm-scene-desc" className="relative w-full max-w-[420px] rounded-[10px] bg-pf-white px-8 pb-7 pt-9 text-center text-heading">
        <Image src="/img/sofia-avatar.webp" alt="Sofia" width={72} height={72} className="absolute -top-9 right-6 size-[72px] rounded-full object-cover ring-4 ring-pf-white" />
        <div ref={badge} className={`mx-auto grid w-fit place-items-center ${calm ? "" : "gm-pop"}`}>
          {isLevel ? <span className="grid size-[104px] place-items-center rounded-full text-pf-white" style={{ background: ORANGE_AA }}><TrophyIcon size={46} weight="fill" /></span> : <HexBadge icon={item.badge.icon} tone={toneFor(item.badge.tier, true)} size={104} />}
        </div>
        <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.08em] text-heading">{isLevel ? tu.newLevel : tu.rareBadge}</p>
        <h2 id="gm-scene-title" className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.02em]">{title}</h2>
        <p id="gm-scene-desc" className="mt-1.5 text-[14.5px] text-heading/70">
          {isLevel ? format(tu.nowLevel, { nr: item.level.nr }) : format(tu.share, { pct: item.badge.sharePct ?? 1 })}
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a ref={share} href={linkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]">
            <LinkedinLogoIcon size={17} weight="fill" />{tu.linkedIn}<span className="sr-only">{tu.newTab}</span>
          </a>
          <button ref={go} type="button" onClick={close} className="inline-flex h-11 flex-1 items-center justify-center rounded-[8px] px-6 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE_AA }}>{t.app.common.continue}</button>
        </div>
      </div>
    </div>
  );
}

/** Features that record events on the server (øvemiljø) fire "mf-activity"; then we ask for new unlocks. */
function usePullOnActivity() {
  useEffect(() => {
    let t = 0;
    const pull = () => {
      window.clearTimeout(t);
      t = window.setTimeout(async () => {
        const r = await pullUnlocks();
        if (r.ok) gamification.receive(r.hud, r.unseen);
      }, 250);
    };
    window.addEventListener("mf-activity", pull);
    return () => {
      window.removeEventListener("mf-activity", pull);
      window.clearTimeout(t);
    };
  }, []);
}

export function GamificationLayer() {
  useApplyPrefs();
  usePullOnActivity();
  const calm = useCalm();
  const head = useGamification((s) => s.queue[0]);
  const said = useGamification((s) => s.said);
  const busy = useRef(false);

  const finish = (item: QueueItem) => (rect: DOMRect | null) => {
    if (busy.current) return;
    busy.current = true;
    const icon = item.kind === "badge" ? item.badge.icon : "Trophy";
    flyToCounter(rect, icon, calm || item.kind === "level", () => {
      busy.current = false;
      gamification.shift();
      if (item.kind === "badge") void markBadgesSeen([item.badge.id]);
    });
  };

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only" data-testid="gm-announcer">{said}</div>
      {head && head.kind === "badge" && head.badge.tier === "COMMON" && <Toast key={head.key} item={head} calm={calm} onDone={finish(head)} />}
      {head && (head.kind === "level" || head.badge.tier === "RARE") && <Scene key={head.key} item={head} calm={calm} onDone={finish(head)} />}
    </>
  );
}
