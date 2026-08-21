"use client"

import { Cliente } from '@/src/generated/prisma/client';
import { CheckIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/solid';
import { useState } from 'react'
import { toast } from 'react-toastify';
import ConfirmDialog from '../ui/ConfirmDialog';
import Modal from '../ui/Modal';
import AddClienteForm from './AddClienteForm';
import { deleteCliente, updateStatusCliente } from '@/actions/clientes-actions';

type ClientesTableProps = {
    clientes: Cliente[]
}

export default function ClientesTable({clientes}: ClientesTableProps) {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCteId, setSelectedCteId] = useState<number | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);

  const handleDeleteClick = async() => {
    if (!selectedCteId) return

    const result = await deleteCliente(selectedCteId)

    if (!result.success) {
        toast.error("No se pudo eliminar al cliente")
        return
    }

    toast.success("Cliente eliminado correctamente")
  }

  const handleMarkClick = async(id:number) => {
    const upd = await updateStatusCliente(id)
    if(!upd.success){
        toast.error('Imposible actualizar estatus del cliente')
    } else {
        toast.success('Estatus del cliente actualizado')
    }
  }

  return (
    <>
        {/* <div className="mx-auto mt-8 w-full px-4 sm:px-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"> */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Nombre</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Dirección</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Telefono</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Estatus</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700"><span className="sr-only">Acciones</span>Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {clientes.map(cliente => (
                            <tr key={cliente.id}>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {cliente.nombre}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {cliente.direccion}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {cliente.telefono}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                    {cliente.estatus ? (
                                        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                                        Inactivo
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                        Activo
                                        </span>
                                    )}
                                </td>
                                <td className="whitespace-nowrap px-2 py-2">
                                    <div className="flex gap-4">
                                        <button type='button' className="text-indigo-600 hover:text-indigo-800"onClick={() => {
                                                setSelectedCliente(cliente);
                                                setIsEditOpen(true);
                                            }}><PencilSquareIcon className='w-4 h-4' />
                                        </button>
                                        <CheckIcon onClick={() => handleMarkClick(cliente.id)} className='w-4 h-4 text-amber-500 hover:text-amber-600' />
                                        <button className="text-red-600 hover:text-red-800" onClick={() => {
                                                setSelectedCteId(cliente.id);
                                                setIsDeleteOpen(true);
                                            }}><TrashIcon className='w-4 h-4' />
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
            isOpen={isDeleteOpen}
            title="Eliminar Empleado"
            message="¿Estás seguro de eliminar este empleado? Esta acción no se puede deshacer."
            confirmText="Eliminar"
            cancelText="Cancelar"
            onClose={() => {
                setIsDeleteOpen(false);
                setSelectedCteId(null);
            }}
            onConfirm={handleDeleteClick}
        />

        <Modal isOpen={isEditOpen} onClose={() => {
                setIsEditOpen(false);
                setSelectedCliente(null);
            }}
            title="Editar sucursal"
            >
            {selectedCliente && (
                <AddClienteForm
                    cliente={selectedCliente}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedCliente(null);
                    }}
                />
            )}
        </Modal>
    </>
  )
}
