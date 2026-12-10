import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ClockIcon, LockSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { Demo } from "@/components/platform/ui";

// Din plan (Marco 2026-12-01) in the Dashboard/Præstationer look: brown "next module" card, a progress ring and the
// route from the niveautest as four white cards (Niveau 1 → Din rolle → Niveau 2 → Niveau 3).

export type PlanStatus = "ASSIGNED" | "IN_PROGRESS" | "PASSED" | "REMOVED";
export interface PlanRow { id: string; n: number; title: string; minutes: number; status?: PlanStatus; current: boolean; skippable: boolean }
export interface PlanData {
  track: string;
  level: string;
  passed: number;
  total: number;
  next?: { id: string; title: string; minutes: number; group: string; resume: boolean };
  groups: { key: string; label: string; rows: PlanRow[] }[];
  demo?: boolean;
}

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
// Headings on brown use inline white: `.app :where(h1, h2, h3)` (tokens.css) is unlayered and beats Tailwind classes.
const STATUS: Record<PlanStatus, string> = { ASSIGNED: "Ikke startet", IN_PROGRESS: "I gang", PASSED: "Bestået", REMOVED: "Fjernet" };

function Ring({ pct }: { pct: number }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="relative size-[132px] shrink-0">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <defs><linearGradient id="planRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#ececef" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="url(#planRing)" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center leading-tight">
        <b className="text-[28px] font-extrabold tracking-[-0.03em]">{pct}%</b>
        <span className="text-[11.5px] text-heading/65">af din plan</span>
      </div>
    </div>
  );
}

function Marker({ row }: { row: PlanRow }) {
  const base = "grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold tabular-nums";
  if (row.status === "PASSED") return <span className={`${base} text-pf-white`} style={{ background: ORANGE }}><CheckIcon size={13} weight="bold" /></span>;
  if (row.current) return <span className={`${base} bg-[#201613] text-pf-white ring-2 ring-[#FF7A2F] ring-offset-2`}>{row.n}</span>;
  if (!row.status) return <span className={`${base} bg-[#f3f3f5] text-heading/35`}><LockSimpleIcon size={12} weight="bold" /></span>;
  return <span className={`${base} border border-[#141416]/15 text-heading/70`}>{row.n}</span>;
}

function Row({ row }: { row: PlanRow }) {
  const inner = (
    <>
      <Marker row={row} />
      <span className="min-w-0 flex-1 leading-tight">
        <span title={row.title} className={`block truncate text-[13.5px] ${row.current ? "font-bold" : row.status ? "font-semibold" : "font-medium text-heading/45"}`}>{row.title}</span>
        <span className="mt-0.5 block text-[11.5px] text-heading/55">
          {row.current ? <b className="font-semibold text-[#d9541f]">Du er her</b> : row.status ? STATUS[row.status] : "Kommer snart"}
          {row.skippable && " · kan springes over"}
        </span>
      </span>
      <span className="shrink-0 text-[11.5px] tabular-nums text-heading/50">{row.minutes} min</span>
    </>
  );
  const cls = `flex items-center gap-3 rounded-[10px] px-2.5 py-1.5 ${row.current ? "bg-[#fff3eb]" : ""}`;
  return (
    <li aria-current={row.current ? "step" : undefined}>
      {row.status ? <Link href={`/modul/${row.id}`} className={`${cls} transition hover:bg-[#f8f4f1]`}>{inner}</Link> : <div className={cls}>{inner}</div>}
    </li>
  );
}

