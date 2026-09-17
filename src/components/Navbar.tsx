import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { NAV_LINKS } from '../data/content'

export default function Navbar() {
  const { dark, text1, text2, wireframe, navigate, logoShieldSrc } = useTheme()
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
        <a href="#inicio" className="flex items-center gap-3.5 group">
          <div className="relative flex items-center justify-center shrink-0">
            <img
              src={logoShieldSrc}
              alt="Insignia London College"
              className={`w-11 h-11 sm:w-12 sm:h-12 object-contain drop-shadow-md group-hover:scale-110 group-hover:brightness-110 transition-all duration-300 ${
                wireframe ? 'grayscale contrast-125' : ''
              }`}
            />
          </div>
          <div>
            <div className={`font-serif-prestige font-bold text-lg sm:text-xl tracking-wider leading-none ${wireframe ? 'text-slate-900' : text1}`}>
              London College
            </div>
            <div className={`text-[10px] font-semibold tracking-[0.2em] uppercase mt-1 ${wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'}`}>
              Centro Educacional
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all relative ${
                i === 0
                  ? wireframe ? 'text-slate-900 font-bold underline underline-offset-4' : 'text-[#C41E24] font-semibold'
                  : wireframe
                  ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  : `${text2} hover:text-[#C41E24] hover:bg-black/5 dark:hover:bg-white/5`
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
            className={`text-xs font-semibold px-3 py-2 rounded-lg transition-all hidden md:flex items-center gap-1.5 border shadow-2xs ${
              wireframe
                ? 'border-slate-300 hover:bg-slate-100 text-slate-700'
                : dark
                ? 'border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300'
                : 'border-amber-600/20 bg-amber-50/70 hover:bg-amber-100/80 text-amber-900'
            }`}
            title="Ver Guidelines y Design System (/guidelines)"
          >
            <span>✨ Brand Guide</span>
          </button>

          <a
            href="#contacto"
            className={`text-sm font-semibold px-5 py-2.5 rounded-lg transition-all hidden sm:flex items-center gap-2 shadow-sm hover:shadow-md ${
              wireframe
                ? 'bg-slate-800 hover:bg-slate-900 text-white border border-slate-900'
                : 'bg-gradient-to-r from-[#C41E24] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white'
            }`}
          >
            <span>Admisión 2027</span>
          </a>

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
