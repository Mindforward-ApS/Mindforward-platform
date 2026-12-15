import Link from "next/link";
import { Suspense } from "react";
import { ArrowRightIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { PF_BTN, PF_BTN_WHITE, PF_CARD, PF_ORANGE, ProfileShell } from "@/components/profile/profile-shell";
import { SubmitButton } from "@/components/ui/submit-button";
import { getMessages } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getWorkProfile } from "@/server/connectors/service";
import { db } from "@/server/db";
import { lookupCvr } from "../actions";
import { getT } from "@/server/i18n/locale";

// Step 1 of the work profile (platform look, Marco 2026-12-11): CVR → company + industry ("Er det jer?"), or pick the
// industry by hand. One calm card.

type ErrorKey = keyof ReturnType<typeof getMessages>["profile"]["company"]["errors"];

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; cvr?: string; bekraeft?: string }> }) {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/profil/virksomhed");
  const sp = await searchParams;
  const t = (await getT()).profile;
  const profile = sp.bekraeft ? await getWorkProfile(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }) : null;
  const found = profile?.industry && profile.companyName && profile.cvr ? { name: profile.companyName, cvr: profile.cvr, industry: profile.industry.name } : null;
  const error = sp.fejl && Object.hasOwn(t.company.errors, sp.fejl) ? t.company.errors[sp.fejl as ErrorKey] : undefined;
  const cvr = (sp.cvr ?? "").slice(0, 12);

  return (
    <ProfileShell step={1} eyebrow={t.company.eyebrow} title={found ? t.company.confirmTitle : t.company.title} lead={found ? undefined : t.company.lead}>
      <section className={`${PF_CARD} w-full max-w-[560px] p-[clamp(16px,3vh,28px)]`}>
        {found ? (
          <div className="flex flex-col gap-4" data-testid="profile-confirm">
            <div>
              <b className="block break-words text-[22px] font-bold leading-tight">{found.name}</b>
              <span className="mt-1 block font-mono text-[13.5px] text-heading/60">CVR {found.cvr.replace(/(\d{2})(?=\d)/g, "$1 ")}</span>
            </div>
            <p className="flex flex-wrap items-center gap-2 rounded-[8px] bg-[#f4f4f6] px-3 py-2.5 text-[13.5px]">
              <span className="text-heading/60">{t.company.confirmIndustry}</span>
              <b className="rounded-[6px] border border-[#e6e6e9] bg-pf-white px-2 py-0.5 font-semibold">{found.industry}</b>
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/profil/systemer" className={`${PF_BTN} text-pf-white`} style={{ background: PF_ORANGE }}>{t.company.confirmYes}<ArrowRightIcon size={14} weight="bold" /></Link>
              <Link href="/profil/branche" className={PF_BTN_WHITE}>{t.company.confirmChange}</Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <form action={lookupCvr} className="flex flex-col gap-3">
              <input type="hidden" name="v" value="a" />
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">{t.company.cvrLabel}</span>
                <input
                  name="cvr"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={12}
                  defaultValue={cvr}
                  placeholder="12 34 56 78"
                  aria-invalid={error ? true : undefined}
                  className="h-12 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 font-mono text-[18px] tracking-[0.12em] text-heading outline-none placeholder:text-heading/30 focus:border-[#141416]/40"
                />
                {error ? (
                  <span className="flex items-start gap-1.5 text-[13px] text-[#b42318]"><WarningCircleIcon size={16} className="mt-px shrink-0" />{error}</span>
                ) : (
                  <span className="text-[12.5px] text-heading/55">{t.company.cvrHelp}</span>
                )}
              </label>
              <SubmitButton className="h-10 w-full">{t.company.lookup}</SubmitButton>
            </form>
            <div className="flex items-center gap-3 text-[12.5px] text-heading/45">
              <span className="h-px flex-1 bg-[#ececef]" />
              {t.company.or}
              <span className="h-px flex-1 bg-[#ececef]" />
            </div>
            <Link href="/profil/branche" className={`${PF_BTN_WHITE} w-full`}>{t.company.pickInstead}</Link>
          </div>
        )}
      </section>
    </ProfileShell>
  );
}

export default function CompanyStepPage(props: PageProps<"/profil/virksomhed">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<{ fejl?: string; cvr?: string; bekraeft?: string }>} />
    </Suspense>
  );
}
