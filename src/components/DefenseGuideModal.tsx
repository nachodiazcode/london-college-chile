import { useTheme } from '../hooks/useTheme'
import { X, ShieldCheck, CheckCircle2, HelpCircle, Target, Smartphone, Zap, Award } from 'lucide-react'

export default function DefenseGuideModal() {
  const { showDefenseGuide, setShowDefenseGuide } = useTheme()

  if (!showDefenseGuide) return null

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="fixed inset-0" 
        onClick={() => setShowDefenseGuide(false)} 
        aria-hidden="true" 
      />
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10 border border-slate-200">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">Guía de Defensa de la Propuesta</h3>
              <p className="text-xs text-slate-400 mt-0.5">Argumentario estratégico para directivos, sostenedores y clientes</p>
            </div>
          </div>
          <button
            onClick={() => setShowDefenseGuide(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm leading-relaxed">

          {/* Intro Box */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <h4 className="font-bold text-amber-900 text-sm mb-1">🎯 Objetivo de esta presentación</h4>
            <p className="text-xs text-amber-800">
              Mostrar el <strong>Wireframe de Media Fidelidad</strong> primero permite validar la <strong>lógica de negocio, la arquitectura de contenidos y los flujos de matrícula</strong> antes de entrar en debates estéticos sobre colores o imágenes.
            </p>
          </div>

          {/* 6 Strategic Pillars */}
          <div>
            <h4 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-red-600" />
              Los 6 Pilares para Defender el Diseño
            </h4>
            <div className="grid md:grid-cols-2 gap-3">
              
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  1. Embudo de Admisión Directo
                </div>
                <p className="text-xs text-slate-600">
                  El llamado a la matrícula 2027 está visible en el primer scroll. El apoderado no tiene que buscar números ni descargar fichas para consultar.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" />
                  2. Prueba Social Cuantitativa
                </div>
                <p className="text-xs text-slate-600">
                  La barra de estadísticas (550+ alumnos, 30+ años, gratuidad MINEDUC) entrega confianza y legitimidad instantánea a nuevos apoderados.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <Smartphone className="w-4 h-4 text-purple-600 shrink-0" />
                  3. Enfoque Mobile-First
                </div>
                <p className="text-xs text-slate-600">
                  Más del 80% de los apoderados visitan la web desde su celular. El menú móvil, botones táctiles y WhatsApp responden a este hábito real.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                  4. Accesibilidad e Inclusión (WCAG)
                </div>
                <p className="text-xs text-slate-600">
                  Herramientas reales de inclusión escolar: aumento de tamaño de letra, modo alto contraste y modo oscuro, cumpliendo estándares modernos.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  5. Segmentación de Niveles
                </div>
                <p className="text-xs text-slate-600">
                  Diferenciación clara de Enseñanza Básica, Media Técnico-Profesional (Gastronomía, RRHH, Contabilidad) y Educación de Adultos vespertina.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                  <Zap className="w-4 h-4 text-indigo-600 shrink-0" />
                  6. Velocidad y Cero Mantención
                </div>
                <p className="text-xs text-slate-600">
                  Construido en React + Vite + Tailwind y desplegado en Netlify. Carga en menos de 1 segundo, seguro y sin plugins que requieran parches.
                </p>
              </div>

            </div>
          </div>

          {/* Objection Handling */}
          <div>
            <h4 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-slate-700" />
              Manejo de Objeciones del Cliente / Directorio
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="font-bold text-slate-900 mb-1">💬 "¿Por qué mostrar este formato sin colores (wireframe)?"</p>
                <p className="text-slate-600">
                  <strong>Respuesta recomendada:</strong> "Porque los colores generan opiniones subjetivas inmediatas. Este formato permite que evaluemos juntos la <em>arquitectura de información</em>: si los contenidos están en el orden correcto y si un apoderado encuentra lo que busca en 5 segundos."
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="font-bold text-slate-900 mb-1">💬 "¿Qué pasa si queremos agregar notas o pagos online más adelante?"</p>
                <p className="text-slate-600">
                  <strong>Respuesta recomendada:</strong> "La estructura es modular en componentes. El botón de 'Portal Apoderados' ya está preparado para conectarse a cualquier intranet o software escolar existente (Napsis, WebColegios, etc.) sin rehacer la web."
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="font-bold text-slate-900 mb-1">💬 "¿Cómo medimos si esta nueva web funciona mejor que la anterior?"</p>
                <p className="text-slate-600">
                  <strong>Respuesta recomendada:</strong> "A través del número de consultas recibidas en el formulario de contacto, clics directos al WhatsApp institucional y postulaciones concretadas para el año escolar."
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">London College · Propuesta Digital 2026</span>
          <button
            onClick={() => setShowDefenseGuide(false)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors"
          >
            Entendido, volver a la presentación
          </button>
        </div>

      </div>
    </div>
  )
}
