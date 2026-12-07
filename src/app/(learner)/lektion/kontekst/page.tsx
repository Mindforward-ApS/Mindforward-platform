import type { Metadata } from "next";
import { Suspense } from "react";
import { InteraktivLektion } from "@/components/platform/lektion/interaktiv/InteraktivLektion";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Giv AI'en den kontekst, den mangler" };

// Design step 1 of the interactive-lesson spec (Marco 2026-12-01): one example lesson with SE (video), PRØV (fri
// opgave) and FEEDBACK. ?trin=proev|loest|naesten|proev-igen|videre opens a given state for review.
async function Content({ searchParams }: { searchParams: Promise<{ trin?: string }> }) {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/lektion/kontekst");
  const { trin } = await searchParams;
  return <InteraktivLektion start={trin} />;
}

export default function Page(props: PageProps<"/lektion/kontekst">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ trin?: string }>} />
      </Suspense>
    </div>
  );
}
