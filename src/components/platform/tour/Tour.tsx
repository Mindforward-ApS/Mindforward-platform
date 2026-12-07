"use client";

// Guided tour on first login (Marco 2026-12-02): Sofia (the tutor) and Miwa (the assistant) show people around instead
// of an Udforsk page. It shows the most important place on the dashboard, Kurser, Playbook, Øvemiljø and Præstationer
// ("det er meget vigtigt" that it opens them) and where Miwa is. It lives in the app frame, so it survives the page
// changes; the current step is kept in sessionStorage. Shown once per browser; Hjælp and ?tur=1 start it again.
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const DONE = "mf-tour-done";
const STEP = "mf-tour-step";
type Who = "sofia" | "miwa";
/** target = a data-tour value, or "css:<selector>"; path = the page the step is on. */
interface Step { who: Who; path: string; target?: string; title: string; text: string; ui?: { days?: boolean; search?: boolean; bell?: boolean; miwa?: boolean }; click?: string }

// The most important things, shown in action and quickly (Marco 2026-12-02: "vis hvad tingene gør … hurtigere …
// gå processen af indholdet hurtigt igennem"): the dashboard, a lesson from Se to Prøv, Kurser, Playbook, Øvemiljø,
// Præstationer, and the top bar opening up (the week, search, notifications) and Miwa's chat sliding in.
const steps = (name: string): Step[] => [
  { who: "sofia", path: "/hjem", title: `Hej ${name}, jeg er Sofia`, text: "Din tutor. Miwa og jeg viser dig hurtigt det vigtigste." },
  { who: "sofia", path: "/hjem", target: "mine-kurser", title: "Her starter du hver dag", text: "Dine kurser står her. Tryk på det, du er i gang med, for at fortsætte." },
  { who: "sofia", path: "/forloeb/byg-en-app/4", target: "css:[aria-label='Lektionens trin']", title: "Sådan er en lektion", text: "Lær, Prøv, Quiz og Gennemført. Cirka fem minutter." },
  { who: "sofia", path: "/forloeb/byg-en-app/4", target: "css:aside[aria-label='Sofia']", title: "Jeg er med hele vejen", text: "Jeg står ved siden af lektionen og hjælper dig i hvert trin." },
  { who: "sofia", path: "/forloeb", target: "ku-alle", title: "Dine kurser", text: "De åbner ét ad gangen." },
  { who: "miwa", path: "/playbook", target: "pb-valgt", title: "Playbook", text: "Færdige prompts. Kopiér eller prøv dem." },
  { who: "miwa", path: "/sandkasse", target: "/sandkasse", title: "Øvemiljø", text: "Øv med øvedata. Du kan ikke gøre noget forkert." },
  { who: "sofia", path: "/praestationer", target: "pr-fremgang", title: "Din fremgang", text: "Point, niveau og badges." },
  { who: "sofia", path: "/praestationer", target: "streak", ui: { days: true }, title: "Dage i træk", text: "Hold musen over flammen, så ser du din uge." },
  { who: "miwa", path: "/praestationer", target: "soeg-aaben", ui: { search: true }, title: "Søg", text: "Find kurser, skabeloner og sider på et øjeblik." },
  { who: "sofia", path: "/praestationer", target: "notif-menu", ui: { bell: true }, title: "Notifikationer", text: "Det seneste fra mig og din leder." },
  { who: "miwa", path: "/praestationer", target: "css:#miwa-panel", ui: { miwa: true }, title: "Og her er jeg", text: "Spørg Miwa åbner mig fra alle sider. Spørg om alt." },
  { who: "sofia", path: "/hjem", title: "Klar?", text: "Lad os tage din første lektion sammen." },
];
const AUTO_MS = 3800; // each step plays by itself; hover the bubble or press pause to stop

