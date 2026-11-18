import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react'
import { hasEditorSession } from '../editorSession'

export interface SlideConfig {
  img: string
  title: string
  subtitle: string
}

export interface StatConfig {
  n: string
  label: string
}

export interface NivelConfig {
  title: string
  tag: string
  desc: string
  color: string
  img: string
  features: [string, string, string]
  btnText: string
  btnUrl: string
}

export interface SelloConfig {
  title: string
  text: string
}

export interface BotQuestion {
  question: string
  answer: string
}

export interface QuickAccessConfig {
  label: string
  subtitle: string
  url: string
  color: string
}

export interface CTAStepConfig {
  title: string
  desc: string
}

export interface GalleryComment {
  id: string
  author: string
  role: string
  text: string
  date: string
}

export interface GalleryItem {
  id: string
  img: string
  title: string
  category: string
  date: string
  desc: string
  comments: GalleryComment[]
}

export interface YearPhoto {
  id: string
  img: string
  title: string
  caption: string
  course: string
  date: string
}

export interface CoursePhoto {
  name: string
  tutor: string
  img: string
}

export interface CourseYear {
  year: string
  photos: YearPhoto[]
  courses: CoursePhoto[]
}

export interface ContactSubmission {
  id: string
  date: string
  nombre: string
  apellido: string
  email: string
  telefono: string
  asunto: string
  mensaje: string
  mailStatus?: 'pending' | 'queued' | 'failed' | 'not_configured'
}

export interface CustomizerData {
  // 1. Identidad, Contacto y Footer
  collegeName: string
  collegeSub: string
  logoSize: 'sm' | 'md' | 'lg'
  admissionYear: string
  phone: string
  phoneLink: string
  whatsapp: string
  botQuestions: BotQuestion[]
  email: string
  locationShort: string
  addressMain: string
  schedule: string
  scheduleShort: string
  instagram: string
  tiktok: string
  youtube: string
  x: string
  facebook: string
  socialRailPlace: 'top' | 'center' | 'bottom'
  footerDesc: string
  footerRbd: string
  mapUrl: string

  // 2. Hero & Carrusel Principal
  heroBadge1: string
  heroBadge2: string
  heroBtn1Text: string
  heroBtn1Url: string
  heroBtn2Text: string
  heroBtn2Url: string
  slides: [SlideConfig, SlideConfig, SlideConfig]

  // 3. Barra de Estadísticas
  stats: [StatConfig, StatConfig, StatConfig, StatConfig]

  // 4. Oferta Formativa (Niveles)
  nivelesKicker: string
  nivelesHeading: string
  niveles: NivelConfig[]

  // 5. Palabras de Dirección
  dirKicker: string
  dirHeading: string
  dirImg: string
  dirQuote: string
  dirP1: string
  dirP2: string
  dirP3: string
  rectorName: string
  rectorRole: string
  dirBtnText: string
  dirBtnUrl: string

  // 6. Sellos Educativos
  sellosKicker: string
  sellosHeading: string
  sellos: SelloConfig[]

  // 7. Accesos Frecuentes
  accesosKicker: string
  accesosHeading: string
  quickAccess: [QuickAccessConfig, QuickAccessConfig, QuickAccessConfig, QuickAccessConfig]

  // 8. Admisión (CTA) y Contacto
  ctaBadge: string
  ctaLogoSize: 'sm' | 'md' | 'lg'
  ctaHeading: string
  ctaSubheading: string
  ctaSteps: [CTAStepConfig, CTAStepConfig, CTAStepConfig]
  ctaBtn1Text: string
  ctaBtn2Text: string
  contactKicker: string
  contactHeading: string
  contactSubheading: string

  // 9. Galería de Imágenes
  galeriaKicker: string
  galeriaHeading: string
  galeriaSubheading: string
  galeria: GalleryItem[]

  // 11. Fotografías por año
  courseYearsHeading: string
  courseYearsLabel: string
  courseYears: CourseYear[]
}

