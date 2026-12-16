"use server";

import { z } from "zod";
import { AuthzError, requireUser } from "@/server/auth/authz";
import { db } from "@/server/db";
import { SEEN_COLUMN } from "@/lib/tour";

// Sofia's guided tour: "seen" lives in the database per user (audit 16 Dec, problem 19), so the tour does not start
// again by itself on a new phone or computer. Hjælp › Kom i gang can always start it again.

const kindSchema = z.enum(["employee", "admin"]);

export async function markTourSeen(raw: unknown): Promise<{ ok: boolean }> {
  const kind = kindSchema.safeParse(raw);
  if (!kind.success) return { ok: false };
  try {
    const ctx = await requireUser();
    const column = SEEN_COLUMN[kind.data];
    const now = new Date();
    await db().learnerPreference.upsert({
      where: { userId: ctx.user.id },
      create: { userId: ctx.user.id, [column]: now },
      // Keep the first time it was seen.
      update: {},
    });
    await db().learnerPreference.updateMany({ where: { userId: ctx.user.id, [column]: null }, data: { [column]: now } });
    return { ok: true };
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false };
    throw err;
  }
}
