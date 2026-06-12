'use client';

import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef
} from 'react';

import {
  Send,
  Map,
  AlertTriangle,
  CheckCircle2,
  Zap
} from 'lucide-react';

import { supabase } from '@/lib/supabase';
import { sendMessageToTutor } from '@/services/tutorService';

import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

/* =====================================================
   BLINDAJE DE CONTENIDO
===================================================== */
const cleanMessageContent = (text: string) => {
  if (!text) return '';
  let cleaned = text.replace(/\\(\d+)/g, '$$$1');
  cleaned = cleaned.replace(/([a-zA-Z])(\\[a-zA-Z]+)/g, '$1 $2');
  return cleaned;
};

/* =====================================================
   ERROR BOUNDARY
===================================================== */
class MathErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any) {
    console.error('⚠️ Error matemático controlado:', error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* =====================================================
   COMPONENTE PRINCIPAL
===================================================== */
export default function MathClassroom() {
  const [energy, setEnergy] = useState(0);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content:
        '¡Hola! Soy tu Tutor IA. Hoy vamos a dominar el **Despeje de Variables**. ¿Estás listo?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const bottomAnchorRef = useRef<HTMLDivElement>(null);

  /* ---------------- SESIÓN ---------------- */
  useEffect(() => {
    const fetchSession = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('energy_points')
          .eq('id', user.id)
          .single();
        if (data) setEnergy(data.energy_points);
      }
      setLoading(false);
    };
    fetchSession();
  }, []);

  /* ---------------- SCROLL BLINDADO ---------------- */
  const scrollToBottom = () => {
    bottomAnchorRef.current?.scrollIntoView({
      block: 'end',
      behavior: 'smooth'
    });
  };

  useLayoutEffect(() => {
    scrollToBottom();
    const t = setTimeout(scrollToBottom, 150);
    return () => clearTimeout(t);
  }, [messages, isTyping]);

  /* ---------------- ENVÍO ---------------- */
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userText = input;
    setInput('');

    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setIsTyping(true);

    try {
      const context =
        "Materia: Matemáticas 9°. TEXTO fuera de $, fórmulas SOLO dentro de $.";
      const response = await sendMessageToTutor(userText, context);

      setMessages(prev => [...prev, { role: 'ai', content: response }]);
      if (!response.includes('SIN ENERGÍA')) {
        setEnergy(prev => Math.max(0, prev - 1));
      }
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'ai', content: '⚠️ Error de conexión.' }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  /* =====================================================
     RENDER
===================================================== */
  return (
    <div className="fixed inset-0 flex bg-slate-100 font-sans overflow-hidden">

      {/* ================= RUTA IZQUIERDA ================= */}
      <aside className="w-80 bg-slate-900 text-slate-300 hidden lg:flex flex-col border-r border-slate-800 shrink-0 min-h-0">
        <div className="p-6 border-b border-slate-800 shrink-0">
          <h2 className="text-white font-bold flex items-center gap-2">
            <Map size={18} className="text-blue-500" />
            Ruta de Aprendizaje
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Mundo 1: El Lenguaje Oculto
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">

          {/* ACTIVO */}
          <div className="relative pl-6 border-l-2 border-blue-600">
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.6)]" />
            <h3 className="text-white font-bold text-sm">
              1. La Balanza (Definición)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Concepto de igualdad
            </p>
          </div>

          {/* BLOQUEADO */}
          <div className="relative pl-6 border-l-2 border-slate-700 opacity-60">
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-slate-600 rounded-full border-2 border-slate-900" />
            <h3 className="text-slate-400 font-bold text-sm">
              2. Despeje Básico
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Resolver ecuaciones simples
            </p>
          </div>

        </div>
      </aside>

      {/* ================= CHAT ================= */}
      <main className="flex-1 flex flex-col bg-white min-w-0">

        {/* HEADER */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-800 text-lg">Álgebra</span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold">
              Nodo 1
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200">
            <Zap
              size={16}
              className={
                energy > 0
                  ? 'text-yellow-500 fill-yellow-500'
                  : 'text-slate-300'
              }
            />
            <span className="font-bold text-slate-700 text-sm">
              {loading ? '...' : energy}
            </span>
          </div>
        </header>

        {/* MENSAJES */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50 min-h-0">
          <div className="space-y-6">

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user'
                  ? 'justify-end'
                  : 'justify-start'
                  }`}
              >
                <div
                  className={`max-w-[85%] lg:max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                    }`}
                >
                  <MathErrorBoundary
                    fallback={
                      <div className="text-red-500 text-xs bg-red-50 p-2 rounded">
                        Error de formato
                      </div>
                    }
                  >
                    <ReactMarkdown
                      remarkPlugins={[remarkMath]}
                      rehypePlugins={[
                        [rehypeKatex, { throwOnError: false, strict: false }]
                      ]}
                    >
                      {cleanMessageContent(msg.content)}
                    </ReactMarkdown>
                  </MathErrorBoundary>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-200 px-4 py-2 rounded-full text-xs font-bold animate-pulse">
                  Escribiendo...
                </div>
              </div>
            )}

          </div>
          <div ref={bottomAnchorRef} className="h-1" />
        </div>

        {/* INPUT */}
        <div className="p-4 bg-white border-t shrink-0">
          <div className="max-w-3xl mx-auto flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              placeholder="Escribe tu duda aquí..."
              className="
                flex-1
                bg-slate-100
                text-slate-800
                placeholder:text-slate-400
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isTyping}
              className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-slate-300"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </main>

      {/* ================= OBJETIVOS ================= */}
      <aside className="w-72 bg-white border-l hidden xl:flex flex-col p-6 text-slate-800 opacity-100">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <CheckCircle2 size={18} className="text-green-500" />
          Objetivos
        </h3>

        <div className="space-y-3 mb-8 opacity-100">
          <div className="flex gap-3 items-start p-3 bg-slate-50 rounded border border-slate-200">
            <div className="w-5 h-5 rounded-full border-2 border-slate-300 mt-0.5" />
            <p className="text-sm text-slate-700">
              Entender qué es una ecuación.
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-slate-50 rounded border border-slate-200">
            <div className="w-5 h-5 rounded-full border-2 border-slate-300 mt-0.5" />
            <p className="text-sm text-slate-700">
              Resolver 3 ejercicios básicos.
            </p>
          </div>
        </div>

        <div className="mt-auto bg-orange-50 p-4 rounded-xl border border-orange-200">
          <h4 className="font-bold text-orange-800 text-sm mb-2 flex gap-2">
            <AlertTriangle size={16} />
            ¿Estás atascado?
          </h4>
          <p className="text-xs text-orange-700 mb-3">
            Si sientes frustración, pide ayuda al docente.
          </p>
          <button className="w-full py-2 bg-white border border-orange-300 text-orange-600 font-bold rounded hover:bg-orange-100">
            🆘 Solicitar Ayuda Humana
          </button>
        </div>
      </aside>
    </div>
  );
}
