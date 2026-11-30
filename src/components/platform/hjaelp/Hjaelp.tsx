"use client";

// Hjælpecenter (Marco 2026-11-30, his own design): a brown banner with search, quick chips and Miwa; six topic tiles;
// then popular guides, frequent questions and a right column with support and status. The search filters guides,
// questions and the real help articles (content/help) on the page. Only the question list scrolls, inside its card.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRightIcon, CaretDownIcon, CaretRightIcon, ChatCircleIcon, CheckIcon, CreditCardIcon, GearIcon, GraduationCapIcon,
  HeadsetIcon, MagicWandIcon, MagnifyingGlassIcon, MegaphoneIcon, PaperPlaneTiltIcon, PlayIcon, StackIcon,
  UsersThreeIcon, XIcon,
} from "@phosphor-icons/react";

export interface HelpArticleLite { slug: string; title: string; excerpt: string; keywords: string[] }

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";

const CHIPS = ["Kom i gang", "Forløb", "Øvemiljø", "Teams", "Abonnement"];
const TOPICS = [
  { Icon: GraduationCapIcon, t: "Kom i gang", d: "Få en hurtig introduktion til Mindforward.", href: "/hjaelp/kom-i-gang" },
  { Icon: StackIcon, t: "Forløb & læring", d: "Alt om forløb, moduler, øvelser og point.", href: "/hjaelp/point-og-bestaaet" },
  { Icon: UsersThreeIcon, t: "Teams & organisationer", d: "Invitér kolleger og administrér adgang.", href: "/hjaelp/invitationer" },
  { Icon: MagicWandIcon, t: "AI-funktioner", d: "Lær at bruge Spørg Miwa og Øvemiljø.", href: "/hjaelp/sandkassen" },
  { Icon: CreditCardIcon, t: "Abonnement & betaling", d: "Planer, fakturaer og betaling.", href: "/hjaelp/betaling-fejlede" },
  { Icon: GearIcon, t: "Teknik & fejl", d: "Løs almindelige problemer og få teknisk hjælp.", href: "/hjaelp/log-ind" },
];
const GUIDES = [
  { t: "Kom i gang med Mindforward", s: "En hurtig gennemgang af platformen.", img: "/img/guides/kom-i-gang.webp", dur: "3:24", href: "/hjaelp/kom-i-gang", k: "kom i gang start platform niveautest plan" },
  { t: "Sådan gennemfører du et forløb", s: "Fra første modul til bestået.", img: "/img/guides/gennemfoer-forloeb.webp", dur: "5:10", href: "/hjaelp/point-og-bestaaet", k: "forløb modul moduler point bestået øvelser" },
  { t: "Opret og brug dit team", s: "Invitér kolleger og følg jeres udvikling.", img: "/img/guides/team.webp", dur: "4:32", href: "/hjaelp/invitationer", k: "team teams kolleger invitation medarbejdere organisation" },
  { t: "Sådan bruger du Spørg Miwa", s: "Få bedre svar og lær hurtigere.", img: "miwa", dur: "6:08", href: "/miwa", k: "miwa spørg miwa ai hjælp" },
];
const FAQ = [
  { q: "Hvordan opretter jeg en konto?", a: "Du får en konto, når du køber adgang, eller når din virksomhed inviterer dig. Du logger ind med et login-link på mail eller med Microsoft eller Google. Der er ingen adgangskode.", href: "/hjaelp/log-ind", k: "konto login log ind adgangskode kom i gang" },
  { q: "Hvordan får jeg adgang til forløb?", a: "Tag niveautesten, så får du en personlig læringsplan med de moduler, der passer til dit niveau. Dine forløb finder du under Forløb i menuen.", href: "/hjaelp/kom-i-gang", k: "forløb adgang niveautest plan kom i gang" },
  { q: "Kan jeg bruge Mindforward på mobil?", a: "Ja. Læsning, quizzer, niveautest og din plan virker på mobilen. Opgaver i øvemiljøet kræver en computer.", href: "/hjaelp/kom-i-gang", k: "mobil telefon app tablet" },
  { q: "Hvordan fungerer øvemiljøet?", a: "Øvemiljøet er en fiktiv virksomhed, Nordlys Logistik ApS, hvor du øver dig med AI-værktøjer uden at røre rigtige data. Intet sendes til rigtige tjenester.", href: "/hjaelp/sandkassen", k: "øvemiljø sandkasse øvemodel øvelser ai" },
  { q: "Hvordan opsiger jeg mit abonnement?", a: "Gå til Konto → Abonnement og klik på Opsig abonnement. Der er ingen binding, og du beholder adgangen resten af den periode, du har betalt for.", href: "/hjaelp/opsig-abonnement", k: "abonnement opsige betaling" },
  { q: "Hvordan inviterer jeg mit team?", a: "Ejeren og administratorer inviterer under Virksomhed → Medarbejdere. Den inviterede får en mail med et link, og hver aktiv medarbejder bruger én plads.", href: "/hjaelp/invitationer", k: "team teams invitere kolleger medarbejdere pladser organisation" },
];