export function Plan({ data }: { data: PlanData }) {
  const pct = data.total ? Math.round((data.passed / data.total) * 100) : 0;
  // Never scrolls (Marco): the route cards fill the rest of the window and scroll inside themselves.
  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-3 px-1 pt-1">
        <div>
          <h1 className="text-[24px] font-bold leading-none tracking-[-0.02em]">Din plan</h1>
          <p className="mt-1.5 text-[13px] text-heading/55">Din personlige rute fra niveautesten. Tag modulerne i rækkefølge — du kan altid gå tilbage og forbedre et resultat.</p>
        </div>
        <div className="flex items-center gap-2">
          {data.demo && <Demo />}
          <Link href="/niveautest" className="inline-flex h-10 items-center rounded-[8px] border border-[#141416]/20 px-4 text-[13px] font-semibold text-heading/80 hover:border-[#141416]/40 hover:text-heading">Tag niveautesten igen</Link>
        </div>
      </header>

      <div className="grid shrink-0 grid-cols-12 gap-3.5">
        {/* Next module */}
        <section aria-labelledby="plan-next" className="relative col-span-12 flex min-h-[188px] items-end justify-between gap-8 overflow-hidden rounded-[10px] px-8 py-7 text-pf-white lg:col-span-8" style={{ background: BROWN }}>
          <svg aria-hidden viewBox="0 0 600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-y-0 right-0 h-full w-[60%]">
            <defs><linearGradient id="plan-wave" x1="0" x2="1"><stop offset="0" stopColor="#FF7A2F" stopOpacity="0" /><stop offset="0.6" stopColor="#FF7A2F" stopOpacity="0.55" /><stop offset="1" stopColor="#EC333B" stopOpacity="0.35" /></linearGradient></defs>
            <path d="M0 120 C 180 120, 300 70, 420 30 S 560 -10, 600 0 L 600 120 Z" fill="url(#plan-wave)" opacity="0.35" />
            <path d="M0 120 C 200 110, 320 60, 440 24 S 570 -6, 600 -4" fill="none" stroke="url(#plan-wave)" strokeWidth="2.5" />
          </svg>
          {data.next ? (
            <>
              <div className="relative min-w-0">
                <p className="inline-flex rounded-full border border-pf-white/20 px-3 py-1 text-[12.5px] text-pf-white/80">Næste anbefalede modul</p>
                <h2 id="plan-next" style={{ color: "#fff" }} className="mt-3 text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em]">{data.next.title}</h2>
                <p className="mt-2 flex items-center gap-3 text-[13.5px] text-pf-white/70">
                  <span className="inline-flex items-center gap-1.5 tabular-nums"><ClockIcon size={15} />{data.next.minutes} min</span>
                  <span>{data.next.group}</span>
                </p>
              </div>
              <Link href={`/modul/${data.next.id}`} className="relative inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>
                {data.next.resume ? "Fortsæt modulet" : "Start modulet"}<ArrowRightIcon size={14} weight="bold" />
              </Link>
            </>
          ) : (
            <div className="relative">
              <h2 id="plan-next" style={{ color: "#fff" }} className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em]">Du har bestået alle moduler i din plan</h2>
              <p className="mt-2 max-w-[560px] text-[13.5px] text-pf-white/70">Nye moduler kommer til, når indholdet bliver opdateret. Du kan tage et modul igen for at forbedre dit resultat.</p>
            </div>
          )}
        </section>

        {/* Progress */}
        <section className={`${CARD} col-span-12 flex items-center gap-6 px-6 py-5 lg:col-span-4`}>
          <Ring pct={pct} />
          <div className="min-w-0 flex-1">
            <h2 className="text-[17px] font-bold tracking-[-0.01em]">Din fremgang</h2>
            <p className="mt-0.5 text-[13px] text-heading/55">{data.passed} af {data.total} moduler bestået</p>
            <dl className="mt-4 grid gap-2.5 text-[13px]">
              <div className="flex justify-between gap-3 border-t border-[#141416]/[0.07] pt-2.5"><dt className="text-heading/55">Spor</dt><dd className="font-semibold" data-testid="plan-track">{data.track}</dd></div>
              <div className="flex justify-between gap-3 border-t border-[#141416]/[0.07] pt-2.5"><dt className="text-heading/55">Niveau</dt><dd className="font-semibold">{data.level}</dd></div>
            </dl>
          </div>
        </section>
      </div>

      {/* Route */}
      <h2 className="mt-1 shrink-0 px-1 text-[20px] font-bold tracking-[-0.02em]">Din rute</h2>
      <div className="grid min-h-0 flex-1 gap-3.5 md:grid-cols-2 xl:grid-cols-4">
        {data.groups.map((g) => {
          const done = g.rows.filter((r) => r.status === "PASSED").length;
          return (
            <section key={g.key} aria-labelledby={`plan-${g.key}`} className={`${CARD} flex min-h-0 flex-col px-3 pb-3 pt-4`} data-testid={`plan-${g.key}`}>
              <div className="mb-2 flex items-baseline justify-between gap-3 px-2.5">
                <h3 id={`plan-${g.key}`} className="truncate text-[15px] font-bold tracking-[-0.01em]">{g.label}</h3>
                <span className="shrink-0 text-[12px] tabular-nums text-heading/55">{done} / {g.rows.length}</span>
              </div>
              <ol className="flex min-h-0 flex-col gap-0.5 overflow-y-auto [scrollbar-width:none]">{g.rows.map((r) => <Row key={r.id} row={r} />)}</ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}

// No niveautest yet: one brown card that sends you to the test.
export function PlanEmpty() {
  return (
    <div className="flex flex-col gap-3.5 text-heading">
      <header className="px-1 pt-1">
        <h1 className="text-[24px] font-bold leading-none tracking-[-0.02em]">Din plan</h1>
        <p className="mt-1.5 text-[13px] text-heading/55">Din personlige rute fra niveautesten.</p>
      </header>
      <section className="flex flex-col items-start gap-4 rounded-[10px] px-8 py-8 text-pf-white" style={{ background: BROWN }}>
        <h2 style={{ color: "#fff" }} className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em]">Du har ikke taget niveautesten endnu.</h2>
        <p className="max-w-[520px] text-[14px] text-pf-white/70">Testen tager få minutter og giver dig en plan, der passer til dit niveau og din rolle.</p>
        <Link href="/niveautest" className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105" style={{ background: ORANGE }}>Tag niveautesten<ArrowRightIcon size={14} weight="bold" /></Link>
      </section>
    </div>
  );
}
