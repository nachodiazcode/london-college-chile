import { useState } from 'react'
import { Camera, ChevronDown, ChevronUp } from 'lucide-react'
import { useCustomizer } from '../hooks/useCustomizer'

export default function CourseYearsSection() {
  const { data } = useCustomizer()
  const years = data.courseYears.filter(item => item.year.trim())
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [open, setOpen] = useState(true)
  const active = years[selectedIndex] ?? years[0]

  if (!active) return null

  return (
    <div className="max-w-7xl mx-auto px-6 mt-16 border-t border-slate-200 pt-12 dark:border-white/10">
      <h2 className="mb-6 text-2xl font-semibold text-slate-700 dark:text-white">{data.courseYearsHeading}</h2>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
        <ul className="order-2 overflow-hidden lg:order-1">
          {active.courses.filter(course => course.name.trim()).length === 0 ? (
            <li className="bg-slate-100 px-4 py-4 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300">
              Este año todavía no tiene cursos.
            </li>
          ) : (
            active.courses
              .filter(course => course.name.trim())
              .map((course, index) => (
                <li
                  key={`${active.year}-${index}`}
                  className={`flex flex-col gap-1 px-4 py-3.5 text-sm text-slate-700 dark:text-slate-100 sm:flex-row sm:items-center sm:gap-4 ${
                    index % 2 === 0 ? 'bg-[#e7e7e7] dark:bg-white/10' : 'bg-[#f4f4f4] dark:bg-white/5'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3 sm:w-72 sm:shrink-0 sm:gap-4">
                    <Camera className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    <span className="font-medium">{course.name}</span>
                  </span>
                  {course.tutor.trim() && <span className="pl-7 text-slate-600 dark:text-slate-300 sm:pl-0">Prof. Tutor: {course.tutor}</span>}
                </li>
              ))
          )}
        </ul>
        <aside className="order-1 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:bg-[#132238] lg:order-2">
          <button
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            className="flex w-full items-center justify-between text-left text-base font-medium text-slate-800 dark:text-white"
          >
            {data.courseYearsLabel}
            {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {open && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {years.map((item, index) => {
                const current = index === years.indexOf(active)
                return (
                  <button
                    key={`${item.year}-${index}`}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-pressed={current}
                    className={`px-2 py-2.5 text-sm font-semibold ${
                      current
                        ? 'bg-[#E4B423] text-slate-900'
                        : 'bg-[#e5e5e5] text-slate-700 hover:bg-[#d7d7d7] dark:bg-white/10 dark:text-slate-100'
                    }`}
                  >
                    {item.year}
                  </button>
                )
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
