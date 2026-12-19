import type { CourseBatchType, CourseType } from "@/models/courseType"

export type BatchState = "open" | "soon" | "running" | "completed"

export interface BatchStatus {
   state: BatchState
   label: string
   /** whole days until start (open/soon) or until end (running) */
   days: number
}

const DAY = 1000 * 60 * 60 * 24

export function batchStatus(batch: Pick<CourseBatchType, "startDate" | "endDate">, now = new Date()): BatchStatus {
   const start = new Date(batch.startDate).getTime()
   const end = new Date(batch.endDate).getTime()
   const t = now.getTime()

   if (start > t) {
      const days = Math.ceil((start - t) / DAY)
      return days <= 7
         ? { state: "soon", label: days === 1 ? "Starts tomorrow" : `Starts in ${days} days`, days }
         : { state: "open", label: "Open for enrolment", days }
   }
   if (end >= t) {
      const days = Math.max(0, Math.ceil((end - t) / DAY))
      return { state: "running", label: days === 0 ? "Ends today" : `${days} day${days === 1 ? "" : "s"} left`, days }
   }
   return { state: "completed", label: "Completed", days: 0 }
}

/** "28 Mar" (adds the year when it is not the current year). */
export function shortDate(dateString: string, now = new Date()) {
   const d = new Date(dateString)
   const sameYear = d.getFullYear() === now.getFullYear()
   return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      ...(sameYear ? {} : { year: "numeric" }),
      timeZone: "Asia/Kolkata",
   })
}

export function dateRange(batch: Pick<CourseBatchType, "startDate" | "endDate">) {
   const a = shortDate(batch.startDate)
   const b = shortDate(batch.endDate)
   return a === b ? a : `${a} – ${b}`
}

export const publishedBatches = (course: CourseType) =>
   (course.batches?.docs ?? []).filter((b) => b._status === "published")

const ORDER: Record<BatchState, number> = { soon: 0, open: 0, running: 1, completed: 2 }

/** The batch a visitor can still join soonest, if any. */
export function nextOpenBatch(course: CourseType, now = new Date()) {
   return publishedBatches(course)
      .map((batch) => ({ batch, status: batchStatus(batch, now) }))
      .filter((r) => r.status.state === "open" || r.status.state === "soon")
      .sort((a, b) => new Date(a.batch.startDate).getTime() - new Date(b.batch.startDate).getTime())[0]
}

/** Plain data for course cards. Batch status depends on "now", so resolve it on the server once. */
export function catalogItems(courses: CourseType[], now = new Date()) {
   return courses.map((course) => {
      const next = nextOpenBatch(course, now)
      return {
         course,
         next: next ? { name: next.batch.name, startDate: next.batch.startDate, state: next.status.state, label: next.status.label, days: next.status.days } : null,
      }
   })
}

/** Batches a learner can pick from: enrolling first (soonest start), then running, then completed (latest first). */
export function sortForEnrolment<T extends Pick<CourseBatchType, "startDate" | "endDate">>(batches: T[], now = new Date()): T[] {
   return [...batches].sort((a, b) => {
      const sa = batchStatus(a, now).state
      const sb = batchStatus(b, now).state
      if (ORDER[sa] !== ORDER[sb]) return ORDER[sa] - ORDER[sb]
      const ta = new Date(a.startDate).getTime()
      const tb = new Date(b.startDate).getTime()
      return sa === "completed" ? tb - ta : ta - tb
   })
}
