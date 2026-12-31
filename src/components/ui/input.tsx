/**
 * שדה הטקסט של מערכת העיצוב. הבסיס: input.tsx בסגנון וגה (shadcn-ui/ui).
 * הסטיות מוגה, המשתנים שצריך וההערות לפיתוח: docs/components/input.md
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const inputVariants = cva(
  "w-full min-w-0 rounded-md border border-input bg-transparent text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-faint-foreground not-disabled:not-aria-invalid:not-focus-visible:hover:border-subtle-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:bg-destructive/5 aria-invalid:ring-destructive/30 aria-invalid:placeholder:text-destructive md:text-sm dark:bg-input/30 dark:aria-invalid:bg-destructive/10",
  {
    variants: {
      size: {
        xs: "h-6 px-2 md:text-xs",
        sm: "h-8 px-2.5",
        default: "h-9 px-2.5 py-1",
        lg: "h-10 px-2.5 py-1",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/** size של HTML (רוחב בתווים) מוחלף בגודל שלנו */
interface InputProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputVariants> {}

function Input({ className, type, size = "default", ...props }: InputProps) {
  return <input type={type} data-slot="input" data-size={size} className={cn(inputVariants({ size }), className)} {...props} />
}

export { Input, inputVariants }
export type { InputProps }
