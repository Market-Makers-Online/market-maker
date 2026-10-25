import { cn } from "@/lib/utils"
import type { BatchState } from "@/lib/batches"

const dot: Record<BatchState, string> = {
   open: "bg-open",
   soon: "bg-soon",
   running: "bg-primary",
   completed: "bg-muted-foreground/50",
}

const text: Record<BatchState, string> = {
   open: "text-open",
   soon: "text-soon",
   running: "text-primary",
   completed: "text-muted-foreground",
}

/** Status is a dot plus words, so it never relies on colour alone. */
export default function StatusMark({ state, label, className }: { state: BatchState; label: string; className?: string }) {
   return (
      <span className={cn("inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap", text[state], className)}>
         <span aria-hidden className={cn("size-2 rounded-full", dot[state])} />
         {label}
      </span>
   )
}
