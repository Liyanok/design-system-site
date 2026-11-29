import { useMemo, useState } from "react"
import { Link } from "react-router"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { allComponents, componentGroups } from "@/content/components"
import { PageTitle } from "@/site/PageTitle"
import { SoonBadge } from "@/site/StatusBadge"

export function ComponentsOverview() {
  const [query, setQuery] = useState("")
  const q = query.trim().toLowerCase()
  const finalCount = allComponents.filter((c) => c.status === "final").length

  const groups = useMemo(
    () =>
      componentGroups
        .map((g) => ({
          ...g,
          items: g.items.filter(
            (c) => !q || c.he.includes(q) || c.en.toLowerCase().includes(q) || c.shadcn?.toLowerCase().includes(q),
          ),
        }))
        .filter((g) => g.items.length > 0),
    [q],
  )

  return (
    <>
      <PageTitle he="קומפוננטות">
        {finalCount} מתוך {allComponents.length} קומפוננטות כבר סגורות. השאר מסומנות "בקרוב".
      </PageTitle>

      <div className="relative mb-8 max-w-md">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-site-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש קומפוננטה, בעברית או באנגלית"
          aria-label="חיפוש קומפוננטה"
          className="h-10 w-full rounded-lg border border-site-border-strong bg-site ps-9 pe-3 outline-none focus:border-site-accent"
        />
      </div>

      {groups.length === 0 && <p className="text-site-muted">לא נמצאה קומפוננטה.</p>}

      {groups.map((g) => (
        <section key={g.id} className="mb-10">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            {g.title}
            <span className="rounded-full bg-site-hover px-2 text-xs font-normal text-site-muted">{g.items.length}</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
            {g.items.map((c) => (
              <Link
                key={c.id}
                to={`/components/${c.id}`}
                className="group overflow-hidden rounded-lg border border-site-border transition-shadow hover:shadow-[0_4px_16px_rgb(0_0_0/0.08)]"
              >
                <div className="flex items-center gap-2 border-b border-site-border px-4 py-3">
                  <span className={cn("font-medium", c.status === "soon" && "text-site-muted")}>{c.he}</span>
                  <span dir="ltr" className="text-xs text-site-muted">
                    {c.en}
                  </span>
                </div>
                <div className="flex h-28 items-center justify-center bg-site-subtle">
                  {c.status === "soon" ? (
                    <SoonBadge />
                  ) : (
                    <span className="text-3xl font-semibold text-site-accent opacity-80">{c.en.slice(0, 2)}</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
