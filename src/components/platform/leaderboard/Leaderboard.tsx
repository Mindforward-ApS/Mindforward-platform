"use client";

// Leaderboard (Marco 2026-11-30, second reference): a hero with headline, Sofia and "Din score", a podium for the top 3,
// then tabs + a forløb filter over the top 10 table with badges. Purple in the reference is translated to our orange.
// No leaderboard backend yet: example colleagues with placeholder portraits, marked "Eksempeldata".
import Image from "next/image";
import { useState } from "react";
import { ArrowUpIcon, CaretDownIcon, CrownSimpleIcon, DotsThreeIcon, StarIcon } from "@phosphor-icons/react";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";

export type Row = { name: string; dept: string; team: boolean; streak: number; done: number; points: number; trend: 1 | 0 | -1 };

export const ROWS: Row[] = [
  { name: "Mette Holm", dept: "Salg", team: true, streak: 14, done: 96, points: 2480, trend: 1 },
  { name: "Jonas Berg", dept: "Kundeservice", team: false, streak: 11, done: 91, points: 2310, trend: -1 },
  { name: "Sara Lind", dept: "HR", team: true, streak: 9, done: 88, points: 2195, trend: 0 },
  { name: "Ali Hassan", dept: "Økonomi", team: false, streak: 7, done: 84, points: 1980, trend: 1 },
  { name: "Marco Nielsen", dept: "Ledelse", team: true, streak: 6, done: 79, points: 1840, trend: 1 },
  { name: "Line Dahl", dept: "Salg", team: true, streak: 5, done: 75, points: 1655, trend: -1 },
  { name: "Peter Kjær", dept: "Drift", team: false, streak: 3, done: 68, points: 1420, trend: 0 },
  { name: "Emma Vang", dept: "Kundeservice", team: false, streak: 2, done: 61, points: 1290, trend: -1 },
];
export const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const useNf = () => new Intl.NumberFormat(intlTag(useLocale()));
export const ME = "Marco Nielsen";

// Badges: filled icons in their own colours (the reference's purple is our orange).
type Badge = "crown" | "rocket" | "star" | "fire" | "book" | "bolt" | "trophy";
// dept is a key into t.pages.leaderboard.depts.
type Dept = "sales" | "customerService" | "hr" | "finance" | "management" | "operations" | "marketing";
type Person = { name: string; dept: Dept; team: boolean; points: number; month: number; week: number; done: number; badges: Badge[] };
export const BOARD: Person[] = [
  { name: "Andreas Jensen", dept: "sales", team: false, points: 4950, month: 1240, week: 310, done: 12, badges: ["crown", "rocket", "star"] },
  { name: "Sofie Larsen", dept: "hr", team: true, points: 4320, month: 1380, week: 290, done: 11, badges: ["book", "fire", "star"] },
  { name: "Thomas Pedersen", dept: "finance", team: false, points: 3870, month: 990, week: 220, done: 10, badges: ["trophy", "bolt", "star"] },
  { name: "Emma Christensen", dept: "customerService", team: true, points: 3620, month: 1050, week: 340, done: 9, badges: ["book", "star"] },
  { name: "Daniel Madsen", dept: "operations", team: false, points: 3420, month: 870, week: 180, done: 8, badges: ["rocket", "fire"] },
  { name: "Ida Hansen", dept: "sales", team: true, points: 3210, month: 910, week: 260, done: 8, badges: ["book", "star"] },
  { name: "Frederik Nielsen", dept: "marketing", team: false, points: 3100, month: 760, week: 150, done: 7, badges: ["bolt", "trophy"] },
  { name: "Maria Sørensen", dept: "hr", team: true, points: 2980, month: 820, week: 200, done: 7, badges: ["book", "star"] },
  { name: ME, dept: "management", team: true, points: 2850, month: 940, week: 270, done: 6, badges: ["rocket", "star"] },
  { name: "Mathias Kristensen", dept: "operations", team: false, points: 2740, month: 690, week: 120, done: 6, badges: ["trophy", "fire"] },
  { name: "Line Dahl", dept: "sales", team: true, points: 2610, month: 640, week: 160, done: 5, badges: ["fire"] },
  { name: "Peter Kjær", dept: "operations", team: false, points: 2480, month: 580, week: 90, done: 5, badges: ["book"] },
];
// Tab labels: t.pages.leaderboard.tabs[key].
const TABS = [{ key: "all" }, { key: "month" }, { key: "week" }, { key: "team" }] as const;
type Tab = (typeof TABS)[number]["key"];
// The first option is "Alle forløb" (t.pages.leaderboard.allCourses); the rest are product names.
const FORLOEB = ["", "ChatGPT", "Microsoft 365 Copilot", "Claude"];
// Gold, silver, bronze: crowns, rank circles and podium blocks.
export const PLACE = [
  { crown: "#f5b81c", ring: "#f5b81c", circle: "linear-gradient(180deg,#ffe27a,#f5b81c)", text: "#7a4d00" },
  { crown: "#b9bec8", ring: "#c9ccd3", circle: "linear-gradient(180deg,#f3f4f6,#c9ccd3)", text: "#4b5563" },
  { crown: "#e0935e", ring: "#e8a678", circle: "linear-gradient(180deg,#ffd2b0,#e8a678)", text: "#7c3a12" },
];
const score = (p: Person, t: Tab) => (t === "month" ? p.month : t === "week" ? p.week : p.points);

