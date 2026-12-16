import { cookies } from "next/headers";
import { cache, Suspense, type ReactNode } from "react";
import { InviteButton } from "@/components/platform/shell/InviteButton";
import { SideNav, TopNav } from "@/components/platform/shell/TopNav";
import { Tour } from "@/components/platform/tour/Tour";
import { MindforwardLogo } from "@/components/platform/logo";
import { avatarUrl, MARCO_PHOTO } from "@/lib/avatar";

import { findStilling, stillingName } from "@/lib/stillinger";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { getXpSummary } from "@/server/gamification/collection";
import { FremdriftSync } from "@/components/platform/kurser/kursus-fremdrift";
import { listFremdrift } from "@/server/kurser/fremdrift";
import { chosenTool, TOOL_NAME } from "@/server/kurser/catalog";
import { firstLessonHref, SEEN_COLUMN, tourKind } from "@/lib/tour";
import { getLocale, getT } from "@/server/i18n/locale";

// Signed-in app frame (Marco 2026-12-06): on desktop a sidebar with the logo and menu (SideNav), and a top bar with search,
// Sofia's chat, notifications and profile (TopNav); the page sits below the top bar. Menu items live in TopNav.tsx.
// Phones: no sidebar; the top bar has the logo and the menu opens as a full-screen drawer.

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
  // Independent reads in one round trip (speed, 2026-12-16): membership, the job title and the language.
  const [membership, profile, t, locale] = await Promise.all([
    orgId ? frameMembership(ctx.user.id, orgId) : null,
    // The job title the person chose in the onboarding (Dit job); none chosen → no title, never a made-up "Direktør".
    orgId
      ? db().onboardingProfile.findUnique({ where: { organizationId_userId: { organizationId: orgId, userId: ctx.user.id } }, select: { stillingSlug: true } }).catch(() => null)
      : null,
    getT(),
    getLocale(),
  ]);
  const isCompanyAdmin = membership?.organization.type === "BUSINESS" && (membership.role === "OWNER" || membership.role === "ADMIN");
  const stilling = findStilling(profile?.stillingSlug);
  const access = !membership || membership.organization.type !== "BUSINESS" ? t.app.topNav.rolePrivate : membership.role === "LEARNER" ? t.app.topNav.roleEmployee : t.app.topNav.roleAdmin;
  return {
    // Marco's preview login shows his own name and photo (src/lib/avatar.ts).
    name: avatarUrl(ctx.user) === MARCO_PHOTO ? "Marco Nielsen" : ctx.user.name?.trim() || ctx.user.email,
    photo: avatarUrl(ctx.user),
    initials: initials(ctx.user.name, ctx.user.email),
    // Job title first, then the access level in the platform's three roles (owners have admin rights): e.g. Projektleder · Admin.
    role: stilling ? `${stillingName(stilling.name, locale)} · ${access}` : access,
    // For greetings: the person's first name, never the email address.
    firstName: (ctx.user.name ?? "").trim().split(/\s+/)[0] ?? "",
    isCompanyAdmin,
    isPersonal: membership?.organization.type !== "BUSINESS",
    tourKind: tourKind(membership?.organization.type, membership?.role),
  };
});

/** The membership with the organization's type, once per request (the top bar and the sidebar both need it). */
const frameMembership = cache((userId: string, orgId: string) =>
  db()
    .membership.findFirst({
      where: { userId, organizationId: orgId, deactivatedAt: null },
      select: { role: true, organization: { select: { name: true, type: true } } },
    })
    .catch(() => null),
);

