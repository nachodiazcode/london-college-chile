import SectionAnnotation from './SectionAnnotation'
import { GraduationCap, Briefcase, Award, Building2 } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'

const ICONS = [GraduationCap, Briefcase, Award, Building2]

export default function StatsBar() {
  const { data } = useCustomizer()

  return (
    <section className="relative z-20 -mt-8 sm:-mt-12 px-4 sm:px-6 stats-bar">
      <div className="max-w-6xl mx-auto">
        <SectionAnnotation
          code="ARQ-02"
          title="Prueba Social & Métricas de Autoridad"
          rationale="Cifras clave que aportan peso institucional, trayectoria comprobable y tranquilidad a padres y apoderados."
          className="mb-4"
        />
        <div className="bg-gradient-to-b from-[#0A192F] via-[#0E2342] to-[#0A192F] border border-amber-400/25 rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-950/40 p-4 sm:p-6 lg:p-7 backdrop-blur-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 stats-grid">
            {data.stats.map((s, idx) => {
              const IconComp = ICONS[idx % ICONS.length]
              return (
                <div
                  key={idx}
                  className="bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/30 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col items-center text-center transition-all duration-300 group shadow-inner"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all">
                    <IconComp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                  </div>
                  <div className="font-serif-prestige text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight stat-number">
                    <span className="text-amber-400">{s.n}</span>
                  </div>
                  <div className="text-[11px] sm:text-xs md:text-sm text-slate-300 mt-1 sm:mt-1.5 font-medium tracking-wide stat-label leading-tight">
                    {s.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
