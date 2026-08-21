"use client";

import {BarChart,Bar,CartesianGrid,LineChart,Line,ResponsiveContainer,Tooltip,XAxis,YAxis} from "recharts";

type MonthlyData = {
  mes: string;
  abiertas: number;
  cerradas: number;
};

type AgingData = {
  rango: string;
  cantidad: number;
};

interface OrderChartsProps {
  monthlyData: MonthlyData[];
  agingData: AgingData[];
}

export default function OrderCharts({monthlyData,agingData}: OrderChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

      {/* Evolución mensual */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Evolución de órdenes</h2>
          <p className="text-sm text-slate-500">Órdenes abiertas y cerradas durante los últimos meses</p>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="abiertas" name="Abiertas" stroke="#16a34a" strokeWidth={3}/>
              <Line type="monotone" dataKey="cerradas" name="Cerradas" stroke="#2563eb" strokeWidth={3}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Antigüedad */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Antigüedad de órdenes abiertas</h2>
          <p className="text-sm text-slate-500">Distribución de trabajos pendientes</p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={agingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rango" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="cantidad" name="Órdenes" fill="#16a34a" radius={[6, 6, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Comparación */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Órdenes por mes</h2>
          <p className="text-sm text-slate-500">Comparación entre entradas y cierres</p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="abiertas" name="Abiertas" fill="#22c55e" radius={[6, 6, 0, 0]}/>
              <Bar dataKey="cerradas" name="Cerradas" fill="#3b82f6" radius={[6, 6, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}