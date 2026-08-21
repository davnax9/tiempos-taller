import { DetallesTrabajo, Trabajo } from "@/src/generated/prisma/client"
import { formatDateTime } from "@/src/utils"

type GetDetailsOrderFormProps = {
  orden: Trabajo
  detalles: DetallesTrabajo[]
  isLoading: boolean
  onClose: () => void
}

export default function GetDetailsOrderForm({orden, detalles, isLoading, onClose}: GetDetailsOrderFormProps) {

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-green-700" />
        <p className="mt-4 text-sm text-slate-500">Cargando detalles...</p>
      </div>
    )
  }

  if (detalles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 rounded-full bg-slate-100 p-4">
          <svg className="h-8 w-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
        </div>
        <h3 className="text-base font-semibold text-slate-700">Sin detalles registrados</h3>
        <p className="mt-1 text-sm text-slate-500">Esta orden todavía no tiene detalles de trabajo.</p>
      </div>
    )
  }

  return (
    <>
        <div className="space-y-4">
            {/* Resumen */}
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-5 py-4">
                <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Detalles de trabajo</p>
                <p className="mt-1 text-sm text-slate-700">Información registrada en esta orden</p>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">{detalles.length}</span>
            </div>

            {/* Detalles */}
            <div className="space-y-3">
                {detalles.map((detalle, index) => (
                <div key={detalle.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                    {/* Encabezado */}
                    <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-sm font-bold text-green-700">{index + 1}</div>
                        <div>
                        <p className="text-sm font-semibold text-slate-800">Detalle #{index + 1}</p>
                        <p className="text-xs text-slate-500">Trabajo registrado</p>
                        </div>
                    </div>
                    </div>

                    {/* Información */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-lg bg-slate-50 p-3 sm:col-span-2">
                        <p className="text-xs font-medium text-slate-500">Descripción</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">{detalle.comentarios}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs font-medium text-slate-500">Fecha</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">{formatDateTime(detalle.fecha)}</p>
                    </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
    </>
  )
}
