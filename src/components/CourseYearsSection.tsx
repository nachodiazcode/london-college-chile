import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useCustomizer, type CoursePhoto } from '../hooks/useCustomizer'

const yearIdle =
  'border-b-2 border-transparent px-0.5 py-1 text-sm font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white'
const yearOn =
  'border-b-2 border-[#D4A843] px-0.5 py-1 text-sm font-semibold text-[#0D2240] dark:text-white'

const GROUP_ORDER = ['Pre Básica', 'Enseñanza Básica', 'Media Técnico-Profesional', 'Jornada vespertina', '']

function courseGroup(name: string) {
  const n = name.toLowerCase()
  if (n.startsWith('vespertino')) return 'Jornada vespertina'
  if (/\bnt\s*[12]\b/.test(n) || n.includes('kínder') || n.includes('kinder') || n.includes('pre básica') || n.includes('prek')) {
    return 'Pre Básica'
  }
  if (n.includes('básico') || n.includes('basico')) return 'Enseñanza Básica'
  if (n.includes('medio')) return 'Media Técnico-Profesional'
  return ''
}

function groupCourses(courses: CoursePhoto[]) {
  const buckets = new Map<string, CoursePhoto[]>()
  for (const label of GROUP_ORDER) buckets.set(label, [])
  for (const course of courses) {
    const label = courseGroup(course.name)
    const list = buckets.get(label) ?? []
    list.push(course)
    buckets.set(label, list)
  }
  return [...buckets.entries()]
    .filter(([, list]) => list.length > 0)
    .map(([label, list]) => ({ label, courses: list }))
}

export default function CourseYearsSection() {
  const { data } = useCustomizer()
  const years = data.courseYears.filter(item => item.year.trim())
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [open, setOpen] = useState(true)
  const active = years[selectedIndex] ?? years[0]
  const courses = active?.courses.filter(course => course.name.trim()) ?? []
  const groups = groupCourses(courses)

  if (!active) return null

  return (
    <div id="fotografias-cursos" className="mx-auto mt-16 max-w-7xl px-6 pb-4">
      <div className="border-t border-slate-200/80 pt-14 dark:border-white/10">
        <h2 className="font-serif-prestige text-3xl font-bold tracking-tight text-[#0D2240] dark:text-white">
          {data.courseYearsHeading}
        </h2>
        <button
          type="button"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
          className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-[#0D2240] dark:hover:text-white"
        >
          {data.courseYearsLabel}
          {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        {open && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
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

        <div className="mt-8 border border-slate-200/80 bg-white px-5 py-7 sm:px-8 sm:py-9 dark:border-white/10 dark:bg-[#132238]">
          <div className="border-l-2 border-[#D4A843] pl-4">
            <p className="font-serif-prestige text-4xl font-bold tracking-tight text-[#0D2240] sm:text-5xl dark:text-white">
              {active.year}
            </p>
            {courses.length > 0 && (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {courses.length === 1 ? '1 curso' : `${courses.length} cursos`}
              </p>
            )}
          </div>

          {courses.length === 0 ? (
            <p className="mt-8 text-sm text-slate-500">Este año todavía no tiene cursos.</p>
          ) : (
            groups.map(group => {
              const tutors = group.courses.map(course => course.tutor.trim())
              const sharedTutor = tutors.every(tutor => tutor && tutor === tutors[0]) ? tutors[0] : ''
              return (
                <div key={group.label || 'cursos'} className="mt-9">
                  {group.label && (
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      {group.label}
                    </h3>
                  )}
                  {sharedTutor && (
                    <p className={`${group.label ? 'mt-1.5' : ''} text-sm text-slate-500 dark:text-slate-400`}>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                        Prof. Tutor
                      </span>
                      <span className="px-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      {sharedTutor}
                    </p>
                  )}
                  <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-12">
                    {group.courses.map((course, index) => (
                      <li
                        key={`${active.year}-${group.label}-${index}`}
                        className="border-t border-slate-200/90 py-3.5 dark:border-white/10"
                      >
                        <p className="text-[15px] font-medium text-[#0D2240] dark:text-slate-100">{course.name}</p>
                        {!sharedTutor && course.tutor.trim() && (
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                              Prof. Tutor
                            </span>
                            <span className="px-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">
                              ·
                            </span>
                            {course.tutor}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
