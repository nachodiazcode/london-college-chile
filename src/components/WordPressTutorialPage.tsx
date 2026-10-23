import { useState, useEffect } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Printer,
  Sliders,
  Download,
  Presentation,
  FileText,
  CheckCircle2,
  Upload,
  Image as ImageIcon,
  Inbox,
  Sparkles,
} from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useCustomizer } from '../hooks/useCustomizer'

interface TutorialStep {
  num: number
  code: string
  title: string
  subtitle: string
  customizerSection: string | null
  summary: string
  instructions: { badge: string; title: string; detail: string }[]
  tip: string
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    num: 1,
    code: 'PASO 01 · INSTALACIÓN',
    title: 'Subir y Activar el Tema en WordPress',
    subtitle: 'Cómo instalar el archivo london-college-theme.zip en menos de 1 minuto.',
    customizerSection: null,
    summary:
      'El tema ya viene empaquetado con todos los estilos de Tailwind CSS compilados, tipografías institucionales, escudos y plantillas PHP listas para funcionar.',
    instructions: [
      {
        badge: '1',
        title: 'Entra a Apariencia > Temas',
        detail: 'En el menú lateral izquierdo de tu panel WordPress (/wp-admin), haz clic en "Apariencia" y luego en "Temas".',
      },
      {
        badge: '2',
        title: 'Haz clic en "Añadir nuevo tema" > "Subir tema"',
        detail: 'En la parte superior de la pantalla presiona el botón "Subir tema" y selecciona el archivo london-college-theme.zip.',
      },
      {
        badge: '3',
        title: 'Presiona "Instalar ahora" y luego "Activar"',
        detail: 'Una vez activado, la portada de tu sitio mostrará automáticamente el diseño completo de Colegio London.',
      },
    ],
    tip: 'También puedes descargar el archivo london-college-theme.zip directamente desde el botón superior de esta guía.',
  },
  {
    num: 2,
    code: 'PASO 02 · ACCESO AL EDITOR',
    title: 'Abrir el Personalizador en Vivo de Colegio London',
    subtitle: 'Dónde encontrar el panel maestro con las 8 secciones editables del colegio.',
    customizerSection: null,
    summary:
      'No necesitas usar código ni plugins pesados como Elementor. Todo el contenido está centralizado en el Personalizador nativo de WordPress con vista previa instantánea.',
    instructions: [
      {
        badge: '1',
        title: 'Ve a Apariencia > Personalizar',
        detail: 'Desde el menú izquierdo de WordPress o desde la barra superior negra cuando visitas el sitio.',
      },
      {
        badge: '2',
        title: 'Selecciona "🏛️ Colegio London (Editar Plantilla)"',
        detail: 'Verás un panel exclusivo con el escudo del colegio que agrupa las 8 secciones de la página principal.',
      },
      {
        badge: '3',
        title: 'Vista Previa en Tiempo Real',
        detail: 'A la izquierda editas los campos y a la derecha ves exactamente cómo queda antes de guardar.',
      },
    ],
    tip: 'En esta misma web desplegada en Netlify puedes presionar "Probar este paso en vivo" para abrir exactamente este mismo panel.',
  },
  {
    num: 3,
    code: 'PASO 03 · DATOS INSTITUCIONALES',
    title: 'Cambiar Teléfonos, WhatsApp, Correo, Dirección y Mapa',
    subtitle: 'Sección 1: Identidad, Contacto y Pie de Página.',
    customizerSection: 'info',
    summary:
      'Al modificar el teléfono, correo o número de WhatsApp en esta sección, el cambio se actualiza automáticamente en la barra superior (TopBar), en los botones de llamada a la acción, en la sección de Contacto y en el Footer.',
    instructions: [
      {
        badge: '1',
        title: 'Abre "1. Identidad, Contacto y Footer"',
        detail: 'Dentro del panel de Colegio London, haz clic en la primera sección.',
      },
      {
        badge: '2',
        title: 'Edita Teléfono, WhatsApp y Direcciones',
        detail: 'Cambia el teléfono visible (+56 2 2282 3235), el número de WhatsApp (solo dígitos: 56939042370), las preguntas del asistente y la dirección del colegio.',
      },
      {
        badge: '3',
        title: 'Actualiza el Año de Admisión (ej. 2027 → 2028)',
        detail: 'Al cambiar el campo "Año de Admisión", todos los botones y formularios del sitio se actualizan automáticamente.',
      },
    ],
    tip: 'El enlace de Google Maps también es editable pegando cualquier URL de iframe de Google Maps.',
  },
  {
    num: 4,
    code: 'PASO 04 · CARRUSEL HERO',
    title: 'Editar Textos y Fotografías del Carrusel Principal',
    subtitle: 'Sección 2: Hero & Carrusel Principal (3 Diapositivas).',
    customizerSection: 'hero',
    summary:
      'Puedes cambiar el título, subtítulo y la fotografía de fondo de cada una de las 3 diapositivas del carrusel principal, así como el texto del badge "100% Gratuito · Reconocido MINEDUC".',
    instructions: [
      {
        badge: '1',
        title: 'Entra a "2. Hero & Carrusel Principal"',
        detail: 'Encontrarás la configuración de los botones superiores y los bloques Slide 1, Slide 2 y Slide 3.',
      },
      {
        badge: '2',
        title: 'Modifica Título y Subtítulo de cada Slide',
        detail: 'Escribe el nuevo mensaje principal (por ejemplo: "Matrículas Abiertas 2027") y observa el cambio al instante.',
      },
      {
        badge: '3',
        title: 'Haz clic en "Cambiar imagen" para subir una foto propia',
        detail: 'Se abrirá la Biblioteca de Medios de WordPress para subir fotografías reales del colegio o de los estudiantes.',
      },
    ],
    tip: 'Recomendamos usar fotos horizontales de buena iluminación (idealmente 1600×900 px).',
  },
  {
    num: 5,
    code: 'PASO 05 · MÉTRICAS Y OFERTA FORMATIVA',
    title: 'Actualizar Cifras Clave y Tarjetas de Niveles Educativos',
    subtitle: 'Secciones 3 y 4: Estadísticas y Niveles (Pre Básica, Básica, Media TP y Adultos).',
    customizerSection: 'niveles',
    summary:
      'Mantén al día la cantidad de alumnos, profesionales y las características de Enseñanza Básica, Enseñanza Media Técnico-Profesional y Formación de Adultos.',
    instructions: [
      {
        badge: '1',
        title: 'Edita las 4 Métricas en "3. Barra de Estadísticas"',
        detail: 'Modifica el número (ej. "550+") y la etiqueta (ej. "Alumnos") de cada uno de los 4 recuadros dorados.',
      },
      {
        badge: '2',
        title: 'Personaliza cada tarjeta en "4. Oferta Formativa"',
        detail: 'Puedes editar el título, etiqueta superior (badge), descripción, color del ícono y fotografía de Pre Básica, Básica, Media y Adultos.',
      },
      {
        badge: '3',
        title: 'Actualiza las 3 Viñetas (Checks verdes) de cada nivel',
        detail: 'Cada nivel tiene 3 campos de características para destacar menciones TP, talleres o el Programa PIE.',
      },
    ],
    tip: 'Puedes elegir el color institucional exacto de cada nivel con el selector visual de color.',
  },
  {
    num: 6,
    code: 'PASO 06 · DIRECCIÓN, SELLOS Y PORTALES',
    title: 'Modificar Palabras de Dirección, Sellos y Accesos Rápidos',
    subtitle: 'Secciones 5, 6 y 7 del Personalizador.',
    customizerSection: 'director',
    summary:
      'Permite renovar el mensaje de bienvenida de Dirección, su fotografía, los Sellos Educativos y los enlaces directos a plataformas externas (Aula Virtual, UTP, Notas).',
    instructions: [
      {
        badge: '1',
        title: 'Sección "5. Palabras de Dirección"',
        detail: 'Sube la foto oficial del Director(a), edita la cita flotante entre comillas, los párrafos del saludo, nombre y cargo.',
      },
      {
        badge: '2',
        title: 'Sección "6. Sellos Educativos"',
        detail: 'Edita el título y la descripción de cada pilar. En la vista previa puedes agregar o quitar sellos. En WordPress hay campos hasta el sello 12; si el título queda vacío, esa tarjeta no se muestra.',
      },
      {
        badge: '3',
        title: 'Sección "7. Accesos Frecuentes"',
        detail: 'Configura la URL de destino de cada tarjeta (UTP, Estudiantes, Convivencia, Apoderados) hacia tus portales o intranets.',
      },
    ],
    tip: 'Si el colegio contrata una plataforma externa de notas (como Lirmi, Napsis o WebClass), solo debes pegar su enlace en "Acceso 2: Enlace URL".',
  },
  {
    num: 7,
    code: 'PASO 07 · ADMISIÓN Y BANDEJA DE MENSAJES',
    title: 'Editar Pasos de Admisión y Revisar Consultas Recibidas',
    subtitle: 'Sección 8 (CTA) y Bandeja "📩 Mensajes Web" en wp-admin.',
    customizerSection: 'mensajes',
    summary:
      'Además de enviar un correo electrónico a secretaría, cada formulario completado por un apoderado queda respaldado dentro del panel de WordPress.',
    instructions: [
      {
        badge: '1',
        title: 'Edita los 3 Pasos de Admisión en "8. Admisión (CTA)"',
        detail: 'Personaliza los textos de Paso 01 (Postulación SAE), Paso 02 (Recepción & Guía) y Paso 03 (Matrícula Gratuita).',
      },
      {
        badge: '2',
        title: 'Revisa las consultas en el menú "📩 Mensajes Web"',
        detail: 'En el menú izquierdo de WordPress verás el ícono "📩 Mensajes Web" con todas las consultas recibidas ordenadas por fecha.',
      },
      {
        badge: '3',
        title: 'Haz clic en "Publicar" para guardar tus cambios',
        detail: 'En la esquina superior del Personalizador presiona el botón azul "Publicar" para que los cambios queden activos para todo el público.',
      },
    ],
    tip: '¡Haz la prueba! Envía un mensaje en el formulario de contacto del sitio y míralo aparecer en la bandeja de Mensajes Web.',
  },
  {
    num: 8,
    code: 'PASO 08 · GALERÍA DE IMÁGENES (/galeria)',
    title: 'Gestionar la Galería con Thumbnails Redondeados y Comentarios',
    subtitle: 'Sección 9: fotos y comentarios. Sección 11: cursos por año.',
    customizerSection: 'galeria',
    summary:
      'La página Galería de Imágenes (/galeria) cuenta con tarjetas y miniaturas de bordes redondeados elegantes, visor en pantalla completa (Lightbox) y la opción de editar o comentar la descripción de cada fotografía.',
    instructions: [
      {
        badge: '1',
        title: 'Subir o Editar desde "9. Galería de Imágenes"',
        detail: 'En el Personalizador puedes cambiar el título, categoría, descripción y fotografía de cada ítem de la galería.',
      },
      {
        badge: '2',
        title: 'Usa el botón "+ Subir / Agregar Fotografía" en /galeria',
        detail: 'Directamente en la página Galería puedes subir nuevas fotos desde tu computador y redactar su descripción inicial.',
      },
      {
        badge: '3',
        title: 'Edita el pie de foto o comenta en cada tarjeta',
        detail: 'Cada thumbnail redondeado incluye los botones "✏️ Editar texto" y "💬 Comentar descripción" para enriquecer la historia de cada imagen. El visor de la foto se mantiene.',
      },
      {
        badge: '4',
        title: 'Edita los cursos por año en "11. Fotografías por año"',
        detail: 'Bajo la galería está el listado de cursos. Cambia el título y, en cada año, escribe un curso por línea: Nombre | Profesor jefe. Si dejas el año vacío, ese cupo no se muestra.',
      },
    ],
    tip: 'Haz clic sobre cualquier miniatura redondeada de la barra superior ("Vista rápida") para abrir el visor de alta resolución con carrusel.',
  },
]

