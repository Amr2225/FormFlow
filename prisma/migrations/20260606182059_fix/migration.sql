/*
  Warnings:

  - You are about to drop the column `vists` on the `form` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "form" DROP COLUMN "vists",
ADD COLUMN     "visits" INTEGER NOT NULL DEFAULT 0;
