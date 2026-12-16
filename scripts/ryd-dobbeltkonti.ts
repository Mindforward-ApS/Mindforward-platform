import "dotenv/config";
import { createPrismaClient } from "../src/server/db";
import { findDuplicatePersonalOrgs, removeDuplicatePersonalOrg } from "../src/server/orgs/duplicates";

// Clean-up after the account-model fix (Marco 2026-12-16): removes the empty "Personlig konto" that /start used to
// create automatically for users who also have a company. DRY RUN BY DEFAULT — prints what it would do.
//
//   pnpm konto:ryd                 # dry run against DATABASE_URL
//   pnpm konto:ryd --udfoer        # actually remove (only after Marco's OK; never run against prod without it)
//
// Kept (never touched): private accounts with progress, payments, a Stripe customer or more than one member, users who
// explicitly chose Privat at sign-up, and users without a company.

async function main() {
  const apply = process.argv.includes("--udfoer") || process.argv.includes("--apply");
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL missing");
  const db = createPrismaClient(url);
  const host = new URL(url).hostname;
  console.log(`${apply ? "UDFØRER" : "TØRKØRSEL (--dry-run)"} mod ${host}`);

  const found = await findDuplicatePersonalOrgs(db);
  if (found.length === 0) console.log("Ingen tomme dobbeltkonti fundet.");
  for (const d of found) {
    const line = `${d.email}: fjern "${d.personalOrgName}" (PERSONAL ${d.personalOrgId}, oprettet ${d.personalCreatedAt.toISOString().slice(0, 10)}${d.onboardingStarted ? ", onboarding påbegyndt" : ""}) · behold "${d.businessOrgName}" (BUSINESS, ${d.businessRole})`;
    if (!apply) {
      console.log(`  VILLE ${line}`);
      continue;
    }
    const ok = await removeDuplicatePersonalOrg(db, d);
    console.log(`  ${ok ? "FJERNET" : "SPRUNGET OVER (ændret siden)"} ${line}`);
  }
  console.log(`${found.length} konto(er) ${apply ? "behandlet" : "ville blive fjernet"}.`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
