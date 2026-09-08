import { ArrowRight } from 'lucide-react'
import SectionAnnotation from './SectionAnnotation'

export default function CTASection() {
  return (
    <section className="relative py-20 md:py-24 overflow-hidden cta-section">
      <div className="cta-gradient-bg absolute inset-0 bg-gradient-to-r from-[#C41E24] to-[#1B3A6B]" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <SectionAnnotation
          code="ARQ-07"
          title="Embudo Final de Admisión"
          rationale="Cierre persuasivo para capturar apoderados indecisos con dos caminos claros: postulación o agendar visita."
        />

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 cta-heading">¿Listo para ser parte de London College?</h2>
        <p className="text-lg text-white/80 mb-8 cta-subheading">Proceso de admisión 2027 abierto. Postula hoy y forma parte de nuestra comunidad educativa.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contacto" className="cta-btn-primary bg-white text-[#C41E24] px-8 py-3.5 rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2">
            Iniciar Postulación <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contacto" className="cta-btn-secondary border-2 border-white text-white px-8 py-3.5 rounded-lg text-sm font-bold hover:bg-white/10 transition-colors">
            Agendar Visita
          </a>
        </div>
      </div>
    </section>
  )
}
