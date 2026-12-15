import { redirect } from "next/navigation";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { chosenTool } from "@/server/kurser/catalog";

// Øvemiljø opens the learner's own tool (Marco 2026-12-15: only the chosen course); ChatGPT until one is chosen.
export default async function SandboxIndex() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/sandkasse");
  const tool = await chosenTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  redirect(`/sandkasse/${tool ?? "chatgpt"}`);
}
