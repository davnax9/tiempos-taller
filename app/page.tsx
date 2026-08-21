import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import OrderCharts from "@/components/dashboard/OrderCharts";
import TopEmpleados from "@/components/dashboard/TopEmpleados";
import { getDaysDifference } from "@/src/utils";
import { getSession } from "@/src/utils/session";
import { requireAuth } from "@/src/helpers/auth";
import { getSucursalFilter } from "@/src/helpers/sucursalFilter";

function getMonthRange(date: Date) {
  return {
    inicio: new Date(date.getFullYear(), date.getMonth(), 1),
    fin: new Date(date.getFullYear(), date.getMonth() + 1, 1)
  }
}

function getMonthLabel(date: Date) {
  return date.toLocaleDateString("es-MX", { month: "short" })
}

async function getOrderStats(session: Awaited<ReturnType<typeof getSession>>) {
  const filtroSucursal = getSucursalFilter(session!);

  const hoy = new Date();

  const { inicio: inicioMes, fin: inicioSigMes } = getMonthRange(hoy);

  // Últimos 6 meses
  const inicioHistorico = new Date(hoy.getFullYear(), hoy.getMonth() - 5, 1);

  const [abiertas,abiertasMes,cerradasMes,trabajosCerrados,trabajosAbiertos,monthlyOrders,topEmpleados] = await Promise.all([
    // Órdenes abiertas actualmente
    prisma.trabajo.count({
      where: {
        estatus: false,
        ...filtroSucursal
      },
    }),

    // Órdenes abiertas durante el mes actual
    prisma.trabajo.count({
      where: {
        estatus: false,
        fechaInicio: {
          gte: inicioMes,
          lt: inicioSigMes,
        },
        ...filtroSucursal
      },
    }),

    // Órdenes cerradas durante el mes actual
    prisma.trabajo.count({
      where: {
        estatus: true,
        fechaFin: {
          gte: inicioMes,
          lt: inicioSigMes,
        },
        ...filtroSucursal
      },
    }),

    // Trabajos cerrados para calcular tiempos
    prisma.trabajo.findMany({
      where: {
        estatus: true,
        ...filtroSucursal
      },
      select: {
        fechaInicio: true,
        fechaFin: true,
      },
    }),

    // Trabajos abiertos para antigüedad
    prisma.trabajo.findMany({
      where: {
        estatus: false,
        ...filtroSucursal
      },
      select: {
        id: true,
        ot: true,
        fechaInicio: true,
      },
      orderBy: {
        fechaInicio: "asc",
      }
    }),

    // Datos históricos
    prisma.trabajo.findMany({
      where: {
        fechaInicio: {
          gte: inicioHistorico,
        },
        ...filtroSucursal
      },
      select: {
        fechaInicio: true,
        fechaFin: true,
        estatus: true,
      },
    }),

    prisma.trabajo.groupBy({
      by: ["empleadoId"],
      where: {
        fechaInicio: {
          gte: inicioMes,
          lt: inicioSigMes,
        },
        ...filtroSucursal
      },
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: "desc",
        },
      },
      take: 5,
    })
  ]);

  // --------------------------------------------------
  // Tiempo promedio de cierre
  // --------------------------------------------------

  const tiemposCierre = trabajosCerrados.filter((trabajo) => trabajo.fechaInicio && trabajo.fechaFin)
    .map((trabajo) => { const diferencia = trabajo.fechaFin!.getTime() - trabajo.fechaInicio!.getTime()
      return diferencia / (1000 * 60 * 60 * 24);
    });

  const tiempoPromedio = tiemposCierre.length > 0 ? tiemposCierre.reduce((a, b) => a + b, 0) / tiemposCierre.length : 0

  // --------------------------------------------------
  // Mediana
  // --------------------------------------------------

  const tiemposOrdenados = [...tiemposCierre].sort((a, b) => a - b)

  let mediana = 0;

  if (tiemposOrdenados.length > 0) {
    const mitad = Math.floor(tiemposOrdenados.length / 2)
    mediana = tiemposOrdenados.length % 2 === 0 ? (tiemposOrdenados[mitad - 1] + tiemposOrdenados[mitad]) / 2 : tiemposOrdenados[mitad]
  }

  // --------------------------------------------------
  // Trabajo abierto más antiguo
  // --------------------------------------------------

  const trabajoMasAntiguo = trabajosAbiertos.length > 0 ? trabajosAbiertos[0] : null
  // const diasTrabajoMasAntiguo = trabajoMasAntiguo?.fechaInicio ? Math.floor((hoy.getTime() - trabajoMasAntiguo.fechaInicio.getTime()) / (1000 * 60 * 60 * 24)) : 0
  const diasTrabajoMasAntiguo = trabajoMasAntiguo?.fechaInicio ? getDaysDifference(trabajoMasAntiguo.fechaInicio, hoy) : 0

  // --------------------------------------------------
  // Antigüedad
  // --------------------------------------------------

  const agingData = [
    {
      rango: "0-3 días",
      cantidad: 0,
    },
    {
      rango: "4-7 días",
      cantidad: 0,
    },
    {
      rango: "8-14 días",
      cantidad: 0,
    },
    {
      rango: "15-30 días",
      cantidad: 0,
    },
    {
      rango: "+30 días",
      cantidad: 0,
    },
  ];

  trabajosAbiertos.forEach((trabajo) => {
    // const dias = Math.floor((hoy.getTime() - trabajo.fechaInicio.getTime()) / (1000 * 60 * 60 * 24))
    const dias = getDaysDifference(trabajo.fechaInicio,hoy)

    if (dias <= 3) {
      agingData[0].cantidad++
    } else if (dias <= 7) {
      agingData[1].cantidad++
    } else if (dias <= 14) {
      agingData[2].cantidad++
    } else if (dias <= 30) {
      agingData[3].cantidad++
    } else {
      agingData[4].cantidad++
    }
  })

  // --------------------------------------------------
  // Histórico mensual
  // --------------------------------------------------

  const monthlyData = [];

  for (let i = 5; i >= 0; i--) {
    const fecha = new Date(hoy.getFullYear(),hoy.getMonth() - i, 1)

    const { inicio, fin } = getMonthRange(fecha)

    const abiertasMes = monthlyOrders.filter((trabajo) => trabajo.fechaInicio && trabajo.fechaInicio >= inicio && trabajo.fechaInicio < fin).length

    const cerradasMes = monthlyOrders.filter((trabajo) => trabajo.fechaFin && trabajo.fechaFin >= inicio && trabajo.fechaFin < fin).length

    monthlyData.push({
      mes: getMonthLabel(fecha),
      abiertas: abiertasMes,
      cerradas: cerradasMes,
    })
  }

  const empleados = await prisma.empleado.findMany({
    where: {
      id: {
        in: topEmpleados.map(
          (item) => item.empleadoId
        ),
      },
    },
    select: {
      id: true,
      nombre: true,
    },
  })

  const rankingEmpleados = topEmpleados.map((item) => {
    const empleado = empleados.find(
      (e) => e.id === item.empleadoId
    );

    return {
      empleadoId: item.empleadoId,
      nombre: empleado?.nombre ?? "Sin nombre",
      trabajos: item._count.id,
    }
  })

  const trabajosPendientes = trabajosAbiertos.map((trabajo) => ({
    id: trabajo.id,
    ot: trabajo.ot,
    fechaInicio: trabajo.fechaInicio,
    diasAbierto: getDaysDifference(
      trabajo.fechaInicio,
      hoy
    ),
  }))

  return { abiertas, abiertasMes,cerradasMes, tiempoPromedio, mediana, diasTrabajoMasAntiguo, trabajoMasAntiguo, agingData, monthlyData, rankingEmpleados, trabajosPendientes}
}

