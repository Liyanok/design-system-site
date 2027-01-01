/**
 * תיבת בחירה עם חיפוש ועם בחירה מרובה. הבסיס: combobox.tsx בסגנון וגה (shadcn-ui/ui), שבנוי על Base UI.
 * הסטיות מוגה, המשתנים שצריך וההערות לפיתוח: docs/components/select.md
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { IconCheck, IconChevronDown, IconLoader2, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput, type InputGroupProps } from "@/components/ui/input-group"
import { listItem, listItemIndicator, listLabel, listPopup } from "@/components/ui/select"
import { usePortalContainer } from "@/components/ui/portal-container-context"

const Combobox = ComboboxPrimitive.Root
const ComboboxValue = ComboboxPrimitive.Value
const ComboboxCollection = ComboboxPrimitive.Collection

function ComboboxTrigger({ className, children, isLoading, ...props }: ComboboxPrimitive.Trigger.Props & { isLoading?: boolean }) {
  return (
    <ComboboxPrimitive.Trigger data-slot="combobox-trigger" className={className} {...props}>
      {children}
      {isLoading ? <IconLoader2 data-slot="spinner" className="animate-spin text-muted-foreground" aria-hidden /> : <IconChevronDown className="pointer-events-none text-muted-foreground" />}
    </ComboboxPrimitive.Trigger>
  )
}

const ghostIcon = (xs?: boolean) => <Button variant="ghost-muted" size="icon-xs" className={cn("disabled:opacity-100", xs && "size-5")} />

interface ComboboxInputProps extends Omit<ComboboxPrimitive.Input.Props, "size">, Pick<InputGroupProps, "size"> {
  showTrigger?: boolean
  showClear?: boolean
  isLoading?: boolean
}

/** שדה שמקלידים בו, והרשימה מסתננת */
function ComboboxInput({ className, children, size, disabled, showTrigger = true, showClear = false, isLoading, ...props }: ComboboxInputProps) {
  const xs = size === "xs"
  return (
    <ComboboxPrimitive.InputGroup render={<InputGroup size={size} className={className as string} />}>
      <ComboboxPrimitive.Input disabled={disabled} render={<InputGroupInput />} {...props} />
      <InputGroupAddon align="inline-end" className="gap-0">
        {showClear && <ComboboxPrimitive.Clear data-slot="combobox-clear" aria-label="ניקוי" disabled={disabled} render={ghostIcon(xs)}><IconX /></ComboboxPrimitive.Clear>}
        {showTrigger && <ComboboxTrigger isLoading={isLoading} aria-label="פתיחת הרשימה" disabled={disabled} render={ghostIcon(xs)} className="bg-transparent!" />}
      </InputGroupAddon>
      {children}
    </ComboboxPrimitive.InputGroup>
  )
}

