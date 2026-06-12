import React from 'react';
import { Shield, Zap, Flame, HelpCircle } from 'lucide-react';

export default function MathStudyPage() {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      
      {/* ⬅️ COLUMNA IZQUIERDA: Contexto (20%) */}
      <aside className="w-1/5 border-r bg-white p-4 flex flex-col gap-6 hidden md:flex">
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mundo Actual</h3>
          <p className="font-semibold text-slate-700">Álgebra Básica</p>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Ruta del Nodo</h3>
          {/* Visualización de Nodos simple */}
          <div className="space-y-4">
            {['Definición', 'Despeje +/-', 'Despeje */÷', 'Boss'].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${i === 1 ? 'bg-blue-500 shadow-lg' : 'bg-slate-200'}`} />
                <span className={`text-sm ${i === 1 ? 'text-blue-600 font-bold' : 'text-slate-400'}`}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* 🟦 COLUMNA CENTRAL: Tutor IA (55%) */}
      <main className="flex-1 flex flex-col relative bg-white shadow-2xl">
        {/* Header del Chat */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 italic">Tutor IA</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1 text-orange-500 font-bold">
              <Flame size={18} /> <span>5</span>
            </div>
            <div className="flex items-center gap-1 text-blue-500 font-bold">
              <Zap size={18} /> <span>20/20</span>
            </div>
          </div>
        </header>

        {/* Área de Mensajes */}
        <section className="flex-1 p-6 overflow-y-auto space-y-6">
          <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-slate-700">
            ¡Hola! Soy tu tutor. Hoy vamos a aprender a despejar variables. Es como un juego de equilibrio. ¿Estás listo?
          </div>
        </section>

        {/* Input de Chat */}
        <footer className="p-4 border-t bg-slate-50">
          <div className="max-w-3xl mx-auto flex gap-2">
            <input 
              type="text" 
              placeholder="Escribe tu respuesta aquí..." 
              className="flex-1 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition-colors">
              Enviar
            </button>
          </div>
        </footer>
      </main>

      {/* ➡️ COLUMNA DERECHA: Control (25%) */}
      <aside className="w-1/4 p-6 bg-slate-50 flex flex-col gap-8 hidden lg:flex">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Shield size={16} className="text-blue-500" /> Objetivo de la Misión
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Identificar qué operación está haciendo un número para pasarlo al otro lado con la operación contraria.
          </p>
        </div>

        <button className="w-full py-4 bg-white border-2 border-dashed border-slate-300 rounded-2xl text-slate-500 font-bold hover:border-orange-400 hover:text-orange-500 transition-all flex items-center justify-center gap-2">
          <HelpCircle size={20} /> ¿No entiendes? Pulsa aquí
        </button>
      </aside>

    </div>
  );
}