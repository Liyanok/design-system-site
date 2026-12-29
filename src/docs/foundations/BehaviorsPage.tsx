import { useState, type ComponentProps, type ReactNode } from "react"
import { IconCheck, IconChevronDown, IconLoader2, IconPlus, IconSearch } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { DocLayout, SectionTitle } from "@/site/DocLayout"
import { DsScope } from "@/site/DsScope"

/**
 * ההתנהגויות הרוחביות שהוחלטו (design-pdm, החלטות 50 עד 56).
 * הדוגמאות מצוירות כאן עם המידות של וגה, ומראות רק את ההתנהגות. הן לא הקומפוננטות עצמן:
 * כל קומפוננטה תקבל עמוד משלה כשתיסגר.
 */

function Code({ children }: { children: ReactNode }) {
  return (
    <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] whitespace-nowrap">
      {children}
    </code>
  )
}

function Example({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-site-border">
      <h3 className="border-b border-site-border px-4 py-2.5 font-medium">{title}</h3>
      <DsScope className={cn("flex-1 p-5", className)}>{children}</DsScope>
    </section>
  )
}

const Text = ({ children }: { children: ReactNode }) => <p className="mb-4 max-w-3xl">{children}</p>
const Examples = ({ children }: { children: ReactNode }) => <div className="grid gap-6 md:grid-cols-2">{children}</div>
const Label = ({ children }: { children: ReactNode }) => <p className="mb-2 text-xs text-muted-foreground">{children}</p>

const Spinner = ({ className }: { className?: string }) => <IconLoader2 aria-hidden className={cn("size-4 shrink-0 animate-spin", className)} />

/* ---------- שדות ---------- */

const field = "flex h-9 w-full items-center rounded-md border border-input bg-transparent px-2.5 text-sm shadow-xs outline-none transition-[color,box-shadow] dark:bg-input/30"
const hovered = "border-subtle-foreground"
const focused = "border-ring ring-2 ring-ring/30"
const live = "hover:border-subtle-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"

function FieldExample() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {([["רגיל. אפשר לנסות", live], ["מעבר עכבר", hovered], ["פוקוס", focused]] as const).map(([label, cls], i) => (
        <div key={label}>
          <Label>{label}</Label>
          <input readOnly={i > 0} tabIndex={i > 0 ? -1 : undefined} aria-label={label} placeholder="שם המשימה" className={cn(field, cls)} />
        </div>
      ))}
    </div>
  )
}

/* ---------- פריט נבחר ---------- */

function ListExample() {
  const [value, setValue] = useState("בתהליך")
  return (
    <div role="listbox" aria-label="סטטוס" className="max-w-60 rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
      {["טרם החל", "בתהליך", "בוצע"].map((s) => (
        <button
          key={s}
          type="button"
          role="option"
          aria-selected={s === value}
          onClick={() => setValue(s)}
          className={cn("flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm", s === value ? "bg-primary-soft hover:bg-primary-soft-hover" : "hover:bg-accent")}
        >
          {s}
          {s === value && <IconCheck aria-hidden className="size-4 text-link" />}
        </button>
      ))}
    </div>
  )
}

