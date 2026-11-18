import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import {
  DEFAULT_COURSE_ROWS,
  useCustomizer,
  type CoursePhoto,
  type CourseYear,
  type YearPhoto,
} from '../hooks/useCustomizer'
import { useEditorAuth } from '../editorAuth'
import {
  revokeBatchPreviews,
  uploadPhotoBatch,
  type BatchUploadItem,
} from '../lib/photoUpload'

const yearIdle =
  'border-b-2 border-transparent px-1 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white'
const yearOn =
  'border-b-2 border-[#D4A843] px-1 py-1.5 text-sm font-semibold text-[#0D2240] dark:text-white'

const GROUP_ORDER = [
  'Pre Básica',
  'Enseñanza Básica',
  'Media Técnico-Profesional',
  'Jornada vespertina',
  '',
]

function courseGroup(name: string) {
  const n = name.toLowerCase()
  if (n.startsWith('vespertino')) return 'Jornada vespertina'
  if (
    /\bnt\s*[12]\b/.test(n) ||
    n.includes('kínder') ||
    n.includes('kinder') ||
    n.includes('pre básica') ||
    n.includes('prek')
  ) {
    return 'Pre Básica'
  }
  if (n.includes('básico') || n.includes('basico')) return 'Enseñanza Básica'
  if (n.includes('medio')) return 'Media Técnico-Profesional'
  return ''
}

function groupCourses(courses: CoursePhoto[]) {
  const buckets = new Map<string, CoursePhoto[]>()
  for (const label of GROUP_ORDER) buckets.set(label, [])
  for (const course of courses) {
    const label = courseGroup(course.name)
    const list = buckets.get(label) ?? []
    list.push(course)
    buckets.set(label, list)
  }
  return [...buckets.entries()]
    .filter(([, list]) => list.length > 0)
    .map(([label, list]) => ({ label, courses: list }))
}

export interface DisplayYearPhoto extends YearPhoto {
  synthetic?: boolean
  tutor?: string
}

function collectYearPhotos(yearItem: CourseYear | undefined): DisplayYearPhoto[] {
  if (!yearItem) return []
  const tutorByCourse = new Map<string, string>()
  for (const c of yearItem.courses) {
    if (c.name.trim()) tutorByCourse.set(c.name.trim().toLowerCase(), c.tutor.trim())
  }

  const seenUrlsByCourse = new Set<string>()
  const list: DisplayYearPhoto[] = []

  for (const ph of yearItem.photos || []) {
    const img = ph.img.trim()
    if (!img) continue
    const courseName = ph.course.trim()
    seenUrlsByCourse.add(`${courseName.toLowerCase()}::${img}`)
    list.push({
      ...ph,
      img,
      course: courseName,
      tutor: courseName ? tutorByCourse.get(courseName.toLowerCase()) || '' : '',
    })
  }

  // Include any course.img set directly via Customizer if not already in year.photos
  for (const c of yearItem.courses || []) {
    const img = (c.img || '').trim()
    const courseName = c.name.trim()
    if (!img || !courseName) continue
    const key = `${courseName.toLowerCase()}::${img}`
    if (seenUrlsByCourse.has(key)) continue
    seenUrlsByCourse.add(key)
    list.push({
      id: `course-cover-${yearItem.year}-${courseName}`,
      img,
      title: courseName,
      caption: '',
      course: courseName,
      date: yearItem.year,
      synthetic: true,
      tutor: c.tutor.trim(),
    })
  }

  return list
}

function syncCoursesWithPhotos(courses: CoursePhoto[], photos: YearPhoto[]): CoursePhoto[] {
  return courses.map(course => {
    const key = course.name.trim().toLowerCase()
    if (!key) return course
    const matching = photos.filter(p => p.course.trim().toLowerCase() === key && p.img.trim())
    if (matching.length > 0) {
      return { ...course, img: matching[0].img.trim() }
    }
    return course
  })
}

function suggestNextYear(years: CourseYear[]): string {
  const nums = years
    .map(y => Number.parseInt(y.year.trim(), 10))
    .filter(n => Number.isFinite(n) && n >= 1990 && n <= 2100)
  if (nums.length === 0) return String(new Date().getFullYear())
  return String(Math.max(...nums) + 1)
}

