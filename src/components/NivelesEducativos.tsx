import { ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { NIVELES } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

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

        <div className="text-center mb-14">
          <p className={`text-sm font-semibold tracking-widest uppercase mb-2 ${wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'}`}>
            Oferta Académica
          </p>
          <h2 className={`text-3xl md:text-4xl font-bold ${text1}`}>Nuestros Niveles</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {NIVELES.map(n => (
            <div key={n.title} className={`group rounded-2xl overflow-hidden border transition-all hover:shadow-xl hover:-translate-y-1 ${border} ${bgCard}`}>
              <div className="relative h-52 overflow-hidden">
                <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: wireframe ? '#334155' : n.color }}>
                    <n.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className={`text-lg font-bold mb-2 ${text1}`}>{n.title}</h3>
                <p className={`text-sm leading-relaxed ${text2}`}>{n.desc}</p>
                <a href="#contacto" className={`inline-flex items-center gap-1 text-sm font-semibold mt-4 hover:gap-2 transition-all ${
                  wireframe ? 'text-slate-800 hover:text-black font-mono' : 'text-[#C41E24]'
                }`}>
                  Más información <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
