import "dotenv/config";
import bcrypt from "bcryptjs";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL no está definida");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const usuarioExistente = await prisma.usuario.findUnique({
    where: {
      usuario: "user",
    },
  });

  if (usuarioExistente) {
    console.log("El usuario user ya existe.");
    return;
  }

  const password = await bcrypt.hash(
    "dvdagl",
    12
  );

  await prisma.usuario.create({
    data: {
      nombre: "Usuario",
      usuario: "user",
      password,
      rol: "USUARIO",
      sucursalId: 8,
    },
  });

  console.log("Usuario creado correctamente.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });