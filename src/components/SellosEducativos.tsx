import { SELLOS } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function SellosEducativos() {
  const ref = useScrollReveal()

  return (
    <section id="sellos" className="bg-[#0D2240] py-20 md:py-28 relative overflow-hidden sellos-section">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#1B3A6B]/30 rounded-full blur-[100px]" />
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10 reveal-group">
        <SectionAnnotation
          code="ARQ-05"
          title="Diferenciadores Valóricos & Sellos Institucionales"
          rationale="Comunica los 4 pilares formativos (Acogedora, Calidad, Compromiso, Participativa) que diferencian al colegio en la comuna."
        />

        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-[#D4A843] tracking-widest uppercase mb-2">Nuestro Ideario</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Sellos Educativos</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SELLOS.map(s => (
            <div key={s.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group sello-card">
              <div className="w-12 h-12 rounded-xl bg-[#D4A843]/20 flex items-center justify-center mb-5 group-hover:bg-[#D4A843]/30 transition-colors sello-icon">
                <s.icon className="w-6 h-6 text-[#D4A843]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 sello-title">{s.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed sello-text">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
