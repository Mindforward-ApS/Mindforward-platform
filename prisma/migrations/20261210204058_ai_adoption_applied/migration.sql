-- CreateEnum
CREATE TYPE "AiAdoptionApplied" AS ENUM ('YES', 'SOME', 'NO');

-- AlterTable
ALTER TABLE "ai_adoption_check_in" ADD COLUMN     "applied" "AiAdoptionApplied";
