import Link from "next/link"
import Image from "next/image"
import heroImage from "@/public/assets/hero-learning.jpg"
import { buttonVariants } from "@/components/ui/button"
import Stars from "@/components/shared/stars"
import CourseCard from "@/components/course/courseCard"
import FeaturedCourse from "@/components/home/featuredCourse"
import { cn, siteHref } from "@/lib/utils"
import { courseRating } from "@/lib/ratings"
import { getCourseData } from "@/lib/api"
import { catalogItems } from "@/lib/batches"

// Defaults for copy the CMS can override (Home > Home Banner). An empty field falls back to these.
const defaults = {
   heading: "Learn the Indian stock market, the Shariah‑compliant way.", // non-breaking hyphen keeps "Shariah-compliant" on one line
   description: "Live, instructor-led classes for absolute beginners, from market basics to screening stocks for Shariah compliance yourself.",
   instructorLine: "Taught live by {name}",
   coursesHeading: "More courses",
   coursesSubtitle: "Live, instructor-led batches for beginners.",
   coursesLinkLabel: "View all courses",
   instructorHeading: "Taught live by {name}",
}
const text = (value: unknown, fallback: string) => (typeof value === "string" && value.trim() ? value : fallback)

/** Writes `{name}` in CMS text as the instructor's name, in bold. */
function WithName({ text, name }: { text: string; name: string }) {
   const i = text.indexOf("{name}")
   if (i < 0) return <>{text}</>
   return <>{text.slice(0, i)}<span className="font-semibold text-foreground">{name}</span>{text.slice(i + 6).replaceAll("{name}", name)}</>
}

