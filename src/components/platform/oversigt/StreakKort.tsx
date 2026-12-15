// Streak card on the dashboard under Læringstid (Marco 2026-12-07: the streak "i fuld størrelse"): days in a row and the
// seven days of this week as flames, the same flames as the top bar. Tagged data-gami, so it hides with gamification off.
import { getT } from "@/server/i18n/locale";

export async function StreakKort({ streak, week }: { streak: number; week: boolean[] }) {
  const t = (await getT()).app;
  const tk = t.streak;
  return (
    <section data-gami data-tour="streak" aria-label={tk.aria} className="flex items-center gap-4 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3 [@media(max-height:800px)]:py-2">
      {/* Built like a day column (Marco 2026-12-12): flame and number on the flames' line, "dage i træk" on the
          days' line, centred in its own space. */}
      <div className="flex shrink-0 flex-col items-center gap-1 px-1">
        <span className="flex h-5 items-center gap-1.5">
          <img src="/img/flamme.webp" alt="" className="h-5 w-auto" />
          <b className="text-[20px] leading-none font-bold tabular-nums">{streak}</b>
        </span>
        <span className="text-[10.5px] font-semibold whitespace-nowrap text-heading/70">{streak === 1 ? tk.one : tk.other}</span>
      </div>
      <ul className="flex min-w-0 flex-1 justify-between border-l border-[#141416]/10 pl-4" aria-label={tk.week}>
        {t.common.days.map((d, i) => (
          <li key={d} className="flex flex-col items-center gap-1">
            <img src={week[i] ? "/img/flamme.webp" : "/img/flamme-graa.webp"} alt="" className={`h-5 w-auto ${week[i] ? "" : "opacity-25"}`} />
            <span className={`text-[10.5px] ${week[i] ? "font-semibold text-heading" : "text-heading/45"}`}>{d}<span className="sr-only">{week[i] ? tk.learned : tk.notLearned}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
