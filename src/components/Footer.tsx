import { Phone, Mail, Clock } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from './SocialIcons'
import { useTheme } from '../hooks/useTheme'

export default function Footer() {
  const { navigate } = useTheme()

  return (
    <footer className="bg-[#0D2240] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#inicio" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C41E24] to-[#1B3A6B] flex items-center justify-center">
                <span className="text-white font-black text-sm">LC</span>
              </div>
              <div>
                <div className="font-bold leading-tight">London College</div>
                <div className="text-[9px] text-gray-400 tracking-widest uppercase">Centro Educacional</div>
              </div>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Comunidad educativa comprometida con el desarrollo integral de sus estudiantes desde 1990.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="https://www.instagram.com/londoncollege_oficial/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Facebook">
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Sedes */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Sedes</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div>
                <div className="font-medium text-gray-300">Sede Básica</div>
                <div>Gral. Arriagada #752</div>
              </div>
              <div>
                <div className="font-medium text-gray-300">Sede Media</div>
                <div>San José De La Estrella #603</div>
              </div>
              <div>
                <div className="font-medium text-gray-300">Sede Adultos</div>
                <div>San José De La Estrella #603</div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Enlaces</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { label: 'Proyecto Educativo', href: '#director' },
                { label: 'Reglamento Interno', href: '#' },
                { label: 'Admisión 2027', href: '#niveles' },
                { label: 'Sellos Educativos', href: '#sellos' },
                { label: 'Contáctenos', href: '#contacto' },
              ].map(l => (
                <li key={l.label}><a href={l.href} className="hover:text-white transition-colors">{l.label}</a></li>
              ))}
              <li>
                <button
                  onClick={() => navigate('guidelines')}
                  className="hover:text-white transition-colors text-left text-amber-300 flex items-center gap-1 font-medium"
                >
                  <span>📐 Guidelines & Design System</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Contacto</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-500" /> +56 2 2282 3235</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-500" /> contacto@londoncollege.cl</div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-gray-500" /> Lun–Vie: 08:00–18:00</div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <span>© 2026 Centro Educacional London College. Todos los derechos reservados.</span>
          <span className="mt-2 md:mt-0">La Florida, Santiago de Chile</span>
        </div>
      </div>
    </footer>
  )
}
