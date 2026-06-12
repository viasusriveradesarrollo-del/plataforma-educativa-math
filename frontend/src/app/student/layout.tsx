'use client'; // 👈 IMPORTANTE: Necesario para que funcione el onClick

import React from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { LogOut } from 'lucide-react';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  // Función para cerrar sesión
  const handleLogout = async () => {
    await supabase.auth.signOut(); // 1. Borra la sesión en Supabase
    router.refresh();              // 2. Limpia caché de Next.js
    router.push('/login');         // 3. Te manda al login
  };
  
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans relative">
      
      {/* 📱 HEADER MÓVIL (Solo visible en pantallas pequeñas) */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b z-50 flex items-center justify-between px-6 lg:hidden">
         <span className="font-bold text-slate-800">Plataforma Educativa</span>
         
         {/* Botón Salir Móvil */}
         <button 
           onClick={handleLogout}
           className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
           title="Cerrar Sesión"
         >
           <LogOut size={20} />
         </button>
      </div>

      {/* 💻 BOTÓN SALIR DESKTOP (Flotante arriba a la derecha) */}
      {/* Nota: Esto es temporal hasta que tengamos un sidebar completo */}
      <div className="hidden lg:block absolute top-4 right-6 z-50">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-500 hover:text-red-600 hover:border-red-200 transition-all text-sm font-bold"
        >
          <span>Salir</span>
          <LogOut size={16} />
        </button>
      </div>

      {/* Contenedor principal */}
      <div className="w-full h-full pt-16 lg:pt-0"> 
        {children} 
      </div>
      
    </div>
  );
}