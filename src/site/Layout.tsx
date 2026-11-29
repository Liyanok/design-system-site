import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router"
import { X } from "lucide-react"
import { Header } from "./Header"
import { Sidebar, type Section } from "./Sidebar"

function sectionOf(path: string): Section | null {
  if (path.startsWith("/components")) return "components"
  if (path.startsWith("/foundations") || path.startsWith("/example")) return "foundations"
  return null
}

export function Layout() {
  const { pathname } = useLocation()
  const section = sectionOf(pathname)
  const [drawer, setDrawer] = useState(false)

  useEffect(() => {
    setDrawer(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen">
      <Header onMenu={() => setDrawer(true)} showMenu={!!section} />
      <div className="flex">
        {section && (
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto border-e border-site-border lg:block">
            <Sidebar section={section} />
          </aside>
        )}
        <main className={section ? "min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12" : "min-w-0 flex-1"}>
          <div className={section ? "mx-auto max-w-[1100px]" : ""}>
            <Outlet />
          </div>
        </main>
      </div>

      {section && drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="סגירת התפריט" className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 max-w-[85vw] overflow-y-auto bg-site shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-site-border px-4">
              <span className="font-medium">תפריט</span>
              <button type="button" aria-label="סגירה" onClick={() => setDrawer(false)} className="inline-flex size-9 items-center justify-center rounded-md hover:bg-site-hover">
                <X className="size-5" />
              </button>
            </div>
            <Sidebar section={section} />
          </aside>
        </div>
      )}
    </div>
  )
}
