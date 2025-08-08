/*
  Warnings:

  - The primary key for the `ExamResult` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "ExamResult" DROP CONSTRAINT "ExamResult_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "ExamResult_pkey" PRIMARY KEY ("id");
