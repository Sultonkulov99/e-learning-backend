/*
  Warnings:

  - The `perform_time` column on the `Transaction` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `create_time` column on the `Transaction` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `cancel_time` column on the `Transaction` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Transaction" DROP COLUMN "perform_time",
ADD COLUMN     "perform_time" TIMESTAMP(3),
DROP COLUMN "create_time",
ADD COLUMN     "create_time" TIMESTAMP(3),
DROP COLUMN "cancel_time",
ADD COLUMN     "cancel_time" TIMESTAMP(3);
