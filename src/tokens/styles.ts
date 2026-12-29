import type { Status } from "@/content/types"
import { amber, blue, cyan, green, indigo, neutral, pink, purple, red, slate } from "./scales"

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

type FullScale = Record<Shade, string>

const white = "oklch(1 0 0)"
/** אותו גוון בשקיפות */
const alpha = (color: string, pct: number) => color.replace(")", ` / ${pct}%)`)
const gradient = (from: string, to: string) => `linear-gradient(135deg, ${from}, ${to})`

/** צבעי התגיות, זהים בכל הסגנונות. לתגית האפורה הניטרלי של הסגנון */
const tagScales = { blue, green, amber, red, indigo, purple, cyan, pink }
const tagNames: Record<string, string> = { gray: "אפורה", blue: "כחולה", green: "ירוקה", amber: "כתומה", red: "אדומה", indigo: "אינדיגו", purple: "סגולה", cyan: "טורקיז", pink: "ורודה" }

/** בהיר: רקע 100 וטקסט 700. כהה: רקע 500 בשקיפות 20% וטקסט 300 */
const tagTokens = (n: FullScale): SemanticToken[] =>
  Object.entries({ gray: n, ...tagScales }).flatMap(([id, scale]) => [
    { name: `tag-${id}`, role: `רקע של תגית ${tagNames[id]}`, light: scale[100], dark: alpha(scale[500], 20) },
    { name: `tag-${id}-foreground`, role: `טקסט של תגית ${tagNames[id]}`, light: scale[700], dark: scale[300] },
  ])

interface Primary { scale: FullScale; light: string; dark: string; link: { light: string; dark: string }; ring: string; gradient?: { light: string; dark: string } }

/**
 * השמות לפי תפקיד של סגנון, מתוך סולם ניטרלי וצבע ראשי.
 * בהיר: ברירת המחדל של שאדסיאן. כהה: מדרגה אחת בהירה יותר (רקע 900, כרטיס 800, אפור 700).
 */
function semantic(n: FullScale, p: Primary): SemanticToken[] {
  return [
    { name: "background", role: "רקע העמוד", light: white, dark: n[900] },
    { name: "card", role: "כרטיס", light: white, dark: n[800] },
    { name: "popover", role: "חלון צף", light: white, dark: n[800] },
    { name: "foreground", role: "טקסט", light: n[950], dark: n[50] },
    { name: "card-foreground", role: "טקסט בכרטיס", light: n[950], dark: n[50] },
    { name: "popover-foreground", role: "טקסט בחלון צף", light: n[950], dark: n[50] },
    { name: "muted-foreground", role: "טקסט משני", light: n[500], dark: n[400] },
    { name: "subtle-foreground", role: "טקסט שלישי", light: n[400], dark: n[500] },
    { name: "faint-foreground", role: "טקסט רביעי", light: n[300], dark: n[600] },
    { name: "muted-strong", role: "מילוי חזק", light: n[200], dark: n[600] },
    { name: "secondary", role: "מילוי של כפתור משני", light: n[100], dark: n[700] },
    { name: "secondary-foreground", role: "טקסט על המילוי", light: n[900], dark: n[50] },
    { name: "muted", role: "מילוי חלש", light: n[100], dark: n[700] },
    { name: "muted-subtle", role: "מילוי חלש מאוד", light: n[50], dark: alpha(n[700], 50) },
    { name: "accent", role: "מילוי בריחוף", light: n[100], dark: n[700] },
    { name: "accent-foreground", role: "טקסט על המילוי", light: n[900], dark: n[50] },
    { name: "input", role: "מסגרת של שדה ותיבת סימון", light: n[200], dark: alpha(white, 15) },
    { name: "border", role: "מסגרת משנית", light: n[200], dark: alpha(white, 10) },
    { name: "divider", role: "קו מפריד", light: alpha(n[950], 10), dark: alpha(white, 10) },
    { name: "ring", role: "טבעת פוקוס", light: p.ring, dark: p.ring },
    { name: "primary", role: "צבע ראשי", light: p.light, dark: p.dark },
    { name: "primary-foreground", role: "טקסט על הצבע הראשי", light: white, dark: white },
    ...(p.gradient ? [{ name: "primary-gradient", role: "מעבר צבע בכפתור ראשי", ...p.gradient }] : []),
    { name: "primary-soft", role: "רקע של פריט נבחר", light: p.scale[50], dark: alpha(p.scale[500], 22) },
    { name: "primary-soft-hover", role: "רקע של פריט נבחר, במעבר עכבר", light: p.scale[100], dark: alpha(p.scale[500], 32) },
    { name: "link", role: "קישור", ...p.link },
    { name: "info", role: "מידע", ...p.link },
    { name: "success", role: "הצלחה", light: green[600], dark: green[400] },
    { name: "warning", role: "אזהרה", light: amber[600], dark: amber[400] },
    { name: "destructive", role: "שגיאה ופעולה מסוכנת", light: red[600], dark: red[400] },
    ...tagTokens(n),
  ]
}

