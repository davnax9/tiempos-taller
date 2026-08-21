"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { requireAdmin } from "@/src/helpers/auth";
import { revalidatePath } from "next/cache";
import { CreateUsuarioSchema, UsuarioSchema } from "@/src/schemas";

export async function createUsuario(data: unknown) {
  await requireAdmin();

  const result = CreateUsuarioSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.usuario.create({
        data: {
            nombre: result.data.nombre,
            usuario: result.data.usuario,
            password: result.data.password,
            rol: result.data.rol,
            sucursalId: result.data.sucursalId
        }
    })

    return {
        success: true
    }
}

export async function toggleUsuario(id: number) {

  await requireAdmin();

  try {

    const usuario = await prisma.usuario.findUnique({
      where: {
        id,
      },
    });

    if (!usuario) {
      return {
        success: false,
        message: "Usuario no encontrado",
      };
    }

    await prisma.usuario.update({
      where: {
        id,
      },
      data: {
        estatus: !usuario.estatus,
      },
    });

    revalidatePath("/usuarios");

    return {
      success: true,
      message: usuario.estatus
        ? "Usuario deshabilitado"
        : "Usuario habilitado",
    };

  } catch (error) {

    console.error(error);

    return {
      success: false,
      message: "No se pudo actualizar el usuario",
    };
  }
}

export async function resetUsuarioPassword(id: number, nuevaPassword: string) {
  await requireAdmin()

  try {
    if (!nuevaPassword || nuevaPassword.length < 6) {
      return {
        success: false,
        message: "La contraseña debe tener al menos 6 caracteres",
      }
    }

    const usuario = await prisma.usuario.findUnique({
      where: {
        id,
      },
    })

    if (!usuario) {
      return {
        success: false,
        message: "Usuario no encontrado",
      }
    }

    const passwordHash = await bcrypt.hash(nuevaPassword, 12)

    await prisma.usuario.update({
      where: {
        id,
      },
      data: {
        password: passwordHash,
      },
    })

    revalidatePath("/usuarios")

    return {
      success: true,
      message: "Contraseña actualizada correctamente",
    }
  } catch (error) {
    console.error(error)

    return {
      success: false,
      message: "No se pudo actualizar la contraseña",
    }
  }
}

export async function UpdateUsuario(id: number, data: unknown) {
  await requireAdmin();

  const result = UsuarioSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

  try {

    await prisma.usuario.update({
      where: {
        id: id
      },
      data: {
        nombre: result.data.nombre,
        usuario: result.data.usuario,
        rol: result.data.rol,
        sucursalId: result.data.sucursalId,
      },
    });

    revalidatePath("/usuarios");

    return {
      success: true,
      message: "Usuario creado correctamente",
    };

  } catch (error) {

    console.error(error);

    return {
      success: false,
      message: "No se pudo crear el usuario",
    };
  }
}