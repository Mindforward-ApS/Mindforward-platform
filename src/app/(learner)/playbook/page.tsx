import type { Metadata } from "next";
import { Suspense } from "react";
import { Playbook } from "@/components/platform/playbook/Playbook";
import { CATEGORIES } from "@/components/platform/playbook/data";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { alleIndhold, iVaerktoej, medEksempler, minMaalgruppe, tilMig, type IndholdItem } from "@/server/playbook/indhold";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).pages.meta.playbook };
}

// Playbook (Marco 2026-12-02/12): prompts, skills, connectors, AI news, GitHub and YouTube, tailored to the user's
// branche and stilling and to the tool picked in the onboarding (content/playbook/*.json).
function summary(items: IndholdItem[]) {
  return Object.fromEntries(CATEGORIES.map((c) => {
    const of = items.filter((x) => x.kind === c.kind);
    return [c.kind, { n: of.length, top: of.slice(0, 3).map((x) => x.t), logos: of.slice(0, 3).map((x) => x.logo ?? "") }];
  }));
}

async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/playbook");
  const m = await minMaalgruppe(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const alle = iVaerktoej(medEksempler(alleIndhold()), m.vaerktoej);
  return <Playbook mine={summary(tilMig(alle, m))} alle={summary(alle)} job={{ stilling: m.stillingNavn, branche: m.brancheNavn, vaerktoej: m.vaerktoejNavn }} />;
}

export default function Page() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
