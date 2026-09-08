import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { NAV_LINKS } from '../data/content'

export default function Navbar() {
  const { dark, text1, text2, wireframe, navigate } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-lg border-b transition-colors duration-300 ${
      wireframe
        ? 'bg-white/95 border-slate-300'
        : dark
        ? 'bg-[#0D1B2A]/95 border-white/5'
        : 'bg-white/95 border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-shadow ${
            wireframe
              ? 'bg-slate-700 border border-slate-900'
              : 'bg-gradient-to-br from-[#C41E24] to-[#1B3A6B] group-hover:shadow-lg'
          }`}>
            <span className="text-white font-black text-lg tracking-tight">LC</span>
          </div>
          <div>
            <div className={`font-bold text-lg leading-tight ${wireframe ? 'text-slate-900' : text1}`}>London College</div>
            <div className={`text-[10px] font-medium tracking-widest uppercase ${wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'}`}>
              Centro Educacional
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                i === 0
                  ? wireframe ? 'text-slate-900 font-bold underline underline-offset-4' : 'text-[#C41E24] font-semibold'
                  : wireframe
                  ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  : `${text2} hover:text-[#C41E24] hover:bg-black/5`
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => navigate('guidelines')}
            className={`text-xs font-semibold px-3 py-2 rounded-lg transition-all hidden md:flex items-center gap-1.5 border ${
              wireframe
                ? 'border-slate-300 hover:bg-slate-100 text-slate-700'
                : dark
                ? 'border-white/10 hover:bg-white/10 text-slate-300'
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            }`}
            title="Ver Guidelines y Design System (/guidelines)"
          >
            <span>📐 Guidelines</span>
          </button>

          <button className={`text-sm font-semibold px-5 py-2.5 rounded-lg transition-all hidden sm:block ${
            wireframe
              ? 'bg-slate-800 hover:bg-slate-900 text-white border border-slate-900'
              : 'bg-[#C41E24] hover:bg-[#a81920] text-white shadow-sm hover:shadow-md'
          }`}>
            Portal Apoderados
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              wireframe ? 'hover:bg-slate-100 text-slate-800' : dark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            aria-label="Menú de navegación"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-[450px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`px-6 pb-6 pt-2 border-t ${
          wireframe
            ? 'border-slate-200 bg-white'
            : dark
            ? 'border-white/5 bg-[#0D1B2A]'
            : 'border-gray-100 bg-white'
        }`}>
          {NAV_LINKS.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm font-medium border-b last:border-b-0 transition-colors ${
                wireframe
                  ? 'border-slate-100 text-slate-800 hover:text-black'
                  : dark
                  ? 'border-white/5 text-gray-300 hover:text-[#C41E24]'
                  : 'border-gray-50 text-slate-600 hover:text-[#C41E24]'
              }`}
            >
              {item.label}
            </a>
          ))}

          <button
            onClick={() => { navigate('guidelines'); setMobileOpen(false) }}
            className={`w-full text-left py-3 text-sm font-semibold border-b flex items-center justify-between ${
              dark ? 'text-blue-300 border-white/5' : 'text-[#1B3A6B] border-slate-100'
            }`}
          >
            <span>📐 Guidelines & Design System</span>
            <span>→</span>
          </button>

          <button className={`w-full mt-4 text-sm font-semibold px-6 py-3 rounded-lg transition-all sm:hidden ${
            wireframe
              ? 'bg-slate-800 text-white border border-slate-900'
              : 'bg-[#C41E24] text-white'
          }`}>
            Portal Apoderados
          </button>
        </div>
      </div>
    </nav>
  )
}
