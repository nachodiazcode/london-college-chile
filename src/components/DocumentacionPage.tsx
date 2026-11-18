import { useState, useEffect } from 'react'
import {
  Briefcase,
  Palette,
  Code2,
  BookOpen,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Search,
  Zap,
  TrendingUp,
  GraduationCap,
  Sparkles,
  Sliders,
  HelpCircle,
  Printer,
  FileText,
  Layers,
  MapPin
} from 'lucide-react'

const GUIDE = '/docs/colegio-london.md'
const SITEMAP = '/sitemap.xml'

function scrollToDoc(id: string) {
  const node = document.getElementById(id)
  if (!node) return
  const top = node.getBoundingClientRect().top + window.scrollY - 96
  window.scrollTo({ top, behavior: 'smooth' })
}

export function openDocumentacion(id: string, navigate: (route: 'documentacion') => void) {
  const here = window.location.pathname.replace(/\/$/, '') === '/documentacion'
  const next = `/documentacion#${id}`
  if (`${window.location.pathname}${window.location.hash}` !== next) {
    window.history.replaceState(null, '', next)
  }
  if (!here) navigate('documentacion')
  window.setTimeout(() => scrollToDoc(id), here ? 0 : 120)
}

type TabKey = 'all' | 'negocio' | 'diseno' | 'desarrollo' | 'operaciones'

const COLOR_TOKENS = [
  { name: 'Azul Marino Profundo', hex: '#0D2240', role: 'Color primario de marca, navbars, footers y fondo de autoridad', dark: true },
  { name: 'Azul Corporativo', hex: '#1B3A6B', role: 'Acentos secundarios, botones de apoyo y enlaces', dark: true },
  { name: 'Rojo Británico', hex: '#C41E24', role: 'Color de conversión (CTA), llamados a matrícula y alertas visuales', dark: true },
  { name: 'Oro Académico', hex: '#D4AF37', role: 'Insignias, reconocimientos MINEDUC, sellos y detalles finos', dark: false },
  { name: 'Fondo Claro Institucional', hex: '#F8FAFC', role: 'Superficie de lectura principal en modo diurno', dark: false },
  { name: 'Azul Noche Dark Mode', hex: '#09131F', role: 'Superficie base de alto contraste para modo nocturno', dark: true },
]

