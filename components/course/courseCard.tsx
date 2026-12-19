import Link from 'next/link'
import Image from 'next/image'
import courseImage from '@/public/assets/course_sample.jpeg'
import Stars from '@/components/shared/stars'
import { courseRating } from '@/lib/ratings'
import { shortDate, type BatchState } from '@/lib/batches'
import { cn } from '@/lib/utils'
import type { CourseType } from '@/models/courseType'

export interface CatalogItem {
   course: CourseType
   next: { name: string; startDate: string; state: BatchState; label: string; days: number } | null
}

export const money = (n: number) => `₹${n.toLocaleString('en-IN')}`

const capitalize = (s?: string) => (s ? s[0].toUpperCase() + s.slice(1) : '')

/** Course card: image, title, instructor, rating, facts, price. The whole card is one link. */
export default function CourseCard({ item, href }: { item: CatalogItem; href: string }) {
   const { course, next } = item
   const rating = courseRating(course.reviews)

   return (
      <article className="group relative flex w-full flex-col rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ring">
         <div className="relative aspect-video overflow-hidden rounded-xl border border-rule bg-paper">
            <Image
               src={course.image?.url || courseImage}
               alt=""
               fill
               sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
               className="object-cover transition-[filter,transform] duration-500 ease-out-expo group-hover:scale-[1.03] group-hover:brightness-90 motion-reduce:transition-[filter] motion-reduce:group-hover:scale-100"
            />
            {next && (
               <span
                  className={cn(
                     'absolute left-2 top-2 rounded-xl px-2 py-0.5 text-xs font-bold',
                     next.state === 'soon' ? 'bg-soon-soft text-soon' : 'bg-open-soft text-open'
                  )}
               >
                  {next.state === 'soon' ? next.label : 'Enrolling now'}
               </span>
            )}
         </div>

         <h3 className="mt-3 text-[17px] font-bold leading-snug line-clamp-2">
            <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
               {course.title}
            </Link>
         </h3>
         {course.instructor?.name && <p className="mt-1 text-sm text-muted-foreground">{course.instructor.name}</p>}
         {rating && <Stars rating={rating.average} count={rating.count} className="mt-1" />}
         <p className="mt-1 text-sm text-muted-foreground">
            {[capitalize(course.level), course.duration, course.student > 0 && `${course.student.toLocaleString('en-IN')} learners`].filter(Boolean).join(' · ')}
         </p>

         <p className="figures mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold">{money(course.price)}</span>
            {course.comparePrice > course.price && (
               <span className="text-sm text-muted-foreground line-through">{money(course.comparePrice)}</span>
            )}
         </p>
         <p className="mt-auto pt-2 text-sm">
            {next
               ? <span className="text-foreground">Next batch starts <span className="figures font-semibold">{shortDate(next.startDate)}</span></span>
               : <span className="text-muted-foreground">New batch dates coming soon</span>}
         </p>
      </article>
   )
}
