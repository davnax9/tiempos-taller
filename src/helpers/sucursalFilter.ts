import prisma from "@/lib/prisma";
import { requireAuth } from "./auth";

export function getSucursalFilter(session: Awaited<ReturnType<typeof requireAuth>>) {
  if (session.user.rol === "ADMIN") {
    return {};
  }

  return {
    empleado: {
      sucursalId: session.user.sucursalId!,
    },
  };
}

export function getEmpleadoSucursalFilter(session: Awaited<ReturnType<typeof requireAuth>>) {

  if (session.user.rol === "ADMIN") {
    return {}
  }

  return {
    sucursalId: session.user.sucursalId!,
  }
}

export async function canAccessTrabajo(trabajoId: number, session: Awaited<ReturnType<typeof requireAuth>>) {

  // ADMIN puede acceder a cualquier trabajo
  if (session.user.rol === "ADMIN") {
    return true;
  }

  const trabajo = await prisma.trabajo.findFirst({
    where: {
      id: trabajoId,
      empleado: {
        sucursalId: session.user.sucursalId!,
      },
    },
    select: {
      id: true,
    },
  });

  return !!trabajo;
}

export async function canAccessEmpleado(empleadoId: number, session: Awaited<ReturnType<typeof requireAuth>>) {

  if (session.user.rol === "ADMIN") {
    return true;
  }

  const empleado = await prisma.empleado.findFirst({
    where: {
      id: empleadoId,
      sucursalId: session.user.sucursalId!,
    },
    select: {
      id: true,
    },
  });

  return !!empleado;
}