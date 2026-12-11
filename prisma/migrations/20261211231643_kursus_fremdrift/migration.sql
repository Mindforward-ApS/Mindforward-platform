-- CreateTable
CREATE TABLE "kursus_fremdrift" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "kursus_fremdrift_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "kursus_fremdrift_organizationId_userId_idx" ON "kursus_fremdrift"("organizationId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "kursus_fremdrift_organizationId_userId_itemId_key" ON "kursus_fremdrift"("organizationId", "userId", "itemId");

-- AddForeignKey
ALTER TABLE "kursus_fremdrift" ADD CONSTRAINT "kursus_fremdrift_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kursus_fremdrift" ADD CONSTRAINT "kursus_fremdrift_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
