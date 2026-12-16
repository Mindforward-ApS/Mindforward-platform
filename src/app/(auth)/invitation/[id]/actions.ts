"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/server/auth/authz";
import { getAuth } from "@/server/auth/better-auth";
import { db } from "@/server/db";
import { logger } from "@/server/observability/logger";
import { afterJoinPath } from "@/server/onboarding/service";
import { setActiveOrganization } from "@/server/orgs/service";

const invitationId = z.string().min(1).max(100);

export async function acceptInvitation(formData: FormData) {
  const ctx = await requireUser();
  const id = invitationId.parse(formData.get("invitationId"));
  let organizationId: string;
  try {
    const res = await getAuth().api.acceptInvitation({ headers: await headers(), body: { invitationId: id } });
    organizationId = res.invitation.organizationId;
    await setActiveOrganization(db(), ctx.session.id, organizationId);
  } catch (err) {
    logger.warn("invitation.accept_failed", { err });
    redirect(`/invitation/${id}?fejl=ugyldig`);
  }
  // Only the company's org (no private account of their own); then the short employee onboarding (Marco 2026-12-16).
  redirect(await afterJoinPath(db(), { userId: ctx.user.id, organizationId }));
}

export async function rejectInvitation(formData: FormData) {
  await requireUser();
  const id = invitationId.parse(formData.get("invitationId"));
  try {
    await getAuth().api.rejectInvitation({ headers: await headers(), body: { invitationId: id } });
  } catch (err) {
    logger.warn("invitation.reject_failed", { err });
  }
  redirect("/start");
}