const norm = (s: string) => s.toLowerCase().normalize("NFC");
const tokens = (q: string) => norm(q).split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1);
// Every word must appear; longer words also match their stem ("teams" finds "team").
function hit(q: string, ...text: string[]) {
  const hay = norm(text.join(" "));
  return tokens(q).every((t) => hay.includes(t) || (t.length >= 5 && hay.includes(t.slice(0, Math.max(4, t.length - 2)))));
}

function Head({ t, more, onMore }: { t: string; more: string; onMore: () => void }) {
  return (
    <div className="flex h-7 items-center justify-between">
      <h2 className="text-[18px] font-bold tracking-[-0.01em]">{t}</h2>
      <button type="button" onClick={onMore} className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline">{more}<ArrowRightIcon size={14} weight="bold" /></button>
    </div>
  );
}

export function Hjaelp({ articles, initialQuery }: { articles: HelpArticleLite[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const [fb, setFb] = useState<"closed" | "open" | "sent">("closed");
  const [fbText, setFbText] = useState("");

  const q = query.trim();
  const guides = q ? GUIDES.filter((g) => hit(q, g.t, g.s, g.k)) : GUIDES;
  const faq = FAQ.map((f, i) => ({ ...f, i })).filter((f) => !q || hit(q, f.q, f.a, f.k));
  const extra = all ? articles : q ? articles.filter((a) => hit(q, a.title, a.excerpt, a.keywords.join(" "))) : [];

  function search(v: string) {
    setQuery(v);
    setAll(false);
    setOpen(null);
  }
  function showAll() {
    setQuery("");
    setOpen(null);
    setAll(true);
  }

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Hjælpecenter</h1>

      {/* Banner */}
      <section className="relative flex h-[178px] shrink-0 items-center gap-10 overflow-hidden rounded-[22px] px-10 text-pf-white" style={{ background: BROWN }}>
        <div aria-hidden className="absolute -bottom-24 right-[4%] size-[260px] rounded-full opacity-40 blur-3xl" style={{ background: ORANGE }} />
        <p className="relative w-[300px] shrink-0 text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em]">Hvordan kan vi<br /><span className="bg-clip-text text-transparent" style={{ backgroundImage: ORANGE }}>hjælpe dig</span> i dag?</p>
        <div className="relative w-full max-w-[600px]">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="flex h-14 items-center gap-3 rounded-full bg-pf-white px-5 text-heading shadow-[0_14px_30px_-16px_rgba(0,0,0,.6)] focus-within:ring-2 focus-within:ring-[#FF7A2F]">
            <MagnifyingGlassIcon size={22} className="shrink-0" />
            <label htmlFor="hj-q" className="sr-only">Søg i hjælpecentret</label>
            <input id="hj-q" type="search" value={query} maxLength={200} onChange={(e) => search(e.target.value)} placeholder="Søg efter hjælp, guides eller funktioner …" className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-heading/45 [&::-webkit-search-cancel-button]:hidden" />
            {query && <button type="button" onClick={() => search("")} aria-label="Ryd søgning" className="grid size-8 place-items-center rounded-full hover:bg-[#faf7f5]"><XIcon size={16} weight="bold" /></button>}
          </form>
          <div className="mt-3.5 flex items-center gap-2">
            <span className="mr-1 text-[13.5px] font-medium text-pf-white/80">Populære:</span>
            {CHIPS.map((c) => {
              const on = norm(q) === norm(c);
              return <button key={c} type="button" onClick={() => search(on ? "" : c)} aria-pressed={on} className={`inline-flex h-9 shrink-0 items-center rounded-full border px-3.5 text-[13px] font-semibold transition ${on ? "border-transparent bg-[#ffe9da] text-[#d9541e]" : "border-pf-white/25 hover:bg-pf-white/10"}`}>{c}</button>;
            })}
          </div>
        </div>
        <Image src="/img/miwa-star.webp" alt="Miwa" width={200} height={216} priority className="absolute -bottom-[34px] right-[5%] h-[200px] w-auto drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]" />
      </section>

      {/* Topics */}
      <section className="shrink-0">
        <Head t="Udforsk hjælp efter emne" more="Se alle emner" onMore={showAll} />
        <div className="mt-2 grid grid-cols-6 gap-3">
          {TOPICS.map(({ Icon, t, d, href }) => (
            <Link key={t} href={href} className="group relative h-[124px] rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4 pr-3.5 transition hover:-translate-y-px hover:shadow-[0_10px_24px_-16px_rgba(32,22,19,.4)]">
              <Icon size={26} weight="duotone" className="text-[#FF7A2F]" />
              <ArrowRightIcon size={14} weight="bold" className="absolute right-4 top-4 transition group-hover:translate-x-0.5" />
              <b className="mt-1.5 block whitespace-nowrap text-[14px] font-bold tracking-[-0.01em]">{t}</b>
              <span className="mt-0.5 block text-[12px] leading-snug text-heading/65">{d}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides, questions, support */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)_340px] gap-4">
        <section className="flex min-h-0 flex-col">
          <Head t="Populære guides" more="Se alle guides" onMore={showAll} />
          <div className={`${CARD} mt-2 min-h-0 flex-1 overflow-y-auto px-2 py-1 [scrollbar-width:none]`}>
            {guides.length === 0 && <p className="px-3 py-6 text-[13.5px] text-heading/60">Ingen guides matcher “{q}”.</p>}
            <ul>
              {guides.map((g) => (
                <li key={g.t} className="border-t border-[#f3eeeb] first:border-0">
                  <Link href={g.href} className="group flex h-[86px] items-center gap-4 rounded-[12px] px-2 transition hover:bg-[#faf7f5]">
                    <span className="relative h-[64px] w-[112px] shrink-0 overflow-hidden rounded-[10px]" style={g.img === "miwa" ? { background: BROWN } : undefined}>
                      {g.img === "miwa"
                        ? <Image src="/img/miwa-star.webp" alt="" width={74} height={80} className="absolute -bottom-2 left-1/2 h-[66px] w-auto -translate-x-1/2" />
                        : <Image src={g.img} alt="" fill sizes="112px" className="object-cover" />}
                      <span className="absolute bottom-1.5 right-1.5 rounded-[6px] bg-[rgba(32,22,19,.72)] px-1.5 py-px text-[11px] font-semibold tabular-nums text-pf-white">{g.dur}</span>
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <b className="block truncate text-[14.5px] font-bold">{g.t}</b>
                      <span className="mt-1 block truncate text-[12.5px] text-heading/65">{g.s}</span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)] transition group-hover:scale-105" style={{ background: ORANGE }}><PlayIcon size={13} weight="fill" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex min-h-0 flex-col">
          <Head t={all ? "Alle hjælpeartikler" : "Ofte stillede spørgsmål"} more={all ? "Vis færre" : "Se alle spørgsmål"} onMore={() => (all ? setAll(false) : showAll())} />
          <div className={`${CARD} mt-2 min-h-0 flex-1 overflow-y-auto px-4 py-1 [scrollbar-width:none]`}>
            <p className="sr-only" aria-live="polite">{q ? `${faq.length + extra.length} svar på ${q}` : ""}</p>
            <ul>
              {!all && faq.map((f) => {
                const isOpen = open === f.i;
                return (
                  <li key={f.q} className="border-t border-[#f3eeeb] first:border-0">
                    <button type="button" onClick={() => setOpen(isOpen ? null : f.i)} aria-expanded={isOpen} aria-controls={`hj-a${f.i}`} className="flex h-[58px] w-full items-center gap-3 px-1 text-left text-[14.5px] font-medium">
                      <span className="flex-1">{f.q}</span>
                      <CaretDownIcon size={16} weight="bold" className={`shrink-0 transition ${isOpen ? "rotate-180 text-[#FF7A2F]" : ""}`} />
                    </button>
                    {isOpen && (
                      <div id={`hj-a${f.i}`} className="-mt-1 px-1 pb-4 text-[13.5px] leading-relaxed text-heading/75">
                        <p>{f.a}</p>
                        <Link href={f.href} className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#d9541e] hover:underline">Læs mere<ArrowRightIcon size={12} weight="bold" /></Link>
                      </div>
                    )}
                  </li>
                );
              })}
              {extra.map((a) => (
                <li key={a.slug} className="border-t border-[#f3eeeb] first:border-0">
                  <Link href={`/hjaelp/${a.slug}`} className="flex min-h-[58px] items-center gap-3 px-1 py-2 text-left text-[14.5px] font-medium hover:text-[#d9541e]">
                    <span className="flex-1">{a.title}</span>
                    <CaretRightIcon size={16} weight="bold" className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
            {q && faq.length + extra.length === 0 && (
              <p className="px-1 py-6 text-[13.5px] text-heading/60">Ingen svar på “{q}”. <Link href="/miwa" className="font-semibold text-[#d9541e] hover:underline">Spørg Miwa</Link> eller kontakt support.</p>
            )}
          </div>
        </section>

        <aside className="flex min-h-0 flex-col gap-3.5">
          <div className={`${CARD} flex h-[196px] shrink-0 flex-col p-5`}>
            {fb === "closed" ? (
              <>
                <div className="flex items-start gap-3.5">
                  <HeadsetIcon size={32} weight="duotone" className="shrink-0 text-[#FF7A2F]" />
                  <span className="leading-tight"><h2 className="text-[16px] font-bold">Har du stadig brug for hjælp?</h2><span className="mt-1 block text-[13px] text-heading/65">Vores supportteam er klar til at hjælpe.</span></span>
                </div>
                <Link href="/konto/support" className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" />Kontakt support</Link>
                <button type="button" onClick={() => setFb("open")} className="mt-2.5 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--pf-ebe4e0)] bg-[#faf7f5] text-[14px] font-semibold transition hover:bg-[#f3eeeb]"><ChatCircleIcon size={18} />Send feedback</button>
              </>
            ) : fb === "open" ? (
              <form onSubmit={(e) => { e.preventDefault(); if (fbText.trim()) setFb("sent"); }} className="flex h-full flex-col">
                <label htmlFor="hj-fb" className="text-[15px] font-bold">Send feedback</label>
                <textarea id="hj-fb" autoFocus value={fbText} onChange={(e) => setFbText(e.target.value)} maxLength={1000} placeholder="Hvad kan vi gøre bedre?" className="mt-2 min-h-0 flex-1 resize-none rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] px-3 py-2 text-[13.5px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="mr-auto whitespace-nowrap text-[11.5px] text-heading/55">Ikke sendt endnu (demo)</span>
                  <button type="button" onClick={() => setFb("closed")} className="h-9 rounded-full px-3 text-[13px] font-semibold hover:bg-[#faf7f5]">Annullér</button>
                  <button type="submit" disabled={!fbText.trim()} className="h-9 rounded-full px-4 text-[13px] font-semibold text-pf-white disabled:opacity-50" style={{ background: ORANGE }}>Send</button>
                </div>
              </form>
            ) : (
              <div className="flex h-full flex-col">
                <p className="flex items-center gap-2 text-[15px] font-bold"><CheckIcon size={18} weight="bold" className="text-[#FF7A2F]" />Tak for din feedback</p>
                <p className="mt-1.5 text-[13px] leading-snug text-heading/65">Den er ikke sendt endnu (demo). Når feedback er koblet på, lander den hos teamet.</p>
                <button type="button" onClick={() => { setFb("closed"); setFbText(""); }} className="mt-auto inline-flex h-11 items-center justify-center rounded-full border border-[var(--pf-ebe4e0)] bg-[#faf7f5] text-[14px] font-semibold hover:bg-[#f3eeeb]">Luk</button>
              </div>
            )}
          </div>

          <div className={`${CARD} flex min-h-0 flex-1 flex-col p-5`}>
            <h2 className="text-[16px] font-bold">Status &amp; opdateringer</h2>
            <p className="mt-3 flex h-11 items-center gap-2.5 rounded-[12px] bg-[#2f9b67]/10 px-3.5 text-[13.5px] font-semibold text-[#21734c]"><span className="size-2.5 rounded-full bg-[#2f9b67]" />Alt fungerer normalt</p>
            <Link href="/udforsk" className="group mt-auto flex items-center gap-3 border-t border-[#f3eeeb] pt-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#fff3e8]"><MegaphoneIcon size={20} weight="duotone" className="text-[#FF7A2F]" /></span>
              <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13.5px] font-bold">Nyhed: Nye AI-øvelser er live!</b><span className="text-[12px] text-heading/55">Udgivet i dag</span></span>
              <CaretRightIcon size={16} weight="bold" className="shrink-0 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
