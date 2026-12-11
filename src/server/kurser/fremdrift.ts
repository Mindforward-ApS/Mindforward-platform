import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";

// Progress in the new courses, in the database (Marco 2026-12-11), per user and organization. An item is a finished
// lesson ("claude-1-1") or a skipped module ("skip:claude-1"). The browser keeps a copy for instant UI.

const ITEM = /^(skip:)?[a-z0-9-]{1,60}$/;
export const isFremdriftItem = (s: unknown): s is string => typeof s === "string" && ITEM.test(s);

export async function listFremdrift(db: PrismaClient, owner: { userId: string; organizationId: string }): Promise<string[]> {
  const rows = await db.kursusFremdrift.findMany({ where: owner, select: { itemId: true }, orderBy: { completedAt: "asc" } });
  return rows.map((r) => r.itemId);
}

/** Saves items (idempotent: an item already saved is kept as it is). Unknown shapes are ignored. */
export async function saveFremdrift(db: PrismaClient, owner: { userId: string; organizationId: string }, items: readonly string[]): Promise<number> {
  const ok = [...new Set(items.filter(isFremdriftItem))].slice(0, 500);
  if (!ok.length) return 0;
  const res = await db.kursusFremdrift.createMany({ data: ok.map((itemId) => ({ ...owner, itemId })), skipDuplicates: true });
  return res.count;
}
