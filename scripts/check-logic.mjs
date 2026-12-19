// Self-check for the rating, link and duration helpers. Run: node scripts/check-logic.mjs
import assert from 'node:assert/strict'
import { siteHref, getBatchDuration } from '../lib/utils.ts'
import { courseRating } from '../lib/ratings.ts'

const r = (rating) => ({ id: rating, rating: String(rating), reviewer: 'x', review: '' })

// Ratings come from written reviews only, and stay hidden below three.
assert.equal(courseRating([r(4), r(5)]), null)
assert.deepEqual(courseRating([r(4), r(5), r(3)]), { average: 4, count: 3 })
assert.equal(courseRating([r(5), r(5), r(''), r(9)]), null, 'blank and out-of-range ratings do not count')

// CMS links stay on this deployment.
assert.equal(siteHref('https://www.marketmakersacademy.in/courses'), '/courses')
assert.equal(siteHref('https://marketmakersacademy.in/register?x=1#top'), '/register?x=1#top')
assert.equal(siteHref('privacy-and-shipping-policy'), '/privacy-and-shipping-policy')
assert.equal(siteHref('/about-us'), '/about-us')
assert.equal(siteHref('https://www.youtube.com/@mma'), 'https://www.youtube.com/@mma')
assert.equal(siteHref('mailto:info@marketmakersacademy.in'), 'mailto:info@marketmakersacademy.in')
assert.equal(siteHref(undefined), '/')

// Batch length rounds to the nearest week.
assert.equal(getBatchDuration('2027-01-02', '2027-01-17'), '2 weeks')
assert.equal(getBatchDuration('2027-01-23', '2027-02-07'), '2 weeks')
assert.equal(getBatchDuration('2027-01-17', '2027-01-17'), '1 day')
assert.equal(getBatchDuration('2027-01-01', '2027-01-07'), '7 days')

console.log('check-logic: all passed')
