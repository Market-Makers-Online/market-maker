'use client'

import { useState } from 'react'
import { ChevronDown, MonitorPlay } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CourseType } from '@/models/courseType'

/** Udemy-style "Course content" accordion with Expand all. */
export default function CourseContent({ curriculums }: { curriculums: CourseType['curriculums'] }) {
   const [open, setOpen] = useState<number[]>([0])
   const allOpen = open.length === curriculums.length
   const lessons = curriculums.reduce((n, c) => n + c.lessons.length, 0)

   return (
      <>
         <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <p className="figures text-muted-foreground">
               {curriculums.length} {curriculums.length === 1 ? 'section' : 'sections'} · {lessons} {lessons === 1 ? 'lecture' : 'lectures'}
            </p>
            <button
               type="button"
               onClick={() => setOpen(allOpen ? [] : curriculums.map((_, i) => i))}
               className="font-semibold text-primary underline-offset-4 hover:underline cursor-pointer"
            >
               {allOpen ? 'Collapse all sections' : 'Expand all sections'}
            </button>
         </div>

         <div className="overflow-hidden rounded-md border border-rule">
            {curriculums.map((section, i) => {
               const isOpen = open.includes(i)
               const id = `section-${section.id}`
               return (
                  <div key={section.id} className="border-b border-rule last:border-b-0">
                     <h3>
                        <button
                           type="button"
                           aria-expanded={isOpen}
                           aria-controls={id}
                           onClick={() => setOpen(isOpen ? open.filter((n) => n !== i) : [...open, i])}
                           className="flex w-full cursor-pointer items-center gap-3 bg-paper px-5 py-4 text-left hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                        >
                           <ChevronDown aria-hidden className={cn('size-4 shrink-0 transition-transform', isOpen && 'rotate-180')} />
                           <span className="flex-1 font-bold">{section.sectionTitle}</span>
                           <span className="figures hidden text-sm text-muted-foreground sm:block">
                              {section.lessons.length} {section.lessons.length === 1 ? 'lecture' : 'lectures'}
                           </span>
                        </button>
                     </h3>
                     {isOpen && (
                        <ul id={id} className="px-5 py-3">
                           {section.lessons.map((lesson) => (
                              <li key={lesson.id} className="flex items-start gap-3 py-2 text-[15px]">
                                 <MonitorPlay aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                 <span className="flex-1">{lesson.lessonTitle}</span>
                                 <span className="figures whitespace-nowrap text-sm text-muted-foreground">{lesson.lessonDuration}</span>
                              </li>
                           ))}
                        </ul>
                     )}
                  </div>
               )
            })}
         </div>
      </>
   )
}
