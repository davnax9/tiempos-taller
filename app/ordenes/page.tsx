import AddOrdenesButton from "@/components/ordenes/AddOrdenesButton";
import OrdenesTable from "@/components/ordenes/OrdenesTable";
import Pagination from "@/components/ui/Pgination";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/src/helpers/auth";
import { getEmpleadoSucursalFilter, getSucursalFilter } from "@/src/helpers/sucursalFilter";
import { redirect } from "next/navigation";

async function getEmpleados(session: Awaited<ReturnType<typeof requireAuth>>){
    const filtroSucursal = getEmpleadoSucursalFilter(session)

    return await prisma.empleado.findMany({
        where: {
            estatus: false,
            ...filtroSucursal
        }
    })
}

async function getClientes(){
    return await prisma.cliente.findMany({
        where: {
            estatus: false
        }
    })
}

async function ordenesCount(session: Awaited<ReturnType<typeof requireAuth>>) {
  const filtroSucursal = getSucursalFilter(session)

  return await prisma.trabajo.count({
    where: {
        estatus: false,
        ...filtroSucursal
    }
  })
}

async function getOrdenes(page: number, pageSize: number, session: Awaited<ReturnType<typeof requireAuth>>) {

  const filtroSucursal = getSucursalFilter(session)

  const skip = (page - 1) * pageSize

  const emps = await prisma.trabajo.findMany({
    take: pageSize,
    skip: skip,
    include: {
        empleado: true,
        cliente: true
    },
    where: {
        estatus: false,
        ...filtroSucursal,
    }
  })
  return emps
}

export default async function page({searchParams}: {searchParams: Promise<{ page?: string }>}) {

    const session = await requireAuth()
    
    if (!session) {
        redirect("/login")
    }

    const clientes = await getClientes()
    const empleados = await getEmpleados(session)
    
    const params = await searchParams;   

    const page = Number(params.page ?? "1");

    const pagex = page || 1
    const pageSize = 20

    if(pagex < 0 ) redirect('/ordenes')

    const ordenesData = await getOrdenes(pagex, pageSize, session)
    const totalOrdenesData = ordenesCount(session)
    const [ ordenes, totalOrdenes ] = await Promise.all([ordenesData, totalOrdenesData])
    const totalPages = Math.ceil(totalOrdenes / pageSize)

    if(totalPages > 0 && pagex > totalPages) {
        redirect('/ordenes')
    }

  return (
    <>
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
                <div className="shrink-0">
                    <h1 className="text-2xl font-bold text-slate-800">Ordenes de Trabajo en proceso</h1>
                </div>
                <div className="flex w-full justify-center sm:justify-end">
                    <SearchForm type={"ordenes"} />
                </div>
            </div>

            <OrdenesTable ordenes={ordenes} empleados={empleados} clientes={clientes} />
            <Pagination page={pagex} totalPages={totalPages} link={'/clientes'}/>
        </main>

        <AddOrdenesButton clientes={clientes} empleados={empleados} />
    </>
  )
}
