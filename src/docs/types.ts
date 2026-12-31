import type { ReactNode } from "react"
import type { Demo } from "@/site/DemoBox"
import type { ApiRow } from "@/site/ApiTable"

/** עמוד תיעוד של קומפוננטה. ראו README, "הוספת קומפוננטה" */
export interface ComponentDoc {
  intro: ReactNode
  whenToUse?: ReactNode[]
  /** הכותרת של הרשימה, כשהיא לא "מתי להשתמש" */
  whenLabel?: string
  /** הקובץ לפיתוח ב-docs/components, בלי הסיומת */
  devDoc?: string
  demos: Demo[]
  api?: ApiRow[]
}
