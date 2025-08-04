/*
  Warnings:

  - Changed the type of `ram` on the `gpus` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "public"."gpus" DROP COLUMN "ram",
ADD COLUMN     "ram" INTEGER NOT NULL,
ALTER COLUMN "price" SET DATA TYPE DOUBLE PRECISION;