export const DEFAULT_COURSE_ROWS: CoursePhoto[] = [
  { name: 'NT1', tutor: 'Profesor jefe', img: '' },
  { name: 'NT2', tutor: 'Profesor jefe', img: '' },
  { name: '1° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '2° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '3° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '4° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '5° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '6° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '7° Básico', tutor: 'Profesor jefe', img: '' },
  { name: '8° Básico', tutor: 'Profesor jefe', img: '' },
  { name: 'III° Medio · Gastronomía', tutor: 'Profesor jefe', img: '' },
  { name: 'III° Medio · Recursos Humanos', tutor: 'Profesor jefe', img: '' },
  { name: 'III° Medio · Contabilidad', tutor: 'Profesor jefe', img: '' },
  { name: 'IV° Medio · Gastronomía', tutor: 'Profesor jefe', img: '' },
  { name: 'IV° Medio · Recursos Humanos', tutor: 'Profesor jefe', img: '' },
  { name: 'IV° Medio · Contabilidad', tutor: 'Profesor jefe', img: '' },
  { name: 'Vespertino · Cuidados del Adulto Mayor', tutor: 'Profesor jefe', img: '' },
  { name: 'Vespertino · Manipulación de Alimentos', tutor: 'Profesor jefe', img: '' },
]

function defaultCourseYears(): CourseYear[] {
  return ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'].map(
    year => ({
      year,
      photos: [],
      courses: DEFAULT_COURSE_ROWS.map(row => ({ ...row })),
    }),
  )
}

export function normalizeCourseYears(raw: unknown, fallback: CourseYear[]): CourseYear[] {
  if (!Array.isArray(raw)) return fallback
  return raw.map(item => {
    const obj = item && typeof item === 'object' ? (item as Partial<CourseYear>) : {}
    const photos = Array.isArray(obj.photos)
      ? obj.photos
          .filter(p => p && typeof p === 'object' && typeof (p as YearPhoto).img === 'string')
          .map((p, idx) => {
            const ph = p as Partial<YearPhoto>
            return {
              id: typeof ph.id === 'string' && ph.id ? ph.id : `yp-${idx}`,
              img: typeof ph.img === 'string' ? ph.img : '',
              title: typeof ph.title === 'string' ? ph.title : '',
              caption: typeof ph.caption === 'string' ? ph.caption : '',
              course: typeof ph.course === 'string' ? ph.course : '',
              date: typeof ph.date === 'string' ? ph.date : '',
            }
          })
      : []
    const courses = Array.isArray(obj.courses)
      ? obj.courses
          .filter(c => c && typeof c === 'object')
          .map(c => {
            const co = c as Partial<CoursePhoto>
            return {
              name: typeof co.name === 'string' ? co.name : '',
              tutor: typeof co.tutor === 'string' ? co.tutor : '',
              img: typeof co.img === 'string' ? co.img : '',
            }
          })
      : []
    return {
      year: typeof obj.year === 'string' ? obj.year : '',
      photos,
      courses,
    }
  })
}

export function normalizeCustomizerData(raw: Partial<CustomizerData> | null | undefined): CustomizerData {
  if (!raw || typeof raw !== 'object') return DEFAULT_CUSTOMIZER_DATA
  const merged = { ...DEFAULT_CUSTOMIZER_DATA, ...raw }
  return {
    ...merged,
    courseYears: normalizeCourseYears(raw.courseYears, DEFAULT_CUSTOMIZER_DATA.courseYears),
  }
}

