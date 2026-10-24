import { useState, useEffect, createContext, useContext } from 'react'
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

export interface CoursePhoto {
  name: string
  tutor: string
}

export interface CourseYear {
  year: string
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

const DEFAULT_COURSE_ROWS: CoursePhoto[] = [
  { name: 'NT1', tutor: 'Profesor jefe' },
  { name: 'NT2', tutor: 'Profesor jefe' },
  { name: '1° Básico', tutor: 'Profesor jefe' },
  { name: '2° Básico', tutor: 'Profesor jefe' },
  { name: '3° Básico', tutor: 'Profesor jefe' },
  { name: '4° Básico', tutor: 'Profesor jefe' },
  { name: '5° Básico', tutor: 'Profesor jefe' },
  { name: '6° Básico', tutor: 'Profesor jefe' },
  { name: '7° Básico', tutor: 'Profesor jefe' },
  { name: '8° Básico', tutor: 'Profesor jefe' },
  { name: 'III° Medio · Gastronomía', tutor: 'Profesor jefe' },
  { name: 'III° Medio · Recursos Humanos', tutor: 'Profesor jefe' },
  { name: 'III° Medio · Contabilidad', tutor: 'Profesor jefe' },
  { name: 'IV° Medio · Gastronomía', tutor: 'Profesor jefe' },
  { name: 'IV° Medio · Recursos Humanos', tutor: 'Profesor jefe' },
  { name: 'IV° Medio · Contabilidad', tutor: 'Profesor jefe' },
  { name: 'Vespertino · Cuidados del Adulto Mayor', tutor: 'Profesor jefe' },
  { name: 'Vespertino · Manipulación de Alimentos', tutor: 'Profesor jefe' },
]

function defaultCourseYears(): CourseYear[] {
  return ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'].map(
    year => ({
      year,
      courses: DEFAULT_COURSE_ROWS.map(row => ({ ...row })),
    }),
  )
}

