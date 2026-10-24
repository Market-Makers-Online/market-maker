import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Primary call to action: dark button on a gradient glow that brightens on hover, with an arrow that extends. */
export default function GlowButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
   return (
      <span className={cn('group/glow relative inline-flex items-center justify-center', className)}>
         <span
            aria-hidden
            className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400 opacity-60 blur-lg transition-opacity duration-1000 group-hover/glow:opacity-100 group-hover/glow:duration-200 group-focus-within/glow:opacity-100 group-focus-within/glow:duration-200 motion-reduce:transition-none"
         />
         <Link
            href={href}
            className="relative inline-flex w-full items-center justify-center rounded-xl bg-ink px-8 py-3 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg hover:shadow-ink/30 focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
         >
            {children}
            <svg
               aria-hidden="true"
               viewBox="0 0 10 10"
               height="10"
               width="10"
               fill="none"
               className="-mr-1 ml-2 mt-0.5 stroke-white stroke-2"
            >
               <path d="M0 5h7" className="opacity-0 transition group-hover/glow:opacity-100 group-focus-within/glow:opacity-100" />
               <path d="M1 1l4 4-4 4" className="transition group-hover/glow:translate-x-[3px] group-focus-within/glow:translate-x-[3px] motion-reduce:transition-none" />
            </svg>
         </Link>
      </span>
   )
}
