/*
  Warnings:

  - You are about to drop the column `attempts` on the `ExamResult` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `ExamResult` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ExamResult" DROP COLUMN "attempts",
DROP COLUMN "updatedAt";
