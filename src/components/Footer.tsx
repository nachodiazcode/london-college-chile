import { Phone, Mail, Clock } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from './SocialIcons'
import { useTheme } from '../hooks/useTheme'

export default function Footer() {
  const { navigate, logoShieldSrc } = useTheme()

  return (
    <footer className="bg-gradient-to-b from-[#0A192F] to-[#060D17] text-white border-t border-amber-400/20">
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#inicio" className="flex items-center gap-3 mb-4 group">
              <img
                src={logoShieldSrc}
                alt="Insignia London College"
                className="w-12 h-12 object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300"
              />
              <div>
                <div className="font-serif-prestige font-bold text-lg leading-tight tracking-wider">London College</div>
                <div className="text-[10px] text-amber-400/90 font-semibold tracking-[0.2em] uppercase">Centro Educacional</div>
              </div>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              Comunidad educativa laica y humanista, comprometida con el desarrollo integral y técnico de sus estudiantes desde 1990.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10">
              <span className="text-[11px] text-amber-300 font-medium inline-block bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-md">
                🏛️ RBD MINEDUC Oficial
              </span>
            </div>
            <div className="flex gap-3 mt-5">
              <a href="https://www.instagram.com/londoncollege_oficial/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#C41E24] flex items-center justify-center transition-all hover:scale-110" aria-label="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#1B3A6B] flex items-center justify-center transition-all hover:scale-110" aria-label="Facebook">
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
                  className="hover:text-amber-300 text-left text-amber-400/90 hover:underline flex items-center gap-1.5 transition-colors font-medium text-xs sm:text-sm cursor-pointer"
                >
                  <span>✨ Guía de Identidad & Guidelines</span>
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
