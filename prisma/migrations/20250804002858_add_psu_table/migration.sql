-- CreateTable
CREATE TABLE "public"."psus" (
    "id" UUID NOT NULL,
    "model" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "watts" INTEGER NOT NULL,
    "format" TEXT NOT NULL,
    "certification" TEXT NOT NULL,
    "modularity" BOOLEAN NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "psus_pkey" PRIMARY KEY ("id")
);
