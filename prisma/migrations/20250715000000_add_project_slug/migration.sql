-- AlterTable
ALTER TABLE "Project" ADD COLUMN "slug" TEXT NOT NULL DEFAULT '';

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- Remove default after adding column (existing rows get empty slug, new rows must provide slug)
ALTER TABLE "Project" ALTER COLUMN "slug" DROP DEFAULT;
