import Link from 'next/link'
import { cn } from '@/lib/utils'
import { buttonVariants } from '../ui/button'

export default function PromoBanner({ props }: { props: any }) {
   return (
      <section className="bg-ink text-white">
         <div className="container grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
            <h2 data-reveal className="text-4xl font-bold md:text-5xl lg:col-span-6">{props.sectionHeading.title}</h2>
            <div data-reveal className="lg:col-span-6">
               <p className="max-w-[55ch] text-lg leading-relaxed text-white/75">{props.description}</p>
               <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {props.primaryAction && (
                     <Link
                        href={props.primaryAction.href}
                        className={cn(buttonVariants({ size: "lg" }), "h-11 bg-white px-6 text-base text-ink hover:bg-white/90 justify-center")}
                     >
                        {props.primaryAction.label}
                     </Link>
                  )}
                  {props.secondaryAction && (
                     <Link
                        href={props.secondaryAction.href}
                        className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 border-white/40 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white justify-center")}
                     >
                        {props.secondaryAction.label}
                     </Link>
                  )}
               </div>
            </div>
         </div>
      </section>
   )
}
