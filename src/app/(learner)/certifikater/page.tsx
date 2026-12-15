import type { Metadata } from "next";
import { Suspense } from "react";
import { CertifikaterSide } from "@/components/platform/certifikat/CertifikaterSide";
import { certPreviews } from "@/components/platform/certifikat/certPreviews";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { getT } from "@/server/i18n/locale";
import { getLocale } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.certificates.title };
}

// Certifikater (Marco 2026-12-11): the new certificates (V7) for Forstå AI and the learner's tool course. Replaces the
// old "Mine certifikater" list.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/certifikater");
  const tool = await chosenTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const kurser = visibleKurser(tool, (await getLocale()));
  return <CertifikaterSide kurser={kurser.map(summary)} certs={await certPreviews(ctx.user.name, kurser)} />;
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
