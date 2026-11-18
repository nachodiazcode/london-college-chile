import { useState, useEffect, createContext, useContext } from 'react'
import { applyDocumentSeo } from '../applySeo'

/* ------------------------------------------------------------------ */
/*  Theme Types                                                        */
/* ------------------------------------------------------------------ */

export type AppRoute =
  | 'home'
  | 'corporacion'
  | 'admision'
  | 'sellos'
  | 'pie'
  | 'comunidad'
  | 'galeria'
  | 'contacto'
  | 'documentacion'
  | 'wireframe'
  | 'guidelines'
  | 'tutorial'

function detectRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home'
  const path = window.location.pathname.toLowerCase()
  const search = window.location.search.toLowerCase()
  const hash = window.location.hash.toLowerCase()
  if (
    path.startsWith('/tutorial') ||
    path.startsWith('/manual') ||
    search.includes('tutorial') ||
    search.includes('manual') ||
    hash.includes('tutorial') ||
    hash.includes('manual')
  ) {
    return 'tutorial'
  }
  if (
    path.startsWith('/guidelines') ||
    path.startsWith('/guidlines') ||
    search.includes('guidelines') ||
    search.includes('guidlines') ||
    hash.includes('guidelines') ||
    hash.includes('guidlines')
  ) {
    return 'guidelines'
  }
  if (path.startsWith('/wireframe') || search.includes('wireframe') || hash.includes('wireframe')) {
    return 'wireframe'
  }
  if (path.startsWith('/corporacion') || path.startsWith('/nosotros') || hash.includes('corporacion') || hash.includes('director')) {
    return 'corporacion'
  }
  if (path.startsWith('/admision') || path.startsWith('/niveles') || hash.includes('admision') || hash.includes('niveles')) {
    return 'admision'
  }
  if (path.startsWith('/pie') || hash === '#pie') {
    return 'pie'
  }
  if (path.startsWith('/sellos') || path.startsWith('/pei') || hash.includes('sellos')) {
    return 'sellos'
  }
  if (path.startsWith('/comunidad') || path.startsWith('/accesos') || hash.includes('comunidad') || hash.includes('accesos')) {
    return 'comunidad'
  }
  if (path.startsWith('/galeria') || hash.includes('galeria') || hash.includes('fotografias-cursos')) {
    return 'galeria'
  }
  if (path.startsWith('/contacto') || hash.includes('contacto')) {
    return 'contacto'
  }
  if (path.startsWith('/documentacion') || hash.includes('documentacion')) {
    return 'documentacion'
  }
  return 'home'
}

export type LogoVariant = 'prestige' | 'classic'

interface ThemeState {
  dark: boolean
  fontSize: number
  highContrast: boolean
  showA11y: boolean
  wireframe: boolean
  showAnnotations: boolean
  showDefenseGuide: boolean
  showGrid: boolean
  showColumnsGrid: boolean
  currentRoute: AppRoute
  navigate: (route: AppRoute) => void
  handleSmartLink: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
  setDark: (v: boolean) => void
  setFontSize: (fn: (prev: number) => number) => void
  setHighContrast: (v: boolean) => void
  setShowA11y: (v: boolean) => void
  setWireframe: (v: boolean) => void
  setShowAnnotations: (v: boolean) => void
  setShowDefenseGuide: (v: boolean) => void
  setShowGrid: (v: boolean) => void
  setShowColumnsGrid: (v: boolean) => void
  // Logo Variant System
  logoVariant: LogoVariant
  setLogoVariant: (v: LogoVariant) => void
  logoShieldSrc: string
  logoHorizontalSrc: string
  // Derived class helpers
  bg: string
  bgCard: string
  text1: string
  text2: string
  border: string
}

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

