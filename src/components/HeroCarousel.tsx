import { useState, useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { SLIDES } from '../data/content'
import SectionAnnotation from './SectionAnnotation'

export default function HeroCarousel() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000)
    return () => clearInterval(id)
  }, [])

  const prev = () => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setSlide(s => (s + 1) % SLIDES.length)

  return (
    <section id="inicio" className="relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionAnnotation
          code="ARQ-01"
          title="Hero Principal & Propuesta de Valor"
          rationale="Comunica en menos de 3 segundos que es una institución 100% gratuita reconocida por el MINEDUC, con CTA directo para postular."
        />
      </div>

      <div className="relative h-[520px] md:h-[600px] overflow-hidden">
        {/* Slides */}
        {SLIDES.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <img
              src={s.img}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{ animation: i === slide ? 'kenburns 8s ease-out forwards' : 'none' }}
            />
            <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-[#0D2240]/85 via-[#0D2240]/50 to-transparent" />
          </div>
        ))}

        {/* Content overlay */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
          <div className="max-w-xl">
            <div className="hero-badge inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C41E24] animate-pulse" />
              <span className="text-xs font-semibold text-white tracking-wide">100% Gratuito · MINEDUC</span>
            </div>
            <h1 className="hero-title text-4xl md:text-5xl font-bold text-white leading-tight mb-5 whitespace-pre-line">
              {SLIDES[slide].title}
            </h1>
            <p className="hero-subtitle text-base md:text-lg text-gray-200 leading-relaxed mb-8 max-w-md">
              {SLIDES[slide].subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contacto" className="hero-cta bg-[#C41E24] hover:bg-[#a81920] text-white px-7 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl">
                Postula Aquí <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#niveles" className="hero-cta-sec bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white px-7 py-3 rounded-lg text-sm font-semibold transition-all">
                Conocer más
              </a>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button onClick={prev} aria-label="Slide anterior" className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} aria-label="Siguiente slide" className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all">
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === slide ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
