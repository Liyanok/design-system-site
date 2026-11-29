import { useState, type ComponentType, type ReactNode } from "react"
import { Code } from "lucide-react"
import { cn } from "@/lib/utils"
import { CopyButton } from "./CopyButton"
import { DsScope } from "./DsScope"

export interface Demo {
  id: string
  title: string
  description?: ReactNode
  Component: ComponentType
  /** הקוד של הדוגמה. מייבאים את אותו קובץ עם ?raw, כך שהקוד המוצג הוא תמיד הקוד שרץ */
  code: string
}

export function DemoBox({ demo }: { demo: Demo }) {
  const [open, setOpen] = useState(false)
  const { Component } = demo
  return (
    <section id={demo.id} className="scroll-mt-24 rounded-lg border border-site-border">
      <DsScope className="rounded-t-lg p-6">
        <Component />
      </DsScope>
      <div className="relative border-t border-site-border px-6 pt-5 pb-3">
        <h3 className="absolute -top-3 start-4 bg-site px-2 font-medium">{demo.title}</h3>
        {demo.description && <div className="text-site-muted">{demo.description}</div>}
      </div>
      <div className="flex items-center justify-center gap-1 border-t border-dashed border-site-border py-1">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          title={open ? "הסתרת הקוד" : "הצגת הקוד"}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-md text-site-muted hover:bg-site-hover hover:text-site-fg",
            open && "text-site-accent",
          )}
        >
          <Code className="size-4" />
        </button>
        <CopyButton text={demo.code} label="העתקת הקוד" />
      </div>
      {open && (
        <pre dir="ltr" className="overflow-auto rounded-b-lg border-t border-dashed border-site-border bg-site-code p-4 text-left font-mono text-[13px] leading-relaxed">
          <code>{demo.code.trim()}</code>
        </pre>
      )}
    </section>
  )
}
