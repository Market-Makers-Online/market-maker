import type { CourseReviewType } from '@/models/courseType'

/** Fewer written reviews than this and an average says nothing, so no stars are shown. */
export const MIN_REVIEWS = 3

/** Star values (1–5) of the written reviews; blank or out-of-range entries are dropped. */
export const reviewScores = (reviews: CourseReviewType[] = []) =>
   reviews.map((r) => parseInt(r.rating)).filter((n) => n >= 1 && n <= 5)

/** The rating shown anywhere on the site: the average of the written reviews, or null until there are MIN_REVIEWS of them. */
export function courseRating(reviews: CourseReviewType[] = []) {
   const scores = reviewScores(reviews)
   if (scores.length < MIN_REVIEWS) return null
   return { average: scores.reduce((a, b) => a + b, 0) / scores.length, count: scores.length }
}
