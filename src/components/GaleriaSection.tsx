import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer, type GalleryItem } from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'
import { uploadPhotoFile } from '../lib/photoUpload'
import CourseYearsSection from './CourseYearsSection'

const CATEGORIES = [
  'Todas',
  'Vida Escolar',
  'Modalidades TP',
  'Infraestructura',
  'Deporte & Cultura',
]

const filterOn =
  'border-b-2 border-[#D4A843] px-0.5 py-1 text-sm font-semibold text-[#0D2240] dark:text-white'
const filterIdle =
  'border-b-2 border-transparent px-0.5 py-1 text-sm font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white'

const PIN_FRAMES = [
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-[1/1]',
  'aspect-[5/4]',
  'aspect-[3/5]',
  'aspect-[4/3]',
]

function pinFrame(id: string) {
  let n = 0
  for (const ch of id) n += ch.charCodeAt(0)
  return PIN_FRAMES[n % PIN_FRAMES.length]
}

export default function GaleriaSection() {
  const { bg, bgCard, text1, text2, border, dark } = useTheme()
  const { data, updateData, commitData } = useCustomizer()
  const { isEditor } = useEditorAuth()

  const items = data.galeria || []
  const years = (data.courseYears || []).filter(y => y.year.trim())
  const latestYear = years[0]?.year || ''
  const oldestYear = years[years.length - 1]?.year || ''

  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [savedNotice, setSavedNotice] = useState<string | null>(null)
  const [commentAuthor, setCommentAuthor] = useState('')
  const [commentRole, setCommentRole] = useState('Apoderado(a)')
  const [commentText, setCommentText] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newCategory, setNewCategory] = useState('Vida Escolar')
  const [newDesc, setNewDesc] = useState('')
  const [newImg, setNewImg] = useState('')
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  const filteredItems =
    selectedCategory === 'Todas'
      ? items
      : items.filter(item => item.category.toLowerCase() === selectedCategory.toLowerCase())

  useEffect(() => {
    if (lightboxIndex === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      const target = e.target
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      if (e.key === 'Escape') setLightboxIndex(null)
      else if (!typing && e.key === 'ArrowRight') {
        setLightboxIndex(i => (i === null ? null : (i + 1) % filteredItems.length))
      } else if (!typing && e.key === 'ArrowLeft') {
        setLightboxIndex(i =>
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, filteredItems.length])

  const triggerNotice = (msg: string) => {
    setSavedNotice(msg)
    setTimeout(() => setSavedNotice(null), 2800)
  }

  const persistIfEditor = async (
    updater: Parameters<typeof updateData>[0],
    successMsg: string,
  ) => {
    if (isEditor) {
      try {
        await commitData(updater)
        triggerNotice(successMsg)
      } catch (err) {
        triggerNotice(err instanceof Error ? err.message : 'No se pudo publicar el cambio.')
      }
    } else {
      updateData(updater)
      triggerNotice(successMsg)
    }
  }

  const startEdit = (item: GalleryItem) => {
    setEditingId(item.id)
    setEditTitle(item.title)
    setEditDesc(item.desc)
  }

  const saveEdit = (id: string) => {
    if (!editDesc.trim() && !editTitle.trim()) return
    void persistIfEditor(
      prev => ({
        ...prev,
        galeria: prev.galeria.map(item =>
          item.id === id
            ? {
                ...item,
                title: editTitle.trim() || item.title,
                desc: editDesc.trim() || item.desc,
              }
            : item,
        ),
      }),
      'Descripción publicada',
    )
    setEditingId(null)
  }

  const handleDeleteGalleryItem = (id: string) => {
    void persistIfEditor(
      prev => ({
        ...prev,
        galeria: prev.galeria.filter(item => item.id !== id),
      }),
      'Fotografía eliminada',
    )
    setLightboxIndex(null)
  }

  const handleAddComment = (itemId: string) => {
    const trimmed = commentText.trim()
    if (!trimmed) return

    const newComment = {
      id: 'com-' + Date.now(),
      author: commentAuthor.trim() || 'Miembro de la Comunidad',
      role: commentRole.trim() || 'Comunidad Escolar',
      text: trimmed,
      date: new Date().toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    }

    void persistIfEditor(
      prev => ({
        ...prev,
        galeria: prev.galeria.map(item =>
          item.id === itemId
            ? { ...item, comments: [...(item.comments || []), newComment] }
            : item,
        ),
      }),
      'Comentario publicado',
    )

    setCommentText('')
  }

  const handleDeleteComment = (itemId: string, commentId: string) => {
    void persistIfEditor(
      prev => ({
        ...prev,
        galeria: prev.galeria.map(item =>
          item.id === itemId
            ? { ...item, comments: (item.comments || []).filter(c => c.id !== commentId) }
            : item,
        ),
      }),
      'Comentario quitado',
    )
  }

  const handleUploadNewPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploadingPhoto(true)
    try {
      const res = await uploadPhotoFile(file)
      setNewImg(res.url)
      if (!newTitle.trim() && res.suggestedTitle) {
        setNewTitle(res.suggestedTitle)
      }
    } catch (err) {
      triggerNotice(err instanceof Error ? err.message : 'No se pudo subir la fotografía.')
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleCreatePhoto = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newImg.trim() || uploadingPhoto) return

    const created: GalleryItem = {
      id: 'gal-' + Date.now(),
      img: newImg.trim(),
      title: newTitle.trim() || newCategory,
      category: newCategory,
      date: new Date().toLocaleDateString('es-CL', { month: 'long', year: 'numeric' }),
      desc:
        newDesc.trim() ||
        'Fotografía registrada en la Galería Institucional del Centro Educacional Colegio London.',
      comments: [],
    }

    await persistIfEditor(
      prev => ({
        ...prev,
        galeria: [created, ...(prev.galeria || [])],
      }),
      'Fotografía publicada en la galería',
    )

    setNewTitle('')
    setNewDesc('')
    setNewImg('')
    setShowAddForm(false)
    setSelectedCategory('Todas')
    setLightboxIndex(0)
  }

  const openYearUploader = () => {
    window.dispatchEvent(
      new CustomEvent('lc:open-year-uploader', {
        detail: { year: latestYear },
      }),
    )
  }

  const jumpToYears = () => {
    document.getElementById('fotografias-cursos')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null
  const photoLabel =
    filteredItems.length === 1 ? '1 fotografía' : `${filteredItems.length} fotografías`

  return (
    <section id="galeria" className={`py-12 transition-colors duration-300 sm:py-16 ${bg}`}>
      {savedNotice && (
        <div className="fixed bottom-6 right-20 z-50 rounded-xl bg-[#0D2240] px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-amber-300/30">
          {savedNotice}
        </div>
      )}
      <div className="mx-auto max-w-7xl px-6">
        {/* Editor Quick Bar right at the top of /galeria */}
        {isEditor && (
          <div className="mb-8 flex flex-col justify-between gap-3 rounded-2xl border border-[#D4A843]/40 bg-[#0D2240] px-5 py-4 text-white shadow-md sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A843]">
                Modo Edición Activo
              </p>
              <p className="mt-0.5 text-sm text-slate-200">
                Sube fotografías por año o por curso arrastrándolas directamente; se optimizan y publican al instante.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={openYearUploader}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C41E24] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#a8181e] cursor-pointer sm:text-sm"
              >
                <ImagePlus className="h-4 w-4" />
                Subir fotos por año
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(v => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {showAddForm ? 'Cerrar formulario' : 'Agregar foto destacada'}
              </button>
            </div>
          </div>
        )}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p className={`text-sm ${text2}`} aria-live="polite">
              {photoLabel}
            </p>
            {years.length > 0 && (
              <button
                type="button"
                onClick={jumpToYears}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-3 py-1 text-xs font-semibold text-[#0D2240] shadow-2xs transition hover:border-[#D4A843] hover:text-[#1B3A6B] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#D4A843] cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#D4A843]" />
                <span>
                  Galería por año ({oldestYear}–{latestYear})
                </span>
                <ArrowDown className="h-3 w-3 opacity-70" />
              </button>
            )}
          </div>
          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
            role="group"
            aria-label="Filtrar fotografías"
          >
            {CATEGORIES.map(cat => {
              const active = selectedCategory === cat
              const count =
                cat === 'Todas'
                  ? items.length
                  : items.filter(i => i.category.toLowerCase() === cat.toLowerCase()).length
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`${active ? filterOn : filterIdle} cursor-pointer`}
                >
                  {cat}
                  <span className="ml-1.5 text-[11px] font-medium text-slate-400">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {isEditor && showAddForm && (
          <form
            onSubmit={e => void handleCreatePhoto(e)}
            className={`mb-10 rounded-2xl border p-5 sm:p-6 ${border} ${bgCard}`}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Camera className={`h-5 w-5 ${text2}`} />
                <h3 className={`font-serif-prestige text-lg font-semibold ${text1}`}>
                  Nueva fotografía destacada
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className={`p-1 ${text2} cursor-pointer`}
                aria-label="Cerrar formulario"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-5">
                <div className="flex gap-2">
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#1B3A6B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D2240]">
                    {uploadingPhoto ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    {uploadingPhoto ? 'Subiendo…' : 'Subir archivo'}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingPhoto}
                      onChange={e => void handleUploadNewPhoto(e)}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={newImg}
                    onChange={e => setNewImg(e.target.value)}
                    placeholder="https://... o sube una foto"
                    className={`w-full rounded-lg border px-3 py-2 text-xs ${border} ${
                      dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'
                    }`}
                    required
                  />
                </div>
                {newImg && (
                  <img
                    src={newImg}
                    alt="Vista previa"
                    className="h-40 w-full rounded-xl object-cover"
                  />
                )}
              </div>
              <div className="space-y-4 md:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="Título de la fotografía"
                    aria-label="Título de la fotografía"
                    className={`w-full rounded-lg border px-3 py-2.5 text-sm ${border} ${
                      dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'
                    }`}
                    required
                  />
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    aria-label="Categoría"
                    className={`w-full rounded-lg border px-3 py-2.5 text-sm ${border} ${
                      dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'
                    }`}
                  >
                    {CATEGORIES.filter(c => c !== 'Todas').map(c => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="Descripción (opcional)"
                  aria-label="Descripción"
                  className={`w-full resize-none rounded-lg border px-3 py-2.5 text-sm ${border} ${
                    dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'
                  }`}
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={uploadingPhoto || !newImg.trim()}
                    className="rounded-xl bg-[#C41E24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a8181e] disabled:opacity-50 cursor-pointer"
                  >
                    Publicar en la galería
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {filteredItems.length === 0 ? (
          <p className={`py-16 text-sm ${text2}`}>No hay fotografías en esta categoría.</p>
        ) : (
          <div className="columns-2 gap-4 md:columns-3 xl:columns-4">
            {filteredItems.map((item, idx) => (
              <div key={item.id} className="mb-1 break-inside-avoid px-1.5 pt-1.5 pb-4">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-lg ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B] dark:bg-[#132238] dark:shadow-black/40 dark:ring-white/10 cursor-pointer"
                  aria-label={`Ver ${item.title}`}
                >
                  <span
                    className={`block overflow-hidden rounded-t-2xl bg-slate-200 dark:bg-slate-800 ${pinFrame(
                      item.id,
                    )}`}
                  >
                    <img
                      src={item.img}
                      alt=""
                      className="h-full w-full rounded-t-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="block px-3.5 pb-4 pt-3">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {item.category}
                    </span>
                    <span
                      className={`mt-1 block font-serif-prestige text-[15px] font-semibold leading-snug sm:text-lg ${text1}`}
                    >
                      {item.title}
                    </span>
                    <span className={`mt-1 block text-sm ${text2}`}>{item.date}</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <CourseYearsSection />

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A192F]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lc-lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-[#0D1B2A] text-white shadow-2xl ring-1 ring-white/10 lg:grid-cols-5"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative flex min-h-60 items-center justify-center bg-black/95 p-2 lg:col-span-3 lg:min-h-[74vh]">
              <img
                src={activeLightboxItem.img}
                alt={activeLightboxItem.title}
                className="max-h-72 w-auto max-w-full object-contain lg:max-h-[78vh]"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                  )
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white cursor-pointer"
                aria-label="Fotografía anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white cursor-pointer"
                aria-label="Fotografía siguiente"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[42vh] flex-col overflow-y-auto p-5 lg:col-span-2 lg:max-h-[78vh]">
              <div className="mb-4 flex items-start justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A843]">
                  {activeLightboxItem.category} · {activeLightboxItem.date}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="shrink-0 text-sm text-slate-300 hover:text-white cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
              <h2
                id="lc-lightbox-title"
                className="font-serif-prestige text-2xl font-semibold leading-snug"
              >
                {activeLightboxItem.title}
              </h2>

              {editingId === activeLightboxItem.id ? (
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    aria-label="Título de la foto"
                    className="w-full rounded border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
                  />
                  <textarea
                    rows={3}
                    value={editDesc}
                    onChange={e => setEditDesc(e.target.value)}
                    aria-label="Descripción de la fotografía"
                    className="w-full resize-none rounded border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
                  />
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="text-sm text-slate-300 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(activeLightboxItem.id)}
                      className="inline-flex items-center gap-1 rounded bg-white px-3 py-1.5 text-sm font-semibold text-[#0D2240] cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Guardar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeLightboxItem.desc}
                </p>
              )}

              <div className="mb-2 mt-6 flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Comentarios
                </h3>
                {isEditor && editingId !== activeLightboxItem.id && (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startEdit(activeLightboxItem)}
                      className="text-xs text-slate-400 hover:text-white cursor-pointer"
                    >
                      Editar texto
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGalleryItem(activeLightboxItem.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-300 hover:text-red-200 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      Eliminar foto
                    </button>
                  </div>
                )}
              </div>

              <div className="mb-4 space-y-0">
                {(activeLightboxItem.comments || []).length === 0 && (
                  <p className="py-3 text-sm text-slate-400">Todavía no hay comentarios.</p>
                )}
                {(activeLightboxItem.comments || []).map(c => (
                  <div key={c.id} className="border-b border-white/10 py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold">
                        {c.author}
                        <span className="ml-2 text-xs font-normal text-slate-400">{c.role}</span>
                      </p>
                      {isEditor && (
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(activeLightboxItem.id, c.id)}
                          className="text-[11px] text-slate-500 hover:text-white cursor-pointer"
                        >
                          Quitar
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{c.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={commentAuthor}
                    onChange={e => setCommentAuthor(e.target.value)}
                    placeholder="Tu nombre"
                    aria-label="Tu nombre"
                    className="rounded border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400"
                  />
                  <select
                    value={commentRole}
                    onChange={e => setCommentRole(e.target.value)}
                    aria-label="Rol"
                    className="rounded border border-white/15 bg-[#0A192F] px-3 py-2 text-sm text-white"
                  >
                    <option value="Apoderado(a)">Apoderado(a)</option>
                    <option value="Estudiante">Estudiante</option>
                    <option value="Docente / Equipo">Docente / Equipo</option>
                    <option value="Exalumno(a)">Exalumno(a)</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddComment(activeLightboxItem.id)
                      }
                    }}
                    placeholder="Escribe un comentario"
                    aria-label="Comentario"
                    className="min-w-0 flex-1 rounded border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddComment(activeLightboxItem.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded bg-[#C41E24] px-3 py-2 text-sm font-semibold text-white cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Publicar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
