-- The account type chosen at sign-up (PERSONAL / BUSINESS); nullable, no backfill.
ALTER TABLE "user" ADD COLUMN "signupAccountType" "OrganizationType";
