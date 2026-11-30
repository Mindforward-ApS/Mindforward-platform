"use client";

// Præstationer (Marco 2026-11-30, his own design): a brown profile banner with level emblem and points, then three rows
// of fixed cards: overall progress / numbers / next goal, your forløb / badges, recent milestones / overview tiles.
// Real: streak and lessons done (when there are any). Example: points, place and badges match the rest of the platform
// (sidebar level card, leaderboard, LAB_KURSER). The page never scrolls.
import Image from "next/image";
import Link from "next/link";
import { useId, type ComponentType } from "react";
import {
  ArrowRightIcon, BarbellIcon, BookOpenIcon, CrownSimpleIcon, FireIcon, GraduationCapIcon, LightningIcon, LockSimpleIcon,
  MedalIcon, RankingIcon, RocketLaunchIcon, StackIcon, StarIcon, UsersThreeIcon, type IconProps,
} from "@phosphor-icons/react";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { BOARD, ME } from "@/components/platform/leaderboard/Leaderboard";

export interface PraestationerData { streak: number; lessonsDone: number }

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const TILE = "rounded-[14px] border border-[var(--pf-ebe4e0)] bg-[#fcfaf8]";
const nf = new Intl.NumberFormat("da-DK");

// Level ladder and points, the same numbers as the sidebar card ("160 point til Øvet") and the leaderboard.
const LEVELS = ["Begynder", "Øvet", "Erfaren", "Ekspert"];
const NEXT_AT = 3010;
const EXERCISES = { done: 9, total: 12 };
type Icon = ComponentType<IconProps>;
type Tone = "fire" | "ember" | "lock";
const BADGES: { t: string; Icon: Icon; tone: Tone }[] = [
  { t: "Første prompt", Icon: RocketLaunchIcon, tone: "fire" },
  { t: "Forløbsmester", Icon: GraduationCapIcon, tone: "ember" },
  { t: "Øvelsesmester", Icon: LightningIcon, tone: "fire" },
  { t: "Top 10", Icon: StarIcon, tone: "ember" },
  { t: "Holdspiller", Icon: UsersThreeIcon, tone: "lock" },
];
const BADGES_TOTAL = 18;

// Pointy-top hexagon in a 100×110 box.
const HEX = "50,4 94,29 94,81 50,106 6,81 6,29";
const HEX_IN = "50,16 84,35.5 84,74.5 50,94 16,74.5 16,35.5";
const TONES: Record<Tone, { rim: [string, string, string]; face: [string, string]; icon: string }> = {
  fire: { rim: ["#FFC542", "#FF7A2F", "#EC333B"], face: ["#3a2722", "#1a0f0c"], icon: "#FFB066" },
  ember: { rim: ["#4a332c", "#2e1f1c", "#1a0f0c"], face: ["#FF9A3C", "#EC333B"], icon: "#fff" },
  lock: { rim: ["#ece6e2", "#d9d1cc", "#c9c0ba"], face: ["#f5f1ee", "#e6dfda"], icon: "#a59a94" },
};

function HexBadge({ Icon, tone, size }: { Icon: Icon; tone: Tone; size: number }) {
  const id = useId();
  const c = TONES[tone];
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size * 1.1 }}>
      <svg viewBox="0 0 100 110" className="absolute inset-0 size-full drop-shadow-[0_6px_10px_rgba(120,50,10,.22)]" aria-hidden>
        <defs>
          <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.rim[0]} /><stop offset=".5" stopColor={c.rim[1]} /><stop offset="1" stopColor={c.rim[2]} /></linearGradient>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.face[0]} /><stop offset="1" stopColor={c.face[1]} /></linearGradient>
        </defs>
        <polygon points={HEX} fill={`url(#${id}r)`} stroke={`url(#${id}r)`} strokeWidth="6" strokeLinejoin="round" />
        <polygon points={HEX_IN} fill={`url(#${id}f)`} stroke={`url(#${id}f)`} strokeWidth="4" strokeLinejoin="round" />
        <path d="M18 36 L50 17.5 L82 36" fill="none" stroke="#fff" strokeOpacity={tone === "lock" ? 0.6 : 0.18} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <Icon size={size * 0.4} weight="fill" className="relative" style={{ color: c.icon }} />
      {tone === "lock" && <span className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full bg-pf-white text-[#a59a94] ring-1 ring-[var(--pf-ebe4e0)]"><LockSimpleIcon size={12} weight="fill" /></span>}
    </span>
  );
}

