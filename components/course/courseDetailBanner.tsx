import { CalendarClock, Globe } from 'lucide-react';
import BreadcrumbWrap from '@/components/shared/breadcrumbWrap';
import Stars from '@/components/shared/stars';
import { courseRating } from '@/lib/ratings';
import ReadMore from '@/components/shared/readMore';
import { CourseType } from '@/models/courseType';
import { BreadcrumbType } from '@/models/breadcrumbType';
import { nextOpenBatch } from '@/lib/batches';
import { format } from 'date-fns'
import { User } from 'next-auth';

// Dark course hero. The purchase card is rendered by CourseDetail and pulled up over this band,
// so the text column stops at two thirds of the width on large screens.
export default function CourseDetailBanner({ slug, course }: { slug: string, course?: CourseType, user?: User }) {
   if (!course)
      return null;

   const breadcrumbItems: BreadcrumbType[] = [
      { label: 'Courses', href: `/${slug}` },
      ...(course.category ? [{ label: course.category, href: `/${slug}?q=${encodeURIComponent(course.category)}` }] : []),
      { label: course.title },
   ]
   const next = nextOpenBatch(course);
   const rating = courseRating(course.reviews);

   return (
      <section className="bg-ink text-white">
         <div className="container py-10 lg:min-h-[22rem] lg:py-12">
            <div className="lg:w-[calc(66.666%-1.5rem)]">
               <BreadcrumbWrap items={breadcrumbItems} tone="dark" />

               <h1 data-reveal className="mt-5 text-4xl font-bold md:text-5xl">{course.title}</h1>
               <div data-reveal className="mt-4">
                  <ReadMore className="max-w-[60ch] text-lg leading-8 text-white/85 text-pretty">{course.description}</ReadMore>
               </div>

               <div data-reveal className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {next && (
                     <span className={next.status.state === 'soon' ? 'rounded-xl bg-soon-soft px-2 py-0.5 font-bold text-soon' : 'rounded-xl bg-open-soft px-2 py-0.5 font-bold text-open'}>
                        {next.status.state === 'soon' ? next.status.label : 'Enrolling now'}
                     </span>
                  )}
                  {rating && <Stars rating={rating.average} tone="dark" />}
                  {rating && <a href="#reviews" className="figures text-sky-300 underline underline-offset-4 hover:text-sky-200">({rating.count} reviews)</a>}
                  {course.student > 0 && <span className="figures">{course.student.toLocaleString('en-IN')} learners</span>}
               </div>

               {course.instructor?.name && (
                  <p data-reveal className="mt-3 text-sm">
                     Created by <a href="#instructor" className="text-sky-300 underline underline-offset-4 hover:text-sky-200">{course.instructor.name}</a>
                  </p>
               )}

               <p data-reveal className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/85">
                  <span className="flex items-center gap-1.5"><CalendarClock aria-hidden className="size-4" />Last updated {format(course.updatedAt, 'MM/yyyy')}</span>
                  <span className="flex items-center gap-1.5"><Globe aria-hidden className="size-4" />English</span>
               </p>
            </div>
         </div>
      </section>
   )
}
