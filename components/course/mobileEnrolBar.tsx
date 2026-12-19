'use client'

import { useEffect, useState } from 'react'
import { money } from '@/components/course/courseCard'
import { cn } from '@/lib/utils'

/**
 * Price and enrol button pinned to the bottom of the screen below `lg`, so the main action is always one tap away.
 * It steps aside while the purchase card (which has the same button) or the footer is on screen.
 */
export default function MobileEnrolBar({ price, comparePrice, children }: { price: number; comparePrice: number; children: React.ReactNode }) {
   const [show, setShow] = useState(false)

   useEffect(() => {
      const targets = [document.getElementById('purchase-card'), document.querySelector('footer')].filter((t): t is HTMLElement => !!t)
      const visible = new Set<Element>()
      const io = new IntersectionObserver((entries) => {
         for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target)
            else visible.delete(e.target)
         }
         setShow(visible.size === 0)
      })
      targets.forEach((t) => io.observe(t))
      return () => io.disconnect()
   }, [])

   return (
      <div
         inert={!show}
         className={cn(
            'fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t-2 border-ink bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_16px_-8px_hsl(215_50%_12%/0.25)] transition-transform duration-300 ease-out-expo motion-reduce:transition-none lg:hidden',
            show ? 'translate-y-0' : 'translate-y-full'
         )}
      >
         <p className="figures flex items-baseline gap-2">
            <span className="text-xl font-bold">{money(price)}</span>
            {comparePrice > price && <span className="text-sm text-muted-foreground line-through">{money(comparePrice)}</span>}
         </p>
         {children}
      </div>
   )
}
