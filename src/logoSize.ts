export type LogoSize = 'sm' | 'md' | 'lg'

/** Cajas cuadradas. El mediano es el tamaño actual del diseño. */
const FRAMES: Record<'nav' | 'footer' | 'banner' | 'cta', Record<LogoSize, string>> = {
  nav: {
    sm: 'w-9 h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14',
  },
  footer: {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  },
  banner: {
    sm: 'w-12 h-12',
    md: 'w-14 h-14',
    lg: 'w-16 h-16',
  },
  cta: {
    sm: 'w-16 h-16 rounded-2xl p-2',
    md: 'w-24 h-24 rounded-3xl p-3.5',
    lg: 'w-32 h-32 rounded-[2rem] p-5',
  },
}

export function logoFrameClass(size: string | undefined, slot: keyof typeof FRAMES) {
  const key: LogoSize = size === 'sm' || size === 'lg' ? size : 'md'
  return FRAMES[slot][key]
}
