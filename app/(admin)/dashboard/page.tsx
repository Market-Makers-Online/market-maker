export const dynamic = 'force-dynamic';

import Link from "next/link";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { buttonVariants } from "@/components/ui/button";
import StatusMark from "@/components/shared/statusMark";
import { cn, getBatchDuration } from "@/lib/utils";
import { batchStatus, dateRange } from "@/lib/batches";
import { getCourseData, getUserEnrollment } from "@/lib/api";
import { auth } from "@/auth"
import { redirect } from "next/navigation";
import placeholder from "@/public/assets/course_sample.jpeg";
import type { CourseType } from "@/models/courseType";

type Enrollment = Awaited<ReturnType<typeof getUserEnrollment>>[number];
type Row = Omit<Enrollment, "course"> & { status: ReturnType<typeof batchStatus>; course?: CourseType };

const DAY = 1000 * 60 * 60 * 24;

function progressOf(e: Pick<Enrollment, "startDate" | "endDate">) {
   const start = new Date(e.startDate).getTime();
   const end = new Date(e.endDate).getTime();
   const total = Math.max(1, Math.ceil((end - start) / DAY) + 1);
   const day = Math.min(total, Math.max(1, Math.ceil((Date.now() - start) / DAY)));
   return { total, day, percent: Math.round((day / total) * 100) };
}

const views = [
   { id: 'all', label: 'All', match: () => true },
   { id: 'in-progress', label: 'In progress', match: (r: Row) => r.status.state === 'running' },
   { id: 'upcoming', label: 'Upcoming', match: (r: Row) => r.status.state === 'open' || r.status.state === 'soon' },
   { id: 'completed', label: 'Completed', match: (r: Row) => r.status.state === 'completed' },
] as const;

// Running first, then soonest to start, then most recently finished.
const rank = { running: 0, soon: 1, open: 1, completed: 2 } as const;

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
   const session = await auth()
   if (!session?.user)
      redirect(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/login`);

   const [{ view: viewParam }, enrollments, courses] = await Promise.all([searchParams, getUserEnrollment(session.user.id), getCourseData()]);

   const rows: Row[] = enrollments
      .map((e) => ({ ...e, status: batchStatus(e), course: courses.find((c) => c.id === e.course) }))
      .sort((a, b) => rank[a.status.state] - rank[b.status.state] ||
         (a.status.state === 'completed'
            ? new Date(b.endDate).getTime() - new Date(a.endDate).getTime()
            : new Date(a.startDate).getTime() - new Date(b.startDate).getTime()));

   const view = views.find((v) => v.id === viewParam) ?? views[0];
   const shown = rows.filter(view.match);

   if (rows.length === 0) {
      return (
         <div className="max-w-xl py-6">
            <h2 className="text-2xl font-bold">Start learning today</h2>
            <p className="mt-2 text-muted-foreground">
               When you enrol in a batch, the course appears here with its dates and your progress.
            </p>
            <Link href="/courses" className={cn(buttonVariants({ size: 'lg' }), 'mt-6 h-11 px-6 text-base font-semibold')}>
               Browse courses
            </Link>
         </div>
      );
   }

   return (
      <div>
         <nav aria-label="Filter courses" className="flex flex-wrap gap-2">
            {views.map((v) => {
               const count = rows.filter(v.match).length;
               const active = v.id === view.id;
               return (
                  <Link
                     key={v.id}
                     href={v.id === 'all' ? '/dashboard' : `/dashboard?view=${v.id}`}
                     aria-current={active ? 'page' : undefined}
                     className={cn(
                        'figures inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                        active ? 'border-ink bg-ink text-white' : 'border-input hover:bg-paper'
                     )}
                  >
                     {v.label}
                     <span className={active ? 'text-white/70' : 'text-muted-foreground'}>{count}</span>
                  </Link>
               );
            })}
         </nav>

         {shown.length === 0 ? (
            <div className="py-12">
               <h2 className="text-xl font-bold">Nothing here yet</h2>
               <p className="mt-1 text-muted-foreground">
                  {view.id === 'in-progress' ? 'None of your batches is running right now.' :
                     view.id === 'upcoming' ? 'You have no batches waiting to start.' : 'You have not finished a batch yet.'}
               </p>
            </div>
         ) : (
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
               {shown.map((r) => <LearningCard key={r.name} r={r} />)}
            </ul>
         )}

         <div data-reveal className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-paper p-6">
            <p className="font-semibold">Ready for your next course?</p>
            <Link href="/courses" className={cn(buttonVariants({ variant: 'outline' }), 'h-10 border-ink font-semibold')}>Browse courses</Link>
         </div>
      </div>
   )
}

function LearningCard({ r }: { r: Row }) {
   const running = r.status.state === 'running';
   const p = progressOf(r);
   const batchName = r.course?.batches?.docs?.find((b) => b.title === r.title)?.name ?? r.name;

   return (
      <li data-reveal className="group relative flex flex-col rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ring">
         <div className="relative aspect-video overflow-hidden rounded-xl border border-rule bg-paper">
            <Image src={r.course?.image?.url || placeholder} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw"
               className="object-cover transition-[filter] group-hover:brightness-90" />
         </div>
         <h2 className="mt-3 font-bold leading-snug line-clamp-2">
            <Link href={`/courses/${r.course?.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
               {r.course?.title ?? r.name}
            </Link>
         </h2>
         <p className="figures mt-1 text-sm text-muted-foreground">{batchName} · {dateRange(r)} · {getBatchDuration(r.startDate, r.endDate)}</p>

         <div className="mt-auto pt-4">
            {running ? (
               <>
                  <Progress value={p.percent} className="h-1.5" aria-label={`Batch progress ${p.percent}%`} />
                  <p className="figures mt-1.5 flex justify-between text-xs text-muted-foreground">
                     <span>Day {p.day} of {p.total}</span>
                     <span>{r.status.label}</span>
                  </p>
               </>
            ) : r.status.state === 'completed' ? (
               <>
                  <Progress value={100} className="h-1.5" aria-label="Batch complete" />
                  <p className="mt-1.5 text-xs text-muted-foreground">Completed</p>
               </>
            ) : (
               <StatusMark state={r.status.state} label={r.status.label} className="text-xs" />
            )}
         </div>
      </li>
   );
}
