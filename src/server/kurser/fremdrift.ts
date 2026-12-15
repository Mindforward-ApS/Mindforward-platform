import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";

// Progress in the new courses, in the database (Marco 2026-12-11), per user and organization. An item is a finished
// lesson ("claude-1-1"), a skipped module ("skip:claude-1") or a passed level exam ("eksamen:chatgpt-1"). The browser
// keeps a copy for instant UI. Exam items are written only by the exam's own server action (allowExam), never by the
// general save that the browser calls.

const ITEM = /^(skip:|eksamen:)?[a-z0-9-]{1,60}$/;
export const isFremdriftItem = (s: unknown): s is string => typeof s === "string" && ITEM.test(s);
export const isExamFremdriftItem = (s: string) => s.startsWith("eksamen:");

/** A used exam draw ("brugt:<nonce>"): stored next to the progress so a draw can be handed in once. Never shown or synced. */
export const USED_DRAW_PREFIX = "brugt:";

export async function listFremdrift(db: PrismaClient, owner: { userId: string; organizationId: string }): Promise<string[]> {
  const rows = await db.kursusFremdrift.findMany({ where: { ...owner, NOT: { itemId: { startsWith: USED_DRAW_PREFIX } } }, select: { itemId: true }, orderBy: { completedAt: "asc" } });
  return rows.map((r) => r.itemId);
}

/** Items the general save accepts: known shapes, and exam items only when the caller is the exam's grading. */
export const saveableItems = (items: readonly string[], allowExam = false) =>
  [...new Set(items.filter((s) => isFremdriftItem(s) && (allowExam || !isExamFremdriftItem(s))))].slice(0, 500);

/** Saves items (idempotent: an item already saved is kept as it is). Unknown shapes, and exam items unless `allowExam`, are ignored. */
export async function saveFremdrift(db: PrismaClient, owner: { userId: string; organizationId: string }, items: readonly string[], opts: { allowExam?: boolean } = {}): Promise<number> {
  const ok = saveableItems(items, opts.allowExam);
  if (!ok.length) return 0;
  const res = await db.kursusFremdrift.createMany({ data: ok.map((itemId) => ({ ...owner, itemId })), skipDuplicates: true });
  return res.count;
}

/** Claims an exam draw once (the unique key on organization, user and item makes it atomic). False = already handed in. */
export async function claimDraw(db: PrismaClient, owner: { userId: string; organizationId: string }, nonce: string): Promise<boolean> {
  const res = await db.kursusFremdrift.createMany({ data: [{ ...owner, itemId: `${USED_DRAW_PREFIX}${nonce}` }], skipDuplicates: true });
  return res.count === 1;
}

/** Gives a claimed draw back, when the hand-in could not be graded (Sofia unavailable, personal data): the learner can try again. */
export async function releaseDraw(db: PrismaClient, owner: { userId: string; organizationId: string }, nonce: string): Promise<void> {
  await db.kursusFremdrift.deleteMany({ where: { ...owner, itemId: `${USED_DRAW_PREFIX}${nonce}` } });
}
