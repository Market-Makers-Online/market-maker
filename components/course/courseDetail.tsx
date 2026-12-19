import Image from 'next/image';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Check, PlayCircle, Star, Users } from 'lucide-react';
import { CourseType } from "@/models/courseType"
import { BatchEnrollDialog } from '@/components/dialog/batchEnrollDialog';
import { BrochureDownloadButton } from '@/components/course/brochureDownloadButton';
import CourseContent from '@/components/course/courseContent';
import Stars from '@/components/shared/stars';
import { courseRating, reviewScores } from '@/lib/ratings';
import MobileEnrolBar from '@/components/course/mobileEnrolBar';
import StatusMark from '@/components/shared/statusMark';
import { batchStatus, dateRange, sortForEnrolment } from '@/lib/batches';
import { getBatchDuration } from '@/lib/utils';
import { money } from '@/components/course/courseCard';
import courseImage from '@/public/assets/course_sample.jpeg';
import { User } from 'next-auth';

const tabs = [
   { id: 'learn', label: 'What you’ll learn' },
   { id: 'content', label: 'Course content' },
   { id: 'instructor', label: 'Instructor' },
   { id: 'reviews', label: 'Reviews' },
]

export default function CourseDetail({ course, user }: { course?: CourseType, user?: User }) {
   if (!course)
      return null;

   // Same list the enrol dialog offers: published batches that have not started yet and the learner has not joined.
   // Running and completed batches are hidden.
   const batches = sortForEnrolment(
      course.batches.docs.filter((batch) => {
         const { state } = batchStatus(batch)
         return batch._status === 'published' &&
            (state === 'open' || state === 'soon') &&
            (!user || !batch.users.some((u) => u.user === user.id))
      })
   )
   const enrolledInOpen = !!user && course.batches.docs.some((batch) => {
      const { state } = batchStatus(batch)
      return batch._status === 'published' && (state === 'open' || state === 'soon') && batch.users.some((u) => u.user === user.id)
   })
   const discount = course.comparePrice > course.price ? Math.round((1 - course.price / course.comparePrice) * 100) : 0
   const rating = courseRating(course.reviews)

   const visibleTabs = tabs.filter((t) =>
      t.id === 'learn' ? course.whatYouLearnPoints?.length :
         t.id === 'content' ? course.curriculums?.length :
            t.id === 'reviews' ? course.reviews?.length : true)

   return (
      <div className="container grid gap-10 pb-16 lg:grid-cols-12 lg:gap-12">
         {/* Purchase card: first on mobile, floated over the dark hero on large screens. */}
         <aside className="relative z-10 -mx-4 sm:mx-0 lg:order-last lg:col-span-4 lg:-mt-72">
            <div id="purchase-card" className="overflow-hidden border-b border-rule bg-background sm:rounded-xl sm:border lg:sticky lg:top-20 lg:shadow-xl">
               <div className="relative aspect-video bg-paper">
                  <Image src={course.image?.url || courseImage} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
               </div>

               <div className="p-6">
                  <p className="figures flex flex-wrap items-baseline gap-x-3">
                     <span className="text-3xl font-bold">{money(course.price)}</span>
                     {discount > 0 && (
                        <>
                           <span className="text-muted-foreground line-through">{money(course.comparePrice)}</span>
                           <span className="font-semibold">{discount}% off</span>
                        </>
                     )}
                  </p>

                  <div className="mt-4">
                     <BatchEnrollDialog course={course} batches={batches} />
                     {course.brochure?.url && <BrochureDownloadButton url={course.brochure.url} />}
                  </div>

                  <div className="mt-6">
                     <h2 className="mb-2 font-bold">Batches</h2>
                     {batches.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                           {enrolledInOpen ? 'You have joined every batch that is open for enrolment.' : 'No batch is open for enrolment right now.'}
                        </p>
                     ) : (
                        <ul className="divide-y divide-rule text-sm">
                           {batches.slice(0, 4).map((batch) => {
                              const status = batchStatus(batch)
                              return (
                                 <li key={batch.id} className="py-2.5 first:pt-0">
                                    <p className="figures flex justify-between gap-3">
                                       <span className="font-semibold">{batch.name}</span>
                                       <span className="text-muted-foreground">{dateRange(batch)}</span>
                                    </p>
                                    <p className="mt-0.5 flex justify-between gap-3">
                                       <StatusMark state={status.state} label={status.label} className="text-xs" />
                                       <span className="figures text-xs text-muted-foreground">{getBatchDuration(batch.startDate, batch.endDate)}</span>
                                    </p>
                                 </li>
                              )
                           })}
                        </ul>
                     )}
                  </div>

                  {course.thisCourseIncludes?.length > 0 && (
                     <div className="mt-6">
                        <h2 className="mb-2 font-bold">This course includes:</h2>
                        <ul className="space-y-2 text-sm">
                           {course.thisCourseIncludes.map((item) => (
                              <li key={item.id} className="flex items-start gap-2.5">
                                 <PlayCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                 {item.title}
                              </li>
                           ))}
                        </ul>
                     </div>
                  )}
               </div>
            </div>
         </aside>

         <div className="min-w-0 lg:col-span-8 lg:pt-8">
            <nav aria-label="On this page" className="sticky top-16 z-[5] -mx-4 mb-8 flex gap-6 overflow-x-auto border-b border-rule bg-background px-4 sm:mx-0 sm:px-0">
               {visibleTabs.map((t) => (
                  <a key={t.id} href={`#${t.id}`}
                     className="whitespace-nowrap border-b-2 border-transparent py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-ink hover:text-foreground focus-visible:border-primary focus-visible:text-foreground focus-visible:outline-none">
                     {t.label}
                  </a>
               ))}
            </nav>

            <div className="space-y-12">
               {course.whatYouLearnPoints?.length > 0 && (
                  <section id="learn" data-reveal className="scroll-mt-32 rounded-xl border border-rule p-6">
                     <h2 className="mb-4 text-2xl font-bold">What you’ll learn</h2>
                     <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
                        {course.whatYouLearnPoints.map((item) => (
                           <li key={item.id} className="flex items-start gap-3 text-[15px]">
                              <Check aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
                              {item.title}
                           </li>
                        ))}
                     </ul>
                  </section>
               )}

               {course.skills?.length > 0 && (
                  <section data-reveal>
                     <h2 className="mb-3 text-xl font-bold">Skills you’ll gain</h2>
                     <ul className="flex flex-wrap gap-2">
                        {course.skills.map((skill) => (
                           <li key={skill.id} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium">{skill.title}</li>
                        ))}
                     </ul>
                  </section>
               )}

               {course.curriculums?.length > 0 && (
                  <section id="content" data-reveal className="scroll-mt-32">
                     <h2 className="mb-3 text-2xl font-bold">Course content</h2>
                     <CourseContent curriculums={course.curriculums} />
                  </section>
               )}

               <section id="instructor" data-reveal className="scroll-mt-32">
                  <h2 className="mb-4 text-2xl font-bold">Instructor</h2>
                  <p className="text-lg font-bold text-primary">{course.instructor.name}</p>
                  <div className="mt-3 flex items-center gap-5">
                     <Avatar className="size-24 shrink-0">
                        <AvatarImage src={course.instructor.image?.url} alt="" className="object-cover" />
                        <AvatarFallback className="bg-ink text-2xl font-bold text-white">{course.instructor.name.charAt(0)}</AvatarFallback>
                     </Avatar>
                     <ul className="figures space-y-1.5 text-sm">
                        {rating && <li className="flex items-center gap-2"><Star aria-hidden className="size-4" />{rating.average.toFixed(1)} average from {rating.count} reviews</li>}
                        {course.student > 0 && <li className="flex items-center gap-2"><Users aria-hidden className="size-4" />{course.student.toLocaleString('en-IN')} learners</li>}
                     </ul>
                  </div>
                  <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">{course.instructor.bio}</p>
               </section>

               {course.reviews?.length > 0 && <Reviews course={course} />}
            </div>
         </div>

         <MobileEnrolBar price={course.price} comparePrice={course.comparePrice}>
            <BatchEnrollDialog course={course} batches={batches} triggerClassName="h-11 w-auto px-6" />
         </MobileEnrolBar>
      </div>
   )
}