// Placeholder portraits (randomuser.me, free to use) so the board can be judged visually; swap for real profile
// photos when there is a backend. Anyone without one falls back to initials.
const PHOTO: Record<string, string> = Object.fromEntries(["Andreas", "Sofie", "Thomas", "Emma", "Daniel", "Ida", "Frederik", "Maria", "Mathias", "Line", "Peter"].map((n) => [n, `/img/kolleger/${n.toLowerCase()}.jpg`]));

export function Avatar({ name, size, ring }: { name: string; size: number; ring?: string }) {
  const me = name === ME;
  const photo = me ? "/img/profil-marco.webp" : PHOTO[name.split(" ")[0]];
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold text-pf-white" style={{ width: size, height: size, fontSize: size * 0.34, background: me ? "var(--coral)" : "var(--ink)", boxShadow: ring ? `0 0 0 3px #fff, 0 0 0 ${size > 60 ? 6 : 5}px ${ring}, 0 10px 24px -10px rgba(32,22,19,.45)` : "0 0 0 2px #fff, 0 4px 10px -4px rgba(32,22,19,.35)" }}>
      {photo ? <Image src={photo} alt="" fill sizes={`${size}px`} className="object-cover" /> : initials(name)}
    </span>
  );
}

function Points({ n, big }: { n: number; big?: boolean }) {
  const nf = useNf();
  return <span className={`inline-flex items-center gap-1.5 font-bold ${big ? "text-[20px]" : "text-[16px]"}`}><StarIcon weight="fill" size={big ? 18 : 15} className="text-[#f5b81c]" />{nf.format(n)}</span>;
}

