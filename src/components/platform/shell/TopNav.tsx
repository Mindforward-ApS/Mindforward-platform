"use client";

// Navigation (Marco 2026-12-06: "make the topbar a sidebar instead again"): on desktop the logo and the main items sit in
// a white sidebar (SideNav); the top bar keeps one wide search field and the small icons on the right (Miwa, streak,
// notifications, profile with its menu). Phones keep the top bar with the menu in a full-screen drawer.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { COMMUNITY_ENABLED, LEADERBOARD_ENABLED } from "@/lib/config/features";
import { MiwaButton } from "./MiwaPanel";
import { AdoptionCard, type SideAdoption } from "./AdoptionCard";
import { TopSearch } from "./TopSearch";
import { Velkomst } from "@/components/platform/oversigt/Velkomst";
import {
  ArrowUpIcon, BellIcon, BookOpenIcon, FlaskIcon, GearSixIcon, HouseIcon, ListIcon,
  QuestionIcon, SidebarSimpleIcon, StackIcon, RankingIcon, TrophyIcon, UsersThreeIcon, XIcon, LockSimpleIcon, ChartLineUpIcon, type Icon,
} from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
type Item = { href: string; label: string; Icon: Icon; also?: string[] };

const MAIN: Item[] = [
  { href: "/hjem", label: "Dashboard", Icon: HouseIcon },
  { href: "/forloeb", label: "Kurser", Icon: BookOpenIcon, also: ["/moduler"] },
  { href: "/playbook", label: "Playbook", Icon: StackIcon },
  { href: "/sandkasse", label: "Øvemiljø", Icon: FlaskIcon },
  { href: "/praestationer", label: "Præstationer", Icon: TrophyIcon, also: ["/certifikater"] },
  ...(COMMUNITY_ENABLED ? [{ href: "/community", label: "Community", Icon: UsersThreeIcon, also: ["/beskeder"] }] : []),
];
const MORE: Item[] = [
  ...(LEADERBOARD_ENABLED ? [{ href: "/leaderboard", label: "Leaderboard", Icon: RankingIcon }] : []),
];
// Company admins only (Marco 2026-12-11): the admin dashboard and Mit hold in the sidebar, not under Indstillinger.
// One item: Mit hold and Rapport are tabs inside the admin dashboard (Marco 2026-12-11).
const ADMIN: Item[] = [
  { href: "/virksomhed", label: "Admin-dashboard", Icon: ChartLineUpIcon, also: ["/hold"] },
];
const ACCOUNT: Item[] = [
  { href: "/konto", label: "Indstillinger", Icon: GearSixIcon, also: ["/profil"] },
  { href: "/hjaelp", label: "Hjælp", Icon: QuestionIcon },
];

// Latest notifications (example content until there is a notifications backend).
const NOTES = [
  { t: "Sofia: Din næste lektion venter. Lektion 4 i Byg en app med Claude.", when: "For 10 minutter siden", href: "/forloeb/byg-en-app/4", nyt: true },
  { t: "Fra din leder: Gennemfør lektion 4 inden fredag.", when: "I dag kl. 08.30", href: "/forloeb/byg-en-app/4", nyt: true },
  { t: "Nyt badge låst op: Øvelsesmester.", when: "I går", href: "/praestationer", nyt: true },
  { t: "Ny skabelon i Playbook: Svar på en klage.", when: "I går", href: "/playbook/prompts?vis=alle#klage", nyt: false },
  { t: "Tag en lektion i dag, så holder du din stime i live.", when: "2 dage siden", href: "/forloeb", nyt: false },
];

const hit = (path: string, i: Item) => [i.href, ...(i.also ?? [])].some((p) => path === p || path.startsWith(`${p}/`));

function Menu({ open, onClose, children, className = "", tour }: { open: boolean; onClose: () => void; children: ReactNode; className?: string; tour?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if ((e.target as Element).closest?.('[aria-label="Rundvisning"]')) return; if (!ref.current?.parentElement?.contains(e.target as Node)) onClose(); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open, onClose]);
  if (!open) return null;
  return <div ref={ref} data-tour={tour} className={`absolute top-[calc(100%+10px)] z-50 min-w-[220px] rounded-[10px] border border-[#e6e6e9] bg-pf-white p-1.5 shadow-[0_18px_40px_-16px_rgba(20,20,22,.25)] ${className}`}>{children}</div>;
}

