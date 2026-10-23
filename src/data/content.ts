import {
  BookOpen,
  GraduationCap,
  Users,
  Heart,
  Star,
  Shield,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Hero Carousel Slides                                               */
/* ------------------------------------------------------------------ */

export const SLIDES = [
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
]

/* ------------------------------------------------------------------ */
/*  Niveles Educativos                                                 */
/* ------------------------------------------------------------------ */

export const NIVELES = [
  {
    icon: Heart,
    title: 'Enseñanza Pre Básica',
    desc: 'Educación Parvularia para NT1 y NT2, con juego, lenguaje y un ambiente seguro antes de 1° Básico.',
    color: '#0F6E56',
    img: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
  },
  {
    icon: BookOpen,
    title: 'Enseñanza Básica',
    desc: 'Formación inicial con metodologías participativas, en un ambiente seguro y acogedor para nuestros estudiantes.',
    color: '#1B3A6B',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
  },
  {
    icon: GraduationCap,
    title: 'Enseñanza Media',
    desc: 'Formación Técnico-Profesional en 3 modalidades: Gastronomía, RRHH y Contabilidad.',
    color: '#C41E24',
    img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
  },
  {
    icon: Users,
    title: 'Formación de Adultos',
    desc: 'Jornada vespertina con nivelación de estudios y 2 especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.',
    color: '#D4A843',
    img: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&q=80',
  },
]

/* ------------------------------------------------------------------ */
/*  Sellos Educativos                                                  */
/* ------------------------------------------------------------------ */

export const SELLOS = [
  { icon: Heart, title: 'Acogedora y Familiar', text: 'Comunidad que fomenta el sentimiento de pertenencia, donde todos son bienvenidos.' },
  { icon: Star, title: 'Calidad Académica', text: 'Sólida formación con desarrollo de habilidades sociales, afectivas e intelectuales.' },
  { icon: Shield, title: 'Compromiso', text: 'Seguimiento y apoyo continuo en toda la trayectoria escolar de cada estudiante.' },
  { icon: Users, title: 'Comunidad Participativa', text: 'Protagonismo a través de cultura, arte, deporte, talentos y concursos.' },
]

/* ------------------------------------------------------------------ */
/*  Navigation Links                                                   */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { label: 'Inicio', href: '/', route: 'home' as const },
  { label: 'Corporación', href: '/corporacion', route: 'corporacion' as const },
  { label: 'Admisión', href: '/admision', route: 'admision' as const },
  { label: 'Sellos', href: '/sellos', route: 'sellos' as const },
  { label: 'PIE', href: '/pie', route: 'pie' as const },
  { label: 'Comunidad', href: '/comunidad', route: 'comunidad' as const },
  { label: 'Galería', href: '/galeria', route: 'galeria' as const },
  { label: 'Contacto', href: '/contacto', route: 'contacto' as const },
]

/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */

export const STATS = [
  { n: '550+', label: 'Alumnos' },
  { n: '3', label: 'Modalidades TP' },
  { n: '75+', label: 'Profesionales' },
  { n: '30+', label: 'Años en La Florida' },
]

/* ------------------------------------------------------------------ */
/*  Quick Access                                                       */
/* ------------------------------------------------------------------ */

export const QUICK_ACCESS = [
  { label: 'UTP', icon: BookOpen, color: 'from-[#1B3A6B] to-[#2a5490]' },
  { label: 'Estudiantes', icon: GraduationCap, color: 'from-[#C41E24] to-[#e03038]' },
  { label: 'Convivencia', icon: Heart, color: 'from-[#1B3A6B] to-[#2a5490]' },
  { label: 'Apoderados', icon: Users, color: 'from-[#C41E24] to-[#e03038]' },
]