async function Top() {
  const preview = process.env.PREVIEW_AUTO_LOGIN === "1" && process.env.VERCEL_ENV !== "production";
  // Sofia's guided tour (Marco 2026-12-16): one tour for employees and one for company owners/admins, 14 steps each. In
  // the frame so it can walk across pages; "seen" is stored per user, so it starts by itself only once.
  const ctx = await getAuthContext().catch(() => null);
  const orgId = ctx?.session.activeOrganizationId;
  const owner = ctx && orgId ? { userId: ctx.user.id, organizationId: orgId } : null;
  // Everything the top bar needs is independent, so it is read in one round trip (speed, 2026-12-16).
  const [user, tool, seenRow, fremdrift, t, store] = await Promise.all([
    frameUser(),
    owner ? chosenTool(db(), owner).catch(() => null) : null,
    ctx ? db().learnerPreference.findUnique({ where: { userId: ctx.user.id }, select: { tourEmployeeSeenAt: true, tourAdminSeenAt: true } }).catch(() => undefined) : undefined,
    owner ? listFremdrift(db(), owner).catch(() => null) : null,
    getT(),
    cookies(),
  ]);
  const kind = user?.tourKind ?? "employee";
  // Could not read it: count it as seen rather than starting the tour on every page load.
  const seen = seenRow === undefined || Boolean(seenRow?.[SEEN_COLUMN[kind]]);
  return (
    <>
    {ctx && fremdrift && <FremdriftSync userId={`${ctx.user.id}:${orgId}`} ids={fremdrift} />}
    {ctx && <Tour kind={kind} seen={seen} name={user?.firstName ?? ""} tool={tool ? TOOL_NAME[tool] : null} lessonHref={firstLessonHref(tool)} personal={Boolean(user?.isPersonal)} />}
    <TopNav
      user={user && { name: user.name, photo: user.photo, initials: user.initials, role: user.role, isCompanyAdmin: user.isCompanyAdmin, isPersonal: user.isPersonal }}
      preview={preview}
      logo={<MindforwardLogo size={26} className="text-[#FF7A2F]!" />}
      // In the white profile menu the invite needs the menu's own look (it was white text on white).
      invite={<InviteButton isCompanyAdmin={Boolean(user?.isCompanyAdmin)} trigger={{ label: t.app.invite.title, className: "flex h-10 w-full items-center gap-2 rounded-[10px] px-3 text-left text-[13.5px] font-medium text-[#141416]/85 transition hover:bg-[#141416]/[0.05] max-lg:min-h-11" }} />}
      initialSlim={store.get("mf-slim")?.value === "1"}
      initialDark={store.get("mf-theme")?.value === "dark"}
    />
    </>
  );
}

/** The folded sidebar is a cookie (Marco 2026-12-09), so the server draws the same width as the browser. */
async function slimFromCookie() {
  return (await cookies()).get("mf-slim")?.value === "1";
}

/** Sidebar with the learner's real level for the card at the bottom (XP from gamification v1). No XP in B2B (00 § 10k):
 *  the card only shows in personal accounts, never in a company. */
async function Side() {
  const ctx = await getAuthContext().catch(() => null);
  const orgId = ctx?.session.activeOrganizationId;
  const [membership, slim] = await Promise.all([ctx && orgId ? frameMembership(ctx.user.id, orgId) : null, slimFromCookie()]);
  const business = membership?.organization.type === "BUSINESS";
  const admin = business && (membership.role === "OWNER" || membership.role === "ADMIN");
  const xp = ctx && !business ? await getXpSummary(db(), ctx.user.id).catch(() => null) : null;
  return <SideNav logo={<MindforwardLogo size={34} className="text-pf-white!" />} level={xp ?? undefined} admin={admin} initialSlim={slim} />;
}

/** "Skip to content" in the viewer's language. Its own Suspense boundary: the language can depend on the signed-in
 *  user, and the frame itself must not wait for it (FEJLLISTE 75: "uncached data during prerendering or a navigation"). */
async function SkipLink() {
  const t = await getT();
  return (
    <a
      href="#indhold"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-pf-white focus:px-3 focus:py-2"
    >
      {t.shell.skipToContent}
    </a>
  );
}

/** The whole signed-in frame (Marco 2026-12-06: sidebar + top bar). `data-pf-main` is the page area. */
export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app flex min-h-svh flex-1">
      <Suspense fallback={null}>
        <SkipLink />
      </Suspense>
      {/* SideNav reads the path (usePathname), so it needs its own Suspense boundary on dynamic routes. */}
      {/* The placeholder has the sidebar's width; <html data-slim> (set before paint) makes it narrow when folded. */}
      <Suspense fallback={<aside className="app-side sticky top-0 hidden h-svh w-60 shrink-0 lg:block" />}>
        <Side />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense fallback={<div className="h-[72px] shrink-0 bg-pf-white" />}>
          <Top />
        </Suspense>
        <div id="indhold" data-pf-main className="app-panel min-w-0 flex-1 px-4 lg:px-8">
          <div data-pf-page data-tour="side-indhold" className="pt-2 pb-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
