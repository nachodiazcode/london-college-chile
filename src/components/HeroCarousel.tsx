import { useState, useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import SectionAnnotation from './SectionAnnotation'
import SocialRail from './SocialRail'

export default function HeroCarousel() {
  const { logoShieldSrc, handleSmartLink } = useTheme()
  const { data } = useCustomizer()
  const slides = data.slides
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSlide(s => (s + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [slides.length])

  const prev = () => setSlide(s => (s - 1 + slides.length) % slides.length)
  const next = () => setSlide(s => (s + 1) % slides.length)
  const title = slides[slide]?.title ?? ''
  const longTitle = title.replace(/\s+/g, ' ').trim().length > 40

  return (
    <section id="inicio" className="relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionAnnotation
          code="ARQ-01"
          title="Hero Principal & Propuesta de Valor"
          rationale="Comunica en menos de 3 segundos que es una institución 100% gratuita reconocida por el MINEDUC, con CTA directo para postular."
        />
      </div>

      <div className="relative flex min-h-[max(560px,calc(100svh-6.8125rem))] md:min-h-[max(620px,min(820px,calc(100svh-6.8125rem)))] overflow-hidden">
        {/* Slides */}
        {slides.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <img
              src={s.img}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{ animation: i === slide ? 'kenburns 8s ease-out forwards' : 'none' }}
            />
            <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-[#0D2240]/90 via-[#0D2240]/60 to-[#0D2240]/20 sm:to-transparent" />
          </div>
        ))}

        {/* Content overlay */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 flex items-center pt-10 pb-20 sm:py-16">
          <div className="max-w-2xl">
            {/* Accreditation Badge */}
            <div className="hero-badge inline-flex items-center gap-2 bg-[#0D2240]/85 backdrop-blur-md border border-amber-400/30 rounded-full pl-2 pr-3.5 sm:pr-4 py-1.5 mb-5 sm:mb-6 shadow-lg shadow-black/20 hover:border-amber-400/50 transition-all max-w-full">
              <img src={logoShieldSrc} alt="" className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0 drop-shadow-sm" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-white tracking-wide truncate">
                {data.heroBadge1} <span className="text-amber-300 font-normal">{data.heroBadge2}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className={`hero-title font-serif-prestige text-3xl sm:text-4xl md:text-5xl ${longTitle ? 'lg:text-5xl' : 'lg:text-6xl'} font-extrabold text-white leading-[1.15] sm:leading-[1.1] mb-4 sm:mb-5 drop-shadow-md whitespace-pre-line`}>
              {slides[slide]?.title}
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed mb-6 sm:mb-8 max-w-xl font-light">
              {slides[slide]?.subtitle}
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href={data.heroBtn1Url || '/contacto'}
                onClick={e => handleSmartLink(e, data.heroBtn1Url || '/contacto')}
                className="hero-cta group bg-gradient-to-r from-[#C41E24] via-[#b8181e] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-red-900/40 hover:shadow-xl hover:scale-[1.02] text-center"
              >
                <span>{data.heroBtn1Text}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={data.heroBtn2Url || '/admision'}
                onClick={e => handleSmartLink(e, data.heroBtn2Url || '/admision')}
                className="hero-cta-sec bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-white/40 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-[1.02] text-center justify-center"
              >
                {data.heroBtn2Text}
              </a>
            </div>
            <SocialRail placement="flow" />
          </div>
        </div>

        <SocialRail placement="hero" />

        {/* Navigation arrows (desktop & tablet landscape only) */}
        <button onClick={prev} aria-label="Slide anterior" className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} aria-label="Siguiente slide" className="hidden md:flex absolute right-[4.5rem] top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105">
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots & Progress */}
        <div className="absolute bottom-10 sm:bottom-8 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === slide ? 'w-7 sm:w-8 bg-gradient-to-r from-amber-400 to-[#C41E24]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
