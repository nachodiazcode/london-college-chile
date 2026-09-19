import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { NIVELES } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

const NIVELES_FEATURES: Record<string, { tag: string; features: string[] }> = {
  'Enseñanza Básica': {
    tag: '1° a 8° Básico · 100% Gratuito',
    features: [
      'Formación valórica y académica integral',
      'Programa de Integración Escolar (PIE)',
      'Talleres artísticos, deportivos y robótica',
    ],
  },
  'Enseñanza Media': {
    tag: 'Técnico-Profesional · 3 Menciones',
    features: [
      'Gastronomía, RRHH y Contabilidad',
      'Convenios de práctica y titulación técnica',
      'Preparación PAES y vocacional continua',
    ],
  },
  'Formación de Adultos': {
    tag: 'Jornada Vespertina Flexible',
    features: [
      'Nivelación y culminación de estudios',
      'Horarios diseñados para trabajadores',
      'Acompañamiento docente cercano y humano',
    ],
  },
}

export default function NivelesEducativos() {
  const { bg, bgCard, text1, text2, border, wireframe } = useTheme()
  const ref = useScrollReveal()

  return (
    <section id="niveles" className={`py-20 md:py-28 transition-colors duration-300 ${bg}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-03"
          title="Segmentación de Oferta Académica"
          rationale="Filtra y orienta a 3 perfiles distintos de apoderado: Básica, Media Técnico-Profesional (Gastronomía, RRHH, Contabilidad) y Educación de Adultos vespertina."
        />

        <div className="text-center mb-16">
          <p className={`text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 ${wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'}`}>
            Excelencia & Vocación
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold ${text1}`}>
            Nuestra Oferta Formativa
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {NIVELES.map(n => {
            const extra = NIVELES_FEATURES[n.title] || { tag: 'Educación Gratuita', features: [] }
            return (
              <div
                key={n.title}
                className={`group rounded-3xl overflow-hidden border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between ${border} ${bgCard}`}
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={n.img}
                      alt={n.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    
                    {/* Badge pill */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                        {extra.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-5 flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                        style={{ backgroundColor: wireframe ? '#334155' : n.color }}
                      >
                        <n.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white drop-shadow-md">{n.title}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className={`text-sm leading-relaxed mb-5 ${text2}`}>{n.desc}</p>
                    
                    {/* Feature bullets */}
                    <ul className="space-y-2.5 mb-6 border-t pt-4 border-slate-100 dark:border-white/5">
                      {extra.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <a
                    href="#contacto"
                    className={`inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all gap-2 group-hover:gap-3 ${
                      wireframe
                        ? 'bg-slate-800 hover:bg-slate-900 text-white font-mono'
                        : 'bg-slate-100 hover:bg-[#C41E24] text-slate-800 hover:text-white dark:bg-white/5 dark:text-white dark:hover:bg-[#C41E24]'
                    }`}
                  >
                    <span>Consultar Postulación</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
