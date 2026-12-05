-- School workspace: roster teachers, classes, roster students, planned activities.

-- AlterTable
ALTER TABLE "School" ADD COLUMN "academicYear" TEXT,
ADD COLUMN "joinCode" TEXT,
ADD COLUMN "studentCode" TEXT;

-- CreateTable
CREATE TABLE "RosterTeacher" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "roleLabel" TEXT NOT NULL DEFAULT 'Teacher',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RosterTeacher_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchoolClass" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "grade" TEXT NOT NULL,
    "section" TEXT NOT NULL,
    "subject" TEXT,
    "rosterTeacherId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SchoolClass_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RosterStudent" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "classId" TEXT,
    "name" TEXT NOT NULL,
    "grade" TEXT,
    "section" TEXT,
    "roll" TEXT,
    "parentContact" TEXT,
    "linkCode" TEXT NOT NULL,
    "studentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RosterStudent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClassActivity" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "gameSlug" TEXT,
    "domain" TEXT,
    "duration" TEXT,
    "classIds" TEXT[],
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClassActivity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "School_joinCode_key" ON "School"("joinCode");

-- CreateIndex
CREATE UNIQUE INDEX "School_studentCode_key" ON "School"("studentCode");

-- CreateIndex
CREATE INDEX "RosterTeacher_schoolId_idx" ON "RosterTeacher"("schoolId");

-- CreateIndex
CREATE INDEX "SchoolClass_schoolId_idx" ON "SchoolClass"("schoolId");

-- CreateIndex
CREATE UNIQUE INDEX "SchoolClass_schoolId_grade_section_key" ON "SchoolClass"("schoolId", "grade", "section");

-- CreateIndex
CREATE UNIQUE INDEX "RosterStudent_linkCode_key" ON "RosterStudent"("linkCode");

-- CreateIndex
CREATE UNIQUE INDEX "RosterStudent_studentId_key" ON "RosterStudent"("studentId");

-- CreateIndex
CREATE INDEX "RosterStudent_schoolId_idx" ON "RosterStudent"("schoolId");

-- CreateIndex
CREATE INDEX "RosterStudent_classId_idx" ON "RosterStudent"("classId");

-- CreateIndex
CREATE INDEX "ClassActivity_schoolId_idx" ON "ClassActivity"("schoolId");

-- AddForeignKey
ALTER TABLE "RosterTeacher" ADD CONSTRAINT "RosterTeacher_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchoolClass" ADD CONSTRAINT "SchoolClass_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchoolClass" ADD CONSTRAINT "SchoolClass_rosterTeacherId_fkey" FOREIGN KEY ("rosterTeacherId") REFERENCES "RosterTeacher"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RosterStudent" ADD CONSTRAINT "RosterStudent_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RosterStudent" ADD CONSTRAINT "RosterStudent_classId_fkey" FOREIGN KEY ("classId") REFERENCES "SchoolClass"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RosterStudent" ADD CONSTRAINT "RosterStudent_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClassActivity" ADD CONSTRAINT "ClassActivity_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;
