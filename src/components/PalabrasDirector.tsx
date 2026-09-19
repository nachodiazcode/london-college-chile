import { useTheme } from '../hooks/useTheme'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function PalabrasDirector() {
  const { dark, bgCard, text1, text2, wireframe } = useTheme()
  const ref = useScrollReveal()

  return (
    <section id="director" className={`py-20 md:py-28 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-04"
          title="Liderazgo & Humanización Institucional"
          rationale="Conecta a los sostenedores con la comunidad mediante un mensaje cercano, reforzando la misión formadora del colegio."
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image with prestige frame */}
          <div className="relative">
            <div className="absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 w-full h-full rounded-3xl border-2 border-amber-400/40 -z-10" />
            <div className="absolute -bottom-2.5 -right-2.5 sm:-bottom-3 sm:-right-3 w-full h-full rounded-3xl bg-[#0D2240]/15 dark:bg-amber-400/5 -z-10" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80"
                alt="Director del Centro Educacional London College"
                className="w-full aspect-[4/5] object-cover group-hover:scale-103 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
            </div>

            {/* Quotation floating card */}
            <div className={`absolute -bottom-4 right-2 sm:-right-6 sm:-bottom-6 p-4 sm:p-6 rounded-2xl shadow-xl max-w-[210px] sm:max-w-[240px] ${bgCard} border border-amber-400/30 backdrop-blur-md`}>
              <div className="font-serif-prestige text-2xl sm:text-3xl font-extrabold text-amber-500 leading-none mb-1.5 sm:mb-2">“</div>
              <p className={`text-xs sm:text-sm italic font-medium leading-snug ${text2}`}>
                Formar personas íntegras con empatía, disciplina y superación continua.
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-[#C41E24]" />
              <p className={`text-xs sm:text-sm font-bold tracking-[0.2em] uppercase ${
                wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'
              }`}>
                Liderazgo Educacional
              </p>
            </div>

            <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight ${text1}`}>
              Palabras de Rectoría
            </h2>

            <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${text2}`}>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                Estimados padres, apoderados y estudiantes de nuestra querida comunidad:
              </p>
              <p>
                Es un honor darles la más cálida bienvenida al <strong>Centro Educacional London College</strong>. Durante más de tres décadas, nuestra vocación ha sido brindar una educación pública de excelencia, formativa, inclusiva y con un profundo sentido de pertenencia.
              </p>
              <p>
                Nuestra propuesta pedagógica no se limita a resultados académicos; cultivamos el talento, la empatía y la responsabilidad cívica para que nuestros graduados lideren positivamente sus vidas y el desarrollo del país.
              </p>
            </div>

            {/* Signature & Role */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-serif-prestige font-bold text-base text-slate-900 dark:text-white">
                  Héctor Valenzuela B.
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Rector & Sostenedor Institucional
                </div>
              </div>

              <a
                href="#sellos"
                className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-all shadow-sm ${
                  wireframe
                    ? 'bg-slate-800 hover:bg-slate-900 text-white border border-slate-900'
                    : 'bg-[#1B3A6B] hover:bg-[#142e54] text-white hover:shadow-md'
                }`}
              >
                <span>Conocer Ideario Valórico</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
