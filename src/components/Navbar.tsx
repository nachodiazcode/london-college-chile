import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import { logoFrameClass } from '../logoSize'
import { NAV_LINKS } from '../data/content'

export default function Navbar() {
  const { dark, text1, text2, wireframe, logoShieldSrc, currentRoute, navigate } = useTheme()
  const { data } = useCustomizer()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-colors duration-300 ${
      wireframe
        ? 'bg-white/95 border-slate-300'
        : dark
        ? 'bg-[#0D1B2A]/95 border-white/5'
        : 'bg-white/95 border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          onClick={e => {
            e.preventDefault()
            navigate('home')
          }}
          className="flex items-center gap-3.5 group"
        >
          <div className="relative flex items-center justify-center shrink-0">
            <img
              src={logoShieldSrc}
              alt={`Insignia ${data.collegeName}`}
              className={`${logoFrameClass(data.logoSize, 'nav')} object-contain drop-shadow-md group-hover:scale-110 group-hover:brightness-110 transition-all duration-300 ${
                wireframe ? 'grayscale contrast-125' : ''
              }`}
            />
          </div>
          <div>
            <div className={`font-serif-prestige font-bold text-lg sm:text-xl tracking-wider leading-none ${wireframe ? 'text-slate-900' : text1}`}>
              {data.collegeName}
            </div>
            <div className={`text-[10px] font-semibold tracking-[0.2em] uppercase mt-1 ${wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'}`}>
              {data.collegeSub}
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map(item => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'home' && currentRoute === 'wireframe')
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={e => {
                  e.preventDefault()
                  navigate(item.route)
                }}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  isActive
                    ? wireframe
                      ? 'text-slate-900 font-bold underline underline-offset-4 bg-slate-100'
                      : 'text-[#C41E24] font-bold bg-[#C41E24]/10'
                    : wireframe
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    : `${text2} hover:text-[#C41E24] hover:bg-black/5 dark:hover:bg-white/5`
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/admision"
            onClick={e => {
              e.preventDefault()
              navigate('admision')
            }}
            className={`text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl transition-all hidden sm:flex items-center gap-2 shadow-sm hover:shadow-md ${
              wireframe
                ? 'bg-slate-800 hover:bg-slate-900 text-white border border-slate-900'
                : 'bg-gradient-to-r from-[#C41E24] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white'
            }`}
          >
            <span>Admisión {data.admissionYear}</span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              wireframe ? 'hover:bg-slate-100 text-slate-800' : dark ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-100 text-slate-800'
            }`}
            aria-label="Menú de navegación"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`px-6 pb-6 pt-2 border-t ${
          wireframe
            ? 'border-slate-200 bg-white'
            : dark
            ? 'border-white/5 bg-[#0D1B2A]'
            : 'border-gray-100 bg-white'
        }`}>
          {NAV_LINKS.map(item => {
            const isActive = currentRoute === item.route
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={e => {
                  e.preventDefault()
                  setMobileOpen(false)
                  navigate(item.route)
                }}
                className={`block py-3.5 text-sm font-medium border-b last:border-b-0 transition-colors ${
                  isActive
                    ? 'text-[#C41E24] font-bold border-gray-100 dark:border-white/10'
                    : wireframe
                    ? 'border-slate-100 text-slate-800 hover:text-black'
                    : dark
                    ? 'border-white/5 text-gray-200 hover:text-[#C41E24]'
                    : 'border-gray-50 text-slate-700 hover:text-[#C41E24]'
                }`}
              >
                {item.label}
              </a>
            )
          })}

          <a
            href="/admision"
            onClick={e => {
              e.preventDefault()
              setMobileOpen(false)
              navigate('admision')
            }}
            className={`w-full mt-4 text-center text-sm font-bold px-6 py-3.5 rounded-xl transition-all block sm:hidden shadow-md ${
              wireframe
                ? 'bg-slate-800 text-white border border-slate-900'
                : 'bg-gradient-to-r from-[#C41E24] to-[#961217] text-white'
            }`}
          >
            Postula a Admisión {data.admissionYear}
          </a>
        </div>
      </div>
    </nav>
  )
}
