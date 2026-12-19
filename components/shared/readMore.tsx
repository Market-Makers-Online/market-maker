'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** Long text clamped to four lines below `lg`, with a "Read more" button only when something is actually cut off. */
export default function ReadMore({ children, className }: { children: React.ReactNode; className?: string }) {
   const ref = useRef<HTMLParagraphElement>(null)
   const [open, setOpen] = useState(false)
   const [clamped, setClamped] = useState(false)

   useEffect(() => {
      const el = ref.current
      if (el) setClamped(el.scrollHeight > el.clientHeight + 1)
   }, [])

   return (
      <>
         <p ref={ref} className={cn(className, !open && 'line-clamp-4 lg:line-clamp-none')}>{children}</p>
         {clamped && !open && (
            <button type="button" onClick={() => setOpen(true)} className="mt-1 min-h-11 text-sm font-semibold underline underline-offset-4 lg:hidden">
               Read more
            </button>
         )}
      </>
   )
}
