'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { LogOut, GraduationCap } from 'lucide-react';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
    router.push('/login');
  };
  
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Navbar Docente (Azul Oscuro) */}
      <nav className="bg-indigo-900 text-white h-16 flex items-center justify-between px-6 shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg">
          <GraduationCap className="text-indigo-300" />
          <span>Panel Docente</span>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm bg-indigo-800 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
        >
          <span>Cerrar Sesión</span>
          <LogOut size={16} />
        </button>
      </nav>

      {/* Aquí se renderiza el Dashboard (children) */}
      <main className="w-full"> 
        {children} 
      </main>
      
    </div>
  );
}