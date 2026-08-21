"use client"

import { Empleado, Sucursal } from '@/src/generated/prisma/client';
import { CheckIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/solid';
import { useState } from 'react'
import { toast } from 'react-toastify';
import ConfirmDialog from '../ui/ConfirmDialog';
import Modal from '../ui/Modal';
import { deleteEmpleado, updateStatusEmpleado } from '@/actions/empleado-actions';
import AddEmpleadoForm from './AddEmpleadoForm';

type EmpleadosTableProps = {
    empleados: ({
        sucursal: Sucursal
    } & Empleado)[]
    sucursales: Sucursal[]
}

export default function EmpleadosTable({empleados, sucursales}: EmpleadosTableProps) {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState<number | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedEmpleado, setSelectedEmpleado] = useState<Empleado | null>(null);

  const handleDeleteClick = async() => {
    if (!selectedEmpId) return

    const result = await deleteEmpleado(selectedEmpId)

    if (!result.success) {
        toast.error("No se pudo eliminar al empleado")
        return
    }

    toast.success("Empleado eliminado correctamente")
  }

  const handleMarkClick = async(id:number) => {
    const upd = await updateStatusEmpleado(id)
    if(!upd.success){
        toast.error('Imposible actualizar estatus del empleado')
    } else {
        toast.success('Estatus del empleado actualizado')
    }
  }

  return (
    <>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Nombre</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Puesto</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Sucursal</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Estatus</th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700"><span className="sr-only">Acciones</span>Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {empleados.map(empleado => (
                            <tr key={empleado.id}>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {empleado.nombre}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {empleado.puesto}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {empleado.sucursal.name}
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                    {empleado.estatus ? (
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
                                                setSelectedEmpleado(empleado);
                                                setIsEditOpen(true);
                                            }}><PencilSquareIcon className='w-4 h-4' />
                                        </button>
                                        <CheckIcon onClick={() => handleMarkClick(empleado.id)} className='w-4 h-4 text-amber-500 hover:text-amber-600' />
                                        <button className="text-red-600 hover:text-red-800" onClick={() => {
                                                setSelectedEmpId(empleado.id);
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
                setSelectedEmpId(null);
            }}
            onConfirm={handleDeleteClick}
        />

        <Modal isOpen={isEditOpen} onClose={() => {
                setIsEditOpen(false);
                setSelectedEmpleado(null);
            }}
            title="Editar sucursal"
            >
            {selectedEmpleado && (
                <AddEmpleadoForm
                    empleado={selectedEmpleado}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedEmpleado(null);
                    }}
                    sucursales={sucursales}
                />
            )}
        </Modal>
    </>
  )
}
