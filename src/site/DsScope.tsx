import { useState, type ReactNode } from "react"
import { PortalContainerProvider } from "@/components/ui/portal-container-context"
import { cn } from "@/lib/utils"
import { styleVars } from "@/tokens/styles"
import { useTheme } from "./theme"

/** אזור שבו חלים המשתנים של מערכת העיצוב, לפי הסגנון ומצב התצוגה שנבחרו. גם הרשימות שנפתחות נשארות בתוכו */
export function DsScope({ children, className }: { children: ReactNode; className?: string }) {
  const { style, mode } = useTheme()
  const [container, setContainer] = useState<HTMLElement | null>(null)
  return (
    <div ref={setContainer} className={cn("ds-scope bg-background text-foreground", className)} style={styleVars(style, mode)}>
      <PortalContainerProvider value={container}>{children}</PortalContainerProvider>
    </div>
  )
}