function MenuLink({ i, onClick }: { i: Item; onClick: () => void }) {
  return <Link href={i.href} onClick={onClick} className="flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium text-[#141416]/85 hover:bg-[#141416]/[0.05] hover:text-[#141416]"><i.Icon size={18} />{i.label}</Link>;
}

// Profile menu settings (Marco 2026-12-07): Tema and Sprog (dark mode and English are not built yet, shown locked),
// and Gamification on/off, which works: off hides everything tagged data-gami (XP, level, streak, badge toasts).
const gamiKey = "mf-gami-off";
const readGamiOff = () => { try { return localStorage.getItem(gamiKey) === "1"; } catch { return false; } };
const onGami = (cb: () => void) => { window.addEventListener("mf-gami", cb); return () => window.removeEventListener("mf-gami", cb); };
export function useGamiSync() {
  const off = useSyncExternalStore(onGami, readGamiOff, () => false);
  useEffect(() => { document.documentElement.dataset.gami = off ? "off" : ""; }, [off]);
  return off;
}

// Dark mode (Marco 2026-12-09): a cookie, so the server knows it, and <html data-theme> set before the first paint.
const THEME_COOKIE = "mf-theme";
const readDark = () => { try { return document.cookie.split("; ").includes(`${THEME_COOKIE}=dark`); } catch { return false; } };
const onTheme = (cb: () => void) => { window.addEventListener("mf-theme", cb); return () => window.removeEventListener("mf-theme", cb); };
function setDark(v: boolean) {
  document.cookie = `${THEME_COOKIE}=${v ? "dark" : "light"}; path=/; max-age=31536000; samesite=lax`;
  if (v) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  window.dispatchEvent(new Event("mf-theme"));
}

function Seg({ label, options }: { label: string; options: { t: string; on: boolean; soon?: boolean; onClick?: () => void }[] }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-1.5">
      <span className="text-[13.5px] font-medium text-[#141416]/85">{label}</span>
      <div className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
        {options.map((o) => (
          o.onClick ? (
            <button key={o.t} type="button" aria-pressed={o.on} onClick={o.onClick} className={`flex h-7 items-center gap-1 rounded-[6px] px-2.5 text-[12.5px] font-semibold transition ${o.on ? "bg-pf-white text-[#141416] shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-[#141416]/55 hover:text-[#141416]"}`}>{o.t}</button>
          ) : (
            <span key={o.t} title={o.soon ? "Kommer snart" : undefined} aria-disabled={o.soon || undefined} className={`flex h-7 items-center gap-1 rounded-[6px] px-2.5 text-[12.5px] font-semibold ${o.on ? "bg-pf-white text-[#141416] shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-[#141416]/40"}`}>{o.t}{o.soon && <LockSimpleIcon size={10} weight="fill" />}</span>
          )
        ))}
      </div>
    </div>
  );
}

