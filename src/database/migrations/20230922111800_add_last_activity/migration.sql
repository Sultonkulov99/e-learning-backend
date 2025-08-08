-- CreateTable
CREATE TABLE "LastActivity" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "courseId" TEXT,
    "groupId" INTEGER,
    "lessonId" TEXT,
    "url" TEXT,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "LastActivity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LastActivity_userId_key" ON "LastActivity"("userId");

-- AddForeignKey
ALTER TABLE "LastActivity" ADD CONSTRAINT "LastActivity_id_fkey" FOREIGN KEY ("id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
