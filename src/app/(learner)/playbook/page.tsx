import type { Metadata } from "next";
import { Suspense } from "react";
import { Playbook } from "@/components/platform/playbook/Playbook";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Playbook" };

// Playbook (Marco 2026-12-02): ready-made AI templates, prompts and workflows. Example content for now.
async function Content() {
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/playbook");
  return <Playbook />;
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
