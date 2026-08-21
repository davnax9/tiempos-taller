"use client"

import { Sucursal } from '@/src/generated/prisma/client';
import { CheckIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/solid';
import { useState } from 'react'
import { toast } from 'react-toastify';
import ConfirmDialog from '../ui/ConfirmDialog';
import Modal from '../ui/Modal';
import AddSucursalForm from './AddSucursalForm';
import { deleteSucursal, updateStatusSucursal } from '@/actions/sucural-actions';

type SucursalesTableProps = {
    sucursales: Sucursal[]
}

export default function SucursalesTable({sucursales}: SucursalesTableProps) {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedSucId, setSelectedSucId] = useState<number | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedSucursal, setSelectedSucursal] = useState<Sucursal | null>(null);

  const handleDeleteClick = async() => {
    if (!selectedSucId) return

    const result = await deleteSucursal(selectedSucId)

    if (!result.success) {
        toast.error("No se pudo eliminar la sucursal")
        return
    }

    toast.success("Sucursal eliminada correctamente")
  }

  const handleMarkClick = async(id:number) => {
    const upd = await updateStatusSucursal(id)
    if(!upd.success){
        toast.error('Imposible actualizar estatus de sucursal')
    } else {
        toast.success('Estatus del sucursal actualizada')
    }
    
  }

  return (
    <>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Sucursal
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Estatus
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                <span className="sr-only">Acciones</span>Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {sucursales.map(sucursal => (
                            <tr key={sucursal.id}>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {sucursal.name}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                    {sucursal.estatus ? (
                                        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                                        Inactiva
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                        Activa
                                        </span>
                                    )}
                                </td>
                                <td className="whitespace-nowrap px-2 py-2">
                                    <div className="flex gap-4">
                                        <button type='button' className="text-indigo-600 hover:text-indigo-800"onClick={() => {
                                                setSelectedSucursal(sucursal);
                                                setIsEditOpen(true);
                                            }}><PencilSquareIcon className='w-4 h-4' />
                                        </button>
                                        <CheckIcon onClick={() => handleMarkClick(sucursal.id)} className='w-4 h-4 text-amber-500 hover:text-amber-600' />
                                        <button className="text-red-600 hover:text-red-800" onClick={() => {
                                                setSelectedSucId(sucursal.id);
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
            title="Sucursal vehículo"
            message="¿Estás seguro de eliminar esta sucursal? Esta acción no se puede deshacer."
            confirmText="Eliminar"
            cancelText="Cancelar"
            onClose={() => {
                setIsDeleteOpen(false);
                setSelectedSucId(null);
            }}
            onConfirm={handleDeleteClick}
        />

        <Modal isOpen={isEditOpen} onClose={() => {
                setIsEditOpen(false);
                setSelectedSucursal(null);
            }}
            title="Editar sucursal"
            >
            {selectedSucursal && (
                <AddSucursalForm
                    sucursal={selectedSucursal}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedSucursal(null);
                    }}
                />
            )}
        </Modal>
    </>
  )
}
