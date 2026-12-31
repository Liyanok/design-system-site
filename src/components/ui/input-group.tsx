/**
 * שדה עם תוספת בתוך המסגרת. הבסיס: input-group.tsx בסגנון וגה (shadcn-ui/ui).
 * בשדה מושבת כל השדה דהוי, כולל המסגרת. הסטיות מוגה וההערות לפיתוח: docs/components/input.md
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const inputGroupVariants = cva(
  "group/input-group relative flex w-full min-w-0 items-center rounded-md border border-input text-base shadow-xs transition-[color,box-shadow] outline-none not-has-[:focus-visible,[aria-invalid=true],[data-slot=input-group-control]:disabled]:hover:border-subtle-foreground not-has-[[aria-invalid=true]]:has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-2 not-has-[[aria-invalid=true]]:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/30 has-[[data-slot=input-group-control]:disabled]:pointer-events-none has-[[data-slot=input-group-control]:disabled]:opacity-50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:bg-destructive/5 has-[[aria-invalid=true]]:ring-destructive/30 has-[>textarea]:h-auto has-[>textarea]:flex-col md:text-sm dark:bg-input/30 dark:has-[[aria-invalid=true]]:bg-destructive/10",
  {
    variants: {
      size: {
        xs: "h-6 md:text-xs [--field-px:--spacing(2)] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 [--field-px:--spacing(2.5)] [&_svg:not([class*='size-'])]:size-4",
        default: "h-9 [--field-px:--spacing(2.5)] [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 [--field-px:--spacing(2.5)] [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: { size: "default" },
  }
)

interface InputGroupProps extends React.ComponentProps<"div">, VariantProps<typeof inputGroupVariants> {}

/** שדה עם תוספת בתוך המסגרת: אייקון, טקסט, מונה או כפתור */
function InputGroup({ className, size = "default", ...props }: InputGroupProps) {
  return <div role="group" data-slot="input-group" data-size={size} className={cn(inputGroupVariants({ size }), className)} {...props} />
}

const controlReset =
  "min-w-0 flex-1 rounded-none border-0 bg-transparent text-[length:inherit] shadow-none outline-none focus-visible:ring-0 disabled:opacity-100 aria-invalid:bg-transparent md:text-[length:inherit] dark:bg-transparent dark:aria-invalid:bg-transparent"

function InputGroupInput({ className, ...props }: Omit<React.ComponentProps<"input">, "size">) {
  return <Input data-slot="input-group-control" className={cn(controlReset, "h-full px-(--field-px) py-0", className)} {...props} />
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <Textarea data-slot="input-group-control" className={cn(controlReset, "w-full resize-none", className)} {...props} />
}

const addonVariants = cva(
  "flex cursor-text items-center gap-1.5 text-muted-foreground tabular-nums select-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      align: {
        "inline-start": "order-first ps-(--field-px) [&+input]:ps-1.5",
        "inline-end": "order-last pe-(--field-px) has-[>button]:pe-1",
        "block-end": "order-last w-full justify-end px-2.5 pb-2 text-xs",
      },
    },
    defaultVariants: { align: "inline-start" },
  }
)

interface InputGroupAddonProps extends React.ComponentProps<"div">, VariantProps<typeof addonVariants> {}

function InputGroupAddon({ className, align = "inline-start", ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(addonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return
        e.currentTarget.parentElement?.querySelector<HTMLElement>("input, textarea")?.focus()
      }}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea }
export type { InputGroupProps, InputGroupAddonProps }
