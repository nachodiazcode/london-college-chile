import { useState, useEffect } from 'react'
import {
  Camera,
  MessageSquarePlus,
  Edit3,
  Check,
  X,
  Plus,
  Upload,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
  Send,
  Trash2,
} from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer, type GalleryItem } from '../hooks/useCustomizer'
import CourseYearsSection from './CourseYearsSection'

const CATEGORIES = [
  'Todas',
  'Vida Escolar',
  'Modalidades TP',
  'Infraestructura',
  'Deporte & Cultura',
]

export default function GaleriaSection() {
  const { bg, bgCard, text1, text2, border, dark, wireframe } = useTheme()
  const { data, updateData } = useCustomizer()

  const items = data.galeria || []
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [savedNotice, setSavedNotice] = useState<string | null>(null)

  // Inline comment box state per card
  const [openCommentCardId, setOpenCommentCardId] = useState<string | null>(items[0]?.id || null)
  const [commentAuthor, setCommentAuthor] = useState('')
  const [commentRole, setCommentRole] = useState('Apoderado(a)')
  const [commentText, setCommentText] = useState('')

  // Lightbox modal state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Add new photo modal/drawer state
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newCategory, setNewCategory] = useState('Vida Escolar')
  const [newDesc, setNewDesc] = useState('')
  const [newImg, setNewImg] = useState('')

  const filteredItems =
    selectedCategory === 'Todas'
      ? items
      : items.filter(item => item.category.toLowerCase() === selectedCategory.toLowerCase())

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      else if (e.key === 'ArrowRight') {
        setLightboxIndex(i => (i === null ? null : (i + 1) % filteredItems.length))
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex(i =>
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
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
    triggerNotice('✓ Descripción actualizada correctamente')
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
          ? {
              ...item,
              comments: [...(item.comments || []), newComment],
            }
          : item
      ),
    }))

    setCommentText('')
    triggerNotice('✓ Comentario publicado en la descripción')
  }

  const handleDeleteComment = (itemId: string, commentId: string) => {
    updateData(prev => ({
      ...prev,
      galeria: prev.galeria.map(item =>
        item.id === itemId
          ? {
              ...item,
              comments: (item.comments || []).filter(c => c.id !== commentId),
            }
          : item
      ),
    }))
  }

  const handleUploadNewPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewImg(reader.result)
      }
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
    setOpenCommentCardId(created.id)
  }

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null

  return (
    <section id="galeria" className={`py-16 md:py-24 transition-colors duration-300 ${bg}`}>
      {savedNotice && (
        <div className="fixed bottom-6 right-20 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/20 text-xs font-bold flex items-center gap-2 animate-bounce">
          <span>{savedNotice}</span>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-[#C41E24]" />
              <p
                className={`text-xs sm:text-sm font-bold tracking-[0.22em] uppercase ${
                  wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'
                }`}
              >
                {data.galeriaKicker}
              </p>
            </div>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold ${text1}`}>
              {data.galeriaHeading}
            </h2>
            <p className={`mt-3 text-sm sm:text-base max-w-2xl font-light leading-relaxed ${text2}`}>
              {data.galeriaSubheading}
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(v => !v)}
            className="self-start lg:self-auto inline-flex items-center gap-2.5 bg-gradient-to-r from-[#C41E24] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold shadow-lg shadow-red-900/20 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Cerrar Formulario' : 'Subir / Agregar Fotografía'}</span>
          </button>
        </div>

        {/* Add New Photo Drawer */}
        {showAddForm && (
          <form
            onSubmit={handleCreatePhoto}
            className={`mb-12 rounded-[28px] p-6 sm:p-8 border-2 border-amber-400/40 shadow-2xl transition-all ${bgCard}`}
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1B3A6B] text-amber-300 flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-serif-prestige font-bold text-lg ${text1}`}>
                    Agregar Nueva Fotografía con Descripción
                  </h3>
                  <p className={`text-xs ${text2}`}>
                    Sube una imagen desde tu dispositivo o pega una URL, y redacta su descripción institucional.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-4">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${text1}`}>
                    Fotografía (Subir archivo o URL)
                  </label>
                  <div className="flex gap-2">
                    <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B3A6B] hover:bg-[#142e54] text-white text-xs font-bold cursor-pointer shrink-0 transition-colors">
                      <Upload className="w-4 h-4" />
                      <span>Subir Archivo</span>
                      <input type="file" accept="image/*" onChange={handleUploadNewPhoto} className="hidden" />
                    </label>
                    <input
                      type="text"
                      value={newImg}
                      onChange={e => setNewImg(e.target.value)}
                      placeholder="https://... o sube una foto"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0A192F] text-xs text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                {newImg && (
                  <div className="p-2 rounded-2xl border border-amber-400/30 bg-slate-100 dark:bg-white/5">
                    <img
                      src={newImg}
                      alt="Vista previa"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${text1}`}>
                      Título de la Fotografía
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      placeholder="Ej: Olimpiadas Deportivas 2026"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0A192F] text-sm text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${text1}`}>
                      Categoría
                    </label>
                    <select
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0A192F] text-sm text-slate-800 dark:text-white"
                    >
                      {CATEGORIES.filter(c => c !== 'Todas').map(c => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${text1}`}>
                    Descripción / Comentario Principal de la Imagen
                  </label>
                  <textarea
                    rows={3}
                    value={newDesc}
                    onChange={e => setNewDesc(e.target.value)}
                    placeholder="Escribe una descripción detallada sobre esta actividad, curso o espacio del colegio..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0A192F] text-sm text-slate-800 dark:text-white resize-none"
                    required
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#C41E24] hover:bg-[#a81920] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer"
                  >
                    Publicar en la Galería
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Category Filter Pills & Custom Thumbnail Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map(cat => {
              const active = selectedCategory === cat
              const count =
                cat === 'Todas'
                  ? items.length
                  : items.filter(i => i.category.toLowerCase() === cat.toLowerCase()).length
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#0D2240] dark:bg-amber-400 text-white dark:text-slate-950 shadow-md scale-[1.02]'
                      : `${bgCard} ${text2} border ${border} hover:border-[#C41E24]/50`
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-amber-400 text-slate-950 dark:bg-slate-950 dark:text-amber-300'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Interactive Mini Rounded Thumbnail Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className={`text-[11px] font-semibold mr-1 shrink-0 ${text2}`}>Vista rápida:</span>
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                title={item.title}
                className="group relative w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-[#C41E24] via-amber-400 to-[#1B3A6B] shadow-sm hover:scale-110 transition-all shrink-0 cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid of Custom Rounded-Border Thumbnail Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => {
            const isEditing = editingId === item.id
            const isCommentOpen = openCommentCardId === item.id
            const comments = item.comments || []

            return (
              <article
                key={item.id}
                className={`group rounded-[32px] p-3.5 border transition-all duration-300 hover:shadow-2xl flex flex-col justify-between ${border} ${bgCard} ${
                  dark
                    ? 'hover:border-amber-400/40 shadow-lg shadow-black/20'
                    : 'hover:border-[#1B3A6B]/30 shadow-md shadow-slate-200/70'
                }`}
              >
                <div>
                  {/* Custom Rounded Thumbnail Frame */}
                  <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] ring-1 ring-black/5 dark:ring-white/10 shadow-inner bg-slate-900">
                    <img
                      src={item.img}
                      alt={item.title}
                      onClick={() => setLightboxIndex(idx)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                      loading="lazy"
                    />
                    <div
                      onClick={() => setLightboxIndex(idx)}
                      className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-[#0A192F]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity cursor-pointer"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 bg-[#0D2240]/85 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                        <Sparkles className="w-3 h-3" />
                        <span>{item.category}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 bg-black/55 backdrop-blur-md border border-white/15 text-white/90 text-[11px] font-medium px-2.5 py-1 rounded-full">
                        <Calendar className="w-3 h-3 text-amber-400" />
                        <span>{item.date}</span>
                      </span>
                    </div>

                    {/* Expand Lightbox Button */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label="Ver imagen completa"
                      className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-2xl bg-white/15 hover:bg-[#C41E24] backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Bottom Title Overlay inside Thumbnail */}
                    <div className="absolute bottom-3.5 left-4 right-16 pointer-events-none">
                      <h3 className="font-serif-prestige text-lg sm:text-xl font-bold text-white leading-snug drop-shadow-md">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description & Edit Area */}
                  <div className="px-3 pt-5 pb-3">
                    {isEditing ? (
                      <div className="space-y-3 bg-slate-50 dark:bg-white/5 p-3.5 rounded-2xl border border-amber-400/40">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C41E24] mb-1">
                            Título de la Foto
                          </label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0A192F] text-xs font-bold text-slate-800 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C41E24] mb-1">
                            Descripción de la Fotografía
                          </label>
                          <textarea
                            rows={3}
                            value={editDesc}
                            onChange={e => setEditDesc(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0A192F] text-xs text-slate-700 dark:text-slate-200 resize-none"
                          />
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-200/60 cursor-pointer"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEdit(item.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Guardar Descripción</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className={`text-xs sm:text-sm leading-relaxed ${text2}`}>{item.desc}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Bar + Interactive Comment/Description Drawer */}
                <div className="px-3 pb-2 pt-2">
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setOpenCommentCardId(isCommentOpen ? null : item.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        isCommentOpen
                          ? 'bg-[#1B3A6B] text-white dark:bg-amber-400 dark:text-slate-950'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-[#1B3A6B]/10'
                      }`}
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5" />
                      <span>Comentar descripción ({comments.length})</span>
                    </button>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#C41E24] dark:hover:text-amber-300 transition-colors cursor-pointer px-2 py-1.5 rounded-lg"
                        title="Editar la descripción principal de esta imagen"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Editar texto</span>
                      </button>
                    )}
                  </div>

                  {/* Expandable Comment & Description Box */}
                  {isCommentOpen && (
                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/10 space-y-3 animate-fadeIn">
                      {/* Existing Comments */}
                      {comments.length > 0 ? (
                        <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                          {comments.map(c => (
                            <div
                              key={c.id}
                              className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 text-xs relative group/com"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <div className="flex items-center gap-1.5">
                                  <span className={`font-bold ${text1}`}>{c.author}</span>
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B3A6B]/10 dark:bg-amber-400/15 text-[#1B3A6B] dark:text-amber-300 font-semibold">
                                    {c.role}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[10px] text-slate-400">{c.date}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComment(item.id, c.id)}
                                    title="Eliminar comentario"
                                    className="opacity-0 group-hover/com:opacity-100 text-slate-400 hover:text-red-500 transition-opacity cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                              <p className={`text-xs leading-relaxed ${text2}`}>{c.text}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs italic text-slate-400 py-1">
                          Sé el primero en comentar una descripción o recuerdo de esta fotografía.
                        </p>
                      )}

                      {/* Add New Comment / Description Input */}
                      <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-[#0A192F]/80 border border-slate-200 dark:border-white/10 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={commentAuthor}
                            onChange={e => setCommentAuthor(e.target.value)}
                            placeholder="Tu nombre (opcional)"
                            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] text-[11px] text-slate-800 dark:text-white"
                          />
                          <select
                            value={commentRole}
                            onChange={e => setCommentRole(e.target.value)}
                            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] text-[11px] text-slate-800 dark:text-white"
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
                                handleAddComment(item.id)
                              }
                            }}
                            placeholder="Escribe un comentario o descripción para esta foto..."
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] text-xs text-slate-800 dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddComment(item.id)}
                            className="px-3.5 py-2 rounded-xl bg-[#C41E24] hover:bg-[#a81920] text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer shadow-sm"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Comentar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <CourseYearsSection />

      {/* Fullscreen Lightbox Modal with Custom Rounded Thumbnails & Commenting */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6">
          <div className="relative w-full max-w-5xl bg-[#0D1B2A] border border-amber-400/30 rounded-[32px] overflow-hidden shadow-2xl grid lg:grid-cols-12 max-h-[90vh]">
            {/* Image Column */}
            <div className="lg:col-span-7 relative bg-black flex flex-col justify-between p-4 sm:p-6">
              <div className="relative flex-1 flex items-center justify-center overflow-hidden rounded-2xl">
                <img
                  src={activeLightboxItem.img}
                  alt={activeLightboxItem.title}
                  className="max-h-[55vh] w-full object-cover rounded-2xl shadow-2xl border border-white/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#C41E24] text-white flex items-center justify-center border border-white/20 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#C41E24] text-white flex items-center justify-center border border-white/20 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Rounded Thumbnail Carousel inside Lightbox */}
              <div className="mt-4 flex items-center justify-center gap-2.5 overflow-x-auto py-1">
                {filteredItems.map((thumb, tIdx) => (
                  <button
                    key={thumb.id}
                    onClick={() => setLightboxIndex(tIdx)}
                    className={`w-14 h-14 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      tIdx === lightboxIndex
                        ? 'border-amber-400 scale-110 shadow-lg'
                        : 'border-white/20 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img src={thumb.img} alt={thumb.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details & Comments Column */}
            <div className="lg:col-span-5 p-6 flex flex-col justify-between overflow-y-auto max-h-[85vh] text-white">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
                    {activeLightboxItem.category} · {activeLightboxItem.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-serif-prestige text-2xl font-bold mb-3">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 pb-5 border-b border-white/10">
                  {activeLightboxItem.desc}
                </p>

                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                  Comentarios y Descripciones de la Comunidad ({(activeLightboxItem.comments || []).length})
                </h4>

                <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1 mb-4">
                  {(activeLightboxItem.comments || []).map(c => (
                    <div
                      key={c.id}
                      className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-white">
                          {c.author}{' '}
                          <span className="text-amber-300 font-normal">· {c.role}</span>
                        </span>
                        <span className="text-[10px] text-slate-400">{c.date}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Comment in Lightbox */}
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={commentAuthor}
                    onChange={e => setCommentAuthor(e.target.value)}
                    placeholder="Tu nombre"
                    className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400"
                  />
                  <input
                    type="text"
                    value={commentRole}
                    onChange={e => setCommentRole(e.target.value)}
                    placeholder="Rol (Ej: Apoderado)"
                    className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400"
                  />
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
                    placeholder="Comentar una descripción sobre esta imagen..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddComment(activeLightboxItem.id)}
                    className="px-4 py-2.5 rounded-xl bg-[#C41E24] hover:bg-[#a81920] text-white text-xs font-bold cursor-pointer shrink-0"
                  >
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
