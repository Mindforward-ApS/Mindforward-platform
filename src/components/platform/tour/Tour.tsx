"use client";

// Guided tour on first login (Marco 2026-12-02: instead of Udforsk, Sofia and Miwa show people around). Sofia (the
// tutor) presents learning; Miwa (the assistant) presents help and practice. Each step spotlights a part of the
// platform (elements with data-tour=…). Shown once per browser; Hjælp and ?tur=1 start it again.
import Image from "next/image";
import { useEffect, useLayoutEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const KEY = "mf-tour-done";
type Who = "sofia" | "miwa";
interface Step { who: Who; target?: string; title: string; text: string }

const steps = (name: string): Step[] => [
  { who: "sofia", title: `Hej ${name}, velkommen til Mindforward!`, text: "Jeg er Sofia, din tutor. Jeg følger dig gennem lektionerne, giver dig opgaver og fortæller dig, hvordan det går. Og så har jeg taget en ven med." },
  { who: "miwa", title: "Og jeg er Miwa", text: "Jeg er din AI-hjælper. Spørg mig om alt, der har med AI i dit arbejde at gøre, så svarer jeg med det samme. Lad os vise dig rundt. Det tager under et minut." },
  { who: "sofia", target: "hero", title: "Din næste lektion", text: "Her starter du hver dag. Tryk på Fortsæt lektion, så tager vi den sammen. Ti minutter er nok." },
  { who: "sofia", target: "/forloeb", title: "Kurser", text: "Alle dine forløb. De åbner ét ad gangen, så du altid ved, hvad der er næste skridt." },
  { who: "miwa", target: "/playbook", title: "Playbook", text: "Færdige prompts og skabeloner til dit arbejde. Kopiér dem, eller prøv dem i øvemiljøet." },
  { who: "miwa", target: "/sandkasse", title: "Øvemiljø", text: "Her øver du dig i et sikkert miljø med en fiktiv virksomhed, så du ikke kan gøre noget forkert." },
  { who: "sofia", target: "/praestationer", title: "Præstationer", text: "Her ser du dine point, dine badges og hvor langt du er nået." },
  { who: "sofia", target: "streak", title: "Dage i træk", text: "Flammen tæller de dage, du har lært noget. Én lektion om dagen holder den i live." },
  { who: "miwa", target: "miwa", title: "Her finder du mig", text: "Tryk på Spørg Miwa her i toppen, så åbner jeg ved siden af den side, du er på. Du kan spørge mig om alt, fra alle sider." },
  { who: "sofia", target: "profil", title: "Din profil", text: "Indstillinger, hjælp og invitationer til kolleger. Du kan altid tage turen igen fra Hjælp." },
  { who: "sofia", title: "Klar?", text: "Det var det. Lad os tage din første lektion sammen." },
];

function Face({ who, size }: { who: Who; size: number }) {
  return who === "sofia"
    ? <Image src="/img/sofia-avatar.webp" alt="Sofia" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-full bg-[#fff1e6] ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }}><Image src="/img/miwa-star.webp" alt="Miwa" width={size} height={size} className="h-[86%] w-auto" /></span>;
}

export function Tour({ name, nextHref }: { name: string; nextHref: string }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const all = steps(name || "der");
  const s = all[i];

  // Start once (first login in this browser) or when asked (?tur=1, or the "mf-tour" event from Hjælp).
  useEffect(() => {
    let start = false;
    try { start = new URLSearchParams(location.search).has("tur") || localStorage.getItem(KEY) !== "1"; } catch { /* private mode */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the browser once after hydration
    if (start) { setI(0); setOpen(true); }
    const again = () => { setI(0); setOpen(true); };
    window.addEventListener("mf-tour", again);
    return () => window.removeEventListener("mf-tour", again);
  }, []);

  const target = s?.target;
  useLayoutEffect(() => {
    if (!open) return;
    const measure = () => { const el = target ? document.querySelector(`[data-tour="${target}"]`) : null; setRect(el ? el.getBoundingClientRect() : null); };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measuring the spotlighted element in the DOM
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, target]);

  const close = () => { setOpen(false); try { localStorage.setItem(KEY, "1"); } catch { /* private mode */ } };
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") setI((x) => Math.min(all.length - 1, x + 1)); if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1)); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  if (!open || !s) return null;

  const last = i === all.length - 1;
  const pad = 8;
  // Bubble below the spotlight (or centred when the step has no target).
  const bubble: React.CSSProperties = rect
    ? { top: Math.min(rect.bottom + 16, window.innerHeight - 260), left: Math.max(16, Math.min(rect.left + rect.width / 2 - 200, window.innerWidth - 416)) }
    : { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Rundvisning">
      {/* Dark overlay with a hole around the target */}
      {rect ? (
        <div className="pointer-events-none fixed rounded-[16px] ring-2 ring-[#FF7A2F] transition-all duration-300" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2, boxShadow: "0 0 0 9999px rgba(26,15,12,.62)" }} />
      ) : (
        <div className="fixed inset-0 bg-[#1a0f0c]/62" />
      )}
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
          <span className="flex gap-1" aria-label={`Trin ${i + 1} af ${all.length}`}>{all.map((_, k) => <i key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5" : "w-1.5 bg-[#ece4df]"}`} style={k === i ? { background: ORANGE } : undefined} />)}</span>
          <span className="ml-auto flex gap-2">
            {i > 0 && <button type="button" onClick={() => setI(i - 1)} aria-label="Tilbage" className="grid size-10 place-items-center rounded-full border border-[#201613]/15 hover:bg-[#faf7f5]"><ArrowLeftIcon size={15} weight="bold" /></button>}
            {last
              ? <a href={nextHref} onClick={close} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>Start første lektion<ArrowRightIcon size={14} weight="bold" /></a>
              : <button type="button" onClick={() => setI(i + 1)} className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white" style={{ background: ORANGE }}>{i === 0 ? "Vis mig rundt" : "Næste"}<ArrowRightIcon size={14} weight="bold" /></button>}
          </span>
        </div>
        {i === 0 && <button type="button" onClick={close} className="mt-3 text-[12.5px] font-semibold text-[#201613]/55 hover:underline">Spring over</button>}
      </div>
    </div>
  );
}
