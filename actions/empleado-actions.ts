"use server"

import prisma from "@/lib/prisma"
import { EmpleadoSchema, SucursalSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

export async function createEmpleado(data: unknown) {
    const result = EmpleadoSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.empleado.create({
        data: {
            nombre: result.data.nombre,
            puesto: result.data.puesto,
            sucursalId: result.data.sucursalId
        }
    })

    return {
        success: true
    }
}

export async function updateStatusEmpleado(id: number) {
  try {
    const empleado = await prisma.empleado.findUnique({
      where: {
        id
      }
    });

    if (!empleado) {
      return {
        success: false
      };
    }

    await prisma.empleado.update({
      where: {
        id
      },
      data: {
        estatus: !empleado.estatus
      }
    });
    
    revalidatePath('/empleados')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function updateEmpleado(id: number, data: unknown) {
  const result = EmpleadoSchema.safeParse(data)
  if(!result.success) {
      return {
          errors: result.error.issues
      }
  }

  try {
    const empleado = await prisma.empleado.findUnique({
      where: {
        id
      }
    });

    if (!empleado) {
      return {
        success: false
      };
    }

    await prisma.empleado.update({
      where: {
        id
      },
      data: {
        nombre: result.data.nombre,
        puesto: result.data.puesto,
        sucursalId: result.data.sucursalId
      }
    });
    
    revalidatePath('/sucursal')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function deleteEmpleado(id: number) {
    try {
        await prisma.empleado.delete({
            where: {
                id: id
            }
        })
    
        revalidatePath("/empleados")
    
        return {
            success: true
        }
        
    } catch (error) {
        return {
            success: false,
        }
    }
}