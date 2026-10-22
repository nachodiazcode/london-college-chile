import { useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import {
  CheckCircle2,
  ArrowLeft,
  Copy,
  Check,
  Sparkles,
  Palette,
  Type,
  Layers,
  Shield,
  HelpCircle,
  AlertTriangle,
  Info,
  MessageCircle,
  Eye,
  Sliders,
  Download
} from 'lucide-react'

// Categorías de Do's & Don'ts
type CategoryKey = 'all' | 'structure' | 'copy' | 'media' | 'forms' | 'design' | 'a11y'

interface GuidelineItem {
  id: string
  category: CategoryKey
  categoryLabel: string
  title: string
  do: {
    text: string
    reason: string
    example: string
  }
  dont: {
    text: string
    reason: string
    example: string
  }
}

const GUIDELINES_DATA: GuidelineItem[] = [
  {
    id: 'admission-cta',
    category: 'structure',
    categoryLabel: 'Navegación & Flujos',
    title: 'Ubicación y Jerarquía del Call to Action de Admisión',
    do: {
      text: 'Disponer el llamado a matrícula ("Admisión 2027") en posición fija en el navbar y visible en el primer viewport.',
      reason: 'Permite que los usuarios con objetivo directo de matrícula ejecuten la acción sin navegación intermedia, optimizando la tasa de conversión en periodos de postulación.',
      example: 'Botón primario con color de acción institucional (#C41E24), vinculado a formulario directo o WhatsApp institucional.'
    },
    dont: {
      text: 'Relegar los requisitos de postulación a enlaces secundarios o requerir descarga obligatoria de archivos PDF.',
      reason: 'Incrementa la fricción de interacción, eleva el consumo de datos móviles y disminuye la tasa de conversión en dispositivos móviles.',
      example: 'Rutas anidadas tipo /documentos/circulares/requisitos-admision.pdf en menús de tercer nivel.'
    }
  },
  {
    id: 'single-page-nav',
    category: 'structure',
    categoryLabel: 'Navegación & Flujos',
    title: 'Estructura Jerárquica y Navegación',
    do: {
      text: 'Estructurar el sitio en una arquitectura de página única (One-Page) con anclaje semántico (#niveles, #sellos, #contacto).',
      reason: 'Optimiza los tiempos de navegación en dispositivos táctiles y asegura un consumo lineal y estructurado de la oferta educativa.',
      example: 'Barra de navegación fija con saltos suaves a secciones estratégicas y estado activo sincronizado.'
    },
    dont: {
      text: 'Implementar menús desplegables con más de dos niveles de profundidad o secciones en estado pendiente.',
      reason: 'Dificulta la interacción táctil en smartphones e induce errores de selección en pantallas reducidas.',
      example: 'Desplegables multinivel propensos a cerrarse durante el evento touch en dispositivos táctiles.'
    }
  },
  {
    id: 'tp-presentation',
    category: 'copy',
    categoryLabel: 'Jerarquía de Contenido',
    title: 'Presentación de Modalidades Técnico-Profesionales',
    do: {
      text: 'Presentar las 3 modalidades diurnas (Gastronomía, RRHH, Contabilidad) y las 2 especialidades de noche en tarjetas, con perfil de egreso y campo laboral.',
      reason: 'Facilita la comparación rápida de la oferta técnica y orienta al usuario hacia la información laboral relevante en menos de 10 segundos.',
      example: 'Card modular con imagen del taller, título de técnico medio, 3 competencias centrales y continuidad universitaria.'
    },
    dont: {
      text: 'Publicar tablas extensas con mallas curriculares completas, decretos ministeriales o textos sin jerarquizar.',
      reason: 'Genera sobrecarga cognitiva en el lector y dificulta la visualización en pantallas móviles.',
      example: 'Bloques densos de texto normativo o mallas en imágenes bitmap de baja resolución.'
    }
  },
  {
    id: 'tone-voice',
    category: 'copy',
    categoryLabel: 'Jerarquía de Contenido',
    title: 'Tono y Redacción Institucional',
    do: {
      text: 'Redactar con lenguaje institucional claro, directo, profesional y estructurado en párrafos breves.',
      reason: 'Asegura una lectura ágil, proyecta seriedad académica y facilita la comprensión de la propuesta educativa.',
      example: 'Titulares breves seguidos de párrafos explicativos de no más de 3 líneas con datos verificables.'
    },
    dont: {
      text: 'Utilizar redacción burocrática excesivamente formal, párrafos continuos o tipografía en mayúsculas sostenidas.',
      reason: 'Dificulta la legibilidad, reduce la retención de información y genera una experiencia visual agresiva.',
      example: 'Textos en bloques continuos o avisos con formato en mayúsculas fijas.'
    }
  },
  {
    id: 'real-photos',
    category: 'media',
    categoryLabel: 'Recursos Multimedia',
    title: 'Recursos Fotográficos y Representación Institucional',
    do: {
      text: 'Utilizar fotografía institucional de las instalaciones, laboratorios y talleres propios con iluminación natural.',
      reason: 'Proyecta autenticidad y respalda la infraestructura real del establecimiento frente a postulantes y apoderados.',
      example: 'Imágenes de alta definición de talleres de gastronomía, biblioteca y salas del establecimiento.'
    },
    dont: {
      text: 'Incorporar imágenes de banco genéricas que no correspondan a la infraestructura o identidad del establecimiento.',
      reason: 'Compromete la credibilidad del contenido institucional y genera inconsistencias con la realidad del colegio.',
      example: 'Fotografías de stock con estética no representativa o instalaciones ajenas al colegio.'
    }
  },
  {
    id: 'image-optimization',
    category: 'media',
    categoryLabel: 'Recursos Multimedia',
    title: 'Optimización de Assets y Peso de Archivos',
    do: {
      text: 'Servir imágenes en formatos modernos (WebP o AVIF), con resolución adaptativa y peso máximo de 200 KB.',
      reason: 'Garantiza métricas óptimas de Core Web Vitals (LCP < 1.5s) y asegura un rendimiento estable bajo redes móviles.',
      example: 'Imágenes comprimidas mediante pipeline de build con etiquetas srcset y dimensiones explícitas.'
    },
    dont: {
      text: 'Subir archivos gráficos sin compresión previa (>2 MB) o capturas de baja resolución tomadas a documentos.',
      reason: 'Incrementa drásticamente el tiempo de renderizado y penaliza el posicionamiento en motores de búsqueda.',
      example: 'Fotografías directas de cámara de alta densidad (>10 MB) cargadas directamente en el DOM.'
    }
  },
  {
    id: 'whatsapp-contact',
    category: 'forms',
    categoryLabel: 'Canales de Contacto',
    title: 'Integración de Canales de Contacto y WhatsApp',
    do: {
      text: 'Habilitar botón flotante de WhatsApp con enlace estructurado y parámetros de consulta predefinidos.',
      reason: 'Reduce los pasos para iniciar la comunicación y concentra la atención de consultas inmediatas en un canal sincrónico.',
      example: 'Enlace estándar https://wa.me/ con mensaje URL-encoded de bienvenida y solicitud de nivel.'
    },
    dont: {
      text: 'Implementar formularios extensos que soliciten datos secundarios antes de brindar información básica.',
      reason: 'Eleva la tasa de abandono de formularios y retrasa el primer contacto con el interesado.',
      example: 'Formularios con más de 5 campos obligatorios para consultas generales de admisión.'
    }
  },
  {
    id: 'color-usage',
    category: 'design',
    categoryLabel: 'Identidad Visual',
    title: 'Uso de Tokens de Color y Consistencia Visual',
    do: {
      text: 'Aplicar estrictamente la tríada institucional: Primario (#1B3A6B), Secundario (#C41E24) y Acento (#D4A843).',
      reason: 'Mantiene la coherencia con la identidad visual corporativa y asegura un orden visual sistemático.',
      example: 'Uso de azul marino en jerarquía base, rojo en botones de conversión y oro en sellos institucionales.'
    },
    dont: {
      text: 'Introducir colores fuera del manual de marca o degradados cromáticos no estandarizados.',
      reason: 'Resta profesionalismo al producto digital y debilita el reconocimiento visual de la institución.',
      example: 'Combinación arbitraria de colores no regulados en encabezados o tarjetas.'
    }
  },
  {
    id: 'accessibility-wcag',
    category: 'a11y',
    categoryLabel: 'Rendimiento & Accesibilidad',
    title: 'Accesibilidad Universal y Cumplimiento WCAG 2.1',
    do: {
      text: 'Garantizar ratio de contraste mínimo de 4.5:1 en texto regular y disponer controles para ajuste de tamaño de fuente y modo contraste.',
      reason: 'Cumple con estándares de accesibilidad digital para instituciones de educación y permite la lectura bajo cualquier condición lumínica.',
      example: 'Textos evaluados con herramientas de contraste WCAG AA/AAA y botones accesibles en la barra superior.'
    },
    dont: {
      text: 'Utilizar combinaciones de bajo contraste (texto gris claro sobre fondo blanco) o texto incrustado en imágenes sin tag alt.',
      reason: 'Inhabilita el acceso al contenido para usuarios con discapacidad visual o lectores de pantalla asistivos.',
      example: 'Texto con contraste inferior a 3:1 o comunicados importantes publicados como imagen plana.'
    }
  },
  {
    id: 'clean-code',
    category: 'a11y',
    categoryLabel: 'Rendimiento & Accesibilidad',
    title: 'Arquitectura de Código y Rendimiento',
    do: {
      text: 'Desarrollar componentes funcionales modulares en React con Vite, desplegados como activos estáticos en CDN.',
      reason: 'Garantiza alta disponibilidad frente a peaks de concurrencia, tiempo de carga mínimo y elimina superficies de ataque.',
      example: 'Bundle optimizado con code-splitting, tree-shaking y encabezados de caché eficientes.'
    },
    dont: {
      text: 'Depender de CMS sobrecargados con múltiples plugins de terceros desactualizados.',
      reason: 'Genera deuda técnica, lentitud de servidor y vulnerabilidades de seguridad recurrentes.',
      example: 'Arquitecturas monolíticas no mantenidas con plugins propensos a fallas o inyecciones.'
    }
  }
]

// Paleta de Colores
interface ColorToken {
  name: string
  role: string
  hex: string
  rgb: string
  textClass: string
  bgClass: string
  borderClass?: string
  wcag: string
}

const BRAND_COLORS: ColorToken[] = [
  {
    name: 'Azul Marino Institucional',
    role: 'Color Primario (Header, títulos, fondo formal, autoridad académica)',
    hex: '#1B3A6B',
    rgb: 'rgb(27, 58, 107)',
    textClass: 'text-white',
    bgClass: 'bg-[#1B3A6B]',
    wcag: 'AAA (12.4:1 sobre blanco)'
  },
  {
    name: 'Rojo Granate Crimson',
    role: 'Color Secundario / Acción (Botones de Admisión, acentos de urgencia y vitalidad)',
    hex: '#C41E24',
    rgb: 'rgb(196, 30, 36)',
    textClass: 'text-white',
    bgClass: 'bg-[#C41E24]',
    wcag: 'AA (4.8:1 sobre blanco)'
  },
  {
    name: 'Oro Académico',
    role: 'Color de Acento (Sellos educativos, educación vespertina de adultos, estrellas)',
    hex: '#D4A843',
    rgb: 'rgb(212, 168, 67)',
    textClass: 'text-slate-900',
    bgClass: 'bg-[#D4A843]',
    wcag: 'AA (Texto oscuro)'
  },
  {
    name: 'Azul Noche Profundo',
    role: 'Superficie Dark / Footer / Contenedores de Alto Contraste',
    hex: '#0D2240',
    rgb: 'rgb(13, 34, 64)',
    textClass: 'text-white',
    bgClass: 'bg-[#0D2240]',
    wcag: 'AAA (16.2:1 sobre blanco)'
  },
  {
    name: 'Gris Neutro Superficie',
    role: 'Fondos de tarjetas y secciones alternadas (Break visual)',
    hex: '#F8F9FA',
    rgb: 'rgb(248, 249, 250)',
    textClass: 'text-slate-800',
    bgClass: 'bg-[#F8F9FA]',
    borderClass: 'border-slate-200',
    wcag: 'Base neutra'
  },
  {
    name: 'Verde Éxito WhatsApp',
    role: 'Llamados a conversión por chat y mensajes de estado exitoso',
    hex: '#25D366',
    rgb: 'rgb(37, 211, 102)',
    textClass: 'text-white',
    bgClass: 'bg-[#25D366]',
    wcag: 'Botón interactivo'
  }
]

export default function GuidelinesPage() {
  const { navigate, wireframe, dark, setDark, logoVariant, setLogoVariant, logoShieldSrc, logoHorizontalSrc } = useTheme()
  const [activeTab, setActiveTab] = useState<'rules' | 'design-system' | 'defense'>('rules')
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all')
  const [copiedColor, setCopiedColor] = useState<string | null>(null)
  const [demoInput, setDemoInput] = useState('')
  const [demoSelect, setDemoSelect] = useState('gastronomia')

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex)
    setCopiedColor(hex)
    setTimeout(() => setCopiedColor(null), 2000)
  }

  const filteredGuidelines = selectedCategory === 'all'
    ? GUIDELINES_DATA
    : GUIDELINES_DATA.filter(item => item.category === selectedCategory)

  return (
    <div className={`min-h-screen ${dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
              title="Volver a la página de inicio"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al Sitio</span>
            </button>
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="font-bold text-sm sm:text-base leading-tight tracking-tight">
                Guidelines & Design System
              </h1>
              <span className="hidden md:inline-block text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-[#1B3A6B]/10 dark:bg-[#1B3A6B]/30 text-[#1B3A6B] dark:text-blue-300 border border-[#1B3A6B]/20">
                London College v1.0
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('wireframe')}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors border hidden sm:inline-flex items-center gap-1.5 ${
                wireframe
                  ? 'bg-slate-800 text-white border-slate-700'
                  : 'bg-white hover:bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Ver Wireframe</span>
            </button>

            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors text-xs"
              title="Alternar Modo Oscuro"
              aria-label="Alternar Modo Oscuro"
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 border-t border-slate-100 dark:border-slate-800 overflow-x-auto py-1">
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'rules'
                ? 'bg-[#1B3A6B] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center gap-1 text-xs">
              <span className="text-emerald-400 font-bold">✓</span>
              <span className="text-rose-400 font-bold">✕</span>
            </span>
            <span>Normas & Criterios (Do / Don't)</span>
          </button>

          <button
            onClick={() => setActiveTab('design-system')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'design-system'
                ? 'bg-[#1B3A6B] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Palette className="w-4 h-4 text-amber-400" />
            <span>Tokens & Sistema Visual</span>
          </button>

          <button
            onClick={() => setActiveTab('defense')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'defense'
                ? 'bg-[#1B3A6B] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Shield className="w-4 h-4 text-blue-400" />
            <span>Fundamentos Técnicos & Arquitectura</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* ======================================================== */}
        {/* TAB 1: DO'S & DON'TS (CRITERIOS HUMANIZADOS HIG/MATERIAL) */}
        {/* ======================================================== */}
        {activeTab === 'rules' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            {/* Header / Intro (Lineamientos de diseño formales y neutros) */}
            <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-2xl shadow-lg border border-slate-800 relative overflow-hidden">
              <div className="max-w-3xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-mono font-medium mb-4 border border-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>SISTEMA DE DISEÑO · GUÍA DE LINEAMIENTOS WEB</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                  Lineamientos de Interfaz y Estándares de Implementación
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Especificación técnica de componentes, arquitectura de información y patrones visuales para la plataforma web de London College. Establece los criterios normativos de consistencia gráfica, accesibilidad universal (WCAG 2.1) y rendimiento para todas las vistas del sitio.
                </p>
              </div>

              {/* 3 Ejes Técnicos */}
              <div className="grid sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-800 relative z-10">
                <div className="space-y-1.5">
                  <div className="text-slate-200 font-semibold text-xs tracking-wider uppercase flex items-center gap-2">
                    <span className="text-emerald-400 font-mono">01</span>
                    <span>Arquitectura de Información</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Estructura modular orientada a la conversión de matrículas, con rutas de acceso directo y jerarquía de contenidos predefinida.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-slate-200 font-semibold text-xs tracking-wider uppercase flex items-center gap-2">
                    <span className="text-blue-400 font-mono">02</span>
                    <span>Consistencia de Marca</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Aplicación estricta de tokens de color (#1B3A6B / #C41E24), escala tipográfica proporcional y grilla de espaciado en múltiplos de 8px.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-slate-200 font-semibold text-xs tracking-wider uppercase flex items-center gap-2">
                    <span className="text-amber-400 font-mono">03</span>
                    <span>Estándares & Rendimiento</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cumplimiento de accesibilidad WCAG 2.1 nivel AA, tiempo de carga inferior a 1.5 segundos y compatibilidad multiplataforma mobile-first.
                  </p>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1 pl-1">
                <Sliders className="w-3 h-3" /> Área:
              </span>
              {[
                { key: 'all', label: 'Todos (10)' },
                { key: 'structure', label: 'Navegación & Flujos' },
                { key: 'copy', label: 'Jerarquía de Contenido' },
                { key: 'media', label: 'Recursos Multimedia' },
                { key: 'forms', label: 'Canales de Contacto' },
                { key: 'design', label: 'Identidad Visual' },
                { key: 'a11y', label: 'Rendimiento & Accesibilidad' },
              ].map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key as CategoryKey)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                    selectedCategory === cat.key
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Guidelines List */}
            <div className="grid gap-6">
              {filteredGuidelines.map(item => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden"
                >
                  {/* Item Header */}
                  <div className="px-6 py-4 bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-700/80 text-slate-700 dark:text-slate-300">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Two Column Grid: DO vs DONT */}
                  <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
                    
                    {/* SÍ / DO */}
                    <div className="p-6 bg-emerald-50/20 dark:bg-emerald-950/10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-400 font-bold text-xs tracking-wider uppercase mb-3">
                          <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                          <span>Práctica Recomendada (Do)</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mb-3">
                          {item.do.text}
                        </p>
                        <div className="p-3.5 bg-white/90 dark:bg-slate-800/90 border border-emerald-200/80 dark:border-emerald-800/60 rounded-xl mb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed shadow-2xs">
                          <span className="font-semibold text-emerald-900 dark:text-emerald-300 block mb-1">Fundamento técnico:</span>
                          {item.do.reason}
                        </div>
                      </div>
                      <div className="p-3 bg-emerald-100/50 dark:bg-emerald-900/20 rounded-lg text-xs text-emerald-950 dark:text-emerald-200 border border-emerald-200/70 dark:border-emerald-800/30">
                        <span className="font-semibold block text-[10px] uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-0.5">Criterio de implementación:</span>
                        {item.do.example}
                      </div>
                    </div>

                    {/* NO / DONT */}
                    <div className="p-6 bg-rose-50/20 dark:bg-rose-950/10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-rose-800 dark:text-rose-400 font-bold text-xs tracking-wider uppercase mb-3">
                          <span className="w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold">✕</span>
                          <span>Práctica No Permitida (Don't)</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mb-3">
                          {item.dont.text}
                        </p>
                        <div className="p-3.5 bg-white/90 dark:bg-slate-800/90 border border-rose-200/80 dark:border-rose-800/60 rounded-xl mb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed shadow-2xs">
                          <span className="font-semibold text-rose-900 dark:text-rose-300 block mb-1">Impacto negativo:</span>
                          {item.dont.reason}
                        </div>
                      </div>
                      <div className="p-3 bg-rose-100/50 dark:bg-rose-900/20 rounded-lg text-xs text-rose-950 dark:text-rose-200 border border-rose-200/70 dark:border-rose-800/30">
                        <span className="font-semibold block text-[10px] uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-0.5">Patrón no permitido:</span>
                        {item.dont.example}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: DESIGN SYSTEM & UI KIT                            */}
        {/* ======================================================== */}
        {activeTab === 'design-system' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            
            {/* Intro */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 flex items-center justify-center shrink-0">
                  <img src="/logo-shield.svg" alt="London College" className="w-full h-full object-contain drop-shadow-sm" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Design System de London College
                  </h2>
                  <p className="text-xs text-slate-500">Identidad oficial HD, tokens, tipografía, componentes vivos y estados de interacción</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl mt-3 leading-relaxed">
                Este sistema define la coherencia visual de la plataforma. Diseñado con una base de 8 puntos, cumple con los estándares de accesibilidad <strong>WCAG 2.1 AA</strong> y garantiza que cualquier nueva sección mantenga el nivel institucional.
              </p>
            </div>

            {/* SECTION: BRAND ASSETS & LOGO HD */}
            <section className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#212797] dark:text-blue-400" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Identidad Visual Oficial en Alta Definición (HD)
                    </h3>
                    <p className="text-xs text-slate-500">Sistema heráldico vectorial restaurado con selector dinámico en vivo</p>
                  </div>
                </div>

                {/* Variant Switcher Pill Controls */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setLogoVariant('prestige')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      logoVariant === 'prestige'
                        ? 'bg-white dark:bg-slate-900 text-[#C41E24] dark:text-red-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <span>✨ Prestige Regal</span>
                    {logoVariant === 'prestige' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>
                  <button
                    onClick={() => setLogoVariant('classic')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      logoVariant === 'classic'
                        ? 'bg-white dark:bg-slate-900 text-[#1B3A6B] dark:text-blue-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <span>🏛️ Oficial Clásico</span>
                    {logoVariant === 'classic' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </button>
                </div>
              </div>

              {/* Showcase Grid */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Shield Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <span>Insignia / Escudo Heráldico</span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            logoVariant === 'prestige'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                              : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                          }`}>
                            {logoVariant === 'prestige' ? 'Prestige Edition' : 'Oficial Clásico'}
                          </span>
                        </h4>
                        <p className="text-xs text-slate-500">Emblema principal activo en Navbar, Footer, Favicon y portales</p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                        SVG / PNG HD
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl p-5 flex flex-col items-center justify-center min-h-[180px] group">
                        <img
                          key={`light-${logoShieldSrc}`}
                          src={logoShieldSrc}
                          alt="Escudo London College Fondo Claro"
                          className="w-24 h-24 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                        />
                        <span className="text-[10px] text-slate-400 font-medium mt-3">Fondo Claro</span>
                      </div>
                      <div className="bg-[#0D2240] border border-blue-950 rounded-xl p-5 flex flex-col items-center justify-center min-h-[180px] group">
                        <img
                          key={`dark-${logoShieldSrc}`}
                          src={logoShieldSrc}
                          alt="Escudo London College Fondo Azul"
                          className="w-24 h-24 object-contain drop-shadow-md group-hover:scale-105 transition-transform"
                        />
                        <span className="text-[10px] text-blue-300 font-medium mt-3">Fondo Azul Institucional</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Descargar versión activa ({logoVariant === 'prestige' ? 'Prestige' : 'Clásica'}):</div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={logoShieldSrc}
                        download={`escudo-london-college-${logoVariant}.svg`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> SVG Vectorial
                      </a>
                      <a
                        href={logoVariant === 'prestige' ? '/logo-shield-prestige.png' : '/logo-shield.png'}
                        download={`escudo-london-college-${logoVariant}-512.png`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> PNG 512px
                      </a>
                      <a
                        href={logoVariant === 'prestige' ? '/logo-shield-prestige-1024.png' : '/logo-shield-1024.png'}
                        download={`escudo-london-college-${logoVariant}-1024.png`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> PNG 1024px (4K)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Full Logo Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <span>Logotipo Horizontal Completo</span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            logoVariant === 'prestige'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                              : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                          }`}>
                            {logoVariant === 'prestige' ? 'Prestige Lockup' : 'Clásico Tradicional'}
                          </span>
                        </h4>
                        <p className="text-xs text-slate-500">Composición horizontal para membretes, documentos oficiales y encabezados</p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                        Horizontal
                      </span>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center min-h-[180px] mb-5 group">
                      <img
                        key={`horizontal-${logoHorizontalSrc}`}
                        src={logoHorizontalSrc}
                        alt="Logotipo Completo London College"
                        className="w-full max-w-[340px] h-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                      />
                      <span className="text-[10px] text-slate-400 font-medium mt-3">Composición Horizontal</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Descargar composición horizontal:</div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={logoHorizontalSrc}
                        download={`logo-london-college-${logoVariant}-horizontal.svg`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> SVG Vectorial
                      </a>
                      <a
                        href={logoVariant === 'prestige' ? '/logo-horizontal-prestige.png' : '/logo-full.png'}
                        download={`logo-london-college-${logoVariant}-horizontal.png`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" /> PNG HD (1280px)
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Heraldic Composition */}
              <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>Significado Heráldico de los Cuatro Cuadrantes</span>
                </h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center font-serif text-lg font-bold text-[#212797] dark:text-blue-300 mb-2">
                      C
                    </div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white">1° Cuadrante (Sup. Izq.)</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      Letra "C" en tipografía gótica tradicional en Azul Marino (#212797), representa "Colegio" / "Centro Educacional".
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/50 flex items-center justify-center text-xs font-bold text-[#DB2C28] dark:text-red-400 mb-2">
                      🦁🦁🦁
                    </div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white">2° Cuadrante (Sup. Der.)</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      Tres leones pasantes guardantes en Rojo Corona (#DB2C28), emblema de excelencia, coraje y tradición británica.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-xs font-bold text-[#212797] dark:text-indigo-300 mb-2">
                      🇬🇧
                    </div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white">3° Cuadrante (Inf. Izq.)</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      Bandera de la Unión (Union Jack) en azul, rojo y blanco, simboliza el sello bilingüe e identidad cultural.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center font-serif text-lg font-bold text-[#212797] dark:text-blue-300 mb-2">
                      L
                    </div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white">4° Cuadrante (Inf. Der.)</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      Letra "L" en tipografía gótica en Azul Marino (#212797), inicial fundacional de "London".
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION: BRAND COLORS */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-[#C41E24]" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  1. Paleta de Colores & Tokens
                </h3>
              </div>
              <p className="text-xs text-slate-500">Haz clic en cualquier color para copiar el código HEX al portapapeles.</p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {BRAND_COLORS.map(color => (
                  <div
                    key={color.hex}
                    onClick={() => copyHex(color.hex)}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group relative"
                  >
                    <div className={`h-24 rounded-lg ${color.bgClass} ${color.borderClass ? `border ${color.borderClass}` : ''} mb-3 flex items-center justify-center shadow-inner relative overflow-hidden`}>
                      <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-black/40 text-white backdrop-blur-xs flex items-center gap-1`}>
                        {copiedColor === color.hex ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                            <span>{color.hex}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
                        <span>{color.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">{color.rgb}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {color.role}
                      </p>
                      <div className="pt-2 text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {color.wcag}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION: TYPOGRAPHY */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Type className="w-5 h-5 text-[#1B3A6B]" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  2. Escala Tipográfica & Jerarquía
                </h3>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="text-xs font-mono text-slate-400 mb-1">Display · font-black · 36px / 48px</div>
                  <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                    Formando Personas con Valores y Futuro
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">Uso exclusivo: Hero Section y titulares de impacto inicial.</p>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="text-xs font-mono text-slate-400 mb-1">Heading 1 / Heading 2 · font-bold · 28px / 32px</div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Niveles, Modalidades TP y Especialidades de Noche
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">Uso: Títulos de sección principal con ancla de navegación.</p>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="text-xs font-mono text-slate-400 mb-1">Heading 3 · font-semibold · 20px / 24px</div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Técnico en Gastronomía con Mención en Cocina Internacional
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Uso: Tarjetas de carreras, títulos de modales, subsecciones.</p>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="text-xs font-mono text-slate-400 mb-1">Body Regular · font-normal · 15px / 16px · Line height 1.6</div>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                    Centro Educacional London College entrega formación humanista laica con más de 30 años en la comuna de La Florida, preparando a jóvenes y adultos con herramientas laborales concretas y continuidad hacia la educación superior.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Uso: Párrafos de lectura, descripciones y cartas institucionales.</p>
                </div>

                <div>
                  <div className="text-xs font-mono text-slate-400 mb-1">Small / Caption · font-medium · 12px / 13px</div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    © 2026 London College · Gratuidad Escolar Ley 20.845 · San José de La Estrella #603
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Uso: Metadatos, pie de foto, textos legales y badges.</p>
                </div>
              </div>
            </section>

            {/* SECTION: INTERACTIVE UI KIT (BUTTONS & BADGES) */}
            <section className="space-y-6">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  3. Componentes Vivos e Interactivos (UI Sandbox)
                </h3>
              </div>

              {/* Buttons Showcase */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Variantes de Botones
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="px-5 py-2.5 rounded-lg bg-[#C41E24] hover:bg-[#a81920] text-white text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all">
                    Admisión 2027 (Primario)
                  </button>

                  <button className="px-5 py-2.5 rounded-lg bg-[#1B3A6B] hover:bg-[#142d54] text-white text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all">
                    Conoce el Colegio (Secundario)
                  </button>

                  <button className="px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Secretaría</span>
                  </button>

                  <button className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold transition-colors">
                    Descargar Ficha (Outline)
                  </button>

                  <button disabled className="px-4 py-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-400 text-xs sm:text-sm font-semibold cursor-not-allowed">
                    Proceso Cerrado (Disabled)
                  </button>
                </div>
              </div>

              {/* Badges Showcase */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Badges & Etiquetas Institucionales
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    ✓ 100% Gratuito MINEDUC
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                    Admisión 2027 Abierta
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    Técnico Profesional (TP)
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    🌙 Educación de Adultos (Vespertina)
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    ♿ Programa de Integración Escolar (PIE)
                  </span>
                </div>
              </div>

              {/* Callouts / Alerts */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Callouts y Alertas Escolares
                </h4>
                <div className="grid md:grid-cols-3 gap-3">
                  
                  {/* Info Callout */}
                  <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs">
                    <div className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-300 mb-1">
                      <Info className="w-4 h-4 shrink-0 text-blue-600" />
                      <span>Informativo Matrícula</span>
                    </div>
                    <p className="text-blue-800 dark:text-blue-200">
                      Postulaciones abiertas a través del Sistema de Admisión Escolar (SAE) y matrícula directa en secretaría.
                    </p>
                  </div>

                  {/* Warning Callout */}
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs">
                    <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300 mb-1">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                      <span>Aviso de Temporada</span>
                    </div>
                    <p className="text-amber-800 dark:text-amber-200">
                      Cupos limitados para 3° Medio en la modalidad de Gastronomía.
                    </p>
                  </div>

                  {/* Success Callout */}
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs">
                    <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>Confirmación Inmediata</span>
                    </div>
                    <p className="text-emerald-800 dark:text-emerald-200">
                      Tu consulta ha sido recibida. El equipo de secretaría responderá en menos de 24 horas hábiles.
                    </p>
                  </div>

                </div>
              </div>

              {/* Form Controls Sandbox */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Controles de Formulario Accesibles
                </h4>
                <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nombre del Apoderado
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: María González"
                      value={demoInput}
                      onChange={e => setDemoInput(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B3A6B] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nivel, modalidad o especialidad de interés
                    </label>
                    <select
                      value={demoSelect}
                      onChange={e => setDemoSelect(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B3A6B] focus:border-transparent transition-all"
                    >
                      <option value="prebasica">Pre Básica (NT1 y NT2)</option>
                      <option value="basica">Enseñanza Básica (1° a 8°)</option>
                      <option value="gastronomia">Modalidad TP - Gastronomía</option>
                      <option value="rrhh">Modalidad TP - Recursos Humanos</option>
                      <option value="contabilidad">Modalidad TP - Contabilidad</option>
                      <option value="adulto-mayor">Noche - Cuidados del Adulto Mayor</option>
                      <option value="alimentos">Noche - Manipulación de Alimentos</option>
                    </select>
                  </div>
                </div>
              </div>

            </section>

          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: FUNDAMENTOS TÉCNICOS & ARQUITECTURA               */}
        {/* ======================================================== */}
        {activeTab === 'defense' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            {/* Header Card */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono font-medium mb-3 border border-slate-700">
                  <Shield className="w-3.5 h-3.5 text-blue-400" />
                  <span>DOCUMENTACIÓN TÉCNICA · ESPECIFICACIÓN DE ARQUITECTURA</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                  Fundamentos de Arquitectura y Decisiones de Diseño
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Justificación técnica de los patrones de interacción, decisiones de infraestructura y criterios de conversión implementados para el proyecto digital de London College.
                </p>
              </div>

              <button
                onClick={() => {
                  const text = `ESPECIFICACIÓN TÉCNICA - LONDON COLLEGE:\n1. Flujo de Admisión: CTA prioritario en primer viewport con acceso directo sin intermediación de descargas.\n2. Arquitectura Responsive: Optimización ergonómica mobile-first para tasas superiores al 80% de tráfico en smartphones.\n3. Segmentación Curricular: Módulos independientes para Educación Básica, Media TP y Jornada Vespertina.\n4. Infraestructura Jamstack: Pipeline React + Vite, distribución global en CDN y tiempo de respuesta < 1.5s.`
                  navigator.clipboard.writeText(text)
                  alert('Especificación técnica copiada al portapapeles.')
                }}
                className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs hover:bg-slate-100 transition-all flex items-center gap-2 shadow-xs shrink-0"
              >
                <Copy className="w-4 h-4 text-[#1B3A6B]" />
                <span>Copiar Ficha Técnica</span>
              </button>
            </div>

            {/* The 6 Architecture Pillars */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Pilares de Arquitectura y Rendimiento Operacional</span>
              </h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                
                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    01
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Optimización del Flujo de Admisión
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Ubicación del llamado a postulación en el primer viewport con rutas directas, reduciendo la tasa de rebote y eliminando barreras de descarga de archivos.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    02
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Validación Institucional Cuantitativa
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Presentación de indicadores objetivos verificables: matrícula activa (550+), gratuidad escolar (Ley 20.845) y trayectoria institucional de más de 30 años.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    03
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Diseño Responsive Mobile-First
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Priorización de patrones táctiles, targets de interacción de mínimo 44x44px y adaptación tipográfica para navegación en pantallas reducidas.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    04
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Cumplimiento de Accesibilidad WCAG 2.1
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Contraste mínimo de 4.5:1 en elementos de lectura, compatibilidad con tecnologías de asistencia visual y controles de ajuste de tamaño de fuente.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    05
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Segmentación Curricular Modular
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Pre Básica (NT1 y NT2), Básica, Media en 3 modalidades TP y jornada vespertina con 2 especialidades, cada una con ficha propia.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    06
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    Infraestructura Jamstack & Alta Disponibilidad
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Arquitectura compilada estática con React + Vite distribuida en CDN. Alta tolerancia a peaks de concurrencia sin riesgo de inyecciones o fallas de base de datos.
                  </p>
                </div>

              </div>
            </div>

            {/* Technical Justifications */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <span>Matriz de Resolución de Criterios Técnicos</span>
              </h3>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                    01. Criterio de validación estructural previa (Modo Wireframe)
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    La presentación estructural en escala de grises desacopla la arquitectura de información de las apreciaciones estéticas tempranas, garantizando que la jerarquía de contenidos, los puntos de conversión y los flujos de navegación queden validados antes de consolidar la capa gráfica definitiva.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                    02. Interoperabilidad con plataformas de gestión escolar externas
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    La plataforma implementa un modelo desacoplado donde los accesos a portales académicos (Napsis, WebColegios, SIGE) operan mediante endpoints seguros e independientes, sin requerir sincronización directa de bases de datos en el servidor web público.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <p className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                    03. Criterio de seguridad y eficiencia operativa frente a CMS tradicionales
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    La sustitución de CMS monolíticos por una arquitectura estática moderna suprime la superficie de vulnerabilidades asociadas a extensiones de terceros, reduce los costos de mantenimiento de servidor y garantiza tiempos de respuesta estables bajo alta concurrencia.
                  </p>
                </div>
              </div>
            </div>

            {/* Implementation Roadmap Callout */}
            <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <span>Protocolo de Implementación y Siguientes Fases</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Una vez completada la homologación de la estructura de navegación y los lineamientos de accesibilidad, el cronograma contempla la sustitución de activos temporales por fotografía de talleres y dependencias del establecimiento, seguido de la integración de analítica de conversión y despliegue en dominio institucional.
              </p>
            </div>

          </div>
        )}

      </main>

      {/* Footer info */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 mt-12 text-center text-xs text-slate-400">
        <p>Centro Educacional London College · Sistema de Diseño y Guía de Plantilla 2026</p>
      </footer>

    </div>
  )
}
