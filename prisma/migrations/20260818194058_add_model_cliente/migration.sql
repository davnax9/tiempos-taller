/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Sucursal` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Sucursal` table. All the data in the column will be lost.
  - Added the required column `clienteId` to the `Trabajo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Sucursal" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Trabajo" ADD COLUMN     "clienteId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Cliente" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "estatus" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Trabajo" ADD CONSTRAINT "Trabajo_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE CASCADE ON UPDATE CASCADE;
