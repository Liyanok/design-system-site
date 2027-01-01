/**
 * תיבת הבחירה של מערכת העיצוב. הבסיס: select.tsx בסגנון וגה (shadcn-ui/ui).
 * הסטיות מוגה, המשתנים שצריך וההערות לפיתוח: docs/components/select.md
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Select as SelectPrimitive } from "radix-ui"
import { IconCheck, IconChevronDown, IconChevronUp, IconLoader2 } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { usePortalContainer } from "@/components/ui/portal-container-context"

const selectTriggerVariants = cva(
  "group/select-trigger flex w-fit min-w-0 items-center justify-between gap-1.5 rounded-md border border-input bg-transparent text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none not-disabled:not-aria-invalid:not-focus-visible:not-data-[state=open]:not-data-popup-open:hover:border-subtle-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-faint-foreground aria-invalid:border-destructive aria-invalid:bg-destructive/5 aria-invalid:ring-destructive/30 aria-invalid:data-placeholder:text-destructive dark:bg-input/30 dark:aria-invalid:bg-destructive/10 *:data-[slot=select-value]:flex *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 *:data-[slot=select-value]:truncate [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        xs: "h-6 ps-2 pe-1.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 ps-2.5 pe-2 [&_svg:not([class*='size-'])]:size-4",
        default: "h-9 ps-2.5 pe-2 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 ps-2.5 pe-2 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/** פתוח: אותו מראה של שדה בפוקוס */
const openRing = "data-[state=open]:border-ring data-[state=open]:ring-2 data-[state=open]:ring-ring/30 aria-invalid:data-[state=open]:border-destructive aria-invalid:data-[state=open]:ring-destructive/30"

/** משותף לתיבת בחירה ולתיבה עם חיפוש. כמו ב-Radix וב-Base UI, מעבר עכבר מדגיש את הפריט */
const listItem =
  "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 ps-2 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
const listItemIndicator = "pointer-events-none absolute end-2 flex size-4 items-center justify-center text-link"
const listLabel = "px-2 py-1.5 text-xs text-muted-foreground"
const listPopup = "rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10"

const Select = SelectPrimitive.Root
const SelectValue = (props: React.ComponentProps<typeof SelectPrimitive.Value>) => <SelectPrimitive.Value data-slot="select-value" {...props} />

interface SelectTriggerProps extends React.ComponentProps<typeof SelectPrimitive.Trigger>, VariantProps<typeof selectTriggerVariants> {
  /** האפשרויות נטענות: ספינר במקום החץ. התיבה לא דהויה */
  isLoading?: boolean
}

function SelectTrigger({ className, size = "default", isLoading = false, children, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      aria-busy={isLoading || undefined}
      className={cn(selectTriggerVariants({ size }), openRing, className)}
      {...props}
    >
      {children}
      {isLoading ? (
        <IconLoader2 data-slot="spinner" className="animate-spin text-muted-foreground" aria-hidden />
      ) : (
        <SelectPrimitive.Icon asChild>
          <IconChevronDown className="text-muted-foreground" />
        </SelectPrimitive.Icon>
      )}
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({ className, children, position = "popper", align = "start", ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal container={usePortalContainer()}>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto duration-100 data-[align-trigger=true]:animate-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
          listPopup,
          position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg]:size-4"><IconChevronUp /></SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport data-position={position} className="data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg]:size-4"><IconChevronDown /></SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

const SelectGroup = ({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) => <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-1 p-1", className)} {...props} />
const SelectLabel = ({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) => <SelectPrimitive.Label data-slot="select-label" className={cn(listLabel, className)} {...props} />
const SelectSeparator = ({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) => <SelectPrimitive.Separator data-slot="select-separator" className={cn("pointer-events-none h-px bg-border", className)} {...props} />

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(listItem, "focus:bg-accent focus:text-accent-foreground data-[state=checked]:bg-primary-soft data-[state=checked]:text-foreground data-[state=checked]:focus:bg-primary-soft-hover *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className)}
      {...props}
    >
      <span className={listItemIndicator}><SelectPrimitive.ItemIndicator><IconCheck /></SelectPrimitive.ItemIndicator></span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, listItem, listItemIndicator, listLabel, listPopup, selectTriggerVariants }
export type { SelectTriggerProps }
