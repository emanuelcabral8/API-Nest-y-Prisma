-- CreateTable
CREATE TABLE "public"."gpus" (
    "id" UUID NOT NULL,
    "model" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "ram" TEXT NOT NULL,
    "teraflops" DOUBLE PRECISION NOT NULL,
    "price" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gpus_pkey" PRIMARY KEY ("id")
);
