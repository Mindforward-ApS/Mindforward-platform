-- CreateEnum
CREATE TYPE "AiAdoptionLearned" AS ENUM ('MANY', 'ONE', 'NONE');

-- AlterTable
ALTER TABLE "ai_adoption_check_in" ADD COLUMN     "learnedNew" "AiAdoptionLearned",
ADD COLUMN     "note" VARCHAR(1000);