// Laurel branch for the level emblem: leaves along an arc, drawn for the left side and mirrored for the right.
function Laurel({ flip }: { flip?: boolean }) {
  const leaves = Array.from({ length: 6 }, (_, i) => {
    const a = (200 - i * 22) * (Math.PI / 180);
    return { x: 42 + Math.cos(a) * 34, y: 52 - Math.sin(a) * 40, r: 200 - i * 22 - 90 + 40 };
  });
  return (
    <svg viewBox="0 0 50 100" className="h-[84px] w-[42px]" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <defs><linearGradient id={`lau${flip ? "r" : "l"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset="1" stopColor="#FF7A2F" /></linearGradient></defs>
      <path d="M40 96 C 14 82, 6 50, 18 14" fill="none" stroke={`url(#lau${flip ? "r" : "l"})`} strokeWidth="2.2" strokeLinecap="round" />
      {leaves.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx="8" ry="3.6" fill={`url(#lau${flip ? "r" : "l"})`} transform={`rotate(${-l.r} ${l.x} ${l.y})`} />)}
    </svg>
  );
}

function Ring({ pct, size }: { pct: number; size: number }) {
  const id = useId();
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#f6ece5" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={`url(#${id})`} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center leading-tight">
        <b className="text-[30px] font-extrabold tracking-[-0.03em]">{pct}%</b>
        <span className="text-[11.5px] text-heading/65">Samlet fremgang</span>
      </div>
    </div>
  );
}

function Bar({ pct, dark }: { pct: number; dark?: boolean }) {
  return (
    <span className={`block h-2 overflow-hidden rounded-full ${dark ? "bg-pf-white/15" : "bg-[#f3ebe5]"}`}>
      <span className="block h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: BAR }} />
    </span>
  );
}

