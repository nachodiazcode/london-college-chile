import { useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { WhatsAppIcon } from './SocialIcons'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function ContactSection() {
  const { dark, bg, bgCard, text1, text2, border } = useTheme()
  const [submitted, setSubmitted] = useState(false)
  const ref = useScrollReveal()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputClass = `w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#C41E24]/30 focus:border-[#C41E24] contact-input ${
    dark
      ? 'bg-[#0D1B2A] border-white/10 text-white placeholder:text-gray-500'
      : 'bg-white border-gray-200 text-slate-800 placeholder:text-gray-400'
  }`

  return (
    <section id="contacto" className={`py-20 md:py-28 transition-colors duration-300 ${bg}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-08"
          title="Captura Multicanal & Geolocalización"
          rationale="Permite resolver dudas en el momento mediante 3 canales: formulario categorizado, enlace directo a WhatsApp y mapa interactivo."
        />

        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-[#C41E24] tracking-widest uppercase mb-2 contact-badge">Contáctanos</p>
          <h2 className={`text-3xl md:text-4xl font-bold ${text1}`}>¿Tienes Preguntas?</h2>
          <p className={`mt-3 ${text2} max-w-lg mx-auto`}>Estamos aquí para ayudarte. Escríbenos y te responderemos a la brevedad.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Info Cards */}
            <div className={`${bgCard} border ${border} rounded-2xl p-6 space-y-5 contact-card`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#C41E24]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4.5 h-4.5 text-[#C41E24]" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${text1}`}>Teléfono</h4>
                  <a href="tel:+56222823235" className={`text-sm ${text2} hover:text-[#C41E24] transition-colors`}>+56 2 2282 3235</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4.5 h-4.5 text-[#1B3A6B]" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${text1}`}>Email</h4>
                  <a href="mailto:contacto@londoncollege.cl" className={`text-sm ${text2} hover:text-[#C41E24] transition-colors`}>contacto@londoncollege.cl</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4A843]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5 text-[#D4A843]" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${text1}`}>Dirección</h4>
                  <p className={`text-sm ${text2}`}>Gral. Arriagada #752, La Florida</p>
                  <p className={`text-sm ${text2}`}>Santiago, Chile</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/56222823235"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-2xl p-5 transition-colors group whatsapp-btn"
            >
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">Escríbenos por WhatsApp</div>
                <div className="text-xs text-white/80">Respuesta rápida</div>
              </div>
            </a>

            {/* Map */}
            <div className={`rounded-2xl overflow-hidden border ${border} h-48 map-box`}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.7!2d-70.58!3d-33.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTMzLjUyLC03MC41OA!5e0!3m2!1ses!2scl!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación London College"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 ${bgCard} border ${border} rounded-2xl p-8 contact-form-card`}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${text1}`}>¡Mensaje Enviado!</h3>
                <p className={`${text2}`}>Te contactaremos pronto. Gracias por tu interés.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Nombre</label>
                    <input type="text" placeholder="Tu nombre" className={inputClass} required />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Apellido</label>
                    <input type="text" placeholder="Tu apellido" className={inputClass} required />
                  </div>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Email</label>
                  <input type="email" placeholder="tu@email.com" className={inputClass} required />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Teléfono</label>
                  <input type="tel" placeholder="+56 9 1234 5678" className={inputClass} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Asunto</label>
                  <select className={inputClass} required>
                    <option value="">Selecciona un asunto</option>
                    <option value="admision">Admisión 2027</option>
                    <option value="informacion">Información general</option>
                    <option value="visita">Agendar visita</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Mensaje</label>
                  <textarea rows={4} placeholder="Escribe tu mensaje aquí..." className={`${inputClass} resize-none`} required />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C41E24] hover:bg-[#a81920] text-white px-6 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md submit-btn"
                >
                  Enviar Mensaje <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