function cleanCourseYears(value: unknown): CourseYear[] {
  if (!Array.isArray(value)) return defaultCourseYears()
  const years = value
    .filter((item): item is CourseYear => !!item && typeof item.year === 'string')
    .map(item => ({
      year: item.year.trim().slice(0, 12),
      courses: Array.isArray(item.courses)
        ? item.courses
            .filter(
              (course): course is CoursePhoto =>
                !!course && typeof course.name === 'string' && typeof course.tutor === 'string',
            )
            .map(course => ({ name: course.name, tutor: course.tutor }))
            .slice(0, 24)
        : [],
    }))
    .filter(item => item.year)
    .slice(0, 12)
  return years.length > 0 ? years : defaultCourseYears()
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

const DEFAULT_MESSAGES: ContactSubmission[] = [
  {
    id: 'msg-1',
    date: '12 Oct 2026, 10:15',
    nombre: 'María José',
    apellido: 'Soto',
    email: 'mjsoto@gmail.com',
    telefono: '+56 9 8765 4321',
    asunto: 'Admisión 2027',
    mensaje: 'Hola, quisiera consultar por vacantes para 1° Medio Técnico Profesional en Gastronomía.',
  },
  {
    id: 'msg-2',
    date: '12 Oct 2026, 14:40',
    nombre: 'Carlos',
    apellido: 'Riquelme',
    email: 'criquelme@outlook.cl',
    telefono: '+56 9 5432 1098',
    asunto: 'Agendar visita',
    mensaje: 'Estimados, nos gustaría agendar una visita guiada al colegio en San José de la Estrella #603.',
  },
]

const STORAGE_KEY = 'lc_wp_customizer_data_v1'

/** Textos por defecto antiguos: si siguen guardados tal cual (nadie los editó), se cambian por los nuevos. */
const OLD_DEFAULTS: Partial<Record<keyof CustomizerData, string>> = {
  addressMain: 'Gral. Arriagada #752, La Florida',
  schedule: 'Lunes a Viernes: 08:00 a 17:30 hrs',
  scheduleShort: 'Lun–Vie: 08:00–18:00',
  nivelesKicker: 'Excelencia & Vocación',
  dirHeading: 'Palabras de Rectoría',
  rectorRole: 'Rector & Sostenedor Institucional',
  whatsapp: '56222823235',
  collegeName: 'London College',
  facebook: '#',
  dirP2:
    'Es un honor darles la más cálida bienvenida al Centro Educacional London College. Durante más de tres décadas, nuestra vocación ha sido brindar una educación pública de excelencia, formativa, inclusiva y con un profundo sentido de pertenencia.',
  ctaHeading: 'Sé Parte de la Familia London College',
  galeriaSubheading:
    'Recorre nuestras aulas, talleres técnico-profesionales, ceremonias y actividades formativas. Haz clic en cualquier fotografía para verla en detalle, editar su descripción o dejar un comentario.',
}
const MESSAGES_KEY = 'lc_wp_messages_v1'

function loadCustomizerData(): CustomizerData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return DEFAULT_CUSTOMIZER_DATA

    const parsed = JSON.parse(saved) as Partial<CustomizerData>
    for (const [key, oldValue] of Object.entries(OLD_DEFAULTS)) {
      if (parsed[key as keyof CustomizerData] === oldValue) delete parsed[key as keyof CustomizerData]
    }
    const storedNiveles = Array.isArray(parsed.niveles) ? parsed.niveles : []
    const niveles =
      storedNiveles.length >= DEFAULT_CUSTOMIZER_DATA.niveles.length
        ? storedNiveles.map(nivel =>
            nivel.title === 'Párvulos'
              ? { ...nivel, title: 'Enseñanza Pre Básica', tag: DEFAULT_CUSTOMIZER_DATA.niveles[0].tag }
              : nivel,
          )
        : DEFAULT_CUSTOMIZER_DATA.niveles

    const stats =
      Array.isArray(parsed.stats) && parsed.stats.length === DEFAULT_CUSTOMIZER_DATA.stats.length
        ? (parsed.stats.map(stat =>
            stat.label === 'Especialidades TP'
              ? { ...stat, label: 'Modalidades TP' }
              : stat.label === 'Sedes en La Florida'
                ? { n: '30+', label: 'Años en La Florida' }
                : stat,
          ) as CustomizerData['stats'])
        : DEFAULT_CUSTOMIZER_DATA.stats

    const galeria =
      Array.isArray(parsed.galeria) && parsed.galeria.length > 0
        ? parsed.galeria.map(item => ({
            ...item,
            category: item.category === 'Especialidades TP' ? 'Modalidades TP' : item.category,
            title: item.title.replaceAll('London College', 'Colegio London'),
            desc: item.desc.replaceAll('London College', 'Colegio London'),
            comments: Array.isArray(item.comments)
              ? item.comments.map(comment => ({
                  ...comment,
                  role: comment.role.replaceAll('London College', 'Colegio London'),
                  text: comment.text.replaceAll('London College', 'Colegio London'),
                }))
              : item.comments,
          }))
        : DEFAULT_CUSTOMIZER_DATA.galeria

    const oldSlideSubtitles = [
      'Institución 100% gratuita. Básica, Media y Educación de Adultos.',
      'Institución 100% gratuita. Párvulos NT1 y NT2, Básica, Media y Educación de Adultos.',
    ]
    const oldSlideTitles = [
      'Educación\nHumanista Laica',
      'Educación Científico-Humanista\ny Técnico-Profesional',
      'Educación Científico-Humanista y Técnico-Profesional',
    ]
    const slides =
      Array.isArray(parsed.slides) && parsed.slides.length === DEFAULT_CUSTOMIZER_DATA.slides.length
        ? (parsed.slides.map((slide, i) =>
            oldSlideSubtitles.includes(slide.subtitle) || oldSlideTitles.includes(slide.title)
              ? {
                  ...slide,
                  title: oldSlideTitles.includes(slide.title) ? DEFAULT_CUSTOMIZER_DATA.slides[i].title : slide.title,
                  subtitle: oldSlideSubtitles.includes(slide.subtitle)
                    ? DEFAULT_CUSTOMIZER_DATA.slides[i].subtitle
                    : slide.subtitle,
                }
              : slide,
          ) as CustomizerData['slides'])
        : DEFAULT_CUSTOMIZER_DATA.slides

    const botQuestions = Array.isArray(parsed.botQuestions)
      ? parsed.botQuestions
          .filter(
            (item): item is BotQuestion =>
              !!item && typeof item.question === 'string' && typeof item.answer === 'string',
          )
          .map(item => ({ question: item.question, answer: item.answer }))
          .slice(0, 8)
      : []

    const sellos = Array.isArray(parsed.sellos)
      ? parsed.sellos
          .filter(
            (item): item is SelloConfig =>
              !!item && typeof item.title === 'string' && typeof item.text === 'string',
          )
          .map(item => ({ title: item.title, text: item.text }))
      : []

    return {
      ...DEFAULT_CUSTOMIZER_DATA,
      ...parsed,
      niveles,
      stats,
      galeria,
      slides,
      sellos: sellos.length > 0 ? sellos : DEFAULT_CUSTOMIZER_DATA.sellos,
      botQuestions: botQuestions.length > 0 ? botQuestions : DEFAULT_CUSTOMIZER_DATA.botQuestions,
      logoSize: parsed.logoSize === 'sm' || parsed.logoSize === 'lg' ? parsed.logoSize : 'md',
      ctaLogoSize: parsed.ctaLogoSize === 'sm' || parsed.ctaLogoSize === 'lg' ? parsed.ctaLogoSize : 'md',
      socialRailPlace:
        parsed.socialRailPlace === 'top' || parsed.socialRailPlace === 'bottom' ? parsed.socialRailPlace : 'center',
      courseYearsHeading:
        typeof parsed.courseYearsHeading === 'string' && parsed.courseYearsHeading.trim()
          ? parsed.courseYearsHeading
          : DEFAULT_CUSTOMIZER_DATA.courseYearsHeading,
      courseYearsLabel:
        typeof parsed.courseYearsLabel === 'string' && parsed.courseYearsLabel.trim()
          ? parsed.courseYearsLabel
          : DEFAULT_CUSTOMIZER_DATA.courseYearsLabel,
      courseYears: cleanCourseYears(parsed.courseYears),
    }
  } catch {
    return DEFAULT_CUSTOMIZER_DATA
  }
}

