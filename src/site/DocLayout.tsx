import type { ReactNode } from "react"

export interface AnchorItem {
  id: string
  label: string
  level?: 1 | 2
}

/** תוכן העמוד, ובמסך רחב גם "בעמוד הזה" בצד, כמו באתר של אנט */
export function DocLayout({ anchors, children }: { anchors?: AnchorItem[]; children: ReactNode }) {
  return (
    <div className="flex gap-10">
      <article className="min-w-0 flex-1">{children}</article>
      {anchors && anchors.length > 0 && (
        <nav aria-label="בעמוד הזה" className="sticky top-24 hidden h-fit w-44 shrink-0 xl:block">
          <p className="mb-2 text-xs text-site-muted">בעמוד הזה</p>
          <ul className="border-s border-site-border">
            {anchors.map((a) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  onClick={(e) => {
                    // הניווט באתר משתמש ב-# בכתובת, ולכן גוללים בעצמנו
                    e.preventDefault()
                    document.getElementById(a.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }}
                  className={`-ms-px block border-s-2 border-transparent py-1 text-site-muted hover:border-site-accent hover:text-site-fg ${a.level === 2 ? "ps-6" : "ps-3"}`}
                >
                  {a.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-10 mb-4 scroll-mt-24 text-xl font-semibold">
      {children}
    </h2>
  )
}
