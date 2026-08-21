"use server"

import prisma from "@/lib/prisma"
import { requireAdmin } from "@/src/helpers/auth";
import { SucursalSchema } from "@/src/schemas"

export async function createSucursal(data: unknown) {
    const session = await requireAdmin();
    const result = SucursalSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.sucursal.create({
        data: {
            name: result.data.name
        }
    })

    return {
        success: true
    }
}

import { revalidatePath } from "next/cache"

export async function updateStatusSucursal(id: number) {
  try {
    const sucursal = await prisma.sucursal.findUnique({
      where: {
        id
      }
    });

    if (!sucursal) {
      return {
        success: false
      };
    }

    await prisma.sucursal.update({
      where: {
        id
      },
      data: {
        estatus: !sucursal.estatus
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

export async function updateSucursal(id: number, data: unknown) {
  const result = SucursalSchema.safeParse(data)
  if(!result.success) {
      return {
          errors: result.error.issues
      }
  }

  try {
    const sucursal = await prisma.sucursal.findUnique({
      where: {
        id
      }
    });

    if (!sucursal) {
      return {
        success: false
      };
    }

    await prisma.sucursal.update({
      where: {
        id
      },
      data: {
        name: result.data.name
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

export async function deleteSucursal(id: number) {
    try {
        await prisma.sucursal.delete({
            where: {
                id: id
            }
        })
    
        revalidatePath("/sucursales")
    
        return {
            success: true
        }
        
    } catch (error) {
        return {
            success: false,
        }
    }
}