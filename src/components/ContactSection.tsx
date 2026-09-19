import { useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle, Clock } from 'lucide-react'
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

  const inputClass = `w-full px-4 py-3.5 rounded-xl border text-base sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#C41E24]/30 focus:border-[#C41E24] contact-input ${
    dark
      ? 'bg-[#0A192F] border-white/10 text-white placeholder:text-gray-500'
      : 'bg-slate-50 border-gray-200 text-slate-800 placeholder:text-gray-400 focus:bg-white'
  }`

  return (
    <section id="contacto" className={`py-20 md:py-28 transition-colors duration-300 ${bg}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-08"
          title="Captura Multicanal & Geolocalización"
          rationale="Permite resolver dudas en el momento mediante 3 canales: formulario categorizado, enlace directo a WhatsApp y mapa interactivo."
        />

        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm font-bold text-[#C41E24] tracking-[0.25em] uppercase mb-3 contact-badge">
            Atención a la Comunidad
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold ${text1}`}>
            Canales de Contacto & Admisión
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full" />
          <p className={`mt-4 ${text2} max-w-xl mx-auto text-sm sm:text-base font-light`}>
            Estamos a tu disposición para orientarte sobre vacantes, requisitos y visitas guiadas a nuestras sedes.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Info Cards */}
            <div className={`${bgCard} border ${border} rounded-3xl p-6 sm:p-7 space-y-6 contact-card shadow-sm`}>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#C41E24]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#C41E24]" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Central Telefónica</h4>
                  <a href="tel:+56222823235" className={`text-sm ${text2} hover:text-[#C41E24] transition-colors font-medium`}>+56 2 2282 3235</a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Línea directa secretaría académica</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#1B3A6B]" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Correo Electrónico</h4>
                  <a href="mailto:contacto@londoncollege.cl" className={`text-sm ${text2} hover:text-[#C41E24] transition-colors font-medium`}>contacto@londoncollege.cl</a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Respuestas en menos de 24h hábiles</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-400/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Horario de Atención</h4>
                  <p className={`text-sm ${text2} font-medium`}>Lunes a Viernes: 08:00 a 17:30 hrs</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Atención continuada presencial y remota</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#1B3A6B]" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Dirección Sede Central</h4>
                  <p className={`text-sm ${text2} font-medium`}>Gral. Arriagada #752, La Florida</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Región Metropolitana, Santiago de Chile</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/56222823235"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-3xl p-5 sm:p-6 transition-all group whatsapp-btn shadow-lg shadow-green-900/10 hover:shadow-xl hover:scale-[1.02]"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm sm:text-base">WhatsApp Institucional</span>
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                </div>
                <div className="text-xs text-white/90 font-light">Asistencia rápida para postulaciones y consultas</div>
              </div>
            </a>

            {/* Map */}
            <div className={`rounded-3xl overflow-hidden border ${border} h-52 map-box shadow-sm`}>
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
