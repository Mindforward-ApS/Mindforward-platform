"use client";

// Hjælpecenter (Marco 2026-11-30, his own design): a brown banner with search, quick chips and Miwa; then popular guides,
// frequent questions and a right column with support and status. No topic tiles and no links to the old help articles
// (Marco 2026-12-11): every link goes to the real page in the platform. The search filters guides and questions.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRightIcon, CaretDownIcon, HeadsetIcon, EnvelopeSimpleIcon, MagnifyingGlassIcon, XIcon,
} from "@phosphor-icons/react";

export interface HelpArticleLite { slug: string; title: string; excerpt: string; keywords: string[] }

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

// Support mail (Marco 2026-12-11). The only Mindforward address in the project so far; change it here.
const SUPPORT_MAIL = "hej@mindforward.dk";
const CHIPS = ["Kom i gang", "Kurser", "Øvemiljø", "Teams", "Abonnement"];
const GUIDES = [
  { t: "Kom i gang med Mindforward", s: "En hurtig gennemgang af platformen.", img: "/img/guides/kom-i-gang.webp", dur: "3:24", href: "/hjem?tur=1", k: "kom i gang start platform rundvisning" },
  { t: "Sådan gennemfører du et forløb", s: "Fra første modul til bestået.", img: "/img/guides/gennemfoer-forloeb.webp", dur: "5:10", href: "/forloeb", k: "forløb kurser kursus modul moduler lektion quiz øvelser" },
  { t: "Opret og brug dit team", s: "Invitér kolleger og følg jeres udvikling.", img: "/img/guides/team.webp", dur: "4:32", href: "/konto?fane=teams", k: "team teams kolleger invitation medarbejdere organisation" },
  { t: "Sådan bruger du Spørg Miwa", s: "Få bedre svar og lær hurtigere.", img: "miwa", dur: "6:08", href: "", miwa: true, k: "miwa spørg miwa ai hjælp chat" },
];
const FAQ: { q: string; a: string; href?: string; k: string; billing?: boolean }[] = [
  { q: "Hvordan opretter jeg en konto?", a: "Du får en konto, når din virksomhed inviterer dig, eller når du køber adgang. Du logger ind med en 6-cifret kode, vi sender på mail. Der er ingen adgangskode.", href: "/konto", k: "konto oprette login log ind kode mail adgangskode" },
  { q: "Hvordan får jeg adgang til kurser?", a: "Dine kurser ligger under Kurser i menuen. Du ser Forstå AI og kurset til det AI-værktøj, du bruger.", href: "/forloeb", k: "forløb kurser kursus adgang moduler" },
  { q: "Kan jeg bruge Mindforward på mobil?", a: "Ja. Lektioner, quizzer og dit dashboard virker på mobilen. Opgaver i øvemiljøet kræver en computer.", k: "mobil telefon app tablet" },
  { q: "Hvordan fungerer øvemiljøet?", a: "Øvemiljøet er en fiktiv virksomhed, Nordlys Logistik ApS, hvor du øver dig med AI uden at røre rigtige data. Intet sendes til rigtige tjenester.", href: "/sandkasse", k: "øvemiljø sandkasse øvemodel nordlys øve" },
  { q: "Hvordan opsiger jeg mit abonnement?", a: "Gå til Indstillinger → Abonnement og vælg Opsig abonnement. Der er ingen binding, og du beholder adgangen resten af den periode, du har betalt for.", href: "/konto?fane=abonnement", k: "abonnement opsige betaling", billing: true },
  { q: "Hvordan inviterer jeg mit team?", a: "Ejeren og administratorer inviterer fra Mit hold med knappen Inviter. Den inviterede får en mail, og hver aktiv medarbejder bruger én plads.", href: "/hold", k: "team teams invitere kolleger medarbejdere hold" },
];

