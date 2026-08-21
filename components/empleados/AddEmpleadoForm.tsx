"use client"

import { createEmpleado, updateEmpleado } from "@/actions/empleado-actions"
import { Empleado, Sucursal } from "@/src/generated/prisma/client"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import SearchableSelect from "../ui/SearchableSelect"

type AddEmpleadoFormPros = {
    empleado?: Empleado,
    onClose: () => void,
    sucursales: Sucursal[]
}

export default function AddEmpleadoForm({empleado, onClose, sucursales}: AddEmpleadoFormPros) {

  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {
    const data = {
        nombre: formData.get('nombre'),
        puesto: formData.get('puesto'),
        sucursalId: formData.get('sucursalId')
    }

    const response = await createEmpleado(data)
    console.log(response)
    if(response?.errors){
        response.errors.forEach(issue => {
            toast.error(issue.message)
        })
        return 
    }

    toast.success('Empleado creado correctamente')
    onClose()
    router.refresh()
  }

  const handleEditSubmit = async (formData: FormData) => {
    if (!empleado?.id) {
        toast.error("No se encontró al empleado a editar")
        return
    }

    const data = {
        nombre: formData.get('nombre'),
        puesto: formData.get('puesto'),
        sucursalId: formData.get('sucursalId')
    }

    const upd = await updateEmpleado(empleado.id, data)
    if(!upd.success){
        toast.error('Imposible actualizar empleado')
    } else {
        toast.success('Empleado actualizado')
    }
    onClose()
    router.refresh()
  }

  return (
    <div className="bg-white mt-2 px-5 py-2 rounded-xl shadow-md w-full mx-auto">
        <form action={empleado?.id ? handleEditSubmit : handleSubmit } className="space-y-6">
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="nombre">Nombre del empleado</label>
                <input id="nombre" name="nombre" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el nombre del empleado" defaultValue={empleado?.nombre}/>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="puesto">Puesto del empleado</label>
                <input id="puesto" name="puesto" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400
                    outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100" placeholder="Ingresa el nombre del empleado" defaultValue={empleado?.puesto}/>
            </div>
            <SearchableSelect
                name="sucursalId"
                label="Sucursal"
                items={sucursales}
                valueKey="id"
                labelKey="name"
                defaultValue={empleado?.sucursalId}
                placeholder="Buscar sucursal..."
            />

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold uppercase text-slate-600
                    transition hover:bg-slate-100 hover:text-slate-800">
                    Cancelar
                </button>
                <input type="submit" value={empleado?.id ? 'Editar' : 'Agregar'} className="rounded-lg bg-green-700 px-8 py-3 text-sm font-bold uppercase text-white shadow-sm transition cursor-pointer
                    hover:bg-green-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"/>
            </div>
        </form>
    </div>
  )
}
