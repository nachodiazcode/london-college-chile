import { createContext, useContext, useEffect, useState } from 'react'
import { hasEditorSession, setEditorSession } from './editorSession'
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

export function EditorAuthProvider({ children }: { children: React.ReactNode }) {
  const { setIsCustomizerOpen } = useCustomizer()
  const [isEditor, setIsEditor] = useState(hasEditorSession)
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    const path = window.location.pathname.toLowerCase()
    const search = window.location.search.toLowerCase()
    const asksForEditor =
      path.startsWith('/personalizar') || search.includes('personalizar') || search.includes('customize')
    if (!asksForEditor) return
    if (hasEditorSession()) setIsCustomizerOpen(true)
    else setLoginOpen(true)
  }, [setIsCustomizerOpen])

  const markLoggedIn = () => {
    setEditorSession(true)
    setIsEditor(true)
    setLoginOpen(false)
    const path = window.location.pathname.toLowerCase()
    const search = window.location.search.toLowerCase()
    if (path.startsWith('/personalizar') || search.includes('personalizar') || search.includes('customize')) {
      setIsCustomizerOpen(true)
    }
  }

  const logout = () => {
    setEditorSession(false)
    setIsEditor(false)
    setIsCustomizerOpen(false)
    setLoginOpen(false)
  }

  return (
    <EditorAuthContext.Provider
      value={{
        isEditor,
        loginOpen,
        openLogin: () => setLoginOpen(true),
        closeLogin: () => setLoginOpen(false),
        logout,
        markLoggedIn,
      }}
    >
      {children}
    </EditorAuthContext.Provider>
  )
}

export function useEditorAuth() {
  const ctx = useContext(EditorAuthContext)
  if (!ctx) throw new Error('useEditorAuth must be used within EditorAuthProvider')
  return ctx
}
