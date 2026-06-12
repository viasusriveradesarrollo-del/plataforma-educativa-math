'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase'; // 👈 Importamos la conexión
import { Flame, Zap, Hexagon, Lock, Play, Trophy, Loader2 } from 'lucide-react';

export default function StudentDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  // Estado para guardar los datos reales del perfil
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // 1. Obtener el usuario logueado actualmente
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          router.push('/login');
          return;
        }

        // 2. Pedir sus datos a la tabla 'profiles'
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        
        setProfile(data);
      } catch (error) {
        console.error('Error cargando perfil:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  // Pantalla de carga mientras traemos los datos
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-400 gap-2">
        <Loader2 className="animate-spin" /> Cargando tu base...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 pb-24 lg:p-12">
      
      {/* 1. Header con DATOS REALES */}
      <header className="max-w-6xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
              Base Central <span className="text-blue-600">Alpha</span>
            </h1>
            <p className="text-slate-500 font-medium">
              Hola, <span className="text-slate-800 font-bold">{profile?.full_name || 'Estudiante'}</span>. 
              {profile?.streak > 2 ? ' ¡Estás en racha! 🔥' : ' Vamos a aprender.'}
            </p>
          </div>

          {/* Stats Cards Conectadas a Supabase */}
          <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0">
            <div className="bg-white px-4 py-2 rounded-xl border-2 border-orange-100 shadow-sm flex items-center gap-3 min-w-[120px]">
              <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                <Flame size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Racha</p>
                <p className="font-black text-slate-700">{profile?.streak || 0} días</p>
              </div>
            </div>

            <div className="bg-white px-4 py-2 rounded-xl border-2 border-blue-100 shadow-sm flex items-center gap-3 min-w-[120px]">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <Zap size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Energía</p>
                <p className="font-black text-slate-700">
                  {profile?.energy_points || 0}/{profile?.max_energy || 20}
                </p>
              </div>
            </div>

            <div className="bg-white px-4 py-2 rounded-xl border-2 border-purple-100 shadow-sm flex items-center gap-3 min-w-[120px]">
              <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                <Hexagon size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Gemas</p>
                <p className="font-black text-slate-700">{profile?.gems || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Grid de Mundos (Este sigue estático por ahora hasta la Fase 2) */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* TARJETA 1: MATEMÁTICAS */}
        <div className="group relative bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer">
          <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="absolute bottom-4 left-6">
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                Campaña Principal
              </span>
              <h3 className="text-white font-black text-2xl drop-shadow-md">Matemáticas</h3>
            </div>
          </div>

          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h4 className="font-bold text-slate-700">El Lenguaje Oculto</h4>
                <p className="text-xs text-slate-400 font-semibold uppercase mt-1">Álgebra Básica</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-slate-800">12%</span>
              </div>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3 mb-6 overflow-hidden">
              <div className="bg-blue-600 h-3 rounded-full w-[12%]"></div>
            </div>

            <button 
              onClick={() => router.push('/student/math')}
              className="w-full py-4 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <Play size={18} fill="currentColor" />
              Continuar Misión
            </button>
          </div>
        </div>

        {/* TARJETA 2: CIENCIAS (Bloqueada) */}
        <div className="relative bg-slate-100 rounded-3xl border border-slate-200 p-6 flex flex-col items-center justify-center text-center opacity-70 grayscale">
            <div className="bg-slate-200 p-4 rounded-full mb-4 text-slate-400">
                <Lock size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-500 mb-2">Ciencias Naturales</h3>
            <p className="text-slate-400 text-sm">Disponible en Fase 3</p>
        </div>

      </main>
    </div>
  );
}