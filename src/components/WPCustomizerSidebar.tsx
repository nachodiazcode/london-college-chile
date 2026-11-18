import { useState } from 'react'
import {
  X,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  RotateCcw,
  Check,
  Plus,
  Sliders,
  Upload,
  Inbox,
  BookOpen,
  Download,
  ExternalLink,
  ImagePlus,
  Loader2,
  Palette,
} from 'lucide-react'
import {
  DEFAULT_COURSE_ROWS,
  useCustomizer,
  type CourseYear,
  type CustomizerData,
} from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'
import { WP_THEME_EDITOR } from '../wpAdmin'
import { useTheme } from '../hooks/useTheme'
import { uploadPhotoFile } from '../lib/photoUpload'

const SECTIONS = [
  { id: 'info', num: '1', title: 'Identidad, Contacto y Footer', desc: 'Nombre, teléfonos, WhatsApp, preguntas del asistente, dirección y mapa' },
  { id: 'hero', num: '2', title: 'Hero & Carrusel Principal', desc: 'Badge, botones y los 3 slides con sus fotografías' },
  { id: 'stats', num: '3', title: 'Barra de Estadísticas (Métricas)', desc: 'Los 4 contadores numéricos de autoridad' },
  { id: 'niveles', num: '4', title: 'Oferta Formativa (Niveles)', desc: 'Pre Básica (NT1 y NT2), Básica, Media TP y Adultos' },
  { id: 'director', num: '5', title: 'Palabras de Dirección', desc: 'Foto del director, cita destacada, mensaje y firma' },
  { id: 'sellos', num: '6', title: 'Sellos Educativos', desc: 'Pilares formativos: se pueden agregar o quitar' },
  { id: 'accesos', num: '7', title: 'Accesos Frecuentes', desc: 'Portales UTP, Estudiantes, Convivencia y Apoderados' },
  { id: 'cta', num: '8', title: 'Admisión (CTA) y Contacto', desc: 'Los 3 pasos de postulación y textos de contacto' },
  { id: 'galeria', num: '9', title: 'Galería de Imágenes', desc: 'Fotografías, categorías y comentarios' },
  { id: 'cursos', num: '11', title: 'Fotografías por año', desc: 'Cursos y profesores jefe, con años anteriores' },
  { id: 'mensajes', num: '📩', title: 'Bandeja: Mensajes Web', desc: 'Consultas recibidas desde el formulario de contacto' },
]

function CourseYearFields({
  year,
  yIdx,
  canRemove,
  inputCls,
  labelCls,
  onChange,
  onRemove,
  onOpenStudio,
}: {
  year: CourseYear
  yIdx: number
  canRemove: boolean
  inputCls: string
  labelCls: string
  onChange: (next: CourseYear) => void
  onRemove: () => void
  onOpenStudio: (yearStr: string) => void
}) {
  const [open, setOpen] = useState(yIdx === 0)
  const photoCount =
    (year.photos?.filter(p => p.img.trim()).length || 0) +
    year.courses.filter(
      c => c.img?.trim() && !year.photos?.some(p => p.img.trim() === c.img?.trim()),
    ).length

  return (
    <details
      open={open}
      onToggle={event => setOpen(event.currentTarget.open)}
      className="bg-white rounded-lg border border-slate-200"
    >
      <summary className="cursor-pointer px-3.5 py-3 text-xs font-bold text-[#2271b1] flex items-center justify-between">
        <span>Año {year.year || yIdx + 1}</span>
        {photoCount > 0 && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
            {photoCount === 1 ? '1 foto' : `${photoCount} fotos`}
          </span>
        )}
      </summary>
      <div className="space-y-2.5 border-t border-slate-100 px-3.5 py-3">
        {year.year.trim() && (
          <button
            type="button"
            onClick={() => onOpenStudio(year.year)}
            className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-[#0D2240] px-3 py-2 text-[11px] font-bold text-amber-300 hover:bg-[#1B3A6B] cursor-pointer"
          >
            <ImagePlus className="w-3.5 h-3.5" />
            Subir o gestionar fotos de {year.year}
          </button>
        )}
        <div className="flex items-center justify-between gap-2">
          <label className={labelCls}>Año</label>
          {canRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="text-[11px] font-semibold text-slate-400 hover:text-[#C41E24] cursor-pointer"
            >
              Quitar año
            </button>
          )}
        </div>
        <input
          className={inputCls}
          value={year.year}
          aria-label={`Año ${yIdx + 1}`}
          onChange={event => onChange({ ...year, year: event.target.value })}
        />
        {year.courses.map((course, cIdx) => (
          <div key={cIdx} className="space-y-1.5 border-t border-slate-100 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500">Curso {cIdx + 1}</span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...year,
                    courses: year.courses.filter((_, index) => index !== cIdx),
                  })
                }
                className="text-[11px] font-semibold text-slate-400 hover:text-[#C41E24] cursor-pointer"
              >
                Quitar
              </button>
            </div>
            <input
              className={inputCls}
              aria-label={`Curso ${cIdx + 1} del año ${year.year}`}
              value={course.name}
              placeholder="Nombre del curso"
              onChange={event => {
                const courses = [...year.courses]
                courses[cIdx] = { ...courses[cIdx], name: event.target.value }
                onChange({ ...year, courses })
              }}
            />
            <input
              className={inputCls}
              aria-label={`Profesor jefe ${cIdx + 1} del año ${year.year}`}
              value={course.tutor}
              placeholder="Profesor jefe"
              onChange={event => {
                const courses = [...year.courses]
                courses[cIdx] = { ...courses[cIdx], tutor: event.target.value }
                onChange({ ...year, courses })
              }}
            />
          </div>
        ))}
        <button
          type="button"
          disabled={year.courses.length >= 30}
          onClick={() => {
            if (year.courses.length >= 30) return
            onChange({
              ...year,
              courses: [...year.courses, { name: 'Nuevo curso', tutor: 'Profesor jefe', img: '' }],
            })
          }}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-[#2271b1] border border-[#2271b1] disabled:opacity-50 rounded-lg py-2 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Agregar curso
        </button>
      </div>
    </details>
  )
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (val: string) => void
}) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    setUploadError('')
    try {
      const res = await uploadPhotoFile(file)
      onChange(res.url)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'No se pudo subir la imagen.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider">{label}</label>
      <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-slate-100 h-28 group">
        {value ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[11px] text-slate-400">
            Sin imagen
          </div>
        )}
        <label
          className={`absolute inset-0 bg-black/55 ${
            uploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          } transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold cursor-pointer gap-1`}
        >
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Optimizando y subiendo…</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Subir foto desde tu equipo</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={e => void handleFile(e)}
            className="hidden"
          />
        </label>
      </div>
      {uploadError && <p className="text-[11px] text-red-700">{uploadError}</p>}
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="https://... o sube una imagen arriba"
        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded text-slate-800 focus:outline-none focus:border-[#2271b1]"
      />
    </div>
  )
}

