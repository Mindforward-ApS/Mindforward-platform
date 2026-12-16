-- Sofia's guided tour: when each tour (employee / admin) was first shown to the user. Nullable, additive, no backfill.
ALTER TABLE "learner_preference" ADD COLUMN "tourEmployeeSeenAt" TIMESTAMP(3),
ADD COLUMN "tourAdminSeenAt" TIMESTAMP(3);
