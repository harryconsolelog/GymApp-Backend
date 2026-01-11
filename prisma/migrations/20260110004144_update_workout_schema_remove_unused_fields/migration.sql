/*
  Warnings:

  - You are about to drop the column `instructions` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `muscleGroupId` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `videoUrl` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `workout_days` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `workout_plans` table. All the data in the column will be lost.
  - You are about to drop the `muscle_groups` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "exercises" DROP CONSTRAINT "exercises_muscleGroupId_fkey";

-- AlterTable
ALTER TABLE "exercises" DROP COLUMN "instructions",
DROP COLUMN "muscleGroupId",
DROP COLUMN "videoUrl";

-- AlterTable
ALTER TABLE "workout_days" DROP COLUMN "notes";

-- AlterTable
ALTER TABLE "workout_plans" DROP COLUMN "description",
ADD COLUMN     "advice" TEXT;

-- DropTable
DROP TABLE "muscle_groups";
