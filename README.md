# Plataforma Educativa Integral

Un sistema avanzado de gestión del aprendizaje diseñado principalmente para matemáticas, con la flexibilidad de adaptarse a los pensums (currículos) de cualquier institución educativa. Genera estadísticas avanzadas de rendimiento y conecta a toda la comunidad escolar a través de múltiples perfiles.

## 🚀 Demo
[Ver en producción](https://url.com) — o — "En desarrollo"

## 🛠️ Stack
- Frontend: Next.js (React), Tailwind CSS, KaTeX (renderizado matemático)
- Backend: NestJS
- Base de datos & Auth: Supabase (PostgreSQL)
- Inteligencia Artificial: Google Gemini AI (Análisis, asistencia de ejercicios y estadísticas)

## ✨ Funcionalidades principales
- Renderizado avanzado de fórmulas matemáticas mediante markdown y KaTeX.
- Adaptabilidad a currículos (pensums) institucionales personalizados.
- Generación de estadísticas avanzadas de rendimiento y aprendizaje predictivo.
- Interfaz adaptada a 4 perfiles conectados en tiempo real: Estudiante, Docente, Acudiente (padres/tutores) y Directivas.

## ⚙️ Instalación local
```bash
git clone ...
# Configuración del Backend
cd backend
cp .env.example .env  # Configura tus variables de Supabase y Gemini
npm install
npm run start:dev

# Configuración del Frontend
cd ../frontend
cp .env.example .env.local # Configura tus variables de Supabase
npm install
npm run dev
```

## 📌 Estado
En desarrollo / En producción
