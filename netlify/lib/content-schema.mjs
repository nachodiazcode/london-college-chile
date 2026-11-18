const stringKeys = ["collegeName", "collegeSub", "logoSize", "admissionYear", "phone", "phoneLink", "whatsapp", "email", "locationShort", "addressMain", "schedule", "scheduleShort", "instagram", "tiktok", "youtube", "x", "facebook", "socialRailPlace", "footerDesc", "footerRbd", "mapUrl", "heroBadge1", "heroBadge2", "heroBtn1Text", "heroBtn1Url", "heroBtn2Text", "heroBtn2Url", "nivelesKicker", "nivelesHeading", "dirKicker", "dirHeading", "dirImg", "dirQuote", "dirP1", "dirP2", "dirP3", "rectorName", "rectorRole", "dirBtnText", "dirBtnUrl", "sellosKicker", "sellosHeading", "accesosKicker", "accesosHeading", "ctaBadge", "ctaLogoSize", "ctaHeading", "ctaSubheading", "ctaBtn1Text", "ctaBtn2Text", "contactKicker", "contactHeading", "contactSubheading", "galeriaKicker", "galeriaHeading", "galeriaSubheading", "courseYearsHeading", "courseYearsLabel"]
const shapes = {
  botQuestions: [{ question: '', answer: '' }], slides: [{ img: '', title: '', subtitle: '' }],
  stats: [{ n: '', label: '' }], niveles: [{ title: '', tag: '', desc: '', color: '', img: '', features: [''], btnText: '', btnUrl: '' }],
  sellos: [{ title: '', text: '' }], quickAccess: [{ label: '', subtitle: '', url: '', color: '' }],
  ctaSteps: [{ title: '', desc: '' }],
  galeria: [{ id: '', img: '', title: '', category: '', date: '', desc: '', comments: [{ id: '', author: '', role: '', text: '', date: '' }] }],
  courseYears: [{
    year: '',
    photos: [{ id: '', img: '', title: '', caption: '', course: '', date: '' }],
    courses: [{ name: '', tutor: '', img: '' }],
  }],
}
const OPTIONAL_OBJECT_KEYS = new Set(['photos', 'img', 'caption', 'course', 'date'])
function hasUnsafeScheme(value) {
  let cleaned = ''
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)
    if (code > 0x20 && code !== 0x7f && !/\s/.test(value[i])) cleaned += value[i]
  }
  return /^(?:javascript|vbscript):/i.test(cleaned)
}
function matches(value, shape, key = '', parentKey = '') {
  if (typeof shape === 'string') {
    if (typeof value !== 'string' || value.length > 2000000) return false
    if (hasUnsafeScheme(value)) return false
    if (/^data:/i.test(value) && !(key === 'img' || key === 'dirImg')) return false
    if (/^data:/i.test(value) && !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value)) return false
    return true
  }
  if (Array.isArray(shape)) return Array.isArray(value) && value.length <= 1000 && value.every(v => matches(v, shape[0], '', key))
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  if (!Object.keys(value).every(k => Object.hasOwn(shape, k))) return false
  return Object.entries(shape).every(([k, v]) => {
    if (!Object.hasOwn(value, k)) {
      return (
        (parentKey === 'courseYears' && k === 'photos') ||
        (parentKey === 'courses' && k === 'img') ||
        (parentKey === 'photos' && OPTIONAL_OBJECT_KEYS.has(k))
      )
    }
    return matches(value[k], v, k, parentKey)
  })
}
export function validContent(data) {
  const shape = { ...Object.fromEntries(stringKeys.map(k => [k, ''])), ...shapes }
  return !!matches(data, shape) && data.slides.length === 3 && data.stats.length === 4 &&
    data.quickAccess.length === 4 && data.ctaSteps.length === 3 && data.niveles.length > 0 &&
    ['sm', 'md', 'lg'].includes(data.logoSize) && ['sm', 'md', 'lg'].includes(data.ctaLogoSize) &&
    ['top', 'center', 'bottom'].includes(data.socialRailPlace)
}
