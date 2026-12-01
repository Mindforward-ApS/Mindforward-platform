"use client";

// Community (Marco 2026-11-30, his own design): tabs with "Opret opslag", then three columns (banner removed 2026-12-01). Left =
// networks, organisations, the shared community and popular topics. Middle = composer, filters and the feed. Right =
// news from Mindforward only (active colleagues and events removed 2026-12-01). Example content until there is a backend;
// new posts live only in this page's state. The columns scroll on their own so the page itself never scrolls.
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  ArrowRightIcon, ArrowSquareOutIcon, BicycleIcon, BookmarkSimpleIcon, ChartBarIcon,
  ChatCircleIcon, CrownSimpleIcon, DotsThreeIcon, GlobeIcon, HeartIcon, ImageIcon, LightbulbIcon,
  LinkIcon, MegaphoneIcon, PaperclipIcon, PlusIcon, QuestionIcon, SealCheckIcon, StackIcon, 
} from "@phosphor-icons/react";
import { Avatar, ME } from "@/components/platform/leaderboard/Leaderboard";

export const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
export const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
export const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const TABS = [
  { t: "Fælles community" },
  { t: "Mine netværk" },
  { t: "Mine organisationer" },
  { t: "Direkte beskeder", dot: true },
];
// Mine netværk, Mine organisationer and Direkte beskeder each have their own page (Marco 2026-12-01).
const TAB_HREF = ["/community", "/community/netvaerk", "/community/organisationer", "/beskeder"];
const FILTERS = [
  { t: "Alle opslag" }, { t: "Følger" }, { t: "Nyheder", Icon: MegaphoneIcon }, { t: "Spørgsmål", Icon: QuestionIcon },
  { t: "Ressourcer", Icon: StackIcon }, { t: "Tips", Icon: LightbulbIcon },
];
const NETWORKS = [
  { id: "venner", name: "Mine venner", n: 8, photo: "Emma Christensen" },
  { id: "study", name: "Study Group – AI", n: 12, photo: "Daniel Madsen" },
  { id: "cykel", name: "Cykel & Performance", n: 6, Icon: BicycleIcon },
];
const TOPICS = ["AI-værktøjer", "Produktivitet", "Automatisering", "Karriere", "Mindforward"];
// Example news from Mindforward under the featured card (no news backend yet).
const NEWS: { kind: string; t: string; when: string; href: string; img?: string; Icon?: typeof MegaphoneIcon }[] = [
  { kind: "Nyt forløb", t: "Skriv bedre mails med Claude", when: "I går", href: "/forloeb", img: "/img/kort-mails.webp" },
  { kind: "Ny funktion", t: "Øvemiljøet kan nu læse Excel-filer", when: "28. nov.", href: "/sandkasse", Icon: StackIcon },
  { kind: "Event", t: "Live Q&A: Få mere ud af Claude, torsdag kl. 19", when: "27. nov.", href: "/kalender", Icon: MegaphoneIcon },
  { kind: "Nyt forløb", t: "Analyser data uden at kunne Excel", when: "25. nov.", href: "/forloeb", img: "/img/kort-data.webp" },
  { kind: "Tip", t: "Sådan bruger du Claude Projects til faste opgaver", when: "21. nov.", href: "/forloeb", img: "/img/kort-projects.webp" },
  { kind: "Opdatering", t: "Nye badges: Øvelsesmester og Holdspiller", when: "18. nov.", href: "/praestationer", Icon: LightbulbIcon },
  { kind: "Nyt forløb", t: "Rediger video med Claude Code", when: "14. nov.", href: "/forloeb", img: "/img/kort-video.webp" },
];
type Post = { id: string; name: string; tag?: string; time: string; where: string; title: string; body: string[]; kind: string; likes: number; comments: number; shares: number; resource?: boolean; img?: string };
const POSTS: Post[] = [
  { id: "p1", name: "Sofie Larsen", tag: "Pro", time: "for 2 timer siden", where: "AI-værktøjer", kind: "Tips", title: "Mine 3 bedste AI-workflows (der sparer mig 5+ timer om ugen)", body: ["Jeg har samlet de workflows, der har gjort den største forskel for min produktivitet, især til research, indholdsproduktion og mødenoter.", "Her er en kort oversigt og skabelonerne, I kan kopiere."], likes: 56, comments: 12, shares: 8, resource: true },
  { id: "p2", name: "Mindforward", tag: "Team", time: "for 6 timer siden", where: "Nyheder", kind: "Nyheder", title: "Nyt forløb: AI-automatisering, fra idé til virkelighed", body: ["Vi er stolte af at kunne præsentere vores nyeste forløb, hvor du lærer at bygge dine egne AI-automatiseringer, uden at kunne kode."], likes: 41, comments: 9, shares: 14, img: "/img/kort-automation.webp" },
  { id: "p3", name: "Thomas Pedersen", time: "i går", where: "Spørgsmål", kind: "Spørgsmål", title: "Hvordan får I Claude til at holde jeres tone i mails?", body: ["Jeg har prøvet at give den eksempler på mine gamle mails, men den bliver stadig for formel. Har nogen et godt trick?"], likes: 18, comments: 7, shares: 1 },
];

