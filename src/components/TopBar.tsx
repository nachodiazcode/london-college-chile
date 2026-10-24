import { Phone, Mail, MapPin, Eye, Moon, Sun, ZoomIn, ZoomOut, Contrast, Sliders, BookOpen } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'

export default function TopBar() {
  const { dark, setDark, showA11y, setShowA11y, setFontSize, highContrast, setHighContrast, navigate } = useTheme()
  const { data, isCustomizerOpen, setIsCustomizerOpen } = useCustomizer()
  const { isEditor } = useEditorAuth()

  return (
    <div className="bg-[#0D2240] text-white text-xs">
      <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
        <div className="flex items-center gap-5 text-gray-300">
          <a href={`tel:${data.phoneLink}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="w-3 h-3" /> {data.phone}
          </a>
          <a href={`mailto:${data.email}`} className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3 h-3" /> {data.email}
          </a>
          <span className="hidden lg:flex items-center gap-1.5">
            <MapPin className="w-3 h-3" /> {data.locationShort}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {isEditor && (
            <>
              <button
                onClick={() => navigate('tutorial')}
                className="flex items-center gap-1.5 bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-amber-300 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer font-semibold"
                title="Ver Tutorial Paso a Paso y PDF de WordPress"
              >
                <BookOpen className="w-3 h-3" />
                <span className="hidden sm:inline">Tutorial WP & PDF</span>
                <span className="sm:hidden">Tutorial</span>
              </button>

              <button
                onClick={() => setIsCustomizerOpen(!isCustomizerOpen)}
                className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border transition-colors cursor-pointer font-semibold ${
                  isCustomizerOpen
                    ? 'bg-[#C41E24] border-[#C41E24] text-white'
                    : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                }`}
                title="Abrir Personalizador de Plantilla WordPress"
              >
                <Sliders className="w-3 h-3" />
                <span className="hidden sm:inline">Personalizar WP</span>
                <span className="sm:hidden">Editar</span>
              </button>

              <span className="w-px h-3 bg-white/20" />
            </>
          )}

          {/* Accessibility */}
          <div className="relative">
            <button
              onClick={() => setShowA11y(!showA11y)}
              className="flex items-center gap-1.5 hover:text-white text-gray-300 transition-colors cursor-pointer"
              aria-label="Opciones de accesibilidad"
            >
              <Eye className="w-3 h-3" /> <span className="hidden md:inline">Accesibilidad</span>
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
            className="hover:text-white text-gray-300 transition-colors cursor-pointer"
            aria-label={dark ? 'Modo claro' : 'Modo oscuro'}
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )
}