/** Support is live on weekdays 9–16, Copenhagen time. Checked in the browser after mount, and again every minute. */
function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const check = () => {
      const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Copenhagen", weekday: "short", hour: "2-digit", hour12: false }).formatToParts(new Date()).map((p) => [p.type, p.value]));
      const h = Number(parts.hour);
      setLive(!["Sat", "Sun"].includes(parts.weekday ?? "") && h >= 9 && h < 16);
    };
    check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, []);
  return live;
}

const norm = (s: string) => s.toLowerCase().normalize("NFC");
const tokens = (q: string) => norm(q).split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1);
// Every word must appear; longer words also match their stem ("teams" finds "team").
function hit(q: string, ...text: string[]) {
  const hay = norm(text.join(" "));
  return tokens(q).every((t) => hay.includes(t) || (t.length >= 5 && hay.includes(t.slice(0, Math.max(4, t.length - 2)))));
}

function Head({ t, more, onMore }: { t: string; more?: string; onMore?: () => void }) {
  return (
    <div className="flex h-7 items-center justify-between">
      <h2 className="text-[18px] font-bold tracking-[-0.01em]">{t}</h2>
      {more && <button type="button" onClick={onMore} className="text-[13px] font-semibold hover:underline">{more}</button>}
    </div>
  );
}

