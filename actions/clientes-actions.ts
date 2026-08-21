"use server"

import prisma from "@/lib/prisma"
import { ClienteSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

export async function createCliente(data: unknown) {
    const result = ClienteSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.cliente.create({
        data: {
            nombre: result.data.nombre,
            direccion: result.data.direccion,
            telefono: result.data.telefono
        }
    })

    return {
        success: true
    }
}

export async function updateStatusCliente(id: number) {
  try {
    const cliente = await prisma.cliente.findUnique({
      where: {
        id
      }
    });

    if (!cliente) {
      return {
        success: false
      };
    }

    await prisma.cliente.update({
      where: {
        id
      },
      data: {
        estatus: !cliente.estatus
      }
    });
    
    revalidatePath('/clientes')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function updateCliente(id: number, data: unknown) {
  const result = ClienteSchema.safeParse(data)
  if(!result.success) {
      return {
          errors: result.error.issues
      }
  }

  try {
    const cliente = await prisma.cliente.findUnique({
      where: {
        id
      }
    });

    if (!cliente) {
      return {
        success: false
      };
    }

    await prisma.cliente.update({
      where: {
        id
      },
      data: {
        nombre: result.data.nombre,
        direccion: result.data.direccion,
        telefono: result.data.telefono
      }
    });
    
    revalidatePath('/cliente')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function deleteCliente(id: number) {
    try {
        await prisma.cliente.delete({
            where: {
                id: id
            }
        })
    
        revalidatePath("/clientes")
    
        return {
            success: true
        }
        
    } catch (error) {
        return {
            success: false,
        }
    }
}