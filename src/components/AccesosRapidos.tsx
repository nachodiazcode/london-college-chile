import { BookOpen, GraduationCap, Heart, Users } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

const ACCESS_ICONS = [BookOpen, GraduationCap, Heart, Users]

export default function AccesosRapidos() {
  const { bg, text1, wireframe, handleSmartLink } = useTheme()
  const { data } = useCustomizer()
  const ref = useScrollReveal()

  return (
    <section id="accesos" className={`py-20 md:py-28 transition-colors duration-300 ${bg}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-06"
          title="Accesos Frecuentes de la Comunidad"
          rationale="Permite a estudiantes y apoderados llegar a UTP, Convivencia y portales clave sin navegar menús complejos."
        />

        <div className="text-center mb-16">
          <p className={`text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 ${
            wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'
          }`}>
            {data.accesosKicker}
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold ${text1}`}>
            {data.accesosHeading}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1B3A6B] via-amber-400 to-[#C41E24] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.quickAccess.map((a, idx) => {
            const IconComp = ACCESS_ICONS[idx % ACCESS_ICONS.length]
            return (
              <a
                key={idx}
                href={a.url || '/contacto'}
                onClick={e => handleSmartLink(e, a.url || '/contacto')}
                className={`quick-access-card relative overflow-hidden bg-gradient-to-br ${a.color} rounded-3xl p-7 text-white group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/15 flex flex-col justify-between`}
              >
                <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform" />
                
                <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <IconComp className="w-7 h-7 text-white drop-shadow-sm" />
                </div>

                <div>
                  <h4 className="font-serif-prestige text-xl font-bold mb-1 tracking-wide">{a.label}</h4>
                  <p className="text-xs text-white/80 font-light leading-relaxed">{a.subtitle}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-white/90 group-hover:text-white">
                  <span>Ingresar al portal</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