export const DEFAULT_CUSTOMIZER_DATA: CustomizerData = {
  collegeName: 'Colegio London',
  collegeSub: 'Centro Educacional',
  logoSize: 'md',
  admissionYear: '2027',
  phone: '+56 2 2282 3235',
  phoneLink: '+56222823235',
  whatsapp: '56939042370',
  botQuestions: [
    {
      question: '¿El colegio es gratuito?',
      answer: 'Sí. Colegio London es 100% gratuito y está reconocido por el MINEDUC.',
    },
    {
      question: '¿Qué niveles tienen?',
      answer:
        'Pre Básica (NT1 y NT2), Enseñanza Básica y Media Técnico-Profesional, con las modalidades de Gastronomía, Recursos Humanos y Contabilidad. En la jornada vespertina hay dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.',
    },
    {
      question: '¿Dónde están y cuál es el horario?',
      answer:
        'La sede es San José de la Estrella #603, La Florida. Atendemos de lunes a jueves de 08:00 a 17:30 y los viernes de 08:00 a 14:00.',
    },
    {
      question: '¿Cómo postulo?',
      answer:
        'La admisión 2027 está abierta. Puedes escribir por WhatsApp o usar el formulario de contacto, y Secretaría Académica te orienta.',
    },
  ],
  email: 'contacto@londoncollege.cl',
  locationShort: 'La Florida, Santiago',
  addressMain: 'San José de la Estrella #603, La Florida',
  schedule: 'Lunes a Jueves: 08:00 a 17:30 hrs · Viernes: 08:00 a 14:00 hrs',
  scheduleShort: 'Lun–Jue: 08:00–18:00 · Vie: 08:00–14:00',
  instagram: 'https://www.instagram.com/londoncollege_oficial/',
  tiktok: 'https://www.tiktok.com/@londoncollege_oficial',
  youtube: 'https://www.youtube.com/@londoncollege_oficial',
  x: '',
  facebook: '',
  socialRailPlace: 'center',
  footerDesc:
    'Comunidad educativa laica y humanista, comprometida con el desarrollo integral y técnico de sus estudiantes desde 1990.',
  footerRbd: '🏛️ RBD MINEDUC Oficial',
  mapUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.7!2d-70.58!3d-33.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTMzLjUyLC03MC41OA!5e0!3m2!1ses!2scl!4v1',

  heroBadge1: '100% Gratuito',
  heroBadge2: '· Reconocido MINEDUC',
  heroBtn1Text: 'Postula a Admisión 2027',
  heroBtn1Url: '#contacto',
  heroBtn2Text: 'Explorar Niveles',
  heroBtn2Url: '#niveles',
  slides: [
    {
      img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80',
      title: 'Formando Personas\ncon Valores',
      subtitle: 'Más de 30 años educando en La Florida con compromiso y excelencia.',
    },
    {
      img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80',
      title: 'Educación Humanística-Científica\ny Técnico-Profesional',
      subtitle: 'Contribuimos a la formación integral de estudiantes que optan libremente por la superación.',
    },
    {
      img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80',
      title: 'Admisión\n2027 Abierta',
      subtitle: 'Institución 100% gratuita. Pre Básica (NT1 y NT2), Básica, Media y Educación de Adultos.',
    },
  ],

  stats: [
    { n: '550+', label: 'Alumnos' },
    { n: '3', label: 'Modalidades TP' },
    { n: '75+', label: 'Profesionales' },
    { n: '30+', label: 'Años en La Florida' },
  ],

  nivelesKicker: 'Compromiso & Vocación',
  nivelesHeading: 'Nuestra Oferta Formativa',
  niveles: [
    {
      title: 'Enseñanza Pre Básica',
      tag: 'Pre Básica (NT1 y NT2) · 100% Gratuito',
      desc: 'Educación Parvularia para Nivel de Transición 1 y 2, con juego, lenguaje y un ambiente seguro antes de entrar a 1° Básico.',
      color: '#0F6E56',
      img: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
      features: [
        'NT1 (pre-kínder) y NT2 (kínder)',
        'Juego, lenguaje y vínculo familiar',
        'Transición acompañada a Enseñanza Básica',
      ],
      btnText: 'Consultar Postulación',
      btnUrl: '#contacto',
    },
    {
      title: 'Enseñanza Básica',
      tag: '1° a 8° Básico · 100% Gratuito',
      desc: 'Formación inicial con metodologías participativas, en un ambiente seguro y acogedor para nuestros estudiantes.',
      color: '#1B3A6B',
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
      features: [
        'Formación valórica y académica integral',
        'Programa de Integración Escolar (PIE)',
        'Talleres artísticos, deportivos y robótica',
      ],
      btnText: 'Consultar Postulación',
      btnUrl: '#contacto',
    },
    {
      title: 'Enseñanza Media',
      tag: 'Técnico-Profesional · 3 Modalidades',
      desc: 'Formación Técnico-Profesional en 3 modalidades: Gastronomía, Recursos Humanos y Contabilidad.',
      color: '#C41E24',
      img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
      features: [
        'Modalidades: Gastronomía, RRHH y Contabilidad',
        'Convenios de práctica y titulación técnica',
        'Preparación PAES y vocacional continua',
      ],
      btnText: 'Consultar Postulación',
      btnUrl: '#contacto',
    },
    {
      title: 'Formación de Adultos',
      tag: 'Jornada Vespertina · 2 Especialidades',
      desc: 'Nivelación de estudios en horario vespertino, con dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.',
      color: '#D4A843',
      img: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&q=80',
      features: [
        'Especialidad Cuidados del Adulto Mayor',
        'Especialidad Manipulación de Alimentos',
        'Horarios pensados para quienes trabajan',
      ],
      btnText: 'Consultar Postulación',
      btnUrl: '#contacto',
    },
  ],

  dirKicker: 'Liderazgo Educacional',
  dirHeading: 'Palabras de Dirección',
  dirImg: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80',
  dirQuote: 'Formar personas íntegras con empatía, disciplina y superación continua.',
  dirP1: 'Estimados padres, apoderados y estudiantes de nuestra querida comunidad:',
  dirP2:
    'Es un honor darles la más cálida bienvenida al Centro Educacional Colegio London. Durante más de tres décadas, nuestra vocación ha sido brindar una educación pública de excelencia, formativa, inclusiva y con un profundo sentido de pertenencia.',
  dirP3:
    'Nuestra propuesta pedagógica no se limita a resultados académicos; cultivamos el talento, la empatía y la responsabilidad cívica para que nuestros graduados lideren positivamente sus vidas y el desarrollo del país.',
  rectorName: 'Héctor Valenzuela B.',
  rectorRole: 'Director & Sostenedor Institucional',
  dirBtnText: 'Conocer Ideario Valórico',
  dirBtnUrl: '#sellos',

  sellosKicker: 'Ideario & Pilares Formativos',
  sellosHeading: 'Nuestros Sellos Educativos',
  sellos: [
    {
      title: 'Acogedora y Familiar',
      text: 'Comunidad que fomenta el sentimiento de pertenencia, donde todos son bienvenidos.',
    },
    {
      title: 'Calidad Académica',
      text: 'Sólida formación con desarrollo de habilidades sociales, afectivas e intelectuales.',
    },
    {
      title: 'Compromiso',
      text: 'Seguimiento y apoyo continuo en toda la trayectoria escolar de cada estudiante.',
    },
    {
      title: 'Comunidad Participativa',
      text: 'Protagonismo a través de cultura, arte, deporte, talentos y concursos.',
    },
  ],

  accesosKicker: 'Plataformas Institucionales',
  accesosHeading: 'Accesos Frecuentes',
  quickAccess: [
    { label: 'UTP', subtitle: 'Planificación & Currículum', url: '#contacto', color: 'from-[#1B3A6B] to-[#2a5490]' },
    { label: 'Estudiantes', subtitle: 'Aula Virtual & Calificaciones', url: '#contacto', color: 'from-[#C41E24] to-[#e03038]' },
    { label: 'Convivencia', subtitle: 'Orientación & Mediación Escolar', url: '#contacto', color: 'from-[#1B3A6B] to-[#2a5490]' },
    { label: 'Apoderados', subtitle: 'Circulares & Reuniones', url: '#contacto', color: 'from-[#C41E24] to-[#e03038]' },
  ],

  ctaBadge: '✨ Proceso de Admisión 2027 Abierto',
  ctaLogoSize: 'md',
  ctaHeading: 'Sé Parte de la Familia Colegio London',
  ctaSubheading:
    'Educación 100% gratuita, valores sólidos y excelencia técnico-profesional en La Florida. Sigue estos 3 sencillos pasos:',
  ctaSteps: [
    {
      title: 'Postulación SAE',
      desc: 'Inscribe a tu hijo(a) mediante la plataforma oficial del MINEDUC seleccionando nuestro establecimiento.',
    },
    {
      title: 'Recepción & Guía',
      desc: 'Nuestro equipo te contactará para guiarte en los antecedentes y documentación requerida.',
    },
    {
      title: 'Matrícula Gratuita',
      desc: 'Formaliza la matrícula sin costo alguno e integra a tu familia a nuestro proyecto educativo.',
    },
  ],
  ctaBtn1Text: 'Iniciar Consulta de Admisión',
  ctaBtn2Text: 'Consultar por WhatsApp',
  contactKicker: 'Atención a la Comunidad',
  contactHeading: 'Canales de Contacto & Admisión',
  contactSubheading:
    'Estamos a tu disposición para orientarte sobre vacantes, requisitos y visitas guiadas a nuestro colegio.',

  galeriaKicker: 'Memoria Visual & Comunidad',
  galeriaHeading: 'Galería Institucional de Imágenes',
  galeriaSubheading:
    'Recorre nuestras aulas, talleres técnico-profesionales, ceremonias y actividades formativas.',
  courseYearsHeading: 'Fotografías cursos',
  courseYearsLabel: 'Ver años anteriores',
  courseYears: defaultCourseYears(),
  galeria: [
    {
      id: 'gal-1',
      img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=85',
      title: 'Aulas Participativas en Enseñanza Básica',
      category: 'Vida Escolar',
      date: 'Marzo 2026',
      desc: 'Aprendizaje colaborativo en nuestra sede de San José de la Estrella #603, fomentando la curiosidad, lectura comprensiva y trabajo en equipo desde los primeros niveles.',
      comments: [
        {
          id: 'c-1',
          author: 'Coordinación Básica',
          role: 'Equipo Docente',
          text: 'Excelente jornada de bienvenida junto a nuestros estudiantes de 4° Básico.',
          date: '15 Mar 2026',
        },
        {
          id: 'c-2',
          author: 'Carolina Muñoz',
          role: 'Apoderada',
          text: 'Muy bonito el ambiente en la sala, mi hijo llega feliz todos los días.',
          date: '16 Mar 2026',
        },
      ],
    },
    {
      id: 'gal-2',
      img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=85',
      title: 'Taller Práctico de Gastronomía TP',
      category: 'Modalidades TP',
      date: 'Mayo 2026',
      desc: 'Estudiantes de III° y IV° Medio Técnico-Profesional en el laboratorio gastronómico preparando menús de cocina internacional y pastelería de alta estándar.',
      comments: [
        {
          id: 'c-3',
          author: 'Jefatura Modalidad TP',
          role: 'Docente Gastronomía',
          text: 'Muestra gastronómica semestral con equipamiento industrial completo.',
          date: '22 May 2026',
        },
      ],
    },
    {
      id: 'gal-3',
      img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85',
      title: 'Laboratorio de Gestión, RRHH y Contabilidad',
      category: 'Modalidades TP',
      date: 'Junio 2026',
      desc: 'Práctica en software ERP, remuneraciones y gestión tributaria para las modalidades de Administración en Recursos Humanos y Contabilidad.',
      comments: [
        {
          id: 'c-4',
          author: 'UTP Media',
          role: 'Coordinación Académica',
          text: 'Certificación de competencias digitales y tributarias para IV° Medio.',
          date: '10 Jun 2026',
        },
      ],
    },
    {
      id: 'gal-4',
      img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=85',
      title: 'Feria Científica y Cultural Colegio London',
      category: 'Deporte & Cultura',
      date: 'Agosto 2026',
      desc: 'Exposición anual de proyectos de ciencias, artes visuales, música y patrimonio cultural abierta a todas las familias de La Florida.',
      comments: [
        {
          id: 'c-5',
          author: 'Centro de Estudiantes (CEAL)',
          role: 'Comunidad Estudiantil',
          text: '¡Gracias a todos los cursos que participaron con sus stands científicos!',
          date: '18 Ago 2026',
        },
      ],
    },
    {
      id: 'gal-5',
      img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200&q=85',
      title: 'Biblioteca CRA y Espacios de Estudio',
      category: 'Infraestructura',
      date: 'Septiembre 2026',
      desc: 'Centro de Recursos para el Aprendizaje (CRA) equipado con literatura académica, rincón lector y estaciones digitales para investigación estudiantil.',
      comments: [
        {
          id: 'c-6',
          author: 'Encargada CRA',
          role: 'Biblioteca',
          text: 'Nuevos títulos disponibles para préstamo domiciliario este semestre.',
          date: '04 Sep 2026',
        },
      ],
    },
    {
      id: 'gal-6',
      img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=85',
      title: 'Ceremonia de Licenciatura y Titulación TP',
      category: 'Vida Escolar',
      date: 'Octubre 2026',
      desc: 'Emotiva ceremonia de graduación de Enseñanza Media y Formación de Adultos, reconociendo el esfuerzo, mérito académico y valores de nuestra promoción.',
      comments: [
        {
          id: 'c-7',
          author: 'Héctor Valenzuela B.',
          role: 'Dirección',
          text: 'Orgullosos de cada generación que egresa preparada para liderar su futuro.',
          date: '01 Oct 2026',
        },
      ],
    },
  ],
}