// The tab row shared with /beskeder and /community/netvaerk|organisationer: every tab but "Fælles community" opens
// its own page; "Fælles community" switches in place on /community (onPick) or links back to it from elsewhere.
export function CommunityTabs({ active, onPick, action }: { active: number; onPick?: (i: number) => void; action?: ReactNode }) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      {/* The four tabs sit in one box (Marco 2026-12-01). */}
      <nav aria-label="Community" className="inline-flex items-center rounded-[12px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[3px]">
      {TABS.map(({ t, dot }, i) => {
        const on = active === i;
        // Leaderboard style (Marco 2026-12-01): the chosen tab is filled orange, thin lines between the others.
        const line = i > 0 && !on && active !== i - 1 ? "before:absolute before:left-0 before:top-1/2 before:h-5 before:w-px before:-translate-y-1/2 before:bg-[var(--pf-ebe4e0)]" : "";
        const cls = `relative inline-flex h-8 items-center rounded-[9px] px-4 text-[14px] font-medium transition ${on ? "text-pf-white shadow-[0_6px_14px_-6px_rgba(236,51,59,.55)]" : "text-heading hover:bg-[var(--pf-f7f2ee)]"} ${line}`;
        const style = on ? { background: ORANGE } : undefined;
        const inner = <>{t}{dot && <span className="absolute right-1.5 top-1 size-2 rounded-full ring-2 ring-pf-white" style={{ background: ORANGE }} />}</>;
        if (i > 0) return <Link key={t} href={TAB_HREF[i]} aria-current={on ? "page" : undefined} className={cls} style={style}>{inner}</Link>;
        if (!onPick) return <Link key={t} href="/community" className={cls} style={style}>{inner}</Link>;
        return <button key={t} type="button" onClick={() => onPick(i)} aria-pressed={on} className={cls} style={style}>{inner}</button>;
      })}
      </nav>
      {action}
    </div>
  );
}

export function MfLogo({ size }: { size: number }) {
  return <span className="grid shrink-0 place-items-center rounded-full font-extrabold text-pf-white" style={{ width: size, height: size, fontSize: size * 0.42, background: ORANGE }}>M</span>;
}

