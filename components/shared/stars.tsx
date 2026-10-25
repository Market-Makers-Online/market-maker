import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

/** "4.8 ★★★★★ (1,204)" — the rating line used on cards and course pages. */
export default function Stars({ rating, count, tone = 'light', showValue = true, className }: { rating: number; count?: number; tone?: 'light' | 'dark'; showValue?: boolean; className?: string }) {
   const filled = Math.round(rating)
   const on = tone === 'dark' ? 'fill-amber-300 text-amber-300' : 'fill-soon text-soon'
   const off = tone === 'dark' ? 'fill-white/20 text-white/20' : 'fill-rule text-rule'

   return (
      <span className={cn('figures inline-flex items-center gap-1.5 text-sm', className)}>
         {showValue && <span className={cn('font-bold', tone === 'dark' ? 'text-amber-300' : 'text-soon')}>{rating.toFixed(1)}</span>}
         <span aria-hidden className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={cn('size-3.5', i < filled ? on : off)} />)}
         </span>
         <span className="sr-only">Rated {rating.toFixed(1)} out of 5</span>
         {count != null && count > 0 && (
            <span className={tone === 'dark' ? 'text-white/70' : 'text-muted-foreground'}>({count.toLocaleString('en-IN')})</span>
         )}
      </span>
   )
}
