import AddClienteButton from "@/components/clientes/AddClienteButton";
import ClientesTable from "@/components/clientes/ClientesTable";
import AddEmpleadoButton from "@/components/empleados/AddEmpleadoButton";
import EmpleadosTable from "@/components/empleados/EmpleadosTable";
import Pagination from "@/components/ui/Pgination";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

async function clientesCount() {
  return await prisma.cliente.count()
}

async function getClientes(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize

  const cts = await prisma.cliente.findMany({
    take: pageSize,
    skip: skip,
  })
  return cts
}

export default async function page({searchParams}: {searchParams: Promise<{ page?: string }>}) {

    const params = await searchParams;
  
    const page = Number(params.page ?? "1");
  
    const pagex = page || 1
    const pageSize = 20
  
    if(pagex < 0 ) redirect('/clientes')
  
    const clientesData = await getClientes(pagex, pageSize)
    const totalClientesData = clientesCount()
    const [ clientes, totalClientes ] = await Promise.all([clientesData, totalClientesData])
    const totalPages = Math.ceil(totalClientes / pageSize)
  
    if(totalPages > 0 && pagex > totalPages) {
      redirect('/clientes')
    }

  return (
    <>
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
                <div className="shrink-0">
                    <h1 className="text-2xl font-bold text-slate-800">Control de Clientes</h1>
                </div>
                <div className="flex w-full justify-center sm:justify-end">
                  <SearchForm type={"clientes"} />
              </div>
            </div>

            <ClientesTable clientes={clientes} />
            <Pagination page={pagex} totalPages={totalPages} link={'/clientes'}/>
        </main>

        <AddClienteButton />
    </>
  )
}