export function Hjaelp({ initialQuery, employee = false }: { articles?: HelpArticleLite[]; initialQuery: string; employee?: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState<number | null>(null);
  const [mail, setMail] = useState(false);
  const live = useLive();
  const [copied, setCopied] = useState(false);
  const copyMail = () => {
    navigator.clipboard?.writeText(SUPPORT_MAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {});
  };

  const q = query.trim();
  const guides = q ? GUIDES.filter((g) => hit(q, g.t, g.s, g.k)) : GUIDES;
  // Employees in a company never see subscription help (Marco 2026-12-10).
  const faq = FAQ.map((f, i) => ({ ...f, i })).filter((f) => !(employee && f.billing) && (!q || hit(q, f.q, f.a, f.k)));
  const chips = employee ? CHIPS.filter((c) => c !== "Abonnement") : CHIPS;

  function search(v: string) {
    setQuery(v);
    setOpen(null);
  }

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <h1 className="sr-only">Hjælpecenter</h1>

      {/* Banner */}
      <section className="relative flex h-[clamp(120px,19.8vh,178px)] shrink-0 items-center gap-10 overflow-hidden rounded-[10px] px-10 text-pf-white" style={{ background: BROWN }}>
        <div aria-hidden className="absolute -bottom-24 right-[4%] size-[260px] rounded-full opacity-40 blur-3xl" style={{ background: ORANGE }} />
        <p className="relative w-[300px] shrink-0 text-[36px] font-semibold leading-[1.1] tracking-[-0.03em]">Hvordan kan vi<br /><span className="bg-clip-text text-transparent" style={{ backgroundImage: ORANGE }}>hjælpe dig</span> i dag?</p>
        <div className="relative w-full max-w-[600px]">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="flex h-14 items-center gap-3 rounded-[10px] bg-pf-white px-5 text-heading shadow-[0_14px_30px_-16px_rgba(0,0,0,.6)] focus-within:ring-2 focus-within:ring-pf-white/60">
            <MagnifyingGlassIcon size={22} className="shrink-0" />
            <label htmlFor="hj-q" className="sr-only">Søg i hjælpecentret</label>
            <input id="hj-q" type="search" value={query} maxLength={200} onChange={(e) => search(e.target.value)} placeholder="Søg efter hjælp, guides eller funktioner …" className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-heading/45 [&::-webkit-search-cancel-button]:hidden" />
            {query && <button type="button" onClick={() => search("")} aria-label="Ryd søgning" className="grid size-8 place-items-center rounded-full hover:bg-[#f7f7f8]"><XIcon size={16} weight="bold" /></button>}
          </form>
          <div className="mt-3.5 flex items-center gap-2">
            <span className="mr-1 text-[13.5px] font-medium text-pf-white/80">Populære:</span>
            {chips.map((c) => {
              const on = norm(q) === norm(c);
              return <button key={c} type="button" onClick={() => search(on ? "" : c)} aria-pressed={on} className={`inline-flex h-9 shrink-0 items-center rounded-[8px] border px-3.5 text-[13px] font-semibold transition ${on ? "border-transparent bg-pf-white text-heading" : "border-pf-white/25 hover:bg-pf-white/10"}`}>{c}</button>;
            })}
          </div>
        </div>
        <Image src="/img/chat-robot.webp" alt="Miwa" width={256} height={256} priority className="absolute top-1/2 right-[5%] h-[150px] w-auto -translate-y-1/2 drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]" />
      </section>

      {/* Guides, questions, support */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-[minmax(0,0.85fr)_minmax(0,1.21fr)_340px] gap-4 [&>*]:min-h-0 [&>*]:overflow-y-auto [&>*]:[scrollbar-width:none]">
        <section className="flex min-h-0 flex-col">
          <Head t="Populære guides" />
          <div className={`${CARD} mt-2 flex min-h-0 flex-1 flex-col overflow-y-auto px-2 py-1 [scrollbar-width:none]`}>
            {guides.length === 0 && <p className="px-3 py-6 text-[13.5px] text-heading/60">Ingen guides matcher “{q}”.</p>}
            {/* The guides share the card's height equally (Marco 2026-12-10). */}
            <ul className="flex flex-1 flex-col">
              {guides.map((g) => (
                <li key={g.t} className="flex min-h-[64px] flex-1 border-t border-[#f0f0f2] first:border-0">
                  <Link href={g.miwa ? "/hjaelp" : g.href} onClick={g.miwa ? (e) => { e.preventDefault(); window.dispatchEvent(new Event("mf-miwa")); } : undefined} className="group flex min-w-0 flex-1 items-center gap-3 rounded-[10px] px-2 transition hover:bg-[#f7f7f8]">
                    <span className="relative h-[56px] w-[96px] shrink-0 overflow-hidden rounded-[10px]" style={g.img === "miwa" ? { background: BROWN } : undefined}>
                      {g.img === "miwa"
                        ? <Image src="/img/chat-robot.webp" alt="" width={128} height={128} className="absolute top-1/2 left-1/2 h-[52px] w-auto -translate-x-1/2 -translate-y-1/2" />
                        : <Image src={g.img} alt="" fill sizes="96px" className="object-cover" />}
                      <span className="absolute bottom-1.5 right-1.5 rounded-[6px] bg-[rgba(32,22,19,.72)] px-1.5 py-px text-[11px] font-semibold tabular-nums text-pf-white">{g.dur}</span>
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <b className="block text-[14px] font-bold">{g.t}</b>
                      <span className="mt-1 line-clamp-2 block text-[12.5px] text-heading/65">{g.s}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex min-h-0 flex-col">
          <Head t="Ofte stillede spørgsmål" />
          <div className={`${CARD} mt-2 flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-1 [scrollbar-width:none]`}>
            <p className="sr-only" aria-live="polite">{q ? `${faq.length} svar på ${q}` : ""}</p>
            {/* The questions share the card's height equally (Marco 2026-12-10). */}
            <ul className="flex flex-1 flex-col">
              {faq.map((f) => {
                const isOpen = open === f.i;
                return (
                  // Closed: the questions share the card's height. One open: every row keeps its natural height, so
                  // nothing is squeezed and the answer sits right under its question (Marco 2026-12-12).
                  <li key={f.q} className={`flex min-h-[42px] flex-col justify-center border-t border-[#f0f0f2] first:border-0 ${open === null ? "flex-1" : "py-1"}`}>
                    <button type="button" onClick={() => setOpen(isOpen ? null : f.i)} aria-expanded={isOpen} aria-controls={`hj-a${f.i}`} className="flex min-h-[42px] w-full items-center gap-3 px-1 text-left text-[14.5px] font-medium">
                      <span className="flex-1">{f.q}</span>
                      <CaretDownIcon size={16} weight="bold" className={`shrink-0 transition ${isOpen ? "rotate-180 text-heading" : ""}`} />
                    </button>
                    {isOpen && (
                      <div id={`hj-a${f.i}`} className="px-1 pb-3 text-[13.5px] leading-relaxed text-heading/75">
                        <p>{f.a}</p>
                        {f.href && <Link href={f.href} className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-heading hover:underline">Gå til siden<ArrowRightIcon size={12} weight="bold" /></Link>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            {q && faq.length === 0 && (
              <p className="px-1 py-6 text-[13.5px] text-heading/60">Ingen svar på “{q}”. <button type="button" onClick={() => window.dispatchEvent(new Event("mf-miwa"))} className="font-semibold text-heading underline underline-offset-2">Spørg Miwa</button> eller kontakt support.</p>
            )}
          </div>
        </section>

        <aside className="flex min-h-0 flex-col">
          {/* Heading above the card like the other columns, so the card lines up with the FAQ card; no feedback button
              (Marco 2026-12-10). */}
          <Head t="Har du stadig brug for hjælp?" />
          {/* Support (Marco 2026-12-11): chat and mail as two equal buttons, stacked; the card takes the free height. */}
          <div className={`${CARD} mt-2 flex min-h-0 flex-1 flex-col p-5`}>
            <p className="text-[14px] text-heading/75">Vores supportteam er klar til at hjælpe. Vi svarer typisk inden for 1 hverdag.</p>
            {/* Live indicator centred between the text and the buttons (Marco 2026-12-11): green on weekdays 9–16
                Copenhagen time. */}
            <div className="flex min-h-[44px] flex-1 items-center justify-center">
              <p className="flex items-center justify-center gap-2 text-[13px] font-semibold">
                <span aria-hidden className={`size-2 rounded-full ${live ? "animate-[pulse_3s_ease-in-out_infinite] bg-[#2f9b67] shadow-[0_0_0_3px_rgba(47,155,103,.18)]" : "bg-[#141416]/25"}`} />
                {live ? "Vi er live nu" : "Vi er offline. Skriv, så svarer vi næste hverdag."}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link href="/konto/support" className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--pf-201613)] text-[14.5px] font-semibold text-pf-white transition hover:bg-[#141416]"><HeadsetIcon size={18} weight="fill" />Kontakt support</Link>
              <button type="button" onClick={() => setMail((m) => !m)} aria-expanded={mail} className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[var(--pf-ebe4e0)] bg-pf-white text-[14px] font-semibold transition hover:border-[#141416]/30"><EnvelopeSimpleIcon size={17} />Send mail</button>
            </div>
            {mail && (
              <div className="mt-2.5 flex items-center gap-2 rounded-[8px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-3 py-2">
                <a href={`mailto:${SUPPORT_MAIL}`} className="min-w-0 flex-1 select-all truncate text-[14px] font-semibold hover:underline">{SUPPORT_MAIL}</a>
                <button type="button" onClick={copyMail} className="shrink-0 rounded-[6px] px-2 py-1 text-[12.5px] font-semibold hover:bg-[#141416]/[0.06]">{copied ? "Kopieret" : "Kopiér"}</button>
              </div>
            )}
            <p className="mt-2.5 text-[12.5px] text-heading/55">Chat hverdage 9–16. AI-assistenten svarer med det samme og sender dig videre til en af os.</p>
          </div>

          {/* Only the operating status (Marco 2026-12-11): small, no news, no tour link. */}
          <div className={`${CARD} mt-3.5 flex h-[clamp(120px,17vh,150px)] shrink-0 flex-col px-5 py-4`}>
            <h2 className="text-[16px] font-bold">Driftstatus</h2>
            {/* No green box, just a green lamp that blinks slowly (Marco 2026-12-01). */}
            <p className="flex flex-1 items-center justify-center gap-2.5 text-[14px] font-semibold"><span aria-hidden className="size-2.5 rounded-full bg-[#2f9b67] shadow-[0_0_0_3px_rgba(47,155,103,.18),0_0_10px_rgba(47,155,103,.55)] animate-[pulse_3s_ease-in-out_infinite] motion-reduce:animate-none" />Ingen driftsforstyrrelser</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
