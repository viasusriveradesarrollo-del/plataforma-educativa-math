'use client';

import React from 'react';
import { ArrowLeft, Zap, MessageSquare, RefreshCw, ShieldAlert, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  
  // Mock Data (Simulamos que estamos viendo a Juanito)
  const student = {
    name: 'Juanito Alimaña',
    grade: '8°A',
    status: 'online', // online | offline
    stats: {
      energy: 12,
      gems: 350,
      streak: 5
    },
    lastChat: [
      { role: 'ai', text: 'Hola Juanito, vamos a revisar el despeje de X.' },
      { role: 'user', text: 'Profe IA, no entiendo por qué el signo cambia.' },
      { role: 'ai', text: 'Imagina que es una balanza. Si quitas peso de un lado...' }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6 lg:p-10 space-y-8">
      
      {/* HEADER DE NAVEGACIÓN */}
      <button 
        onClick={() => router.back()} 
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver al Tablero
      </button>

      {/* PERFIL DEL ESTUDIANTE */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Avatar */}
        <div className="relative">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center text-4xl">
            🎓
          </div>
          <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 border-white ${student.status === 'online' ? 'bg-green-500' : 'bg-slate-400'}`}></div>
        </div>

        {/* Info Principal */}
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-black text-slate-800">{student.name}</h1>
          <p className="text-slate-500 font-medium">Grado {student.grade} • ID: {params.id}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold flex items-center gap-2">
              <Zap size={16} /> {student.stats.energy}/20 Energía
            </span>
            <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-bold flex items-center gap-2">
              <Award size={16} /> {student.stats.gems} Gemas
            </span>
          </div>
        </div>

        {/* Acciones Rápidas */}
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
            <MessageSquare size={18} /> Contactar
          </button>
          <button className="px-6 py-3 bg-white border border-slate-300 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-slate-600 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
            <ShieldAlert size={18} /> Reportar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMNA IZQUIERDA: VISOR DE CHAT (Modo Espía) */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
          <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <MessageSquare size={18} className="text-slate-400" />
              Última Sesión con IA
            </h3>
            <span className="text-xs text-slate-400 uppercase font-bold">Modo Supervisión</span>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            {student.lastChat.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-100 text-indigo-900 rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-600 rounded-tl-none'
                }`}>
                  <span className="block text-[10px] font-bold opacity-50 mb-1 uppercase">{msg.role === 'ai' ? 'Tutor' : 'Estudiante'}</span>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMNA DERECHA: CONTROL ACADÉMICO */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-700 mb-4">Progreso Académico</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Matemáticas</span>
                  <span className="font-bold text-blue-600">12%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-[12%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Ciencias</span>
                  <span className="font-bold text-slate-400">Bloqueado</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 w-full opacity-30"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100">
            <h3 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
              <RefreshCw size={18} /> Zona de Peligro
            </h3>
            <p className="text-sm text-orange-700/80 mb-4">
              Si el estudiante olvida su contraseña o se queda atascado en un bug.
            </p>
            <button className="w-full py-3 bg-white border border-orange-200 text-orange-700 font-bold rounded-xl hover:bg-orange-100 transition-colors text-sm">
              Resetear Contraseña
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}