function Reviews({ course }: { course: CourseType }) {
   const scores = reviewScores(course.reviews)
   const rating = courseRating(course.reviews)
   const written = course.reviews.length

   return (
      <section id="reviews" data-reveal className="scroll-mt-32">
         <h2 className="text-2xl font-bold">Learner feedback</h2>
         <p className="mt-1 text-sm text-muted-foreground">{written} written {written === 1 ? 'review' : 'reviews'}</p>

         {rating && (
            <div className="mt-5 grid items-center gap-6 sm:grid-cols-[9rem_1fr]">
               <div className="text-center">
                  <p className="figures text-6xl font-bold text-soon">{rating.average.toFixed(1)}</p>
                  <Stars rating={rating.average} showValue={false} className="mt-1 justify-center" />
                  <p className="mt-1 text-sm font-semibold text-soon">Average rating</p>
               </div>
               <ul className="space-y-1.5" aria-label="Rating breakdown">
                  {[5, 4, 3, 2, 1].map((n) => {
                     const pct = Math.round((scores.filter((r) => r === n).length / scores.length) * 100)
                     return (
                        <li key={n} className="figures grid grid-cols-[1fr_auto_3rem] items-center gap-3 text-sm">
                           <span className="h-2 overflow-hidden rounded-full bg-secondary">
                              <span className="block h-full bg-muted-foreground/70" style={{ width: `${pct}%` }} />
                           </span>
                           <Stars rating={n} showValue={false} />
                           <span className="text-primary">{pct}%</span>
                        </li>
                     )
                  })}
               </ul>
            </div>
         )}

         <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {course.reviews.map((r) => (
               <li key={r.id} className="border-t border-rule pt-5">
                  <div className="flex items-center gap-3">
                     <Avatar className="size-10">
                        <AvatarFallback className="bg-ink font-bold text-white">
                           {r.reviewer.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                     </Avatar>
                     <div>
                        <p className="font-bold">{r.reviewer}</p>
                        <Stars rating={parseInt(r.rating) || 0} showValue={false} />
                     </div>
                  </div>
                  <p className="mt-3 max-w-[60ch] leading-relaxed">{r.review}</p>
               </li>
            ))}
         </ul>
      </section>
   )
}
