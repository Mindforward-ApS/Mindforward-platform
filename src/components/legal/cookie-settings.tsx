"use client";

import { ChartBarIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { COOKIE_CHOICE, COOKIE_CHOICE_EVENT, readCookieChoice, type CookieChoice } from "@/components/legal/cookie-banner";

const MAX_AGE = 180 * 24 * 60 * 60;
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
type T = { necessary: string; necessaryHint: string; alwaysOn: string; statistics: string; statisticsHint: string; rejectAll: string; save: string; saved: string };

/** Same cookie and event as the banner, so analytics follows the choice at once. */
function store(choice: CookieChoice) {
  document.cookie = `${COOKIE_CHOICE}=v1.${choice}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  window.dispatchEvent(new CustomEvent<CookieChoice>(COOKIE_CHOICE_EVENT, { detail: choice }));
}

export function CookieSettings({ t }: { t: T }) {
  const [stats, setStats] = useState(false);
  const [saved, setSaved] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- document.cookie is only readable after hydration
  useEffect(() => setStats(readCookieChoice(document.cookie) === "statistics"), []);
  const save = (choice: CookieChoice) => { store(choice); setStats(choice === "statistics"); setSaved(true); };

  return (
    <div className="flex min-h-full flex-col">
      <ul className="divide-y divide-[#f3eeeb] border-b border-[#f3eeeb]">
        <li className="flex items-center gap-4 px-5 py-4">
          <ShieldCheckIcon size={24} weight="duotone" className="shrink-0 text-[#FF7A2F]" aria-hidden />
          <span className="min-w-0 flex-1 leading-tight"><b className="block text-[15px]">{t.necessary}</b><span className="mt-1 block text-[13px] text-[#201613]/65">{t.necessaryHint}</span></span>
          <span className="shrink-0 rounded-full bg-[#f3eeeb] px-3 py-1 text-[12px] font-semibold text-[#201613]/75">{t.alwaysOn}</span>
        </li>
        <li className="flex items-center gap-4 px-5 py-4">
          <ChartBarIcon size={24} weight="duotone" className="shrink-0 text-[#FF7A2F]" aria-hidden />
          <span className="min-w-0 flex-1 leading-tight"><b className="block text-[15px]">{t.statistics}</b><span className="mt-1 block text-[13px] text-[#201613]/65">{t.statisticsHint}</span></span>
          <button type="button" role="switch" aria-checked={stats} aria-label={t.statistics} onClick={() => { setStats((s) => !s); setSaved(false); }} className={`relative h-7 w-12 shrink-0 rounded-full transition ${stats ? "" : "bg-[#e6dfda]"}`} style={stats ? { background: ORANGE } : undefined}>
            <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${stats ? "left-6" : "left-1"}`} />
          </button>
        </li>
      </ul>
      <div className="mt-auto flex flex-col gap-3 border-t border-[#f3eeeb] p-5 sm:flex-row">
        <button type="button" onClick={() => save("necessary")} className="h-12 flex-1 rounded-full border border-[#201613]/20 text-[15px] font-semibold hover:bg-[#faf7f5]">{t.rejectAll}</button>
        <button type="button" onClick={() => save(stats ? "statistics" : "necessary")} className="h-12 flex-1 rounded-full text-[15px] font-semibold text-white transition hover:brightness-105" style={{ background: ORANGE }}>{t.save}</button>
      </div>
      {saved && <p role="status" className="px-5 pb-5 text-[13.5px] font-semibold text-[#201613]/75">{t.saved}</p>}
    </div>
  );
}
