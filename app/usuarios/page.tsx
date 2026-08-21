import AddSucursalButton from "@/components/sucursales/AddSucursalButton";
import AddUsuarioButton from "@/components/usuarios/AddUsuarioButton";
import UsuariosTable from "@/components/usuarios/UsuariosTable";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/src/helpers/auth";

async function getSucursales() {
  return await prisma.sucursal.findMany({
    where: {
      estatus: false,
    },
    orderBy: {
      name: "asc",
    },
  });
}

async function getUsuarios() {
    return await prisma.usuario.findMany({
        include: {
            sucursal: true,
        },
        orderBy: {
            nombre: "asc",
        }
    })
}

export default async function UsuariosPage() {    
    const session = await requireAdmin();

    const [usuarios, sucursales] = await Promise.all([
        getUsuarios(),
        getSucursales(),
    ])

    return (
        <>
            <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Usuarios</h1>
                        <p className="mt-1 text-sm text-slate-500">Administración de usuarios del sistema</p>
                    </div>
                </div>

                <UsuariosTable usuarios={usuarios} sucursales={sucursales}/>
            </main>

            <AddUsuarioButton sucursales={sucursales}/>
        </>
    )
}