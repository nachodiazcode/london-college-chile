import { useState, useEffect } from 'react'
import { useTheme } from '../hooks/useTheme'
import { Eye, Copy, Check, Sparkles, Shield, Tag, Smartphone, LayoutGrid } from 'lucide-react'

export default function WireframePresenterBar() {
  const { wireframe, setWireframe, showAnnotations, setShowAnnotations, setShowDefenseGuide, showGrid, setShowGrid, showColumnsGrid, setShowColumnsGrid, navigate } = useTheme()
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Hidden keyboard shortcut (Alt + U) to toggle the internal menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'u') {
        e.preventDefault()
        setMenuOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!wireframe) return null

  const copyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/wireframe`
      navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <div className="sticky top-0 z-[100] bg-slate-900 text-white text-xs border-b-2 border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Indicator */}
        <div className="flex items-center gap-2">
          {/* Secret double-click trigger for the menu */}
          <span 
            onDoubleClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center gap-1 bg-slate-800 text-slate-200 px-2.5 py-1 rounded font-mono font-bold tracking-wide uppercase border border-slate-700 select-none cursor-default"
            title="Internal Mode"
          >
            📐 MODO WIREFRAME · MEDIA FIDELIDAD
          </span>
          <span className="hidden md:inline text-slate-400">
            Arquitectura de Información & Jerarquía Visual
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center flex-wrap gap-2">
          
          {/* Hidden Settings Menu */}
          <div className="relative">
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50 flex flex-col p-1 gap-1">
                  <button
                    onClick={() => { setShowAnnotations(!showAnnotations) }}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-md text-left text-slate-200 transition-colors"
                  >
                    <Tag className="w-4 h-4 text-slate-400" />
                    <span>Anotaciones UX: {showAnnotations ? 'ON' : 'OFF'}</span>
                  </button>
                  <button
                    onClick={() => { setShowDefenseGuide(true); setMenuOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-md text-left text-slate-200 transition-colors"
                  >
                    <Shield className="w-4 h-4 text-slate-400" />
                    <span>Guía de Defensa</span>
                  </button>
                  <button
                    onClick={() => { navigate('guidelines'); setMenuOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-md text-left text-slate-200 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-slate-400" />
                    <span>Guidelines & Design System</span>
                  </button>
                  <button
                    onClick={() => { setShowColumnsGrid(!showColumnsGrid) }}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-md text-left text-slate-200 transition-colors"
                  >
                    <LayoutGrid className="w-4 h-4 text-slate-400" />
                    <span>Grid 12 Columnas: {showColumnsGrid ? 'ON' : 'OFF'}</span>
                  </button>
                  <button
                    onClick={() => { setShowGrid(!showGrid) }}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-md text-left text-slate-200 transition-colors"
                  >
                    <Smartphone className="w-4 h-4 text-slate-400" />
                    <span>Rejilla 390px: {showGrid ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Guidelines direct link */}
          <button
            onClick={() => navigate('guidelines')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
            title="Ver las guías de uso y Design System (/guidelines)"
          >
            <span>📋 Guidelines</span>
          </button>

          {/* Copy internal link */}
          <button
            onClick={copyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
            title="Copiar URL directa a esta vista (/wireframe)"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '¡Copiado!' : 'Copiar Link'}</span>
          </button>

          {/* Switch to Final Design */}
          <button
            onClick={() => setWireframe(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white text-slate-900 hover:bg-slate-100 transition-colors font-semibold shadow-xs"
            title="Ver la propuesta con diseño visual final, colores corporativos y fotografías"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Ver Diseño Final</span>
            <Eye className="w-3.5 h-3.5 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