// The podium blocks are drawn (1st in our orange, the same gradient as the active menu item) as hexagonal plinths seen slightly from above: a light top face, a lit front face and
// two side faces that turn away from the light. Widths stretch with the spot; heights and the top depth stay in px.
type PlinthColors = { h: number; top: string; front: [string, string] | [string, string, string]; left: [string, string]; right: [string, string]; edge: string; fg: string; emboss: string };
const PLINTH: PlinthColors[] = [
  { h: 112, top: "#ffd77a", front: ["#FFC542", "#FF7A2F", "#EC333B"], left: ["#f2a03a", "#c92a2f"], right: ["#e0802c", "#ad2228"], edge: "#ffe9b0", fg: "#fff", emboss: "0 -1px 0 rgba(255,255,255,.35), 0 3px 0 rgba(140,45,15,.45)" },
  { h: 82, top: "#fffaf6", front: ["#fdf0e7", "#f5d7c3"], left: ["#f3d6c2", "#e5bda3"], right: ["#ebc8b0", "#d9ab8e"], edge: "#ffffff", fg: "#3a2a24", emboss: "0 1px 0 rgba(255,255,255,.9), 0 -1px 0 rgba(120,80,60,.25)" },
  { h: 82, top: "#ffe8d8", front: ["#ffd3b2", "#efae84"], left: ["#f0b78f", "#de9a6e"], right: ["#e4a378", "#cf8a5d"], edge: "#fff1e6", fg: "#6b3415", emboss: "0 1px 0 rgba(255,255,255,.6), 0 -1px 0 rgba(107,52,21,.25)" },
];
function Plinth({ n, c, name, points }: { n: number; c: PlinthColors; name: string; points: React.ReactNode }) {
  const d = 28, s = 8, H = c.h; // top depth (px), side width (% of the block), height (px)
  const id = `plinth-${n}`;
  return (
    <div className={`relative mt-2 w-full ${n === 1 ? "z-[1]" : ""}`} style={{ height: H }}>
      {/* Soft shadow: the winner's block throws a little shade on its neighbours. */}
      <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden style={{ filter: n === 1 ? "drop-shadow(0 0 14px rgba(150,60,25,.28))" : "drop-shadow(0 -4px 12px rgba(150,80,40,.12))" }}>
        <defs>
          <linearGradient id="plinth-sheen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}-f`} x1="0" x2="0" y1="0" y2="1">{c.front.map((col, k) => <stop key={k} offset={k / (c.front.length - 1)} stopColor={col} />)}</linearGradient>
          <linearGradient id={`${id}-l`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c.left[0]} /><stop offset="1" stopColor={c.left[1]} /></linearGradient>
          <linearGradient id={`${id}-r`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c.right[0]} /><stop offset="1" stopColor={c.right[1]} /></linearGradient>
        </defs>
        {/* top */}
        <polygon points={`${s},0 ${100 - s},0 100,${d / 2} ${100 - s},${d} ${s},${d} 0,${d / 2}`} fill={c.top} />
        {/* sides */}
        <polygon points={`0,${d / 2} ${s},${d} ${s},${H} 0,${H}`} fill={`url(#${id}-l)`} />
        <polygon points={`${100 - s},${d} 100,${d / 2} 100,${H} ${100 - s},${H}`} fill={`url(#${id}-r)`} />
        {/* front */}
        <rect x={s} y={d} width={100 - 2 * s} height={H - d} fill={`url(#${id}-f)`} />
        <rect x={s} y={d} width={100 - 2 * s} height={Math.min(10, H - d)} fill="url(#plinth-sheen)" />
        {/* lit edges where the top meets the front and sides */}
        <polyline points={`0,${d / 2} ${s},${d} ${100 - s},${d} 100,${d / 2}`} fill="none" stroke={c.edge} strokeWidth="1.2" vectorEffect="non-scaling-stroke" opacity=".9" />
        <line x1={s} y1={d} x2={s} y2={H} stroke="rgba(0,0,0,.06)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={100 - s} y1={d} x2={100 - s} y2={H} stroke="rgba(0,0,0,.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* Name on the top face (where you stand), points on the front where the number used to be (Marco 2026-11-30). */}
      <span className="absolute inset-x-[8%] top-0 grid place-items-center truncate px-1 text-[13px] font-bold leading-none" style={{ height: d, color: "var(--heading, #201613)" }}>{name}</span>
      <span className="absolute inset-x-0 bottom-0 grid place-items-center" style={{ top: d, color: c.fg, textShadow: c.emboss }}>{points}</span>
    </div>
  );
}

