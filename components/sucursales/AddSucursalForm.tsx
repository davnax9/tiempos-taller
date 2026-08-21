"use client"

import { createSucursal, updateSucursal } from "@/actions/sucural-actions"
import { Sucursal } from "@/src/generated/prisma/client"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

type AddSucursalFormPros = {
    sucursal?: Sucursal,
    onClose: () => void
}

export default function AddSucursalForm({sucursal, onClose}: AddSucursalFormPros) {

  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {

    const data = {
        name: formData.get('name'),
    }

    const response = await createSucursal(data)
    if(response?.errors){
        response.errors.forEach(issue => {
            toast.error(issue.message)
        })
        return 
    }

    toast.success('Sucursal creada correctamente')
    onClose()
    router.refresh()
  }

  const handleEditSubmit = async (formData: FormData) => {
    if (!sucursal?.id) {
        toast.error("No se encontró la sucursal a editar")
        return
    }

    const data = {
        name: formData.get('name')
    }

    const upd = await updateSucursal(sucursal.id, data)
    if(!upd.success){
        toast.error('Imposible actualizar sucursal')
    } else {
        toast.success('Sucursal actualizada')
    }
    onClose()
    router.refresh()
  }

  return (
    <div className="bg-white mt-2 px-5 py-2 rounded-xl shadow-md w-full mx-auto">
        <form action={sucursal?.id ? handleEditSubmit : handleSubmit } className="space-y-6">

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="name">Nombre de la sucursal</label>

                <input id="name" name="name" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el nombre de la sucursal" defaultValue={sucursal?.name}/>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">

                <button type="button" onClick={onClose} className="flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold uppercase text-slate-600
                    transition hover:bg-slate-100 hover:text-slate-800">
                    Cancelar
                </button>

                <input type="submit" value={sucursal?.id ? 'Editar' : 'Agregar'} className="rounded-lg bg-green-700 px-8 py-3 text-sm font-bold uppercase text-white shadow-sm transition cursor-pointer
                    hover:bg-green-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"/>
            </div>
        </form>
    </div>
  )
}
