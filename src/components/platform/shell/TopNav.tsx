"use client";

// Top navigation (Marco 2026-12-02 reference): the sidebar became a dark top bar. Logo left, the main items in a row
// (active item filled orange), "Mere" for the rest, and on the right the streak, search, notifications and the
// profile with its menu (Indstillinger, Hjælp, invite, and in the preview the Medarbejder/Admin switch).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { COMMUNITY_ENABLED, LEADERBOARD_ENABLED } from "@/lib/config/features";
import { MiwaButton } from "./MiwaPanel";
import { TopSearch } from "./TopSearch";
import {
  BellIcon, BookOpenIcon, CaretDownIcon, FireIcon, FlaskIcon, GearSixIcon, HouseIcon, ListIcon,
  QuestionIcon, StackIcon, RankingIcon, TrophyIcon, UsersThreeIcon, XIcon, type Icon,
} from "@phosphor-icons/react";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
type Item = { href: string; label: string; Icon: Icon; also?: string[] };

const MAIN: Item[] = [
  { href: "/hjem", label: "Dashboard", Icon: HouseIcon },
  { href: "/forloeb", label: "Kurser", Icon: BookOpenIcon, also: ["/plan", "/lektion", "/modul", "/moduler"] },
  { href: "/playbook", label: "Playbook", Icon: StackIcon },
  { href: "/sandkasse", label: "Øvemiljø", Icon: FlaskIcon },
  { href: "/praestationer", label: "Præstationer", Icon: TrophyIcon, also: ["/certifikater"] },
  ...(COMMUNITY_ENABLED ? [{ href: "/community", label: "Community", Icon: UsersThreeIcon, also: ["/beskeder"] }] : []),
];
const MORE: Item[] = [
  ...(LEADERBOARD_ENABLED ? [{ href: "/leaderboard", label: "Leaderboard", Icon: RankingIcon }] : []),
];
const ACCOUNT: Item[] = [
  { href: "/konto", label: "Indstillinger", Icon: GearSixIcon, also: ["/profil", "/hold", "/virksomhed"] },
  { href: "/hjaelp", label: "Hjælp", Icon: QuestionIcon },
];

// Latest notifications (example content until there is a notifications backend).
const NOTES = [
  { t: "Sofia: Din næste lektion venter. Lektion 4 i Byg en app med Claude.", when: "For 10 minutter siden", href: "/forloeb/byg-en-app/4", nyt: true },
  { t: "Fra din leder: Gennemfør lektion 4 inden fredag.", when: "I dag kl. 08.30", href: "/forloeb/byg-en-app/4", nyt: true },
  { t: "Nyt badge låst op: Øvelsesmester.", when: "I går", href: "/praestationer", nyt: true },
  { t: "Ny skabelon i Playbook: Svar på en klage.", when: "I går", href: "/playbook?p=klage", nyt: false },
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
  return <div ref={ref} data-tour={tour} className={`absolute top-[calc(100%+10px)] z-50 min-w-[220px] rounded-[14px] border border-[#e6e6e9] bg-pf-white p-1.5 shadow-[0_18px_40px_-16px_rgba(20,20,22,.25)] ${className}`}>{children}</div>;
}

function MenuLink({ i, onClick }: { i: Item; onClick: () => void }) {
  return <Link href={i.href} onClick={onClick} className="flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium text-[#141416]/85 hover:bg-[#141416]/[0.05] hover:text-[#141416]"><i.Icon size={18} />{i.label}</Link>;
}

export interface TopNavUser { name: string; photo: string | null; initials: string; role: string; isCompanyAdmin: boolean }

