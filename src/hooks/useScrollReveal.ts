import { useEffect, useRef } from 'react'

/**
 * Hook that applies a CSS class to reveal elements when they enter the viewport.
 * Uses Intersection Observer for performance.
 * 
 * Usage:
 *   const ref = useScrollReveal()
 *   <div ref={ref} className="reveal-group">...</div>
 */
export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return ref
}
