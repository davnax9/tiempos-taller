import EmpleadosTable from "@/components/empleados/EmpleadosTable";
import SucursalesTable from "@/components/sucursales/SucursalesTable";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/src/helpers/auth";
import { getEmpleadoSucursalFilter } from "@/src/helpers/sucursalFilter";

async function searchEmpleados(search: string, session: Awaited<ReturnType<typeof requireAuth>>) {
    const filtroSucursal = getEmpleadoSucursalFilter(session)

    const empleados = await prisma.empleado.findMany({
        where: {
            nombre: {
                contains: search,
                mode: 'insensitive'
            },
            ...filtroSucursal
        },
        include: {
            sucursal: true
        }
    })
    return empleados
}

async function getSucursales(){
    return await prisma.sucursal.findMany()
}

export default async function SearchPage({searchParams}: { searchParams: Promise<{ search?: string }>}){
    const session = await requireAuth()

    const params = await searchParams

    const empleados = await searchEmpleados(params.search ?? "", session)

    const sucursales = await getSucursales()

    return (
        <>
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold my-2 mx-2 text-black text-center">Control de empleados</h1>
            <h1 className="text-2xl my-10">Resultados de búsqueda: {params.search}</h1>
            <div className="flex flex-col lg:flex-row lg:justify-end gap-5">
                <SearchForm type={"empleados"} />
            </div>

            {empleados.length ? <EmpleadosTable empleados={empleados} sucursales={sucursales} /> : <p className="text-center text-lg">No hay resultados</p>}
        </>
    )
}