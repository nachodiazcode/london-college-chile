import { ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import SectionAnnotation from './SectionAnnotation'

export default function CTASection() {
  const { logoShieldSrc } = useTheme()

  return (
    <section className="relative py-20 md:py-28 overflow-hidden cta-section bg-gradient-to-r from-[#961217] via-[#C41E24] to-[#1B3A6B]">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-[#0A192F]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <SectionAnnotation
          code="ARQ-07"
          title="Embudo Final de Admisión"
          rationale="Cierre persuasivo para capturar apoderados indecisos con dos caminos claros: postulación o agendar visita."
        />

        {/* Crest container */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 p-3.5 shadow-2xl flex items-center justify-center hover:scale-108 transition-all duration-300">
            <img src={logoShieldSrc} alt="London College" className="w-full h-full object-contain drop-shadow-lg" />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-amber-200 mb-5">
          <span>✨ Proceso de Admisión 2027 Abierto</span>
        </div>

        <h2 className="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight cta-heading drop-shadow-md">
          Sé Parte de la Familia London College
        </h2>
        <p className="text-base sm:text-lg text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed cta-subheading">
          Educación 100% gratuita, valores sólidos y excelencia técnico-profesional en La Florida. Sigue estos 3 sencillos pasos:
        </p>

        {/* 3 Step Roadmap */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left">
          <div className="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
            <div className="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 01</div>
            <div className="text-white font-bold text-base mb-1">Postulación SAE</div>
            <p className="text-xs text-white/80 leading-relaxed">Inscribe a tu hijo(a) mediante la plataforma oficial del MINEDUC seleccionando nuestras sedes.</p>
          </div>

          <div className="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
            <div className="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 02</div>
            <div className="text-white font-bold text-base mb-1">Recepción & Guía</div>
            <p className="text-xs text-white/80 leading-relaxed">Nuestro equipo te contactará para guiarte en los antecedentes y documentación requerida.</p>
          </div>

          <div className="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
            <div className="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 03</div>
            <div className="text-white font-bold text-base mb-1">Matrícula Gratuita</div>
            <p className="text-xs text-white/80 leading-relaxed">Formaliza la matrícula sin costo alguno e integra a tu familia a nuestro proyecto educativo.</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contacto"
            className="cta-btn-primary w-full sm:w-auto bg-white text-[#961217] px-8 py-4 rounded-xl text-sm font-bold hover:bg-amber-50 transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2 group"
          >
            <span>Iniciar Consulta de Admisión</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/56222823235"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn-secondary w-full sm:w-auto bg-black/25 hover:bg-black/40 border-2 border-white/40 text-white px-8 py-4 rounded-xl text-sm font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}