const ThemeContext = createContext<ThemeState | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false)
  const [fontSize, setFontSizeRaw] = useState(100)
  const [highContrast, setHighContrast] = useState(false)
  const [showA11y, setShowA11y] = useState(false)
  
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(detectRoute)

  useEffect(() => {
    applyDocumentSeo(currentRoute)
  }, [currentRoute])

  // Wireframe state initialized from URL or current route
  const [wireframe, setWireframeState] = useState(() => {
    return detectRoute() === 'wireframe'
  })
  
  const [showAnnotations, setShowAnnotations] = useState(true)
  const [showDefenseGuide, setShowDefenseGuide] = useState(false)
  const [showGrid, setShowGrid] = useState(false)
  const [showColumnsGrid, setShowColumnsGrid] = useState(false)

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const route = detectRoute()
      setCurrentRoute(route)
      if (route === 'wireframe') {
        setWireframeState(true)
      } else {
        setWireframeState(false)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (route: AppRoute) => {
    setCurrentRoute(route)
    if (typeof window !== 'undefined') {
      const routeMap: Record<AppRoute, string> = {
        home: '/',
        corporacion: '/corporacion',
        admision: '/admision',
        sellos: '/sellos',
        pie: '/pie',
        comunidad: '/comunidad',
        galeria: '/galeria',
        contacto: '/contacto',
        documentacion: '/documentacion',
        tutorial: '/tutorial',
        guidelines: '/guidelines',
        wireframe: '/wireframe',
      }
      const targetPath = routeMap[route] || '/'
      if (route === 'wireframe') {
        setWireframeState(true)
      } else {
        setWireframeState(false)
      }
      const hash = window.location.pathname === targetPath ? window.location.hash : ''
      const next = `${targetPath}${hash}`
      if (`${window.location.pathname}${window.location.hash}` !== next) {
        window.history.pushState(null, '', next)
      }
      if (!hash) window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSmartLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const clean = (href || '').trim().toLowerCase()
    if (clean === '#inicio' || clean === '/') {
      e.preventDefault()
      navigate('home')
    } else if (clean.includes('corporacion') || clean.includes('director') || clean.includes('nosotros')) {
      e.preventDefault()
      navigate('corporacion')
    } else if (clean.includes('admision') || clean.includes('niveles')) {
      e.preventDefault()
      navigate('admision')
    } else if (clean === '#pie' || clean === '/pie') {
      e.preventDefault()
      navigate('pie')
    } else if (clean.includes('sellos') || clean.includes('pei')) {
      e.preventDefault()
      navigate('sellos')
    } else if (clean.includes('comunidad') || clean.includes('accesos')) {
      e.preventDefault()
      navigate('comunidad')
    } else if (clean.includes('galeria')) {
      e.preventDefault()
      navigate('galeria')
    } else if (clean.includes('contacto')) {
      e.preventDefault()
      navigate('contacto')
    }
  }

  // Sync URL when wireframe changes
  const setWireframe = (val: boolean) => {
    setWireframeState(val)
    if (val) {
      navigate('wireframe')
    } else if (currentRoute === 'wireframe') {
      navigate('home')
    }
  }

  // Apply font size to root
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`
  }, [fontSize])

  // Apply dark class to html element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark && !wireframe)
  }, [dark, wireframe])

  const setFontSize = (fn: (prev: number) => number) => {
    setFontSizeRaw(prev => {
      const next = fn(prev)
      return Math.max(80, Math.min(150, next))
    })
  }

  const [logoVariant, setLogoVariant] = useState<LogoVariant>('prestige')

  const logoShieldSrc = logoVariant === 'prestige' ? '/logo-shield-prestige.svg' : '/logo-shield.svg'
  const logoHorizontalSrc = logoVariant === 'prestige' ? '/logo-horizontal-prestige.svg' : '/logo-full.svg'

  const bg = wireframe ? 'bg-[#F8F9FA]' : dark ? 'bg-[#0D1B2A]' : 'bg-[#F7F8FA]'
  const bgCard = wireframe ? 'bg-white' : dark ? 'bg-[#132238]' : 'bg-white'
  const text1 = wireframe ? 'text-slate-900' : dark ? 'text-white' : 'text-[#0D2240]'
  const text2 = wireframe ? 'text-slate-600' : dark ? 'text-gray-300' : 'text-slate-600'
  const border = wireframe ? 'border-slate-400' : dark ? 'border-white/10' : 'border-slate-200'

  return (
    <ThemeContext.Provider value={{
      dark, setDark,
      fontSize, setFontSize,
      highContrast, setHighContrast,
      showA11y, setShowA11y,
      wireframe, setWireframe,
      showAnnotations, setShowAnnotations,
      showDefenseGuide, setShowDefenseGuide,
      showGrid, setShowGrid,
      showColumnsGrid, setShowColumnsGrid,
      currentRoute, navigate, handleSmartLink,
      logoVariant, setLogoVariant,
      logoShieldSrc, logoHorizontalSrc,
      bg, bgCard, text1, text2, border,
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
