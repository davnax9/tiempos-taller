import OrdenesTable from "@/components/ordenes/OrdenesTable";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/src/helpers/auth";
import { getEmpleadoSucursalFilter, getSucursalFilter } from "@/src/helpers/sucursalFilter";
import { redirect } from "next/navigation";

async function searchOrdenes(search: string, session: Awaited<ReturnType<typeof requireAuth>>) {
    const filtroSucursal = getSucursalFilter(session)

    const ordenes = await prisma.trabajo.findMany({
        include: {
            cliente: true,
            empleado: true
        },
        where: {
            ...filtroSucursal,
            OR: [
                {
                cliente: {
                    nombre: {
                    contains: search,
                    mode: 'insensitive'
                    }
                }
                },
                {
                empleado: {
                    nombre: {
                    contains: search,
                    mode: 'insensitive'
                    }
                }
                }
            ]
        }
    })
    return ordenes
}

async function getEmpleados(session: Awaited<ReturnType<typeof requireAuth>>){
    const filtroSucursal = getEmpleadoSucursalFilter(session)

   const empleados = await prisma.empleado.findMany({
        where: {
            estatus: false,
            ...filtroSucursal
        }
    })
    return empleados 
}

async function getClientes(){
   const clientes = await prisma.cliente.findMany({
        where: {
            estatus: false
        }
    })
    return clientes 
}

export default async function SearchPage({searchParams}: { searchParams: Promise<{ search?: string }>}){
    const session = await requireAuth()
        
    if (!session) {
        redirect("/login")
    }

    const params = await searchParams

    const empleados = await getEmpleados(session)
    const clientes = await getClientes()

    const ordenes = await searchOrdenes(params.search ?? "", session)

    return (
        <>
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold my-2 mx-2 text-black text-center">Ordenes de Trabajo en proceso</h1>
            <h1 className="text-2xl my-10">Resultados de búsqueda: {params.search}</h1>
            <div className="flex flex-col lg:flex-row lg:justify-end gap-5">
                <SearchForm type={"ordenes"} />
            </div>

            {ordenes.length ? <OrdenesTable ordenes={ordenes} empleados={empleados} clientes={clientes} /> : <p className="text-center text-lg">No hay resultados</p>}
        </>
    )
}