export default async function Home() {
  const session = await requireAuth()

  if (!session) {
    redirect("/login")
  }
  
  const stats = await getOrderStats(session)

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      {/* Título */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Panel principal</h1>
        <p className="mt-1 text-sm text-slate-500">Resumen general de las órdenes de trabajo</p>
        <p className="mt-2 text-sm font-medium text-green-700">
          {session.user.rol === "ADMIN" ? "Todas las sucursales" : `Sucursal: ${session.user.sucursalNombre ?? "Sin asignar"}`}
        </p>
      </div>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Abiertas */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Órdenes abiertas</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{stats.abiertas}</p>
          <p className="mt-2 text-xs text-slate-500">Pendientes actualmente</p>
        </div>
        {/* Abiertas mes */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Abiertas este mes</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{stats.abiertasMes}</p>
          <p className="mt-2 text-xs text-slate-500">Nuevas órdenes recibidas</p>
        </div>
        {/* Cerradas */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Cerradas este mes</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{stats.cerradasMes}</p>
          <p className="mt-2 text-xs text-slate-500">Órdenes finalizadas</p>
        </div>
        {/* Tiempo promedio */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Tiempo promedio de cierre</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{stats.tiempoPromedio.toFixed(1)}<span className="ml-1 text-lg font-medium">días</span></p>
          <p className="mt-2 text-xs text-slate-500">Desde inicio hasta cierre</p>
        </div>
      </div>
      {/* KPIs secundarios */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Mediana de cierre</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">{stats.mediana.toFixed(1)} días</p>
          <p className="mt-1 text-xs text-slate-500">Tiempo típico de finalización</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Trabajo más antiguo</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">{stats.diasTrabajoMasAntiguo.toFixed(1)} días</p>
          <p className="mt-1 text-xs text-slate-500">OT: {stats.trabajoMasAntiguo?.ot ?? "N/A"}</p>
        </div>
      </div>
      {/* Gráficas */}
      <div className="mt-6">
        <OrderCharts monthlyData={stats.monthlyData} agingData={stats.agingData}/>
      </div>
      <div className="mt-6">
        <TopEmpleados employees={stats.rankingEmpleados} />
      </div>
      {/* Trabajos pendientes */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-800">Trabajos que requieren atención</h2>
          <p className="text-sm text-slate-500"> Órdenes abiertas con mayor antigüedad - 10 mas antiguos</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="px-5 py-3 font-medium text-slate-500">OT</th>
                <th className="px-5 py-3 font-medium text-slate-500">Fecha inicio</th>
                <th className="px-5 py-3 font-medium text-slate-500">Días abiertos</th>
              </tr>
            </thead>
            <tbody>
              {stats.trabajosPendientes.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-slate-500">No hay trabajos pendientes.</td>
                </tr>
              ) : (
                stats.trabajosPendientes.slice(0, 10).map((trabajo) => (
                  <tr key={trabajo.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-800">{trabajo.ot}</td>
                    <td className="px-5 py-4 text-slate-600">{trabajo.fechaInicio.toLocaleDateString("es-MX")}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${trabajo.diasAbierto > 15 ? "bg-red-100 text-red-700" : trabajo.diasAbierto > 7
                              ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}
                      >
                        {trabajo.diasAbierto.toFixed(1)} días
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}