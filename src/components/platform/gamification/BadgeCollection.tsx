"use client";

// Badgesiden (spec 5.4): "X af Y" at the top, every active badge in a grid with the platform's hex look. Locked badges
// are grey with a hint about how to unlock them, progress where it makes sense, and the date on earned ones.
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { HexBadge, toneFor } from "./HexBadge";
import { ACCENT_TEXT, BAR } from "./tokens";
import { badgeText, levelName } from "./names";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";

export interface BadgeCard {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "COMMON" | "RARE";
  unlocked: boolean;
  unlockedAt: string | null;
  progress: { current: number; target: number; unit: string } | null;
}


export function BadgeCollection({ badges, xp }: { badges: BadgeCard[]; xp: { xp: number; level: string; next: { title: string; minXp: number } | null; pct: number } | null }) {
  const t = useT();
  const tb = t.app.badgePage;
  const tag = intlTag(useLocale());
  const date = (iso: string) => new Date(iso).toLocaleDateString(tag, { day: "numeric", month: "long", year: "numeric" });
  const earned = badges.filter((b) => b.unlocked).length;
  return (
    <div data-lf-root className="flex flex-col gap-4 pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/praestationer" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold hover:underline max-lg:min-h-11"><ArrowLeftIcon size={14} weight="bold" aria-hidden />{t.app.nav.achievements}</Link>
          <h1 className="mt-1 text-[28px] font-extrabold tracking-[-0.025em]">{tb.title}</h1>
          <p className="text-[15px]"><b className="tabular-nums">{format(tb.count, { earned, total: badges.length })}</b>{tb.unlockedSuffix}</p>
        </div>
        {xp && (
        <div className="w-full max-w-[340px]">
          <div className="flex items-baseline justify-between text-[13.5px]">
            <b>{levelName(t, xp.level)}</b>
            <span className="tabular-nums text-heading/70">{xp.xp} XP{xp.next ? format(tb.toNext, { n: xp.next.minXp - xp.xp, title: levelName(t, xp.next.title) }) : ""}</span>
          </div>
          <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#ececef]" role="progressbar" aria-label={tb.progressAria} aria-valuemin={0} aria-valuemax={100} aria-valuenow={xp.pct}>
            <span className="block h-full rounded-full" style={{ width: `${xp.pct}%`, background: BAR }} />
          </span>
        </div>
        )}
      </div>
      <ul tabIndex={0} aria-label={tb.all} className="relative grid min-h-0 flex-1 auto-rows-max grid-cols-2 content-start gap-3 overflow-y-auto pb-4 max-sm:grid-cols-1 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {badges.map((b) => { const bt = badgeText(t, b.id, b); return (
          <li key={b.id} className={`flex gap-3.5 rounded-[10px] border bg-pf-white p-4 ${b.unlocked ? "border-[var(--pf-ebe4e0)]" : "border-dashed border-[#141416]/20"}`} data-testid={`badge-${b.id}`}>
            <HexBadge icon={b.icon} tone={toneFor(b.tier, b.unlocked)} size={52} />
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-2 leading-tight">
                <b className={`text-[15px] ${b.unlocked ? "" : "text-heading/75"}`}>{bt.name}</b>
                {b.tier === "RARE" && <span className="text-[11.5px] font-bold uppercase tracking-wide" style={{ color: ACCENT_TEXT }}>{tb.rare}</span>}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-heading/75 max-sm:text-[14px]"><span className="sr-only">{b.unlocked ? tb.srUnlocked : tb.srLocked}</span>{bt.description}</p>
              {b.progress && (
                <div className="mt-2">
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[#ececef]" aria-hidden><span className="block h-full rounded-full" style={{ width: `${Math.min(100, (b.progress.current / b.progress.target) * 100)}%`, background: BAR }} /></span>
                  <p className="mt-1 text-[12.5px] font-semibold tabular-nums">{b.progress.current} / {b.progress.target}{b.progress.unit ? ` ${(tb.units as Record<string, string>)[b.progress.unit] ?? b.progress.unit}` : ""}</p>
                </div>
              )}
              {b.unlockedAt && <p className="mt-1.5 text-[12.5px] font-semibold text-heading/60">{format(tb.unlockedOn, { date: date(b.unlockedAt) })}</p>}
            </div>
          </li>
        ); })}
      </ul>
    </div>
  );
}
