import { Phone, Mail, MapPin, Eye, Moon, Sun, ZoomIn, ZoomOut, Contrast } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function TopBar() {
  const { dark, setDark, showA11y, setShowA11y, setFontSize, highContrast, setHighContrast } = useTheme()

  return (
    <div className="bg-[#0D2240] text-white text-xs">
      <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
        <div className="flex items-center gap-5 text-gray-300">
          <a href="tel:+56222823235" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="w-3 h-3" /> +56 2 2282 3235
          </a>
          <a href="mailto:contacto@londoncollege.cl" className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3 h-3" /> contacto@londoncollege.cl
          </a>
          <span className="hidden lg:flex items-center gap-1.5">
            <MapPin className="w-3 h-3" /> La Florida, Santiago
          </span>
        </div>
        <div className="flex items-center gap-3">


          {/* Accessibility */}
          <div className="relative">
            <button
              onClick={() => setShowA11y(!showA11y)}
              className="flex items-center gap-1.5 hover:text-white text-gray-300 transition-colors"
              aria-label="Opciones de accesibilidad"
            >
              <Eye className="w-3 h-3" /> <span className="hidden sm:inline">Accesibilidad</span>
            </button>
            {showA11y && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowA11y(false)} />
                <div className="absolute right-0 top-full mt-2 w-44 bg-white text-slate-700 rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
                  <button onClick={() => setFontSize(f => f + 10)} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50">
                    <ZoomIn className="w-3.5 h-3.5 text-gray-400" /> Aumentar texto
                  </button>
                  <button onClick={() => setFontSize(f => f - 10)} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50">
                    <ZoomOut className="w-3.5 h-3.5 text-gray-400" /> Reducir texto
                  </button>
                  <button onClick={() => setHighContrast(!highContrast)} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                    <Contrast className="w-3.5 h-3.5 text-gray-400" /> {highContrast ? 'Contraste: ON' : 'Alto contraste'}
                  </button>
                </div>
              </>
            )}
          </div>
          <span className="w-px h-3 bg-white/20" />
          <button
            onClick={() => setDark(!dark)}
            className="hover:text-white text-gray-300 transition-colors"
            aria-label={dark ? 'Modo claro' : 'Modo oscuro'}
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )
}
