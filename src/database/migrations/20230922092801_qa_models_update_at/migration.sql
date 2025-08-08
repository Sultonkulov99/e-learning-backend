-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "readAt" TIMESTAMP(3),
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "QuestionAnswer" ADD COLUMN     "updatedAt" TIMESTAMP(3);
