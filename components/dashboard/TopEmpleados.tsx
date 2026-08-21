type EmployeeRanking = {
  empleadoId: number;
  nombre: string;
  trabajos: number;
};

interface TopEmployeesProps {
  employees: EmployeeRanking[];
}

export default function TopEmpleados({ employees}: TopEmployeesProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-semibold text-slate-800">Trabajos por empleado</h2>
        <p className="mt-1 text-sm text-slate-500">Top 5 empleados con más trabajos realizados este mes</p>
      </div>
      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-500">#</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Empleado</th>
              <th className="px-5 py-3 text-right font-medium text-slate-500">Trabajos</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-5 py-8 text-center text-slate-500">No hay trabajos registrados este mes.</td>
              </tr>
            ) : (
              employees.map((employee, index) => (
                <tr key={employee.empleadoId} className="border-t border-slate-100 hover:bg-slate-50">
                  {/* Posición */}
                  <td className="px-5 py-4"><span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${index === 0 ? "bg-yellow-100 text-yellow-700"
                          : index === 1 ? "bg-slate-200 text-slate-700" : index === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"}`}
                    >{index + 1}</span>
                  </td>
                  {/* Empleado */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{employee.nombre}</p>
                  </td>
                  {/* Trabajos */}
                  <td className="px-5 py-4 text-right"><span className="font-semibold text-slate-800">{employee.trabajos}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}