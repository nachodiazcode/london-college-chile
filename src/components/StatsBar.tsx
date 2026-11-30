import SectionAnnotation from './SectionAnnotation'
import { GraduationCap, Briefcase, Award, Building2 } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'
import { useTheme } from '../hooks/useTheme'

const ICONS = [GraduationCap, Briefcase, Award, Building2]

interface StatsBarProps {
  compact?: boolean
}

export default function StatsBar({ compact = false }: StatsBarProps) {
  const { data } = useCustomizer()
  const { bg } = useTheme()
  const verticalSpacing = compact
    ? 'py-6 sm:py-8'
    : 'pt-14 sm:pt-20 md:pt-24 pb-4 sm:pb-6'

  return (
    <section className={`relative z-20 ${verticalSpacing} px-4 sm:px-6 transition-colors duration-300 ${bg} stats-bar`}>
      <div className="max-w-6xl mx-auto">
        <SectionAnnotation
          code="ARQ-02"
          title="Prueba Social & Métricas de Autoridad"
          rationale="Cifras clave que aportan peso institucional, trayectoria comprobable y tranquilidad a padres y apoderados."
          className="mb-4"
        />
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0A192F] via-[#0D2240] to-[#0A192F] border border-amber-400/20 shadow-xl shadow-slate-950/15">
          <div className="grid grid-cols-2 md:grid-cols-4 stats-grid">
            {data.stats.map((s, idx) => {
              const IconComp = ICONS[idx % ICONS.length]
              const cellDividers =
                idx === 0
                  ? 'border-b border-r border-white/10 md:border-b-0'
                  : idx === 1
                  ? 'border-b border-white/10 md:border-b-0 md:border-r'
                  : idx === 2
                  ? 'border-r border-white/10'
                  : ''
              return (
                <div
                  key={idx}
                  className={`px-4 py-4 sm:px-6 sm:py-6 lg:py-7 flex flex-col items-center justify-center text-center transition-colors duration-300 hover:bg-white/[0.04] group ${cellDividers}`}
                >
                  <IconComp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400/90 mb-1.5 sm:mb-2.5 group-hover:scale-110 transition-transform" />
                  <div className="font-serif-prestige text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none stat-number">
                    <span className="text-amber-400">{s.n}</span>
                  </div>
                  <div className="text-[11px] sm:text-xs md:text-sm text-slate-300 mt-1.5 sm:mt-2 font-medium tracking-wide stat-label leading-snug">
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
