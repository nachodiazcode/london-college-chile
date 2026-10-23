import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Bot, Send, X } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'
import { WhatsAppIcon } from './SocialIcons'

type Turn = { role: 'user' | 'assistant'; text: string }

function sameText(a: string, b: string) {
  return a.trim().toLocaleLowerCase('es') === b.trim().toLocaleLowerCase('es')
}

export default function SchoolBot() {
  const { data } = useCustomizer()
  const titleId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])

  const questions = data.botQuestions.filter(item => item.question.trim() && item.answer.trim())

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const ask = async (text: string) => {
    const message = text.trim()
    if (!message || pending) return
    const known = questions.find(item => sameText(item.question, message))
    const nextTurns: Turn[] = [...turns, { role: 'user', text: message }]
    setTurns(nextTurns)
    setDraft('')
    if (known) {
      setTurns([...nextTurns, { role: 'assistant', text: known.answer }])
      return
    }

    setPending(true)
    const facts = [
      `Nombre: ${data.collegeName}`,
      `Dirección: ${data.addressMain}`,
      `Teléfono: ${data.phone}`,
      `WhatsApp: ${data.whatsapp}`,
      `Correo: ${data.email}`,
      `Horario: ${data.schedule}`,
      `Admisión: ${data.admissionYear}`,
      'Educación 100% gratuita y reconocida por el MINEDUC. Una sede: San José de la Estrella #603, La Florida.',
      'Niveles: Pre Básica NT1 y NT2, Enseñanza Básica, Media Técnico-Profesional (Gastronomía, Recursos Humanos y Contabilidad) y jornada vespertina (Cuidados del Adulto Mayor y Manipulación de Alimentos).',
    ].join('\n')

    let answer = ''
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          whatsapp: data.whatsapp,
          facts,
          questions,
          history: nextTurns.slice(0, -1).slice(-6).map(turn => ({ role: turn.role, content: turn.text })),
        }),
      })
      if (response.ok) {
        const payload = (await response.json()) as { answer?: string }
        answer = payload.answer?.trim() || ''
      }
    } catch {
      answer = ''
    }
    setPending(false)
    setTurns([
      ...nextTurns,
      {
        role: 'assistant',
        text: answer || `Puedo responder las preguntas del colegio. Si necesitas otro dato, escríbenos por WhatsApp.`,
      },
    ])
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    void ask(draft)
  }

  return (
    <div className="print:hidden">
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="fixed bottom-40 right-4 z-[60] flex max-h-[min(32rem,70vh)] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:right-6"
        >
          <header className="flex items-start justify-between gap-3 bg-[#0D2240] px-4 py-3 text-white">
            <div>
              <p id={titleId} className="text-sm font-bold">
                Asistente {data.collegeName}
              </p>
              <p className="text-[11px] text-white/70">Responde con la información del colegio</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {turns.length === 0 && (
              <p className="text-xs leading-relaxed text-slate-500">
                Elige una pregunta o escribe la tuya.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {questions.map(item => (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => void ask(item.question)}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-left text-[11px] font-semibold text-[#0D2240] hover:border-[#C41E24] hover:text-[#C41E24]"
                >
                  {item.question}
                </button>
              ))}
            </div>
            {turns.map((turn, index) => (
              <p
                key={`${turn.role}-${index}`}
                className={`max-w-[95%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                  turn.role === 'user'
                    ? 'ml-auto bg-[#0D2240] text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {turn.text}
              </p>
            ))}
            {pending && <p className="text-[11px] text-slate-400">Escribiendo…</p>}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-slate-100 px-3 py-3">
            <input
              ref={inputRef}
              value={draft}
              onChange={event => setDraft(event.target.value)}
              placeholder="Escribe tu consulta"
              aria-label="Escribe tu consulta"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#2271b1]"
            />
            <button
              type="submit"
              aria-label="Enviar consulta"
              disabled={pending || !draft.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C41E24] text-white disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <a
            href={`https://wa.me/${data.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-slate-100 px-3 py-2.5 text-[11px] font-bold text-[#128C7E] hover:bg-slate-50"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            También por WhatsApp
          </a>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? 'Cerrar asistente' : 'Abrir asistente'}
        title="Asistente"
        className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/25 transition-all hover:scale-105 hover:bg-[#20bd5a]"
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-7 w-7" />}
      </button>
    </div>
  )
}