function MenuPrefs({ initialDark }: { initialDark: boolean }) {
  const off = useGamiSync();
  const dark = useSyncExternalStore(onTheme, readDark, () => initialDark);
  const toggle = () => { try { localStorage.setItem(gamiKey, off ? "0" : "1"); } catch {} window.dispatchEvent(new Event("mf-gami")); };
  return (
    <div className="flex flex-col">
      <Seg label="Tema" options={[{ t: "Lys", on: !dark, onClick: () => setDark(false) }, { t: "Mørk", on: dark, onClick: () => setDark(true) }]} />
      <Seg label="Sprog" options={[{ t: "DA", on: true }, { t: "ENG", on: false, soon: true }]} />
      <button type="button" role="switch" aria-checked={!off} onClick={toggle} className="flex items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-left hover:bg-[#141416]/[0.05]">
        <span className="leading-tight"><span className="block text-[13.5px] font-medium text-[#141416]/85">Gamification</span><span className="block text-[11.5px] text-[#141416]/50">XP, niveau, streak og badges</span></span>
        <span className={`relative h-6 w-10 shrink-0 rounded-full transition ${off ? "bg-[#141416]/15" : ""}`} style={off ? undefined : { background: ORANGE }}><span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-[left] ${off ? "left-0.5" : "left-[18px]"}`} /></span>
      </button>
    </div>
  );
}

export interface TopNavUser { name: string; photo: string | null; initials: string; role: string; isCompanyAdmin: boolean; isPersonal?: boolean }

export function TopNav({ user, logo, preview, invite, initialSlim = false, initialDark = false }: { user: TopNavUser | null; logo: ReactNode; preview: boolean; invite: ReactNode; initialSlim?: boolean; initialDark?: boolean }) {
  const path = usePathname();
  useGamiSync(); // gamification on/off applies on every page, not only when the menu is open
  const [me, setMe] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false); // search field focused: results drop down under it
  const [bell, setBell] = useState(false);
  const [unread, setUnread] = useState(NOTES.filter((n) => n.nyt).length);
  // The guided tour opens the profile menu to show what is inside it.
  useEffect(() => { const f = (e: Event) => setMe((e as CustomEvent<boolean>).detail); window.addEventListener("mf-tour-menu", f); return () => window.removeEventListener("mf-tour-menu", f); }, []);
  // The tour shows the top bar in action: the search field and the notifications.
  useEffect(() => {
    const f = (e: Event) => { const d = (e as CustomEvent<{ search?: boolean; bell?: boolean }>).detail; setSearch(Boolean(d.search)); setBell(Boolean(d.bell)); };
    window.addEventListener("mf-tour-ui", f);
    return () => window.removeEventListener("mf-tour-ui", f);
  }, []);

  return (
    <header className="app-top sticky top-0 z-40 flex h-[72px] shrink-0 items-center gap-2 px-4 bg-pf-white text-[#141416] lg:px-6">
      <button type="button" onClick={() => setMobile(true)} aria-label="Åbn menu" className="grid size-10 place-items-center rounded-full hover:bg-[#141416]/[0.06] lg:hidden"><ListIcon size={22} /></button>
      <Link href="/hjem" aria-label="Mindforward, til dashboard" className="mr-4 shrink-0 lg:hidden">{logo}</Link>

      {/* Dashboard only: a welcome message on the left, above the Miwa card (Marco 2026-12-06). */}
      <FoldButton initialSlim={initialSlim} />
      {path === "/hjem" && <div className="hidden min-w-0 lg:ml-3 lg:block"><Velkomst name={user?.name.split(/\s+/)[0] ?? ""} /></div>}
      <div className="flex min-w-0 flex-1 justify-end pl-4 pr-1"><TopSearch open={search} onOpen={() => setSearch(true)} onClose={() => setSearch(false)} /></div>

      {/* Right side: small icons only */}
      <div className="ml-auto flex shrink-0 items-center gap-3">
        <MiwaButton />
        {/* Streak moved to the dashboard as its own card (Marco 2026-12-07); not in the top bar any more. */}
        {/* Notifications (Marco 2026-12-02): the bell drops down the latest ones right under it. Example content. */}
        <div className="relative">
          <button type="button" data-tour="notif" onClick={() => { setBell((o) => !o); setUnread(0); }} aria-expanded={bell} aria-label={unread ? `Notifikationer, ${unread} nye` : "Notifikationer"} className={`relative grid size-10 place-items-center rounded-full ${bell ? "bg-[#141416]/[0.06]" : "hover:bg-[#141416]/[0.06]"}`}>
            <BellIcon size={27} />{unread > 0 && <span className="absolute right-2 top-2 size-2.5 rounded-full ring-2 ring-pf-white" style={{ background: ORANGE }} />}
          </button>
          <Menu open={bell} onClose={() => setBell(false)} tour="notif-menu" className="right-0 w-[360px]">
            <div className="flex items-center justify-between px-3 pb-1.5 pt-1"><b className="text-[14px]">Notifikationer</b><span className="text-[12px] text-[#141416]/50">Seneste</span></div>
            <ul className="flex flex-col">
              {NOTES.map((n) => (
                <li key={n.t}>
                  <Link href={n.href} onClick={() => setBell(false)} className="flex gap-3 rounded-[10px] px-3 py-2.5 hover:bg-[#141416]/[0.05]">
                    <span className={`mt-1.5 size-2 shrink-0 rounded-full ${n.nyt ? "" : "bg-transparent"}`} style={n.nyt ? { background: ORANGE } : undefined} />
                    <span className="min-w-0 flex-1 leading-snug"><span className="block text-[13.5px] text-[#141416]">{n.t}</span><span className="mt-0.5 block text-[12px] text-[#141416]/50">{n.when}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </Menu>
        </div>
        {user && (
          <div className="relative ml-1">
            <button type="button" data-tour="profil" onClick={() => setMe((o) => !o)} aria-expanded={me} aria-label="Din profil" className="flex items-center rounded-full p-0.5 hover:bg-[#141416]/[0.06]">
              {user.photo ? <img src={user.photo} alt="" className="size-9 rounded-full object-cover ring-2 ring-[#e6e6e9]" /> : <span className="grid size-9 place-items-center rounded-full bg-[#141416]/[0.08] text-[12px] font-semibold">{user.initials}</span>}
            </button>
            <Menu open={me} onClose={() => setMe(false)} tour="profil-menu" className="right-0 w-[260px]">
              <div className="px-3 pb-2 pt-1.5 leading-tight"><b className="block truncate text-[14px]">{user.name}</b><span className="text-[12px] text-[#141416]/55">{user.role}</span></div>
              <div className="my-1 h-px bg-[#141416]/[0.06]" />
              {/* Indstillinger lives in the sidebar now (Marco 2026-12-07); Hjælp stays here too. */}
              <MenuLink i={ACCOUNT[1]!} onClick={() => setMe(false)} />
              <div className="my-1 h-px bg-[#141416]/[0.06]" />
              <MenuPrefs initialDark={initialDark} />
              <div className="my-1 h-px bg-[#141416]/[0.06]" />
              <div className="px-1.5 py-1">{invite}</div>
              {preview && (
                <>
                  <div className="my-1 h-px bg-[#141416]/[0.06]" />
                  <p className="px-3 pb-1 pt-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#141416]/45">Skift profil (preview)</p>
                  <div className="mx-1.5 mb-1 flex rounded-[10px] bg-[#141416]/[0.05] p-1">
                    {([["admin", "Admin", user.isCompanyAdmin], ["medarbejder", "Medarbejder", !user.isCompanyAdmin && !user.isPersonal], ["privat", "Privat", Boolean(user.isPersonal)]] as const).map(([k, t, on]) => (
                      <a key={k} href={`/api/dev/rolle?til=${k}`} className={`flex h-8 flex-1 items-center justify-center rounded-[8px] text-[13px] font-semibold ${on ? "text-pf-white" : "text-[#141416]/70 hover:text-[#141416]"}`} style={on ? { background: ORANGE } : undefined}>{t}</a>
                    ))}
                  </div>
                </>
              )}
            </Menu>
          </div>
        )}
      </div>

      {/* Phones: the same items in a drawer */}
      {mobile && (
        <div className="fixed inset-0 z-50 flex flex-col bg-pf-white p-4 lg:hidden">
          <div className="flex items-center justify-between">{logo}<button type="button" onClick={() => setMobile(false)} aria-label="Luk menu" className="grid size-10 place-items-center rounded-full hover:bg-[#141416]/[0.06]"><XIcon size={22} /></button></div>
          <nav aria-label="Hovedmenu" className="mt-4 flex flex-col gap-1">
            {[...MAIN, ...MORE, ...(user?.isCompanyAdmin ? ADMIN : []), ...ACCOUNT].map((i) => { const on = hit(path, i); return <Link key={i.href} href={i.href} onClick={() => setMobile(false)} className={`flex h-12 items-center gap-3 rounded-[10px] px-4 text-[15px] font-semibold ${on ? "text-pf-white" : "text-[#141416]/85"}`} style={on ? { background: ORANGE } : undefined}><i.Icon size={20} />{i.label}</Link>; })}
          </nav>
        </div>
      )}
    </header>
  );
}

/** Desktop sidebar (Marco 2026-12-06): dark brown like before (.app-side), logo with a fold button on its right, then
 *  the main items with their icons; the active one is the orange gradient pill (.app-nav-active). Folded = icons only
 *  (the fold button is in the top bar, FoldButton);
 *  remembered in this browser ("menu-slim"). The items are grouped in sections with small headings (Træning, Fremgang,
 *  Konto), and the learner's level card (gamification v1: title, XP bar, XP to the next level) sits at the bottom (Marco 2026-12-07). */
export interface SideLevel { xp: number; level: string; next: { title: string; minXp: number } | null; pct: number }
// Sections (Marco 2026-12-07): Dashboard alone, then Træning and Fremgang with a small heading. Indstillinger and Hjælp
// sit under the level card at the bottom.
// Not open yet (Marco 2026-12-07): shown greyed out with a lock; hovering says it is coming. They open by switching on the
// flag in src/lib/config/features.ts, which also puts the real link in their place.
const SOON_COMMUNITY: Item = { href: "/community", label: "Community", Icon: UsersThreeIcon };
const SOON_LEADERBOARD: Item = { href: "/leaderboard", label: "Leaderboard", Icon: RankingIcon };
const SIDE_SECTIONS = (admin = false): { title?: string; items: Item[]; soon?: Item[] }[] => {
  const by = (href: string) => [...MAIN, ...MORE, ...ACCOUNT].find((i) => i.href === href)!;
  return [
    { items: [by("/hjem")] },
    { title: "Træning", items: [by("/forloeb"), by("/sandkasse"), by("/playbook")], soon: COMMUNITY_ENABLED ? [] : [SOON_COMMUNITY] },
    { title: "Fremgang", items: [by("/praestationer"), ...MORE], soon: LEADERBOARD_ENABLED ? [] : [SOON_LEADERBOARD] },
    ...(admin ? [{ title: "Administration", items: ADMIN }] : []),
  ];
};
// Folded sidebar (Marco 2026-12-09: "hardlock" the layout): the choice lives in a cookie, so the server draws the right
// width, and the script in the root layout sets <html data-slim> before the first paint. It only changes on a click.
const SLIM_COOKIE = "mf-slim";
const readSlim = () => { try { return document.cookie.split("; ").includes(`${SLIM_COOKIE}=1`); } catch { return false; } };
const onSlim = (cb: () => void) => { window.addEventListener("mf-slim", cb); return () => window.removeEventListener("mf-slim", cb); };
function setSlim(v: boolean) {
  document.cookie = `${SLIM_COOKIE}=${v ? "1" : "0"}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.dataset.slim = v ? "1" : "";
  window.dispatchEvent(new Event("mf-slim"));
}

/** Fold the sidebar in/out (Marco 2026-12-07: the button sits in the top bar, outside the sidebar). */
function FoldButton({ initialSlim }: { initialSlim: boolean }) {
  const slim = useSyncExternalStore(onSlim, readSlim, () => initialSlim);
  const toggle = () => setSlim(!slim);
  return (
    <button type="button" onClick={toggle} aria-pressed={slim} aria-label={slim ? "Fold menuen ud" : "Fold menuen ind"} title={slim ? "Fold menuen ud" : "Fold menuen ind"} className="hidden size-10 shrink-0 place-items-center rounded-[10px] text-[#141416]/60 transition hover:bg-[#141416]/[0.06] hover:text-[#141416] lg:grid">
      <SidebarSimpleIcon size={21} />
    </button>
  );
}

export function SideNav({ logo, level, adoption, admin = false, initialSlim = false }: { logo: ReactNode; level?: SideLevel; adoption?: SideAdoption; admin?: boolean; initialSlim?: boolean }) {
  const path = usePathname();
  const slim = useSyncExternalStore(onSlim, readSlim, () => initialSlim);
  return (
    <aside className={`app-side sticky top-0 z-40 hidden h-svh shrink-0 flex-col transition-[width] duration-200 lg:flex ${slim ? "w-[72px] px-3" : "w-60 px-3"}`}>
      <div className={`flex h-[72px] shrink-0 items-center pb-2 ${slim ? "justify-center" : "pl-3"}`}>
        {!slim && <Link href="/hjem" aria-label="Mindforward, til dashboard" className="min-w-0">{logo}</Link>}
        {/* Folded: the brand mark (the brain) at the top instead of the wordmark (Marco 2026-12-09). */}
        {slim && (
          <Link href="/hjem" aria-label="Mindforward, til dashboard" className="grid size-11 place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static PNG from /public */}
            <img src="/img/mindforward-maerke.png" alt="" width={36} height={36} className="size-9 object-contain" draggable={false} />
          </Link>
        )}
      </div>
      {/* The active item has no box; its icon gets our orange gradient, folded or not (Marco 2026-12-09). */}
      <svg width="0" height="0" className="absolute" aria-hidden><defs><linearGradient id="sideFire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs></svg>
      <nav aria-label="Hovedmenu" className="mt-2 flex flex-col">
        {SIDE_SECTIONS(admin).map((sec, n) => (
          <div key={sec.title ?? "top"} className={`flex flex-col gap-1 ${n > 0 ? "mt-5" : ""}`}>
            {sec.title && (slim
              ? <span aria-hidden className="mx-auto mb-1 h-px w-6 bg-pf-white/15" />
              : <span className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-pf-white/45">{sec.title}</span>)}
            {sec.items.map((i) => {
              const on = hit(path, i);
              return (
                <Link key={i.href} href={i.href} data-tour={i.href} aria-current={on ? "page" : undefined} aria-label={slim ? i.label : undefined} title={slim ? i.label : undefined} className={`flex h-11 items-center gap-3 rounded-[10px] text-[14px] font-semibold transition-colors ${slim ? "justify-center" : "px-3"} ${on ? "text-pf-white" : "text-pf-white/75 hover:bg-pf-white/[0.06] hover:text-pf-white"}`}>
              <i.Icon size={20} weight={on ? "fill" : "regular"} className="shrink-0" style={on ? { fill: "url(#sideFire)" } : undefined} />{!slim && i.label}
            </Link>
              );
            })}
            {sec.soon?.map((i) => (
              <span key={i.href} tabIndex={0} aria-disabled="true" aria-label={`${i.label}, låst, kommer snart`} title={slim ? `${i.label}: låst, kommer snart` : undefined} className={`group relative flex h-11 cursor-default items-center gap-3 rounded-[10px] text-[14px] font-semibold text-pf-white/35 outline-none hover:bg-pf-white/[0.04] ${slim ? "justify-center" : "px-3"}`}>
                <i.Icon size={20} className="shrink-0" />
                {/* Hover swaps the name for "Låst · kommer snart" (a tooltip outside would be cut off by the sidebar). */}
                {!slim && <span className="flex-1"><span className="group-hover:hidden group-focus:hidden">{i.label}</span><span className="hidden text-pf-white/70 group-hover:inline group-focus:inline">Låst · kommer snart</span></span>}
                {!slim && <LockSimpleIcon size={14} weight="fill" className="shrink-0 text-pf-white/35" />}
              </span>
            ))}
          </div>
        ))}
      </nav>
      <div className="mt-auto pb-4 pt-4">
        {/* Companies: the AI-adoption card instead of the level card (no XP in B2B, 00 § 10k). */}
        {adoption && !slim && <AdoptionCard a={adoption} />}
        {level && !slim && (
          <>
          {/* Orange card like Marco's reference (2026-12-07): title, a line, white pill button. */}
          <div data-gami className="relative mb-3 overflow-hidden rounded-[10px] p-4 text-white shadow-[0_14px_30px_-14px_rgba(236,51,59,.6)]" style={{ background: "radial-gradient(120% 90% at 100% 0%, rgba(255,197,66,.55) 0%, transparent 60%), linear-gradient(160deg, #FF8A3D 0%, #F2602F 55%, #E2453A 100%)" }}>
            <b className="block text-[17px] font-bold leading-tight">{level.level}</b>
            <span className="mt-1 block text-[12.5px] leading-snug text-white/85">{level.next ? `${level.next.minXp - level.xp} XP til ${level.next.title}` : "Du har nået højeste niveau"}</span>
            <Link href="/praestationer" data-keep-light className="mt-3.5 flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-white text-[13.5px] font-semibold text-[#E2453A] transition hover:bg-white/90">Se præstationer<ArrowUpIcon size={14} weight="bold" /></Link>
          </div>
          </>
        )}
        <nav aria-label="Konto" className="flex flex-col gap-1">
          {[ACCOUNT[0]!, ACCOUNT[1]!].map((i) => {
            const on = hit(path, i);
            return (
              <Link key={i.href} href={i.href} data-tour={i.href} aria-current={on ? "page" : undefined} aria-label={slim ? i.label : undefined} title={slim ? i.label : undefined} className={`flex h-11 items-center gap-3 rounded-[10px] text-[14px] font-semibold transition-colors ${slim ? "justify-center" : "px-3"} ${on ? "text-pf-white" : "text-pf-white/75 hover:bg-pf-white/[0.06] hover:text-pf-white"}`}>
              <i.Icon size={20} weight={on ? "fill" : "regular"} className="shrink-0" style={on ? { fill: "url(#sideFire)" } : undefined} />{!slim && i.label}
            </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
