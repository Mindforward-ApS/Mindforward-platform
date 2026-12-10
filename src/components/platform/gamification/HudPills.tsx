"use client";

// Streak, XP and the badge counter for the lesson top bar (spec 2). The badge counter is the target the unlocked
// badges fly to, and it hops when one lands. Numbers are also written out for screen readers.
import Link from "next/link";
import { FireIcon, TrophyIcon } from "@phosphor-icons/react";
import { useCalm, useGamification } from "./store";
import { ACCENT_TEXT } from "./tokens";

const PILL = "inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#141416]/12 bg-pf-white px-3 text-[13.5px] font-semibold tabular-nums";

export function HudPills() {
  const calm = useCalm();
  const streak = useGamification((s) => s.hud.streak);
  const xp = useGamification((s) => s.hud.xp);
  const level = useGamification((s) => s.hud.level);
  const unlocked = useGamification((s) => s.hud.badges.unlocked);
  const total = useGamification((s) => s.hud.badges.total);
  const bump = useGamification((s) => s.bump);
  return (
    <div data-gami className="flex items-center gap-2">
      <span className={PILL} title="Arbejdsdage i træk">
        <FireIcon size={16} weight="fill" style={{ color: ACCENT_TEXT }} aria-hidden />
        {streak}<span className="sr-only"> arbejdsdage i træk</span>
      </span>
      <span key={`xp${xp}`} className={`${PILL} ${calm ? "" : "gm-hop"}`} data-testid="hud-xp">
        <span aria-hidden className="text-[11px] font-extrabold" style={{ color: ACCENT_TEXT }}>XP</span>
        {xp}<span className="sr-only"> XP, niveau {level.nr}: {level.title}</span>
        <span aria-hidden className="ml-1 hidden font-medium text-heading/65 xl:inline">· {level.title}</span>
      </span>
      <Link key={`b${bump}`} href="/praestationer/badges" data-badge-target className={`${PILL} hover:border-[#141416]/35 ${calm || bump === 0 ? "" : "gm-hop"}`} data-testid="hud-badges">
        <TrophyIcon size={16} weight="fill" style={{ color: ACCENT_TEXT }} aria-hidden />
        {unlocked}/{total}<span className="sr-only"> badges låst op. Se dine badges</span>
      </Link>
    </div>
  );
}
