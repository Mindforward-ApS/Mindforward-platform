import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findCategory } from "@/components/platform/playbook/data";
import { KategoriSide } from "@/components/platform/playbook/KategoriSide";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { alleIndhold, medEksempler, minMaalgruppe, tilMig, tilVisning } from "@/server/playbook/indhold";

export const metadata: Metadata = { title: "Playbook" };

// A Playbook category with all its content, for the user's job by default (Marco 2026-12-06/12).
async function Content({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  const c = findCategory(kategori);
  if (!c) notFound();
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), `/playbook/${kategori}`);
  const m = await minMaalgruppe(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const alle = medEksempler(alleIndhold()).filter((x) => x.kind === c.kind);
  const byDate = (a: { date?: string }, b: { date?: string }) => (b.date ?? "").localeCompare(a.date ?? "");
  const all = c.kind === "Nyhed" ? [...alle].sort(byDate) : alle;
  return <KategoriSide slug={kategori} mine={tilMig(all, m).map(tilVisning)} alle={all.map(tilVisning)} job={{ stilling: m.stillingNavn, branche: m.brancheNavn }} />;
}

export default function Page(props: PageProps<"/playbook/[kategori]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
