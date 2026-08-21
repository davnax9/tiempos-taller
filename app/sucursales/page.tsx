import { redirect } from 'next/navigation'
import SucursalesTable from '@/components/sucursales/SucursalesTable';
import prisma from '@/lib/prisma';
import AddSucursalButton from '@/components/sucursales/AddSucursalButton';
import Pagination from '@/components/ui/Pgination';
import SearchForm from '@/components/ui/SearchForm';
import { requireAdmin } from '@/src/helpers/auth';


async function sucursalCount() {
  return await prisma.sucursal.count()
}

async function getSucursals(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize

  const cars = await prisma.sucursal.findMany({
    take: pageSize,
    skip: skip,
  })
  return cars
}

export default async function page({searchParams}: {searchParams: Promise<{ page?: string }>}) {

  await requireAdmin()

  const params = await searchParams;

  const page = Number(params.page ?? "1");

  const pagex = page || 1
  const pageSize = 20

  if(pagex < 0 ) redirect('/sucursal')

  const sucursalesData = await getSucursals(pagex, pageSize)
  const totalSucursalesData = sucursalCount()
  const [ sucursales, totalSucursales ] = await Promise.all([sucursalesData, totalSucursalesData])
  const totalPages = Math.ceil(totalSucursales / pageSize)

  if(totalPages > 0 && pagex > totalPages) {
    redirect('/sucursales')
  }

  return (
    <>
      <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between gap-4">
              <div className="shrink-0">
                  <h1 className="text-2xl font-bold text-slate-800">Control de Sucursales</h1>
              </div>
              <div className="flex w-full justify-center sm:justify-end">
                <SearchForm type={"sucursales"}/>
            </div>
          </div>

          <SucursalesTable sucursales={sucursales}/>
          <Pagination page={pagex} totalPages={totalPages} link={'/clientes'}/>
      </main>

      <AddSucursalButton />
    </>
  )
}
