import Link from "next/link"
import Image from "next/image"
import heroImage from "@/public/assets/hero-learning.jpg"
import { buttonVariants } from "@/components/ui/button"
import Stars from "@/components/shared/stars"
import GlowButton from "@/components/shared/glowButton"
import CourseCard from "@/components/course/courseCard"
import { cn } from "@/lib/utils"
import { getCourseData } from "@/lib/api"
import { catalogItems } from "@/lib/batches"

const arrive = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:fill-mode-both"

export default async function HomeBanner({ props }: { props: any }) {
   const items = catalogItems(await getCourseData().catch(() => []))
   const courses = items.map((i) => i.course)

   const learners = courses.reduce((n, c) => n + (c.student || 0), 0)
   const rated = courses.filter((c) => c.rating > 0)
   const rating = rated.length ? rated.reduce((n, c) => n + c.rating, 0) / rated.length : 0
   // Enrolling courses first, then the most popular.
   const featured = [...items].sort((a, b) => Number(!!b.next) - Number(!!a.next) || (b.course.student || 0) - (a.course.student || 0)).slice(0, 4)

   return (
      <>
         <section className="border-b border-rule bg-paper">
            <div className="container grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
               <div>
                  {/* One staggered arrival on load; the hero image stays put so it paints as the LCP. */}
                  <h1 className={cn(arrive, "text-5xl font-bold xl:text-6xl")}>
                     {props.title}
                     {props.titleHighlight && ` ${props.titleHighlight}`}
                  </h1>
                  <p className={cn(arrive, "delay-100 mt-5 max-w-[60ch] text-lg leading-8 text-muted-foreground text-pretty")}>{props.subtitle}</p>

                  <div className={cn(arrive, "delay-200 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center")}>
                     {props.primaryAction && (
                        <GlowButton href={props.primaryAction.href} className="w-full sm:w-auto">
                           {props.primaryAction.label}
                        </GlowButton>
                     )}
                     {props.secondaryAction && (
                        <Link href={props.secondaryAction.href} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 border-primary px-7 text-base font-semibold text-primary hover:text-primary justify-center")}>
                           {props.secondaryAction.label}
                        </Link>
                     )}
                  </div>

                  {learners > 0 && (
                     <p className={cn(arrive, "delay-300 figures mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground")}>
                        <span><span className="font-bold text-foreground">{learners.toLocaleString("en-IN")}</span> learners have joined</span>
                        {rating > 0 && <Stars rating={rating} />}
                     </p>
                  )}
               </div>

               <Image
                  src={props?.image?.url || heroImage}
                  alt=""
                  width={1200}
                  height={900}
                  priority
                  className="aspect-[4/3] w-full rounded-xl border border-rule bg-background object-cover"
               />
            </div>
         </section>

         {featured.length > 0 && (
            <section className="container py-14 md:py-20">
               <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                     <h2 className="text-3xl font-bold md:text-4xl">Start with a course</h2>
                     <p className="mt-2 text-muted-foreground">Live, instructor-led batches for beginners.</p>
                  </div>
                  <Link href="/courses" className="font-semibold text-primary underline-offset-4 hover:underline">
                     View all courses
                  </Link>
               </div>
               <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                  {featured.map((item) => (
                     <li key={item.course.id} data-reveal className="flex">
                        <CourseCard item={item} href={`/courses/${item.course.slug}`} />
                     </li>
                  ))}
               </ul>
            </section>
         )}
      </>
   )
}
