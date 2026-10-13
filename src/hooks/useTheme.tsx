import { useState, useEffect, createContext, useContext } from 'react'

/* ------------------------------------------------------------------ */
/*  Theme Types                                                        */
/* ------------------------------------------------------------------ */

export type AppRoute = 'home' | 'wireframe' | 'guidelines' | 'tutorial'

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
      } else if (route === 'home') {
        setWireframeState(false)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (route: AppRoute) => {
    setCurrentRoute(route)
    if (typeof window !== 'undefined') {
      let targetPath = '/'
      if (route === 'tutorial') {
        targetPath = '/tutorial'
      } else if (route === 'guidelines') {
        targetPath = '/guidelines'
      } else if (route === 'wireframe') {
        targetPath = '/wireframe'
        setWireframeState(true)
      } else {
        targetPath = '/'
        setWireframeState(false)
      }
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Sync URL when wireframe changes
  const setWireframe = (val: boolean) => {
    setWireframeState(val)
    if (val) {
      navigate('wireframe')
    } else {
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
      currentRoute, navigate,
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