interface CustomizerContextState {
  data: CustomizerData
  updateData: (updater: (prev: CustomizerData) => CustomizerData) => void
  commitData: (updater: (prev: CustomizerData) => CustomizerData) => Promise<void>
  resetData: () => void
  saveToStorage: () => Promise<void>
  isSaving: boolean
  saveError: string
  hasUnsavedChanges: boolean
  contentLoaded: boolean
  isCustomizerOpen: boolean
  setIsCustomizerOpen: (open: boolean) => void
  activeSection: string | null
  setActiveSection: (sec: string | null) => void
  messages: ContactSubmission[]
  messagesLoading: boolean
  messagesError: string
  refreshMessages: () => Promise<void>
  addMessage: (msg: Omit<ContactSubmission, 'id' | 'date'> & { website?: string }) => Promise<void>
}

const CustomizerContext = createContext<CustomizerContextState | null>(null)

export function CustomizerProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CustomizerData>(DEFAULT_CUSTOMIZER_DATA)
  const dataRef = useRef<CustomizerData>(DEFAULT_CUSTOMIZER_DATA)

  const [messages, setMessages] = useState<ContactSubmission[]>([])
  const [messagesLoading, setMessagesLoading] = useState(false)
  const [messagesError, setMessagesError] = useState('')
  const refreshMessages = useCallback(async () => {
    setMessagesLoading(true)
    setMessagesError('')
    try {
      const response = await fetch('/api/contact', { cache: 'no-store' })
      if (!response.ok) throw new Error(response.status === 401 ? 'Inicia sesión para ver las consultas.' : 'No se pudieron cargar las consultas. Intenta nuevamente.')
      const payload = await response.json()
      setMessages(payload.messages)
    } catch (error) {
      setMessagesError(error instanceof Error ? error.message : 'No se pudieron cargar las consultas.')
    } finally {
      setMessagesLoading(false)
    }
  }, [])

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [contentLoaded, setContentLoaded] = useState(false)
  const version = useRef<string | null>(null)
  const ready = useRef(false)
  const dirty = useRef(false)
  const revision = useRef(0)
  const saveChain = useRef<Promise<void>>(Promise.resolve())
  const pendingSaves = useRef(0)

  const loadRemoteContent = useCallback(async () => {
    const response = await fetch('/api/site-content', { cache: 'no-store' })
    if (!response.ok) throw new Error('No se pudo cargar el contenido publicado.')
    const payload = await response.json()
    version.current = payload.version
    ready.current = true
    setContentLoaded(true)
    if (payload.data && !dirty.current) {
      const normalized = normalizeCustomizerData(payload.data)
      dataRef.current = normalized
      setData(normalized)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/site-content', { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw new Error('No se pudo cargar el contenido publicado.')
        return response.json()
      })
      .then(payload => {
        if (cancelled) return
        version.current = payload.version
        ready.current = true
        setContentLoaded(true)
        if (payload.data && !dirty.current) {
          const normalized = normalizeCustomizerData(payload.data)
          dataRef.current = normalized
          setData(normalized)
        }
      })
      .catch(() => { /* El sitio sigue mostrando el contenido inicial; la publicación permanece bloqueada. */ })
    return () => { cancelled = true }
  }, [])
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(() => {
    if (typeof window === 'undefined') return false
    const p = window.location.pathname.toLowerCase()
    const s = window.location.search.toLowerCase()
    const h = window.location.hash.toLowerCase()
    return (
      hasEditorSession() &&
      (p.startsWith('/personalizar') ||
        s.includes('customize') ||
        s.includes('personalizar') ||
        h.includes('personalizar'))
    )
  })
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const updateData = useCallback((updater: (prev: CustomizerData) => CustomizerData) => {
    dirty.current = true
    revision.current += 1
    setData(prev => {
      const next = normalizeCustomizerData(updater(prev))
      dataRef.current = next
      return next
    })
    setHasUnsavedChanges(true)
  }, [])

  const enqueueSave = useCallback(() => {
    pendingSaves.current += 1
    setIsSaving(true)
    setSaveError('')
    const run = async () => {
      try {
        if (!ready.current) {
          await loadRemoteContent().catch(() => {
            throw new Error('No se pudo cargar el contenido publicado. Recarga la página antes de guardar.')
          })
        }
        const publishingRevision = revision.current
        const snapshot = normalizeCustomizerData(dataRef.current)
        const response = await fetch('/api/site-content', {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ data: snapshot, version: version.current }),
        })
        const payload = await response.json().catch(() => ({}))
        if (!response.ok) {
          if (response.status === 401) throw new Error('La sesión venció. Vuelve a iniciar sesión para publicar.')
          if (response.status === 409) throw new Error('Otra sesión publicó cambios. Recarga la página antes de continuar.')
          if (response.status === 413) throw new Error('El contenido supera el límite permitido.')
          throw new Error('No se pudo publicar. Tus cambios siguen en pantalla; intenta nuevamente.')
        }
        version.current = payload.version
        if (publishingRevision === revision.current) {
          dirty.current = false
          setHasUnsavedChanges(false)
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo publicar.'
        setSaveError(message)
        throw err
      } finally {
        pendingSaves.current = Math.max(0, pendingSaves.current - 1)
        if (pendingSaves.current === 0) setIsSaving(false)
      }
    }
    const nextPromise = saveChain.current.catch(() => undefined).then(run)
    saveChain.current = nextPromise
    return nextPromise
  }, [loadRemoteContent])

  const saveToStorage = useCallback(() => enqueueSave(), [enqueueSave])

  const commitData = useCallback(
    (updater: (prev: CustomizerData) => CustomizerData) => {
      updateData(updater)
      return enqueueSave()
    },
    [updateData, enqueueSave],
  )

  const resetData = () => updateData(() => DEFAULT_CUSTOMIZER_DATA)

  useEffect(() => {
    if (!isCustomizerOpen) return
    const timer = window.setTimeout(() => {
      void refreshMessages()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [isCustomizerOpen, activeSection, refreshMessages])

  const addMessage = async (msg: Omit<ContactSubmission, 'id' | 'date'> & { website?: string }) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(msg),
    })
    if (!response.ok) {
      if (response.status === 429) throw new Error('Has enviado varias consultas. Espera un minuto antes de volver a intentar.')
      if (response.status === 400) throw new Error('Revisa los datos del formulario y tu correo electrónico.')
      throw new Error('No se pudo registrar tu consulta. Intenta nuevamente o escríbenos por WhatsApp.')
    }
    const payload = await response.json()
    if (payload.ok !== true) throw new Error('No se pudo confirmar el registro de tu consulta. Intenta nuevamente.')
  }

  // Listen to customizer URL triggers
  useEffect(() => {
    const checkUrl = () => {
      const p = window.location.pathname.toLowerCase()
      const s = window.location.search.toLowerCase()
      if (hasEditorSession() && (p.startsWith('/personalizar') || s.includes('customize'))) {
        setIsCustomizerOpen(true)
      }
    }
    window.addEventListener('popstate', checkUrl)
    return () => window.removeEventListener('popstate', checkUrl)
  }, [])

  return (
    <CustomizerContext.Provider
      value={{
        data,
        updateData,
        commitData,
        resetData,
        saveToStorage,
        isSaving,
        saveError,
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
        addMessage,
      }}
    >
      {children}
    </CustomizerContext.Provider>
  )
}

export function useCustomizer() {
  const ctx = useContext(CustomizerContext)
  if (!ctx) throw new Error('useCustomizer must be used within CustomizerProvider')
  return ctx
}
