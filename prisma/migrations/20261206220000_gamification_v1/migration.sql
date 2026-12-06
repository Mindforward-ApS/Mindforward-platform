
-- CreateEnum
CREATE TYPE "BadgeTier" AS ENUM ('COMMON', 'RARE');

-- AlterTable
ALTER TABLE "course_module" ADD COLUMN     "mission" JSONB;

-- AlterTable
ALTER TABLE "course_lesson_completion" ADD COLUMN     "firstTryAll" BOOLEAN,
ADD COLUMN     "secondsSpent" INTEGER;

-- CreateTable
CREATE TABLE "badge" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "tier" "BadgeTier" NOT NULL DEFAULT 'COMMON',
    "hidden" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "badge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_badge" (
    "userId" TEXT NOT NULL,
    "badgeId" TEXT NOT NULL,
    "organizationId" TEXT,
    "unlockedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "seenAt" TIMESTAMP(3),

    CONSTRAINT "user_badge_pkey" PRIMARY KEY ("userId","badgeId")
);

-- CreateTable
CREATE TABLE "badge_progress" (
    "userId" TEXT NOT NULL,
    "badgeId" TEXT NOT NULL,
    "current" INTEGER NOT NULL DEFAULT 0,
    "target" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "badge_progress_pkey" PRIMARY KEY ("userId","badgeId")
);

-- CreateTable
CREATE TABLE "activity_event" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT,
    "departmentId" TEXT,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL DEFAULT '{}',
    "dedupeKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "activity_event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "xp_entry" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT,
    "departmentId" TEXT,
    "source" TEXT NOT NULL,
    "sourceKey" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "xp_entry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "learner_preference" (
    "userId" TEXT NOT NULL,
    "learnFormat" TEXT NOT NULL DEFAULT 'read',
    "readDepth" TEXT NOT NULL DEFAULT 'short',
    "ttsRate" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "largeText" BOOLEAN NOT NULL DEFAULT false,
    "highContrast" BOOLEAN NOT NULL DEFAULT false,
    "dyslexia" BOOLEAN NOT NULL DEFAULT false,
    "calm" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "learner_preference_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "mission_check_in" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "departmentId" TEXT,
    "moduleId" TEXT NOT NULL,
    "outcome" TEXT NOT NULL,
    "minutesSaved" INTEGER NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mission_check_in_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review_prompt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "questionKey" TEXT NOT NULL,
    "dueAt" TIMESTAMP(3) NOT NULL,
    "answeredAt" TIMESTAMP(3),
    "correct" BOOLEAN,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_prompt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "user_badge_badgeId_idx" ON "user_badge"("badgeId");

-- CreateIndex
CREATE INDEX "activity_event_userId_type_createdAt_idx" ON "activity_event"("userId", "type", "createdAt");

-- CreateIndex
CREATE INDEX "activity_event_organizationId_createdAt_idx" ON "activity_event"("organizationId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "activity_event_userId_dedupeKey_key" ON "activity_event"("userId", "dedupeKey");

-- CreateIndex
CREATE INDEX "xp_entry_organizationId_createdAt_idx" ON "xp_entry"("organizationId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "xp_entry_userId_sourceKey_key" ON "xp_entry"("userId", "sourceKey");

-- CreateIndex
CREATE INDEX "mission_check_in_organizationId_createdAt_idx" ON "mission_check_in"("organizationId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "mission_check_in_userId_organizationId_moduleId_key" ON "mission_check_in"("userId", "organizationId", "moduleId");

-- CreateIndex
CREATE INDEX "review_prompt_dueAt_idx" ON "review_prompt"("dueAt");

-- CreateIndex
CREATE UNIQUE INDEX "review_prompt_userId_organizationId_moduleId_key" ON "review_prompt"("userId", "organizationId", "moduleId");

-- AddForeignKey
ALTER TABLE "user_badge" ADD CONSTRAINT "user_badge_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_badge" ADD CONSTRAINT "user_badge_badgeId_fkey" FOREIGN KEY ("badgeId") REFERENCES "badge"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "badge_progress" ADD CONSTRAINT "badge_progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "badge_progress" ADD CONSTRAINT "badge_progress_badgeId_fkey" FOREIGN KEY ("badgeId") REFERENCES "badge"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_event" ADD CONSTRAINT "activity_event_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "xp_entry" ADD CONSTRAINT "xp_entry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learner_preference" ADD CONSTRAINT "learner_preference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mission_check_in" ADD CONSTRAINT "mission_check_in_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mission_check_in" ADD CONSTRAINT "mission_check_in_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "course_module"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_prompt" ADD CONSTRAINT "review_prompt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_prompt" ADD CONSTRAINT "review_prompt_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "course_module"("id") ON DELETE CASCADE ON UPDATE CASCADE;

