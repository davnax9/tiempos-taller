"use client"

import { createCliente, updateCliente } from "@/actions/clientes-actions"
import { createEmpleado, updateEmpleado } from "@/actions/empleado-actions"
import prisma from "@/lib/prisma"
import { Cliente } from "@/src/generated/prisma/client"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

type AddClienteFormPros = {
    cliente?: Cliente,
    onClose: () => void
}

export default function AddClienteForm({cliente, onClose}: AddClienteFormPros) {

  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {
    const data = {
        nombre: formData.get('nombre'),
        direccion: formData.get('direccion'),
        telefono: formData.get('telefono')
    }

    const response = await createCliente(data)
    if(response?.errors){
        response.errors.forEach(issue => {
            toast.error(issue.message)
        })
        return 
    }

    toast.success('Cliente creado correctamente')
    onClose()
    router.refresh()
  }

  const handleEditSubmit = async (formData: FormData) => {
    if (!cliente?.id) {
        toast.error("No se encontró al cliente a editar")
        return
    }

    const data = {
        nombre: formData.get('nombre'),
        direccion: formData.get('direccion'),
        telefono: formData.get('telefono')
    }

    const upd = await updateCliente(cliente.id, data)
    if(!upd.success){
        toast.error('Imposible actualizar cliente')
    } else {
        toast.success('Cliente actualizado')
    }
    onClose()
    router.refresh()
  }

  return (
    <div className="bg-white mt-2 px-5 py-2 rounded-xl shadow-md w-full mx-auto">
        <form action={cliente?.id ? handleEditSubmit : handleSubmit } className="space-y-6">
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="nombre">Nombre del cliente</label>
                <input id="nombre" name="nombre" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el nombre del cliente" defaultValue={cliente?.nombre}/>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="direccion">Dirección del cliente</label>
                <input id="direccion" name="direccion" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el nombre del cliente" defaultValue={cliente?.direccion}/>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="telefono">Telefono del cliente</label>
                <input id="telefono" name="telefono" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el telefono del cliente" defaultValue={cliente?.telefono}/>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold uppercase text-slate-600
                    transition hover:bg-slate-100 hover:text-slate-800">
                    Cancelar
                </button>
                <input type="submit" value={cliente?.id ? 'Editar' : 'Agregar'} className="rounded-lg bg-green-700 px-8 py-3 text-sm font-bold uppercase text-white shadow-sm transition cursor-pointer
                    hover:bg-green-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"/>
            </div>
        </form>
    </div>
  )
}
