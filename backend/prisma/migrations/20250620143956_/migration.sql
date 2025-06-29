/*
  Warnings:

  - Added the required column `max_guests` to the `properties` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "properties" ADD COLUMN     "max_guests" INTEGER NOT NULL;
