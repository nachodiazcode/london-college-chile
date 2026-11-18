import { Phone, Mail, Clock, BookOpen, Sliders, Download, ExternalLink } from 'lucide-react'
import { InstagramIcon, TikTokIcon, YouTubeIcon, XIcon, FacebookIcon, usableSocialUrl } from './SocialIcons'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'
import { openDocumentacion } from './DocumentacionPage'
import { logoFrameClass } from '../logoSize'
import { WP_THEME_EDITOR } from '../wpAdmin'

export default function Footer() {
  const { navigate, logoShieldSrc } = useTheme()
  const { data, setIsCustomizerOpen } = useCustomizer()
  const { isEditor, openLogin, logout } = useEditorAuth()

  return (
    <footer className="bg-gradient-to-b from-[#0A192F] to-[#060D17] text-white border-t border-amber-400/20">
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-7">
          {/* Brand */}
          <div className="xl:col-span-2">
            <a
              href="/"
              onClick={e => {
                e.preventDefault()
                navigate('home')
              }}
              className="flex items-center gap-3 mb-4 group"
            >
              <img
                src={logoShieldSrc}
                alt={`Insignia ${data.collegeName}`}
                className={`${logoFrameClass(data.logoSize, 'footer')} object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300`}
              />
              <div>
                <div className="font-serif-prestige font-bold text-lg leading-tight tracking-wider">{data.collegeName}</div>
                <div className="text-[10px] text-amber-400/90 font-semibold tracking-[0.2em] uppercase">{data.collegeSub}</div>
              </div>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {data.footerDesc}
            </p>
            <div className="mt-4 pt-3 border-t border-white/10">
              <span className="text-[11px] text-amber-300 font-medium inline-block bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-md">
                {data.footerRbd}
              </span>
            </div>
            <div className="flex gap-3 mt-5">
              {[
                { href: usableSocialUrl(data.instagram), label: 'Instagram', Icon: InstagramIcon, hover: 'hover:bg-[#C41E24]' },
                { href: usableSocialUrl(data.tiktok), label: 'TikTok', Icon: TikTokIcon, hover: 'hover:bg-black' },
                { href: usableSocialUrl(data.youtube), label: 'YouTube', Icon: YouTubeIcon, hover: 'hover:bg-[#E10600]' },
                { href: usableSocialUrl(data.x), label: 'X', Icon: XIcon, hover: 'hover:bg-neutral-800' },
                { href: usableSocialUrl(data.facebook), label: 'Facebook', Icon: FacebookIcon, hover: 'hover:bg-[#1B3A6B]' },
              ].filter(item => item.href).map(({ href, label, Icon, hover }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`w-9 h-9 rounded-xl bg-white/10 ${hover} flex items-center justify-center transition-all hover:scale-110`} aria-label={label}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sede */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Nuestra Sede</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div>
                <div className="font-medium text-gray-300">Pre Básica, Básica, Media y Adultos</div>
                <div>{data.addressMain}</div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Páginas</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { label: 'Inicio', href: '/', route: 'home' as const },
                { label: 'Corporación & Dirección', href: '/corporacion', route: 'corporacion' as const },
                { label: `Admisión ${data.admissionYear} & Niveles`, href: '/admision', route: 'admision' as const },
                { label: 'Sellos Educativos (PEI)', href: '/sellos', route: 'sellos' as const },
                { label: 'Programa de Integración (PIE)', href: '/pie', route: 'pie' as const },
                { label: 'Comunidad & Portales', href: '/comunidad', route: 'comunidad' as const },
                { label: 'Galería de Imágenes', href: '/galeria', route: 'galeria' as const },
                { label: 'Contacto & Ubicación', href: '/contacto', route: 'contacto' as const },
              ].map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={e => {
                      e.preventDefault()
                      navigate(l.route)
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              {isEditor ? (
                <>
                  <li className="pt-2 border-t border-white/10">
                    <button
                      onClick={() => navigate('tutorial')}
                      className="hover:text-amber-300 text-left text-amber-400 font-semibold flex items-center gap-1.5 transition-colors text-xs sm:text-sm cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>Tutorial WordPress</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setIsCustomizerOpen(true)}
                      className="hover:text-white text-left text-emerald-400 font-semibold flex items-center gap-1.5 transition-colors text-xs sm:text-sm cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5 shrink-0" />
                      <span>Abrir personalizador</span>
                    </button>
                  </li>
                  <li>
                    <a
                      href="/london-college-theme.zip"
                      download
                      className="hover:text-white text-left text-sky-400 font-semibold flex items-center gap-1.5 transition-colors text-xs sm:text-sm"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>Descargar tema WordPress</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={WP_THEME_EDITOR}
                      className="hover:text-white text-left text-sky-400 font-semibold flex items-center gap-1.5 transition-colors text-xs sm:text-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Panel de edición</span>
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => navigate('guidelines')}
                      className="hover:text-amber-300 text-left text-slate-400 hover:underline flex items-center gap-1.5 transition-colors font-medium text-xs cursor-pointer"
                    >
                      <span>Guía de identidad</span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={logout}
                      className="text-left text-xs text-slate-500 hover:text-white cursor-pointer"
                    >
                      Cerrar sesión de edición
                    </button>
                  </li>
                </>
              ) : (
                <li className="pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={openLogin}
                    className="text-left text-xs text-slate-500 hover:text-white cursor-pointer"
                  >
                    Acceso editor
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Documentación</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { id: 'guia', label: 'Guía del sitio' },
                { id: 'diseno', label: 'Diseño' },
                { id: 'desarrollo', label: 'Desarrollo' },
                { id: 'beneficios', label: 'Beneficios' },
              ].map(item => (
                <li key={item.id}>
                  <a
                    href={`/documentacion#${item.id}`}
                    onClick={event => {
                      event.preventDefault()
                      openDocumentacion(item.id, navigate)
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/docs/colegio-london.md" className="hover:text-white transition-colors">
                  Guía completa
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-white transition-colors">
                  Mapa del sitio
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="xl:col-span-2">
            <h4 className="font-semibold mb-4 text-sm">Contacto</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-500" /> {data.phone}</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-500" /> {data.email}</div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-gray-500" /> {data.scheduleShort}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <span>© 2026 {data.collegeSub} {data.collegeName}. Todos los derechos reservados.</span>
          <span className="mt-2 md:mt-0">
            Sitio web realizado por{' '}
            <a href="https://braintech.lat" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              BrainTech
            </a>
          </span>
          <span className="mt-2 md:mt-0">La Florida, Santiago de Chile</span>
        </div>
      </div>
    </footer>
  )
}
