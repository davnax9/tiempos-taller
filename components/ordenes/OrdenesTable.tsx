"use client"

import { Cliente, DetallesTrabajo, Empleado, Trabajo } from '@/src/generated/prisma/client';
import { CheckIcon, PencilSquareIcon, TrashIcon, PlusCircleIcon, EyeIcon } from '@heroicons/react/24/solid';
import { useState } from 'react'
import { toast } from 'react-toastify';
import ConfirmDialog from '../ui/ConfirmDialog';
import Modal from '../ui/Modal';
import { formatDateTime, getTimeElapsed } from '@/src/utils';
import { deleteOrden, getDetallesOrden, updateStatusOrden } from '@/actions/ordenes-actions';
import AddOrdenesForm from './AddOrdenesForm';
import AddDetailsOrderForm from './AddDetailsOrderForm';
import GetDetailsOrderForm from './GetDetailsOrderForm';

type OrdenesTableProps = {
    ordenes: ({
        empleado: Empleado,
        cliente: Cliente
    } & Trabajo)[]
    empleados: Empleado[]
    clientes: Cliente[]
}

export default function OrdenesTable({ordenes, empleados, clientes}: OrdenesTableProps) {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedOrdId, setSelectedOrdId] = useState<number | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedOrden, setSelectedOrden] = useState<Trabajo | null>(null);
  const [isAddDetailsOpen, setIsAddDetailsOpen] = useState(false);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detalles, setDetalles] = useState<DetallesTrabajo[]>([]);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const handleDeleteClick = async() => {
    if (!selectedOrdId) return

    const result = await deleteOrden(selectedOrdId)

    if (!result.success) {
        toast.error("No se pudo eliminar la orden")
        return
    }

    toast.success("Orden eliminada correctamente")
  }

  const handleMarkClick = async(id:number) => {
    const upd = await updateStatusOrden(id)
    if(!upd.success){
        toast.error('Imposible actualizar estatus del orden')
    } else {
        toast.success('Estatus de orden actualizado')
    }
  }

  const handleViewDetails = async (orden: Trabajo) => {
    setSelectedOrden(orden);
    setIsDetailsOpen(true);
    setIsLoadingDetails(true);

    const response = await getDetallesOrden(orden.id);

    if (!response.success) {
        toast.error("No se pudieron obtener los detalles");
        setDetalles([]);
    } else {
        setDetalles(response.detalles);
    }

    setIsLoadingDetails(false);
  }
  

  return (
    <>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Orden
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Cliente
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Empleado
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Fecha Inicial
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Duración
                            </th>
                            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                <span className="sr-only">Acciones</span>Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {ordenes.map(orden => (
                            <tr key={orden.id}>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {orden.ot}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {orden.cliente.nombre}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {orden.empleado.nombre}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {formatDateTime(orden.fechaInicio)}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                    {getTimeElapsed(orden.fechaInicio)}
                                </td>
                                <td className="whitespace-nowrap px-2 py-2">
                                    <div className="flex gap-4">
                                        <button type='button' className="text-indigo-600 hover:text-indigo-800"onClick={() => {
                                                setSelectedOrden(orden);
                                                setIsEditOpen(true);
                                            }}><PencilSquareIcon className='w-4 h-4' />
                                        </button>
                                        <CheckIcon onClick={() => handleMarkClick(orden.id)} className='w-4 h-4 text-amber-500 hover:text-amber-600' />
                                        <button type='button' className="text-green-700 hover:text-green-800" onClick={() => {
                                                setSelectedOrden(orden);
                                                setIsAddDetailsOpen(true);
                                            }}><PlusCircleIcon className='w-5 h-5' />
                                        </button>
                                        <button type='button' className="text-purple-700 hover:text-purple-800" onClick={() => {
                                                handleViewDetails(orden)
                                            }}><EyeIcon className='w-5 h-5' />
                                        </button>
                                        <button className="text-red-600 hover:text-red-800" onClick={() => {
                                                setSelectedOrdId(orden.id);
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
            title="Eliminar Orden"
            message="¿Estás seguro de eliminar esta orden? Esta acción no se puede deshacer."
            confirmText="Eliminar"
            cancelText="Cancelar"
            onClose={() => {
                setIsDeleteOpen(false);
                setSelectedOrdId(null);
            }}
            onConfirm={handleDeleteClick}
        />
        
        {/* Abre modal para editar registro */}
        <Modal isOpen={isEditOpen} onClose={() => {
                setIsEditOpen(false);
                setSelectedOrden(null);
            }}
            title="Editar sucursal"
            >
            {selectedOrden && (
                <AddOrdenesForm
                    orden={selectedOrden}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedOrden(null);
                    }}
                    clientes={clientes}
                    empleados={empleados}                    
                />
            )}
        </Modal>

        {/* Abre modal para agregar detalles */}
        <Modal isOpen={isAddDetailsOpen} onClose={() => {
                setIsAddDetailsOpen(false);
                setSelectedOrden(null);
            }}
            title="Agregar Detalles"
            >
            {selectedOrden && (
                <AddDetailsOrderForm
                    orden={selectedOrden}
                    onClose={() => {
                        setIsAddDetailsOpen(false);
                        setSelectedOrden(null);
                    }}                 
                />
            )}
        </Modal>

        {/* Abre mdal para ver los detalles de la orden */}
        <Modal isOpen={isDetailsOpen} onClose={() => {
                setIsDetailsOpen(false);
                setSelectedOrden(null);
                setDetalles([]);
            }}
            title="Ver Detalles"
            >
            {selectedOrden && (
                <GetDetailsOrderForm
                    orden={selectedOrden}
                    detalles={detalles}
                    isLoading={isLoadingDetails}
                    onClose={() => {
                        setIsDetailsOpen(false);
                        setSelectedOrden(null);
                        setDetalles([]);
                    }}                 
                />
            )}
        </Modal>
    </>
  )
}
