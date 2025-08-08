/*
  Warnings:

  - Added the required column `paidVia` to the `PurchasedCourse` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PurchasedCourse" ADD COLUMN     "paidVia" "PaidVia" NOT NULL;