/** צבעי הסטטוס זהים בכל הסגנונות */
export const statusPalettes: Palette[] = [
  { id: "green", he: "הצלחה", scale: green },
  { id: "amber", he: "אזהרה", scale: amber },
  { id: "red", he: "שגיאה", scale: red },
]

/** פלטות שמשמשות רק לתגיות, בנוסף לצבעי הסטטוס. זהות בכל הסגנונות */
export const tagPalettes: Palette[] = [
  { id: "blue", he: "כחול", scale: blue },
  { id: "indigo", he: "אינדיגו", scale: indigo },
  { id: "purple", he: "סגול", scale: purple },
  { id: "cyan", he: "טורקיז", scale: cyan },
  { id: "pink", he: "ורוד", scale: pink },
]

const bluePrimary: Primary = { scale: blue, light: blue[600], dark: blue[700], link: { light: blue[600], dark: blue[400] }, ring: blue[500] }

export const dsStyles: DsStyle[] = [
  {
    id: "base",
    name: "בסיסי",
    status: "final",
    usedBy: [],
    palettes: [
      { id: "neutral", he: "ניטרלי", scale: neutral },
      { id: "blue", he: "ראשי", scale: blue },
    ],
    semantic: semantic(neutral, bluePrimary),
  },
  {
    id: "bluish",
    name: "כחלחל",
    status: "final",
    usedBy: [],
    palettes: [
      { id: "slate", he: "ניטרלי", scale: slate },
      { id: "blue", he: "ראשי", scale: blue },
    ],
    semantic: semantic(slate, bluePrimary),
  },
  {
    id: "purple",
    name: "סגול",
    status: "final",
    usedBy: [],
    palettes: [
      { id: "neutral", he: "ניטרלי", scale: neutral },
      { id: "indigo", he: "ראשי", scale: indigo },
      { id: "purple", he: "סוף מעבר הצבע", scale: purple },
    ],
    semantic: semantic(neutral, {
      scale: indigo,
      light: indigo[600],
      dark: indigo[600],
      link: { light: indigo[600], dark: indigo[400] },
      ring: indigo[500],
      gradient: { light: gradient(indigo[500], purple[600]), dark: gradient(indigo[600], purple[700]) },
    }),
  },
  placeholder(4),
]

export const finalStyles = () => dsStyles.filter((s) => s.status === "final")

/** משתני CSS של סגנון במצב מסוים, לשימוש בתוך אזור הדוגמאות */
export function styleVars(style: DsStyle | undefined, mode: Mode): Record<string, string> {
  if (!style) return {}
  const vars: Record<string, string> = {}
  for (const t of style.semantic) vars[`--${t.name}`] = mode === "dark" ? t.dark : t.light
  return vars
}
