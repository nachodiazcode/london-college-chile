import { useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle, Clock } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import { WhatsAppIcon } from './SocialIcons'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function ContactSection() {
  const { dark, bg, bgCard, text1, text2, border } = useTheme()
  const { data, addMessage } = useCustomizer()
  const [submitted, setSubmitted] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [nombre, setNombre] = useState('')
  const [apellido, setApellido] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [telefono, setTelefono] = useState('')
  const [asunto, setAsunto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const ref = useScrollReveal()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (pending) return
    const website = String(new FormData(e.currentTarget).get('website') || '')
    setPending(true)
    setError('')
    try {
      await addMessage({ nombre, apellido, email: emailInput, telefono, asunto, mensaje, website })
      setSubmitted(true)
      setNombre('')
      setApellido('')
      setEmailInput('')
      setTelefono('')
      setAsunto('')
      setMensaje('')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'No se pudo enviar tu consulta. Intenta nuevamente.')
    } finally {
      setPending(false)
    }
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
            {data.contactKicker}
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold ${text1}`}>
            {data.contactHeading}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full" />
          <p className={`mt-4 ${text2} max-w-xl mx-auto text-sm sm:text-base font-light`}>
            {data.contactSubheading}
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
                  <a href={`tel:${data.phoneLink}`} className={`text-sm ${text2} hover:text-[#C41E24] transition-colors font-medium`}>{data.phone}</a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Línea directa secretaría académica</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#1B3A6B]" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Correo Electrónico</h4>
                  <a href={`mailto:${data.email}`} className={`text-sm ${text2} hover:text-[#C41E24] transition-colors font-medium`}>{data.email}</a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Respuestas en menos de 24h hábiles</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-400/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Horario de Atención</h4>
                  <p className={`text-sm ${text2} font-medium`}>{data.schedule}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Atención continuada presencial y remota</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#1B3A6B]" />
                </div>
                <div>
                  <h4 className={`font-serif-prestige font-bold text-sm ${text1}`}>Dirección</h4>
                  <p className={`text-sm ${text2} font-medium`}>{data.addressMain}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Región Metropolitana, Santiago de Chile</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${data.whatsapp}`}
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
                src={data.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Colegio London"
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
                <h3 className={`text-xl font-bold mb-2 ${text1}`}>¡Consulta recibida!</h3>
                <p className={`${text2}`}>Tu consulta quedó registrada. El equipo del colegio puede revisarla y responderte con los datos que indicaste.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" aria-busy={pending}>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Sitio web</label>
                  <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Nombre</label>
                    <input type="text" maxLength={100} value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" className={inputClass} required />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Apellido</label>
                    <input type="text" maxLength={100} value={apellido} onChange={e => setApellido(e.target.value)} placeholder="Tu apellido" className={inputClass} required />
                  </div>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Email</label>
                  <input type="email" maxLength={254} value={emailInput} onChange={e => setEmailInput(e.target.value)} placeholder="tu@email.com" className={inputClass} required />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Teléfono</label>
                  <input type="tel" maxLength={40} value={telefono} onChange={e => setTelefono(e.target.value)} placeholder="+56 9 1234 5678" className={inputClass} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Asunto</label>
                  <select value={asunto} onChange={e => setAsunto(e.target.value)} className={inputClass} required>
                    <option value="">Selecciona un asunto</option>
                    <option value={`Admisión ${data.admissionYear}`}>Admisión {data.admissionYear}</option>
                    <option value="Información general">Información general</option>
                    <option value="Agendar visita">Agendar visita</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text1}`}>Mensaje</label>
                  <textarea maxLength={5000} rows={4} value={mensaje} onChange={e => setMensaje(e.target.value)} placeholder="Escribe tu mensaje aquí..." className={`${inputClass} resize-none`} required />
                </div>
                {error && <p role="alert" className="text-sm text-red-600 dark:text-red-300">{error}</p>}
                <button
                  disabled={pending}
                  type="submit"
                  className="w-full bg-[#C41E24] hover:bg-[#a81920] text-white px-6 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md submit-btn cursor-pointer"
                >
                  {pending ? 'Enviando…' : 'Enviar Mensaje'} <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
