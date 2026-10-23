import { Heart, Star, Shield, Users } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

const SELLO_ICONS = [Heart, Star, Shield, Users]

export default function SellosEducativos() {
  const { data } = useCustomizer()
  const ref = useScrollReveal()

  return (
    <section id="sellos" className="bg-gradient-to-b from-[#0A192F] via-[#0D2240] to-[#0A192F] py-20 md:py-28 relative overflow-hidden sellos-section border-y border-amber-400/15">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C41E24]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/10 rounded-full blur-[120px]" />
      
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10 reveal-group">
        <SectionAnnotation
          code="ARQ-05"
          title="Diferenciadores Valóricos & Sellos Institucionales"
          rationale="Comunica los pilares formativos que diferencian al colegio en la comuna. Se pueden agregar o quitar desde el personalizador."
        />

        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm font-bold text-amber-400 tracking-[0.25em] uppercase mb-3">
            {data.sellosKicker}
          </p>
          <h2 className="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            {data.sellosHeading}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-[#C41E24] mx-auto mt-4 rounded-full" />
        </div>

        <div className={`grid sm:grid-cols-2 gap-6 ${data.sellos.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {data.sellos.map((s, idx) => {
            const IconComp = SELLO_ICONS[idx % SELLO_ICONS.length]
            return (
              <div
                key={`${s.title}-${idx}`}
                className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 rounded-3xl p-7 transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-500/5 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/10 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-400/60 transition-all shadow-inner">
                      <IconComp className="w-6 h-6 text-amber-300" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-serif-prestige text-xl font-bold text-white mb-3 group-hover:text-amber-200 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {s.text}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-amber-400/80 font-semibold group-hover:text-amber-300">
                  <span>Pilar Formativo</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