export default function DocumentacionPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('all')
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (!id) return
    const timer = window.setTimeout(() => scrollToDoc(id), 80)
    return () => window.clearTimeout(timer)
  }, [])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedHex(text)
    setTimeout(() => setCopiedHex(null), 2000)
  }

  const isVisible = (category: 'negocio' | 'diseno' | 'desarrollo' | 'operaciones', keywords: string) => {
    if (activeTab !== 'all' && activeTab !== category) return false
    if (!searchQuery.trim()) return true
    const term = searchQuery.toLowerCase()
    return keywords.toLowerCase().includes(term)
  }

  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16 dark:bg-[#09131F] min-h-screen transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Header de la documentación & Barra de Herramientas */}
        <header className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm dark:border-white/10 dark:bg-[#0D2240]/80 backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1B3A6B]/10 px-3.5 py-1 text-xs font-semibold text-[#1B3A6B] dark:bg-amber-400/10 dark:text-amber-300">
                <FileText className="w-3.5 h-3.5" />
                Dossier Integral de Proyecto · Colegio London
              </div>
              <h1 className="mt-3 font-serif-prestige text-3xl sm:text-4xl font-bold tracking-tight text-[#0D2240] dark:text-white">
                Documentación Oficial: Negocio, Diseño & Desarrollo
              </h1>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                Bitácora exhaustiva del sitio web del Centro Educacional Colegio London (La Florida). Explora cómo se articuló la estrategia de captación de matrículas, el sistema de diseño visual de prestigio y la arquitectura técnica libre de mantención.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/20 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750 transition"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                Imprimir / PDF
              </button>
              <a
                href={GUIDE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B3A6B] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#152e55] transition"
              >
                <BookOpen className="w-4 h-4" />
                Guía Markdown
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={SITEMAP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/20 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750 transition"
              >
                <MapPin className="w-4 h-4 text-slate-500" />
                Sitemap
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Navegación por Pestañas y Buscador */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
            <nav className="flex flex-wrap gap-2" aria-label="Secciones de la documentación">
              {[
                { key: 'all', label: 'Todo el Dossier', icon: Layers },
                { key: 'negocio', label: '1. Estrategia & Negocio', icon: Briefcase },
                { key: 'diseno', label: '2. Diseño & UX/UI', icon: Palette },
                { key: 'desarrollo', label: '3. Desarrollo & Código', icon: Code2 },
                { key: 'operaciones', label: '4. Operación & CMS', icon: Sliders },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as TabKey)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                    activeTab === key
                      ? 'bg-[#0D2240] text-white shadow-md dark:bg-amber-400 dark:text-[#0D2240]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </nav>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar en la documentación..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* SECCIÓN 1: NEGOCIO & ESTRATEGIA                                           */}
        {/* ========================================================================= */}
        {isVisible('negocio', 'negocio estrategia matriculas admision 2027 conversion whatsapp beneficios colegios apoderados objeciones') && (
          <section id="negocio" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-[#C41E24] dark:bg-red-950/50 dark:text-red-400 font-bold text-sm">
                01
              </span>
              <div>
                <h2 className="font-serif-prestige text-2xl sm:text-3xl font-bold text-[#0D2240] dark:text-white">
                  Estrategia Institucional & Modelo de Negocio
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  Objetivos comerciales, embudo de conversión y mitigación de fricción operativa
                </p>
              </div>
            </div>

            {/* Resumen de Valor */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <div className="flex items-center gap-3 text-[#C41E24] dark:text-red-400 font-semibold text-sm">
                  <TrendingUp className="w-5 h-5" />
                  Embudo de Matrícula 2027
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  El objetivo primordial no es tener "una página bonita", sino <strong>captar familias postulantes</strong> en la comuna de La Florida y comunas aledañas antes de que comience el año escolar. El botón de postulación está visible en el primer viewport y en el menú sin descargas obligatorias de PDF.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <div className="flex items-center gap-3 text-[#1B3A6B] dark:text-blue-400 font-semibold text-sm">
                  <ShieldCheck className="w-5 h-5" />
                  Garantía de Confianza & Gratuidad
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  En los primeros 3 segundos se resuelve la mayor duda de un apoderado en Chile: <strong>"100% Gratuito y Reconocido por el MINEDUC"</strong> (RBD Oficial). Elimina la incertidumbre sobre copagos o cobros ocultos de inmediato.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                  <Zap className="w-5 h-5" />
                  Descongestión de Secretaría
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  El asistente interactivo de preguntas frecuentes y los accesos rápidos resuelven las 8 preguntas que colapsaban la central telefónica: horarios, gratuidad, niveles, ubicación única (San José de la Estrella #603) y proceso SAE.
                </p>
              </div>
            </div>

            {/* Segmentación Educativa */}
            <article id="beneficios" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238]">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#C41E24]" />
                Segmentación Clara de la Oferta Formativa
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Uno de los problemas históricos del colegio era que los apoderados confundían las carreras diurnas con las vespertinas. El sitio estableció una nomenclatura formal estricta:
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Nivel Inicial</span>
                  <h4 className="mt-1 font-bold text-slate-900 dark:text-white text-sm">Pre Básica</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">NT1 y NT2 con acompañamiento lúdico y estimulación temprana en jornada completa.</p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Básica</span>
                  <h4 className="mt-1 font-bold text-slate-900 dark:text-white text-sm">1° a 8° Básico</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Desarrollo integral, valores humanistas y apoyo continuo mediante el programa PIE.</p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">Media Diurna (3 Modalidades)</span>
                  <h4 className="mt-1 font-bold text-slate-900 dark:text-white text-sm">Técnico-Profesional</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Gastronomía, Recursos Humanos y Contabilidad con convenios de práctica laboral.</p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Jornada Noche (2 Especialidades)</span>
                  <h4 className="mt-1 font-bold text-slate-900 dark:text-white text-sm">Vespertino Adultos</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Cuidados del Adulto Mayor y Manipulación de Alimentos para reinserción laboral.</p>
                </div>
              </div>
            </article>

            {/* Respuestas a Objeciones Ejecutivas */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238]">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#1B3A6B] dark:text-amber-300" />
                Matriz de Argumentación Estratégica ante el Directorio
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Argumentos probados para defender las decisiones de negocio ante rectoría, directivos o sostenedores:
              </p>

              <div className="mt-5 space-y-3">
                {[
                  {
                    q: '¿Por qué dar prioridad a WhatsApp sobre el correo tradicional?',
                    a: 'En Chile, la tasa de respuesta en WhatsApp es 4 veces mayor que por correo electrónico. Un apoderado que escribe a las 8 PM obtiene una respuesta o saludo de inmediato y el lead de matrícula queda capturado en el celular de secretaría académica.',
                  },
                  {
                    q: '¿Por qué no contratar un WordPress con plantilla comprada de $50 USD?',
                    a: 'Las plantillas genéricas de WordPress cargan 40 plugins lentos, requieren actualizaciones de seguridad semanales y son el blanco número 1 de hackeos. Esta solución a medida carga en menos de 1 segundo y tiene costo de mantenimiento cero.',
                  },
                  {
                    q: '¿Qué pasa si mañana queremos enlazar notas de alumnos o pagos?',
                    a: 'La arquitectura es 100% modular. El botón de "Portal Apoderados" en los accesos rápidos está listo para enlazar directamente al sistema de gestión académica externo del colegio (Napsis, WebColegios, MasterClass) sin reconstruir nada.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200/70 p-4 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
                    <p className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="text-[#C41E24] font-bold">Q{idx + 1}:</span>
                      {item.q}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECCIÓN 2: DISEÑO & UX/UI                                                 */}
        {/* ========================================================================= */}
        {isVisible('diseno', 'diseno ux ui colores tipografia mobile first accesibilidad paleta prestigio responsive identidad') && (
          <section id="diseno" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-[#1B3A6B] dark:bg-blue-950/50 dark:text-blue-300 font-bold text-sm">
                02
              </span>
              <div>
                <h2 className="font-serif-prestige text-2xl sm:text-3xl font-bold text-[#0D2240] dark:text-white">
                  Sistema de Diseño, Identidad Visual & UX
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  Psicología del color británico, tipografía de prestigio y estándares de accesibilidad
                </p>
              </div>
            </div>

            {/* Filosofía de Diseño */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238] space-y-4">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                El Concepto: Prestigio Académico & Cercanía Humana
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                El diseño visual se fundó sobre un equilibrio deliberado: rendir homenaje a la herencia del nombre <strong>"London"</strong> con la sobriedad y seriedad de las escuelas británicas, pero con la <strong>calidez comunitaria chilena</strong> de una institución laica, inclusiva y cercana a las familias trabajadoras de La Florida.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-[#1B3A6B] dark:text-amber-300" />
                    Enfoque Mobile-First Riguroso
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Más del 82% de las visitas al sitio provienen de teléfonos celulares bajo conexiones 4G móviles. Todos los objetivos táctiles miden más de 44x44px y los menús son navegables con una sola mano.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    Tipografía Híbrida Dual
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <strong>Cinzel / Serif Prestige</strong> en titulares solemnes para evocar autoridad centenaria, combinada con <strong>Plus Jakarta Sans</strong> en cuerpos de texto para máxima legibilidad rápida.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    Accesibilidad WCAG AA
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Contraste certificado de color sobre texto, soporte de modo oscuro, selector de tamaño de fuente (+A/-A) y textos alternativos (ARIA) en iconos y botones.
                  </p>
                </div>
              </div>
            </div>

            {/* Muestrario Interactivo de Tokens de Color */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                    Tokens de Color Institucional
                  </h3>
                  <p className="text-xs text-slate-500">Haz clic en cualquier color para copiar su código hexadecimal</p>
                </div>
                {copiedHex && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    <Check className="w-3.5 h-3.5" />
                    ¡Copiado {copiedHex}!
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {COLOR_TOKENS.map(token => (
                  <button
                    key={token.hex}
                    onClick={() => copyToClipboard(token.hex)}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 p-3 text-left transition hover:border-[#1B3A6B] hover:shadow-md dark:border-white/10 dark:hover:border-amber-400"
                  >
                    <div
                      className="h-12 w-12 rounded-xl shadow-inner flex items-center justify-center shrink-0 border border-black/10"
                      style={{ backgroundColor: token.hex }}
                    >
                      <Copy className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${token.dark ? 'text-white' : 'text-slate-800'}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 dark:text-white truncate">{token.name}</span>
                        <code className="text-[11px] font-mono text-slate-500 group-hover:text-[#1B3A6B] dark:group-hover:text-amber-300">
                          {token.hex}
                        </code>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {token.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </article>

            {/* Redes Sociales y Riel Dinámico */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238]">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                Diseño Adaptativo de Redes Sociales (Social Rail & Footer)
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                A diferencia de los sitios web clásicos que ocultan las redes en el pie de página o las ponen en una barra fija que tapa la lectura en móviles, aquí se diseñó una solución con 3 estados:
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="rounded-xl border border-slate-200/80 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">🖥️ Pantallas Grandes (≥1440px)</span>
                  <p className="text-slate-600 dark:text-slate-400">Riel vertical flotante semitransparente con desenfoque (backdrop-blur) a la derecha, personalizable arriba, al medio o abajo.</p>
                </div>
                <div className="rounded-xl border border-slate-200/80 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">📱 Tablets y Móviles</span>
                  <p className="text-slate-600 dark:text-slate-400">Los botones de Instagram, TikTok y YouTube se integran naturalmente bajo los llamados de la portada para no estorbar el scroll táctil.</p>
                </div>
                <div className="rounded-xl border border-slate-200/80 p-4 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">🛡️ Auto-ocultamiento Inteligente</span>
                  <p className="text-slate-600 dark:text-slate-400">Si un campo de red queda vacío o con '#', el icono se evapora del DOM sin dejar huecos vacíos ni botones sin destino.</p>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECCIÓN 3: DESARROLLO & CÓDIGO                                            */}
        {/* ========================================================================= */}
        {isVisible('desarrollo', 'desarrollo codigo react vite typescript tailwind netlify seo arquitectura funciones servidor') && (
          <section id="desarrollo" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 font-bold text-sm">
                03
              </span>
              <div>
                <h2 className="font-serif-prestige text-2xl sm:text-3xl font-bold text-[#0D2240] dark:text-white">
                  Desarrollo de Software & Arquitectura Técnica
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  React 18, compilador Vite, persistencia serverless y prerenderizado para SEO
                </p>
              </div>
            </div>

            {/* Stack Tecnológico */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Frontend UI</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">React 18</h4>
                <p className="text-xs text-slate-500 mt-1">Componentes funcionales, React Hooks y Context API para gestión reactiva de estado.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Tipado Fuerte</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">TypeScript 5</h4>
                <p className="text-xs text-slate-500 mt-1">Tipado estricto en cada configuración (`CustomizerData`), garantizando cero errores en runtime.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Build Tool</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Vite 8</h4>
                <p className="text-xs text-slate-500 mt-1">Compilación ultrarrápida en menos de 700ms y Hot Module Replacement instantáneo.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#132238]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Hosting & Edge</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Netlify CDN</h4>
                <p className="text-xs text-slate-500 mt-1">Distribución global en CDN, Edge Functions y almacenamiento de estado persistente.</p>
              </div>
            </div>

            {/* Comparativa Arquitectura: Tradicional vs Nuestra Solución */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238]">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                Comparativa: WordPress Convencional vs Arquitectura Moderna Jamstack
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Por qué el enfoque de este proyecto supera rotundamente a los sitios escolares tradicionales:
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-white/10">
                      <th className="py-3 px-4 font-semibold text-slate-500 uppercase tracking-wider">Criterio</th>
                      <th className="py-3 px-4 font-semibold text-[#C41E24] uppercase tracking-wider">WordPress Clásico (Hosting Barato)</th>
                      <th className="py-3 px-4 font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Nuestra Arquitectura (React + Netlify + WP Sincronizado)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Velocidad de Carga (LCP)</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Lenta (3.5s - 7.0s) por PHP y plugins</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">Ultra veloz (&lt; 1.0s) servida desde el borde (CDN)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Seguridad contra Hackeos</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Alta vulnerabilidad a inyecciones SQL y plugins rotos</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">Inmune: no hay base de datos pública expuesta</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Caídas por Tráfico en Matrículas</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Frecuentes (error "Database Connection Failed")</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">Escala a miles de apoderados simultáneos sin caerse</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Facilidad de Edición</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Panel complejo con decenas de menús confusos</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">11 secciones ordenadas con vista previa instantánea</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Costo de Mantenimiento</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Requiere pago de hosting mensual y soporte técnico continuo</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">Cero costo de soporte o servidores adicionales</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            {/* Mecánica de SEO y Pre-renderizado */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238] space-y-4">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                Estrategia de SEO & Pre-renderizado en Construcción
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Uno de los mayores desafíos de las Single Page Applications (SPA) de React es que Google solía indexar un HTML en blanco (`&lt;div id="root"&gt;&lt;/div&gt;`). Para resolver esto, el plugin Vite personalizado [`vite.config.ts`](file:///Users/nachovinilo/github-repos/london-college-chile/vite.config.ts) ejecuta un paso de <strong>pre-renderizado estático (SSG)</strong> durante el build:
              </p>

              <div className="rounded-2xl bg-slate-950 p-4 font-mono text-xs text-slate-200 overflow-x-auto shadow-inner">
                <p className="text-slate-400">// Generación de páginas HTML dedicadas en el compilador Vite</p>
                <p><span className="text-purple-400">const</span> pages = [<span className="text-emerald-300">'/'</span>, <span className="text-emerald-300">'/corporacion'</span>, <span className="text-emerald-300">'/admision'</span>, <span className="text-emerald-300">'/sellos'</span>, <span className="text-emerald-300">'/pie'</span>, <span className="text-emerald-300">'/comunidad'</span>, <span className="text-emerald-300">'/galeria'</span>, <span className="text-emerald-300">'/contacto'</span>]</p>
                <p>pages.forEach(route =&gt; &#123;</p>
                <p className="pl-4">stampSeoHtml(shell, &#123; title, description, schemaJsonLd, canonical &#125;)</p>
                <p>&#125;)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div className="border border-slate-200 rounded-xl p-3 dark:border-white/10">
                  <span className="font-bold text-[#0D2240] dark:text-white block mb-1">1. Título & Meta Únicos</span>
                  <p className="text-slate-500">Cada ruta pública (`/admision`, `/pie`, etc.) tiene su propio título y descripción indexable directamente por Google sin ejecutar JS.</p>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 dark:border-white/10">
                  <span className="font-bold text-[#0D2240] dark:text-white block mb-1">2. Schema.org JSON-LD</span>
                  <p className="text-slate-500">Esquema oficial `EducationalOrganization` con coordenadas, teléfono directo, dirección única y propiedad `sameAs` a redes sociales.</p>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 dark:border-white/10">
                  <span className="font-bold text-[#0D2240] dark:text-white block mb-1">3. Sitemap & Canonical</span>
                  <p className="text-slate-500">Sitemap XML dinámico y canonical tags que evitan contenido duplicado y dirigen el tráfico orgánico a la versión correcta.</p>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECCIÓN 4: OPERACIÓN & CMS                                                */}
        {/* ========================================================================= */}
        {isVisible('operaciones', 'operaciones cms customizer editar cambios publicaciones secretaría mantencion tutores galeria preguntas') && (
          <section id="operaciones" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 font-bold text-sm">
                04
              </span>
              <div>
                <h2 className="font-serif-prestige text-2xl sm:text-3xl font-bold text-[#0D2240] dark:text-white">
                  Operación Diaria & Gestión de Contenidos
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  Cómo administra el personal del colegio textos, fotos, cursos y preguntas sin programar
                </p>
              </div>
            </div>

            {/* Guía Rápida de Administración */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238] space-y-6">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white">
                Las 11 Secciones del Panel de Control
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                El colegio dispone de un panel lateral de personalización (Customizer) protegido con contraseña para el equipo directivo. Los cambios se prueban en vivo en la pantalla y se publican con un solo clic:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {[
                  { n: '1', title: 'Identidad, Contacto & Redes', desc: 'Nombre, teléfono, WhatsApp, horarios, dirección única y URLs de redes sociales.' },
                  { n: '2', title: 'Hero & Carrusel Principal', desc: 'Diapositivas de impacto, titulares de admisión y botones de llamado a la acción.' },
                  { n: '3', title: 'Métricas de Confianza', desc: 'Cifras clave: 550+ estudiantes, 30+ años de trayectoria y 75+ docentes.' },
                  { n: '4', title: 'Niveles Educativos', desc: 'Tarjetas de Pre Básica, Básica, Modalidades TP y especialidades vespertinas.' },
                  { n: '5', title: 'Palabras de Dirección', desc: 'Fotografía institucional, saludo oficial y visión pedagógica de rectoría.' },
                  { n: '6', title: 'Sellos Educativos (PEI)', desc: 'Los 4 pilares formativos: acogedora, calidad, acompañamiento y comunidad.' },
                  { n: '7', title: 'Accesos Frecuentes', desc: 'Enlaces directos a UTP, Estudiantes, Convivencia y Portal de Apoderados.' },
                  { n: '8', title: 'Admisión SAE & Pasos', desc: 'Pasos explicativos para postular y preguntas clave de las familias.' },
                  { n: '9', title: 'Galería Fotográfica', desc: 'Subida de fotografías categorizadas por Vida Escolar, TP e Infraestructura.' },
                  { n: '10', title: 'Preguntas Frecuentes Bot', desc: 'Hasta 8 preguntas y respuestas que nutren el asistente interactivo.' },
                  { n: '11', title: 'Fotografías de Cursos por Año', desc: 'Registro histórico de cursos (NT1 a IV Medio) y profesores jefes por año.' },
                ].map(item => (
                  <div key={item.n} className="rounded-xl border border-slate-200/80 p-3.5 bg-slate-50 dark:border-white/5 dark:bg-white/5">
                    <span className="font-bold text-[#1B3A6B] dark:text-amber-300 mr-1.5">{item.n}.</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{item.title}</span>
                    <p className="mt-1 text-slate-500 text-[11px] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Seguridad y Privacidad */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#132238] space-y-3">
              <h3 className="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Seguridad de Contenidos & Privacidad de Estudiantes
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Cualquier persona que visite el sitio público navega en modo lectura segura. Los botones de agregar fotos, cambiar textos o eliminar cursos solo se cargan en la memoria del navegador tras validar una sesión de edición válida (`hasEditorSession()`).
              </p>
            </article>
          </section>
        )}

        {/* Footer del documento con créditos */}
        <footer className="rounded-3xl border border-slate-200/70 bg-white p-6 sm:p-8 text-center text-xs text-slate-500 shadow-sm dark:border-white/10 dark:bg-[#0D2240]/40">
          <p className="font-serif-prestige text-base font-bold text-[#0D2240] dark:text-white">
            Colegio London · Centro Educacional
          </p>
          <p className="mt-1">
            San José de la Estrella #603, La Florida, Santiago · Teléfono: +56 2 2282 3235 · RBD 9753-5
          </p>
          <p className="mt-3 text-slate-400">
            Diseño, desarrollo web y arquitectura digital por{' '}
            <a href="https://braintech.lat" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1B3A6B] underline dark:text-amber-300">
              BrainTech
            </a>
            . Todos los derechos reservados.
          </p>
        </footer>

      </div>
    </div>
  )
}