function AnnotatedScreenshot({ step }: { step: number }) {
  return (
    <div className="rounded-2xl overflow-hidden border-2 border-slate-300 shadow-2xl bg-[#1d2327] text-slate-800 select-none">
      {/* Browser Top Chrome */}
      <div className="bg-[#1d2327] px-4 py-2.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
        </div>
        <div className="bg-black/40 text-slate-300 text-[11px] font-mono px-4 py-1 rounded-md border border-white/10 truncate max-w-md">
          {step === 1
            ? 'tusitio.cl/wp-admin/theme-install.php?browse=upload'
            : step === 7
            ? 'tusitio.cl/wp-admin/edit.php?post_type=lc_mensaje'
            : 'tusitio.cl/wp-admin/customize.php?autofocus[panel]=lc_panel'}
        </div>
        <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
          Vista WordPress 6.7
        </div>
      </div>

      {/* Screen Body */}
      {step === 1 && (
        <div className="grid grid-cols-12 min-h-[340px] bg-[#f0f0f1]">
          {/* WP Left Admin Menu */}
          <div className="col-span-3 bg-[#1d2327] text-slate-300 p-3 space-y-2 text-xs">
            <div className="font-bold text-white pb-2 border-b border-white/10 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2271b1] text-white flex items-center justify-center text-[10px]">W</span>
              <span>Colegio London</span>
            </div>
            <div className="px-2 py-1.5 rounded text-slate-400">Escritorio</div>
            <div className="px-2 py-1.5 rounded text-slate-400">Entradas</div>
            <div className="px-2 py-1.5 rounded text-slate-400">Páginas</div>
            <div className="px-2 py-1.5 rounded bg-[#2271b1] text-white font-bold flex items-center justify-between relative">
              <span>Apariencia</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                1
              </span>
            </div>
            <div className="pl-4 space-y-1 text-[11px]">
              <div className="text-white font-bold">• Temas</div>
              <div className="text-slate-400">• Personalizar</div>
            </div>
          </div>

          {/* WP Theme Upload Content */}
          <div className="col-span-9 p-6 flex flex-col items-center justify-center text-center relative">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-lg font-bold text-slate-800">Añadir temas</span>
              <span className="px-3 py-1 bg-white border border-[#2271b1] text-[#2271b1] text-xs font-bold rounded relative">
                Subir tema
                <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                  2
                </span>
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-4 max-w-md">
              Si tienes un tema en formato .zip, puedes instalarlo u actualizarlo subiéndolo aquí.
            </p>
            <div className="bg-white p-6 rounded-xl border-2 border-dashed border-slate-300 w-full max-w-md shadow-sm space-y-4">
              <div className="flex items-center justify-center gap-2 text-xs bg-slate-50 p-2.5 rounded border border-slate-200">
                <Upload className="w-4 h-4 text-[#2271b1]" />
                <span className="font-mono font-semibold text-slate-700">london-college-theme.zip</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#2271b1] text-white px-5 py-2 rounded font-bold text-xs relative">
                <span>Instalar ahora y Activar</span>
                <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                  3
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-12 min-h-[340px]">
          {/* Customizer Sidebar */}
          <div className="col-span-5 bg-[#f0f0f1] border-r border-slate-300 flex flex-col">
            <div className="bg-white p-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Personalizando</span>
              <span className="bg-[#2271b1] text-white text-[11px] font-bold px-3 py-1 rounded">Publicar</span>
            </div>
            <div className="p-3 bg-white border-b border-slate-200">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Panel Activo</div>
              <div className="text-xs font-bold text-slate-800 flex items-center justify-between mt-0.5">
                <span>🏛️ Colegio London (Editar Plantilla)</span>
                <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                  2
                </span>
              </div>
            </div>
            <div className="divide-y divide-slate-200 bg-white flex-1 text-xs">
              {[
                '1. Identidad, Contacto y Footer',
                '2. Hero & Carrusel Principal',
                '3. Barra de Estadísticas (Métricas)',
                '4. Oferta Formativa (Niveles)',
                '5. Palabras de Dirección',
                '6. Sellos Educativos',
                '7. Accesos Frecuentes',
                '8. Admisión (CTA) y Contacto',
              ].map((item, i) => (
                <div key={i} className="px-3.5 py-2.5 flex items-center justify-between font-semibold text-slate-700">
                  <span>{item}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Live Preview Side */}
          <div className="col-span-7 bg-[#0D2240] text-white p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <img src="/logo-shield-prestige.svg" alt="" className="w-7 h-7" />
                <div>
                  <div className="font-serif-prestige text-xs font-bold">Colegio London</div>
                  <div className="text-[9px] text-amber-400 uppercase tracking-widest">Centro Educacional</div>
                </div>
              </div>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                1
              </span>
            </div>

            <div className="my-auto py-4">
              <span className="inline-block bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] px-2.5 py-0.5 rounded-full mb-2">
                100% Gratuito · Reconocido MINEDUC
              </span>
              <h4 className="font-serif-prestige text-2xl font-extrabold leading-tight mb-2">
                Formando Personas con Valores
              </h4>
              <p className="text-xs text-slate-300">
                Vista previa en vivo: cada cambio a la izquierda se refleja aquí al instante.
              </p>
            </div>

            <div className="bg-black/30 border border-white/15 rounded-xl p-3 flex items-center justify-between text-xs">
              <span>Previsualización Interactiva en Tiempo Real</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow-lg ring-2 ring-white">
                3
              </span>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid grid-cols-12 min-h-[340px]">
          <div className="col-span-5 bg-white border-r border-slate-300 p-4 space-y-3 text-xs">
            <div className="font-bold text-[#2271b1] border-b pb-2 flex items-center justify-between">
              <span>1. Identidad, Contacto y Footer</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shadow ring-2 ring-white">
                1
              </span>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Teléfono Visible</label>
              <div className="mt-1 px-2.5 py-1.5 border-2 border-[#2271b1] rounded bg-blue-50/40 font-semibold text-slate-800 flex items-center justify-between">
                <span>+56 2 2282 3235</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                  2
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Número WhatsApp</label>
              <div className="mt-1 px-2.5 py-1.5 border border-slate-300 rounded font-mono text-slate-700">
                56939042370
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Año de Admisión</label>
              <div className="mt-1 px-2.5 py-1.5 border-2 border-amber-500 rounded bg-amber-50 font-bold text-slate-900 flex items-center justify-between">
                <span>2027</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                  3
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Dirección</label>
              <div className="mt-1 px-2.5 py-1.5 border border-slate-300 rounded text-slate-700">
                San José de la Estrella #603, La Florida
              </div>
            </div>
          </div>

          <div className="col-span-7 bg-slate-100 p-5 flex flex-col justify-between">
            <div className="bg-[#0D2240] text-white p-3 rounded-xl text-xs flex items-center justify-between shadow">
              <span>📞 +56 2 2282 3235 · ✉️ contacto@londoncollege.cl</span>
              <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px]">Actualizado</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-xs font-bold text-[#0D2240]">Sincronización Automática en 4 Zonas:</div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                <div className="p-2 rounded bg-slate-50 border">✓ Barra Superior (TopBar)</div>
                <div className="p-2 rounded bg-slate-50 border">✓ Botón Admisión 2027</div>
                <div className="p-2 rounded bg-slate-50 border">✓ Tarjetas de Contacto y WhatsApp</div>
                <div className="p-2 rounded bg-slate-50 border">✓ Pie de Página (Footer)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="grid grid-cols-12 min-h-[340px]">
          <div className="col-span-5 bg-white border-r border-slate-300 p-4 space-y-3 text-xs">
            <div className="font-bold text-[#2271b1] border-b pb-2 flex items-center justify-between">
              <span>2. Hero &amp; Carrusel Principal</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center">
                1
              </span>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Slide 1: Título</label>
              <div className="mt-1 px-2.5 py-1.5 border-2 border-[#2271b1] rounded font-bold text-slate-800 flex items-center justify-between">
                <span>Formando Personas con Valores</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                  2
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Slide 1: Imagen de Fondo</label>
              <div className="mt-1 rounded-lg overflow-hidden border border-slate-300 bg-slate-100 p-2 text-center space-y-2">
                <div className="h-20 rounded bg-gradient-to-r from-[#0D2240] to-[#1B3A6B] flex items-center justify-center text-white text-xs gap-1.5">
                  <ImageIcon className="w-4 h-4 text-amber-300" />
                  <span>hero-colegio.jpg</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2271b1] text-white rounded font-bold text-[11px]">
                  <span>Seleccionar / Cambiar imagen</span>
                  <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                    3
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-7 bg-gradient-to-r from-[#0D2240] to-[#1B3A6B] text-white p-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-black/30 border border-amber-400/40 rounded-full px-3 py-1 text-[11px] w-fit mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>100% Gratuito · Reconocido MINEDUC</span>
            </div>
            <h3 className="font-serif-prestige text-2xl sm:text-3xl font-extrabold mb-2">
              Formando Personas con Valores
            </h3>
            <p className="text-xs text-slate-200 mb-4 max-w-md">
              Más de 30 años educando en La Florida con compromiso y excelencia.
            </p>
            <div className="flex gap-2">
              <span className="bg-[#C41E24] text-white px-4 py-2 rounded-lg text-xs font-bold">
                Postula a Admisión 2027 →
              </span>
              <span className="bg-white/15 border border-white/30 text-white px-4 py-2 rounded-lg text-xs font-semibold">
                Explorar Niveles
              </span>
            </div>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="grid grid-cols-12 min-h-[340px]">
          <div className="col-span-5 bg-white border-r border-slate-300 p-4 space-y-2.5 text-xs">
            <div className="font-bold text-[#2271b1] border-b pb-2 flex items-center justify-between">
              <span>3. Métricas y 4. Oferta Formativa</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center">
                1
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 border rounded bg-slate-50">
                <div className="text-[10px] text-slate-400">Métrica 1</div>
                <div className="font-bold text-slate-800">550+ Alumnos</div>
              </div>
              <div className="p-2 border rounded bg-slate-50">
                <div className="text-[10px] text-slate-400">Métrica 2</div>
                <div className="font-bold text-slate-800">3 Modalidades TP</div>
              </div>
            </div>
            <div className="p-2.5 border-2 border-[#2271b1] rounded-lg space-y-1.5">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Nivel 2: Enseñanza Media</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                  2
                </span>
              </div>
              <div className="text-[11px] text-slate-600">Tag: Técnico-Profesional · 3 Modalidades</div>
              <div className="text-[11px] text-emerald-700 bg-emerald-50 p-1.5 rounded flex items-center justify-between">
                <span>✓ Gastronomía, RRHH y Contabilidad</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                  3
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-7 bg-slate-100 p-5 flex flex-col justify-center gap-3">
            <div className="grid grid-cols-4 gap-2 bg-[#0A192F] p-3 rounded-xl text-center text-white">
              <div><div className="text-amber-400 font-bold text-sm">550+</div><div className="text-[9px]">Alumnos</div></div>
              <div><div className="text-amber-400 font-bold text-sm">3</div><div className="text-[9px]">Modalidades TP</div></div>
              <div><div className="text-amber-400 font-bold text-sm">75+</div><div className="text-[9px]">Profesionales</div></div>
              <div><div className="text-amber-400 font-bold text-sm">30+</div><div className="text-[9px]">Años</div></div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
              <span className="text-[10px] bg-slate-900 text-white px-2.5 py-0.5 rounded-full">
                Técnico-Profesional · 3 Modalidades
              </span>
              <h4 className="font-bold text-slate-900 mt-1.5">Enseñanza Media</h4>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Gastronomía, RRHH y Contabilidad</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Convenios de práctica y titulación técnica</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="grid grid-cols-12 min-h-[340px]">
          <div className="col-span-5 bg-white border-r border-slate-300 p-4 space-y-2.5 text-xs">
            <div className="font-bold text-[#2271b1] border-b pb-2 flex items-center justify-between">
              <span>5. Dirección, 6. Sellos y 7. Accesos</span>
              <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center">
                1
              </span>
            </div>
            <div className="p-2 border rounded bg-slate-50">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Nombre de Dirección</div>
              <div className="font-bold text-slate-800">Héctor Valenzuela B.</div>
            </div>
            <div className="p-2 border rounded bg-slate-50 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase">Sello 01: Título</div>
                <div className="font-bold text-slate-800">Acogedora y Familiar</div>
              </div>
              <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                2
              </span>
            </div>
            <div className="p-2 border-2 border-[#2271b1] rounded bg-blue-50/30 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold text-[#2271b1] uppercase">Acceso 2 (Estudiantes): URL</div>
                <div className="font-mono text-[11px] text-slate-700">https://aulavirtual.londoncollege.cl</div>
              </div>
              <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center">
                3
              </span>
            </div>
          </div>

          <div className="col-span-7 bg-slate-100 p-5 flex flex-col justify-center gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-[10px] font-bold text-[#C41E24] uppercase">Liderazgo Educacional</div>
              <div className="font-serif-prestige font-bold text-lg text-[#0D2240]">Palabras de Dirección</div>
              <p className="text-xs text-slate-600 mt-1 italic">
                “Formar personas íntegras con empatía, disciplina y superación continua.”
              </p>
              <div className="text-xs font-bold text-slate-900 mt-2">Héctor Valenzuela B. · Director</div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-[#1B3A6B] text-white p-3 rounded-xl text-xs">
                <div className="font-serif-prestige font-bold">UTP</div>
                <div className="text-[10px] text-white/80">Planificación &amp; Currículum →</div>
              </div>
              <div className="bg-[#C41E24] text-white p-3 rounded-xl text-xs">
                <div className="font-serif-prestige font-bold">Estudiantes</div>
                <div className="text-[10px] text-white/80">Aula Virtual &amp; Calificaciones →</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 7 && (
        <div className="grid grid-cols-12 min-h-[340px] bg-[#f0f0f1]">
          <div className="col-span-3 bg-[#1d2327] text-slate-300 p-3 space-y-2 text-xs">
            <div className="font-bold text-white pb-2 border-b border-white/10">WP Admin</div>
            <div className="px-2 py-1.5 rounded text-slate-400">Entradas</div>
            <div className="px-2 py-1.5 rounded text-slate-400">Páginas</div>
            <div className="px-2 py-1.5 rounded bg-[#2271b1] text-white font-bold flex items-center justify-between">
              <span>📩 Mensajes Web</span>
              <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center ring-2 ring-white">
                2
              </span>
            </div>
            <div className="px-2 py-1.5 rounded text-slate-400">Apariencia</div>
          </div>

          <div className="col-span-9 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Inbox className="w-5 h-5 text-[#2271b1]" />
                <h4 className="font-bold text-slate-800 text-sm">Bandeja de Consultas Recibidas (📩 Mensajes Web)</h4>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-[#2271b1] text-white px-3 py-1 rounded text-xs font-bold">
                <span>Publicar Cambios</span>
                <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white font-extrabold text-[10px] flex items-center justify-center ring-2 ring-white">
                  3
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-300 overflow-hidden shadow-sm">
              <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 grid grid-cols-12 text-[11px] font-bold text-slate-600">
                <div className="col-span-4">Remitente / Asunto</div>
                <div className="col-span-5">Mensaje</div>
                <div className="col-span-3 text-right">Fecha</div>
              </div>
              <div className="divide-y divide-slate-200 text-xs">
                <div className="px-4 py-3 grid grid-cols-12 items-center">
                  <div className="col-span-4 font-bold text-[#2271b1]">
                    [ADMISIÓN 2027] María José Soto
                    <div className="text-[10px] font-normal text-slate-500">mjsoto@gmail.com · +56 9 8765 4321</div>
                  </div>
                  <div className="col-span-5 text-slate-600 text-[11px]">
                    Consulta por vacantes 1° Medio TP en Gastronomía...
                  </div>
                  <div className="col-span-3 text-right text-[11px] text-slate-500">Hace 5 min</div>
                </div>
                <div className="px-4 py-3 grid grid-cols-12 items-center">
                  <div className="col-span-4 font-bold text-[#2271b1]">
                    [AGENDAR VISITA] Carlos Riquelme
                    <div className="text-[10px] font-normal text-slate-500">criquelme@outlook.cl</div>
                  </div>
                  <div className="col-span-5 text-slate-600 text-[11px]">
                    Solicitud de visita guiada al colegio...
                  </div>
                  <div className="col-span-3 text-right text-[11px] text-slate-500">Hoy, 14:40</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 8: GALERÍA DE IMÁGENES */}
      {step === 8 && (
        <div className="grid grid-cols-12 min-h-[340px] bg-[#f0f0f1]">
          <div className="col-span-4 bg-white border-r border-slate-300 p-4 space-y-3">
            <div className="text-xs font-bold text-[#2271b1] border-b pb-2 flex items-center justify-between">
              <span>9. Galería de Imágenes</span>
              <span className="w-5 h-5 rounded-full bg-[#C41E24] text-white text-[10px] flex items-center justify-center font-extrabold">
                1
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-2 text-[11px]">
              <div className="font-bold text-slate-700">Fotografía 01: Campus Central</div>
              <input
                readOnly
                value="Infraestructura"
                className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-[11px]"
              />
              <textarea
                readOnly
                rows={2}
                value="Espacios amplios y seguros para nuestros estudiantes..."
                className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-[11px]"
              />
            </div>
          </div>
          <div className="col-span-8 bg-[#0D1B2A] p-5 text-white flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] text-amber-300 uppercase tracking-widest font-bold">
                  Página /galeria · Vista en Vivo
                </div>
                <div className="font-serif-prestige text-lg font-bold">
                  Galería con Thumbnails Redondeados
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-[#C41E24] text-white text-[11px] font-bold flex items-center gap-1.5 shadow">
                <span className="w-4 h-4 rounded-full bg-white text-[#C41E24] text-[10px] flex items-center justify-center font-extrabold">
                  2
                </span>
                + Subir Fotografía
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[24px] p-2.5 bg-[#132238] border border-amber-400/40 space-y-2">
                <div className="h-24 rounded-[18px] bg-gradient-to-tr from-[#1B3A6B] to-[#C41E24] flex items-end p-2.5 text-xs font-bold">
                  Thumbnail Borde Redondeado
                </div>
                <div className="text-[11px] text-slate-300 px-1">
                  Espacios amplios, seguros y áreas de recreación...
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px]">
                  <span className="text-amber-300 font-bold flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-[#C41E24] text-white flex items-center justify-center font-extrabold">
                      3
                    </span>
                    💬 Comentar descripción (2)
                  </span>
                  <span className="text-slate-400">✏️ Editar texto</span>
                </div>
              </div>

              <div className="rounded-[24px] p-3 bg-white/5 border border-white/10 flex flex-col justify-between text-[11px]">
                <div>
                  <div className="font-bold text-amber-300 mb-1">Hilo de Comentarios Activo</div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-[10px] text-slate-200 mb-2">
                    <strong>Marcela Soto (Apoderada):</strong> &ldquo;Un colegio muy acogedor y limpio...&rdquo;
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/10 text-slate-300 text-[10px]">
                    Comentar descripción...
                  </div>
                  <span className="px-2.5 py-1.5 rounded-lg bg-[#C41E24] text-white font-bold text-[10px]">
                    Enviar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function WordPressTutorialPage() {
  const { navigate, logoShieldSrc } = useTheme()
  const { setIsCustomizerOpen, setActiveSection } = useCustomizer()
  const [viewMode, setViewMode] = useState<'slides' | 'pdf'>('slides')
  const [currentStep, setCurrentStep] = useState(0)

  const stepObj = TUTORIAL_STEPS[currentStep]

  // Keyboard navigation in slide mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (viewMode !== 'slides') return
      if (e.key === 'ArrowRight') {
        setCurrentStep(s => Math.min(TUTORIAL_STEPS.length - 1, s + 1))
      } else if (e.key === 'ArrowLeft') {
        setCurrentStep(s => Math.max(0, s - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [viewMode])

  const handleTryLive = (sectionId: string | null) => {
    setActiveSection(sectionId)
    setIsCustomizerOpen(true)
    if (sectionId === 'niveles') navigate('admision')
    else if (sectionId === 'director') navigate('corporacion')
    else if (sectionId === 'sellos') navigate('sellos')
    else if (sectionId === 'accesos') navigate('comunidad')
    else if (sectionId === 'cta') navigate('contacto')
    else if (sectionId === 'galeria') navigate('galeria')
    else navigate('home')
  }

  const handlePrintPDF = () => {
    setViewMode('pdf')
    setTimeout(() => {
      window.print()
    }, 150)
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900">
      {/* Top Action Bar (Hidden when printing to PDF) */}
      <header className="sticky top-0 z-40 bg-[#0D2240] text-white border-b border-amber-400/25 shadow-lg print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la Plantilla</span>
            </button>
            <div className="hidden md:flex items-center gap-2.5 pl-3 border-l border-white/15">
              <img src={logoShieldSrc} alt="" className="w-8 h-8 object-contain" />
              <div>
                <div className="font-serif-prestige text-sm font-bold leading-none">Manual &amp; Tutorial WordPress</div>
                <div className="text-[10px] text-amber-300 uppercase tracking-widest mt-0.5">
                  Colegio London · Guía Paso a Paso
                </div>
              </div>
            </div>
          </div>

          {/* Mode Switcher & Actions */}
          <div className="flex items-center gap-2">
            <div className="bg-black/30 p-1 rounded-xl border border-white/10 flex items-center">
              <button
                onClick={() => setViewMode('slides')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'slides' ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Presentation className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Presentación</span>
              </button>
              <button
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'pdf' ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Vista Manual / PDF</span>
              </button>
            </div>

            <button
              onClick={handlePrintPDF}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              title="Imprimir o Guardar como PDF"
            >
              <Printer className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">Guardar PDF</span>
            </button>

            <a
              href="/london-college-theme.zip"
              download
              className="bg-[#C41E24] hover:bg-[#a81920] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Descargar Tema (.zip)</span>
            </a>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* VIEW MODE 1: INTERACTIVE SLIDE PRESENTATION                      */}
      {/* ================================================================ */}
      {viewMode === 'slides' ? (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* Step Progress Pills */}
          <div className="flex items-center justify-between gap-2 mb-6 overflow-x-auto pb-2">
            {TUTORIAL_STEPS.map((st, idx) => (
              <button
                key={st.num}
                onClick={() => setCurrentStep(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                  idx === currentStep
                    ? 'bg-[#0D2240] text-white shadow-md ring-2 ring-amber-400'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-extrabold ${
                    idx === currentStep ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {st.num}
                </span>
                <span className="hidden md:inline">{st.title.split(' ')[0]}...</span>
              </button>
            ))}
          </div>

          {/* Slide Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            {/* Slide Header */}
            <div className="bg-gradient-to-r from-[#0D2240] via-[#1B3A6B] to-[#0D2240] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-amber-300 bg-white/10 px-3 py-1 rounded-full mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{stepObj.code}</span>
                </div>
                <h1 className="font-serif-prestige text-2xl sm:text-3xl font-extrabold">{stepObj.title}</h1>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">{stepObj.subtitle}</p>
              </div>

              <button
                onClick={() => handleTryLive(stepObj.customizerSection)}
                className="bg-gradient-to-r from-[#C41E24] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shrink-0 cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>Probar este paso en vivo</span>
              </button>
            </div>

            {/* Slide Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Annotated Visual Screenshot */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                  <span>Pantallazo Anotado de Referencia (Puntos 1, 2 y 3)</span>
                  <span className="text-[#C41E24]">Usa las flechas ← → del teclado para avanzar</span>
                </div>
                <AnnotatedScreenshot step={stepObj.num} />
              </div>

              {/* Numbered Instructions Grid */}
              <div className="grid md:grid-cols-3 gap-5">
                {stepObj.instructions.map(inst => (
                  <div
                    key={inst.badge}
                    className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-7 h-7 rounded-full bg-[#C41E24] text-white font-extrabold text-sm flex items-center justify-center shadow shrink-0">
                          {inst.badge}
                        </span>
                        <h3 className="font-bold text-sm text-[#0D2240]">{inst.title}</h3>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{inst.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tip Box */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950">
                <span className="font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-md shrink-0">
                  Consejo Pro
                </span>
                <p className="leading-relaxed">{stepObj.tip}</p>
              </div>
            </div>

            {/* Slide Footer Navigation */}
            <div className="bg-slate-50 px-6 sm:px-8 py-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
                disabled={currentStep === 0}
                className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-300 bg-white text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Paso Anterior</span>
              </button>

              <div className="text-xs font-bold text-slate-500">
                Diapositiva {currentStep + 1} de {TUTORIAL_STEPS.length}
              </div>

              <button
                onClick={() => setCurrentStep(s => Math.min(TUTORIAL_STEPS.length - 1, s + 1))}
                disabled={currentStep === TUTORIAL_STEPS.length - 1}
                className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-[#0D2240] text-white disabled:opacity-40 hover:bg-[#1B3A6B] cursor-pointer"
              >
                <span>Siguiente Paso</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      ) : (
        /* ================================================================ */
        /* VIEW MODE 2: COMPLETE DOCUMENT / PRINTABLE PDF MANUAL            */
        /* ================================================================ */
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10 print:py-0 print:px-0">
          {/* Document Cover Banner */}
          <div className="bg-gradient-to-r from-[#0D2240] to-[#1B3A6B] text-white rounded-3xl p-8 sm:p-10 shadow-xl print:rounded-none print:shadow-none">
            <div className="flex items-center gap-4 mb-4">
              <img src={logoShieldSrc} alt="" className="w-14 h-14 object-contain" />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Manual Oficial de Administración Web
                </div>
                <h1 className="font-serif-prestige text-3xl sm:text-4xl font-extrabold">
                  Centro Educacional Colegio London
                </h1>
              </div>
            </div>
            <p className="text-sm text-slate-200 max-w-3xl leading-relaxed">
              Guía completa paso a paso con pantallazos anotados para instalar, personalizar textos, subir fotografías,
              actualizar niveles educativos y gestionar consultas de admisión en WordPress.
            </p>
          </div>

          {/* All Steps sequentially for reading or printing to PDF */}
          {TUTORIAL_STEPS.map(st => (
            <section
              key={st.num}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 break-inside-avoid"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C41E24]">
                    {st.code}
                  </span>
                  <h2 className="font-serif-prestige text-2xl font-extrabold text-[#0D2240] mt-0.5">{st.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{st.subtitle}</p>
                </div>
                <button
                  onClick={() => handleTryLive(st.customizerSection)}
                  className="print:hidden bg-[#0D2240] hover:bg-[#1B3A6B] text-amber-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Probar en vivo</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.summary}</p>

              <AnnotatedScreenshot step={st.num} />

              <div className="grid md:grid-cols-3 gap-4">
                {st.instructions.map(inst => (
                  <div key={inst.badge} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="w-6 h-6 rounded-full bg-[#C41E24] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {inst.badge}
                      </span>
                      <h4 className="font-bold text-xs text-[#0D2240]">{inst.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{inst.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </main>
      )}
    </div>
  )
}
