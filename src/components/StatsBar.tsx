import { STATS } from '../data/content'
import SectionAnnotation from './SectionAnnotation'

export default function StatsBar() {
  return (
    <section className="bg-[#1B3A6B] text-white py-0 relative z-10 stats-bar">
      <div className="max-w-7xl mx-auto px-6">
        <SectionAnnotation
          code="ARQ-02"
          title="Prueba Social & Métricas de Autoridad"
          rationale="Cifras clave que aportan peso institucional, trayectoria comprobable y tranquilidad a padres y apoderados."
          className="my-3"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 stats-grid">
          {STATS.map(s => (
            <div key={s.label} className="py-6 md:py-8 text-center stat-item">
              <div className="text-2xl md:text-3xl font-bold text-[#D4A843] stat-number">{s.n}</div>
              <div className="text-xs md:text-sm text-blue-200 mt-1 font-medium stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