export default function CourseYearsSection() {
  const { data, commitData, isSaving } = useCustomizer()
  const { isEditor } = useEditorAuth()

  const years = useMemo(
    () => data.courseYears.filter(item => item.year.trim()),
    [data.courseYears],
  )
  const [selectedYearKey, setSelectedYearKey] = useState<string>('')
  const [openYearsBar, setOpenYearsBar] = useState(true)
  const [courseFilter, setCourseFilter] = useState<string>('__ALL__')

  // Uploader & Editor state
  const [uploaderOpen, setUploaderOpen] = useState(false)
  const [targetCourse, setTargetCourse] = useState<string>('')
  const [batchLabel, setBatchLabel] = useState<string>('')
  const [dragOverZone, setDragOverZone] = useState(false)
  const [dragOverCourse, setDragOverCourse] = useState<string | null>(null)
  const [uploadingCourseName, setUploadingCourseName] = useState<string | null>(null)
  const [batchItems, setBatchItems] = useState<BatchUploadItem[]>([])
  const [isUploadingBatch, setIsUploadingBatch] = useState(false)
  const [toast, setToast] = useState<{ text: string; tone?: 'ok' | 'err' } | null>(null)

  // New Year creation popover state
  const [addingYear, setAddingYear] = useState(false)
  const [newYearValue, setNewYearValue] = useState('')
  const [newYearWithCourses, setNewYearWithCourses] = useState(true)

  // Lightbox & Photo Edit state
  const [lightboxPhotos, setLightboxPhotos] = useState<DisplayYearPhoto[] | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number>(0)
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editCaption, setEditCaption] = useState('')
  const [editCourse, setEditCourse] = useState('')

  const fileInputRef = useRef<HTMLInputElement>(null)
  const courseFileInputRef = useRef<HTMLInputElement>(null)
  const pendingCourseUploadRef = useRef<string>('')
  const lightboxCloseRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const active = useMemo(() => {
    if (years.length === 0) return undefined
    return years.find(y => y.year === selectedYearKey) ?? years[0]
  }, [years, selectedYearKey])

  const activeYearValue = active?.year ?? ''
  const courses = useMemo(
    () => active?.courses.filter(course => course.name.trim()) ?? [],
    [active],
  )
  const groups = useMemo(() => groupCourses(courses), [courses])
  const allYearPhotos = useMemo(() => collectYearPhotos(active), [active])

  const photosByCourseCount = useMemo(() => {
    const counts = new Map<string, number>()
    let generalCount = 0
    for (const ph of allYearPhotos) {
      const c = ph.course.trim()
      if (!c) generalCount += 1
      else counts.set(c, (counts.get(c) ?? 0) + 1)
    }
    return { counts, generalCount }
  }, [allYearPhotos])

  const visiblePhotos = useMemo(() => {
    if (courseFilter === '__ALL__') return allYearPhotos
    if (courseFilter === '__GENERAL__') return allYearPhotos.filter(p => !p.course.trim())
    return allYearPhotos.filter(
      p => p.course.trim().toLowerCase() === courseFilter.toLowerCase(),
    )
  }, [allYearPhotos, courseFilter])

  const showToast = useCallback((text: string, tone: 'ok' | 'err' = 'ok') => {
    setToast({ text, tone })
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const selectYear = useCallback((yearKey: string) => {
    setSelectedYearKey(yearKey)
    setCourseFilter('__ALL__')
    setEditingPhotoId(null)
  }, [])

  // Listen for external "Subir fotos por año" triggers (top gallery bar / Customizer)
  useEffect(() => {
    const onOpenUploader = (event: Event) => {
      const detail = (event as CustomEvent<{ year?: string; course?: string }>).detail
      if (detail?.year) selectYear(detail.year)
      if (typeof detail?.course === 'string') setTargetCourse(detail.course)
      setUploaderOpen(true)
      const section = document.getElementById('fotografias-cursos')
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    window.addEventListener('lc:open-year-uploader', onOpenUploader)
    return () => window.removeEventListener('lc:open-year-uploader', onOpenUploader)
  }, [selectYear])

  const mutateYear = useCallback(
    async (
      yearStr: string,
      updater: (yearObj: CourseYear) => CourseYear,
      successMsg?: string,
    ) => {
      try {
        await commitData(prev => ({
          ...prev,
          courseYears: prev.courseYears.map(item =>
            item.year.trim() === yearStr.trim() ? updater(item) : item,
          ),
        }))
        if (successMsg) showToast(successMsg, 'ok')
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : 'No se pudieron guardar los cambios.',
          'err',
        )
      }
    },
    [commitData, showToast],
  )

  const handleFilesUpload = useCallback(
    async (fileList: FileList | File[], destinationCourse: string, customBatchTitle = '') => {
      if (!activeYearValue) return
      const files = Array.from(fileList).filter(
        f => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|avif|heic|heif)$/i.test(f.name),
      )
      if (files.length === 0) {
        showToast('Selecciona archivos de imagen compatibles (JPG, PNG, WebP o GIF).', 'err')
        return
      }

      setIsUploadingBatch(true)
      if (destinationCourse) setUploadingCourseName(destinationCourse)

      let previousPreviewItems: BatchUploadItem[] = []
      try {
        const results = await uploadPhotoBatch(files, {
          concurrency: 3,
          onUpdate: updated => {
            previousPreviewItems = updated
            setBatchItems(updated)
          },
        })

        const uploaded = results.filter(r => r.stage === 'done' && r.url)
        const failed = results.filter(r => r.stage === 'error')

        if (uploaded.length > 0) {
          const cleanBatchTitle = customBatchTitle.trim()
          const nowLabel = new Date().toLocaleDateString('es-CL', {
            month: 'long',
            year: 'numeric',
          })

          const newYearPhotos: YearPhoto[] = uploaded.map((item, idx) => ({
            id: `yp-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
            img: item.url!,
            title:
              cleanBatchTitle ||
              item.suggestedTitle ||
              (destinationCourse ? destinationCourse : ''),
            caption: '',
            course: destinationCourse,
            date: nowLabel,
          }))

          await commitData(prev => ({
            ...prev,
            courseYears: prev.courseYears.map(y => {
              if (y.year.trim() !== activeYearValue.trim()) return y
              const mergedPhotos = [...newYearPhotos, ...(y.photos || [])]
              const updatedCourses = destinationCourse
                ? y.courses.map(c =>
                    c.name.trim().toLowerCase() === destinationCourse.trim().toLowerCase()
                      ? { ...c, img: c.img.trim() || newYearPhotos[0].img }
                      : c,
                  )
                : y.courses
              return {
                ...y,
                photos: mergedPhotos,
                courses: syncCoursesWithPhotos(updatedCourses, mergedPhotos),
              }
            }),
          }))

          if (destinationCourse) {
            setCourseFilter(destinationCourse)
          } else {
            setCourseFilter('__ALL__')
          }
          if (cleanBatchTitle) setBatchLabel('')

          const countWord =
            uploaded.length === 1
              ? '1 fotografía publicada'
              : `${uploaded.length} fotografías publicadas`
          const whereWord = destinationCourse
            ? `en ${destinationCourse} (${activeYearValue})`
            : `en el año ${activeYearValue}`
          showToast(
            failed.length > 0
              ? `${countWord} ${whereWord}. ${failed.length} no se pudieron subir.`
              : `¡Listo! ${countWord} ${whereWord}.`,
            failed.length > 0 ? 'err' : 'ok',
          )
        } else if (failed.length > 0) {
          showToast(failed[0].error || 'No se pudieron subir las fotografías.', 'err')
        }
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : 'Ocurrió un error al publicar las fotografías.',
          'err',
        )
      } finally {
        setIsUploadingBatch(false)
        setUploadingCourseName(null)
        window.setTimeout(() => {
          revokeBatchPreviews(previousPreviewItems)
          setBatchItems(curr => (curr.every(i => i.stage === 'done') ? [] : curr))
        }, 1800)
      }
    },
    [activeYearValue, commitData, showToast],
  )

  // Support Ctrl+V / Cmd+V image paste when uploader studio is open
  useEffect(() => {
    if (!isEditor || !uploaderOpen || !activeYearValue) return
    const onPaste = (e: ClipboardEvent) => {
      const target = e.target
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return
      }
      const files = Array.from(e.clipboardData?.files ?? []).filter(f =>
        f.type.startsWith('image/'),
      )
      if (files.length > 0) {
        e.preventDefault()
        void handleFilesUpload(files, targetCourse, batchLabel)
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [isEditor, uploaderOpen, activeYearValue, targetCourse, batchLabel, handleFilesUpload])

  const openLightbox = (list: DisplayYearPhoto[], index: number) => {
    if (list.length === 0) return
    setLightboxPhotos(list)
    setLightboxIndex(Math.max(0, Math.min(index, list.length - 1)))
    setEditingPhotoId(null)
  }

  const closeLightbox = useCallback(() => {
    setLightboxPhotos(null)
    setEditingPhotoId(null)
  }, [])

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (!lightboxPhotos || lightboxPhotos.length === 0) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lightboxCloseRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      const target = e.target
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      if (e.key === 'Escape') closeLightbox()
      else if (!typing && e.key === 'ArrowRight') {
        setLightboxIndex(i => (i + 1) % lightboxPhotos.length)
      } else if (!typing && e.key === 'ArrowLeft') {
        setLightboxIndex(i => (i - 1 + lightboxPhotos.length) % lightboxPhotos.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxPhotos, closeLightbox])

  const startEditingPhoto = (photo: DisplayYearPhoto) => {
    setEditingPhotoId(photo.id)
    setEditTitle(photo.title)
    setEditCaption(photo.caption)
    setEditCourse(photo.course)
  }

  const handleSavePhotoEdit = async (photo: DisplayYearPhoto) => {
    if (!activeYearValue) return
    const nextTitle = editTitle.trim()
    const nextCaption = editCaption.trim()
    const nextCourse = editCourse.trim()

    await mutateYear(
      activeYearValue,
      yearItem => {
        let nextPhotos = [...(yearItem.photos || [])]
        if (photo.synthetic) {
          nextPhotos = [
            {
              id: `yp-${Date.now()}`,
              img: photo.img,
              title: nextTitle,
              caption: nextCaption,
              course: nextCourse,
              date: photo.date || activeYearValue,
            },
            ...nextPhotos,
          ]
        } else {
          nextPhotos = nextPhotos.map(p =>
            p.id === photo.id
              ? { ...p, title: nextTitle, caption: nextCaption, course: nextCourse }
              : p,
          )
        }
        const cleanedCourses = yearItem.courses.map(c => {
          if (photo.course && c.name.trim().toLowerCase() === photo.course.toLowerCase() && c.img === photo.img && nextCourse.toLowerCase() !== photo.course.toLowerCase()) {
            return { ...c, img: '' }
          }
          return c
        })
        return {
          ...yearItem,
          photos: nextPhotos,
          courses: syncCoursesWithPhotos(cleanedCourses, nextPhotos),
        }
      },
      'Datos de la fotografía guardados',
    )

    // Keep open lightbox synchronized
    setLightboxPhotos(prev =>
      prev
        ? prev.map(p =>
            p.id === photo.id
              ? { ...p, title: nextTitle, caption: nextCaption, course: nextCourse, synthetic: false }
              : p,
          )
        : null,
    )
    setEditingPhotoId(null)
  }

  const handleFeaturePhoto = async (photo: DisplayYearPhoto) => {
    if (!activeYearValue) return
    await mutateYear(
      activeYearValue,
      yearItem => {
        const existing = (yearItem.photos || []).filter(p => p.id !== photo.id)
        const promoted: YearPhoto = {
          id: photo.synthetic ? `yp-${Date.now()}` : photo.id,
          img: photo.img,
          title: photo.title,
          caption: photo.caption,
          course: photo.course,
          date: photo.date || activeYearValue,
        }
        const nextPhotos = [promoted, ...existing]
        return {
          ...yearItem,
          photos: nextPhotos,
          courses: syncCoursesWithPhotos(yearItem.courses, nextPhotos),
        }
      },
      photo.course
        ? `Portada destacada para ${photo.course}`
        : `Fotografía destacada al inicio de ${activeYearValue}`,
    )
  }

  const handleDeletePhoto = async (photo: DisplayYearPhoto) => {
    if (!activeYearValue) return
    await mutateYear(
      activeYearValue,
      yearItem => {
        const nextPhotos = (yearItem.photos || []).filter(
          p => p.id !== photo.id && !(photo.synthetic && p.img === photo.img && p.course === photo.course),
        )
        const clearedCourses = yearItem.courses.map(c =>
          c.img.trim() === photo.img.trim() ? { ...c, img: '' } : c,
        )
        return {
          ...yearItem,
          photos: nextPhotos,
          courses: syncCoursesWithPhotos(clearedCourses, nextPhotos),
        }
      },
      'Fotografía eliminada',
    )

    setLightboxPhotos(prev => {
      if (!prev) return null
      const remaining = prev.filter(p => p.id !== photo.id)
      if (remaining.length === 0) return null
      setLightboxIndex(idx => Math.min(idx, remaining.length - 1))
      return remaining
    })
  }

  const handleCreateYear = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = newYearValue.trim()
    if (!clean) return
    if (years.some(y => y.year.trim().toLowerCase() === clean.toLowerCase())) {
      selectYear(clean)
      setAddingYear(false)
      setUploaderOpen(true)
      showToast(`El año ${clean} ya existe; quedó seleccionado.`, 'ok')
      return
    }

    const createdYear: CourseYear = {
      year: clean,
      photos: [],
      courses: newYearWithCourses ? DEFAULT_COURSE_ROWS.map(r => ({ ...r })) : [],
    }

    try {
      await commitData(prev => {
        const list = [...prev.courseYears, createdYear]
        list.sort((a, b) => {
          const na = Number.parseInt(a.year.trim(), 10)
          const nb = Number.parseInt(b.year.trim(), 10)
          if (Number.isFinite(na) && Number.isFinite(nb)) return nb - na
          return b.year.localeCompare(a.year)
        })
        return { ...prev, courseYears: list }
      })
      selectYear(clean)
      setAddingYear(false)
      setNewYearValue('')
      setUploaderOpen(true)
      showToast(`Año ${clean} creado y listo para subir fotografías.`, 'ok')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo crear el año.', 'err')
    }
  }

  if (!active && !isEditor) return null

  const activeLightboxPhoto =
    lightboxPhotos && lightboxPhotos[lightboxIndex] ? lightboxPhotos[lightboxIndex] : null

  const completedInBatch = batchItems.filter(i => i.stage === 'done' || i.stage === 'error').length
  const batchPercent =
    batchItems.length > 0 ? Math.round((completedInBatch / batchItems.length) * 100) : 0

  return (
    <div id="fotografias-cursos" className="mx-auto mt-16 max-w-7xl scroll-mt-24 px-6 pb-6">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-[90] flex max-w-md items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-2xl ring-1 transition-all ${
            toast.tone === 'err'
              ? 'bg-[#991B1B] ring-red-300/30'
              : 'bg-[#0D2240] ring-amber-300/30'
          }`}
        >
          {toast.tone === 'err' ? (
            <X className="h-4 w-4 shrink-0 text-red-200" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-[#D4A843]" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Hidden per-course quick file input */}
      {isEditor && (
        <input
          ref={courseFileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={e => {
            const files = e.target.files
            const dest = pendingCourseUploadRef.current
            if (files && files.length > 0 && dest) {
              void handleFilesUpload(files, dest)
            }
            e.target.value = ''
          }}
        />
      )}

      <div className="border-t border-slate-200/80 pt-14 dark:border-white/10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A843]">
              Archivo Fotográfico Anual
            </p>
            <h2 className="mt-1 font-serif-prestige text-3xl font-bold tracking-tight text-[#0D2240] sm:text-4xl dark:text-white">
              {data.courseYearsHeading}
            </h2>
          </div>

          {isEditor && active && (
            <div className="flex flex-wrap items-center gap-2.5">
              {isSaving && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/25">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Guardando…
                </span>
              )}
              <button
                type="button"
                onClick={() => setUploaderOpen(v => !v)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition cursor-pointer sm:text-sm ${
                  uploaderOpen
                    ? 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/15'
                    : 'bg-[#C41E24] text-white hover:bg-[#a8181e] shadow-red-950/20'
                }`}
              >
                {uploaderOpen ? (
                  <>
                    <X className="h-4 w-4" />
                    Cerrar cargador
                  </>
                ) : (
                  <>
                    <ImagePlus className="h-4 w-4" />
                    Subir fotos a {active.year}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Years selector bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setOpenYearsBar(value => !value)}
            aria-expanded={openYearsBar}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-[#0D2240] dark:hover:text-white cursor-pointer"
          >
            {data.courseYearsLabel}
            {openYearsBar ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {isEditor && (
            <button
              type="button"
              onClick={() => {
                setNewYearValue(suggestNextYear(years))
                setAddingYear(v => !v)
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B3A6B] hover:border-[#1B3A6B] hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Nuevo año
            </button>
          )}
        </div>

        {isEditor && addingYear && (
          <form
            onSubmit={handleCreateYear}
            className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#132238]"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="lc-new-year-input" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Año:
              </label>
              <input
                id="lc-new-year-input"
                type="text"
                inputMode="numeric"
                maxLength={12}
                value={newYearValue}
                onChange={e => setNewYearValue(e.target.value)}
                placeholder="Ej. 2027"
                className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#1B3A6B] focus:outline-none dark:border-white/15 dark:bg-[#0A192F] dark:text-white"
                required
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={newYearWithCourses}
                onChange={e => setNewYearWithCourses(e.target.checked)}
                className="rounded border-slate-300 text-[#1B3A6B]"
              />
              Incluir lista oficial de cursos (NT1 a Vespertino)
            </label>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAddingYear(false)}
                className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0D2240] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1B3A6B] dark:bg-[#D4A843] dark:text-[#0D2240] cursor-pointer"
              >
                Crear año
              </button>
            </div>
          </form>
        )}

        {openYearsBar && years.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2" role="tablist" aria-label="Seleccionar año escolar">
            {years.map(item => {
              const current = active?.year === item.year
              const yearPhotoTotal = collectYearPhotos(item).length
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  onClick={() => selectYear(item.year)}
                  className={`${current ? yearOn : yearIdle} inline-flex items-center gap-1.5 cursor-pointer`}
                >
                  <span>{item.year}</span>
                  {yearPhotoTotal > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        current
                          ? 'bg-[#D4A843]/20 text-[#0D2240] dark:bg-[#D4A843]/25 dark:text-[#D4A843]'
                          : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {yearPhotoTotal}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}

        {active && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200/70 dark:bg-[#132238] dark:shadow-black/40 dark:ring-white/10">
            {/* Year Card Header */}
            <div className="flex flex-col gap-4 px-6 pb-2 pt-8 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pt-10">
              <div className="border-l-2 border-[#D4A843] pl-5">
                <p className="font-serif-prestige text-4xl font-bold tracking-tight text-[#0D2240] sm:text-5xl dark:text-white">
                  {active.year}
                </p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {courses.length === 1 ? '1 curso' : `${courses.length} cursos`}
                  {allYearPhotos.length > 0 && (
                    <>
                      {' · '}
                      <span className="font-semibold text-[#1B3A6B] dark:text-[#D4A843]">
                        {allYearPhotos.length === 1
                          ? '1 fotografía'
                          : `${allYearPhotos.length} fotografías`}
                      </span>
                    </>
                  )}
                </p>
              </div>

              {isEditor && !uploaderOpen && (
                <button
                  type="button"
                  onClick={() => setUploaderOpen(true)}
                  className="inline-flex items-center gap-2 self-start rounded-xl border border-[#1B3A6B]/25 bg-[#1B3A6B]/5 px-4 py-2 text-xs font-semibold text-[#1B3A6B] transition hover:bg-[#1B3A6B] hover:text-white sm:self-auto dark:border-amber-300/30 dark:bg-amber-300/10 dark:text-amber-200 dark:hover:bg-amber-300 dark:hover:text-[#0D2240] cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Arrastrar o subir fotos a {active.year}
                </button>
              )}
            </div>

            {/* EDITOR MULTI-PHOTO UPLOAD STUDIO */}
            {isEditor && uploaderOpen && (
              <div className="mx-6 mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:mx-10 sm:p-6 dark:border-white/10 dark:bg-[#0B1829]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B3A6B] dark:text-[#D4A843]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Carga Rápida en Alta Definición · Año {active.year}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Sube una o muchas fotos a la vez. Se optimizan automáticamente para cargar rápido sin perder nitidez y quedan publicadas al instante.
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lc-upload-dest-course"
                      className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      ¿Dónde van estas fotos?
                    </label>
                    <select
                      id="lc-upload-dest-course"
                      value={targetCourse}
                      onChange={e => setTargetCourse(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1B3A6B] focus:outline-none dark:border-white/15 dark:bg-[#132238] dark:text-white"
                    >
                      <option value="">Álbum general del año {active.year} (actividades, ceremonias, etc.)</option>
                      {courses.map(c => (
                        <option key={c.name} value={c.name}>
                          Curso: {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="lc-upload-batch-title"
                      className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Título o actividad <span className="font-normal text-slate-400">(opcional)</span>
                    </label>
                    <input
                      id="lc-upload-batch-title"
                      type="text"
                      value={batchLabel}
                      onChange={e => setBatchLabel(e.target.value)}
                      placeholder={
                        targetCourse
                          ? `Ej. Fotografía oficial ${targetCourse}`
                          : `Ej. Ceremonia de Licenciatura ${active.year}`
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1B3A6B] focus:outline-none dark:border-white/15 dark:bg-[#132238] dark:text-white"
                    />
                  </div>
                </div>

                <div
                  onDragOver={e => {
                    e.preventDefault()
                    setDragOverZone(true)
                  }}
                  onDragLeave={() => setDragOverZone(false)}
                  onDrop={e => {
                    e.preventDefault()
                    setDragOverZone(false)
                    if (e.dataTransfer.files?.length) {
                      void handleFilesUpload(e.dataTransfer.files, targetCourse, batchLabel)
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      fileInputRef.current?.click()
                    }
                  }}
                  className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all ${
                    dragOverZone
                      ? 'border-[#D4A843] bg-amber-50/70 scale-[1.005] dark:border-[#D4A843] dark:bg-amber-400/10'
                      : 'border-slate-300 bg-white hover:border-[#1B3A6B] hover:bg-slate-50/80 dark:border-white/20 dark:bg-[#132238]/70 dark:hover:border-amber-300/60'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={e => {
                      if (e.target.files?.length) {
                        void handleFilesUpload(e.target.files, targetCourse, batchLabel)
                      }
                      e.target.value = ''
                    }}
                  />
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D2240] text-[#D4A843] shadow-md dark:bg-white/10">
                    {isUploadingBatch ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <Upload className="h-6 w-6" />
                    )}
                  </span>
                  <p className="mt-3 text-sm font-bold text-[#0D2240] dark:text-white">
                    {dragOverZone
                      ? `Suelta las fotografías para publicarlas en ${targetCourse || active.year}`
                      : `Arrastra tus fotografías aquí o haz clic para elegirlas`}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Puedes elegir 1 o 30+ fotos a la vez desde celular o computador (JPG, PNG, WebP) · También puedes pegar con Ctrl+V
                  </p>
                </div>

                {/* Live Batch Progress Tray */}
                {batchItems.length > 0 && (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                      <span>
                        {isUploadingBatch
                          ? `Subiendo fotografías (${completedInBatch} de ${batchItems.length})…`
                          : `Carga finalizada (${completedInBatch} de ${batchItems.length})`}
                      </span>
                      <span>{batchPercent}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1B3A6B] to-[#D4A843] transition-all duration-300"
                        style={{ width: `${batchPercent}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 md:grid-cols-8">
                      {batchItems.map(item => (
                        <div
                          key={item.localId}
                          className="relative aspect-square overflow-hidden rounded-xl bg-slate-200 ring-1 ring-slate-300 dark:bg-slate-800 dark:ring-white/10"
                          title={item.error || item.fileName}
                        >
                          <img
                            src={item.previewUrl}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 flex items-center justify-center text-white transition ${
                              item.stage === 'done'
                                ? 'bg-emerald-950/35'
                                : item.stage === 'error'
                                ? 'bg-red-950/70'
                                : 'bg-slate-950/55'
                            }`}
                          >
                            {item.stage === 'done' ? (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                                <Check className="h-3.5 w-3.5" />
                              </span>
                            ) : item.stage === 'error' ? (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow">
                                <X className="h-3.5 w-3.5" />
                              </span>
                            ) : (
                              <Loader2 className="h-5 w-5 animate-spin" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* YEAR PHOTO ALBUM GRID */}
            {allYearPhotos.length > 0 && (
              <div className="px-6 pt-7 sm:px-10">
                {/* Filter pills inside the year when there are multiple buckets */}
                {(photosByCourseCount.counts.size > 0 &&
                  (photosByCourseCount.generalCount > 0 || photosByCourseCount.counts.size > 1)) && (
                  <div
                    className="mb-5 flex flex-wrap items-center gap-2"
                    role="group"
                    aria-label={`Filtrar fotografías del año ${active.year}`}
                  >
                    <button
                      type="button"
                      onClick={() => setCourseFilter('__ALL__')}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        courseFilter === '__ALL__'
                          ? 'bg-[#0D2240] text-white dark:bg-[#D4A843] dark:text-[#0D2240]'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                      }`}
                    >
                      Todas ({allYearPhotos.length})
                    </button>
                    {photosByCourseCount.generalCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setCourseFilter('__GENERAL__')}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          courseFilter === '__GENERAL__'
                            ? 'bg-[#0D2240] text-white dark:bg-[#D4A843] dark:text-[#0D2240]'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                        }`}
                      >
                        Álbum {active.year} ({photosByCourseCount.generalCount})
                      </button>
                    )}
                    {[...photosByCourseCount.counts.entries()].map(([cName, cCount]) => {
                      const isOn = courseFilter.toLowerCase() === cName.toLowerCase()
                      return (
                        <button
                          key={cName}
                          type="button"
                          onClick={() => setCourseFilter(cName)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            isOn
                              ? 'bg-[#0D2240] text-white dark:bg-[#D4A843] dark:text-[#0D2240]'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                          }`}
                        >
                          {cName} ({cCount})
                        </button>
                      )
                    })}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
                  {visiblePhotos.map((photo, idx) => {
                    const showMeta = Boolean(
                      photo.course || (photo.title && photo.title !== photo.course) || photo.caption,
                    )
                    return (
                      <div
                        key={photo.id}
                        className="group relative overflow-hidden rounded-2xl bg-[#F4F6F8] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:bg-white/[0.04] dark:ring-white/10"
                      >
                        <button
                          type="button"
                          onClick={() => openLightbox(visiblePhotos, idx)}
                          className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A6B] cursor-pointer"
                          aria-label={
                            photo.title
                              ? `Ver ${photo.title} (${active.year})`
                              : `Ver fotografía ${idx + 1} del año ${active.year}`
                          }
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                            <img
                              src={photo.img}
                              alt={photo.title || `Fotografía ${active.year}`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                            />
                            {photo.course && (
                              <span className="absolute left-2.5 top-2.5 rounded-lg bg-[#0D2240]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                                {photo.course}
                              </span>
                            )}
                          </div>
                          {showMeta && (
                            <div className="px-3.5 py-3">
                              {photo.title && photo.title !== photo.course && (
                                <p className="line-clamp-1 font-serif-prestige text-sm font-semibold text-[#0D2240] dark:text-white">
                                  {photo.title}
                                </p>
                              )}
                              {photo.caption && (
                                <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                                  {photo.caption}
                                </p>
                              )}
                              {!photo.title && !photo.caption && photo.course && (
                                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                  {photo.course}
                                </p>
                              )}
                            </div>
                          )}
                        </button>

                        {isEditor && (
                          <div className="absolute right-2 top-2 flex items-center gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                            <button
                              type="button"
                              onClick={e => {
                                e.stopPropagation()
                                openLightbox(visiblePhotos, idx)
                                startEditingPhoto(photo)
                              }}
                              title="Editar título o curso"
                              aria-label="Editar fotografía"
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-xs hover:bg-[#1B3A6B] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation()
                                  void handleFeaturePhoto(photo)
                                }}
                                title="Destacar al inicio"
                                aria-label="Destacar fotografía al inicio"
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/70 text-amber-300 backdrop-blur-xs hover:bg-[#0D2240] cursor-pointer"
                              >
                                <Star className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={e => {
                                e.stopPropagation()
                                void handleDeletePhoto(photo)
                              }}
                              title="Quitar fotografía"
                              aria-label="Quitar fotografía"
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/70 text-red-200 backdrop-blur-xs hover:bg-[#C41E24] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* COURSES BY LEVEL */}
            {courses.length === 0 ? (
              <p className="px-6 pb-8 pt-6 text-sm text-slate-500 sm:px-10 sm:pb-10">
                {allYearPhotos.length === 0
                  ? 'Este año todavía no tiene cursos ni fotografías registradas.'
                  : ''}
              </p>
            ) : (
              <div className="space-y-9 px-6 pb-8 pt-7 sm:px-10 sm:pb-10">
                {groups.map(group => {
                  const tutors = group.courses.map(course => course.tutor.trim())
                  const sharedTutor = tutors.every(tutor => tutor && tutor === tutors[0])
                    ? tutors[0]
                    : ''
                  return (
                    <div key={group.label || 'cursos'}>
                      {(group.label || sharedTutor) && (
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          {group.label && (
                            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                              {group.label}
                            </h3>
                          )}
                          {sharedTutor && (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                                Prof. Tutor
                              </span>
                              <span
                                className="px-1.5 text-slate-300 dark:text-slate-600"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              {sharedTutor}
                            </p>
                          )}
                        </div>
                      )}
                      <ul
                        className={`${
                          group.label || sharedTutor ? 'mt-4' : ''
                        } grid gap-3 sm:grid-cols-2`}
                      >
                        {group.courses.map((course, index) => {
                          const coursePhotos = allYearPhotos.filter(
                            p => p.course.trim().toLowerCase() === course.name.trim().toLowerCase(),
                          )
                          const coverImg = coursePhotos[0]?.img || course.img.trim()
                          const isDraggingHere = dragOverCourse === course.name
                          const isUploadingHere = uploadingCourseName === course.name

                          return (
                            <li
                              key={`${active.year}-${group.label}-${index}`}
                              onDragOver={
                                isEditor
                                  ? e => {
                                      e.preventDefault()
                                      setDragOverCourse(course.name)
                                    }
                                  : undefined
                              }
                              onDragLeave={
                                isEditor
                                  ? () => {
                                      setDragOverCourse(curr =>
                                        curr === course.name ? null : curr,
                                      )
                                    }
                                  : undefined
                              }
                              onDrop={
                                isEditor
                                  ? e => {
                                      e.preventDefault()
                                      setDragOverCourse(null)
                                      if (e.dataTransfer.files?.length) {
                                        void handleFilesUpload(e.dataTransfer.files, course.name)
                                      }
                                    }
                                  : undefined
                              }
                              className={`group/row flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 ring-1 transition ${
                                isDraggingHere
                                  ? 'bg-amber-50 ring-2 ring-[#D4A843] dark:bg-amber-400/10'
                                  : coursePhotos.length > 0
                                  ? 'bg-[#F4F6F8] ring-slate-200/90 hover:bg-white hover:shadow-md hover:ring-[#D4A843]/60 dark:bg-white/[0.05] dark:ring-white/15 dark:hover:bg-white/[0.08]'
                                  : 'bg-[#F4F6F8] ring-slate-200/80 dark:bg-white/[0.04] dark:ring-white/10'
                              }`}
                            >
                              {coursePhotos.length > 0 ? (
                                <button
                                  type="button"
                                  onClick={() => openLightbox(coursePhotos, 0)}
                                  className="flex min-w-0 flex-1 items-center gap-3.5 text-left cursor-pointer"
                                  aria-label={`Ver fotografías de ${course.name} (${active.year})`}
                                >
                                  {coverImg && (
                                    <span className="h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-200 ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10">
                                      <img
                                        src={coverImg}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition duration-300 group-hover/row:scale-105"
                                      />
                                    </span>
                                  )}
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-[15px] font-semibold text-[#0D2240] dark:text-slate-100">
                                      {course.name}
                                    </span>
                                    {!sharedTutor && course.tutor.trim() && (
                                      <span className="mt-0.5 block truncate text-sm text-slate-500 dark:text-slate-400">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                                          Prof. Tutor
                                        </span>
                                        <span
                                          className="px-1.5 text-slate-300 dark:text-slate-600"
                                          aria-hidden="true"
                                        >
                                          ·
                                        </span>
                                        {course.tutor}
                                      </span>
                                    )}
                                  </span>
                                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0D2240]/8 px-2.5 py-1 text-[11px] font-semibold text-[#0D2240] dark:bg-[#D4A843]/15 dark:text-[#D4A843]">
                                    <Camera className="h-3 w-3" />
                                    {coursePhotos.length === 1
                                      ? 'Ver foto'
                                      : `${coursePhotos.length} fotos`}
                                  </span>
                                </button>
                              ) : (
                                <div className="min-w-0 flex-1">
                                  <p className="text-[15px] font-medium text-[#0D2240] dark:text-slate-100">
                                    {course.name}
                                  </p>
                                  {!sharedTutor && course.tutor.trim() && (
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                                        Prof. Tutor
                                      </span>
                                      <span
                                        className="px-1.5 text-slate-300 dark:text-slate-600"
                                        aria-hidden="true"
                                      >
                                        ·
                                      </span>
                                      {course.tutor}
                                    </p>
                                  )}
                                </div>
                              )}

                              {isEditor && (
                                <button
                                  type="button"
                                  disabled={isUploadingBatch}
                                  onClick={() => {
                                    pendingCourseUploadRef.current = course.name
                                    courseFileInputRef.current?.click()
                                  }}
                                  title={`Subir fotografías de ${course.name} (${active.year})`}
                                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1B3A6B] transition hover:border-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-amber-300 dark:hover:text-[#0D2240] cursor-pointer"
                                >
                                  {isUploadingHere ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : (
                                    <ImagePlus className="h-3.5 w-3.5" />
                                  )}
                                  <span className="hidden sm:inline">
                                    {coursePhotos.length > 0 ? '+ Foto' : 'Subir foto'}
                                  </span>
                                </button>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FULL-SCREEN PRESTIGE LIGHTBOX FOR YEAR & COURSE PHOTOS */}
      {activeLightboxPhoto && lightboxPhotos && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#060E1A]/92 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lc-year-lightbox-title"
          onClick={closeLightbox}
          onTouchStart={e => {
            touchStartX.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={e => {
            if (touchStartX.current === null || lightboxPhotos.length <= 1) return
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
            const delta = endX - touchStartX.current
            touchStartX.current = null
            if (Math.abs(delta) > 48) {
              if (delta < 0) {
                setLightboxIndex(i => (i + 1) % lightboxPhotos.length)
              } else {
                setLightboxIndex(i => (i - 1 + lightboxPhotos.length) % lightboxPhotos.length)
              }
            }
          }}
        >
          <div
            className="grid max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-[#0D1B2A] text-white shadow-2xl ring-1 ring-white/10 lg:grid-cols-12"
            onClick={e => e.stopPropagation()}
          >
            {/* Uncropped HD Photo Stage */}
            <div className="relative flex min-h-[46vh] items-center justify-center bg-black/95 p-2 sm:min-h-[58vh] lg:col-span-8 lg:min-h-[76vh]">
              <img
                src={activeLightboxPhoto.img}
                alt={
                  activeLightboxPhoto.title ||
                  activeLightboxPhoto.course ||
                  `Fotografía ${active?.year || ''}`
                }
                className="max-h-[54vh] w-auto max-w-full object-contain lg:max-h-[82vh]"
              />

              {lightboxPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/15 transition hover:bg-black/90 cursor-pointer"
                    aria-label="Fotografía anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length)
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/15 transition hover:bg-black/90 cursor-pointer"
                    aria-label="Fotografía siguiente"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/10">
                {lightboxIndex + 1} / {lightboxPhotos.length}
              </span>
            </div>

            {/* Side Info & Editor Panel */}
            <div className="flex max-h-[38vh] flex-col overflow-y-auto p-5 sm:p-6 lg:col-span-4 lg:max-h-[84vh]">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A843]">
                  Año {active?.year}
                  {activeLightboxPhoto.course ? ` · ${activeLightboxPhoto.course}` : ''}
                </p>
                <button
                  ref={lightboxCloseRef}
                  type="button"
                  onClick={closeLightbox}
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  Cerrar
                </button>
              </div>

              <h3
                id="lc-year-lightbox-title"
                className="mt-2 font-serif-prestige text-2xl font-semibold leading-snug text-white"
              >
                {activeLightboxPhoto.title ||
                  activeLightboxPhoto.course ||
                  `Recuerdo ${active?.year || ''}`}
              </h3>

              {activeLightboxPhoto.tutor && (
                <p className="mt-1.5 text-xs text-slate-300">
                  <span className="font-semibold uppercase tracking-wider text-slate-400">
                    Prof. Tutor:
                  </span>{' '}
                  {activeLightboxPhoto.tutor}
                </p>
              )}

              {editingPhotoId === activeLightboxPhoto.id && isEditor ? (
                <div className="mt-5 space-y-3 rounded-xl border border-white/15 bg-white/5 p-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Título (opcional)
                    </label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Ej. Ceremonia de Licenciatura"
                      className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#D4A843] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Curso asociado
                    </label>
                    <select
                      value={editCourse}
                      onChange={e => setEditCourse(e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-[#0A192F] px-3 py-2 text-sm text-white focus:border-[#D4A843] focus:outline-none"
                    >
                      <option value="">Álbum general del año {active?.year}</option>
                      {courses.map(c => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Descripción / Pie de foto (opcional)
                    </label>
                    <textarea
                      rows={3}
                      value={editCaption}
                      onChange={e => setEditCaption(e.target.value)}
                      placeholder="Escribe una reseña breve si deseas…"
                      className="w-full resize-none rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#D4A843] focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingPhotoId(null)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSavePhotoEdit(activeLightboxPhoto)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A843] px-3.5 py-1.5 text-xs font-bold text-[#0D2240] hover:bg-amber-300 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Guardar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {activeLightboxPhoto.caption && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {activeLightboxPhoto.caption}
                    </p>
                  )}
                </>
              )}

              <div className="mt-auto space-y-2.5 border-t border-white/10 pt-5">
                <a
                  href={activeLightboxPhoto.img}
                  download={`colegio-london-${active?.year || 'galeria'}.webp`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Download className="h-4 w-4" />
                  Abrir / Descargar fotografía completa
                </a>

                {isEditor && editingPhotoId !== activeLightboxPhoto.id && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditingPhoto(activeLightboxPhoto)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editar datos
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeletePhoto(activeLightboxPhoto)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/30 bg-red-950/40 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-[#C41E24] hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
