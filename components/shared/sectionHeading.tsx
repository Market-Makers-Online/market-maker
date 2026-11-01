import { cn } from '@/lib/utils'

// `badge` is still accepted (the CMS sends it) but is no longer drawn: the heading says it all.
export default function SectionHeading({ title, description, className }: { badge?: string, title: string, description?: string, className?: string }) {
   return (
      <div data-reveal className={cn('mb-12 max-w-3xl', className)}>
         <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
         {description &&
            <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground text-pretty">
               {description}
            </p>
         }
      </div>
   )
}
