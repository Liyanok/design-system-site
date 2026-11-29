import { cn } from "@/lib/utils"

export function SoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-site-border-strong px-2 text-[11px] leading-5 text-site-muted",
        className,
      )}
    >
      בקרוב
    </span>
  )
}