export default function WPCustomizerSidebar() {
  const {
    data,
    updateData,
    resetData,
    saveToStorage,
    hasUnsavedChanges,
    contentLoaded,
    isCustomizerOpen,
    setIsCustomizerOpen,
    activeSection,
    setActiveSection,
    messages,
    messagesLoading,
    messagesError,
    refreshMessages,
  } = useCustomizer()
  const { isEditor } = useEditorAuth()
  const { navigate } = useTheme()
  const [publishedToast, setPublishedToast] = useState(false)

  const [publishing, setPublishing] = useState(false)
  const [publishError, setPublishError] = useState('')
  const handlePublish = async () => {
    setPublishing(true)
    setPublishError('')
    try {
      await saveToStorage()
      setPublishedToast(true)
      setTimeout(() => setPublishedToast(false), 2500)
    } catch (error) {
      setPublishError(error instanceof Error ? error.message : 'No se pudo publicar.')
    } finally {
      setPublishing(false)
    }
  }

  const [launcherOpen, setLauncherOpen] = useState(false)
  const inputCls =
    'w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded text-slate-800 focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]'
  const labelCls = 'block text-[11px] font-semibold text-slate-700 mb-1'

  const closeLauncher = () => setLauncherOpen(false)

  if (!isEditor) return null
  if (isCustomizerOpen && !contentLoaded) return (
    <aside className="fixed inset-y-0 left-0 z-50 w-full max-w-[360px] bg-white p-6 shadow-xl">
      <h2 className="font-bold">Panel de edición</h2>
      <p role="status" className="mt-4 text-sm">Cargando el contenido publicado. Si tarda demasiado, recarga la página para volver a intentar.</p>
      <button className="mt-4 rounded bg-[#0D2240] px-4 py-2 text-white" onClick={() => window.location.reload()}>Recargar</button>
      <button className="ml-4" onClick={() => setIsCustomizerOpen(false)}>Cerrar</button>
    </aside>
  )

  return (
    <>
      {/* Floating launcher when closed */}
      {!isCustomizerOpen && (
        <div className="fixed bottom-6 left-6 z-50 print:hidden">
          {launcherOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={closeLauncher} />
              <div className="absolute bottom-full left-0 z-50 mb-3 w-[19.5rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0D2240] shadow-2xl shadow-slate-950/40">
                <div className="border-b border-white/10 px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">Plantilla WordPress</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">Herramientas de edición</p>
                </div>
                <div className="flex flex-col gap-1 p-2">
                  <button
                    onClick={() => {
                      closeLauncher()
                      setIsCustomizerOpen(true)
                    }}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2271b1] to-[#0D2240] text-white shadow-inner">
                      <Palette className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">Personalizar en vivo</span>
                      <span className="block text-[11px] text-slate-300">Textos, fotos, colores y niveles</span>
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      closeLauncher()
                      navigate('tutorial')
                    }}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4A843] to-[#C41E24] text-white shadow-inner">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">Tutorial paso a paso</span>
                      <span className="block text-[11px] text-slate-300">Guía del tema WordPress (opcional)</span>
                    </span>
                  </button>
                  <a
                    href="/london-college-theme.zip"
                    download
                    onClick={closeLauncher}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F6E56] to-[#1B3A6B] text-white shadow-inner">
                      <Download className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">Descargar tema</span>
                      <span className="block text-[11px] text-slate-300">Archivo .zip listo para instalar</span>
                    </span>
                  </a>
                  <a
                    href={WP_THEME_EDITOR}
                    onClick={closeLauncher}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3858e9] to-[#1B3A6B] text-white shadow-inner">
                      <ExternalLink className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">Abrir panel de edición</span>
                      <span className="block text-[11px] text-slate-300">Abre el panel y el personalizador</span>
                    </span>
                  </a>
                </div>
              </div>
            </>
          )}
          <button
            onClick={() => setLauncherOpen(open => !open)}
            aria-expanded={launcherOpen}
            aria-haspopup="menu"
            className="relative z-50 flex items-center gap-2.5 rounded-2xl border border-amber-400/30 bg-[#0D2240] px-4 py-3 text-xs font-bold text-white shadow-2xl transition-all hover:scale-[1.03] hover:bg-[#1B3A6B] cursor-pointer sm:text-sm"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
              <Sliders className="h-4 w-4" />
            </span>
            <span>Personalizar</span>
            <ChevronUp className={`h-4 w-4 text-amber-300 transition-transform ${launcherOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}

      {/* WordPress Customizer Left Drawer */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-full sm:w-[360px] bg-[#f0f0f1] text-slate-800 border-r border-slate-300 shadow-2xl flex flex-col transition-transform duration-300 print:hidden ${
          isCustomizerOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none'
        }`}
      >
        {/* WP Customizer Top Header Bar */}
        <div className="h-12 bg-white border-b border-slate-300 px-3 flex items-center justify-between shrink-0">
          <button
            onClick={() => setIsCustomizerOpen(false)}
            className="w-8 h-8 rounded hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
            title="Cerrar Personalizador"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={resetData}
              className="px-2.5 py-1.5 text-[11px] font-medium text-slate-600 hover:text-red-600 hover:bg-slate-100 rounded flex items-center gap-1 transition-colors cursor-pointer"
              title="Restaurar textos e imágenes originales"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar</span>
            </button>

            <button
              onClick={handlePublish}
              disabled={publishing}
              className={`px-3.5 py-1.5 rounded text-xs font-bold text-white flex items-center gap-1.5 transition-all cursor-pointer ${
                publishedToast
                  ? 'bg-emerald-600'
                  : hasUnsavedChanges
                  ? 'bg-[#2271b1] hover:bg-[#135e96]'
                  : 'bg-[#2271b1]/80 hover:bg-[#2271b1]'
              }`}
            >
              {publishedToast ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>¡Publicado!</span>
                </>
              ) : (
                <span>{publishing ? 'Publicando…' : 'Publicar'}</span>
              )}
            </button>
          </div>
        </div>

        {publishError && <p role="alert" className="bg-red-50 px-4 py-3 text-xs text-red-800">{publishError}</p>}
        <p className="bg-white px-4 py-2 text-[11px] text-slate-600">Publicar guarda los cambios para todos los visitantes.</p>
        {/* Sub-header / Breadcrumb */}
        <div className="bg-white border-b border-slate-200 px-4 py-3 shrink-0">
          {activeSection ? (
            <button
              onClick={() => setActiveSection(null)}
              className="flex items-center gap-1.5 text-xs font-bold text-[#2271b1] hover:underline cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Volver a 🏛️ Colegio London</span>
            </button>
          ) : (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Estás personalizando
              </div>
              <div className="text-sm font-bold text-slate-800 flex items-center justify-between mt-0.5">
                <span>🏛️ Colegio London (Editar Plantilla)</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                  En Vivo
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto">
          {!activeSection ? (
            <div className="divide-y divide-slate-200">
              {SECTIONS.map(sec => (
                <button
                  key={sec.id}
                  onClick={() => {
                    setActiveSection(sec.id)
                    if (sec.id === 'hero' || sec.id === 'stats') navigate('home')
                    else if (sec.id === 'niveles') navigate('admision')
                    else if (sec.id === 'director') navigate('corporacion')
                    else if (sec.id === 'sellos') navigate('sellos')
                    else if (sec.id === 'accesos') navigate('comunidad')
                    else if (sec.id === 'cta') navigate('home')
                    else if (sec.id === 'galeria' || sec.id === 'cursos') navigate('galeria')
                  }}
                  className="w-full bg-white hover:bg-slate-50 px-4 py-3.5 text-left flex items-center justify-between group transition-colors cursor-pointer"
                >
                  <div className="pr-3">
                    <div className="text-xs font-bold text-slate-800 group-hover:text-[#2271b1] flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-slate-100 text-slate-700 text-[11px] flex items-center justify-center font-mono shrink-0">
                        {sec.num}
                      </span>
                      <span>{sec.title}</span>
                      {sec.id === 'mensajes' && (
                        <span className="bg-[#C41E24] text-white text-[10px] px-1.5 py-0.2 rounded-full">
                          {messages.length}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 pl-7">{sec.desc}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#2271b1] shrink-0" />
                </button>
              ))}

              {/* Quick actions footer inside Customizer */}
              <div className="p-4 space-y-2.5 bg-[#f0f0f1]">
                <button
                  onClick={() => {
                    setIsCustomizerOpen(false)
                    navigate('tutorial')
                  }}
                  className="w-full py-2.5 px-3 rounded-lg bg-[#0D2240] hover:bg-[#1B3A6B] text-amber-300 text-xs font-bold flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Abrir Tutorial Paso a Paso (PDF)</span>
                </button>
                <a
                  href="/london-college-theme.zip"
                  download
                  className="w-full py-2.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#2271b1]" />
                  <span>Descargar Tema WordPress (.zip)</span>
                </a>
                <a
                  href={WP_THEME_EDITOR}
                  className="w-full py-2.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-[#3858e9]" />
                  <span>Abrir panel de edición</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {/* SECTION 1: INFO */}
              {activeSection === 'info' && (
                <div className="space-y-3 bg-white p-3.5 rounded-lg border border-slate-200">
                  <h3 className="text-xs font-bold text-[#2271b1] uppercase tracking-wider border-b pb-2">
                    1. Identidad, Contacto y Footer
                  </h3>
                  <div>
                    <label className={labelCls}>Nombre Institución</label>
                    <input
                      className={inputCls}
                      value={data.collegeName}
                      onChange={e => updateData(d => ({ ...d, collegeName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tamaño del escudo</label>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ['sm', 'Pequeño'],
                          ['md', 'Mediano'],
                          ['lg', 'Grande'],
                        ] as const
                      ).map(([size, label]) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => updateData(d => ({ ...d, logoSize: size }))}
                          className={`py-1.5 rounded-md text-[11px] font-semibold border transition-colors ${
                            data.logoSize === size
                              ? 'bg-[#2271b1] text-white border-[#2271b1]'
                              : 'bg-white text-slate-600 border-slate-300 hover:border-[#2271b1]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] leading-relaxed text-slate-500 mt-1">
                      El escudo es vectorial: se mantiene nítido y no se deforma.
                    </p>
                  </div>
                  <div>
                    <label className={labelCls}>Subtítulo Institución</label>
                    <input
                      className={inputCls}
                      value={data.collegeSub}
                      onChange={e => updateData(d => ({ ...d, collegeSub: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Año de Admisión</label>
                    <input
                      className={inputCls}
                      value={data.admissionYear}
                      onChange={e => updateData(d => ({ ...d, admissionYear: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Teléfono Visible</label>
                    <input
                      className={inputCls}
                      value={data.phone}
                      onChange={e => updateData(d => ({ ...d, phone: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Número WhatsApp (solo dígitos)</label>
                    <input
                      className={inputCls}
                      value={data.whatsapp}
                      onChange={e => updateData(d => ({ ...d, whatsapp: e.target.value }))}
                    />
                  </div>
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#2271b1]">Preguntas del asistente</h4>
                    <p className="text-[10px] leading-relaxed text-slate-500">
                      Salen en el botón verde. Si escriben la misma pregunta, responde este texto. Las demás consultas las responde la IA usando estas respuestas.
                    </p>
                    {data.botQuestions.map((item, idx) => (
                      <div key={idx} className="space-y-2 border-t border-slate-100 pt-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-slate-500">Pregunta {idx + 1}</span>
                          {data.botQuestions.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateData(d => ({
                                  ...d,
                                  botQuestions: d.botQuestions.filter((_, i) => i !== idx),
                                }))
                              }
                              className="text-[11px] font-semibold text-slate-400 hover:text-[#C41E24] cursor-pointer"
                            >
                              Quitar
                            </button>
                          )}
                        </div>
                        <input
                          className={inputCls}
                          aria-label={`Pregunta ${idx + 1}`}
                          value={item.question}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.botQuestions]
                              next[idx] = { ...next[idx], question: val }
                              return { ...d, botQuestions: next }
                            })
                          }}
                        />
                        <textarea
                          rows={2}
                          className={inputCls}
                          aria-label={`Respuesta ${idx + 1}`}
                          value={item.answer}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.botQuestions]
                              next[idx] = { ...next[idx], answer: val }
                              return { ...d, botQuestions: next }
                            })
                          }}
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      disabled={data.botQuestions.length >= 8}
                      onClick={() =>
                        updateData(d => ({
                          ...d,
                          botQuestions:
                            d.botQuestions.length >= 8
                              ? d.botQuestions
                              : [...d.botQuestions, { question: '', answer: '' }],
                        }))
                      }
                      className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Agregar pregunta
                    </button>
                  </div>
                  <div>
                    <label className={labelCls}>Correo Electrónico</label>
                    <input
                      className={inputCls}
                      value={data.email}
                      onChange={e => updateData(d => ({ ...d, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Ubicación Corta (TopBar)</label>
                    <input
                      className={inputCls}
                      value={data.locationShort}
                      onChange={e => updateData(d => ({ ...d, locationShort: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Dirección del Colegio</label>
                    <input
                      className={inputCls}
                      value={data.addressMain}
                      onChange={e => updateData(d => ({ ...d, addressMain: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Horario de Atención</label>
                    <input
                      className={inputCls}
                      value={data.schedule}
                      onChange={e => updateData(d => ({ ...d, schedule: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Descripción del Pie de Página</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={data.footerDesc}
                      onChange={e => updateData(d => ({ ...d, footerDesc: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Posición de la barra de redes</label>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ['top', 'Arriba'],
                          ['center', 'Al medio'],
                          ['bottom', 'Abajo'],
                        ] as const
                      ).map(([place, label]) => (
                        <button
                          key={place}
                          type="button"
                          onClick={() => updateData(d => ({ ...d, socialRailPlace: place }))}
                          className={`py-1.5 rounded-md text-[11px] font-semibold border transition-colors ${
                            data.socialRailPlace === place
                              ? 'bg-[#2271b1] text-white border-[#2271b1]'
                              : 'bg-white text-slate-600 border-slate-300 hover:border-[#2271b1]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] leading-relaxed text-slate-500 mt-1">
                      Al medio es la posición actual. Arriba queda bajo el menú y abajo, sobre el asistente.
                    </p>
                  </div>
                  <div>
                    <label className={labelCls}>URL Instagram</label>
                    <input
                      className={inputCls}
                      value={data.instagram}
                      onChange={e => updateData(d => ({ ...d, instagram: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL TikTok</label>
                    <input
                      className={inputCls}
                      value={data.tiktok}
                      onChange={e => updateData(d => ({ ...d, tiktok: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL YouTube</label>
                    <input
                      className={inputCls}
                      value={data.youtube}
                      onChange={e => updateData(d => ({ ...d, youtube: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL X</label>
                    <input
                      className={inputCls}
                      value={data.x}
                      placeholder="https://x.com/..."
                      onChange={e => updateData(d => ({ ...d, x: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL Facebook</label>
                    <input
                      className={inputCls}
                      value={data.facebook}
                      placeholder="https://facebook.com/..."
                      onChange={e => updateData(d => ({ ...d, facebook: e.target.value }))}
                    />
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-500">
                    Si una URL queda vacía, ese botón no aparece en la barra ni en el pie.
                  </p>
                  <div>
                    <label className={labelCls}>Insignia RBD (Footer)</label>
                    <input
                      className={inputCls}
                      value={data.footerRbd}
                      onChange={e => updateData(d => ({ ...d, footerRbd: e.target.value }))}
                    />
                  </div>
                </div>
              )}

              {/* SECTION 2: HERO */}
              {activeSection === 'hero' && (
                <div className="space-y-4">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-3">
                    <h3 className="text-xs font-bold text-[#2271b1] uppercase tracking-wider border-b pb-2">
                      Badge y Botones del Hero
                    </h3>
                    <div>
                      <label className={labelCls}>Badge Principal (Blanco)</label>
                      <input
                        className={inputCls}
                        value={data.heroBadge1}
                        onChange={e => updateData(d => ({ ...d, heroBadge1: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Badge Secundario (Dorado)</label>
                      <input
                        className={inputCls}
                        value={data.heroBadge2}
                        onChange={e => updateData(d => ({ ...d, heroBadge2: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Texto Botón Primario</label>
                      <input
                        className={inputCls}
                        value={data.heroBtn1Text}
                        onChange={e => updateData(d => ({ ...d, heroBtn1Text: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Texto Botón Secundario</label>
                      <input
                        className={inputCls}
                        value={data.heroBtn2Text}
                        onChange={e => updateData(d => ({ ...d, heroBtn2Text: e.target.value }))}
                      />
                    </div>
                  </div>

                  {data.slides.map((sl, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 border-b pb-1.5">
                        Diapositiva (Slide) 0{idx + 1}
                      </h4>
                      <div>
                        <label className={labelCls}>Título</label>
                        <input
                          className={inputCls}
                          value={sl.title}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.slides] as CustomizerData['slides']
                              next[idx] = { ...next[idx], title: val }
                              return { ...d, slides: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Subtítulo</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={sl.subtitle}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.slides] as CustomizerData['slides']
                              next[idx] = { ...next[idx], subtitle: val }
                              return { ...d, slides: next }
                            })
                          }}
                        />
                      </div>
                      <ImageField
                        label={`Imagen de Fondo Slide 0${idx + 1}`}
                        value={sl.img}
                        onChange={val =>
                          updateData(d => {
                            const next = [...d.slides] as CustomizerData['slides']
                            next[idx] = { ...next[idx], img: val }
                            return { ...d, slides: next }
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 3: STATS */}
              {activeSection === 'stats' && (
                <div className="space-y-3">
                  {data.stats.map((st, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-[#2271b1]">Métrica 0{idx + 1}</h4>
                      <div>
                        <label className={labelCls}>Número / Cifra</label>
                        <input
                          className={inputCls}
                          value={st.n}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.stats] as CustomizerData['stats']
                              next[idx] = { ...next[idx], n: val }
                              return { ...d, stats: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Etiqueta</label>
                        <input
                          className={inputCls}
                          value={st.label}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.stats] as CustomizerData['stats']
                              next[idx] = { ...next[idx], label: val }
                              return { ...d, stats: next }
                            })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 4: NIVELES */}
              {activeSection === 'niveles' && (
                <div className="space-y-4">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-3">
                    <h3 className="text-xs font-bold text-[#2271b1] uppercase tracking-wider border-b pb-2">
                      Encabezado de Sección
                    </h3>
                    <div>
                      <label className={labelCls}>Subtítulo Superior</label>
                      <input
                        className={inputCls}
                        value={data.nivelesKicker}
                        onChange={e => updateData(d => ({ ...d, nivelesKicker: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Título Principal</label>
                      <input
                        className={inputCls}
                        value={data.nivelesHeading}
                        onChange={e => updateData(d => ({ ...d, nivelesHeading: e.target.value }))}
                      />
                    </div>
                  </div>

                  {data.niveles.map((nv, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 border-b pb-1.5">
                        Nivel 0{idx + 1}: {nv.title}
                      </h4>
                      <div>
                        <label className={labelCls}>Título del Nivel</label>
                        <input
                          className={inputCls}
                          value={nv.title}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.niveles] as CustomizerData['niveles']
                              next[idx] = { ...next[idx], title: val }
                              return { ...d, niveles: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Etiqueta Superior (Badge)</label>
                        <input
                          className={inputCls}
                          value={nv.tag}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.niveles] as CustomizerData['niveles']
                              next[idx] = { ...next[idx], tag: val }
                              return { ...d, niveles: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Descripción</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={nv.desc}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.niveles] as CustomizerData['niveles']
                              next[idx] = { ...next[idx], desc: val }
                              return { ...d, niveles: next }
                            })
                          }}
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="text-[11px] font-semibold text-slate-700">Color Distintivo:</label>
                        <input
                          type="color"
                          value={nv.color}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.niveles] as CustomizerData['niveles']
                              next[idx] = { ...next[idx], color: val }
                              return { ...d, niveles: next }
                            })
                          }}
                          className="w-8 h-7 rounded cursor-pointer border border-slate-300"
                        />
                      </div>
                      <ImageField
                        label={`Fotografía ${nv.title}`}
                        value={nv.img}
                        onChange={val =>
                          updateData(d => {
                            const next = [...d.niveles] as CustomizerData['niveles']
                            next[idx] = { ...next[idx], img: val }
                            return { ...d, niveles: next }
                          })
                        }
                      />
                      {[0, 1, 2].map(fIdx => (
                        <div key={fIdx}>
                          <label className={labelCls}>Viñeta / Característica {fIdx + 1}</label>
                          <input
                            className={inputCls}
                            value={nv.features[fIdx]}
                            onChange={e => {
                              const val = e.target.value
                              updateData(d => {
                                const next = [...d.niveles] as CustomizerData['niveles']
                                const nextFeats = [...next[idx].features] as [string, string, string]
                                nextFeats[fIdx] = val
                                next[idx] = { ...next[idx], features: nextFeats }
                                return { ...d, niveles: next }
                              })
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 5: DIRECTOR */}
              {activeSection === 'director' && (
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-3">
                  <h3 className="text-xs font-bold text-[#2271b1] uppercase tracking-wider border-b pb-2">
                    5. Palabras de Dirección
                  </h3>
                  <ImageField
                    label="Fotografía de Dirección"
                    value={data.dirImg}
                    onChange={val => updateData(d => ({ ...d, dirImg: val }))}
                  />
                  <div>
                    <label className={labelCls}>Cita Flotante Destacada</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={data.dirQuote}
                      onChange={e => updateData(d => ({ ...d, dirQuote: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Título de la Sección</label>
                    <input
                      className={inputCls}
                      value={data.dirHeading}
                      onChange={e => updateData(d => ({ ...d, dirHeading: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Saludo Inicial</label>
                    <input
                      className={inputCls}
                      value={data.dirP1}
                      onChange={e => updateData(d => ({ ...d, dirP1: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Párrafo 1</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={data.dirP2}
                      onChange={e => updateData(d => ({ ...d, dirP2: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Párrafo 2</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={data.dirP3}
                      onChange={e => updateData(d => ({ ...d, dirP3: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Nombre de Dirección</label>
                    <input
                      className={inputCls}
                      value={data.rectorName}
                      onChange={e => updateData(d => ({ ...d, rectorName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Cargo Institucional</label>
                    <input
                      className={inputCls}
                      value={data.rectorRole}
                      onChange={e => updateData(d => ({ ...d, rectorRole: e.target.value }))}
                    />
                  </div>
                </div>
              )}

              {/* SECTION 6: SELLOS */}
              {activeSection === 'sellos' && (
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                    <div>
                      <label className={labelCls}>Subtítulo Superior</label>
                      <input
                        className={inputCls}
                        value={data.sellosKicker}
                        onChange={e => updateData(d => ({ ...d, sellosKicker: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Título Principal</label>
                      <input
                        className={inputCls}
                        value={data.sellosHeading}
                        onChange={e => updateData(d => ({ ...d, sellosHeading: e.target.value }))}
                      />
                    </div>
                  </div>
                  {data.sellos.map((s, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#2271b1]">Sello {String(idx + 1).padStart(2, '0')}</h4>
                        {data.sellos.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateData(d => ({
                                ...d,
                                sellos: d.sellos.filter((_, i) => i !== idx),
                              }))
                            }
                            className="text-[11px] font-semibold text-slate-400 hover:text-[#C41E24] cursor-pointer"
                          >
                            Quitar
                          </button>
                        )}
                      </div>
                      <div>
                        <label className={labelCls}>Título</label>
                        <input
                          className={inputCls}
                          value={s.title}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.sellos]
                              next[idx] = { ...next[idx], title: val }
                              return { ...d, sellos: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Descripción</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={s.text}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.sellos]
                              next[idx] = { ...next[idx], text: val }
                              return { ...d, sellos: next }
                            })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    disabled={data.sellos.length >= 12}
                    onClick={() =>
                      updateData(d => ({
                        ...d,
                        sellos:
                          d.sellos.length >= 12
                            ? d.sellos
                            : [...d.sellos, { title: 'Nuevo sello', text: 'Describe este pilar formativo.' }],
                      }))
                    }
                    className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Agregar sello
                  </button>
                </div>
              )}

              {/* SECTION 7: ACCESOS */}
              {activeSection === 'accesos' && (
                <div className="space-y-3">
                  {data.quickAccess.map((ac, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-[#2271b1]">Acceso Rápido 0{idx + 1}</h4>
                      <div>
                        <label className={labelCls}>Título del Portal</label>
                        <input
                          className={inputCls}
                          value={ac.label}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.quickAccess] as CustomizerData['quickAccess']
                              next[idx] = { ...next[idx], label: val }
                              return { ...d, quickAccess: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Subtítulo</label>
                        <input
                          className={inputCls}
                          value={ac.subtitle}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.quickAccess] as CustomizerData['quickAccess']
                              next[idx] = { ...next[idx], subtitle: val }
                              return { ...d, quickAccess: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Enlace URL</label>
                        <input
                          className={inputCls}
                          value={ac.url}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.quickAccess] as CustomizerData['quickAccess']
                              next[idx] = { ...next[idx], url: val }
                              return { ...d, quickAccess: next }
                            })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 8: CTA & CONTACTO */}
              {activeSection === 'cta' && (
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#2271b1]">Embudo de Admisión (CTA)</h4>
                    <div>
                      <label className={labelCls}>Escudo del bloque rojo</label>
                      <div className="grid grid-cols-3 gap-1">
                        {(
                          [
                            ['sm', 'Chico'],
                            ['md', 'Medio'],
                            ['lg', 'Alto'],
                          ] as const
                        ).map(([size, label]) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => updateData(d => ({ ...d, ctaLogoSize: size }))}
                            className={`py-1.5 rounded-md text-[11px] font-semibold border transition-colors ${
                              data.ctaLogoSize === size
                                ? 'bg-[#2271b1] text-white border-[#2271b1]'
                                : 'bg-white text-slate-600 border-slate-300 hover:border-[#2271b1]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Etiqueta Superior</label>
                      <input
                        className={inputCls}
                        value={data.ctaBadge}
                        onChange={e => updateData(d => ({ ...d, ctaBadge: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Título Principal</label>
                      <input
                        className={inputCls}
                        value={data.ctaHeading}
                        onChange={e => updateData(d => ({ ...d, ctaHeading: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Subtítulo</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={data.ctaSubheading}
                        onChange={e => updateData(d => ({ ...d, ctaSubheading: e.target.value }))}
                      />
                    </div>
                  </div>
                  {data.ctaSteps.map((st, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-800">Paso 0{idx + 1}</h4>
                      <div>
                        <label className={labelCls}>Título del Paso</label>
                        <input
                          className={inputCls}
                          value={st.title}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.ctaSteps] as CustomizerData['ctaSteps']
                              next[idx] = { ...next[idx], title: val }
                              return { ...d, ctaSteps: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Descripción</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={st.desc}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.ctaSteps] as CustomizerData['ctaSteps']
                              next[idx] = { ...next[idx], desc: val }
                              return { ...d, ctaSteps: next }
                            })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 9: GALERÍA DE IMÁGENES */}
              {activeSection === 'galeria' && (
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#2271b1]">Encabezado de Galería</h4>
                    <div>
                      <label className={labelCls}>Subtítulo Superior (Kicker)</label>
                      <input
                        className={inputCls}
                        value={data.galeriaKicker}
                        onChange={e => updateData(d => ({ ...d, galeriaKicker: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Título Principal</label>
                      <input
                        className={inputCls}
                        value={data.galeriaHeading}
                        onChange={e => updateData(d => ({ ...d, galeriaHeading: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Bajada Descriptiva</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={data.galeriaSubheading}
                        onChange={e => updateData(d => ({ ...d, galeriaSubheading: e.target.value }))}
                      />
                    </div>
                  </div>
                  {data.galeria.map((item, idx) => (
                    <div key={item.id} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-800 border-b pb-1.5">
                        Fotografía 0{idx + 1}: {item.title}
                      </h4>
                      <div>
                        <label className={labelCls}>Título de la Fotografía</label>
                        <input
                          className={inputCls}
                          value={item.title}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.galeria]
                              next[idx] = { ...next[idx], title: val }
                              return { ...d, galeria: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Categoría</label>
                        <input
                          className={inputCls}
                          value={item.category}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.galeria]
                              next[idx] = { ...next[idx], category: val }
                              return { ...d, galeria: next }
                            })
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Descripción / Pie de Foto</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={item.desc}
                          onChange={e => {
                            const val = e.target.value
                            updateData(d => {
                              const next = [...d.galeria]
                              next[idx] = { ...next[idx], desc: val }
                              return { ...d, galeria: next }
                            })
                          }}
                        />
                      </div>
                      <ImageField
                        label={`Imagen 0${idx + 1}`}
                        value={item.img}
                        onChange={val =>
                          updateData(d => {
                            const next = [...d.galeria]
                            next[idx] = { ...next[idx], img: val }
                            return { ...d, galeria: next }
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'cursos' && (
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#2271b1]">Fotografías por año</h4>
                    <p className="text-[10px] leading-relaxed text-slate-500">
                      Arrastra o selecciona múltiples fotografías por año o por curso directamente en la vista de Galería. Se optimizan y publican al instante.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.innerWidth < 1024) setIsCustomizerOpen(false)
                        navigate('galeria')
                        window.setTimeout(() => {
                          window.dispatchEvent(
                            new CustomEvent('lc:open-year-uploader', {
                              detail: { year: data.courseYears[0]?.year || '' },
                            }),
                          )
                        }, 80)
                      }}
                      className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-[#C41E24] px-3 py-2.5 text-xs font-bold text-white shadow hover:bg-[#a8181e] cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4" />
                      Subir fotos por año en pantalla
                    </button>
                    <div>
                      <label className={labelCls}>Título</label>
                      <input
                        className={inputCls}
                        value={data.courseYearsHeading}
                        onChange={e => updateData(d => ({ ...d, courseYearsHeading: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Título del recuadro de años</label>
                      <input
                        className={inputCls}
                        value={data.courseYearsLabel}
                        onChange={e => updateData(d => ({ ...d, courseYearsLabel: e.target.value }))}
                      />
                    </div>
                  </div>
                  {data.courseYears.map((year, yIdx) => (
                    <CourseYearFields
                      key={yIdx}
                      year={year}
                      yIdx={yIdx}
                      canRemove={data.courseYears.length > 1}
                      inputCls={inputCls}
                      labelCls={labelCls}
                      onOpenStudio={yearStr => {
                        if (window.innerWidth < 1024) setIsCustomizerOpen(false)
                        navigate('galeria')
                        window.setTimeout(() => {
                          window.dispatchEvent(
                            new CustomEvent('lc:open-year-uploader', { detail: { year: yearStr } }),
                          )
                        }, 80)
                      }}
                      onRemove={() =>
                        updateData(d => ({
                          ...d,
                          courseYears: d.courseYears.filter((_, index) => index !== yIdx),
                        }))
                      }
                      onChange={next =>
                        updateData(d => {
                          const courseYears = [...d.courseYears]
                          courseYears[yIdx] = next
                          return { ...d, courseYears }
                        })
                      }
                    />
                  ))}
                  <button
                    type="button"
                    disabled={data.courseYears.length >= 40}
                    onClick={() =>
                      updateData(d => {
                        if (d.courseYears.length >= 40) return d
                        const nums = d.courseYears
                          .map(y => Number.parseInt(y.year.trim(), 10))
                          .filter(n => Number.isFinite(n))
                        const suggested = nums.length > 0 ? String(Math.max(...nums) + 1) : String(new Date().getFullYear())
                        return {
                          ...d,
                          courseYears: [
                            {
                              year: suggested,
                              photos: [],
                              courses: DEFAULT_COURSE_ROWS.map(r => ({ ...r })),
                            },
                            ...d.courseYears,
                          ],
                        }
                      })
                    }
                    className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Agregar año
                  </button>
                </div>
              )}

              {/* SECTION 10: MENSAJES WEB */}
              {activeSection === 'mensajes' && (
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#2271b1] mb-1">
                      <Inbox className="w-4 h-4" />
                      <span>Bandeja de Consultas ({messages.length})</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Las consultas se guardan en el servidor y solo están disponibles para quienes tienen acceso de edición.
                    </p>
                  </div>

                  <button type="button" disabled={messagesLoading} onClick={() => void refreshMessages()} className="text-xs font-semibold text-[#2271b1] disabled:opacity-50">
                    {messagesLoading ? 'Cargando consultas…' : 'Actualizar bandeja'}
                  </button>
                  {messagesError && <p role="alert" className="text-xs text-red-700">{messagesError}</p>}
                  {!messagesLoading && !messagesError && messages.length === 0 && <p className="text-xs text-slate-500">Todavía no hay consultas recibidas.</p>}
                  {messages.map(m => (
                    <div key={m.id} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-red-50 text-[#C41E24] border border-red-200">
                          {m.asunto}
                        </span>
                        <span className="text-[10px] text-slate-400">{m.date}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-800">
                        {m.nombre} {m.apellido}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {m.email} {m.telefono && `· ${m.telefono}`}
                      </div>
                      {m.mailStatus && <p className="text-[10px] text-slate-500">{m.mailStatus === 'queued' ? 'Aviso por correo entregado al servidor de envío.' : m.mailStatus === 'not_configured' ? 'Aviso por correo sin configurar; consulta guardada.' : 'Aviso por correo pendiente; consulta guardada.'}</p>}
                      <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100 mt-1">
                        {m.mensaje}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
