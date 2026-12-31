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
  /**
   * משתנים לפיגמה בלבד. בקוד אלה מחלקות עם שקיפות (bg-destructive/10), ובפיגמה כל צבע צריך משתנה.
   * code – המחלקות המקבילות בקוד.
   */
  figma: FigmaToken[]
}

export interface FigmaToken extends SemanticToken {
  code: string
}

// השמות זמניים. השמות הסופיים ייכנסו כשיוחלטו.
const placeholder = (n: number): DsStyle => ({
  id: `style-${n}`,
  name: `סגנון ${n}`,
  status: "soon",
  usedBy: [],
  palettes: [],
  semantic: [],
  figma: [],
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

type Pair = { light: string; dark: string }
interface Primary { scale: FullScale; base: Pair; hover: Pair; link: Pair; ring: string; gradient?: Record<"base" | "hover" | "active", Pair> }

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
    { name: "primary", role: "צבע ראשי", ...p.base },
    { name: "primary-hover", role: "כפתור ראשי במעבר עכבר", ...p.hover },
    { name: "primary-active", role: "כפתור ראשי בלחיצה", light: p.scale[800], dark: p.scale[800] },
    { name: "primary-foreground", role: "טקסט על הצבע הראשי", light: white, dark: white },
    ...(p.gradient
      ? [
          { name: "primary-gradient", role: "מעבר צבע בכפתור ראשי", ...p.gradient.base },
          { name: "primary-gradient-hover", role: "מעבר הצבע, במעבר עכבר", ...p.gradient.hover },
          { name: "primary-gradient-active", role: "מעבר הצבע, בלחיצה", ...p.gradient.active },
        ]
      : []),
    { name: "primary-soft", role: "רקע של פריט נבחר", light: p.scale[50], dark: alpha(p.scale[500], 22) },
    { name: "primary-soft-hover", role: "רקע של פריט נבחר, במעבר עכבר", light: p.scale[100], dark: alpha(p.scale[500], 32) },
    { name: "link", role: "קישור", ...p.link },
    { name: "link-active", role: "קישור בלחיצה", light: p.scale[800], dark: p.scale[300] },
    { name: "info", role: "מידע", ...p.link },
    { name: "success", role: "הצלחה", light: green[600], dark: green[400] },
    { name: "warning", role: "אזהרה", light: amber[600], dark: amber[400] },
    { name: "destructive", role: "שגיאה ופעולה מסוכנת", light: red[600], dark: red[400] },
    // כהה יותר בבהיר, ובהיר יותר בכהה. בלחיצה תמיד 800
    { name: "destructive-solid", role: "כפתור מסוכן מלא", light: red[600], dark: red[700] },
    { name: "destructive-solid-hover", role: "כפתור מסוכן מלא, במעבר עכבר", light: red[700], dark: red[600] },
    { name: "destructive-solid-active", role: "כפתור מסוכן מלא, בלחיצה", light: red[800], dark: red[800] },
    ...tagTokens(n),
  ]
}

/** הצבעים של הכפתור שבנויים משקיפות. השקיפות של input בכהה היא 15%, ולכן input/30 הוא 4.5% */
const figmaTokens = (n: FullScale): FigmaToken[] => [
  { name: "button/border", role: "מסגרת שקופה בכפתור בלי מסגרת, כדי שהרוחב יהיה זהה", light: alpha(white, 0), dark: alpha(white, 0), code: "border-transparent" },
  { name: "button/outline", role: "רקע של כפתור עם מסגרת", light: white, dark: alpha(white, 4.5), code: "bg-background dark:bg-input/30" },
  { name: "button/outline-hover", role: "רקע של כפתור עם מסגרת, במעבר עכבר", light: n[100], dark: alpha(white, 7.5), code: "hover:bg-muted dark:hover:bg-input/50" },
  { name: "button/dashed-border", role: "מסגרת של כפתור מקווקו", light: alpha(n[400], 60), dark: alpha(n[500], 60), code: "border-subtle-foreground/60" },
  { name: "button/ghost-hover", role: "רקע של כפתור שקוף, במעבר עכבר", light: n[100], dark: alpha(n[700], 50), code: "hover:bg-muted dark:hover:bg-muted/50" },
  { name: "button/secondary-hover", role: "שכבה מעל secondary, במעבר עכבר", light: alpha(n[950], 5), dark: alpha(n[50], 5), code: "hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]" },
  { name: "button/secondary-active", role: "שכבה מעל secondary, בלחיצה", light: alpha(n[950], 10), dark: alpha(n[50], 10), code: "active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_10%)]" },
  { name: "button/destructive", role: "רקע של כפתור מסוכן בהיר, ושל מסוכן טקסט במעבר עכבר", light: alpha(red[600], 10), dark: alpha(red[400], 20), code: "bg-destructive/10 dark:bg-destructive/20" },
  { name: "button/destructive-hover", role: "מסוכן בהיר במעבר עכבר, ומסוכן טקסט בלחיצה", light: alpha(red[600], 20), dark: alpha(red[400], 30), code: "hover:bg-destructive/20 dark:hover:bg-destructive/30" },
  { name: "button/destructive-active", role: "מסוכן בהיר בלחיצה", light: alpha(red[600], 30), dark: alpha(red[400], 40), code: "active:bg-destructive/30 dark:active:bg-destructive/40" },
  { name: "button/destructive-focus-border", role: "מסגרת של כפתור מסוכן בפוקוס", light: alpha(red[600], 40), dark: alpha(red[400], 40), code: "focus-visible:border-destructive/40" },
  { name: "button/destructive-focus-ring", role: "טבעת של כפתור מסוכן בפוקוס", light: alpha(red[600], 30), dark: alpha(red[400], 30), code: "focus-visible:ring-destructive/30" },
]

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

const bluePrimary: Primary = { scale: blue, base: { light: blue[600], dark: blue[700] }, hover: { light: blue[700], dark: blue[600] }, link: { light: blue[600], dark: blue[400] }, ring: blue[500] }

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
    figma: figmaTokens(neutral),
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
    figma: figmaTokens(slate),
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
      base: { light: indigo[600], dark: indigo[600] },
      hover: { light: indigo[700], dark: indigo[500] },
      link: { light: indigo[600], dark: indigo[400] },
      ring: indigo[500],
      gradient: {
        base: { light: gradient(indigo[500], purple[600]), dark: gradient(indigo[600], purple[700]) },
        hover: { light: gradient(indigo[600], purple[700]), dark: gradient(indigo[500], purple[600]) },
        active: { light: gradient(indigo[700], purple[800]), dark: gradient(indigo[700], purple[800]) },
      },
    }),
    figma: figmaTokens(neutral),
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