function TableExample() {
  const [selected, setSelected] = useState(2)
  return (
    <div className="overflow-hidden rounded-lg border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="h-10 px-3 text-start font-medium">משימה</th>
            <th className="h-10 px-3 text-start font-medium">סטטוס</th>
          </tr>
        </thead>
        <tbody>
          {([[1, "בדיקת מסמך", "בוצע"], [2, "עדכון רשימה", "בתהליך"], [3, "שליחת סיכום", "טרם החל"]] as const).map(([k, t, s]) => (
            <tr key={k} aria-selected={k === selected} onClick={() => setSelected(k)} className={cn("cursor-default border-b last:border-0", k === selected ? "bg-primary-soft hover:bg-primary-soft-hover" : "hover:bg-muted/50")}>
              <td className="p-3">{t}</td>
              <td className="p-3 text-muted-foreground">{s}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ---------- כפתור ---------- */

const looks = {
  primary: "bg-primary bg-(image:--primary-gradient) text-primary-foreground",
  outline: "border-border bg-background shadow-xs hover:bg-muted dark:border-input dark:bg-input/30",
  danger: "bg-destructive/10 text-destructive dark:bg-destructive/20",
}

function Btn({ look = "primary", icon, loading, className, children, ...props }: ComponentProps<"button"> & { look?: keyof typeof looks; icon?: ReactNode; loading?: boolean }) {
  return (
    <button
      type="button"
      disabled={loading}
      aria-busy={loading}
      className={cn("inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4", looks[look], className)}
      {...props}
    >
      {loading ? <Spinner /> : icon}
      {children}
    </button>
  )
}

function LoadingButtons() {
  const [on, setOn] = useState(false)
  const start = () => {
    setOn(true)
    setTimeout(() => setOn(false), 2000)
  }
  return (
    <div className="flex flex-wrap gap-6">
      <div>
        <Label>בטעינה</Label>
        <div className="flex gap-3">
          <Btn loading>שמירה</Btn>
          <Btn loading look="outline">ייצוא</Btn>
        </div>
      </div>
      <div>
        <Label>לחיצה מפעילה טעינה</Label>
        <Btn loading={on} onClick={start} icon={<IconPlus aria-hidden />}>הוספה</Btn>
      </div>
    </div>
  )
}

/* ---------- טעינה במתג ובתיבת בחירה ---------- */

function LoadingSwitch({ on }: { on?: boolean }) {
  return (
    <span role="switch" aria-checked={!!on} aria-disabled aria-busy aria-label={on ? "מתג דלוק בטעינה" : "מתג כבוי בטעינה"} className={cn("inline-flex h-[18.4px] w-8 items-center rounded-full border border-transparent opacity-50 shadow-xs", on ? "justify-end bg-primary" : "bg-input dark:bg-input/80")}>
      <span className="grid size-4 place-content-center rounded-full bg-white">
        <Spinner className={cn("size-3", on ? "text-primary" : "text-black/65")} />
      </span>
    </span>
  )
}

function LoadingFields() {
  return (
    <div className="flex flex-wrap gap-6">
      <div>
        <Label>מתג, דלוק וכבוי</Label>
        <div className="flex h-9 items-center gap-4">
          <LoadingSwitch on />
          <LoadingSwitch />
        </div>
      </div>
      <div className="min-w-44 flex-1">
        <Label>תיבת בחירה</Label>
        <div aria-busy className={cn(field, "justify-between")}>
          כל הסטטוסים
          <Spinner className="text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}

/* ---------- חלונות צפים ---------- */

/** חץ של חלון בהיר: ריבוע מסובב, עם קו בשתי הצלעות שפונות החוצה */
const Arrow = () => <span aria-hidden className="absolute -top-1.25 start-1/2 size-2.5 translate-x-1/2 rotate-45 border-s border-t border-foreground/15 bg-popover [direction:ltr]" />
const floating = "relative mt-2.5 rounded-md bg-popover text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10"

function Popups() {
  return (
    <div className="grid justify-items-center gap-8 sm:grid-cols-3">
      <div className="flex flex-col items-center">
        <Label>טולטיפ</Label>
        <Btn look="outline">ייצוא</Btn>
        <div className="relative mt-2.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background">
          <span aria-hidden className="absolute -top-1 start-1/2 size-2.5 translate-x-1/2 rotate-45 rounded-[2px] bg-foreground" />
          ייצוא לקובץ
        </div>
      </div>
      <div className="flex flex-col items-center">
        <Label>אישור קופץ</Label>
        <Btn look="outline">מחיקה</Btn>
        <div className={cn(floating, "w-56 p-4")}>
          <Arrow />
          <p className="font-medium">למחוק את המשימה?</p>
          <p className="mt-1 text-muted-foreground">אי אפשר לשחזר אותה.</p>
          <div className="mt-4 flex gap-2">
            <Btn look="danger" className="h-8">מחיקה</Btn>
            <Btn look="outline" className="h-8">ביטול</Btn>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <Label>תפריט נפתח, בלי חץ</Label>
        <Btn look="outline" icon={<IconChevronDown aria-hidden />}>פעולות</Btn>
        <div className={cn(floating, "mt-1 w-36 p-1")}>
          {["עריכה", "שכפול", "העברה"].map((t) => (
            <div key={t} className="rounded-sm px-2 py-1.5 hover:bg-accent">{t}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- תגית ---------- */

function Tags({ className }: { className: string }) {
  const base = cn("inline-flex h-5 items-center border border-transparent px-2 text-xs font-medium", className)
  return (
    <div className="flex flex-wrap gap-2">
      <span className={cn(base, "bg-primary text-primary-foreground")}>חדש</span>
      <span className={cn(base, "bg-secondary text-secondary-foreground")}>טרם החל</span>
      <span className={cn(base, "border-border")}>טיוטה</span>
      <span className={cn(base, "bg-destructive/10 text-destructive dark:bg-destructive/20")}>באיחור</span>
    </div>
  )
}

export function BehaviorsPage() {
  return (
    <DocLayout
      anchors={[
        { id: "field-hover", label: "מעבר עכבר על שדה" },
        { id: "selected", label: "פריט נבחר" },
        { id: "loading", label: "מצב טעינה" },
        { id: "round", label: "צורה עגולה" },
        { id: "arrow", label: "חץ בחלונות צפים" },
      ]}
    >
      <p className="max-w-3xl">התנהגויות שחוזרות בכמה קומפוננטות, ונראות אותו דבר בכולן. הדוגמאות משתנות לפי הסגנון ומצב התצוגה שבכותרת.</p>

      <SectionTitle id="field-hover">מעבר עכבר על שדה</SectionTitle>
      <Text>
        המסגרת נעשית אפורה כהה יותר, בצבע <Code>subtle-foreground</Code>. צבע המערכת שמור לפוקוס. חל על כל השדות והבוררים.
      </Text>
      <Example title="שדה טקסט">
        <FieldExample />
      </Example>

      <SectionTitle id="selected">פריט נבחר</SectionTitle>
      <Text>
        רקע בהיר בצבע המערכת, <Code>primary-soft</Code>, ובמעבר עכבר <Code>primary-soft-hover</Code>. ברשימה יש גם וי. מעבר עכבר על פריט שלא נבחר נשאר אפור.
      </Text>
      <Examples>
        <Example title="רשימה">
          <ListExample />
        </Example>
        <Example title="שורה בטבלה">
          <TableExample />
        </Example>
      </Examples>

      <SectionTitle id="loading">מצב טעינה</SectionTitle>
      <Text>
        קיים בכפתור, במתג ובתיבת בחירה. הספינר הוא קשת, <Code>loader-2</Code> בטאבלר.
      </Text>
      <ul className="mb-4 max-w-3xl list-disc space-y-1 ps-5">
        <li>כפתור: הספינר לפני הטקסט, במקום האייקון אם יש. הכפתור דהוי ואי אפשר ללחוץ עליו.</li>
        <li>מתג: הספינר על הידית, בצבע המערכת במתג דלוק ובאפור במתג כבוי. המתג דהוי ואי אפשר ללחוץ עליו.</li>
        <li>תיבת בחירה: הספינר במקום החץ. התיבה לא דהויה.</li>
      </ul>
      <Examples>
        <Example title="כפתור">
          <LoadingButtons />
        </Example>
        <Example title="מתג ותיבת בחירה">
          <LoadingFields />
        </Example>
      </Examples>

      <SectionTitle id="round">צורה עגולה</SectionTitle>
      <Text>לכפתור ולתגית יש שתי צורות. בכפתור ברירת המחדל היא הצורה הרגילה, ובתגית ברירת המחדל היא העגולה.</Text>
      <Examples>
        <Example title="כפתור">
          <div className="flex flex-col gap-4">
            {([["רגיל, ברירת המחדל", ""], ["עגול", "rounded-full"]] as const).map(([label, shape]) => (
              <div key={label}>
                <Label>{label}</Label>
                <div className="flex flex-wrap gap-3">
                  <Btn className={shape} icon={<IconPlus aria-hidden />}>משימה חדשה</Btn>
                  <Btn className={shape} look="outline">ייצוא</Btn>
                  <Btn className={cn("w-9 px-0", shape)} look="outline" aria-label="חיפוש" icon={<IconSearch aria-hidden />} />
                </div>
              </div>
            ))}
          </div>
        </Example>
        <Example title="תגית">
          <div className="flex flex-col gap-4">
            <div>
              <Label>עגולה, ברירת המחדל</Label>
              <Tags className="rounded-full" />
            </div>
            <div>
              <Label>פינות קטנות, 4 פיקסלים</Label>
              <Tags className="rounded-[4px]" />
            </div>
          </div>
        </Example>
      </Examples>

      <SectionTitle id="arrow">חץ בחלונות צפים</SectionTitle>
      <Text>בטולטיפ ובאישור קופץ יש חץ. בתפריט נפתח אין.</Text>
      <Example title="שלושת החלונות">
        <Popups />
      </Example>
    </DocLayout>
  )
}
