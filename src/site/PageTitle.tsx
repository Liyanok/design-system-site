import type { ReactNode } from "react"
import { SoonBadge } from "./StatusBadge"
import type { Status } from "@/content/types"

export function PageTitle({ he, en, status, children }: { he: string; en?: string; status?: Status; children?: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="flex flex-wrap items-center gap-3 text-3xl font-semibold">
        <span>{he}</span>
        {en && (
          <span dir="ltr" className="text-xl font-normal text-site-muted">
            {en}
          </span>
        )}
        {status === "soon" && <SoonBadge className="text-xs" />}
      </h1>
      {children && <div className="mt-3 text-[15px] text-site-muted">{children}</div>}
    </header>
  )
}
