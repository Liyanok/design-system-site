import type { Status } from "@/content/types"

/**
 * המשתנים של מערכת העיצוב: 4 סגנונות, ולכל אחד בהיר וכהה.
 * רק סגנון עם status: "final" מוצג באתר ובבורר הסגנונות.
 *
 * palettes – סולמות הגוונים (50 עד 950, OKLCH, כמו בשאדסיאן).
 * semantic – שמות לפי תפקיד (background, primary וכו'), לכל מצב תצוגה.
 *   הקומפוננטות בדוגמאות קוראות רק את השמות האלה.
 */
export type Mode = "light" | "dark"

export const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const
export type Shade = (typeof SHADES)[number]
export type Scale = Partial<Record<Shade, string>>

export interface Palette {
  id: string
  he: string
  scale: Scale
}

export interface SemanticToken {
  name: string
  role: string
  light: string
  dark: string
}

export interface DsStyle {
  id: string
  name: string
  status: Status
  usedBy: string[]
  palettes: Palette[]
  semantic: SemanticToken[]
}

// השמות זמניים. השמות הסופיים ייכנסו כשיוחלטו.
const placeholder = (n: number): DsStyle => ({
  id: `style-${n}`,
  name: `סגנון ${n}`,
  status: "soon",
  usedBy: [],
  palettes: [],
  semantic: [],
})

export const dsStyles: DsStyle[] = [placeholder(1), placeholder(2), placeholder(3), placeholder(4)]

export const finalStyles = () => dsStyles.filter((s) => s.status === "final")

/** משתני CSS של סגנון במצב מסוים, לשימוש בתוך אזור הדוגמאות */
export function styleVars(style: DsStyle | undefined, mode: Mode): Record<string, string> {
  if (!style) return {}
  const vars: Record<string, string> = {}
  for (const t of style.semantic) vars[`--${t.name}`] = mode === "dark" ? t.dark : t.light
  return vars
}
