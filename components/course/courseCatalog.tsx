'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import CourseCard, { type CatalogItem } from './courseCard'
import { courseRating } from '@/lib/ratings'
import { cn } from '@/lib/utils'

type Sort = 'popular' | 'rating' | 'price-asc' | 'price-desc'

const sorters: Record<Sort, (a: CatalogItem, b: CatalogItem) => number> = {
   popular: (a, b) => (b.course.student || 0) - (a.course.student || 0),
   rating: (a, b) => (courseRating(b.course.reviews)?.average ?? 0) - (courseRating(a.course.reviews)?.average ?? 0),
   'price-asc': (a, b) => a.course.price - b.course.price,
   'price-desc': (a, b) => b.course.price - a.course.price,
}

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1)

export default function CourseCatalog(props: { items: CatalogItem[]; slug: string }) {
   // Remount when the header search changes ?q= so the field and results follow the URL.
   const q = useSearchParams().get('q') ?? ''
   return <Catalog key={q} initialQuery={q} {...props} />
}

function Catalog({ items, slug, initialQuery }: { items: CatalogItem[]; slug: string; initialQuery: string }) {
   const [query, setQuery] = useState(initialQuery)
   const [topics, setTopics] = useState<string[]>([])
   const [levels, setLevels] = useState<string[]>([])
   const [openOnly, setOpenOnly] = useState(false)
   const [sort, setSort] = useState<Sort>('popular')
   const [showFilters, setShowFilters] = useState(false)

   const allTopics = useMemo(() => Array.from(new Set(items.map((i) => i.course.category).filter(Boolean))), [items])
   const allLevels = useMemo(() => Array.from(new Set(items.map((i) => i.course.level).filter(Boolean))), [items])

   const q = query.trim().toLowerCase()
   const shown = items
      .filter(({ course, next }) =>
         (topics.length === 0 || topics.includes(course.category)) &&
         (levels.length === 0 || levels.includes(course.level)) &&
         (!openOnly || next) &&
         (!q || `${course.title} ${course.description} ${course.category} ${course.instructor?.name ?? ''}`.toLowerCase().includes(q)))
      .sort(sorters[sort])

   const filterCount = topics.length + levels.length + (openOnly ? 1 : 0)
   const clear = () => { setTopics([]); setLevels([]); setOpenOnly(false); setQuery('') }
   const toggle = (list: string[], set: (v: string[]) => void, value: string) =>
      set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

   return (
      <section className="container grid gap-8 py-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
         <aside data-reveal aria-label="Filters" className={cn('lg:block', showFilters ? 'block' : 'hidden')}>
            <div className="space-y-7 lg:sticky lg:top-24">
               <FilterGroup legend="Topic">
                  {allTopics.map((t) => (
                     <Check key={t} label={t} count={items.filter((i) => i.course.category === t).length}
                        checked={topics.includes(t)} onChange={() => toggle(topics, setTopics, t)} />
                  ))}
               </FilterGroup>
               {allLevels.length > 0 && (
                  <FilterGroup legend="Level">
                     {allLevels.map((l) => (
                        <Check key={l} label={capitalize(l)} count={items.filter((i) => i.course.level === l).length}
                           checked={levels.includes(l)} onChange={() => toggle(levels, setLevels, l)} />
                     ))}
                  </FilterGroup>
               )}
               <FilterGroup legend="Availability">
                  <Check label="Enrolling now" count={items.filter((i) => i.next).length}
                     checked={openOnly} onChange={() => setOpenOnly(!openOnly)} />
               </FilterGroup>
               {filterCount > 0 && (
                  <button type="button" onClick={clear} className="text-sm font-semibold text-primary underline-offset-4 hover:underline cursor-pointer">
                     Clear all filters
                  </button>
               )}
            </div>
         </aside>

         <div className="min-w-0">
            <div data-reveal className="relative mb-4 sm:max-w-sm">
               <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
               <Input type="search" aria-label="Search courses" placeholder="Search courses" value={query}
                  onChange={(e) => setQuery(e.target.value)} className="h-11 pl-9" />
            </div>

            <div data-reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
               <h2 className="figures text-xl font-bold" role="status">
                  {shown.length} {shown.length === 1 ? 'result' : 'results'}
                  {q && <span className="font-normal text-muted-foreground"> for “{query.trim()}”</span>}
               </h2>
               <div className="flex items-center gap-2">
                  <button
                     type="button"
                     onClick={() => setShowFilters(!showFilters)}
                     aria-expanded={showFilters}
                     className="inline-flex h-10 items-center gap-2 rounded-xl border border-input px-3 text-sm font-semibold lg:hidden cursor-pointer"
                  >
                     <SlidersHorizontal className="size-4" />
                     Filters{filterCount > 0 && ` (${filterCount})`}
                  </button>
                  <label className="flex items-center gap-2 text-sm">
                     <span className="text-muted-foreground">Sort by</span>
                     <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value as Sort)}
                        className="h-10 rounded-xl border border-input bg-background px-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring"
                     >
                        <option value="popular">Most popular</option>
                        <option value="rating">Highest rated</option>
                        <option value="price-asc">Price: low to high</option>
                        <option value="price-desc">Price: high to low</option>
                     </select>
                  </label>
               </div>
            </div>

            {shown.length === 0 ? (
               <div className="py-16">
                  <h3 className="text-2xl font-bold">No courses match your filters</h3>
                  <p className="mt-2 max-w-[50ch] text-muted-foreground">Remove a filter or try a different search term.</p>
                  <button type="button" onClick={clear} className="mt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline cursor-pointer">
                     Clear all filters
                  </button>
               </div>
            ) : (
               // Cards glide to their new slot when a filter or sort reflows the grid, so the eye can follow them.
               // reducedMotion="user" drops the movement but keeps the fades.
               <MotionConfig reducedMotion="user" transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}>
                  <ul data-reveal className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                     <AnimatePresence initial={false} mode="popLayout">
                        {shown.map((item) => (
                           <motion.li
                              key={item.course.id}
                              layout="position"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0, transition: { duration: 0.12 } }}
                              className="flex"
                           >
                              <CourseCard item={item} href={`/${slug}/${item.course.slug}`} />
                           </motion.li>
                        ))}
                     </AnimatePresence>
                  </ul>
               </MotionConfig>
            )}
         </div>
      </section>
   )
}

function FilterGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
   return (
      <div className="border-t border-rule pt-4 first:border-t-0 first:pt-0">
         <fieldset>
            <legend className="mb-3 text-base font-bold">{legend}</legend>
            <div className="space-y-2.5">{children}</div>
         </fieldset>
      </div>
   )
}

function Check({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
   return (
      <label className="flex cursor-pointer items-start gap-2.5 text-sm">
         <input type="checkbox" checked={checked} onChange={onChange} className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]" />
         <span className="flex-1">{label}</span>
         <span className="figures text-muted-foreground">{count}</span>
      </label>
   )
}
