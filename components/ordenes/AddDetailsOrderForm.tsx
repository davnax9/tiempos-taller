import { Trabajo } from "@/src/generated/prisma/client"
import SearchableSelect from "../ui/SearchableSelect"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import { createDetailsOrdenes } from "@/actions/ordenes-actions"

type AddDetailsOrderFormPros = {
    orden: Trabajo,
    onClose: () => void,
}

export default function AddDetailsOrderForm({orden, onClose}: AddDetailsOrderFormPros) {

    const router = useRouter()

    const handleSubmit = async (formData: FormData) => {
      const data = {
          comentarios: formData.get('comentarios'),
          trabajoId: orden.id,
      }
  
      const response = await createDetailsOrdenes(data)
      if(response?.errors){
          response.errors.forEach(issue => {
              toast.error(issue.message)
          })
          return 
      }
  
      toast.success('Orden creada correctamente')
      onClose()
      router.refresh()
    }

  return (
    <div className="bg-white mt-2 px-5 py-2 rounded-xl shadow-md w-full mx-auto">
        <form action={ handleSubmit } className="space-y-6">
            <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700" htmlFor="ot">Orden de trabajo: {orden.ot}</label>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="comentarios">Comentarios</label>
                <input id="comentarios" name="comentarios" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa un comentario"/>
            </div>
            {/* <SearchableSelect
                name="clienteId"
                label="Cliente"
                items={clientes}
                valueKey="id"
                labelKey="nombre"
                defaultValue={orden?.clienteId}
                placeholder="Buscar cliente..."
            /> */}

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold uppercase text-slate-600
                    transition hover:bg-slate-100 hover:text-slate-800">
                    Cancelar
                </button>
                <input type="submit" value={'Agregar'} className="rounded-lg bg-green-700 px-8 py-3 text-sm font-bold uppercase text-white shadow-sm transition cursor-pointer
                    hover:bg-green-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"/>
            </div>
        </form>
    </div>
  )
}
