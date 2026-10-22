import {
  ArrowRight,
  Building2,
  GraduationCap,
  Heart,
  Users,
  Phone,
  Target,
  Eye,
  Award,
  MapPin,
  Briefcase,
  CheckCircle2,
  FileText,
  Sparkles,
  ShieldCheck,
  Clock,
  BookOpen,
} from 'lucide-react'
import { useTheme, type AppRoute } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'

interface PageBannerProps {
  breadcrumb: string
  badge: string
  title: string
  subtitle: string
}

export function PageBanner({ breadcrumb, badge, title, subtitle }: PageBannerProps) {
  const { navigate, logoShieldSrc, wireframe } = useTheme()
  const { data } = useCustomizer()

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0A192F] via-[#0D2240] to-[#1B3A6B] text-white py-14 sm:py-20 border-b border-amber-400/20">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#C41E24]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-300 mb-5">
          <button
            onClick={() => navigate('home')}
            className="hover:text-amber-300 transition-colors cursor-pointer font-medium"
          >
            Inicio
          </button>
          <span className="text-slate-500">/</span>
          <span className="text-amber-300 font-semibold">{breadcrumb}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-amber-400/30 rounded-full px-3.5 py-1 text-xs font-semibold text-amber-300 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>
            <h1 className="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-3">
              {title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-200 font-light leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 shrink-0">
            <img
              src={logoShieldSrc}
              alt={data.collegeName}
              className={`w-14 h-14 object-contain drop-shadow-md ${wireframe ? 'grayscale' : ''}`}
            />
            <div>
              <div className="font-serif-prestige font-bold text-sm text-white">{data.collegeName}</div>
              <div className="text-[11px] text-amber-300 font-medium">{data.heroBadge1}</div>
              <div className="text-[11px] text-slate-300">{data.locationShort}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  1. HOME INSTITUTIONAL HUB (Links to all pages)                    */
/* ------------------------------------------------------------------ */

export function HomeInstitutionalHub() {
  const { bgCard, text1, text2, border, navigate, dark } = useTheme()
  const { data } = useCustomizer()

  const pages: {
    route: AppRoute
    title: string
    tag: string
    desc: string
    icon: typeof Building2
    accent: string
  }[] = [
    {
      route: 'corporacion',
      title: 'Corporación & Dirección',
      tag: 'Nuestra Identidad',
      desc: 'Conoce las palabras de Dirección, nuestra historia desde 1990, misión, visión y nuestra sede en La Florida.',
      icon: Building2,
      accent: 'from-[#1B3A6B] to-[#0D2240]',
    },
    {
      route: 'admision',
      title: `Admisión ${data.admissionYear} & Niveles`,
      tag: '100% Gratuito · SAE',
      desc: 'Pre Básica (NT1 y NT2), Enseñanza Básica, Media Técnico-Profesional (3 modalidades) y Educación de Adultos vespertina.',
      icon: GraduationCap,
      accent: 'from-[#C41E24] to-[#961217]',
    },
    {
      route: 'sellos',
      title: 'Sellos Educativos (PEI)',
      tag: 'Pilares Formativos',
      desc: 'Descubre los 4 sellos institucionales, el Programa de Integración Escolar (PIE) y formación ciudadana.',
      icon: Heart,
      accent: 'from-[#D4A843] to-[#b5892b]',
    },
    {
      route: 'pie',
      title: 'Programa de Integración (PIE)',
      tag: 'Educación Inclusiva',
      desc: 'Apoyo a estudiantes con Necesidades Educativas Especiales desde Pre Básica hasta IV° Medio, con equipo multidisciplinario.',
      icon: ShieldCheck,
      accent: 'from-[#0F6E56] to-[#1B3A6B]',
    },
    {
      route: 'comunidad',
      title: 'Comunidad & Portales',
      tag: 'Accesos Directos',
      desc: 'Portales de UTP, Estudiantes, Convivencia Escolar, Apoderados y descarga de reglamentos oficiales.',
      icon: Users,
      accent: 'from-[#1B3A6B] to-[#2a5490]',
    },
    {
      route: 'galeria',
      title: 'Galería de Imágenes',
      tag: 'Fotos & Comentarios',
      desc: 'Miniaturas con bordes redondeados, actividades escolares, talleres TP y opción de comentar cada descripción.',
      icon: Sparkles,
      accent: 'from-[#D4A843] to-[#C41E24]',
    },
    {
      route: 'contacto',
      title: 'Contacto & Ubicación',
      tag: 'Atención Apoderados',
      desc: 'Formulario directo a Secretaría Académica, teléfonos, WhatsApp institucional, horarios y mapa de ubicación.',
      icon: Phone,
      accent: 'from-[#C41E24] to-[#1B3A6B]',
    },
  ]

  return (
    <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2.5 text-[#C41E24]">
            Recorrido Institucional Multipágina
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
            Explora Cada Área de Nuestro Colegio
          </h2>
          <p className={`mt-3 text-sm sm:text-base max-w-2xl mx-auto font-light ${text2}`}>
            Navega por nuestras páginas dedicadas para conocer en detalle el proyecto educativo, proceso de admisión, galería visual, portales de la comunidad y canales de atención.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map(p => {
            const Icon = p.icon
            return (
              <button
                key={p.route}
                onClick={() => navigate(p.route)}
                className={`group text-left rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between cursor-pointer ${border} ${bgCard}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.accent} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className={`font-serif-prestige text-lg font-bold mb-2 group-hover:text-[#C41E24] transition-colors ${text1}`}>
                    {p.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${text2}`}>
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs font-bold text-[#C41E24]">
                  <span>Ir a la página</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  2. CORPORACIÓN: Misión, Visión, Historia y Sedes                  */
/* ------------------------------------------------------------------ */

export function CorporacionMisionVision() {
  const { bg, bgCard, text1, text2, border } = useTheme()
  const { data } = useCustomizer()

  return (
    <section className={`py-20 transition-colors duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Misión, Visión y Valores */}
        <div>
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Horizonte Institucional
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              Misión, Visión y Compromiso Público
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            <div className={`rounded-3xl p-8 border shadow-sm ${border} ${bgCard}`}>
              <div className="w-12 h-12 rounded-2xl bg-[#1B3A6B]/10 dark:bg-amber-400/10 flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#1B3A6B] dark:text-amber-400" />
              </div>
              <h3 className={`font-serif-prestige text-xl font-bold mb-3 ${text1}`}>Nuestra Misión</h3>
              <p className={`text-sm leading-relaxed ${text2}`}>
                Brindar una educación humanista, laica y técnico-profesional de excelencia, 100% gratuita e inclusiva, formando personas íntegras con pensamiento crítico, valores cívicos y competencias para continuar estudios superiores o integrarse con éxito al mundo laboral.
              </p>
            </div>

            <div className={`rounded-3xl p-8 border shadow-sm ${border} ${bgCard}`}>
              <div className="w-12 h-12 rounded-2xl bg-[#C41E24]/10 flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-[#C41E24]" />
              </div>
              <h3 className={`font-serif-prestige text-xl font-bold mb-3 ${text1}`}>Nuestra Visión</h3>
              <p className={`text-sm leading-relaxed ${text2}`}>
                Consolidarnos en la comuna de La Florida y la Región Metropolitana como una corporación educacional referente en formación valórica, convivencia acogedora e innovación pedagógica desde Pre Básica hasta la Formación de Adultos.
              </p>
            </div>

            <div className={`rounded-3xl p-8 border shadow-sm ${border} ${bgCard}`}>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-5">
                <Award className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className={`font-serif-prestige text-xl font-bold mb-3 ${text1}`}>Gratuidad &amp; Tradición</h3>
              <p className={`text-sm leading-relaxed ${text2}`}>
                Con más de 30 años de servicio continuo desde 1990 y reconocimiento oficial del Ministerio de Educación ({data.footerRbd}), garantizamos educación 100% libre de copago para todas nuestras familias.
              </p>
            </div>
          </div>
        </div>

        {/* Nuestra Sede en La Florida */}
        <div className={`rounded-3xl p-8 sm:p-10 border ${border} ${bgCard}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C41E24]">Infraestructura en La Florida</span>
              <h3 className={`font-serif-prestige text-2xl sm:text-3xl font-extrabold mt-1 ${text1}`}>
                Nuestra Sede Educacional
              </h3>
            </div>
            <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 self-start">
              San José de la Estrella · La Florida
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B3A6B] text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`font-serif-prestige font-bold text-base ${text1}`}>Sede Central London College</h4>
                <p className="text-xs text-[#C41E24] font-semibold">{data.addressMain}</p>
              </div>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${text2}`}>
              Un solo campus para Enseñanza Pre Básica (NT1 y NT2), Básica (1° a 8°), Media Técnico-Profesional (Gastronomía, RRHH y Contabilidad) y jornada vespertina de Adultos (Cuidados del Adulto Mayor y Manipulación de Alimentos), con apoyo del Programa de Integración Escolar (PIE).
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  3. ADMISIÓN: Modalidades TP, especialidades vespertinas y SAE     */
/* ------------------------------------------------------------------ */

export function AdmisionEspecialidadesSAE() {
  const { dark, bgCard, text1, text2, border } = useTheme()

  const modalidades = [
    {
      title: 'Gastronomía',
      mencion: 'Modalidad Cocina Internacional y Pastelería',
      desc: 'Formación práctica en talleres gastronómicos equipados, higiene e inocuidad alimentaria, producción culinaria y gestión de servicios de alimentación.',
      campo: 'Hoteles, restaurantes, casinos corporativos, banquetería y emprendimiento gastronómico.',
    },
    {
      title: 'Administración (RRHH)',
      mencion: 'Modalidad Recursos Humanos',
      desc: 'Desarrollo de competencias en legislación laboral, cálculo de remuneraciones, selección y bienestar de personal, y herramientas digitales de gestión empresarial.',
      campo: 'Departamentos de personas, empresas públicas y privadas, consultoras y gestión administrativa.',
    },
    {
      title: 'Contabilidad',
      mencion: 'Modalidad Financiera y Tributaria',
      desc: 'Dominio de procesos contables, normativa tributaria chilena, estados financieros, facturación electrónica y software ERP de gestión contable.',
      campo: 'Estudios contables, áreas de finanzas, auditoría, banca e instituciones comerciales.',
    },
  ]

  const especialidadesNoche = [
    {
      title: 'Cuidados del Adulto Mayor',
      mencion: 'Especialidad vespertina',
      desc: 'Acompañamiento en el cuidado cotidiano de personas mayores: higiene, alimentación, movilidad y trato digno, en horario de noche.',
      campo: 'Hogares, residencias, programas comunitarios y apoyo domiciliario.',
    },
    {
      title: 'Manipulación de Alimentos',
      mencion: 'Especialidad vespertina',
      desc: 'Higiene, inocuidad y manipulación segura de alimentos para quienes trabajan o quieren trabajar en servicios de alimentación.',
      campo: 'Casinos, cocinas de servicio, alimentación colectiva y emprendimientos del rubro.',
    },
  ]

  return (
    <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div>
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Enseñanza Media Técnico-Profesional
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              Nuestras 3 Modalidades Técnico-Profesionales
            </h2>
            <p className={`mt-3 text-sm sm:text-base max-w-2xl mx-auto font-light ${text2}`}>
              En III° y IV° Medio la formación Técnico-Profesional se organiza en modalidades, reconocidas por el MINEDUC, con práctica profesional.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {modalidades.map(esp => (
              <div key={esp.title} className={`rounded-3xl p-7 border shadow-sm flex flex-col justify-between ${border} ${bgCard}`}>
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C41E24] to-[#961217] text-white flex items-center justify-center mb-5 shadow-md">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">{esp.mencion}</span>
                  <h3 className={`font-serif-prestige text-xl font-bold mt-1 mb-3 ${text1}`}>{esp.title}</h3>
                  <p className={`text-sm leading-relaxed mb-5 ${text2}`}>{esp.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">Campo Laboral &amp; Continuidad</div>
                  <p className={`text-xs leading-relaxed ${text2}`}>{esp.campo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Jornada Vespertina
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              2 Especialidades en la Noche
            </h2>
            <p className={`mt-3 text-sm sm:text-base max-w-2xl mx-auto font-light ${text2}`}>
              En la noche también se imparten dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">
            {especialidadesNoche.map(esp => (
              <div key={esp.title} className={`rounded-3xl p-7 border shadow-sm flex flex-col justify-between ${border} ${bgCard}`}>
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1B3A6B] to-[#0D2240] text-white flex items-center justify-center mb-5 shadow-md">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">{esp.mencion}</span>
                  <h3 className={`font-serif-prestige text-xl font-bold mt-1 mb-3 ${text1}`}>{esp.title}</h3>
                  <p className={`text-sm leading-relaxed mb-5 ${text2}`}>{esp.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">Campo Laboral &amp; Continuidad</div>
                  <p className={`text-xs leading-relaxed ${text2}`}>{esp.campo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requisitos y Documentación */}
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#0A192F] to-[#1B3A6B] text-white border border-amber-400/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Matrícula 100% Gratuita</span>
              <h3 className="font-serif-prestige text-2xl sm:text-3xl font-extrabold mt-2 mb-3">
                Documentación para Postulación y Matrícula
              </h3>
              <p className="text-sm text-slate-200 font-light leading-relaxed">
                Nuestro equipo de Admisión acompaña a cada familia en el proceso del Sistema de Admisión Escolar (SAE) y en la matrícula directa para Educación de Adultos.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {[
                'Certificado de Nacimiento para matrícula (gratuito en Registro Civil)',
                'Certificado anual de estudios del último curso aprobado',
                'Comprobante de postulación SAE (para Pre Básica, Básica y Media diurna)',
                'Cédula de identidad del estudiante y del apoderado titular',
              ].map((req, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-white/90 leading-relaxed">{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  4. SELLOS: Proyecto Educativo (PEI) y Apoyo PIE                   */
/* ------------------------------------------------------------------ */

export function SellosPilaresPEI() {
  const { bg, bgCard, text1, text2, border } = useTheme()

  const pilares = [
    {
      title: 'Programa de Integración Escolar (PIE)',
      desc: 'Equipo multidisciplinario de educadores diferenciales, psicólogos, fonoaudiólogos y psicopedagogos que acompañan el aprendizaje dentro y fuera del aula.',
      icon: ShieldCheck,
    },
    {
      title: 'Convivencia Escolar & Buen Trato',
      desc: 'Protocolos preventivos, mediación escolar y talleres socioemocionales que aseguran un clima de respeto, acogida y seguridad para cada estudiante.',
      icon: Heart,
    },
    {
      title: 'Formación Ciudadana y Laica',
      desc: 'Promovemos el pluralismo, la democracia estudiantil, el respeto a la diversidad y el compromiso con el entorno social y medioambiental de La Florida.',
      icon: Users,
    },
    {
      title: 'Vida Saludable, Arte y Deporte',
      desc: 'Academias extraprogramáticas deportivas, artísticas, musicales y científicas que potencian los talentos e intereses personales de nuestros alumnos.',
      icon: Sparkles,
    },
  ]

  return (
    <section className={`py-20 transition-colors duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
            Proyecto Educativo Institucional (PEI)
          </p>
          <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
            Acompañamiento Integral en Toda la Trayectoria
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {pilares.map(p => {
            const Icon = p.icon
            return (
              <div key={p.title} className={`rounded-3xl p-7 border shadow-sm flex items-start gap-5 ${border} ${bgCard}`}>
                <div className="w-12 h-12 rounded-2xl bg-[#1B3A6B] text-amber-300 flex items-center justify-center shrink-0 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`font-serif-prestige text-lg font-bold mb-2 ${text1}`}>{p.title}</h3>
                  <p className={`text-sm leading-relaxed ${text2}`}>{p.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  5. COMUNIDAD: Documentos Oficiales y Estamentos                   */
/* ------------------------------------------------------------------ */

export function ComunidadDocumentosEstamentos() {
  const { dark, bgCard, text1, text2, border, navigate } = useTheme()

  const docs = [
    {
      title: 'Proyecto Educativo Institucional (PEI)',
      category: 'Documento Rector MINEDUC',
      desc: 'Principios pedagógicos, misión, visión, sellos educativos y perfiles de egreso del establecimiento.',
    },
    {
      title: 'Reglamento Interno y de Convivencia (RICE)',
      category: 'Normativa & Protocolos',
      desc: 'Derechos y deberes de la comunidad escolar, normas de buena convivencia y protocolos de actuación.',
    },
    {
      title: 'Reglamento de Evaluación y Promoción',
      category: 'Decreto 67 MINEDUC',
      desc: 'Criterios de evaluación formativa y sumativa, requisitos de asistencia y promoción escolar.',
    },
    {
      title: 'Plan de Mejoramiento Educativo (PME)',
      category: 'Gestión Pedagógica',
      desc: 'Acciones estratégicas en gestión pedagógica, liderazgo, convivencia escolar y recursos educativos.',
    },
  ]

  return (
    <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div>
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Transparencia &amp; Normativa Escolar
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              Reglamentos y Documentación Oficial
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {docs.map(d => (
              <div key={d.title} className={`rounded-3xl p-6 border flex flex-col justify-between ${border} ${bgCard}`}>
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#C41E24]/10 text-[#C41E24] flex items-center justify-center mb-4">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{d.category}</span>
                  <h3 className={`font-serif-prestige text-base font-bold mt-1 mb-2 ${text1}`}>{d.title}</h3>
                  <p className={`text-xs leading-relaxed ${text2}`}>{d.desc}</p>
                </div>
                <button
                  onClick={() => navigate('contacto')}
                  className="mt-5 pt-3 border-t border-slate-100 dark:border-white/10 text-xs font-bold text-[#1B3A6B] dark:text-amber-300 hover:text-[#C41E24] flex items-center justify-between cursor-pointer"
                >
                  <span>Solicitar copia en Secretaría</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Estamentos */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Centro de Estudiantes (CEAL)',
              desc: 'Organización estudiantil democrática que canaliza iniciativas culturales, deportivas y cívicas del alumnado.',
              icon: BookOpen,
            },
            {
              title: 'Centro General de Padres (CGPA)',
              desc: 'Alianza familia-escuela activa que colabora en proyectos comunitarios y bienestar estudiantil.',
              icon: Users,
            },
            {
              title: 'Consejo Escolar',
              desc: 'Instancia consultiva integrada por Dirección, Sostenedor, Docentes, Asistentes, Estudiantes y Apoderados.',
              icon: ShieldCheck,
            },
          ].map(est => {
            const Icon = est.icon
            return (
              <div key={est.title} className={`rounded-2xl p-6 border ${border} bg-slate-50/70 dark:bg-white/[0.03]`}>
                <div className="flex items-center gap-3 mb-2.5">
                  <Icon className="w-5 h-5 text-[#C41E24]" />
                  <h4 className={`font-serif-prestige font-bold text-base ${text1}`}>{est.title}</h4>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${text2}`}>{est.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  6. CONTACTO: Detalle de Sedes y Horarios                          */
/* ------------------------------------------------------------------ */

export function ContactoSedesGrid() {
  const { dark, bgCard, text1, text2, border } = useTheme()
  const { data } = useCustomizer()

  return (
    <section className={`py-16 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'} border-t ${border}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className={`rounded-3xl p-6 border ${border} ${bgCard}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B3A6B] text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-serif-prestige font-bold text-base ${text1}`}>Sede Central London College</h3>
                <p className="text-xs text-[#C41E24] font-semibold">Pre Básica a IV° Medio · Vespertino</p>
              </div>
            </div>
            <p className={`text-sm font-medium mb-1 ${text1}`}>{data.addressMain}</p>
            <p className={`text-xs ${text2}`}>Atención de secretaría, inspectoría, coordinación PIE y jornada vespertina de Adultos.</p>
          </div>

          <div className={`rounded-3xl p-6 border ${border} ${bgCard}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-serif-prestige font-bold text-base ${text1}`}>Horarios de Secretaría</h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Atención Continua</p>
              </div>
            </div>
            <p className={`text-sm font-medium mb-1 ${text1}`}>{data.schedule}</p>
            <p className={`text-xs ${text2}`}>Consultas telefónicas al {data.phone} o al correo {data.email}.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  7. PIE: Programa de Integración Escolar                           */
/* ------------------------------------------------------------------ */

export function ProgramaIntegracionPIE() {
  const { dark, bg, bgCard, text1, text2, border, navigate } = useTheme()
  const { data } = useCustomizer()

  const necesidades = [
    {
      title: 'NEE Transitorias',
      desc: 'Apoyos durante una etapa de la trayectoria escolar.',
      items: [
        'Trastorno Específico del Lenguaje (TEL)',
        'Dificultades Específicas del Aprendizaje (DEA)',
        'Trastorno por Déficit Atencional (TDA/TDAH)',
        'Funcionamiento Intelectual Limítrofe (FIL)',
      ],
    },
    {
      title: 'NEE Permanentes',
      desc: 'Apoyos sostenidos durante toda la escolaridad.',
      items: [
        'Trastorno del Espectro Autista (TEA)',
        'Discapacidad Intelectual',
        'Discapacidad Visual o Auditiva',
        'Discapacidad Motora y Multidéficit',
      ],
    },
  ]

  const equipo = [
    { title: 'Educadoras y Educadores Diferenciales', icon: BookOpen },
    { title: 'Psicología', icon: Heart },
    { title: 'Fonoaudiología', icon: Users },
    { title: 'Coordinación PIE', icon: ShieldCheck },
  ]

  const pasos = [
    { title: 'Detección y Evaluación', desc: 'Evaluación integral con la familia, el equipo PIE y los profesores de aula.' },
    { title: 'Plan de Apoyo Individual', desc: 'Objetivos y apoyos definidos para cada estudiante según sus necesidades.' },
    { title: 'Co-docencia en Aula', desc: 'Profesor de asignatura y educador diferencial trabajan juntos en la sala común.' },
    { title: 'Aula de Recursos', desc: 'Apoyo especializado en grupos pequeños cuando el plan lo requiere.' },
    { title: 'Trabajo con Familias', desc: 'Reuniones periódicas, orientación y seguimiento compartido en el hogar.' },
    { title: 'Reevaluación Anual', desc: 'Revisión de avances para ajustar los apoyos del año siguiente.' },
  ]

  return (
    <>
      <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Educación Inclusiva
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold mb-5 ${text1}`}>
              ¿Qué es el PIE?
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed mb-4 ${text2}`}>
              El Programa de Integración Escolar es una estrategia inclusiva del sistema escolar que entrega apoyos
              adicionales a estudiantes con Necesidades Educativas Especiales (NEE), para que participen y aprendan en
              igualdad de oportunidades junto a sus compañeros.
            </p>
            <p className={`text-sm sm:text-base leading-relaxed ${text2}`}>
              En {data.collegeName} acompañamos a estudiantes desde Pre Básica hasta IV° Medio, trabajando en conjunto con
              docentes, asistentes de la educación y familias.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { n: 'Decreto 170', label: 'Evaluación y diagnóstico de NEE' },
              { n: 'Decreto 83', label: 'Diversificación de la enseñanza' },
              { n: 'NT1 a IV°', label: 'Pre Básica, Básica y Media' },
            ].map(f => (
              <div key={f.n} className={`rounded-3xl p-5 border text-center ${border} ${bgCard}`}>
                <div className="font-serif-prestige text-lg font-extrabold text-[#C41E24]">{f.n}</div>
                <div className={`text-xs mt-1 ${text2}`}>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 transition-colors duration-300 ${bg}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              ¿A Quién Apoyamos?
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              Necesidades Educativas Especiales
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {necesidades.map(n => (
              <div key={n.title} className={`rounded-3xl p-7 border shadow-sm ${border} ${bgCard}`}>
                <h3 className={`font-serif-prestige text-xl font-bold mb-1 ${text1}`}>{n.title}</h3>
                <p className={`text-sm mb-4 ${text2}`}>{n.desc}</p>
                <ul className="space-y-2">
                  {n.items.map(item => (
                    <li key={item} className={`flex items-start gap-2 text-sm ${text2}`}>
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center mb-10">
            <h2 className={`font-serif-prestige text-2xl sm:text-3xl font-extrabold ${text1}`}>Equipo Multidisciplinario</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {equipo.map(e => {
              const Icon = e.icon
              return (
                <div key={e.title} className={`rounded-3xl p-6 border flex items-center gap-4 ${border} ${bgCard}`}>
                  <div className="w-11 h-11 rounded-2xl bg-[#1B3A6B] text-amber-300 flex items-center justify-center shrink-0 shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`font-semibold text-sm ${text1}`}>{e.title}</h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">
              Cómo Trabajamos
            </p>
            <h2 className={`font-serif-prestige text-3xl sm:text-4xl font-extrabold ${text1}`}>
              Acompañamiento Paso a Paso
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pasos.map((p, i) => (
              <div key={p.title} className={`rounded-3xl p-6 border ${border} ${bgCard}`}>
                <div className="text-xs font-bold text-[#C41E24] mb-2">PASO {String(i + 1).padStart(2, '0')}</div>
                <h3 className={`font-serif-prestige text-lg font-bold mb-1.5 ${text1}`}>{p.title}</h3>
                <p className={`text-sm leading-relaxed ${text2}`}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#1B3A6B] to-[#0D2240] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif-prestige text-2xl font-bold">¿Tu hijo o hija necesita apoyo?</h3>
              <p className="text-sm text-white/80 mt-1">
                Escríbenos o llámanos al {data.phone} y la Coordinación PIE te orientará.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('contacto')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C41E24] hover:bg-[#a5181d] font-semibold text-sm transition-colors self-start md:self-auto"
            >
              Contactar Coordinación PIE <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