// Podium spot: crown + avatar + name + points above a block. Center (1st) is taller and orange.
function Spot({ p, i, t }: { p: Person; i: number; t: Tab }) {
  const first = i === 0;
  const block = first ? PLINTH[0] : PLINTH[i];
  return (
    <div className={`flex min-w-0 flex-1 flex-col items-center ${first ? "max-w-[264px]" : "max-w-[246px]"}`}>
      {/* Crown with the place number (Marco 2026-11-30). */}
      <span className="relative z-[1] -mb-2.5 grid place-items-center">
        <CrownSimpleIcon weight="fill" size={first ? 40 : 34} style={{ color: PLACE[i].crown, filter: "drop-shadow(0 2px 2px rgba(0,0,0,.15))" }} />
        <span className={`absolute inset-x-0 text-center font-extrabold ${first ? "bottom-[8px] text-[13px]" : "bottom-[7px] text-[11px]"}`} style={{ color: PLACE[i].text }}>{i + 1}</span>
      </span>
      <Avatar name={p.name} size={first ? 74 : 62} ring={PLACE[i].ring} />
      <Plinth n={i + 1} c={block} name={p.name} points={<Points n={score(p, t)} big={first} />} />
    </div>
  );
}

// Small confetti around the podium, in our orange/yellow.
const CONFETTI = [
  [2, 84, 35, "#f0743a"], [6, 70, -30, "#f5b81c"], [15, 58, 60, "#e2593a"], [44, 30, -20, "#f5b81c"], [33, 62, 45, "#f0743a"],
  [64, 28, 40, "#f0743a"], [70, 50, -40, "#f5b81c"], [83, 60, 30, "#e2593a"], [88, 38, -50, "#f0743a"], [93, 66, 20, "#f5b81c"],
] as const;

