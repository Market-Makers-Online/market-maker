'use client'

import { useEffect } from 'react'

const rise = [
   { opacity: 0, transform: 'translateY(2.5rem)' },
   { opacity: 1, transform: 'none' },
]
const timing = { duration: 900, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' } as const

/**
 * Scroll reveal for every `[data-reveal]` element. Mounted once in the root layout, so server components only need the attribute.
 * - On screen at load: globals.css plays a CSS entrance (server-rendered, so it works without JS).
 * - Below the fold: held back with a paused Web Animation, played when it nears the viewport, siblings staggered.
 * Nothing here writes to the DOM (no attributes or styles), so it cannot cause hydration mismatches.
 * With reduced motion neither the CSS nor this script animates anything.
 */
export default function ScrollReveal() {
   useEffect(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const held = new Map<Element, Animation>()
      const seen = new WeakSet<Element>()

      const play = (el: Element, delay: number) => {
         const anim = held.get(el)
         if (!anim) return
         held.delete(el)
         anim.effect?.updateTiming({ delay })
         // Cancel when done so the element returns to its natural style and never fights its own hover transitions.
         anim.onfinish = () => anim.cancel()
         anim.play()
      }

      const io = new IntersectionObserver((entries) => {
         entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
            .forEach((e, i) => {
               play(e.target, Math.min(i, 5) * 70)
               io.unobserve(e.target)
            })
         // Fire once an element is well inside the viewport, not the moment its top edge appears.
      }, { rootMargin: '0px 0px -20% 0px' })

      const scan = () => {
         document.querySelectorAll('[data-reveal]').forEach((el) => {
            if (seen.has(el)) return
            seen.add(el)
            // On screen or already scrolled past: leave it to the CSS entrance.
            if (el.getBoundingClientRect().top < innerHeight) return
            const anim = el.animate(rise, timing)
            anim.pause()
            held.set(el, anim)
            io.observe(el)
         })
      }

      // Pages stream in and client navigations swap content, so rescan on DOM changes.
      let frame = 0
      const mo = new MutationObserver(() => {
         cancelAnimationFrame(frame)
         frame = requestAnimationFrame(scan)
      })
      mo.observe(document.body, { childList: true, subtree: true })
      scan()

      // At the very bottom the last elements can never cross the trigger line, so release whatever is left.
      const onScroll = () => {
         if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
            [...held.keys()].forEach((el) => { play(el, 0); io.unobserve(el) })
      }
      addEventListener('scroll', onScroll, { passive: true })

      return () => {
         removeEventListener('scroll', onScroll)
         mo.disconnect()
         io.disconnect()
         cancelAnimationFrame(frame)
         // Strict Mode re-runs this effect: release anything still held so it is not stuck hidden.
         held.forEach((anim) => anim.cancel())
      }
   }, [])

   return null
}
