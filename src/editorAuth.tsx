import { createContext, useContext, useEffect, useState } from 'react'
import { setEditorSession } from './editorSession'
import { useCustomizer } from './hooks/useCustomizer'

type EditorAuthState = {
  isEditor: boolean
  loginOpen: boolean
  openLogin: () => void
  closeLogin: () => void
  logout: () => void
  markLoggedIn: () => void
}
const EditorAuthContext = createContext<EditorAuthState | null>(null)
const asksForEditor = () =>
  window.location.pathname.startsWith('/personalizar') ||
  /personalizar|customize|subir/.test(window.location.search)
const isDirectGalleryEdit = () =>
  window.location.pathname.startsWith('/galeria') ||
  /galeria|fotografias-cursos/.test(window.location.hash)

export function EditorAuthProvider({ children }: { children: React.ReactNode }) {
  const { setIsCustomizerOpen } = useCustomizer()
  const [isEditor, setIsEditor] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/editor-login', { cache: 'no-store' })
      .then(response => response.json())
      .then(payload => {
        if (cancelled) return
        const active = payload.ok === true
        setEditorSession(active)
        setIsEditor(active)
        if (asksForEditor()) {
          const openDrawer = !(isDirectGalleryEdit() && window.innerWidth < 1024)
          setIsCustomizerOpen(active && openDrawer)
          setLoginOpen(!active)
          if (active && isDirectGalleryEdit()) {
            window.setTimeout(() => {
              window.dispatchEvent(new CustomEvent('lc:open-year-uploader', { detail: {} }))
            }, 120)
          }
        }
      })
      .catch(() => { if (!cancelled && asksForEditor()) setLoginOpen(true) })
    return () => { cancelled = true }
  }, [setIsCustomizerOpen])

  const markLoggedIn = () => {
    setEditorSession(true)
    setIsEditor(true)
    setLoginOpen(false)
    if (isDirectGalleryEdit()) {
      if (window.innerWidth >= 1024) setIsCustomizerOpen(true)
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('lc:open-year-uploader', { detail: {} }))
      }, 120)
    } else {
      setIsCustomizerOpen(true)
    }
  }
  const logout = async () => {
    const response = await fetch('/api/editor-login', { method: 'DELETE' }).catch(() => null)
    if (!response?.ok) { window.alert('No se pudo cerrar la sesión. Intenta nuevamente.'); return }
    setEditorSession(false)
    window.location.assign('/')
  }
  return (
    <EditorAuthContext.Provider value={{ isEditor, loginOpen, openLogin: () => setLoginOpen(true), closeLogin: () => setLoginOpen(false), logout, markLoggedIn }}>
      {children}
    </EditorAuthContext.Provider>
  )
}
export function useEditorAuth() {
  const ctx = useContext(EditorAuthContext)
  if (!ctx) throw new Error('useEditorAuth must be used within EditorAuthProvider')
  return ctx
}
