import { cache, Suspense, type ReactNode } from "react";
import { InviteButton } from "@/components/platform/shell/InviteButton";
import { SideNav, TopNav } from "@/components/platform/shell/TopNav";
import { Tour } from "@/components/platform/tour/Tour";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { demoStreak } from "@/components/platform/demo-data";
import { MindforwardLogo } from "@/components/platform/logo";
import { avatarUrl, MARCO_PHOTO } from "@/lib/avatar";
import { getMessages } from "@/lib/i18n";
import { minStilling } from "@/lib/profil/stilling";
import { getAuthContext } from "@/server/auth/authz";
import { db } from "@/server/db";
import { activityStreak } from "@/server/platform/views";
import { getXpSummary } from "@/server/gamification/collection";

// Signed-in app frame (Marco 2026-12-06): on desktop a sidebar with the logo and menu (SideNav), and a top bar with search,
// Miwa, streak, notifications and profile (TopNav); the page sits below the top bar. Menu items live in TopNav.tsx.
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
  const membership = orgId
    ? await db()
        .membership.findFirst({
          where: { userId: ctx.user.id, organizationId: orgId, deactivatedAt: null },
          select: { role: true, organization: { select: { name: true, type: true } } },
        })
        .catch(() => null)
    : null;
  const isCompanyAdmin = membership?.organization.type === "BUSINESS" && (membership.role === "OWNER" || membership.role === "ADMIN");
  const t = getMessages();
  return {
    // Marco's preview login shows his own name and photo (src/lib/avatar.ts).
    name: avatarUrl(ctx.user) === MARCO_PHOTO ? "Marco Nielsen" : ctx.user.name?.trim() || ctx.user.email,
    photo: avatarUrl(ctx.user),
    initials: initials(ctx.user.name, ctx.user.email),
    // Job title first, then the access level in the platform's three roles (owners have admin rights): Direktør · Admin.
    role: `${minStilling()} · ${membership ? (membership.role === "LEARNER" ? "Medarbejder" : "Admin") : t.platform.shell.privateRole}`,
    isCompanyAdmin,
  };
});

// Streak for the top bar: the real one, otherwise the shared example (same as Dashboard and Præstationer).
async function frameStreak(): Promise<{ streak: number; week: boolean[] }> {
  const ctx = await getAuthContext().catch(() => null);
  const orgId = ctx?.session.activeOrganizationId;
  if (!ctx || !orgId) return demoStreak;
  const r = await activityStreak(db(), { userId: ctx.user.id, organizationId: orgId }).catch(() => null);
  return r?.streak ? r : demoStreak;
}

async function Top() {
  const [user, { streak, week }] = await Promise.all([frameUser(), frameStreak()]);
  const preview = process.env.PREVIEW_AUTO_LOGIN === "1" && process.env.VERCEL_ENV !== "production";
  // First-login tour by Sofia and Miwa; in the frame so it can walk across pages.
  const first = user?.name.split(/\s+/)[0] ?? "";
  const next = LAB_KURSER.find((k) => k.done > 0 && k.done < k.total) ?? LAB_KURSER[0];
  return (
    <>
    <Tour name={first} nextHref={next.href} />
    <TopNav
      user={user && { name: user.name, photo: user.photo, initials: user.initials, role: user.role, isCompanyAdmin: user.isCompanyAdmin }}
      streak={streak}
      week={week}
      preview={preview}
      logo={<MindforwardLogo size={26} className="text-[#FF7A2F]!" />}
      invite={<InviteButton isCompanyAdmin={Boolean(user?.isCompanyAdmin)} />}
    />
    </>
  );
}

/** Sidebar with the learner's real level for the card at the bottom (XP from gamification v1). */
async function Side() {
  const ctx = await getAuthContext().catch(() => null);
  const xp = ctx ? await getXpSummary(db(), ctx.user.id).catch(() => null) : null;
  return <SideNav logo={<MindforwardLogo size={34} className="text-pf-white!" />} level={xp ?? undefined} />;
}

/** The whole signed-in frame (Marco 2026-12-06: sidebar + top bar). `data-pf-main` is the page area. */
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
      {/* SideNav reads the path (usePathname), so it needs its own Suspense boundary on dynamic routes. */}
      <Suspense fallback={<aside className="app-side sticky top-0 hidden h-svh w-60 shrink-0 lg:block" />}>
        <Side />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense fallback={<div className="h-[72px] shrink-0 bg-pf-white" />}>
          <Top />
        </Suspense>
        <div id="indhold" data-pf-main className="app-panel min-w-0 flex-1 px-4 lg:px-8">
          <div data-pf-page className="pt-2 pb-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
