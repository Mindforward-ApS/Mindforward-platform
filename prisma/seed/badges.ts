import "dotenv/config";
import { createPrismaClient } from "../../src/server/db";
import { seedBadges } from "../../src/server/gamification/seed";

// `pnpm db:seed:badges` — idempotent: the badge catalogue (src/server/gamification/catalog.ts). Also part of `pnpm db:seed`.
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL missing");
  const db = createPrismaClient(url);
  console.log(`db:seed:badges: ${await seedBadges(db)} badges`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
