'use client';

import React from 'react';
import { useRouter } from 'next/navigation'; // 👈 1. Importamos el Router
import { AlertTriangle, Search, CheckCircle, ChevronRight } from 'lucide-react';

export default function TeacherDashboard() {
  const router = useRouter(); // 👈 2. Inicializamos el Router

  // Mock Data: Alertas
  const alerts = [
    { id: 1, student: 'Juanito Alimaña', node: 'Despeje +/-', level: 'high', reason: 'Falló Boss 2 veces' },
    { id: 2, student: 'Maria Lopez', node: 'Definición', level: 'medium', reason: 'Uso excesivo de SOS' },
  ];

  // Mock Data: Lista de Estudiantes (Para llenar la tabla)
  const students = [
    { id: '123', name: 'Juanito Alimaña', progress: 12, status: 'risk' },
    { id: '124', name: 'Pepito Pérez', progress: 85, status: 'good' },
    { id: '125', name: 'Maria Lopez', progress: 45, status: 'average' },
    { id: '126', name: 'Carlos Díaz', progress: 10, status: 'risk' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Monitor de Clase: 8°A</h1>
        <p className="text-slate-500">Estado en tiempo real</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 🚨 COLUMNA IZQUIERDA: ALERTAS */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="text-orange-500" size={20} />
            <h2 className="font-bold text-slate-700">Atención Requerida</h2>
          </div>

          {alerts.map(alert => (
            <div 
                key={alert.id} 
                onClick={() => router.push('/teacher/students/123')} // Hacer clic en la alerta también lleva al detalle
                className={`p-5 rounded-xl border-l-4 bg-white shadow-sm cursor-pointer transition-transform hover:-translate-y-1 ${
                    alert.level === 'high' ? 'border-red-500' : 'border-yellow-500'
                }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-slate-800">{alert.student}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">Nodo: {alert.node}</p>
                </div>
              </div>
              <div className="mt-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                {alert.reason}
              </div>
            </div>
          ))}
        </div>

        {/* 📋 COLUMNA DERECHA: TABLA GENERAL */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-slate-700">Listado General</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input type="text" placeholder="Buscar..." className="pl-9 pr-4 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 w-48" />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400 text-xs uppercase border-b">
                <tr>
                  <th className="pb-3 pl-2">Estudiante</th>
                  <th className="pb-3">Progreso Mundo</th>
                  <th className="pb-3">Estado</th>
                  <th className="pb-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                {students.map((student) => (
                    <tr key={student.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                        <td className="py-4 pl-2 font-medium text-slate-800">{student.name}</td>
                        <td className="py-4">
                            <div className="flex items-center gap-2">
                            <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full w-[${student.progress}%] ${
                                        student.progress < 20 ? 'bg-red-500' : 'bg-blue-500'
                                    }`} 
                                    style={{ width: `${student.progress}%` }} 
                                />
                            </div>
                            <span className="text-xs font-bold">{student.progress}%</span>
                            </div>
                        </td>
                        <td className="py-4">
                            {student.status === 'good' && <span className="text-green-600 font-bold flex items-center gap-1"><CheckCircle size={14}/> Bien</span>}
                            {student.status === 'risk' && <span className="text-red-600 font-bold flex items-center gap-1"><AlertTriangle size={14}/> Riesgo</span>}
                            {student.status === 'average' && <span className="text-slate-400 font-bold flex items-center gap-1">Normal</span>}
                        </td>
                        <td className="py-4 text-right">
                            {/* 👇 AQUÍ ESTÁ EL CAMBIO IMPORTANTE */}
                            <button 
                                onClick={() => router.push(`/teacher/students/${student.id}`)}
                                className="text-indigo-600 hover:text-indigo-800 font-bold text-xs flex items-center justify-end gap-1 ml-auto"
                            >
                                Ver detalle <ChevronRight size={14} />
                            </button>
                        </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}