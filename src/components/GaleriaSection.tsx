import { useEffect, useRef, useState } from 'react'
import { Camera, Check, ChevronLeft, ChevronRight, Plus, Send, Upload, X } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer, type GalleryItem } from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'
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

export default function GaleriaSection() {
  const { bg, bgCard, text1, text2, border, dark } = useTheme()
  const { data, updateData } = useCustomizer()
  const { isEditor } = useEditorAuth()

  const items = data.galeria || []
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
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length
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
    setTimeout(() => setSavedNotice(null), 2600)
  }

  const startEdit = (item: GalleryItem) => {
    setEditingId(item.id)
    setEditTitle(item.title)
    setEditDesc(item.desc)
  }

  const saveEdit = (id: string) => {
    if (!editDesc.trim() && !editTitle.trim()) return
    updateData(prev => ({
      ...prev,
      galeria: prev.galeria.map(item =>
        item.id === id
          ? {
              ...item,
              title: editTitle.trim() || item.title,
              desc: editDesc.trim() || item.desc,
            }
          : item
      ),
    }))
    setEditingId(null)
    triggerNotice('Descripción actualizada')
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

    updateData(prev => ({
      ...prev,
      galeria: prev.galeria.map(item =>
        item.id === itemId
          ? { ...item, comments: [...(item.comments || []), newComment] }
          : item
      ),
    }))

    setCommentText('')
    triggerNotice('Comentario publicado')
  }

  const handleDeleteComment = (itemId: string, commentId: string) => {
    updateData(prev => ({
      ...prev,
      galeria: prev.galeria.map(item =>
        item.id === itemId
          ? { ...item, comments: (item.comments || []).filter(c => c.id !== commentId) }
          : item
      ),
    }))
  }

  const handleUploadNewPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setNewImg(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newImg.trim()) return

    const created: GalleryItem = {
      id: 'gal-' + Date.now(),
      img: newImg.trim(),
      title: newTitle.trim(),
      category: newCategory,
      date: new Date().toLocaleDateString('es-CL', { month: 'long', year: 'numeric' }),
      desc:
        newDesc.trim() ||
        'Fotografía registrada en la Galería Institucional del Centro Educacional Colegio London.',
      comments: [],
    }

    updateData(prev => ({
      ...prev,
      galeria: [created, ...(prev.galeria || [])],
    }))

    setNewTitle('')
    setNewDesc('')
    setNewImg('')
    setShowAddForm(false)
    setSelectedCategory('Todas')
    setLightboxIndex(0)
  }

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null
  const photoLabel =
    filteredItems.length === 1 ? '1 fotografía' : `${filteredItems.length} fotografías`

  return (
    <section id="galeria" className={`py-12 transition-colors duration-300 sm:py-16 ${bg}`}>
      {savedNotice && (
        <div className="fixed bottom-6 right-20 z-50 rounded-md bg-[#0D2240] px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {savedNotice}
        </div>
      )}
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className={`text-sm ${text2}`} aria-live="polite">
            {photoLabel}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2" role="group" aria-label="Filtrar fotografías">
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
                  className={active ? filterOn : filterIdle}
                >
                  {cat}
                  <span className="ml-1.5 text-[11px] font-medium text-slate-400">{count}</span>
                </button>
              )
            })}
            {isEditor && (
              <button
                type="button"
                onClick={() => setShowAddForm(v => !v)}
                className="inline-flex items-center gap-1.5 px-0.5 py-1 text-sm font-semibold text-[#1B3A6B] hover:underline dark:text-slate-200"
              >
                <Plus className="h-3.5 w-3.5" />
                {showAddForm ? 'Cerrar' : 'Agregar fotografía'}
              </button>
            )}
          </div>
        </div>

        {isEditor && showAddForm && (
          <form
            onSubmit={handleCreatePhoto}
            className={`mb-10 border p-5 sm:p-6 ${border} ${bgCard}`}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Camera className={`h-5 w-5 ${text2}`} />
                <h3 className={`font-serif-prestige text-lg font-semibold ${text1}`}>Nueva fotografía</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className={`p-1 ${text2}`}
                aria-label="Cerrar formulario"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-5">
                <div className="flex gap-2">
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 bg-[#1B3A6B] px-4 py-2.5 text-xs font-semibold text-white">
                    <Upload className="h-4 w-4" />
                    Subir archivo
                    <input type="file" accept="image/*" onChange={handleUploadNewPhoto} className="hidden" />
                  </label>
                  <input
                    type="text"
                    value={newImg}
                    onChange={e => setNewImg(e.target.value)}
                    placeholder="https://... o sube una foto"
                    className={`w-full border px-3 py-2 text-xs ${border} ${dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'}`}
                    required
                  />
                </div>
                {newImg && (
                  <img src={newImg} alt="Vista previa" className="h-40 w-full object-cover" />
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
                    className={`w-full border px-3 py-2.5 text-sm ${border} ${dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'}`}
                    required
                  />
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    aria-label="Categoría"
                    className={`w-full border px-3 py-2.5 text-sm ${border} ${dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'}`}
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
                  placeholder="Descripción"
                  aria-label="Descripción"
                  className={`w-full resize-none border px-3 py-2.5 text-sm ${border} ${dark ? 'bg-[#0A192F] text-white' : 'bg-white text-slate-800'}`}
                  required
                />
                <div className="flex justify-end">
                  <button type="submit" className="bg-[#C41E24] px-5 py-2.5 text-sm font-semibold text-white">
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
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B]"
                aria-label={`Ver ${item.title}`}
              >
                <span className="block aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={item.img}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </span>
                <span className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {item.category}
                </span>
                <span className={`mt-1 block font-serif-prestige text-lg font-semibold leading-snug ${text1}`}>
                  {item.title}
                </span>
                <span className={`mt-1 block text-sm ${text2}`}>{item.date}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <CourseYearsSection />

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A192F]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lc-lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden bg-[#0D1B2A] text-white lg:grid-cols-5"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative min-h-56 bg-black lg:col-span-3">
              <img
                src={activeLightboxItem.img}
                alt={activeLightboxItem.title}
                className="h-64 w-full object-cover lg:absolute lg:inset-0 lg:h-full"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
                aria-label="Fotografía anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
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
                  className="shrink-0 text-sm text-slate-300 hover:text-white"
                >
                  Cerrar
                </button>
              </div>
              <h2 id="lc-lightbox-title" className="font-serif-prestige text-2xl font-semibold leading-snug">
                {activeLightboxItem.title}
              </h2>

              {editingId === activeLightboxItem.id ? (
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    aria-label="Título de la foto"
                    className="w-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
                  />
                  <textarea
                    rows={3}
                    value={editDesc}
                    onChange={e => setEditDesc(e.target.value)}
                    aria-label="Descripción de la fotografía"
                    className="w-full resize-none border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
                  />
                  <div className="flex justify-end gap-3">
                    <button type="button" onClick={() => setEditingId(null)} className="text-sm text-slate-300">
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(activeLightboxItem.id)}
                      className="inline-flex items-center gap-1 bg-white px-3 py-1.5 text-sm font-semibold text-[#0D2240]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Guardar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeLightboxItem.desc}</p>
              )}

              <div className="mb-2 mt-6 flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Comentarios
                </h3>
                {isEditor && editingId !== activeLightboxItem.id && (
                  <button
                    type="button"
                    onClick={() => startEdit(activeLightboxItem)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Editar texto
                  </button>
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
                          className="text-[11px] text-slate-500 hover:text-white"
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
                    className="border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400"
                  />
                  <select
                    value={commentRole}
                    onChange={e => setCommentRole(e.target.value)}
                    aria-label="Rol"
                    className="border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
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
                    className="min-w-0 flex-1 border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddComment(activeLightboxItem.id)}
                    className="inline-flex shrink-0 items-center gap-1 bg-[#C41E24] px-3 py-2 text-sm font-semibold text-white"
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
