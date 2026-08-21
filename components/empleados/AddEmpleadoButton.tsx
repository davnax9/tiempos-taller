"use client";

import { useState } from "react";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import Modal from "@/components/ui/Modal";
import AddEmpleadoForm from "./AddEmpleadoForm";
import { Sucursal } from "@/src/generated/prisma/client";

type AddEmpleadoButtonProps = {
    sucursales: Sucursal[]
}

export default function AddEmpleadoButton({sucursales}: AddEmpleadoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className="fixed bottom-6 right-6 z-50">
        <PlusCircleIcon className="h-24 w-24 text-green-800 hover:text-green-600 transition-all duration-200 hover:scale-110"/>
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Crear Empleado">
        <AddEmpleadoForm onClose={() => setIsOpen(false)} sucursales={sucursales} />
      </Modal>
    </>
  );
}