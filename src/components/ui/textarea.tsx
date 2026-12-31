/**
 * תיבת הטקסט של מערכת העיצוב. הבסיס: textarea.tsx בסגנון וגה (shadcn-ui/ui), עם אותו עיצוב של השדה.
 * הסטיות מוגה וההערות לפיתוח: docs/components/input.md
 */
import * as React from "react"
import { cn } from "@/lib/utils"
import { inputVariants } from "@/components/ui/input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(inputVariants(), "flex field-sizing-content h-auto min-h-16 py-2", className)} {...props} />
}

export { Textarea }
