import { useTheme } from '../hooks/useTheme'

export default function GridOverlay() {
  const { showGrid, showColumnsGrid } = useTheme()

  if (!showGrid && !showColumnsGrid) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[90] flex justify-center">
      {/* Mobile 390px Grid */}
      {showGrid && (
        <div 
          className="absolute h-full border-x-2 border-dashed border-red-500/50 bg-red-500/5" 
          style={{ width: '390px' }}
        >
          <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            390px
          </div>
        </div>
      )}

      {/* 12-Column Grid */}
      {showColumnsGrid && (
        <div className="absolute inset-0 w-full h-full max-w-7xl mx-auto px-6">
          <div className="w-full h-full grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                className={`h-full bg-pink-500/15 ${i >= 4 ? 'hidden md:block' : ''} ${i >= 8 ? 'hidden lg:block' : ''}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
