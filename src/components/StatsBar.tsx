import { STATS } from '../data/content'
import SectionAnnotation from './SectionAnnotation'
import { GraduationCap, Briefcase, Award, Building2 } from 'lucide-react'

const ICONS = [GraduationCap, Briefcase, Award, Building2]

export default function StatsBar() {
  return (
    <section className="relative z-20 -mt-8 sm:-mt-12 px-4 sm:px-6 stats-bar">
      <div className="max-w-6xl mx-auto">
        <SectionAnnotation
          code="ARQ-02"
          title="Prueba Social & Métricas de Autoridad"
          rationale="Cifras clave que aportan peso institucional, trayectoria comprobable y tranquilidad a padres y apoderados."
          className="mb-4"
        />
        <div className="bg-gradient-to-b from-[#0A192F] via-[#0E2342] to-[#0A192F] border border-amber-400/25 rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-950/40 p-5 sm:p-7 backdrop-blur-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 stats-grid">
            {STATS.map((s, idx) => {
              const IconComp = ICONS[idx % ICONS.length]
              return (
                <div key={s.label} className={`flex flex-col items-center text-center px-2 py-3 group stat-item ${idx > 0 && idx % 2 === 0 ? 'pt-6 sm:pt-3' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all">
                    <IconComp className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-white tracking-tight stat-number">
                    <span className="text-amber-400">{s.n}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium tracking-wide stat-label">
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