interface CustomizerContextState {
  data: CustomizerData
  updateData: (updater: (prev: CustomizerData) => CustomizerData) => void
  resetData: () => void
  saveToStorage: () => void
  hasUnsavedChanges: boolean
  isCustomizerOpen: boolean
  setIsCustomizerOpen: (open: boolean) => void
  activeSection: string | null
  setActiveSection: (sec: string | null) => void
  messages: ContactSubmission[]
  addMessage: (msg: Omit<ContactSubmission, 'id' | 'date'>) => void
}

const CustomizerContext = createContext<CustomizerContextState | null>(null)

export function CustomizerProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CustomizerData>(loadCustomizerData)

  const [messages, setMessages] = useState<ContactSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(MESSAGES_KEY)
      if (saved) return JSON.parse(saved)
    } catch {
      // ignore
    }
    return DEFAULT_MESSAGES
  })

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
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

  const updateData = (updater: (prev: CustomizerData) => CustomizerData) => {
    setData(prev => {
      const next = updater(prev)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
    setHasUnsavedChanges(true)
  }

  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      setHasUnsavedChanges(false)
    } catch {
      // ignore
    }
  }

  const resetData = () => {
    setData(DEFAULT_CUSTOMIZER_DATA)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    setHasUnsavedChanges(false)
  }

  const addMessage = (msg: Omit<ContactSubmission, 'id' | 'date'>) => {
    const newEntry: ContactSubmission = {
      ...msg,
      id: 'msg-' + Date.now(),
      date: new Date().toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }
    setMessages(prev => {
      const next = [newEntry, ...prev]
      try {
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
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
        resetData,
        saveToStorage,
        hasUnsavedChanges,
        isCustomizerOpen,
        setIsCustomizerOpen,
        activeSection,
        setActiveSection,
        messages,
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
