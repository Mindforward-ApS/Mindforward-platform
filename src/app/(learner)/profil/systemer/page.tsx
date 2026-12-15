import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr";
import { PF_BTN_WHITE, PF_CARD, ProfileShell } from "@/components/profile/profile-shell";
import { SubmitButton } from "@/components/ui/submit-button";
import { format } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { systemsForProfile } from "@/server/connectors/service";
import { db } from "@/server/db";
import { chooseSystems } from "../actions";
import { getT } from "@/server/i18n/locale";

// Step 2: "Hvilke af disse bruger I?" — preselected from the industry, can be added and removed. Platform look: the
// categories scroll inside their card, the buttons stay at the bottom.

async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/profil/systemer");
  const data = await systemsForProfile(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  if (!data) redirect("/profil/virksomhed");
  const t = (await getT()).profile;
  const industry = data.profile.industry?.name ?? "";
  // Categories with an industry suggestion first.
  const categories = [...data.categories].sort((a, b) => Number(b.systems.some((s) => data.suggestedIds.has(s.id))) - Number(a.systems.some((s) => data.suggestedIds.has(s.id))));
  return (
    <ProfileShell step={2} eyebrow={t.systems.eyebrow} title={t.systems.title} lead={format(t.systems.lead, { industry: industry.toLocaleLowerCase("da") })}>
      <form action={chooseSystems} className={`${PF_CARD} flex min-h-0 flex-1 flex-col`}>
        <div className="relative min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((c) => (
              <fieldset key={c.slug} className="flex flex-col gap-2 rounded-[8px] border border-[#ececef] p-3.5">
                <legend className="sr-only">{c.name}</legend>
                <p className="text-[13.5px] font-bold" aria-hidden="true">{c.name}</p>
                <div className="flex flex-col gap-1.5">
                  {c.systems.map((s) => (
                    <label key={s.id} className="flex cursor-pointer items-center gap-3 rounded-[8px] border border-[#e6e6e9] px-3 py-2 transition hover:border-[#141416]/30 has-[:checked]:border-[#141416]/40 has-[:checked]:bg-[#f7f7f8]">
                      <input type="checkbox" name="systemId" value={s.id} defaultChecked={data.selected.has(s.id)} className="size-[17px] shrink-0 cursor-pointer accent-[#141416]" />
                      <span className="flex-1 text-[13.5px]">{s.name}</span>
                      {data.suggestedIds.has(s.id) && (
                        <span title={t.systems.suggested}>
                          <SparkleIcon size={13} weight="fill" className="text-heading" aria-hidden />
                          <span className="sr-only">{t.systems.suggested}</span>
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--pf-ebe4e0)] px-4 py-3">
          <SubmitButton className="h-10">{t.systems.save}</SubmitButton>
          <Link href="/profil/branche" className={PF_BTN_WHITE}>{t.back}</Link>
          <span className="ml-auto flex items-center gap-1.5 text-[12.5px] text-heading/55"><SparkleIcon size={12} weight="fill" className="text-heading" aria-hidden />{t.systems.suggested}</span>
        </div>
      </form>
    </ProfileShell>
  );
}

export default function SystemsStepPage() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}
