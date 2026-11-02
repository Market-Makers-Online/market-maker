import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import courseImage from '@/public/assets/course_sample.jpeg'
import Stars from '@/components/shared/stars'
import { money, type CatalogItem } from '@/components/course/courseCard'
import { shortDate } from '@/lib/batches'
import { cn } from '@/lib/utils'

const capitalize = (s?: string) => (s ? s[0].toUpperCase() + s.slice(1) : '')

/** The hero's course card: one course shown properly, so the hero keeps its height however many courses exist. The whole card is one link. */
export default function FeaturedCourse({ item, moreCount, moreHref }: { item: CatalogItem; moreCount: number; moreHref: string }) {
   const { course, next } = item
   const lectures = course.curriculums?.reduce((n, s) => n + s.lessons.length, 0) ?? 0
   const learn = course.whatYouLearnPoints?.slice(0, 4) ?? []
   const discount = course.comparePrice > course.price ? Math.floor((1 - course.price / course.comparePrice) * 100) : 0
   const facts = [capitalize(course.level), course.duration, lectures > 0 && `${lectures} ${lectures === 1 ? 'lecture' : 'lectures'}`].filter(Boolean).join(' · ')

   return (
      <div>
         <article className="group relative overflow-hidden rounded-xl border border-rule bg-card shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ring">
            <div className="relative aspect-[2/1] overflow-hidden border-b border-rule bg-paper">
               <Image
                  src={course.image?.url || courseImage}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
               />
               {next && (
                  <span className={cn('absolute left-3 top-3 rounded-xl px-2 py-0.5 text-xs font-bold', next.state === 'soon' ? 'bg-soon-soft text-soon' : 'bg-open-soft text-open')}>
                     {next.state === 'soon' ? next.label : 'Enrolling now'}
                  </span>
               )}
            </div>

            <div className="p-5 sm:p-6">
               <h2 className="text-2xl font-bold leading-snug">
                  <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                     {course.title}
                  </Link>
               </h2>
               <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  {course.instructor?.name && <span>{course.instructor.name}</span>}
                  {course.rating > 0 && <Stars rating={course.rating} count={course.review} />}
                  {course.student > 0 && <span className="figures">{course.student.toLocaleString('en-IN')} learners</span>}
               </div>
               {facts && <p className="figures mt-1 text-sm text-muted-foreground">{facts}</p>}

               {learn.length > 0 ? (
                  <div className="mt-5">
                     <p className="mb-2 text-sm font-bold">What you’ll learn</p>
                     <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        {learn.map((point) => (
                           <li key={point.id} className="flex items-start gap-2.5 text-[15px]">
                              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-open" strokeWidth={2.5} />
                              {point.title}
                           </li>
                        ))}
                     </ul>
                  </div>
               ) : course.description ? (
                  <p className="mt-5 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{course.description}</p>
               ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-2 border-ink px-5 py-4 sm:px-6">
               <div>
                  <p className="figures flex items-baseline gap-2">
                     <span className="text-2xl font-bold">{money(course.price)}</span>
                     {discount > 0 && (
                        <>
                           <span className="text-sm text-muted-foreground line-through">{money(course.comparePrice)}</span>
                           <span className="text-sm font-semibold text-open">{discount}% off</span>
                        </>
                     )}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                     {next ? <>Next batch starts <span className="figures font-semibold text-foreground">{shortDate(next.startDate)}</span></> : 'New batch dates coming soon'}
                  </p>
               </div>
               <span aria-hidden className="inline-flex h-10 items-center gap-2 rounded-xl border border-ink px-4 text-sm font-semibold text-ink transition-colors group-hover:bg-ink group-hover:text-white motion-reduce:transition-none">
                  View course <ArrowRight className="size-4" />
               </span>
            </div>
         </article>

         {moreCount > 0 && (
            <p className="mt-4 text-sm">
               <Link href={moreHref} className="font-semibold text-primary underline-offset-4 hover:underline">
                  + {moreCount} more {moreCount === 1 ? 'course' : 'courses'}
               </Link>
            </p>
         )}
      </div>
   )
}
