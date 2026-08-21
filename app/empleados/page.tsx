import AddEmpleadoButton from "@/components/empleados/AddEmpleadoButton";
import EmpleadosTable from "@/components/empleados/EmpleadosTable";
import Pagination from "@/components/ui/Pgination";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/src/helpers/auth";
import { getEmpleadoSucursalFilter,  } from "@/src/helpers/sucursalFilter";
import { redirect } from "next/navigation";

async function getSucursales(){
    return await prisma.sucursal.findMany()
}

async function empleadosCount(session: Awaited<ReturnType<typeof requireAuth>>) {
  const filtroSucursal = getEmpleadoSucursalFilter(session)
  return await prisma.empleado.count({
    where: {
      ...filtroSucursal
    }
  })
}

async function getEmpleados(page: number, pageSize: number, session: Awaited<ReturnType<typeof requireAuth>>) {
  const filtroSucursal = getEmpleadoSucursalFilter(session)

  const skip = (page - 1) * pageSize

  const emps = await prisma.empleado.findMany({
    take: pageSize,
    skip: skip,
    where: {
      ...filtroSucursal
    },
    include: {
        sucursal: true
    }
  })
  return emps
}

export default async function page({searchParams}: {searchParams: Promise<{ page?: string }>}) {
    const session = await requireAuth()
        
    if (!session) {
        redirect("/login")
    }

    const params = await searchParams;

    const sucursales = await getSucursales()
  
    const page = Number(params.page ?? "1");
  
    const pagex = page || 1
    const pageSize = 20
  
    if(pagex < 0 ) redirect('/empleados')
  
    const empleadosData = await getEmpleados(pagex, pageSize, session)
    const totalEmpleadosData = empleadosCount(session)
    const [ empleados, totalEmpleados ] = await Promise.all([empleadosData, totalEmpleadosData])
    const totalPages = Math.ceil(totalEmpleados / pageSize)
  
    if(totalPages > 0 && pagex > totalPages) {
      redirect('/empleados')
    }

  return (
    <>
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
                <div className="shrink-0">
                    <h1 className="text-2xl font-bold text-slate-800">Control de Empleados</h1>
                </div>
                <div className="flex w-full justify-center sm:justify-end">
                  <SearchForm type={"empleados"} />
              </div>
            </div>

            <EmpleadosTable empleados={empleados} sucursales={sucursales}/>
            <Pagination page={pagex} totalPages={totalPages} link={'/clientes'}/>
        </main>

        <AddEmpleadoButton sucursales={sucursales} />
    </>
  )
}
