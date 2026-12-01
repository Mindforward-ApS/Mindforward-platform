import { InviteButton } from "@/components/platform/shell/InviteButton";
import Link from "next/link";
import { cache, Suspense, type ReactNode } from "react";
import { BellRingingIcon, ChatsCircleIcon, SparkleIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { MindforwardLogo } from "@/components/platform/logo";
import { MobileNav } from "@/components/platform/shell/mobile-nav";
import { SlimToggle } from "@/components/platform/shell/SlimToggle";
import { NavList, PromoCard, StaticNavList, type NavItem } from "@/components/platform/shell/sidebar-nav";
import { avatarUrl, MARCO_PHOTO } from "@/lib/avatar";
import { getMessages } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";

// Signed-in app frame = the approved platform shell (mindforward-platform :3500, Marco Nov 2026): a sticky,
// full-height brown sidebar flush left with rounded right corners, and the page to its right under a white top bar
// card. Phones: the top bar gets a menu button and the sidebar opens as a drawer.
// The menu items and their routes are in navItems() below.

function initials(name: string | null | undefined, email: string) {
  const source = name?.trim() || email.split("@")[0] || "";
  const parts = source.split(/[\s._-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

/** Who is signed in, once per request (sidebar, drawer and top bar all read it). */
const frameUser = cache(async () => {
  const ctx = await getAuthContext().catch(() => null);
  if (!ctx) return null;
  const orgId = ctx.session.activeOrganizationId;
  const membership = orgId
    ? await db()
        .membership.findFirst({
          where: { userId: ctx.user.id, organizationId: orgId, deactivatedAt: null },
          select: { role: true, organization: { select: { name: true, type: true } }, user: { select: { platformRole: true } } },
        })
        .catch(() => null)
    : null;
  const isCompanyAdmin = membership?.organization.type === "BUSINESS" && (membership.role === "OWNER" || membership.role === "ADMIN");
  const isOwnerAdmin = membership?.user.platformRole === "GREB_ADMIN";
  const t = getMessages();
  return {
    // Marco's preview login shows his own name and photo (src/lib/avatar.ts).
    name: avatarUrl(ctx.user) === MARCO_PHOTO ? "Marco Nielsen" : ctx.user.name?.trim() || ctx.user.email,
    photo: avatarUrl(ctx.user),
    initials: initials(ctx.user.name, ctx.user.email),
    role: membership ? t.orgAdmin.roles[membership.role] : t.platform.shell.privateRole,
    isCompanyAdmin,
    isOwnerAdmin,
  };
});

function navItems(isCompanyAdmin: boolean, isOwnerAdmin = false): NavItem[] {
  const n = getMessages().platform.nav;
  // Menu text and groups from the approved preview (Marco 2026-11-29). Udforsk = the module catalogue; Leaderboard,
  // Community and Spørg Miwa have no page yet and show "Kommer snart". Company admins keep Mit hold and Virksomhed.
  return [
    { href: "/hjem", label: n.home, icon: "home" },
    { href: "/udforsk", label: n.explore, icon: "explore" },
    { href: "/leaderboard", label: n.leaderboard, icon: "leaderboard" },
    { href: "/forloeb", label: n.courses, icon: "courses", also: ["/plan"], divider: true },
    { href: "/sandkasse", label: n.sandbox, icon: "sandbox" },
    { href: "/praestationer", label: n.achievements, icon: "achievements", also: ["/certifikater"] },
    { href: "/community", label: n.community, icon: "community" },
    { href: "/miwa", label: n.miwa, icon: "miwa" },
    ...(isCompanyAdmin
      ? ([
          { href: "/hold", label: n.team, icon: "team" },
          { href: "/virksomhed", label: n.company, icon: "company" },
        ] satisfies NavItem[])
      : []),
    ...(isOwnerAdmin ? ([{ href: "/admin", label: "Ejer-admin", icon: "settings" }] satisfies NavItem[]) : []),
    { href: "/konto", label: n.settings, icon: "settings", also: ["/profil"], divider: true },
    { href: "/hjaelp", label: n.help, icon: "help" },
  ];
}

async function UserNav() {
  const user = await frameUser();
  return <NavList items={navItems(Boolean(user?.isCompanyAdmin), Boolean(user?.isOwnerAdmin))} label={getMessages().shell.mainNav} />;
}

async function InviteSlot() {
  const user = await frameUser();
  return <InviteButton isCompanyAdmin={Boolean(user?.isCompanyAdmin)} />;
}

function Promo() {
  const p = getMessages().platform.promo;
  return <PromoCard title={p.title} body={p.body} cta={p.cta} href="/praestationer" />;
}

function Brand() {
  const t = getMessages();
  return (
    <div className="px-2 pt-3 pb-6">
      <Link href="/hjem" aria-label={t.logoLabel} className="inline-block rounded-md">
        <MindforwardLogo size={26} />
      </Link>
    </div>
  );
}

async function UserMobileNav() {
  const user = await frameUser();
  const t = getMessages();
  return (
    <MobileNav
      items={navItems(Boolean(user?.isCompanyAdmin), Boolean(user?.isOwnerAdmin))}
      logo={<MindforwardLogo size={24} />}
      promo={<Promo />}
      labels={{ open: t.shell.openMenu, close: t.shell.closeMenu, nav: t.shell.mainNav }}
    />
  );
}

// Preview only: switch the demo user between the learner view and company/owner admin (Marco 2026-12-01).
async function RoleSwitch() {
  if (process.env.PREVIEW_AUTO_LOGIN !== "1" || process.env.VERCEL_ENV === "production") return null;
  const user = await frameUser();
  if (!user) return null;
  const admin = user.isCompanyAdmin;
  const seg = (on: boolean) => `flex h-9 items-center rounded-full px-3.5 text-[13px] font-semibold transition ${on ? "text-pf-white" : "text-heading/70 hover:text-heading"}`;
  const fill = { background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" };
  return (
    <nav aria-label="Skift profil" className="flex items-center rounded-full bg-pf-white p-1 shadow-[0_1px_2px_rgba(32,22,19,.08)]">
      <a href="/api/dev/rolle?til=medarbejder" aria-current={admin ? undefined : "true"} className={seg(!admin)} style={admin ? undefined : fill}>Medarbejder</a>
      <a href="/api/dev/rolle?til=admin" aria-current={admin ? "true" : undefined} className={seg(admin)} style={admin ? fill : undefined}>Admin</a>
    </nav>
  );
}

async function UserChip() {
  const user = await frameUser();
  if (!user) return null;
  return (
    // Initials, not a face: no invented people.
    <Link href="/konto" className="flex items-center gap-2.5">
      {user.photo ? <span className="grid h-11 w-11 place-items-center rounded-full p-[2px]" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}><img src={user.photo} alt="" className="size-full rounded-full border-2 border-[var(--pf-f7f2ee)] object-cover" /></span> : <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ink)] text-[0.75rem] font-semibold text-pf-white">{user.initials}</span>}
      <span className="hidden leading-tight sm:block">
        <span className="block max-w-[14rem] truncate text-[0.8125rem] font-semibold text-heading">{user.name}</span>
        <span className="block text-[0.6875rem] text-pf-muted">{user.role}</span>
      </span>
    </Link>
  );
}

function TopBar() {
  const t = getMessages();
  const p = t.platform.shell;
  return (
    // No card behind the top bar (Marco 2026-11-30): the search field sits straight on the page background.
    <div className="-mt-1 flex items-center gap-3 py-0.5">
      <Suspense fallback={<span className="size-9 lg:hidden" />}>
        <UserMobileNav />
      </Suspense>
      {/* Search goes to the help center (the only searchable content today). */}
      <SlimToggle />
      <form action="/hjaelp" role="search" className="-ml-1 flex h-11 w-full max-w-[608px] items-center gap-2.5 rounded-[12px] bg-pf-white px-4 text-[0.875rem] shadow-[0_1px_2px_rgba(32,22,19,.05)]">
        <label htmlFor="topbar-search" className="sr-only">
          {t.shell.searchLabel}
        </label>
        <MagnifyingGlassIcon size={20} className="shrink-0 text-pf-muted" />
        <input id="topbar-search" name="q" type="search" placeholder={p.searchPlaceholder} className="w-full bg-transparent text-heading outline-none placeholder:text-pf-muted" />
      </form>
      {/* Right side of the top bar (Marco 2026-11-30, option 3): notifications, messages and you. Hidden on the
          dashboard, where the profile panel already has them. */}
      {/* Preview role switch stays visible on the dashboard too (the icons beside it are hidden there). */}
      <div data-role-switch className="ml-auto">
        <Suspense fallback={null}>
          <RoleSwitch />
        </Suspense>
      </div>
      <div data-topbar-icons className="flex items-center gap-3">
        <Link href="/beskeder" aria-label={p.notifications} className="relative grid size-11 place-items-center rounded-full bg-pf-white text-[#201613] shadow-[0_6px_14px_-6px_rgba(32,22,19,.3),0_0_0_1px_rgba(32,22,19,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_-8px_rgba(32,22,19,.35),0_0_0_1px_rgba(32,22,19,.1)]">
          <BellRingingIcon size={22} weight="duotone" />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full ring-2 ring-pf-white" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }} />
        </Link>
        <Link href="/beskeder" aria-label="Beskeder" className="grid size-11 place-items-center rounded-full bg-pf-white text-[#201613] shadow-[0_6px_14px_-6px_rgba(32,22,19,.3),0_0_0_1px_rgba(32,22,19,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_-8px_rgba(32,22,19,.35),0_0_0_1px_rgba(32,22,19,.1)]">
          <ChatsCircleIcon size={22} weight="duotone" />
        </Link>
        <Link href="/miwa" aria-label="Spørg Miwa" className="grid size-11 place-items-center rounded-full bg-pf-white text-[#201613] shadow-[0_6px_14px_-6px_rgba(32,22,19,.3),0_0_0_1px_rgba(32,22,19,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_-8px_rgba(32,22,19,.35),0_0_0_1px_rgba(32,22,19,.1)]">
          <SparkleIcon size={22} weight="duotone" />
        </Link>
        <Suspense fallback={<span className="h-9 w-9 rounded-full bg-[var(--hover-fill)]" />}>
          <UserChip />
        </Suspense>
      </div>
    </div>
  );
}

/** The whole signed-in frame. `data-pf-main` is the page area pages size themselves against. */
export function AppFrame({ children }: { children: ReactNode }) {
  const t = getMessages();
  return (
    <div className="app flex min-h-svh flex-1">
      <a
        href="#indhold"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-pf-white focus:px-3 focus:py-2"
      >
        {t.shell.skipToContent}
      </a>
      <aside className="app-side sticky top-0 z-40 hidden h-svh w-60 shrink-0 flex-col overflow-y-auto rounded-none p-3 pt-6 lg:flex">
        <Brand />
        <Suspense fallback={<StaticNavList items={navItems(false)} label={t.shell.mainNav} />}>
          <UserNav />
        </Suspense>
        <div className="mt-auto pb-6 pt-4">
          <Promo />
          {/* Invite a colleague or friend (Marco 2026-11-30): a dialog; admins can invite colleagues from it. */}
          <Suspense fallback={<InviteButton isCompanyAdmin={false} />}>
            <InviteSlot />
          </Suspense>
        </div>
      </aside>
      <div id="indhold" data-pf-main className="app-panel min-w-0 flex-1 px-4 py-3 lg:px-3 lg:pr-3">
        <TopBar />
        <div data-pf-page className="pt-3 pb-6">
          {children}
        </div>
      </div>
    </div>
  );
}