function Face({ who, size }: { who: Who; size: number }) {
  return who === "sofia"
    ? <Image src="/img/sofia-avatar.webp" alt="Sofia" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-full bg-[#fff1e6] ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }}><Image src="/img/miwa-star.webp" alt="Miwa" width={size} height={size} className="h-[86%] w-auto" /></span>;
}

const find = (target?: string) => (target ? document.querySelector(target.startsWith("css:") ? target.slice(4) : `[data-tour="${target}"]`) : null);
// Exact page, except Øvemiljø, which forwards to /sandkasse/<tool>.
const onPath = (path: string, step: string) => path === step || (step === "/sandkasse" && path.startsWith("/sandkasse/"));

export function Tour({ name, nextHref }: { name: string; nextHref: string }) {
  const router = useRouter();
  const path = usePathname();
  const [i, setI] = useState<number | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  // The step's element is not on the page (e.g. hidden on a phone): show the bubble in the middle instead of waiting
  // forever behind the dark layer (that locked the platform, 2026-12-07).
  const [lost, setLost] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const all = steps(name || "der");
  const s = i === null ? undefined : all[i];

  // Start on the dashboard the first time (or with ?tur=1); continue on other pages from sessionStorage.
  useEffect(() => {
    let start: number | null = null;
    try {
      const saved = sessionStorage.getItem(STEP);
      if (saved !== null) start = Number(saved);
      else if (path === "/hjem" && (new URLSearchParams(location.search).has("tur") || localStorage.getItem(DONE) !== "1")) start = 0;
    } catch { /* private mode */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the browser once after hydration
    if (start !== null) setI(start);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (n: number) => { setRect(null); setLost(false); setHover(false); setI(n); try { sessionStorage.setItem(STEP, String(n)); } catch { /* private mode */ } };
  const close = () => {
    setI(null);
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: false }));
    window.dispatchEvent(new CustomEvent("mf-tour-ui", { detail: {} }));
    window.dispatchEvent(new Event("mf-miwa-close"));
    try { sessionStorage.removeItem(STEP); localStorage.setItem(DONE, "1"); } catch { /* private mode */ }
  };

  // Open the step's page, then find (and wait for) its target.
  const target = s?.target, stepPath = s?.path, ui = s?.ui, click = s?.click;
  useLayoutEffect(() => {
    if (!stepPath) return;
    if (!onPath(path, stepPath)) { router.push(stepPath); return; }
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: target === "profil-menu" }));
    window.dispatchEvent(new CustomEvent("mf-tour-ui", { detail: ui ?? {} }));
    window.dispatchEvent(new Event(ui?.miwa ? "mf-miwa" : "mf-miwa-close"));
    if (click) window.setTimeout(() => (document.querySelector(`[data-tour="${click}"]`) as HTMLElement | null)?.click(), 120);
    let tries = 0;
    const measure = () => {
      const el = find(target);
      const r = el?.getBoundingClientRect();
      const visible = r && r.width > 0 && r.height > 0;
      setRect(visible ? r : null);
      setLost(Boolean(target) && !visible);
    };
    const id = window.setInterval(() => { tries++; const el = find(target); if ((el && tries > (ui || click ? 5 : 0)) || !target || tries > 40) { window.clearInterval(id); measure(); } }, 80);
    window.addEventListener("resize", measure);
    return () => { window.clearInterval(id); window.removeEventListener("resize", measure); };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- ui/click belong to the step (i)
  }, [path, stepPath, target, router, i]);

  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight" && i < all.length - 1) go(i + 1); if (e.key === "ArrowLeft" && i > 0) go(i - 1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  // Autoplay: the next step comes by itself once the current one is shown (not on the first and last step).
  const shown = i !== null && s && onPath(path, s.path) && (!s.target || rect || lost);
  useEffect(() => {
    if (!shown || paused || hover || i === null || i === 0 || i >= all.length - 1) return;
    const id = window.setTimeout(() => go(i + 1), AUTO_MS);
    return () => window.clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, paused, hover, i]);

  if (i === null || !s) return null;
  const arriving = !onPath(path, s.path) || (s.target && !rect && !lost);
  const last = i === all.length - 1;
  const pad = 8;
  const below = rect && rect.bottom + 230 < window.innerHeight;
  const W = 376;
  const bubble: React.CSSProperties = rect
    ? below
      ? { top: rect.bottom + 16, left: Math.max(16, Math.min(rect.left + rect.width / 2 - W / 2, window.innerWidth - W - 16)) }
      : rect.top > 300
        ? { top: Math.max(16, rect.top - 16 - 200), left: Math.max(16, Math.min(rect.left + rect.width / 2 - W / 2, window.innerWidth - W - 16)) }
        : { top: Math.max(16, rect.top), left: Math.max(16, rect.left - W - 16) }
    : { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Rundvisning">
      {rect ? (
        <div className="pointer-events-none fixed rounded-[16px] transition-all duration-200" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2, boxShadow: "0 0 0 3px #FF7A2F, 0 0 28px 6px rgba(255,122,47,.55), 0 0 0 9999px rgba(26,15,12,.62)" }} />
      ) : (
        <div className="fixed inset-0 bg-[#1a0f0c]/62" />
      )}
      {/* Always a way out, also while a page is loading (never lock the platform). */}
      {arriving && <button type="button" onClick={close} className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#141416] shadow-lg">Spring turen over</button>}
      {!arriving && (
        <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="fixed w-[360px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[20px] bg-white p-4 text-[#141416] shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] transition-all duration-300" style={bubble}>
          <div className="flex items-start gap-3">
            <Face who={s.who} size={48} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-[#d9541e]">{s.who === "sofia" ? "Sofia" : "Miwa"}</p>
              <h2 className="text-[18px] font-extrabold leading-tight tracking-[-0.01em]">{s.title}</h2>
            </div>
            <button type="button" onClick={close} aria-label="Spring turen over" className="grid size-8 shrink-0 place-items-center rounded-full text-[#141416]/60 hover:bg-[#f0f0f2]"><XIcon size={16} weight="bold" /></button>
          </div>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#141416]/80">{s.text}</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[12px] font-semibold tabular-nums text-[#141416]/50">{i + 1} af {all.length}</span>
            {i > 0 && !last && <button type="button" onClick={() => setPaused((x) => !x)} className="text-[12px] font-semibold text-[#141416]/55 hover:underline">{paused ? "Afspil" : "Pause"}</button>}
            <span className="ml-auto flex gap-2">
              {i > 0 && <button type="button" onClick={() => go(i - 1)} aria-label="Tilbage" className="grid size-10 place-items-center rounded-full border border-[#141416]/15 hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" /></button>}
              {last
                ? <a href={nextHref} onClick={close} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>Start første lektion<ArrowRightIcon size={14} weight="bold" /></a>
                : <button type="button" onClick={() => go(i + 1)} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>{i === 0 ? "Vis mig rundt" : "Næste"}<ArrowRightIcon size={14} weight="bold" /></button>}
            </span>
          </div>
          {i > 0 && !last && !paused && !hover && <span key={i} aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#FF7A2F] [animation:tourbar_linear_forwards]" style={{ animationDuration: `${AUTO_MS}ms` }} />}
          {i === 0 && <button type="button" onClick={close} className="mt-3 text-[12.5px] font-semibold text-[#141416]/55 hover:underline">Spring over</button>}
        </div>
      )}
    </div>
  );
}