export function Leaderboard() {
  const t = useT().pages.leaderboard;
  const nf = useNf();
  const [tab, setTab] = useState<Tab>("all");
  const [forloeb, setForloeb] = useState(FORLOEB[0]);
  const ranked = BOARD.filter((p) => tab !== "team" || p.team).sort((a, b) => score(b, tab) - score(a, tab));
  const top = ranked.slice(0, 10);
  const meRank = ranked.findIndex((p) => p.name === ME);
  const rows = meRank >= 10 ? [...top, ranked[meRank]] : top;
  const me = BOARD.find((p) => p.name === ME)!;
  const myRank = [...BOARD].sort((a, b) => b.points - a.points).findIndex((p) => p.name === ME) + 1;
  const podium = [ranked[1], ranked[0], ranked[2]];

  return (
    <div className="lb-page text-heading lg:flex lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:flex-col">
      {/* Edge to edge, no rounding (Marco 2026-11-30): from the sidebar to the right edge of the window, and the hero's
          background runs up under the top bar (the hero pulls itself up by the top bar's height, 68 px). On lg+ the page
          itself never scrolls: it fills the window and only the list of colleagues scrolls. */}
      <style>{`[data-pf-main]:has(.lb-page) { padding-left: 0; padding-right: 0; padding-bottom: 0; } [data-pf-main]:has(.lb-page) > div:not([data-pf-page]) { position: relative; z-index: 2; padding-left: 12px; padding-right: 12px; } [data-pf-main]:has(.lb-page) > [data-pf-page] { padding-bottom: 0; } @media (min-width: 1024px) { html:has(.lb-page), body:has(.lb-page) { overflow: hidden; } }`}</style>
      {/* Hero */}
      <section className="relative -mt-[68px] shrink-0 overflow-hidden px-4 pt-[88px] md:px-8" style={{ background: "radial-gradient(50% 70% at 52% 30%, rgba(255,190,150,.45) 0%, rgba(255,190,150,0) 70%), radial-gradient(40% 60% at 100% 100%, rgba(255,214,190,.6) 0%, rgba(255,214,190,0) 70%), linear-gradient(180deg,#fbf1ea 0%,#f8ece4 100%)" }}>
        {CONFETTI.map(([x, y, r, c], k) => <span key={k} aria-hidden className="absolute hidden h-[5px] w-[16px] md:block rounded-[2px]" style={{ left: `${x}%`, top: `${y}%`, transform: `rotate(${r}deg)`, background: c, opacity: 0.85 }} />)}
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row">
          <div className="max-w-[460px] -translate-y-6">
                        <h1 className="mt-2 text-[32px] md:text-[42px] font-extrabold leading-[1.08] tracking-[-0.035em]">{t.headline1}<br />{t.headline2}</h1>
            <p className="mt-3 max-w-[400px] text-[15px] leading-relaxed text-heading/85">{t.lead}</p>
          </div>
          <div className="w-[244px] shrink-0 rounded-[10px] bg-pf-white/90 p-5 shadow-[0_12px_30px_-16px_rgba(32,22,19,.25)] ring-1 ring-[rgba(32,22,19,.05)]">
            <span className="flex items-center gap-2 text-[14px] font-medium"><StarIcon weight="fill" size={20} className="text-[#f5b81c]" />{t.yourScore}</span>
            <div className="mt-1.5 flex items-baseline gap-3"><b className="text-[30px] font-extrabold tracking-[-0.02em]">{nf.format(me.points)}</b><span className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[var(--pf-5cbf8f)]"><ArrowUpIcon size={12} weight="bold" />+120</span></div>
            {/* Your place instead of a curve (Marco 2026-11-30): where you are and whether you are climbing. */}
            <div className="mt-3 border-t border-[rgba(32,22,19,.07)] pt-3">
              <p className="text-[13px] text-heading/60">{t.yourRank}</p>
              <p className="mt-0.5 flex items-baseline gap-2"><b className="text-[22px] font-extrabold tracking-[-0.02em]">{format(t.rank, { n: myRank })}</b><span className="text-[13px] text-heading/60">{format(t.of, { n: BOARD.length })}</span></p>
              <p className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--pf-5cbf8f)]"><ArrowUpIcon size={12} weight="bold" />{t.climbed}</p>
            </div>
          </div>
        </div>
        {/* Sofia stands behind the winner; only her upper body shows above the podium. */}
        <div aria-hidden className="pointer-events-none absolute left-[66%] top-6 hidden h-[262px] w-[206px] -translate-x-1/2 overflow-hidden md:block" style={{ maskImage: "linear-gradient(180deg,#000 80%,transparent 100%)", WebkitMaskImage: "linear-gradient(180deg,#000 80%,transparent 100%)" }}>
          <Image src="/img/sofia-4.webp" alt="" width={574} height={1800} priority className="absolute left-1/2 top-0 h-[620px] w-auto max-w-none -translate-x-1/2" />
        </div>
        <div className="relative mt-6 flex items-end justify-center gap-[3px] md:-mt-[80px]">
          {podium.map((p, k) => p && <Spot key={p.name} p={p} i={[1, 0, 2][k]} t={tab} />)}
        </div>
      </section>

      {/* Ranking card */}
      <section className="relative -mt-px border-t border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3 md:px-6 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="inline-flex max-w-full overflow-x-auto rounded-[10px] border border-[var(--pf-ebe4e0)] p-[3px]">
            {TABS.map(({ key }, k) => (
              <button key={key} type="button" onClick={() => setTab(key)} aria-pressed={tab === key} className={`relative inline-flex h-8 shrink-0 items-center rounded-[9px] px-4 text-[14px] font-medium transition ${tab === key ? "text-pf-white shadow-[0_6px_14px_-6px_rgba(236,51,59,.55)]" : "text-heading hover:bg-[var(--pf-f7f2ee)]"} ${k && tab !== key && TABS[k - 1].key !== tab ? "before:absolute before:left-0 before:top-1/2 before:h-5 before:w-px before:-translate-y-1/2 before:bg-[var(--pf-ebe4e0)]" : ""}`} style={tab === key ? { background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" } : undefined}>
                {t.tabs[key]}
              </button>
            ))}
          </div>
          <span className="flex items-center gap-3">
            <span className="relative">
              <select value={forloeb} onChange={(e) => setForloeb(e.target.value)} aria-label={t.courseLabel} className="h-9 appearance-none rounded-full border border-[var(--pf-ebe4e0)] bg-pf-white pl-5 pr-10 text-[14px] font-medium outline-none focus:border-[var(--ink)]">
                {FORLOEB.map((o) => <option key={o} value={o}>{o || t.allCourses}</option>)}
              </select>
              <CaretDownIcon size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
            </span>
          </span>
        </div>

        <div role="table" aria-label="Leaderboard" className="mt-3 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <div role="row" className="grid grid-cols-[36px_minmax(0,1fr)_72px] md:grid-cols-[72px_minmax(0,441px)_120px_170px_minmax(190px,1fr)_48px] items-center px-2 pb-2 text-[13px] font-medium text-pf-muted lg:overflow-y-hidden lg:[scrollbar-gutter:stable]">
            <span role="columnheader" className="text-center">#</span><span role="columnheader" className="md:pl-16">{t.colleague}</span><span role="columnheader" className="text-center">{t.points}</span><span role="columnheader" className="hidden text-center md:block">{t.completed}</span><span role="columnheader" className="hidden md:block">{t.badges}</span><span className="hidden md:block" />
          </div>
          {/* Both the header and the list reserve the scrollbar's space, so the columns line up (Marco 2026-11-30). */}
          <div className="flex flex-col gap-1 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-gutter:stable]">
            {rows.map((p) => {
              const rank = ranked.indexOf(p) + 1, mine = p.name === ME;
              return (
                <div role="row" key={p.name} className={`grid grid-cols-[36px_minmax(0,1fr)_72px] md:grid-cols-[72px_minmax(0,441px)_120px_170px_minmax(190px,1fr)_48px] items-center rounded-[10px] px-2 py-1.5 ${mine ? "bg-[#fde3d3]" : rank % 2 ? "bg-[#f7f7f8]" : "bg-pf-white"}`}>
                  <span role="cell" className="grid place-items-center">
                    {rank <= 3
                      ? <span className="relative grid size-9 place-items-center" aria-label={format(t.rank, { n: rank })}>
                          {/* Top 3 get a crown in gold, silver or bronze instead of a circle (Marco 2026-11-30). */}
                          <CrownSimpleIcon weight="fill" size={34} style={{ color: PLACE[rank - 1].crown, filter: "drop-shadow(0 2px 2px rgba(0,0,0,.18))" }} />
                          <span className="absolute inset-x-0 bottom-[7px] text-center text-[11px] font-extrabold" style={{ color: PLACE[rank - 1].text }}>{rank}</span>
                        </span>
                      : <b className={`text-[18px] font-bold ${mine ? "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] bg-clip-text text-transparent" : ""}`}>{rank}</b>}
                  </span>
                  <span role="cell" className="flex min-w-0 items-center gap-3 md:gap-4">
                    <Avatar name={p.name} size={36} />
                    <span className="min-w-0 leading-tight"><b className="block truncate text-[15px] font-semibold">{p.name}</b><span className="text-[13px] text-pf-muted">{t.depts[p.dept]}</span></span>
                  </span>
                  <b role="cell" className={`text-center text-[16px] md:text-[18px] font-bold ${mine ? "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] bg-clip-text text-transparent" : ""}`}>{nf.format(score(p, tab))}</b>
                  <span role="cell" className={`hidden text-center text-[17px] font-bold md:block ${mine ? "bg-[linear-gradient(180deg,#FFC542_0%,#FF7A2F_50%,#EC333B_100%)] bg-clip-text text-transparent" : ""}`}>{p.done}</span>
                  <span role="cell" className="hidden items-center gap-2 md:flex">
                  </span>
                  <span role="cell" className="hidden place-items-center md:grid">
                    <button type="button" aria-label={format(t.moreAbout, { name: p.name })} className="grid size-9 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f7f2ee)]"><DotsThreeIcon size={22} weight="bold" /></button>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="px-2 pt-4 text-[12px] text-pf-muted">{t.optIn}</p>
      </section>
    </div>
  );
}
