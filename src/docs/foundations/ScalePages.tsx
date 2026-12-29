import type { ReactNode } from "react"
import { DocLayout, SectionTitle } from "@/site/DocLayout"
import { DsScope } from "@/site/DsScope"

/**
 * היסודות שנלקחו משאדסיאן בסגנון וגה כמו שהם (design-pdm, החלטות 32 ו-33).
 * הערכים אומתו בקוד המקור: style-vega.css ו-tailwindcss/theme.css.
 */

function Code({ children }: { children: ReactNode }) {
  return (
    <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] whitespace-nowrap">
      {children}
    </code>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-site-border">
      <table className="w-full border-collapse">
        <thead className="bg-site-subtle">
          <tr>
            {head.map((h) => (
              <th key={h} className="border-b border-site-border px-4 py-3 text-start font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-site-border last:border-0">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const textSizes = [
  ["text-xs", 12, 16], ["text-sm", 14, 20], ["text-base", 16, 24], ["text-lg", 18, 28],
  ["text-xl", 20, 28], ["text-2xl", 24, 32], ["text-3xl", 30, 36], ["text-4xl", 36, 40],
] as const

export function TypographyPage() {
  return (
    <DocLayout anchors={[{ id: "font", label: "פונט" }, { id: "sizes", label: "גדלים" }, { id: "weights", label: "משקל" }]}>
      <SectionTitle id="font">פונט</SectionTitle>
      <p className="text-3xl">רוביק</p>
      <p className="mt-2 text-site-muted">הפונט היחיד במערכת. זו הסטייה היחידה משאדסיאן ביסודות האלה, ששם משתמשים בפונט המערכת.</p>
      <SectionTitle id="sizes">גדלים</SectionTitle>
      <Table
        head={["שם", "גודל", "גובה שורה", "דוגמה"]}
        rows={textSizes.map(([n, size, line]) => [
          <Code>{n}</Code>, size, line,
          <span className="whitespace-nowrap" style={{ fontSize: size, lineHeight: `${line}px` }}>רשימת משימות</span>,
        ])}
      />
      <SectionTitle id="weights">משקל</SectionTitle>
      <Table
        head={["שם", "משקל", "דוגמה"]}
        rows={[
          [<Code>font-normal</Code>, 400, <span className="text-lg font-normal">טקסט רגיל</span>],
          [<Code>font-medium</Code>, 500, <span className="text-lg font-medium">טקסט מודגש</span>],
        ]}
      />
    </DocLayout>
  )
}

export function SpacingPage() {
  return (
    <DocLayout>
      <p className="mb-6 max-w-3xl">הריווח בנוי בצעדים של 4 פיקסלים. המספר בשם הוא מספר הצעדים.</p>
      <Table
        head={["צעד", "פיקסלים", "דוגמה"]}
        rows={[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => [<Code>{n}</Code>, n * 4, <div className="h-4 rounded-sm bg-site-accent" style={{ width: n * 4 }} />])}
      />
    </DocLayout>
  )
}

function HeightRow({ h }: { h: number }) {
  return (
    <div className="flex w-32 items-center justify-center rounded-md border border-site-accent bg-site-accent-soft text-xs text-site-accent" style={{ height: h }}>
      {h}
    </div>
  )
}

export function HeightsPage() {
  /** שדה ותיבת בחירה באותם גדלים כמו הכפתור */
  const sizes: [string, number][] = [["xs", 24], ["sm", 32], ["default", 36], ["lg", 40]]
  const table = (rows: [string, number][]) => <Table head={["גודל", "גובה", "דוגמה"]} rows={rows.map(([n, h]) => [<Code>{n}</Code>, h, <HeightRow h={h} />])} />
  return (
    <DocLayout anchors={[{ id: "button", label: "כפתור" }, { id: "input", label: "שדה טקסט" }, { id: "select", label: "תיבת בחירה" }]}>
      <SectionTitle id="button">כפתור</SectionTitle>
      {table(sizes)}
      <SectionTitle id="input">שדה טקסט</SectionTitle>
      {table(sizes)}
      <SectionTitle id="select">תיבת בחירה</SectionTitle>
      {table(sizes)}
    </DocLayout>
  )
}

export function RadiusPage() {
  return (
    <DocLayout>
      <Table
        head={["שם", "פיקסלים", "דוגמה"]}
        rows={([["rounded-sm", 6], ["rounded-md", 8], ["rounded-lg", 10], ["rounded-xl", 14]] as const).map(([n, px]) => [
          <Code>{n}</Code>, px,
          <div className="h-16 w-28 border border-site-accent bg-site-accent-soft" style={{ borderRadius: px }} />,
        ])}
      />
      <p className="mt-4 max-w-3xl text-site-muted">
        הפינות של מודאל הן <Code>rounded-xl</Code>.
      </p>
    </DocLayout>
  )
}

export function ShadowsPage() {
  const rows: [string, string, string, string][] = [
    ["shadow-xs", "צל עדין", "שדות, וכפתור עם מסגרת", "rounded-md border bg-background shadow-xs"],
    ["shadow-md ring-1", "צל וקו דק", "חלונות צפים, למשל תפריט נפתח", "rounded-md bg-popover shadow-md ring-1 ring-foreground/10"],
  ]
  return (
    <DocLayout>
      <div className="grid gap-6 sm:grid-cols-2">
        {rows.map(([n, he, where, cls]) => (
          <section key={n} className="overflow-hidden rounded-lg border border-site-border">
            <DsScope className="flex h-44 items-center justify-center">
              <div className={`h-20 w-40 ${cls}`} />
            </DsScope>
            <div className="border-t border-site-border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-medium">{he}</h2>
                <Code>{n}</Code>
              </div>
              <p className="mt-1 text-site-muted">{where}</p>
            </div>
          </section>
        ))}
      </div>
    </DocLayout>
  )
}
