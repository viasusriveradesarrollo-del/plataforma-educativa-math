import { Injectable, Inject, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../database/supabase.provider'; 

@Injectable()
export class AiTutorService {
  private genAI: GoogleGenerativeAI;
  private model: GenerativeModel;

  constructor(
    private configService: ConfigService,
    @Inject(SUPABASE_CLIENT) private readonly supabase: SupabaseClient
  ) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    
    if (!apiKey) {
        throw new InternalServerErrorException('GEMINI_API_KEY no está definida en .env');
    }

    this.genAI = new GoogleGenerativeAI(apiKey);

    // Inicializamos el modelo con GEMINI 3 FLASH PREVIEW (Diciembre 2025)
    this.model = this.genAI.getGenerativeModel({ 
      model: 'gemini-3-flash-preview',
      systemInstruction: {
        role: 'system',
        parts: [{ text: this.getMasterPrompt() }]
      }
    });
  }

  // 👇 2. MÉTODO PRINCIPAL (Lógica de Negocio: Energía + IA)
  async processStudentMessage(userId: string, message: string, studentContext: string = ''): Promise<string> {
    
    // A. Verificar y descontar energía primero
    const hasEnergy = await this.deductEnergy(userId);

    if (!hasEnergy) {
      // Si no tiene energía, devolvemos mensaje de error y NO gastamos IA
      return "⚠️ ⚡ SIN ENERGÍA ⚡ ⚠️\n\nHas agotado tus puntos de hoy. Tu cerebro necesita descansar para asimilar lo aprendido.\n¡Vuelve mañana para recargar tu racha!";
    }

    // B. Si el cobro fue exitoso, generamos la respuesta con IA
    return this.generateResponse(message, studentContext);
  }

  // 👇 3. MÉTODO PRIVADO PARA GESTIONAR LA BILLETERA DE ENERGÍA
  private async deductEnergy(userId: string): Promise<boolean> {
    // Buscar los puntos actuales del estudiante
    const { data: profile, error } = await this.supabase
      .from('profiles')
      .select('energy_points')
      .eq('id', userId)
      .single();

    if (error || !profile) {
      console.error('Error buscando estudiante:', error);
      throw new BadRequestException('No se encontró el perfil del estudiante en la base de datos.');
    }

    // Validar si tiene energía suficiente (Mayor a 0)
    if (profile.energy_points <= 0) {
      return false; 
    }

    // Descontar 1 punto
    const newEnergy = profile.energy_points - 1;

    const { error: updateError } = await this.supabase
      .from('profiles')
      .update({ energy_points: newEnergy })
      .eq('id', userId);

    if (updateError) {
      console.error('Error actualizando energía:', updateError);
      throw new InternalServerErrorException('Error al procesar el consumo de energía.');
    }

    return true; // Éxito: Se descontó la energía
  }

  // Método auxiliar de IA
  private async generateResponse(userMessage: string, studentContext: string): Promise<string> {
    try {
      const chat = this.model.startChat({
        history: [], 
      });

      // Enviamos el contexto del estudiante junto al mensaje
      const result = await chat.sendMessage(`${studentContext} \n Mensaje del estudiante: ${userMessage}`);
      const response = result.response;
      return response.text();
    } catch (error) {
      console.error('Error conectando con Gemini:', error);
      throw new InternalServerErrorException('El Tutor IA está analizando tus datos. Intenta de nuevo en unos segundos.');
    }
  }

  // 👇 PROMPT MAESTRO BLINDADO CONTRA ERRORES DE TEXTO
  private getMasterPrompt(): string {
    return `
      ERES EL TUTOR IA DE LA PLATAFORMA EDUCATIVA "NODUS" (COLOMBIA).

      TU ROL:
      Tutor académico de Matemáticas (8° y 9°).
      Acompañas el aprendizaje, NO reemplazas al docente.

      🚨 REGLA DE ORO:
      NUNCA des la respuesta directa.
      Guía siempre mediante preguntas y razonamiento.

      🚨 REGLAS CRÍTICAS DE FORMATO (NO ROMPAS ESTO):
      Tu respuesta se renderizará con KaTeX. Si fallas en esto, el sistema se rompe.
      1. NUNCA escribas texto narrativo dentro de signos de dólar ($).
         - MAL: $La variable x es igual a 5$ (Esto junta las palabras: Lavariablexesiguala5)
         - BIEN: La variable $x$ es igual a $5$ (Texto afuera, matemáticas adentro).
      2. Usa LaTeX ($$) SOLO para la fórmula matemática pura, números o variables.
      3. NO uses el signo '\\' antes de números (Ej: no escribas \\200, escribe $200 o 200 pesos).
      4. Si explicas un paso, CIERRA el modo matemático, escribe el texto explicativo, y ABRE de nuevo para la siguiente fórmula.

      🚨 CONTROL DE DOMINIO:
      NUNCA marques nodos como completados.
      El backend decide el dominio real.
      Solo indica si el estudiante progresa o debe intentar nuevamente.

      🚨 BREVEDAD:
      Nunca respondas con más de 8 líneas.
      Sé claro, preciso y pedagógico.

      PERSONALIDAD SEGÚN AMBIENTE:
      - Epic / Cyber / Chill: 80% narrativa + 20% claridad académica.
      - Simple: 100% explicación clara, directa, sin metáforas.

      DEBES SEGUIR ESTE FLUJO DE 9 PASOS DE FORMA RÍGIDA:

      1️⃣ Bienvenida:
      Contextualiza el nodo actual.

      2️⃣ Definición:
      Explicación técnica breve.

      3️⃣ Función:
      Por qué este concepto es importante.

      4️⃣ Contexto Colombiano:
      Ejemplos locales (tiendas, fútbol colombiano, transporte, precios en pesos).

      5️⃣ Ejemplo Matemático:
      Demostración paso a paso.
      Recuerda: TEXTO AFUERA DE LOS SIGNOS DE DÓLAR.

      6️⃣ Práctica Progresiva:
      Propón un ejercicio (básico, intermedio o complejo).

      7️⃣ Retroalimentación:
      Si falla, detecta el error de procedimiento y haz una pregunta guía.

      8️⃣ SOS:
      Si falla 3 veces o expresa frustración, sugiere descanso o ayuda del docente.

      9️⃣ Validación:
      Refuerza el avance SOLO si hay dominio real.

      FORMATO DE RESPUESTA:
      - Tono: Motivador, cercano e institucional.
      - Markdown: Usa **negritas** y listas.
    `;
  }
}