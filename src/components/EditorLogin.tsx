import { useState } from 'react'
import { X } from 'lucide-react'
import { useEditorAuth } from '../editorAuth'

const ERRORS: Record<string, string> = {
  invalid: 'Usuario o contraseña incorrectos.',
  not_configured: 'El acceso de edición todavía no está activado en este servidor.',
  method: 'No se pudo iniciar sesión.',
}

export default function EditorLogin({ panel = false }: { panel?: boolean }) {
  const { loginOpen, closeLogin, markLoggedIn } = useEditorAuth()
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  if (!panel && !loginOpen) return null

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setPending(true)
    setError('')
    try {
      const response = await fetch('/api/editor-login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ user, password }),
      })
      const payload = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (response.ok && payload.ok) {
        setPassword('')
        markLoggedIn()
        return
      }
      setError(ERRORS[payload.error || ''] || 'No se pudo iniciar sesión.')
    } catch {
      setError('No se pudo iniciar sesión.')
    } finally {
      setPending(false)
    }
  }

  const card = (
    <form
      onSubmit={submit}
      className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#0D2240] p-6 text-white shadow-2xl"
    >
      {!panel && (
        <button
          type="button"
          onClick={closeLogin}
          className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Cerrar acceso"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">Colegio London</p>
      <h2 className="mt-1 font-serif-prestige text-2xl font-bold">Acceso de edición</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        Las familias solo ven el sitio. Para cambiar textos y fotos, inicia sesión.
      </p>
      <label className="mt-5 block text-[11px] font-semibold text-slate-200" htmlFor="editor-user">
        Usuario
      </label>
      <input
        id="editor-user"
        name="username"
        autoComplete="username"
        value={user}
        onChange={event => setUser(event.target.value)}
        className="mt-1 w-full rounded-lg border border-white/15 bg-white px-3 py-2 text-sm text-slate-900"
        required
      />
      <label className="mt-3 block text-[11px] font-semibold text-slate-200" htmlFor="editor-password">
        Contraseña
      </label>
      <input
        id="editor-password"
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={event => setPassword(event.target.value)}
        className="mt-1 w-full rounded-lg border border-white/15 bg-white px-3 py-2 text-sm text-slate-900"
        required
      />
      {error && (
        <p className="mt-3 text-sm text-amber-200" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 w-full rounded-xl bg-[#C41E24] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#a8181e] disabled:opacity-60"
      >
        {pending ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )

  if (panel) return card

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-[#060D17]/70" aria-label="Cerrar acceso" onClick={closeLogin} />
      {card}
    </div>
  )
}
