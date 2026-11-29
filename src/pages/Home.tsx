import { Link } from "react-router"
import { Blocks, Palette } from "lucide-react"
import { allComponents } from "@/content/components"
import { foundations } from "@/content/foundations"

function Card({ to, icon, title, text, done, total }: { to: string; icon: React.ReactNode; title: string; text: string; done: number; total: number }) {
  return (
    <Link to={to} className="group rounded-xl border border-site-border p-6 transition-shadow hover:shadow-[0_6px_24px_rgb(0_0_0/0.08)]">
      <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-site-accent-soft text-site-accent">{icon}</div>
      <h2 className="text-lg font-semibold group-hover:text-site-accent">{title}</h2>
      <p className="mt-1 text-site-muted">{text}</p>
      <div className="mt-5">
        <div className="h-1.5 overflow-hidden rounded-full bg-site-hover">
          <div className="h-full rounded-full bg-site-accent" style={{ width: `${(done / total) * 100}%` }} />
        </div>
        <p className="mt-2 text-xs text-site-muted">
          {done} מתוך {total} סגורים
        </p>
      </div>
    </Link>
  )
}

export function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold sm:text-5xl">מערכת העיצוב</h1>
      <p className="mt-4 max-w-2xl text-lg text-site-muted">
        היסודות והקומפוננטות של המערכות, במקום אחד. מוצג כאן רק מה שכבר נסגר. כל השאר מסומן "בקרוב".
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <Card
          to="/foundations"
          icon={<Palette className="size-5" />}
          title="יסודות"
          text="צבעים, טיפוגרפיה, ריווח, פינות וסגנונות."
          done={foundations.filter((f) => f.status === "final").length}
          total={foundations.length}
        />
        <Card
          to="/components/overview"
          icon={<Blocks className="size-5" />}
          title="קומפוננטות"
          text="כל קומפוננטה עם דוגמאות חיות, קוד ומאפיינים."
          done={allComponents.filter((c) => c.status === "final").length}
          total={allComponents.length}
        />
      </div>
    </div>
  )
}
