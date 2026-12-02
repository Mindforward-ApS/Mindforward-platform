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
interface Step { who: Who; path: string; target?: string; title: string; text: string }

// Only the most important things, one per place (Marco 2026-12-02: "for lang … vi skal vise de vigtigste ting"):
// where you start, where your courses are, Playbook, Øvemiljø, your progress, and where Miwa is. 8 steps.
const steps = (name: string): Step[] => [
  { who: "sofia", path: "/hjem", title: `Hej ${name}, jeg er Sofia`, text: "Jeg er din tutor, og Miwa er din AI-hjælper. Vi viser dig de vigtigste steder. Det tager et minut." },
  { who: "sofia", path: "/hjem", target: "hero", title: "Her starter du hver dag", text: "Din næste lektion står altid her. Ti minutter om dagen er nok." },
  { who: "sofia", path: "/forloeb", target: "ku-alle", title: "Dine kurser", text: "Alle dine forløb. De åbner ét ad gangen, så du altid ved, hvad der er næste skridt." },
  { who: "miwa", path: "/playbook", target: "pb-valgt", title: "Playbook", text: "Færdige prompts til dit arbejde. Kopiér dem, eller prøv dem i øvemiljøet." },
  { who: "miwa", path: "/sandkasse", target: "/sandkasse", title: "Øvemiljø", text: "Øv dig i et sikkert miljø med øvedata. Du kan ikke gøre noget forkert." },
  { who: "sofia", path: "/praestationer", target: "pr-banner", title: "Din fremgang", text: "Dine point, dit niveau og dine badges." },
  { who: "miwa", path: "/praestationer", target: "miwa", title: "Spørg mig når som helst", text: "Tryk her fra en hvilken som helst side, så hjælper jeg dig med det samme." },
  { who: "sofia", path: "/hjem", title: "Klar?", text: "Lad os tage din første lektion sammen." },
];

function Face({ who, size }: { who: Who; size: number }) {
  return who === "sofia"
    ? <Image src="/img/sofia-avatar.webp" alt="Sofia" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-full bg-[#fff1e6] ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }}><Image src="/img/miwa-star.webp" alt="Miwa" width={size} height={size} className="h-[86%] w-auto" /></span>;
}

const find = (target?: string) => (target ? document.querySelector(target.startsWith("css:") ? target.slice(4) : `[data-tour="${target}"]`) : null);
const onPath = (path: string, step: string) => path === step || path.startsWith(`${step}/`);

export function Tour({ name, nextHref }: { name: string; nextHref: string }) {
  const router = useRouter();
  const path = usePathname();
  const [i, setI] = useState<number | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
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

  const go = (n: number) => { setRect(null); setI(n); try { sessionStorage.setItem(STEP, String(n)); } catch { /* private mode */ } };
  const close = () => {
    setI(null);
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: false }));
    try { sessionStorage.removeItem(STEP); localStorage.setItem(DONE, "1"); } catch { /* private mode */ }
  };

  // Open the step's page, then find (and wait for) its target.
  const target = s?.target, stepPath = s?.path;
  useLayoutEffect(() => {
    if (!stepPath) return;
    if (!onPath(path, stepPath)) { router.push(stepPath); return; }
    window.dispatchEvent(new CustomEvent("mf-tour-menu", { detail: target === "profil-menu" }));
    let tries = 0;
    const measure = () => { const el = find(target); setRect(el ? el.getBoundingClientRect() : null); };
    const id = window.setInterval(() => { tries++; const el = find(target); if (el || !target || tries > 40) { window.clearInterval(id); measure(); } }, 80);
    window.addEventListener("resize", measure);
    return () => { window.clearInterval(id); window.removeEventListener("resize", measure); };
  }, [path, stepPath, target, router]);

  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight" && i < all.length - 1) go(i + 1); if (e.key === "ArrowLeft" && i > 0) go(i - 1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  if (i === null || !s) return null;
  const arriving = !onPath(path, s.path) || (s.target && !rect);
  const last = i === all.length - 1;
  const pad = 8;
  const below = rect && rect.bottom + 280 < window.innerHeight;
  const bubble: React.CSSProperties = rect
    ? below
      ? { top: rect.bottom + 16, left: Math.max(16, Math.min(rect.left + rect.width / 2 - 200, window.innerWidth - 416)) }
      : rect.top > 300
        ? { top: Math.max(16, rect.top - 16 - 250), left: Math.max(16, Math.min(rect.left + rect.width / 2 - 200, window.innerWidth - 416)) }
        : { top: Math.max(16, rect.top), left: Math.max(16, rect.left - 416) }
    : { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Rundvisning">
      {rect ? (
        <div className="pointer-events-none fixed rounded-[16px] transition-all duration-300" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2, boxShadow: "0 0 0 3px #FF7A2F, 0 0 28px 6px rgba(255,122,47,.55), 0 0 0 9999px rgba(26,15,12,.62)" }} />
      ) : (
        <div className="fixed inset-0 bg-[#1a0f0c]/62" />
      )}
      {!arriving && (
        <div className="fixed w-[400px] max-w-[calc(100vw-32px)] rounded-[20px] bg-white p-5 text-[#201613] shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] transition-all duration-300" style={bubble}>
          <div className="flex items-start gap-3">
            <Face who={s.who} size={48} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-[#d9541e]">{s.who === "sofia" ? "Sofia" : "Miwa"}</p>
              <h2 className="text-[18px] font-extrabold leading-tight tracking-[-0.01em]">{s.title}</h2>
            </div>
            <button type="button" onClick={close} aria-label="Spring turen over" className="grid size-8 shrink-0 place-items-center rounded-full text-[#201613]/60 hover:bg-[#f3eeeb]"><XIcon size={16} weight="bold" /></button>
          </div>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#201613]/80">{s.text}</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[12px] font-semibold tabular-nums text-[#201613]/50">{i + 1} af {all.length}</span>
            <span className="ml-auto flex gap-2">
              {i > 0 && <button type="button" onClick={() => go(i - 1)} aria-label="Tilbage" className="grid size-10 place-items-center rounded-full border border-[#201613]/15 hover:bg-[#faf7f5]"><ArrowLeftIcon size={15} weight="bold" /></button>}
              {last
                ? <a href={nextHref} onClick={close} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>Start første lektion<ArrowRightIcon size={14} weight="bold" /></a>
                : <button type="button" onClick={() => go(i + 1)} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>{i === 0 ? "Vis mig rundt" : "Næste"}<ArrowRightIcon size={14} weight="bold" /></button>}
            </span>
          </div>
          {i === 0 && <button type="button" onClick={close} className="mt-3 text-[12.5px] font-semibold text-[#201613]/55 hover:underline">Spring over</button>}
        </div>
      )}
    </div>
  );
}
