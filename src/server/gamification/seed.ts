import type { PrismaClient } from "@/generated/prisma/client";
import { BADGE_CATALOG } from "./catalog";

// Idempotent badge seed (part of `pnpm db:seed`). Upserts on the badge id; earned badges (user_badge) are never touched.
// `active` is only set on create, so a badge switched on or off in the DB keeps that state on the next seed.
export async function seedBadges(db: PrismaClient) {
  for (const [i, b] of BADGE_CATALOG.entries()) {
    const data = { name: b.name, description: b.description, icon: b.icon, tier: b.tier, hidden: b.hidden ?? false, sortOrder: i };
    await db.badge.upsert({ where: { id: b.id }, create: { id: b.id, ...data, active: b.active }, update: data });
  }
  return BADGE_CATALOG.length;
}
