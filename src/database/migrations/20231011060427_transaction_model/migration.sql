-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL,
    "perform_time" INTEGER DEFAULT 0,
    "create_time" INTEGER DEFAULT 0,
    "cancel_time" INTEGER DEFAULT 0,
    "state" INTEGER NOT NULL,
    "reason" INTEGER,
    "userId" INTEGER,
    "courseId" TEXT,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE SET NULL ON UPDATE CASCADE;
