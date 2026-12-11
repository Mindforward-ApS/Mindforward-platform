"use server";

import { z } from "zod";
import { requireActiveMembership } from "@/server/auth/authz";
import { db } from "@/server/db";
import { saveFremdrift } from "@/server/kurser/fremdrift";

// Course progress to the database. Every member saves only for themselves in their active organization.
const input = z.array(z.string().max(80)).max(500);

export async function gemFremdrift(items: string[]): Promise<{ ok: boolean }> {
  const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
  const parsed = input.safeParse(items);
  if (!parsed.success) return { ok: false };
  await saveFremdrift(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }, parsed.data);
  return { ok: true };
}
