import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const { wireframe } = useTheme()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      onClick={scrollUp}
      aria-label="Volver arriba"
      className={`fixed bottom-44 right-6 z-50 w-11 h-11 rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-300 ${
        wireframe
          ? 'bg-slate-800 hover:bg-slate-900 border border-slate-700'
          : 'bg-[#C41E24] hover:bg-[#a81920]'
      } ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
