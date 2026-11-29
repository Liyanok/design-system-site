import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { styleVars } from "@/tokens/styles"
import { useTheme } from "./theme"

/** אזור שבו חלים המשתנים של מערכת העיצוב, לפי הסגנון ומצב התצוגה שנבחרו */
export function DsScope({ children, className }: { children: ReactNode; className?: string }) {
  const { style, mode } = useTheme()
  return (
    <div className={cn("ds-scope bg-background text-foreground", className)} style={styleVars(style, mode)}>
      {children}
    </div>
  )
}
