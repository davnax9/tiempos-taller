import ClientesTable from "@/components/clientes/ClientesTable";
import clientesTable from "@/components/empleados/EmpleadosTable";
import SucursalesTable from "@/components/sucursales/SucursalesTable";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";

async function searchClientes(search: string) {
    const clientes = await prisma.cliente.findMany({
        where: {
            nombre: {
                contains: search,
                mode: 'insensitive'
            }
        }
    })
    return clientes
}

export default async function SearchPage({searchParams}: { searchParams: Promise<{ search?: string }>}){

    const params = await searchParams

    const clientes = await searchClientes(params.search ?? "")

    return (
        <>
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold my-2 mx-2 text-black text-center">Control de clientes</h1>
            <h1 className="text-2xl my-10">Resultados de búsqueda: {params.search}</h1>
            <div className="flex flex-col lg:flex-row lg:justify-end gap-5">
                <SearchForm type={"clientes"} />
            </div>

            {clientes.length ? <ClientesTable clientes={clientes} /> : <p className="text-center text-lg">No hay resultados</p>}
        </>
    )
}