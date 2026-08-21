"use client"

import { useState } from "react"
import { toast } from "react-toastify"
import { resetUsuarioPassword } from "@/actions/usuarios-actions"

type ResetPasswordFormProps = {
    usuarioId: number
    usuarioNombre: string
    onClose: () => void
}

export default function ResetPasswordForm({usuarioId, usuarioNombre, onClose}: ResetPasswordFormProps) {

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (password.length < 6) {
            toast.error("La contraseña debe tener al menos 6 caracteres")
            return
        }

        if (password !== confirmPassword) {
            toast.error("Las contraseñas no coinciden")
            return
        }

        setIsLoading(true)

        try {

            const result = await resetUsuarioPassword(usuarioId, password)

            if (!result.success) {
                toast.error(result.message ?? "No se pudo actualizar la contraseña")
                return
            }

            toast.success("Contraseña actualizada correctamente")

            onClose()

        } catch (error) {

            console.error(error)

            toast.error("Ocurrió un error al actualizar la contraseña")

        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <p className="text-sm text-slate-500">Usuario</p>
                <p className="mt-1 font-semibold text-slate-800">{usuarioNombre}</p>
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">Nueva contraseña</label>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                    placeholder="Nueva contraseña"
                />
            </div>

            <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">Confirmar contraseña</label>
                <input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                    placeholder="Confirmar contraseña"
                />
            </div>

            <div className="flex justify-end gap-3">
                <button type="button" onClick={onClose} disabled={isLoading} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
                    Cancelar
                </button>

                <button type="submit" disabled={isLoading} className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50">
                    {isLoading ? "Guardando..." : "Cambiar contraseña"}
                </button>
            </div>
        </form>
    )
}