import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

export function CopyButton({ text, label = "העתקה", className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      title={done ? "הועתק" : label}
      aria-label={label}
      className={cn("inline-flex size-8 items-center justify-center rounded-md text-site-muted hover:bg-site-hover hover:text-site-fg", className)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          setTimeout(() => setDone(false), 1500)
        } catch {
          /* הדפדפן חסם העתקה */
        }
      }}
    >
      {done ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  )
}
