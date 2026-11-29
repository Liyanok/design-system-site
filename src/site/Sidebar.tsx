import { NavLink } from "react-router"
import { cn } from "@/lib/utils"
import { componentGroups } from "@/content/components"
import { foundations } from "@/content/foundations"
import type { Status } from "@/content/types"
import { SoonBadge } from "./StatusBadge"

export type Section = "components" | "foundations"

function Item({ to, he, en, status }: { to: string; he: string; en?: string; status?: Status }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          "mx-2 flex h-10 items-center gap-2 rounded-md px-4 transition-colors",
          isActive ? "bg-site-accent-soft font-medium text-site-accent" : "hover:bg-site-hover",
          status === "soon" && !isActive && "text-site-muted",
        )
      }
    >
      <span className="truncate">{he}</span>
      {en && (
        <span dir="ltr" className="truncate text-xs opacity-70">
          {en}
        </span>
      )}
      {status === "soon" && <SoonBadge className="ms-auto" />}
    </NavLink>
  )
}

function GroupTitle({ children }: { children: string }) {
  return <p className="mt-5 mb-1 px-6 text-xs text-site-muted">{children}</p>
}

export function Sidebar({ section }: { section: Section }) {
  return (
    <nav aria-label="תפריט צד" className="py-3">
      {section === "components" ? (
        <>
          <Item to="/components/overview" he="סקירה" />
          {componentGroups.map((g) => (
            <div key={g.id}>
              <GroupTitle>{g.title}</GroupTitle>
              {g.items.map((c) => (
                <Item key={c.id} to={`/components/${c.id}`} he={c.he} en={c.en} status={c.status} />
              ))}
            </div>
          ))}
        </>
      ) : (
        <>
          <GroupTitle>יסודות</GroupTitle>
          {foundations.map((f) => (
            <Item key={f.id} to={`/foundations/${f.id}`} he={f.he} en={f.en} status={f.status} />
          ))}
        </>
      )}
      {import.meta.env.DEV && (
        <div className="mt-4 border-t border-dashed border-site-border pt-1">
          <GroupTitle>דוגמה – רק בהרצה מקומית</GroupTitle>
          <Item to="/example/component" he="תבנית עמוד קומפוננטה" />
          <Item to="/example/colors" he="תבנית עמוד צבעים" />
        </div>
      )}
    </nav>
  )
}
