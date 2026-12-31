/**
 * הכפתור של מערכת העיצוב. הבסיס: button.tsx בסגנון וגה (shadcn-ui/ui).
 * הסטיות מוגה, המשתנים שצריך וההערות לפיתוח: docs/components/button.md
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { IconLoader2 } from "@tabler/icons-react"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary-gradient text-primary-foreground hover:bg-primary-gradient-hover active:bg-primary-gradient-active",
        outline:
          "border-input bg-background bg-clip-padding shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground active:bg-muted-strong dark:bg-input/30 dark:hover:bg-input/50 dark:active:bg-muted-strong",
        "outline-primary":
          "border-link bg-background bg-clip-padding text-link shadow-xs hover:bg-primary-soft aria-expanded:bg-primary-soft active:border-link-active active:bg-primary-soft-hover active:text-link-active",
        dashed:
          "border-dashed border-subtle-foreground/60 focus-visible:border-solid bg-background bg-clip-padding hover:bg-muted hover:text-foreground active:bg-muted-strong dark:bg-input/30 dark:hover:bg-input/50 dark:active:bg-muted-strong",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_10%)]",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground active:bg-muted-strong dark:hover:bg-muted/50 dark:active:bg-muted-strong",
        "ghost-muted":
          "text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground active:bg-muted-strong dark:hover:bg-muted/50 dark:active:bg-muted-strong",
        link: "text-link underline-offset-4 hover:underline active:text-link-active",
        "destructive-solid":
          "bg-destructive-solid text-white hover:bg-destructive-solid-hover active:bg-destructive-solid-active focus-visible:border-destructive/40 focus-visible:ring-destructive/30",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/30 active:bg-destructive/30 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:active:bg-destructive/40",
        "destructive-ghost":
          "text-destructive hover:bg-destructive/10 focus-visible:border-destructive/40 focus-visible:ring-destructive/30 active:bg-destructive/20 dark:hover:bg-destructive/20 dark:active:bg-destructive/30",
      },
      size: {
        xs: "h-6 gap-1 px-2 text-xs has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-2.5 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
        default: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        lg: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        icon: "size-9",
        "icon-lg": "size-10",
      },
      shape: {
        default: "",
        round: "rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default", shape: "default" },
  }
)

interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** ספינר לפני הטקסט, במקום האייקון אם יש. הכפתור דהוי ולא לחיץ */
  isLoading?: boolean
}

function Button({ className, variant = "default", size = "default", shape = "default", asChild = false, isLoading = false, disabled, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={isLoading || undefined}
      aria-busy={isLoading || undefined}
      disabled={disabled || isLoading}
      className={cn(buttonVariants({ variant, size, shape }), isLoading && "[&_svg:not([data-slot=spinner])]:hidden", className)}
      {...props}
    >
      {isLoading && !asChild ? (
        <>
          <IconLoader2 data-slot="spinner" data-icon="inline-start" className="animate-spin" aria-hidden />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
