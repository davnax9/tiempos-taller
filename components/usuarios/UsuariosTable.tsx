"use client"

import { toggleUsuario } from "@/actions/usuarios-actions";
import { Sucursal, Usuario } from "@/src/generated/prisma/client"
import { CheckIcon, FingerPrintIcon, PencilSquareIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { toast } from "react-toastify";
import ConfirmDialog from "../ui/ConfirmDialog";
import ResetPasswordForm from "./ResetPasswordForm";
import Modal from "../ui/Modal";
import AddUsuarioForm from "./AddUsuarioForm";

type UsuariosTableProps = {
    usuarios: (Usuario & {
        sucursal: Sucursal | null;
    })[];
    sucursales: Sucursal[]
}

export default function UsuariosTable({usuarios, sucursales}: UsuariosTableProps) {
  const handleToggleUsuario = async (id: number) => {
    const result = await toggleUsuario(id)

    if (!result.success) {
        toast.error(result.message)
        return
    }

    toast.success(result.message)
  }

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedUsuarioId, setSelectedUsuarioId] = useState<number | null>(null)
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false)
  const [selectedUsuario, setSelectedUsuario] = useState<Usuario | null>(null)
  const [isEditOpen, setIsEditOpen] = useState(false)

  return (
    <>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Nombre</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Usuario</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Rol</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Sucursal</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Estatus</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Acciones</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {usuarios.map((usuario) => (
                            <tr key={usuario.id}>
                                <td className="px-6 py-4 text-sm font-medium text-slate-800">{usuario.nombre}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{usuario.usuario}</td>
                                <td className="px-6 py-4">
                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${usuario.rol === "ADMIN" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                                        {usuario.rol}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{usuario.sucursal?.name ?? "Todas"}</td>
                                <td className="px-6 py-4">
                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${usuario.estatus ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                        {usuario.estatus ? "Activo" : "Inactivo"}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-3">
                                        <button type="button" onClick={() => {setSelectedUsuario(usuario); setIsEditOpen(true);}} className="text-indigo-600 hover:text-indigo-800"><PencilSquareIcon className='w-4 h-4' /></button>
                                        <button type="button" onClick={() => {setSelectedUsuario(usuario); setIsResetPasswordOpen(true)}} className="text-amber-600 hover:text-amber-800"><FingerPrintIcon className='w-4 h-4' /></button>
                                        <button type="button" onClick={() => {setSelectedUsuarioId(usuario.id); setIsConfirmOpen(true)}} 
                                            className={usuario.estatus ? 'text-red-700 hover:bg-red-200' : 'text-green-700 hover:bg-green-200'}>
                                                {usuario.estatus ? <XMarkIcon className='w-4 h-4' /> : <CheckIcon className='w-4 h-4' />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <ConfirmDialog
            isOpen={isConfirmOpen}
            title="Cambiar estado del usuario"
            message="¿Estás seguro de cambiar el estado de este usuario?"
            confirmText="Continuar"
            cancelText="Cancelar"
            onClose={() => {
                setIsConfirmOpen(false);
                setSelectedUsuarioId(null);
            }}
            onConfirm={async () => {
                if (!selectedUsuarioId) return;
                await handleToggleUsuario(selectedUsuarioId);
                setIsConfirmOpen(false);
                setSelectedUsuarioId(null);
            }}
        />

        <Modal isOpen={isResetPasswordOpen} onClose={() => {
                setIsResetPasswordOpen(false)
                setSelectedUsuario(null)
            }}
            title="Restablecer contraseña"
        >
            {selectedUsuario && (
                <ResetPasswordForm usuarioId={selectedUsuario.id} usuarioNombre={selectedUsuario.nombre}
                    onClose={() => {
                        setIsResetPasswordOpen(false)
                        setSelectedUsuario(null)
                    }}
                />
            )}
        </Modal>

        <Modal isOpen={isEditOpen} onClose={() => {
                setIsEditOpen(false);
                setSelectedUsuario(null);
            }}
            title="Editar sucursal"
            >
            {selectedUsuario && (
                <AddUsuarioForm
                    user={selectedUsuario}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedUsuario(null);
                    }}
                    sucursales={sucursales}
                />
            )}
        </Modal>
    </>
  )
}
