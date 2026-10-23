import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'

const yearIdle =
  'border-b-2 border-transparent px-0.5 py-1 text-sm font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white'
const yearOn =
  'border-b-2 border-[#D4A843] px-0.5 py-1 text-sm font-semibold text-[#0D2240] dark:text-white'

export default function CourseYearsSection() {
  const { data } = useCustomizer()
  const years = data.courseYears.filter(item => item.year.trim())
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [open, setOpen] = useState(true)
  const active = years[selectedIndex] ?? years[0]
  const courses = active?.courses.filter(course => course.name.trim()) ?? []

  if (!active) return null

  return (
    <div className="mx-auto mt-20 max-w-7xl border-t border-slate-200/80 px-6 pt-14 dark:border-white/10">
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-serif-prestige text-3xl font-bold tracking-tight text-[#0D2240] dark:text-white">
          {data.courseYearsHeading}
        </h2>
        <div className="sm:max-w-sm sm:text-right">
          <button
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-[#0D2240] dark:hover:text-white"
          >
            {data.courseYearsLabel}
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
          {open && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 sm:justify-end">
              {years.map((item, index) => {
                const current = index === years.indexOf(active)
                return (
                  <button
                    key={`${item.year}-${index}`}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-pressed={current}
                    className={current ? yearOn : yearIdle}
                  >
                    {item.year}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <ul className="border-t border-slate-200 dark:border-white/10">
        {courses.length === 0 ? (
          <li className="py-8 text-sm text-slate-500">Este año todavía no tiene cursos.</li>
        ) : (
          courses.map((course, index) => (
            <li
              key={`${active.year}-${index}`}
              className="flex flex-col gap-0.5 border-b border-slate-200/80 py-3.5 dark:border-white/10 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <span className="text-[15px] font-medium text-[#1B3A6B] dark:text-slate-100">{course.name}</span>
              {course.tutor.trim() && (
                <span className="text-sm text-slate-500 dark:text-slate-400">Prof. Tutor: {course.tutor}</span>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
