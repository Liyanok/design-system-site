import { useEffect, useState } from "react"
import { IconSearch } from "@tabler/icons-react"
import { iconCount, iconGroups, type IconEntry } from "@/content/icons"
import { DocLayout, SectionTitle } from "@/site/DocLayout"

/** האייקונים של המערכת (design-pdm, החלטה 74). הרשימה עצמה ב-src/content/icons.ts. */

const svgCode = (paths: string[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths.map((d) => `<path d="${d}" />`).join("")}</svg>`

function Glyph({ entry }: { entry: IconEntry }) {
  if (entry.component) {
    const Icon = entry.component.icon
    return <Icon aria-hidden className="size-6" />
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-6">
      {entry.paths?.map((d) => <path key={d} d={d} />)}
    </svg>
  )
}

function IconCard({ entry }: { entry: IconEntry }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle")
  useEffect(() => {
    if (state === "idle") return
    const timer = setTimeout(() => setState("idle"), 1500)
    return () => clearTimeout(timer)
  }, [state])

  const text = entry.component?.import ?? svgCode(entry.paths ?? [])
  return (
    <button
      type="button"
      aria-label={`העתקה: ${entry.component?.import ?? entry.name}`}
      className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-site-border px-2 pt-5 pb-3 hover:bg-site-hover"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setState("done")
        } catch {
          setState("failed")
        }
      }}
    >
      <Glyph entry={entry} />
      <span role="status" dir={state === "idle" ? "ltr" : undefined} className="flex min-h-8 w-full items-center justify-center text-center text-xs text-site-muted [overflow-wrap:anywhere]">
        {state === "done" ? "הועתק" : state === "failed" ? "ההעתקה נחסמה" : entry.name}
      </span>
    </button>
  )
}

export function IconsPage() {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const groups = iconGroups
    .map((g) => ({
      ...g,
      icons: g.icons.filter((i) => {
        const text = `${i.name} ${i.tags ?? ""} ${i.component?.import ?? ""} ${g.label}`.toLowerCase()
        return words.every((w) => text.includes(w))
      }),
    }))
    .filter((g) => g.icons.length > 0)

  return (
    <DocLayout anchors={groups.map((g) => ({ id: g.id, label: g.label }))}>
      <p className="mb-2 max-w-3xl">
        {iconCount} אייקונים, כמעט כולם מספריית{" "}
        <a href="https://tabler.io/icons" target="_blank" rel="noreferrer" className="text-site-accent hover:underline">
          טאבלר
        </a>
        . השמות זהים בפיגמה ובקוד.
      </p>
      <p className="mb-6 max-w-3xl text-site-muted">לחיצה על אייקון מעתיקה את שם הרכיב שלו לקוד. אייקון שלא קיים בטאבלר מועתק כקוד של הציור עצמו.</p>
      <label className="flex h-10 max-w-md items-center gap-2 rounded-md border border-site-border px-3 focus-within:border-site-accent">
        <IconSearch aria-hidden className="size-4 shrink-0 text-site-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="חיפוש אייקון"
          placeholder="חיפוש לפי שם באנגלית"
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-site-muted"
        />
      </label>
      {groups.map((g) => (
        <section key={g.id}>
          <SectionTitle id={g.id}>{g.label}</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-3">
            {g.icons.map((i) => (
              <IconCard key={i.name} entry={i} />
            ))}
          </div>
        </section>
      ))}
      {groups.length === 0 && <p className="mt-8 text-site-muted">לא נמצא אייקון מתאים.</p>}
    </DocLayout>
  )
}
