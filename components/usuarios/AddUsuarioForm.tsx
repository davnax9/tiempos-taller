"use client";

import { useState } from "react";
import { Sucursal, Usuario } from "@/src/generated/prisma/client";
import { createUsuario, UpdateUsuario } from "@/actions/usuarios-actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import SearchableSelect from "../ui/SearchableSelect";

type UsuarioFormProps = {
  user?: Usuario
  sucursales: Sucursal[]
  onClose: () => void;
}

export default function AddUsuarioForm({user, sucursales, onClose}: UsuarioFormProps) {
  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {
    const data = {
      nombre: formData.get('nombre'),
      usuario: formData.get('usuario'),
      password: formData.get('password'),
      rol: formData.get('rol'),
      sucursalId: formData.get('sucursalId')
    }   

        const response = await createUsuario(data)
        if(response?.errors){
            response.errors.forEach(issue => {
                toast.error(issue.message)
            })
            return 
        }

        toast.success('Usuario creado correctamente')
        onClose()
        router.refresh()
  }

  const handleEditSubmit = async(formData: FormData) => {
    if (!user?.id) {
        toast.error("No se encontró al usuario a editar")
        return
    }

    const data = {
        nombre: formData.get('nombre'),
        usuario: formData.get('usuario'),
        rol: formData.get('rol'),
        sucursalId: formData.get('sucursalId')
    }

    const upd = await UpdateUsuario(user.id, data)
    if(!upd.success){
        toast.error('Imposible actualizar usuario')
    } else {
        toast.success('Usuario actualizado')
    }
    onClose()
    router.refresh()
  }

  return (
    // <form onSubmit={user ? handleEditSubmit : handleSubmit} className="space-y-5">
    <div className="bg-white mt-2 px-5 py-2 rounded-xl shadow-md w-full mx-auto">
      <form action={user ? handleEditSubmit : handleSubmit} className="space-y-5">
        {/* Nombre */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Nombre</label>
          <input id="nombre" name="nombre" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            placeholder="Nombre del usuario" defaultValue={user?.nombre}
          />
        </div>

        {/* Usuario */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Usuario</label>
          <input id="usuario" name="usuario" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            placeholder="Nombre de acceso" defaultValue={user?.usuario}
          />
        </div>

        {/* Contraseña */}
        {!user && (
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Contraseña</label>
            <input id="password" name="password" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              placeholder="Contraseña"
            />
          </div>
        )}

        {/* Rol */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Rol</label>
          <select defaultValue={user?.rol} name="rol" className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100">
            <option value="USUARIO">Usuario</option>
            <option value="ADMIN">Administrador</option>
          </select>
        </div>

        <SearchableSelect
            name="sucursalId"
            label="Sucursal"
            items={sucursales}
            valueKey="id"
            labelKey="name"
            defaultValue={user?.sucursalId ?? ""}
            placeholder="Buscar sucursal..."
        />

        {/* Botones */}
        <div className="flex justify-end gap-3 pt-3">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Cancelar</button>
          <button type="submit" className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50">
            {user ? "Editar" : "Crear"}
          </button>
        </div>
      </form>
    </div>
  )
}