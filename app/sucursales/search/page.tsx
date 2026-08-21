import SucursalesTable from "@/components/sucursales/SucursalesTable";
import SearchForm from "@/components/ui/SearchForm";
import prisma from "@/lib/prisma";

async function searchSucursales(search: string) {
    const sucursales = await prisma.sucursal.findMany({
        where: {
            name: {
                contains: search,
                mode: 'insensitive'
            }
        }
    })
    return sucursales
}

export default async function SearchPage({searchParams}: { searchParams: Promise<{ search?: string }>}){

    const params = await searchParams

    const sucursales = await searchSucursales(params.search ?? "")

    return (
        <>
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold my-2 mx-2 text-black text-center">Control de Sucursales</h1>
            <h1 className="text-2xl my-10">Resultados de búsqueda: {params.search}</h1>
            <div className="flex flex-col lg:flex-row lg:justify-end gap-5">
                <SearchForm type={"sucursales"} />
            </div>

            {sucursales.length ? <SucursalesTable sucursales={sucursales} /> : <p className="text-center text-lg">No hay resultados</p>}
        </>
    )
}