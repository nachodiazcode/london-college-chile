import { useTheme } from '../hooks/useTheme'
import { QUICK_ACCESS } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function AccesosRapidos() {
  const { bg, text1, wireframe } = useTheme()
  const ref = useScrollReveal()

  return (
    <section id="accesos" className={`py-20 md:py-28 transition-colors duration-300 ${bg}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-06"
          title="Accesos Frecuentes de la Comunidad"
          rationale="Permite a estudiantes y apoderados llegar a UTP, Convivencia y portales clave sin navegar menús complejos."
        />

        <div className="text-center mb-14">
          <p className={`text-sm font-semibold tracking-widest uppercase mb-2 ${
            wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'
          }`}>
            Comunidad
          </p>
          <h2 className={`text-3xl md:text-4xl font-bold ${text1}`}>Accesos Rápidos</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {QUICK_ACCESS.map(a => (
            <a key={a.label} href="#" className={`quick-access-card bg-gradient-to-br ${a.color} rounded-2xl p-6 md:p-8 text-center text-white group hover:shadow-xl hover:-translate-y-1 transition-all`}>
              <a.icon className="w-8 h-8 mx-auto mb-3 opacity-80 group-hover:opacity-100 transition-opacity" />
              <h4 className="text-lg font-bold">{a.label}</h4>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