function Head({ t, more, href }: { t: string; more?: string; href?: string }) {
  return (
    <div className="flex h-7 shrink-0 items-center justify-between">
      <h2 className="text-[17px] font-bold tracking-[-0.01em]">{t}</h2>
      {more && href && <Link href={href} className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline">{more}<ArrowRightIcon size={14} weight="bold" /></Link>}
    </div>
  );
}

export function Praestationer({ data }: { data: PraestationerData }) {
  const me = BOARD.find((p) => p.name === ME);
  const points = me?.points ?? 0;
  const place = [...BOARD].sort((a, b) => b.points - a.points).findIndex((p) => p.name === ME) + 1;
  const modulesTotal = LAB_KURSER.reduce((s, k) => s + k.total, 0);
  const modulesDone = data.lessonsDone || LAB_KURSER.reduce((s, k) => s + k.done, 0);
  const started = LAB_KURSER.filter((k) => k.done > 0).length;
  const streak = data.streak || 6;
  const earned = BADGES.filter((b) => b.tone !== "lock").length;
  const toNext = NEXT_AT - points;
  const nextPct = Math.round((points / NEXT_AT) * 100);
  const bars = [
    { Icon: BookOpenIcon, t: "Forløb startet", v: started, of: LAB_KURSER.length },
    { Icon: StackIcon, t: "Moduler gennemført", v: modulesDone, of: modulesTotal },
    { Icon: BarbellIcon, t: "Øvelser klaret", v: EXERCISES.done, of: EXERCISES.total },
  ];
  const overall = Math.round(bars.reduce((s, b) => s + b.v / b.of, 0) / bars.length * 100);
  const stats = [
    { Icon: StackIcon, v: nf.format(modulesDone), t: "Moduler klaret" },
    { Icon: FireIcon, v: nf.format(streak), t: "Dage i træk" },
    { Icon: MedalIcon, v: nf.format(earned), t: "Badges" },
    { Icon: StarIcon, v: nf.format(points), t: "Samlede point" },
  ];
  const recent = [
    { Icon: StarIcon, t: "Badge låst op!", s: `Top 10: du er nr. ${place} på leaderboardet`, when: "For 2 timer siden", bg: ORANGE },
    { Icon: StackIcon, t: "Modul gennemført!", s: `${LAB_KURSER[0].t}, modul ${LAB_KURSER[0].done}`, when: "For 5 timer siden", bg: BROWN },
    { Icon: FireIcon, t: "Ny stime!", s: `${streak} dage i træk med læring`, when: "For 1 dag siden", bg: ORANGE },
  ];
  const overview = [
    { Icon: CrownSimpleIcon, v: `1 / ${LEVELS.length}`, t: "Niveauer låst op" },
    { Icon: MedalIcon, v: `${earned} / ${BADGES_TOTAL}`, t: "Badges låst op" },
    { Icon: RankingIcon, v: `${place} / ${BOARD.length}`, t: "Placering på leaderboard" },
    { Icon: StackIcon, v: `${modulesDone} / ${modulesTotal}`, t: "Moduler gennemført" },
    { Icon: BookOpenIcon, v: `${started} / ${LAB_KURSER.length}`, t: "Forløb startet" },
    { Icon: BarbellIcon, v: `${EXERCISES.done} / ${EXERCISES.total}`, t: "Øvelser klaret" },
  ];

  return (
    <div className="grid grid-cols-12 gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:grid-rows-[104px_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.1fr)]">
      <h1 className="sr-only">Præstationer</h1>

      {/* Banner */}
      <section className="relative col-span-12 flex items-center gap-6 overflow-hidden rounded-[22px] px-8 text-pf-white" style={{ background: BROWN }}>
        <svg aria-hidden viewBox="0 0 600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%]">
          <defs><linearGradient id="pr-wave" x1="0" x2="1"><stop offset="0" stopColor="#FF7A2F" stopOpacity="0" /><stop offset="0.6" stopColor="#FF7A2F" stopOpacity="0.55" /><stop offset="1" stopColor="#EC333B" stopOpacity="0.35" /></linearGradient></defs>
          <path d="M0 120 C 180 120, 300 70, 420 30 S 560 -10, 600 0 L 600 120 Z" fill="url(#pr-wave)" opacity="0.35" />
          <path d="M0 120 C 200 110, 320 60, 440 24 S 570 -6, 600 -4" fill="none" stroke="url(#pr-wave)" strokeWidth="2.5" />
        </svg>
        <span className="relative block size-[82px] shrink-0 rounded-full p-[3px]" style={{ background: ORANGE }}>
          <span className="relative block size-full overflow-hidden rounded-full ring-[3px] ring-[#201613]"><Image src="/img/profil-marco.webp" alt="" fill sizes="82px" className="object-cover" /></span>
        </span>
        <span className="relative min-w-0 flex-1 leading-tight">
          <b className="block truncate text-[28px] font-extrabold tracking-[-0.02em]">{ME}</b>
          <span className="mt-1.5 block text-[14px] text-pf-white/75">AI-lærer · {LEVELS[0]}</span>
        </span>

        {/* Level emblem */}
        <span className="relative flex shrink-0 items-center">
          <Laurel />
          <span className="relative -mx-2 flex flex-col items-center">
            <HexBadge Icon={CrownSimpleIcon} tone="fire" size={66} />
            <span className="relative z-[1] -mt-5 rounded-full border border-[#FF7A2F] bg-[#201613] px-3 py-0.5 text-[12.5px] font-bold">{LEVELS[0]}</span>
          </span>
          <Laurel flip />
        </span>

        <span className="relative ml-4 w-[300px] shrink-0">
          <b className="block text-[24px] font-extrabold tracking-[-0.02em]">{nf.format(points)} point</b>
          <span className="mt-0.5 block text-[13.5px] text-pf-white/75">{toNext} point til {LEVELS[1]}</span>
          <span className="mt-2.5 block"><Bar pct={nextPct} dark /></span>
        </span>
      </section>

      {/* Overall progress */}
      <section className={`${CARD} col-span-5 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Din samlede fremgang" />
        <div className="flex min-h-0 flex-1 items-center gap-7">
          <Ring pct={overall} size={150} />
          <ul className="flex min-w-0 flex-1 flex-col gap-4">
            {bars.map(({ Icon, t, v, of }) => (
              <li key={t} className="flex items-center gap-3.5">
                <Icon size={24} className="shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between text-[13.5px]"><b className="font-semibold">{t}</b><span className="text-heading/70">{v} / {of}</span></span>
                  <span className="mt-1.5 block"><Bar pct={(v / of) * 100} /></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Numbers */}
      <section className={`${CARD} col-span-4 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Dine præstationer i tal" />
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
          {stats.map(({ Icon, v, t }) => (
            <div key={t} className={`${TILE} flex items-center gap-3 px-3.5`}>
              <Icon size={28} weight="duotone" className="shrink-0 text-[#FF7A2F]" />
              <span className="min-w-0 leading-tight"><b className="block text-[22px] font-extrabold tracking-[-0.02em]">{v}</b><span className="block whitespace-nowrap text-[12.5px] text-heading/65">{t}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* Next goal */}
      <section className={`${CARD} col-span-3 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Dit næste mål" />
        <div className="flex min-h-0 flex-1 items-center gap-4">
          <HexBadge Icon={RocketLaunchIcon} tone="ember" size={84} />
          <span className="min-w-0 leading-snug">
            <b className="block text-[16px] font-bold">{LEVELS[1]}</b>
            <span className="mt-1 block text-[13px] text-heading/70">Lås op for nye badges, forløb og fordele.</span>
          </span>
        </div>
        <Bar pct={nextPct} />
        <span className="mt-2 block text-center text-[13px] font-semibold">{nf.format(points)} / {nf.format(NEXT_AT)} point</span>
      </section>

      {/* Your forløb */}
      <section className={`${CARD} col-span-5 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Dine forløb" more="Se alle" href="/forloeb" />
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-3">
          {LAB_KURSER.slice(0, 3).map((k) => (
            <Link key={k.t} href={k.href} className={`${TILE} flex min-h-0 flex-col overflow-hidden p-2 transition hover:-translate-y-px`}>
              <span className="relative block min-h-0 flex-1 overflow-hidden rounded-[10px]"><Image src={k.img} alt="" fill sizes="160px" className="object-cover object-top" /></span>
              <b className="mt-2 block truncate px-1 text-[13px] font-bold">{k.t}</b>
              <span className="mt-1.5 flex items-center gap-2 px-1 pb-0.5">
                <span className="flex-1"><Bar pct={(k.done / k.total) * 100} /></span>
                <span className="text-[11.5px] font-semibold text-heading/70">{k.done} / {k.total}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section className={`${CARD} col-span-7 flex min-h-0 flex-col px-5 py-4`}>
        <Head t={`Dine badges (${earned})`} more="Se alle" href="/praestationer" />
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-5 gap-3">
          {BADGES.map(({ t, Icon, tone }) => (
            <div key={t} className={`${TILE} flex flex-col items-center justify-center gap-2.5`}>
              <HexBadge Icon={Icon} tone={tone} size={66} />
              <b className={`text-[13px] font-bold ${tone === "lock" ? "text-heading/50" : ""}`}>{t}</b>
            </div>
          ))}
        </div>
      </section>

      {/* Recent */}
      <section className={`${CARD} col-span-5 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Seneste præstationer" />
        <ul className="mt-1 flex min-h-0 flex-1 flex-col justify-between">
          {recent.map(({ Icon, t, s, when, bg }) => (
            <li key={t} className="flex flex-1 items-center gap-3.5 border-t border-[#f3eeeb] first:border-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: bg }}><Icon size={19} weight="fill" /></span>
              <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-bold">{t}</b><span className="block truncate text-[12.5px] text-heading/65">{s}</span></span>
              <span className="shrink-0 text-[12px] text-heading/60">{when}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Overview */}
      <section className={`${CARD} col-span-7 flex min-h-0 flex-col px-5 py-4`}>
        <Head t="Dit præstationsoverblik" more="Se leaderboard" href="/leaderboard" />
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-6 gap-3">
          {overview.map(({ Icon, v, t }) => (
            <div key={t} className={`${TILE} flex flex-col items-center justify-center px-2 text-center`}>
              <Icon size={30} weight="duotone" className="text-[#FF7A2F]" />
              <b className="mt-2 text-[17px] font-extrabold tracking-[-0.01em]">{v}</b>
              <span className="mt-0.5 h-[2.75em] text-[12px] leading-snug text-heading/65">{t}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

