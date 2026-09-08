import { useTheme } from '../hooks/useTheme'
import { Info } from 'lucide-react'

interface SectionAnnotationProps {
  code: string
  title: string
  rationale: string
  className?: string
}

export default function SectionAnnotation({ code, title, rationale, className = '' }: SectionAnnotationProps) {
  const { wireframe, showAnnotations } = useTheme()

  if (!wireframe || !showAnnotations) return null

  return (
    <div className={`wireframe-annotation my-4 p-3 bg-slate-100 border-2 border-dashed border-slate-400 rounded-lg text-xs font-mono text-slate-800 shadow-xs flex items-start gap-2.5 ${className}`}>
      <div className="shrink-0 mt-0.5">
        <span className="inline-flex items-center gap-1 font-bold bg-slate-800 text-white px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
          <Info className="w-3 h-3" />
          {code}
        </span>
      </div>
      <div>
        <span className="font-bold text-slate-900">{title}:</span>{' '}
        <span className="text-slate-700">{rationale}</span>
      </div>
    </div>
  )
}
