import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { saveJob } from "@/app/(onboarding)/kom-i-gang/actions";
import { JobForm } from "@/components/onboarding/forms";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { getT } from "@/server/i18n/locale";

// Skift job (Marco 2026-12-12): branche and stilling from Indstillinger › Læringspræferencer, in the platform look.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/konto/job");
  const p = await db().onboardingProfile.findUnique({
    where: { organizationId_userId: { userId: ctx.user.id, organizationId: ctx.membership.organizationId } },
    select: { brancheSlug: true, stillingSlug: true },
  });
  const pg = (await getT()).pages;
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
      <Link href="/konto?fane=laering" className="inline-flex w-fit items-center gap-1.5 text-[13.5px] font-semibold text-heading/70 hover:text-heading">
        <ArrowLeftIcon size={14} weight="bold" />
        {pg.common.backToSettings}
      </Link>
      <div>
        <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{pg.jobPage.title}</h1>
        <p className="mt-1 max-w-[60ch] text-[14px] text-heading/65">{pg.jobPage.lead}</p>
      </div>
      <section className="max-w-[720px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-5">
        <JobForm initial={{ branche: p?.brancheSlug ?? "", stilling: p?.stillingSlug ?? "" }} action={saveJob} fra="indstillinger" submitLabel={pg.common.save} />
      </section>
    </div>
  );
}

export default function JobPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