export function Community() {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState("Alle opslag");
  const [draft, setDraft] = useState("");
  const [posts, setPosts] = useState(POSTS);
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const shown = posts.filter((p) => filter === "Alle opslag" || filter === "Følger" || p.kind === filter);

  function share() {
    const text = draft.trim();
    if (!text) return;
    setPosts((ps) => [{ id: `n${ps.length}`, name: ME, time: "lige nu", where: "Fælles community", kind: "Tips", title: text.split("\n")[0].slice(0, 90), body: text.length > 90 ? [text] : [], likes: 0, comments: 0, shares: 0 }, ...ps]);
    setDraft("");
    setFilter("Alle opslag");
  }

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Community</h1>

      <CommunityTabs active={tab} onPick={setTab} action={<button type="button" onClick={() => document.getElementById("cm-draft")?.focus()} className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PlusIcon size={16} weight="bold" />Opret opslag</button>} />

      {/* Three columns */}
      <div className="grid min-h-0 flex-1 grid-cols-[240px_minmax(0,1fr)_330px] gap-4">
        {/* Left */}
        <aside className="flex min-h-0 flex-col gap-3 overflow-y-auto [scrollbar-width:none]">
          <div className={`${CARD} p-4`}>
            <div className="flex items-center justify-between"><h2 className="text-[16px] font-bold">Mine netværk</h2><button type="button" aria-label="Nyt netværk" className="grid size-7 place-items-center rounded-full hover:bg-[#f7f2ee]"><PlusIcon size={16} /></button></div>
            <ul className="mt-2 space-y-2.5">
              {NETWORKS.map((n) => (
                <li key={n.name}><Link href={`/community/netvaerk?g=${n.id}`} className="-mx-1.5 flex items-center gap-3 rounded-[12px] px-1.5 py-1 hover:bg-[#faf7f5]">
                  {n.photo ? <Avatar name={n.photo} size={36} /> : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-pf-white">{n.Icon && <n.Icon size={18} />}</span>}
                  <span className="leading-tight"><b className="block text-[13.5px] font-bold">{n.name}</b><span className="text-[12px] text-heading/55">{n.n} medlemmer</span></span>
                </Link></li>
              ))}
            </ul>
            <div className="my-3 border-t border-[var(--pf-ebe4e0)]" />
            <div className="flex items-center justify-between"><h2 className="text-[16px] font-bold">Mine organisationer</h2><button type="button" aria-label="Ny organisation" className="grid size-7 place-items-center rounded-full hover:bg-[#f7f2ee]"><PlusIcon size={16} /></button></div>
            <ul className="mt-2 space-y-2.5">
              <li><Link href="/community/organisationer?g=mindforward" className="-mx-1.5 flex items-center gap-3 rounded-[12px] px-1.5 py-1 hover:bg-[#faf7f5]"><MfLogo size={36} /><span className="leading-tight"><b className="block text-[13.5px] font-bold">Mindforward Team</b><span className="text-[12px] text-heading/55">24 medlemmer</span></span></Link></li>
              <li><Link href="/community/organisationer?g=ledelsen" className="-mx-1.5 flex items-center gap-3 rounded-[12px] px-1.5 py-1 hover:bg-[#faf7f5]"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6ecfb] text-[15px] font-extrabold text-[#3d63d1]">L</span><span className="leading-tight"><b className="block text-[13.5px] font-bold">Ledelsen</b><span className="text-[12px] text-heading/55">6 medlemmer</span></span></Link></li>
            </ul>
          </div>
          <div className={`${CARD} p-4`}>
            <h2 className="text-[16px] font-bold">Udforsk fællesskabet</h2>
            <div className="mt-2 flex items-center gap-3 rounded-[12px] bg-[#fff1e6] p-2.5"><GlobeIcon size={24} className="text-[#FF7A2F]" /><span className="leading-tight"><b className="block text-[13.5px] font-bold">Fælles community</b><span className="text-[12px] text-heading/60">Åbent for alle medlemmer</span></span></div>
            <h2 className="mt-4 text-[16px] font-bold">Populære emner</h2>
            <ul className="mt-1.5 space-y-1.5 text-[14px]">{TOPICS.map((t) => <li key={t}><button type="button" className="hover:text-[#d9541e]">#{t}</button></li>)}</ul>
          </div>
        </aside>

        {/* Middle: composer, filters, feed */}
        <main className="flex min-h-0 flex-col gap-3 overflow-y-auto [scrollbar-width:none]">
          <div className={`${CARD} shrink-0 p-4`}>
            <div className="flex items-center gap-3">
              <Avatar name={ME} size={40} />
              <input id="cm-draft" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && share()} placeholder="Del en tanke, et spørgsmål, en idé eller en ressource …" className="h-11 flex-1 rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] px-4 text-[14px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
            </div>
            <div className="mt-3 flex items-center gap-1 pl-[52px] text-[13.5px] font-medium">
              {[[ImageIcon, "Billede"], [PaperclipIcon, "Fil"], [LinkIcon, "Link"], [ChartBarIcon, "Afstemning"]].map(([I, t]) => { const Icon = I as typeof ImageIcon; return <button key={t as string} type="button" className="inline-flex h-9 items-center gap-2 rounded-[10px] px-3 hover:bg-[#f7f2ee]"><Icon size={18} />{t as string}</button>; })}
              <button type="button" onClick={share} disabled={!draft.trim()} className="ml-auto inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-pf-white disabled:opacity-60" style={{ background: ORANGE }}>Del opslag</button>
            </div>
          </div>

          <div className="flex shrink-0 gap-1.5">
            {FILTERS.map(({ t, Icon }) => (
              <button key={t} type="button" onClick={() => setFilter(t)} aria-pressed={filter === t} className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition ${filter === t ? "border-transparent bg-[#ffe9da] text-[#d9541e]" : "border-[var(--pf-ebe4e0)] bg-pf-white hover:bg-[#faf7f5]"}`}>{Icon && <Icon size={15} />}{t}</button>
            ))}
          </div>

          {shown.map((p) => {
            const mf = p.name === "Mindforward";
            const like = liked.includes(p.id), keep = saved.includes(p.id);
            return (
              <article key={p.id} className={`${CARD} shrink-0 p-4`}>
                <header className="flex items-center gap-3">
                  {mf ? <MfLogo size={40} /> : <Avatar name={p.name} size={40} />}
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="flex items-center gap-1.5 text-[14px] font-bold">{p.name}{mf && <SealCheckIcon size={15} weight="fill" className="text-[#FF7A2F]" />}{p.tag && <span className="inline-flex items-center gap-1 rounded-full bg-[#fff1e6] px-2 py-0.5 text-[11px] font-semibold text-[#d9541e]"><CrownSimpleIcon size={11} weight="fill" />{p.tag}</span>}</span>
                    <span className="text-[12px] text-heading/55">{p.time} · {p.where}</span>
                  </span>
                  <button type="button" aria-label="Flere handlinger" className="grid size-8 place-items-center rounded-full hover:bg-[#f7f2ee]"><DotsThreeIcon size={20} weight="bold" /></button>
                </header>
                <div className={p.img ? "mt-2.5 flex gap-4" : "mt-2.5"}>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16.5px] font-bold leading-snug">{p.title}</h3>
                    {p.body.map((b) => <p key={b} className="mt-1.5 text-[14px] leading-relaxed text-heading/80">{b}</p>)}
                  </div>
                  {p.img && <span className="relative h-[96px] w-[160px] shrink-0 overflow-hidden rounded-[12px]"><Image src={p.img} alt="" fill sizes="160px" className="object-cover" /></span>}
                </div>
                {p.resource && (
                  <a href="#" onClick={(e) => e.preventDefault()} className="mt-3 flex items-center gap-4 rounded-[14px] border border-[var(--pf-ebe4e0)] p-2 hover:bg-[#faf7f5]">
                    <span className="grid h-[64px] w-[110px] shrink-0 place-items-center rounded-[10px]" style={{ background: BROWN }}><StackIcon size={26} weight="duotone" className="text-[#FFC542]" /></span>
                    <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14.5px] font-bold">3 AI-workflows til hverdagen</b><span className="text-[12.5px] text-heading/55">Skabelon · 3 workflows · Guide</span></span>
                    <ArrowSquareOutIcon size={18} className="mr-2" />
                  </a>
                )}
                <footer className="mt-3 flex items-center gap-4 border-t border-[#f3eeeb] pt-2.5 text-[13px] text-heading/65">
                  <button type="button" onClick={() => setLiked((l) => (like ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`inline-flex items-center gap-1.5 ${like ? "text-[#EC333B]" : ""}`}><HeartIcon size={17} weight={like ? "fill" : "regular"} />{p.likes + (like ? 1 : 0)}</button>
                  <span className="inline-flex items-center gap-1.5"><ChatCircleIcon size={17} />{p.comments} kommentarer</span>
                  <span>{p.shares} delinger</span>
                  <button type="button" aria-label="Gem" onClick={() => setSaved((s) => (keep ? s.filter((x) => x !== p.id) : [...s, p.id]))} className="ml-auto"><BookmarkSimpleIcon size={18} weight={keep ? "fill" : "regular"} className={keep ? "text-[#FF7A2F]" : ""} /></button>
                </footer>
              </article>
            );
          })}
        </main>

        {/* Right */}
        <aside className={`${CARD} flex min-h-0 flex-col p-4`}>
          <div className="shrink-0">
            <h2 className="flex items-center gap-2 text-[16px] font-bold"><MegaphoneIcon size={19} />Nyt fra Mindforward</h2>
            <Link href="/forloeb" className="relative mt-3 block overflow-hidden rounded-[14px] p-4 text-pf-white" style={{ background: BROWN }}>
              <span className="relative z-[1] block text-[17px] font-extrabold leading-tight">Nyt forløb er live!</span>
              <span className="relative z-[1] mt-1 block max-w-[11rem] text-[12.5px] leading-snug text-pf-white/75">AI-automatisering, fra idé til virkelighed</span>
              <span className="relative z-[1] mt-3 inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-semibold" style={{ background: ORANGE }}>Se forløbet <ArrowRightIcon size={12} weight="bold" /></span>
              <span className="absolute -right-3 bottom-0 top-0 w-[120px] overflow-hidden"><Image src="/img/kort-automation.webp" alt="" fill sizes="120px" className="object-cover opacity-80 [mask-image:linear-gradient(90deg,transparent,#000_45%)]" /></span>
            </Link>
          </div>
          {/* More news under the featured one (Marco 2026-12-01: the card runs to the bottom). Scrolls on its own. */}
          <ul className="-mx-1 mt-3 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {NEWS.map((n) => (
              <li key={n.t} className="border-t border-[#f3eeeb] first:border-t-0">
                <Link href={n.href} className="flex items-center gap-3 rounded-[12px] px-1 py-2.5 transition hover:bg-[#faf7f5]">
                  {n.img ? (
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-[10px]"><Image src={n.img} alt="" fill sizes="48px" className="object-cover" /></span>
                  ) : (
                    <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-[#fff1e6] text-[#d9541e]">{n.Icon && <n.Icon size={22} />}</span>
                  )}
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#d9541e]">{n.kind}</span>
                    <b className="mt-0.5 block text-[13.5px] font-bold leading-snug">{n.t}</b>
                    <span className="mt-0.5 block text-[11.5px] text-heading/50">{n.when}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
