"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireActiveMembership, requireMembership, requireUser } from "@/server/auth/authz";
import { getAuth } from "@/server/auth/better-auth";
import { db } from "@/server/db";
import { setActiveOrganization } from "@/server/orgs/service";
import { switchOwnTrack } from "@/server/platform/tracks";

export async function switchOrganization(formData: FormData) {
  const organizationId = z.string().min(1).parse(formData.get("organizationId"));
  const ctx = await requireMembership(organizationId, ["OWNER", "ADMIN", "LEARNER"]);
  await setActiveOrganization(db(), ctx.session.id, organizationId);
  redirect("/konto");
}

export async function signOut() {
  await requireUser();
  await getAuth().api.signOut({ headers: await headers() });
  redirect("/");
}

// Indstillinger › Konto: the learner changes their own display name.
export async function updateName(formData: FormData) {
  const ctx = await requireUser();
  const name = z.string().trim().min(1).max(80).parse(formData.get("name"));
  await db().user.update({ where: { id: ctx.user.id }, data: { name } });
  revalidatePath("/konto");
}

// Indstillinger › Læringspræferencer: "Skift retning" — the learner picks their own AI tool (track).
export async function chooseTrack(formData: FormData) {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  const key = z.enum(["CHATGPT", "COPILOT", "CLAUDE", "GEMINI"]).parse(formData.get("track"));
  await switchOwnTrack(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, key);
  revalidatePath("/konto");
  revalidatePath("/forloeb");
  revalidatePath("/hjem");
}
