import { Suspense } from "react";
import { IndustryPicker } from "@/components/profile/industry-picker";
import { ProfileShell } from "@/components/profile/profile-shell";

import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getWorkProfile, listIndustries } from "@/server/connectors/service";
import { db } from "@/server/db";
import { chooseIndustry } from "../actions";
import { getT } from "@/server/i18n/locale";

// Step 1b: pick the industry by hand (fallback when there is no CVR, or to correct the CVR match). Platform look.

async function Content({ searchParams }: { searchParams: Promise<{ ukendt?: string }> }) {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/profil/branche");
  const sp = await searchParams;
  const t = (await getT()).profile;
  const scope = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const [industries, profile] = await Promise.all([listIndustries(db()), getWorkProfile(db(), scope)]);
  return (
    <ProfileShell step={1} eyebrow={t.industry.eyebrow} title={t.industry.title} lead={sp.ukendt ? t.company.unmatched : t.industry.lead}>
      <IndustryPicker industries={industries} current={profile?.industryId ?? null} action={chooseIndustry} t={t.industry} back={{ href: "/profil/virksomhed", label: t.back }} />
    </ProfileShell>
  );
}

export default function IndustryStepPage(props: PageProps<"/profil/branche">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<{ ukendt?: string }>} />
    </Suspense>
  );
}
