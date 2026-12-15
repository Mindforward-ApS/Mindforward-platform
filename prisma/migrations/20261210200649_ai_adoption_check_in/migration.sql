-- CreateEnum
CREATE TYPE "AiAdoptionUsage" AS ENUM ('OFTEN', 'ONCE', 'NOT_YET');

-- CreateTable
CREATE TABLE "ai_adoption_check_in" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "departmentId" TEXT,
    "weekStart" TEXT NOT NULL,
    "usage" "AiAdoptionUsage" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_adoption_check_in_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ai_adoption_check_in_organizationId_weekStart_idx" ON "ai_adoption_check_in"("organizationId", "weekStart");

-- CreateIndex
CREATE UNIQUE INDEX "ai_adoption_check_in_userId_organizationId_weekStart_key" ON "ai_adoption_check_in"("userId", "organizationId", "weekStart");

-- AddForeignKey
ALTER TABLE "ai_adoption_check_in" ADD CONSTRAINT "ai_adoption_check_in_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
