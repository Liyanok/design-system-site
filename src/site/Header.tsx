import { Link, NavLink, useLocation } from "react-router"
import { Menu, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { dsStyles } from "@/tokens/styles"
import { useTheme } from "./theme"

const nav = [
  { to: "/foundations", label: "יסודות" },
  { to: "/components/overview", label: "קומפוננטות", match: "/components" },
]

export function Header({ onMenu, showMenu }: { onMenu: () => void; showMenu: boolean }) {
  const { mode, setMode, styleId, setStyleId } = useTheme()
  const { pathname } = useLocation()
  const available = dsStyles.filter((s) => s.status === "final")

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-site-border bg-site/90 px-4 backdrop-blur lg:gap-6 lg:px-6">
      {showMenu && (
        <button
          type="button"
          onClick={onMenu}
          aria-label="פתיחת התפריט"
          className="inline-flex size-9 items-center justify-center rounded-md hover:bg-site-hover lg:hidden"
        >
          <Menu className="size-5" />
        </button>
      )}
      <Link to="/" className="flex items-center gap-2 text-base font-semibold">
        <img src="./favicon.svg" alt="" className="size-7" />
        <span className="hidden whitespace-nowrap sm:inline">מערכת העיצוב</span>
      </Link>

      <nav className="flex h-full items-stretch gap-1">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => {
              const active = isActive || (item.match && pathname.startsWith(item.match))
              return cn(
                "flex items-center border-b-2 px-3 text-[15px] transition-colors",
                active ? "border-site-accent text-site-accent" : "border-transparent text-site-fg hover:text-site-accent",
              )
            }}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="ms-auto flex items-center gap-2">
        <label className="sr-only" htmlFor="style-select">
          סגנון
        </label>
        <select
          id="style-select"
          value={styleId ?? ""}
          disabled={available.length === 0}
          onChange={(e) => setStyleId(e.target.value)}
          title={available.length === 0 ? "הסגנונות יופיעו כאן אחרי שייסגרו" : "סגנון"}
          className="hidden h-9 rounded-md border border-site-border-strong bg-site px-2 text-sm disabled:opacity-60 sm:block"
        >
          {available.length === 0 && <option value="">סגנונות – בקרוב</option>}
          {dsStyles.map((s) => (
            <option key={s.id} value={s.id} disabled={s.status !== "final"} hidden={available.length === 0}>
              {s.name}
              {s.status !== "final" ? " (בקרוב)" : ""}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setMode(mode === "dark" ? "light" : "dark")}
          aria-label={mode === "dark" ? "מעבר למצב בהיר" : "מעבר למצב כהה"}
          title={mode === "dark" ? "מצב בהיר" : "מצב כהה"}
          className="inline-flex size-9 items-center justify-center rounded-md border border-site-border-strong hover:bg-site-hover"
        >
          {mode === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      </div>
    </header>
  )
}
