// "Øv og optjen" + "Anbefalet til dig" (Marco 2026-11-30, built after his learning-dashboard reference with our content).
// Real: the streak (days in a row, this week Mon–Sun) and the recommended modules. Example: the badges (no badge backend yet).
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ChatCircleDotsIcon, FireIcon, LockSimpleIcon, MedalIcon, PlayIcon, ShieldCheckIcon, SparkleIcon } from "@phosphor-icons/react/dist/ssr";
import { Demo } from "@/components/platform/ui";
import { getT } from "@/server/i18n/locale";

// Example badges; names are t.app.practiceAndEarn.badges (same order).
const BADGES = [
  { Icon: ChatCircleDotsIcon, bg: "#d8f1e3", fg: "#2f9b67", locked: false },
  { Icon: ShieldCheckIcon, bg: "#dde6fb", fg: "#3d63d1", locked: false },
  { Icon: SparkleIcon, bg: "#fff1c2", fg: "#b98a00", locked: false },
  { Icon: LockSimpleIcon, bg: "#fbe1d6", fg: "#e2643f", locked: true },
];

export interface Anbefalet { title: string; meta: string; href: string }

export async function Streak({ days, week }: { days: number; week: boolean[] }) {
  const t = (await getT()).app;
  const tp = t.practiceAndEarn;
  return (
    <section className="rounded-[10px] bg-pf-white p-4 sm:px-5">
      <div className="flex items-start justify-between">
        <h3 className="text-[15px] font-semibold text-heading">{tp.streakTitle}</h3>
        <span className="grid size-8 place-items-center rounded-full bg-[var(--pf-fde8dc)] text-[var(--coral)]"><FireIcon size={16} weight="fill" /></span>
      </div>
      <p className="mt-1 text-[30px] font-bold leading-none text-[var(--coral)]">{days} <span className="text-[16px] font-semibold">{days === 1 ? tp.day : tp.days}</span></p>
      <p className="mt-2 text-[12px] text-pf-muted">{days > 0 ? tp.keepGoing : tp.startStreak}</p>
      <div className="mt-2.5 grid grid-cols-7 text-center">
        {t.common.days.map((d, i) => (
          <div key={d} className="flex flex-col items-center gap-1 text-[10.5px] text-pf-muted">
            <span className={`grid size-5 place-items-center rounded-full ${week[i] ? "bg-[var(--pf-5cbf8f)] text-pf-white" : "bg-[var(--pf-f3eeeb)]"}`}>{week[i] && <CheckIcon size={10} weight="bold" />}</span>{d}
          </div>
        ))}
      </div>
    </section>
  );
}

export async function Badges() {
  const t = (await getT()).app;
  const tp = t.practiceAndEarn;
  return (
    <section className="flex flex-col rounded-[10px] bg-pf-white p-4 sm:px-5">
      <div className="flex items-start justify-between">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold text-heading">{tp.badgesTitle} <Demo /></h3>
        <span className="grid size-8 place-items-center rounded-full bg-[#fff1c2] text-[#b98a00]"><MedalIcon size={16} weight="fill" /></span>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2 text-center">
        {BADGES.map((b, k) => (
          <div key={k} className={`flex flex-col items-center gap-1.5 ${b.locked ? "opacity-70" : ""}`}>
            <span className="grid size-11 place-items-center rounded-full" style={{ background: b.bg, color: b.fg }}><b.Icon size={20} weight="fill" /></span>
            <span className="text-[11px] text-heading">{tp.badges[k as 0]}</span>
          </div>
        ))}
      </div>
      <Link href="/praestationer" className="mx-auto mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-[8px] px-3 text-[12.5px] font-semibold text-accent transition-colors hover:bg-[var(--pf-f7f2ee)]">{tp.seeAllBadges} <ArrowRightIcon size={13} weight="bold" /></Link>
    </section>
  );
}

export async function AnbefaletTilDig({ items }: { items: Anbefalet[] }) {
  const t = (await getT()).app;
  return (
    <section className="min-w-0">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-heading">{t.practiceAndEarn.recommended}</h2>
        <Link href="/moduler" className="inline-flex min-h-9 items-center text-[12.5px] font-semibold text-accent underline-offset-4 hover:underline">{t.common.seeAll}</Link>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {items.slice(0, 3).map((m) => (
          <Link key={m.href + m.title} href={m.href} className="group flex items-center gap-3 rounded-[10px] bg-pf-white px-4 py-3 transition duration-200 hover:shadow-[0_8px_26px_rgba(40,22,14,.055)] motion-safe:hover:-translate-y-px">
            <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[var(--pf-f3eeeb)] text-heading"><PlayIcon size={14} weight="fill" /></span>
            <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-semibold text-heading">{m.title}</b><span className="text-[11px] text-pf-muted">{m.meta}</span></span>
            <ArrowRightIcon size={15} className="shrink-0 text-pf-muted transition-transform group-hover:translate-x-0.5 group-hover:text-heading motion-reduce:transition-none" />
          </Link>
        ))}
      </div>
    </section>
  );
}
