"use client";

// Præstationer (Marco 2026-11-30, his own design): a brown profile banner with level emblem and points, then three rows
// of fixed cards: overall progress / numbers / next goal, your forløb and recent milestones on the left, all badges in one tall card on the right.
// Real: streak and lessons done (when there are any). Example: points, place and badges match the rest of the platform
// (sidebar level card, leaderboard, LAB_KURSER). The page never scrolls.
import Link from "next/link";
import { useId, type ComponentType } from "react";
import {
  ArrowRightIcon, CalendarCheckIcon, ChartBarIcon, ChatTextIcon, EnvelopeSimpleIcon, FireIcon, GearSixIcon,
  GraduationCapIcon, HandHeartIcon, LightningIcon, LockSimpleIcon, MagnifyingGlassIcon, NotePencilIcon, RocketLaunchIcon, SealCheckIcon,
  ShieldCheckIcon, StarIcon, StudentIcon, TrophyIcon, UsersThreeIcon, type IconProps,
} from "@phosphor-icons/react";
import { demoStreak } from "@/components/platform/demo-data";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import { BOARD, ME } from "@/components/platform/leaderboard/Leaderboard";

export interface PraestationerData { streak: number; week: boolean[]; lessonsDone: number }

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
// No card frames (Marco 2026-12-03): sections sit on the white page, split by thin lines.
const BOX = "rounded-[14px] border border-[#ececef] bg-pf-white";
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
  { t: "7 dage i træk", Icon: FireIcon, tone: "lock" },
  { t: "Mailmester", Icon: EnvelopeSimpleIcon, tone: "lock" },
  { t: "Dataknuser", Icon: ChartBarIcon, tone: "lock" },
  { t: "Automatisør", Icon: GearSixIcon, tone: "lock" },
  { t: "Hjælpsom kollega", Icon: HandHeartIcon, tone: "lock" },
  { t: "Certificeret", Icon: SealCheckIcon, tone: "lock" },
  { t: "Ekspert", Icon: TrophyIcon, tone: "lock" },
  { t: "Prompt-starter", Icon: ChatTextIcon, tone: "lock" },
  { t: "Researcher", Icon: MagnifyingGlassIcon, tone: "lock" },
  { t: "Mødemester", Icon: NotePencilIcon, tone: "lock" },
  { t: "30 dage i træk", Icon: CalendarCheckIcon, tone: "lock" },
  { t: "Sikker bruger", Icon: ShieldCheckIcon, tone: "lock" },
  { t: "Mentor", Icon: StudentIcon, tone: "lock" },
];
const BADGES_TOTAL = BADGES.length;

// Pointy-top hexagon in a 100×110 box.
const HEX = "50,4 94,29 94,81 50,106 6,81 6,29";
const HEX_IN = "50,16 84,35.5 84,74.5 50,94 16,74.5 16,35.5";
const TONES: Record<Tone, { rim: [string, string, string]; face: [string, string]; icon: string }> = {
  fire: { rim: ["#FFC542", "#FF7A2F", "#EC333B"], face: ["#3a2722", "#1a0f0c"], icon: "#FFB066" },
  ember: { rim: ["#4a332c", "#2e1f1c", "#1a0f0c"], face: ["#FF9A3C", "#EC333B"], icon: "#fff" },
  lock: { rim: ["#e6e6e9", "#d9d1cc", "#c9c0ba"], face: ["#f5f1ee", "#e6dfda"], icon: "#a59a94" },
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
function Ring({ pct, size }: { pct: number; size: number }) {
  const id = useId();
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#ececef" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={`url(#${id})`} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center leading-tight">
        <b className="text-[30px] font-extrabold tracking-[-0.03em]">{pct}%</b>
        <span className="text-[11.5px] text-heading/65">samlet</span>
      </div>
    </div>
  );
}

function Bar({ pct, dark }: { pct: number; dark?: boolean }) {
  return (
    <span className={`block h-2 overflow-hidden rounded-full ${dark ? "bg-pf-white/15" : "bg-[#ececef]"}`}>
      <span className="block h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: BAR }} />
    </span>
  );
}

