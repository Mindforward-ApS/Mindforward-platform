"use client";

// Approved platform sidebar (mindforward-platform :3500, Marco Nov 2026; reference: EduSphere): one list, the active
// item filled coral, a promo card at the bottom. Items come from the server (labels from i18n, admin-only items
// already filtered), so this client island only knows the pathname.
import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { useT } from "@/components/i18n/I18nProvider";
import {
  ArrowRightIcon,
  BookOpenIcon,
  BuildingsIcon,
  CompassIcon,
  FlaskIcon,
  GearSixIcon,
  QuestionIcon,
  RankingIcon,
  SparkleIcon,
  SquaresFourIcon,
  TrophyIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";

const ICONS = {
  home: SquaresFourIcon,
  explore: CompassIcon,
  leaderboard: RankingIcon,
  courses: BookOpenIcon,
  sandbox: FlaskIcon,
  achievements: TrophyIcon,
  community: UsersThreeIcon,
  miwa: SparkleIcon,
  team: UsersThreeIcon,
  company: BuildingsIcon,
  settings: GearSixIcon,
  help: QuestionIcon,
} as const;

export type NavIcon = keyof typeof ICONS;
export interface NavItem {
  href: string;
  label: string;
  icon: NavIcon;
  badge?: number;
  /** Extra path prefixes that also mark this item active (e.g. /modul under Kurser). */
  also?: string[];
  /** Draw a thin divider above this item (starts a new group). */
  divider?: boolean;
}

function isActive(path: string, item: NavItem) {
  const hit = (p: string) => path === p || path.startsWith(`${p}/`);
  return hit(item.href) || (item.also ?? []).some(hit);
}

export function Item({ item }: { item: NavItem }) {
  const path = usePathname();
  return <ItemView item={item} active={isActive(path, item)} />;
}

function ItemView({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = ICONS[item.icon];
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`flex h-10 items-center gap-3 rounded-[10px] px-3 text-[0.8125rem] font-bold transition-colors ${
        active ? "app-nav-active" : "text-pf-white/75 hover:bg-pf-white/[0.06] hover:text-pf-white"
      }`}
    >
      <Icon size={18} weight={active ? "fill" : "regular"} className="shrink-0" />
      <span className="flex-1">{item.label}</span>
      {item.badge ? (
        <span
          className={`grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[0.6875rem] font-semibold ${active ? "bg-pf-white text-[var(--accent)]" : "bg-[var(--coral)] text-pf-white"}`}
        >
          {item.badge}
        </span>
      ) : null}
    </Link>
  );
}

export function NavList({ items, label }: { items: NavItem[]; label: string }) {
  return (
    <nav aria-label={label} className="flex flex-col gap-1">
      <svg width="0" height="0" className="absolute" aria-hidden><defs><linearGradient id="navFire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs></svg>
      {items.map((i) => (
        <Fragment key={i.href}>
          {i.divider && <div aria-hidden className="mx-3 my-2 h-px bg-pf-white/10" />}
          <Item item={i} />
        </Fragment>
      ))}
    </nav>
  );
}

/** Prerender/loading fallback: same list without reading the pathname (that is runtime data). */
export function StaticNavList({ items, label }: { items: NavItem[]; label: string }) {
  return (
    <nav aria-label={label} className="flex flex-col gap-1">
      {items.map((i) => (
        <Fragment key={i.href}>
          {i.divider && <div aria-hidden className="mx-3 my-2 h-px bg-pf-white/10" />}
          <ItemView item={i} active={false} />
        </Fragment>
      ))}
    </nav>
  );
}

// Bottom card in the sidebar (Marco 2026-11-30): your level and the way to the next one, in the sidebar's own style.
export function PromoCard({ href }: { title?: string; body?: string; cta?: string; href: string }) {
  const pct = 62;
  const t = useT().app.levelPromo;
  return (
    <div className="rounded-[10px] border-[0.5px] border-pf-white/45 p-4">
      <div className="text-[0.6875rem] font-medium text-pf-white/60">{t.yourLevel}</div>
      <div className="mt-0.5 text-[1.125rem] font-bold leading-tight text-pf-white">{t.level}</div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pf-white/10">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }} />
      </div>
      <div className="mt-1.5 text-[0.6875rem] text-pf-white/60">{t.toNext}</div>
      <Link href={href} className="mt-3 inline-flex items-center gap-1 text-[0.75rem] font-bold text-pf-white/75 hover:text-pf-white">
        {t.cta} <ArrowRightIcon size={11} weight="bold" />
      </Link>
    </div>
  );
}
