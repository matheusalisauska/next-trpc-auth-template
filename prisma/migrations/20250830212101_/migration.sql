/*
  Warnings:

  - You are about to drop the column `currentSessionId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Pomodoro` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PomodoroSession` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Pomodoro" DROP CONSTRAINT "Pomodoro_pomodoroSessionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Pomodoro" DROP CONSTRAINT "Pomodoro_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."PomodoroSession" DROP CONSTRAINT "PomodoroSession_createdBy_fkey";

-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_currentSessionId_fkey";

-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "currentSessionId";

-- DropTable
DROP TABLE "public"."Pomodoro";

-- DropTable
DROP TABLE "public"."PomodoroSession";
