import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRightIcon, CheckIcon, ClockIcon, LockSimpleIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { format } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getT } from "@/server/i18n/locale";

// First-login information for B2B employees (docs/10 § 1.6): what the admin can see, cannot see, retention, links.
// Platform look (Marco 2026-12-11).

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/konto/data-info");
  const t = (await getT()).orgAdmin.firstLogin;
  const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.membership.organizationId }, select: { name: true, type: true } });
  // A personal account has no administrator (FEJLLISTE 45): Mine data says that nobody else can see their data.
  if (org.type === "PERSONAL") redirect("/konto/data");
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.title}</h1>
        <p className="mt-1 max-w-[70ch] text-[14px] text-heading/65">{format(t.intro, { organization: org.name })}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className={`${CARD} p-5`} data-testid="admin-can-see">
          <h2 className="text-[16px] font-bold">{t.canSeeTitle}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {t.canSee.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[14px]"><CheckIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-[#2f9b67]" />{line}</li>
            ))}
          </ul>
        </section>
        <section className={`${CARD} p-5`} data-testid="admin-cannot-see">
          <h2 className="text-[16px] font-bold">{t.cannotSeeTitle}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {t.cannotSee.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[14px]"><LockSimpleIcon size={16} className="mt-0.5 shrink-0 text-heading/45" />{line}</li>
            ))}
          </ul>
        </section>
      </div>
      <section className={`${CARD} p-5`}>
        <h2 className="text-[16px] font-bold">{t.retentionTitle}</h2>
        <p className="mt-3 flex items-start gap-2.5 text-[14px]"><ClockIcon size={16} className="mt-0.5 shrink-0 text-heading/45" />{t.retention}</p>
        <p className="mt-2 flex items-start gap-2.5 text-[14px]"><ShieldCheckIcon size={16} className="mt-0.5 shrink-0 text-heading/45" />{t.learning}</p>
        <p className="mt-3 border-t border-[#141416]/[0.06] pt-3 text-[13px] text-heading/60">
          {t.privacyLinks} <Link href="/privatliv" className="font-semibold text-heading underline underline-offset-2">{t.privacyLink}</Link>
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link href="/konto/data" className="text-[13.5px] font-semibold hover:underline">{t.myData}</Link>
          {/* Plain POST (full navigation) so the client router never replays the pre-acknowledgement /konto redirect. */}
          <form method="post" action="/api/me/data-info">
            <button type="submit" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: ORANGE }}>
              {t.continue}
              <ArrowRightIcon size={14} weight="bold" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function DataInfoPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
