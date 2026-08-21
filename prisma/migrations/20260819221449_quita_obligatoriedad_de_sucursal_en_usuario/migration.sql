-- DropForeignKey
ALTER TABLE "Usuario" DROP CONSTRAINT "Usuario_sucursalId_fkey";

-- AlterTable
ALTER TABLE "Usuario" ALTER COLUMN "sucursalId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_sucursalId_fkey" FOREIGN KEY ("sucursalId") REFERENCES "Sucursal"("id") ON DELETE SET NULL ON UPDATE CASCADE;