function ComboboxContent({ className, side = "bottom", sideOffset = 4, align = "start", alignOffset = 0, anchor, ...props }: ComboboxPrimitive.Popup.Props & Pick<ComboboxPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "anchor">) {
  return (
    <ComboboxPrimitive.Portal container={usePortalContainer()}>
      <ComboboxPrimitive.Positioner side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset} anchor={anchor} positionMethod="fixed" className="isolate z-50">
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            "group/combobox-content relative max-h-72 w-(--anchor-width) max-w-(--available-width) min-w-36 origin-(--transform-origin) overflow-hidden duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:w-auto *:data-[slot=input-group]:shadow-none",
            listPopup,
            className as string
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

const ComboboxList = ({ className, ...props }: ComboboxPrimitive.List.Props) => (
  <ComboboxPrimitive.List data-slot="combobox-list" className={cn("max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0", className)} {...props} />
)

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(listItem, "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[selected]:bg-primary-soft data-[selected]:text-foreground data-[selected]:data-highlighted:bg-primary-soft-hover", className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator render={<span className={listItemIndicator} />}><IconCheck /></ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

const ComboboxLabel = ({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) => <ComboboxPrimitive.GroupLabel data-slot="combobox-label" className={cn(listLabel, className)} {...props} />
const ComboboxGroup = ComboboxPrimitive.Group
const ComboboxEmpty = ({ className, ...props }: ComboboxPrimitive.Empty.Props) => (
  <ComboboxPrimitive.Empty data-slot="combobox-empty" className={cn("hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex", className)} {...props} />
)

const comboboxChipsVariants = cva(
  "group/combobox-chips relative flex w-full min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent pe-8 text-sm shadow-xs transition-[color,box-shadow] not-focus-within:not-has-aria-invalid:not-has-[:disabled]:hover:border-subtle-foreground focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 has-[:disabled]:pointer-events-none has-[:disabled]:opacity-50 has-aria-invalid:border-destructive has-aria-invalid:bg-destructive/5 has-aria-invalid:ring-destructive/30 dark:bg-input/30 dark:has-aria-invalid:bg-destructive/10",
  {
    variants: {
      size: {
        xs: "min-h-6 gap-1 py-px ps-2 pe-6 text-xs has-data-[slot=combobox-chip]:ps-0.5 [&_[data-slot=combobox-chip]]:h-5",
        sm: "min-h-8 py-1 ps-2.5 has-data-[slot=combobox-chip]:ps-1.5",
        default: "min-h-9 py-1.5 ps-2.5 has-data-[slot=combobox-chip]:ps-1.5",
        lg: "min-h-10 py-2 ps-2.5 has-data-[slot=combobox-chip]:ps-1.5",
      },
    },
    defaultVariants: { size: "default" },
  }
)

interface ComboboxChipsProps extends Omit<React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips>, "className">, VariantProps<typeof comboboxChipsVariants> {
  className?: string
  isLoading?: boolean
  disabled?: boolean
  /** טקסט ליד החץ, למשל מונה "2/3" */
  counter?: React.ReactNode
  /** count: שורה אחת, כמה תגיות שנכנס ואז "+N". כשנמצאים בשדה רואים את כולן. wrap: תמיד כל התגיות, והשדה גדל */
  overflow?: "count" | "wrap"
}

const CollapsedContext = React.createContext(false)

/** בחירה מרובה: כל ערך שנבחר הוא תגית */
function ComboboxChips({ className, size = "default", isLoading, disabled, counter, overflow = "count", children, onFocus, onBlur, ...props }: ComboboxChipsProps) {
  const [inside, setInside] = React.useState(false)
  const collapsed = overflow === "count" && !inside
  return (
    <ComboboxPrimitive.Chips data-slot="combobox-chips" data-size={size} className={cn(comboboxChipsVariants({ size }), counter && "pe-16", collapsed && "flex-nowrap overflow-clip", className)}
      onFocus={(e) => { setInside(true); onFocus?.(e) }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInside(false); onBlur?.(e) }}
      {...props}
    >
      <CollapsedContext.Provider value={collapsed}>{children}</CollapsedContext.Provider>
      <span className={cn("absolute end-1 flex items-center gap-1 text-muted-foreground tabular-nums", size === "xs" ? "end-0.5 top-px" : size === "sm" ? "top-[3px]" : size === "lg" ? "top-[7px]" : "top-[5px]")}>
        {counter}
        <ComboboxTrigger isLoading={isLoading} disabled={disabled} aria-label="פתיחת הרשימה" render={ghostIcon(size === "xs")} className={cn("bg-transparent!", size !== "xs" && "[&_svg]:size-4!")} />
      </span>
    </ComboboxPrimitive.Chips>
  )
}

const chip = "flex h-5.5 w-fit max-w-full items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground"

function ComboboxChip({ className, children, showRemove = true, ...props }: ComboboxPrimitive.Chip.Props & { showRemove?: boolean }) {
  return (
    <ComboboxPrimitive.Chip data-slot="combobox-chip" className={cn(chip, showRemove && "pe-0.5", className)} {...props}>
      <span className="truncate">{children}</span>
      {showRemove && <ComboboxPrimitive.ChipRemove data-slot="combobox-chip-remove" aria-label="הסרה" className="flex size-4 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground [&_svg]:size-3"><IconX /></ComboboxPrimitive.ChipRemove>}
    </ComboboxPrimitive.Chip>
  )
}

/** התגיות עצמן. כשהשדה מצומצם, מודד כמה נכנסות ברוחב ומציג את השאר כמספר */
function ComboboxChipsValue({ children }: { children: (value: string) => React.ReactNode }) {
  return <ComboboxPrimitive.Value>{(values: string[]) => <FittingChips values={values}>{children}</FittingChips>}</ComboboxPrimitive.Value>
}

function FittingChips({ values, children }: { values: string[]; children: (value: string) => React.ReactNode }) {
  const collapsed = React.useContext(CollapsedContext)
  const counterRef = React.useRef<HTMLSpanElement>(null)
  const [fit, setFit] = React.useState(values.length)

  React.useLayoutEffect(() => {
    const root = counterRef.current?.closest<HTMLElement>("[data-slot=combobox-chips]")
    if (!collapsed || !root) return
    const chips = [...root.querySelectorAll<HTMLElement>("[data-slot=combobox-chip]")]
    const measure = () => {
      const style = getComputedStyle(root)
      const gap = parseFloat(style.columnGap)
      const input = root.querySelector<HTMLElement>("[data-slot=combobox-chip-input]")
      const room = root.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd) - parseFloat(input ? getComputedStyle(input).minWidth : "0")
      const widths = chips.map((c) => c.offsetWidth + gap)
      const total = widths.reduce((a, b) => a + b, 0)
      if (total <= room) return setFit(chips.length)
      let left = room - counterRef.current!.offsetWidth - gap
      let count = 0
      while (count < widths.length && left >= widths[count]) left -= widths[count++]
      setFit(Math.max(1, count))
    }
    measure()
    const observer = new ResizeObserver(measure)
    ;[root, ...chips].forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [collapsed, values])

  const hidden = collapsed ? Math.max(0, values.length - fit) : 0
  return (
    <>
      {values.map((v, i) => <span key={v} className={hidden && i >= fit ? "invisible absolute" : cn("contents", collapsed && fit === 1 && "*:min-w-0")}>{children(v)}</span>)}
      {collapsed && <span ref={counterRef} dir="ltr" aria-hidden className={cn(chip, "invisible absolute")}>+{values.length}</span>}
      {hidden > 0 && <span dir="ltr" data-slot="combobox-chip-count" aria-label={`ועוד ${hidden}`} className={cn(chip, "shrink-0")}>+{hidden}</span>}
    </>
  )
}

const ComboboxChipsInput = ({ className, ...props }: ComboboxPrimitive.Input.Props) => (
  <ComboboxPrimitive.Input data-slot="combobox-chip-input" className={cn(React.useContext(CollapsedContext) ? "w-4 min-w-4" : "min-w-16", "flex-1 bg-transparent outline-none max-md:text-base max-md:leading-5 placeholder:text-faint-foreground aria-invalid:placeholder:text-destructive", className)} {...props} />
)

const useComboboxAnchor = () => React.useRef<HTMLDivElement | null>(null)

export { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxChipsValue, ComboboxCollection, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList, ComboboxTrigger, ComboboxValue, useComboboxAnchor }
