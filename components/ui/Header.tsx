"use client"

import { useState } from 'react'
import { signOut } from "next-auth/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

type HeaderProps = {
    usuario: string;
    rol: "ADMIN" | "USUARIO";
}

export default function Header({usuario, rol}: HeaderProps) {

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
        setMenuOpen(false);

        await signOut({
            redirect: false,
        });

        window.location.href = "/login";
    }

  return (
    <>
        <div className="mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-3 ml-10">
                <img src="/logo.png" alt="Logo" className="h-10 w-10 object-contain"/>
            </div>
            
            <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                    <p className="text-sm font-semibold text-white">{usuario}</p>
                </div>

                <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-white hover:bg-green-600" aria-label="Abrir menú">
                    {menuOpen ? (<XMarkIcon className="h-7 w-7" />) : (<Bars3Icon className="h-7 w-7" />)}
                </button>
            </div>
        </div>

        {menuOpen && (
            <div className="absolute right-4 top-16 z-50 w-56 rounded-lg border border-slate-200 bg-white shadow-lg">
                <nav className="p-2">
                    <a href="/" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Inicio</a>
                    {rol === "ADMIN" && (
                        <>
                            <a href="/sucursales" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Sucursales</a>
                            <a href="/usuarios" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Usuarios</a>
                        </>
                    )}
                    <a href="/empleados" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Empleados</a>
                    <a href="/clientes" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Clientes</a>
                    <a href="/ordenes" className="block rounded-md px-4 py-3 text-slate-700 hover:bg-green-100">Ordenes de trabajo</a>
                    <button className="w-full rounded-md px-4 py-3 text-left text-red-600 hover:bg-red-50" type="button" onClick={handleLogout}>Cerrar sesión</button>
                </nav>
            </div>
        )}
    </>
  )
}