export default async function HomeBanner({ props }: { props: any }) {
   const items = catalogItems(await getCourseData().catch(() => []))
   const courses = items.map((i) => i.course)

   // Each course reports its own learner count, so the total counts enrolments: one person in two courses is two.
   const enrolments = courses.reduce((n, c) => n + (c.student || 0), 0)
   const rating = courseRating(courses.flatMap((c) => c.reviews ?? []))
   // Enrolling courses first, then the most popular. The CMS can pin the hero course; the rest follow below it.
   const byPriority = (a: (typeof items)[number], b: (typeof items)[number]) => Number(!!b.next) - Number(!!a.next) || (b.course.student || 0) - (a.course.student || 0)
   const ranked = [...items].sort(byPriority)
   const pinned = typeof props.featuredCourse === "object" ? props.featuredCourse?.id : props.featuredCourse
   const spotlight = items.find((i) => i.course.id === pinned) ?? ranked[0]
   const more = ranked.filter((i) => i !== spotlight).slice(0, 4)

   const instructor = courses.find((c) => c.instructor?.name)?.instructor

   const copy = {
      heading: text(props.hero?.heading, defaults.heading),
      description: text(props.hero?.description, defaults.description),
      instructorLine: text(props.hero?.instructorLine, defaults.instructorLine),
      coursesHeading: text(props.coursesSection?.heading, defaults.coursesHeading),
      coursesSubtitle: text(props.coursesSection?.subtitle, defaults.coursesSubtitle),
      coursesLinkLabel: text(props.coursesSection?.linkLabel, defaults.coursesLinkLabel),
      instructorHeading: text(props.instructorSection?.heading, defaults.instructorHeading),
   }

   return (
      <>
         <section className="border-b border-rule bg-paper">
            <div className="container grid items-start gap-6 py-8 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
               <div className="lg:col-span-6">
                  <h1 data-reveal className="border-t-2 border-ink pt-5 text-[2.5rem] leading-[1.02] font-bold [font-stretch:80%] text-balance sm:pt-6 sm:text-6xl xl:text-[4rem]">{copy.heading}</h1>
                  <p data-reveal className="mt-4 max-w-[44ch] text-lg leading-8 text-muted-foreground text-pretty sm:mt-5">{copy.description}</p>

                  <div data-reveal className={cn("mt-6 gap-3 sm:mt-8 sm:flex sm:items-center", props.secondaryAction ? "grid grid-cols-2" : "flex")}>
                     <Link
                        href={siteHref(props.primaryAction?.href || "/courses")}
                        className={cn(buttonVariants({ size: "lg" }), "h-12 justify-center px-4 text-base font-semibold sm:px-7")}
                     >
                        {props.primaryAction?.label || "Browse courses"}
                     </Link>
                     {props.secondaryAction && (
                        <Link href={siteHref(props.secondaryAction.href)} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 justify-center border-ink px-4 text-base font-semibold text-ink hover:bg-ink hover:text-white sm:px-7")}>
                           {props.secondaryAction.label}
                        </Link>
                     )}
                  </div>

                  {enrolments > 0 && (
                     <p data-reveal className="figures mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground sm:mt-8">
                        <span><span className="font-bold text-foreground">{enrolments.toLocaleString("en-IN")}</span> enrolments so far</span>
                        {rating && <Stars rating={rating.average} count={rating.count} />}
                        {/* The hero card already names the instructor; on phones this line only pushes the price down. */}
                        {instructor && <span className="max-sm:hidden"><WithName text={copy.instructorLine} name={instructor.name} /></span>}
                     </p>
                  )}
               </div>

               <div data-reveal className="lg:col-span-6">
                  {spotlight ? (
                     <FeaturedCourse item={spotlight} moreCount={items.length - 1} moreHref={more.length > 0 ? "#more-courses" : "/courses"} />
                  ) : (
                     <Image
                        src={props?.image?.url || heroImage}
                        alt=""
                        width={1200}
                        height={900}
                        priority
                        className="aspect-[4/3] w-full rounded-xl border border-rule bg-background object-cover"
                     />
                  )}
               </div>
            </div>
         </section>

         <section className="container grid gap-5 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
            <h2 data-reveal className="text-3xl font-bold md:text-4xl lg:col-span-5">
               {props.title}
               {props.titleHighlight && ` ${props.titleHighlight}`}
            </h2>
            <p data-reveal className="max-w-[65ch] text-lg leading-8 text-muted-foreground text-pretty lg:col-span-7">{props.subtitle}</p>
         </section>

         {more.length > 0 && (
            <section id="more-courses" className="container scroll-mt-20 pb-14 md:pb-20">
               <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-6">
                  <div>
                     <h2 className="text-3xl font-bold md:text-4xl">{copy.coursesHeading}</h2>
                     {copy.coursesSubtitle && <p className="mt-2 text-muted-foreground">{copy.coursesSubtitle}</p>}
                  </div>
                  <Link href="/courses" className="font-semibold text-primary underline-offset-4 hover:underline">
                     {copy.coursesLinkLabel}
                  </Link>
               </div>
               <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                  {more.map((item) => (
                     <li key={item.course.id} data-reveal className="flex">
                        <CourseCard item={item} href={`/courses/${item.course.slug}`} />
                     </li>
                  ))}
               </ul>
            </section>
         )}

         {instructor && (
            <section className="bg-ink text-white">
               <div className="container grid items-center gap-8 py-14 md:gap-10 md:py-20 lg:grid-cols-12 lg:gap-14">
                  {/* No photo, no tile: a letter in a portrait frame reads as a missing image, not a person. */}
                  {instructor.image?.url && (
                     <div data-reveal className="relative aspect-[4/5] w-full max-w-[12rem] overflow-hidden rounded-xl border border-white/15 bg-white/10 sm:max-w-xs lg:col-span-4">
                        <Image src={instructor.image.url} alt={instructor.image.alt || instructor.name} fill sizes="(min-width: 1024px) 30vw, 12rem" className="object-cover" />
                     </div>
                  )}
                  <div className={instructor.image?.url ? "lg:col-span-8" : "lg:col-span-12"}>
                     <h2 data-reveal className="border-t-2 border-white pt-5 text-4xl font-bold [font-stretch:80%] text-balance md:text-5xl">{copy.instructorHeading.replaceAll("{name}", instructor.name)}</h2>
                     <p data-reveal className="mt-5 max-w-[58ch] text-lg leading-8 text-white/80 text-pretty">{instructor.bio}</p>
                     {enrolments > 0 && (
                        <p data-reveal className="figures mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-white/75">
                           <span><span className="font-bold text-white">{enrolments.toLocaleString("en-IN")}</span> enrolments</span>
                           {rating && <Stars rating={rating.average} count={rating.count} tone="dark" />}
                        </p>
                     )}
                  </div>
               </div>
            </section>
         )}
      </>
   )
}
