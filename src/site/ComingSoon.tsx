import { Clock } from "lucide-react"

export function ComingSoon() {
  return (
    <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed border-site-border-strong bg-site-subtle px-6 py-16 text-center">
      <Clock className="size-8 text-site-muted" aria-hidden />
      <p className="text-base font-medium">בתהליך</p>
      <p className="max-w-md text-site-muted">העמוד יתמלא אחרי שהנושא ייסגר. עד אז לא מוצג כאן שום תוכן.</p>
    </div>
  )
}