export function TopNav({ user, streak, week, logo, preview, invite }: { user: TopNavUser | null; streak: number; week: boolean[]; logo: ReactNode; preview: boolean; invite: ReactNode }) {
  const path = usePathname();
  const [more, setMore] = useState(false);
  const [me, setMe] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false); // search open: Spørg Miwa and the streak step aside
  const [days, setDays] = useState(false);
  const [bell, setBell] = useState(false);
  const [unread, setUnread] = useState(NOTES.filter((n) => n.nyt).length); // streak hovered: the week opens in the bar and Spørg Miwa steps aside
  const moreActive = MORE.some((i) => hit(path, i));
  // The guided tour opens the profile menu to show what is inside it.
  useEffect(() => { const f = (e: Event) => setMe((e as CustomEvent<boolean>).detail); window.addEventListener("mf-tour-menu", f); return () => window.removeEventListener("mf-tour-menu", f); }, []);
  // The tour shows the top bar in action: the week under the streak, the search field and the notifications.
  useEffect(() => {
    const f = (e: Event) => { const d = (e as CustomEvent<{ days?: boolean; search?: boolean; bell?: boolean }>).detail; setDays(Boolean(d.days)); setSearch(Boolean(d.search)); setBell(Boolean(d.bell)); };
    window.addEventListener("mf-tour-ui", f);
    return () => window.removeEventListener("mf-tour-ui", f);
  }, []);
  // Active item (Marco 2026-12-02): no orange pill; the icon glows orange and the label turns dark.
  const pill = (on: boolean) => `inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-[14.5px] font-semibold transition ${on ? "text-[#141416]" : "text-[#141416]/65 hover:bg-[#141416]/[0.05] hover:text-[#141416]"}`;

  return (
    <header className="app-top sticky top-0 z-40 flex h-[72px] shrink-0 items-center gap-2 px-4 border-b border-[#ececef] bg-pf-white text-[#141416] lg:px-6">
      <button type="button" onClick={() => setMobile(true)} aria-label="Åbn menu" className="grid size-10 place-items-center rounded-full hover:bg-[#141416]/[0.06] lg:hidden"><ListIcon size={22} /></button>
      <Link href="/hjem" aria-label="Mindforward, til dashboard" className="mr-2 shrink-0">{logo}</Link>
      <span aria-hidden className="mx-3 hidden h-7 w-px bg-[#141416]/15 lg:block" />

      {/* Main items */}
      <nav aria-label="Hovedmenu" className="hidden min-w-0 items-center gap-1 lg:flex">
        {MAIN.map((i) => { const on = hit(path, i); return <Link key={i.href} href={i.href} data-tour={i.href} aria-current={on ? "page" : undefined} className={pill(on)}><i.Icon size={20} weight={on ? "fill" : "regular"} className={on ? "text-[#FF7A2F] drop-shadow-[0_0_8px_rgba(255,122,47,.85)]" : ""} />{i.label}</Link>; })}
        {MORE.length > 0 && <div className="relative">
          <button type="button" data-tour="mere" onClick={() => setMore((o) => !o)} aria-expanded={more} className={pill(moreActive)} style={moreActive ? { background: ORANGE } : undefined}>Mere<CaretDownIcon size={13} weight="bold" /></button>
          <Menu open={more} onClose={() => setMore(false)} className="left-0">{MORE.map((i) => <MenuLink key={i.href} i={i} onClick={() => setMore(false)} />)}</Menu>
        </div>}
      </nav>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-1">
        <div className={days || search ? "hidden" : "contents"}><MiwaButton /></div>
        {/* Streak (Marco 2026-12-02): hover shows all 7 days right here in the bar; Spørg Miwa hides meanwhile. */}
        {!search && <Link href="/praestationer" data-tour="streak" onMouseEnter={() => setDays(true)} onMouseLeave={() => setDays(false)} onFocus={() => setDays(true)} onBlur={() => setDays(false)} className={`mr-1 hidden h-10 items-center gap-1.5 rounded-full px-3 text-[14.5px] font-semibold transition sm:inline-flex ${days ? "bg-[#141416]/[0.05]" : "hover:bg-[#141416]/[0.05]"}`} title="Dage i træk">
          <FireIcon size={20} weight="fill" className="text-[#FF7A2F]" />{streak} {streak === 1 ? "dag" : "dage"}
          {days && (
            <span className="ml-2 flex items-center gap-2.5 border-l border-[#e6e6e9] pl-3" aria-label="Ugen">
              {["M", "T", "O", "T", "F", "L", "S"].map((d, k) => (
                <span key={k} className="flex flex-col items-center leading-none">
                  <FireIcon size={16} weight="fill" className={week[k] ? "text-[#FF7A2F] drop-shadow-[0_0_6px_rgba(255,122,47,.7)]" : "text-[#141416]/20"} />
                  <span className={`mt-0.5 text-[10px] ${week[k] ? "text-[#141416]" : "text-[#141416]/45"}`}>{d}</span>
                </span>
              ))}
            </span>
          )}
        </Link>}
        <TopSearch open={search} onOpen={() => setSearch(true)} onClose={() => setSearch(false)} />
        {/* Notifications (Marco 2026-12-02): the bell drops down the latest ones right under it. Example content. */}
        <div className="relative">
          <button type="button" data-tour="notif" onClick={() => { setBell((o) => !o); setUnread(0); }} aria-expanded={bell} aria-label={unread ? `Notifikationer, ${unread} nye` : "Notifikationer"} className={`relative grid size-10 place-items-center rounded-full ${bell ? "bg-[#141416]/[0.06]" : "hover:bg-[#141416]/[0.06]"}`}>
            <BellIcon size={21} />{unread > 0 && <span className="absolute right-2 top-2 size-2.5 rounded-full ring-2 ring-pf-white" style={{ background: ORANGE }} />}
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
            <button type="button" data-tour="profil" onClick={() => setMe((o) => !o)} aria-expanded={me} aria-label="Din profil" className="flex items-center gap-1.5 rounded-full p-0.5 pr-1.5 hover:bg-[#141416]/[0.06]">
              {user.photo ? <img src={user.photo} alt="" className="size-9 rounded-full object-cover ring-2 ring-[#e6e6e9]" /> : <span className="grid size-9 place-items-center rounded-full bg-[#141416]/[0.08] text-[12px] font-semibold">{user.initials}</span>}
              <CaretDownIcon size={13} weight="bold" className="text-[#141416]/80" />
            </button>
            <Menu open={me} onClose={() => setMe(false)} tour="profil-menu" className="right-0 w-[260px]">
              <div className="px-3 pb-2 pt-1.5 leading-tight"><b className="block truncate text-[14px]">{user.name}</b><span className="text-[12px] text-[#141416]/55">{user.role}</span></div>
              <div className="my-1 h-px bg-[#141416]/[0.06]" />
              {ACCOUNT.map((i) => <MenuLink key={i.href} i={i} onClick={() => setMe(false)} />)}
              <div className="px-1.5 py-1">{invite}</div>
              {preview && (
                <>
                  <div className="my-1 h-px bg-[#141416]/[0.06]" />
                  <p className="px-3 pb-1 pt-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#141416]/45">Skift profil (preview)</p>
                  <div className="mx-1.5 mb-1 flex rounded-full bg-[#141416]/[0.05] p-1">
                    {([["medarbejder", "Medarbejder", !user.isCompanyAdmin], ["admin", "Admin", user.isCompanyAdmin]] as const).map(([k, t, on]) => (
                      <a key={k} href={`/api/dev/rolle?til=${k}`} className={`flex h-8 flex-1 items-center justify-center rounded-full text-[13px] font-semibold ${on ? "text-pf-white" : "text-[#141416]/70 hover:text-[#141416]"}`} style={on ? { background: ORANGE } : undefined}>{t}</a>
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
            {[...MAIN, ...MORE, ...ACCOUNT].map((i) => { const on = hit(path, i); return <Link key={i.href} href={i.href} onClick={() => setMobile(false)} className={`flex h-12 items-center gap-3 rounded-[12px] px-4 text-[15px] font-semibold ${on ? "text-pf-white" : "text-[#141416]/85"}`} style={on ? { background: ORANGE } : undefined}><i.Icon size={20} />{i.label}</Link>; })}
          </nav>
        </div>
      )}
    </header>
  );
}
