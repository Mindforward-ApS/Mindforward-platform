import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { A11ySettings } from "@/components/platform/gamification/A11yPanel";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).pages.meta.accessibility };
}

// Accessibility panel (gamification v1, spec 6), under Indstillinger. Saved on the user and respected everywhere.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/konto/tilgaengelighed");
  const p = (await getT()).pages;
  const t = p.accessibility;
  return (
    <div data-lf-root className="mx-auto flex max-w-[640px] flex-col gap-4 pt-2 text-heading">
      <Link href="/konto" className="text-[13.5px] font-semibold hover:underline">← {p.common.backToSettings}</Link>
      <h1 className="text-[28px] font-extrabold tracking-[-0.025em]">{t.title}</h1>
      <p className="text-[15px] leading-relaxed">{t.lead}</p>
      <A11ySettings />
      <p className="text-[13.5px] text-heading/70">{t.readAloudBefore}<b>{t.readAloudButton}</b>{t.readAloudAfter}</p>
    </div>
  );
}

export default function Page() {
  return (
    <div data-pf-cream data-pf-dash>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
