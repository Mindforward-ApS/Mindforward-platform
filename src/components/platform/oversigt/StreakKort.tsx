// Streak card on the dashboard under Læringstid (Marco 2026-12-07: the streak "i fuld størrelse"): days in a row and the
// seven days of this week as flames, the same flames as the top bar. Tagged data-gami, so it hides with gamification off.
const DAYS = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"];

export function StreakKort({ streak, week }: { streak: number; week: boolean[] }) {
  return (
    <section data-gami data-tour="streak" aria-label="Dage i træk" className="flex items-center gap-4 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3 [@media(max-height:800px)]:py-2">
      <div className="flex shrink-0 items-center gap-2.5">
        <img src="/img/flamme.webp" alt="" className="h-8 w-auto" />
        {/* Number and words on one line, centred on the flame (Marco 2026-12-12: "står helt skævt"). */}
        <span className="flex items-baseline gap-1.5 whitespace-nowrap"><b className="text-[24px] leading-none font-bold tabular-nums">{streak}</b><span className="text-[13px] font-medium text-heading/65">{streak === 1 ? "dag" : "dage"} i træk</span></span>
      </div>
      <ul className="flex min-w-0 flex-1 justify-between border-l border-[#141416]/10 pl-4" aria-label="Denne uge">
        {DAYS.map((d, i) => (
          <li key={d} className="flex flex-col items-center gap-1">
            <img src={week[i] ? "/img/flamme.webp" : "/img/flamme-graa.webp"} alt="" className={`h-5 w-auto ${week[i] ? "" : "opacity-25"}`} />
            <span className={`text-[10.5px] ${week[i] ? "font-semibold text-heading" : "text-heading/45"}`}>{d}<span className="sr-only">{week[i] ? ": lært" : ": ikke lært"}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
