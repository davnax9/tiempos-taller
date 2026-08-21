"use server"

import prisma from "@/lib/prisma"
import { requireAuth } from "@/src/helpers/auth"
import { canAccessEmpleado, canAccessTrabajo } from "@/src/helpers/sucursalFilter"
import { OrdenesSchema, OrdenDetailSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

export async function createOrdenes(data: unknown) {
    const result = OrdenesSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    try {

      const session = await requireAuth();

      const puedeAccederEmpleado = await canAccessEmpleado(result.data.empleadoId, session)

      if (!puedeAccederEmpleado) {
        return {
          success: false,
          error: "El empleado no pertenece a tu sucursal.",
        };
      }
      
      await prisma.trabajo.create({
        data: {
            ot: result.data.ot,
            clienteId: result.data.clienteId,
            empleadoId: result.data.empleadoId
        }
      })

      revalidatePath("/ordenes");

      return {
        success: true,
      };

    } catch(error){
      console.error(error);

      return {
        success: false,
      };
    }
}

export async function updateStatusOrden(id: number) {
  try {
    const session = await requireAuth()

    const puedeAcceder = await canAccessTrabajo(id, session)

    if (!puedeAcceder) {
      return {
        success: false,
        error: "No tienes permiso para modificar esta orden.",
      }
    }

    const trabajo = await prisma.trabajo.findUnique({
      where: {
        id
      }
    });

    if (!trabajo) {
      return {
        success: false
      };
    }

    await prisma.trabajo.update({
      where: {
        id
      },
      data: {
        estatus: !trabajo.estatus,
        fechaFin: !trabajo.estatus ? new Date() : null,
      }
    });
    
    revalidatePath('/ordenes')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function updateOrden(id: number, data: unknown) {
  const result = OrdenesSchema.safeParse(data)
  if(!result.success) {
      return {
          errors: result.error.issues
      }
  }

  try {
    const session = await requireAuth();

    const puedeAcceder = await canAccessTrabajo(
      id,
      session
    );

    if (!puedeAcceder) {
      return {
        success: false,
        error: "No tienes permiso para modificar esta orden.",
      };
    }

    const puedeAccederEmpleado = await canAccessEmpleado(result.data.empleadoId, session);

    if (!puedeAccederEmpleado) {
      return {
        success: false,
        error: "El empleado no pertenece a tu sucursal.",
      }
    }

    const orden = await prisma.trabajo.findUnique({
      where: {
        id
      }
    });

    if (!orden) {
      return {
        success: false
      };
    }

    await prisma.trabajo.update({
      where: {
        id
      },
      data: {
        ot: result.data.ot,
        clienteId: result.data.clienteId,
        empleadoId: result.data.empleadoId
      }
    });
    
    revalidatePath('/ordenes')

    return {
      success: true
    };
    

  } catch (error) {
    return {
      success: false
    };
  }
}

export async function deleteOrden(id: number) {
    try {
        const session = await requireAuth();

        const puedeAcceder = await canAccessTrabajo(
          id,
          session
        );

        if (!puedeAcceder) {
          return {
            success: false,
            error: "No tienes permiso para eliminar esta orden.",
          };
        }

        await prisma.trabajo.delete({
            where: {
                id: id
            }
        })
    
        revalidatePath("/ordenes")
    
        return {
            success: true
        }
        
    } catch (error) {
        return {
            success: false,
        }
    }
}

export async function createDetailsOrdenes(data: unknown) {
    const result = OrdenDetailSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    const session = await requireAuth();

    const puedeAcceder = await canAccessTrabajo(
      result.data.trabajoId,
      session
    );

    if (!puedeAcceder) {
      return {
        success: false,
        error: "No tienes permiso para agregar detalles a esta orden.",
      };
    }

    await prisma.detallesTrabajo.create({
        data: {
            comentarios: result.data.comentarios,
            trabajoId: result.data.trabajoId,
        }
    })

    return {
        success: true
    }
}

export async function getDetallesOrden(id: number) {
  try {

    const session = await requireAuth();

    const puedeAcceder = await canAccessTrabajo(
      id,
      session
    );

    if (!puedeAcceder) {
      return {
        success: false,
        detalles: [],
      };
    }

    const detalles = await prisma.detallesTrabajo.findMany({
      where: {
        trabajoId: id
      },
      orderBy: {
        id: "asc"
      }
    })

    return {
      success: true,
      detalles
    }

  } catch (error) {

    console.error(error)

    return {
      success: false,
      detalles: []
    }
  }
}