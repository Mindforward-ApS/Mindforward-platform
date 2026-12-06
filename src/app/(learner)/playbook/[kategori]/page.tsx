import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findCategory } from "@/components/platform/playbook/data";
import { KategoriSide } from "@/components/platform/playbook/KategoriSide";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Playbook" };

// A Playbook category (prompts, skills, connectors, kilder, github, youtube) with all its content (Marco 2026-12-06).
async function Content({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  if (!findCategory(kategori)) notFound();
  await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/playbook/${kategori}`);
  return <KategoriSide slug={kategori} />;
}

export default function Page(props: PageProps<"/playbook/[kategori]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
