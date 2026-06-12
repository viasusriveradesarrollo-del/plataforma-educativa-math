import { createClient } from '@supabase/supabase-js';

// 1. Configuración de clientes
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Inicializamos el cliente de Supabase nativo (es más estable para este caso)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Definimos la estructura de la respuesta
interface TutorResponse {
  success: boolean;
  data: string;
  timestamp: string;
}

export const sendMessageToTutor = async (message: string, context: string) => {
  // 2. Obtenemos el usuario actual usando la sesión del navegador
  const { data: { session } } = await supabase.auth.getSession();

  if (!session?.user) {
    throw new Error('No hay sesión activa. Por favor inicia sesión nuevamente.');
  }

  const userId = session.user.id;

  // 3. Enviamos el mensaje al Backend (NestJS)
  try {
    const response = await fetch(`${API_URL}/ai-tutor/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,       // ID real del usuario para cobrar energía
        message,      // Lo que escribió el alumno
        studentContext: context // Contexto del nodo/tema
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      // Si el error es por falta de energía, mostramos ese mensaje específico
      if (response.status === 400 || response.status === 500) {
         // A veces devolvemos el texto del error directamente en data o message
         throw new Error(errorData.message || 'Error del servidor');
      }
      throw new Error('Error comunicándose con el Tutor IA');
    }

    const result: TutorResponse = await response.json();
    
    // Si el backend devolvió un mensaje de "SIN ENERGÍA" como texto exitoso (según nuestra lógica anterior)
    if (result.data.includes("SIN ENERGÍA")) {
        return result.data; 
    }

    return result.data; 

  } catch (error) {
    console.error('Error en el servicio del Tutor:', error);
    // Retornamos el error para que se vea en el chat si es algo crítico
    return "⚠️ Error de conexión: No pudimos contactar al profesor virtual.";
  }
};