function Head({ t, more, href }: { t: string; more?: string; href?: string }) {
  return (
    <div className="flex h-9 shrink-0 items-center justify-between">
      <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{t}</h2>
      {more && href && <Link href={href} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-heading/70 hover:text-heading hover:underline">{more}<ArrowRightIcon size={14} weight="bold" /></Link>}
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
  // Real streak when there is one, otherwise the same example as the Dashboard.
  const { streak } = data.streak ? data : demoStreak;
  const earned = BADGES.filter((b) => b.tone !== "lock").length;
  const nextPct = Math.round((points / NEXT_AT) * 100);
  const bars = [
    { t: "Forløb startet", v: started, of: LAB_KURSER.length },
    { t: "Moduler gennemført", v: modulesDone, of: modulesTotal },
    { t: "Øvelser klaret", v: EXERCISES.done, of: EXERCISES.total },
  ];
  const overall = Math.round(bars.reduce((s, b) => s + b.v / b.of, 0) / bars.length * 100);
  const recent = [
    { t: "Badge låst op!", s: `Top 10: du er nr. ${place} på leaderboardet`, when: "For 2 timer siden" },
    { t: "Modul gennemført!", s: `${LAB_KURSER[0].t}, modul ${LAB_KURSER[0].done}`, when: "For 5 timer siden" },
    { t: "Ny stime!", s: `${streak} ${streak === 1 ? "dag" : "dage"} i træk med læring`, when: "For 1 dag siden" },
  ];

  // Same system as the dashboard (Marco 2026-12-06: "ustruktureret"): light grey page, every block a white card with
  // its heading above it in one size, and 20px between all blocks. Content is unchanged.
  return (
    <div data-pf-cream data-pf-dash className="grid gap-5 pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:pb-5">
      <h1 className="sr-only">Præstationer</h1>

      {/* Overall progress: the card is as tall as the course cards beside it (same row). */}
      <section data-tour="pr-fremgang" className="flex min-h-0 min-w-0 flex-col">
        <Head t="Din samlede fremgang" />
        {/* Ring on the left, centred; the three counts on the right spread over the full height of the card, each with
            its number big and the bar under it; first and last row sit at the card's top and bottom, so no empty bands (Marco 2026-12-06: "strukturér det bedre"). */}
        <div className={`${BOX} mt-[clamp(8px,1.4vh,14px)] flex min-h-0 flex-1 items-stretch gap-6 px-5 py-[clamp(12px,2vh,20px)]`}>
          <div className="flex shrink-0 items-center"><Ring pct={overall} size={150} /></div>
          <ul className="flex min-w-0 flex-1 flex-col justify-between py-1">
            {bars.map(({ t, v, of }) => (
              <li key={t}>
                <span className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-[13px] text-heading/65">{t}</span>
                  <span className="shrink-0 tabular-nums"><b className="text-[17px] font-semibold">{v}</b><span className="text-[13px] text-heading/55"> af {of}</span></span>
                </span>
                <span className="mt-1.5 block"><Bar pct={(v / of) * 100} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Your forløb: the same cards as Mine kurser on the dashboard, two per view. */}
      <div className="flex min-h-0 min-w-0 flex-col">
        <MineKurserBoks title="Dine forløb" tour="pr-forloeb" fit courses={LAB_KURSER.map(({ slug, t, img, done, total, min, stars, locked, href }) => ({ slug, t, img, done, total, min, stars, locked, href }))} />
      </div>

      {/* Left, second row: next goal (compact), then the latest achievements fill the rest. */}
      <div className="flex min-h-0 min-w-0 flex-col gap-5">
        <section className="flex shrink-0 flex-col">
          <Head t="Dit næste mål" />
          <div className={`${BOX} mt-[clamp(8px,1.4vh,14px)] px-5 py-[clamp(10px,1.8vh,16px)]`}>
            <div className="flex items-center gap-4">
              <HexBadge Icon={RocketLaunchIcon} tone="ember" size={48} />
              <span className="min-w-0 flex-1 leading-snug">
                <b className="block text-[16px] font-semibold">{LEVELS[1]}</b>
                <span className="mt-0.5 block truncate text-[13px] text-heading/70">Lås op for nye badges, forløb og fordele.</span>
              </span>
              <span className="shrink-0 text-[13px] font-semibold tabular-nums">{nf.format(points)} / {nf.format(NEXT_AT)} point</span>
            </div>
            <span className="mt-3 block"><Bar pct={nextPct} /></span>
          </div>
        </section>

        <section className="flex min-h-0 flex-1 flex-col">
          <Head t="Seneste præstationer" />
          <ul className={`${BOX} mt-[clamp(8px,1.4vh,14px)] flex min-h-0 flex-1 flex-col overflow-y-auto px-5 [scrollbar-width:none]`}>
            {recent.map(({ t, s, when }) => (
              <li key={t} className="flex min-h-[48px] flex-1 items-center gap-3.5 border-t border-[#f0f0f2] first:border-0">
                <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-semibold">{t}</b><span className="block truncate text-[12.5px] text-heading/65">{s}</span></span>
                <span className="shrink-0 text-[12px] text-heading/60">{when}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Badges (there will be many more): tight rows that fit their content; the rest scrolls inside the card. */}
      <section data-tour="pr-badges" className="flex min-h-0 min-w-0 flex-col">
        <Head t={`Dine badges (${earned} af ${BADGES_TOTAL})`} more="Se dine certifikater" href="/certifikater" />
        <div className={`${BOX} mt-[clamp(8px,1.4vh,14px)] grid min-h-0 flex-1 auto-rows-max grid-cols-6 content-start gap-x-3 gap-y-5 overflow-y-auto px-4 py-5 [scrollbar-width:none]`}>
          {BADGES.map(({ t, Icon, tone }) => (
            <div key={t} className="flex flex-col items-center gap-1.5">
              <HexBadge Icon={Icon} tone={tone} size={46} />
              <b className={`px-1 text-center text-[12px] font-semibold leading-tight ${tone === "lock" ? "text-heading/50" : ""}`}>{t}</b>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

