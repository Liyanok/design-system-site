import type { ReactNode } from "react"
import type { Demo } from "@/site/DemoBox"
import type { ApiRow } from "@/site/ApiTable"

/** עמוד תיעוד של קומפוננטה. ראו README, "הוספת קומפוננטה" */
export interface ComponentDoc {
  intro: ReactNode
  whenToUse?: string[]
  demos: Demo[]
  api?: ApiRow[]
}
