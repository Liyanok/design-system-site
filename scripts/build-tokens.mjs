/**
 * בונה את קובצי המשתנים לפיתוח ולפיגמה מתוך src/tokens:
 *   tokens/theme.css   – לפיתוח, בפורמט של שאדסיאן
 *   tokens/tokens.json – לבנייה ולבדיקה של המשתנים בפיגמה
 * הרצה: npm run tokens. בדיקה שהקבצים מעודכנים: npm run tokens -- --check
 */
import { readFileSync, writeFileSync } from "node:fs"
import { createServer } from "vite"

const server = await createServer({ configFile: false, server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true }, resolve: { alias: { "@": new URL("../src", import.meta.url).pathname } } })
const { finalStyles, statusPalettes, tagPalettes, SHADES } = await server.ssrLoadModule("/src/tokens/styles.ts")
const dim = await server.ssrLoadModule("/src/tokens/dimensions.ts")
await server.close()

const styles = finalStyles()
const WHITE = "oklch(1 0 0)"
/** פלטות שזהות בכל הסגנונות */
const sharedPalettes = [...statusPalettes, ...tagPalettes]

/* ---------- הפניות: מערך CSS חזרה לשם של גוון בפלטה ---------- */

/** פלטות שמשתנות לפי הסגנון. סוף מעבר הצבע הוא הסולם הסגול הקבוע, ולכן הוא לא כאן */
const paletteRole = { ניטרלי: "neutral", ראשי: "primary" }
const ownPalettes = (style) => style.palettes.filter((p) => paletteRole[p.he])

/** תגית צבעונית מצביעה על הפלטה הקבועה (blue), ולא על הצבע הראשי של הסגנון, גם כשהגוון זהה */
function references(style, name) {
  const map = new Map([[WHITE, "white"]])
  const add = (p, id) => { for (const s of SHADES) map.set(p.scale[s], `${id}/${s}`) }
  const own = () => ownPalettes(style).forEach((p) => add(p, paletteRole[p.he]))
  const shared = () => sharedPalettes.forEach((p) => add(p, p.id))
  // מה שנוסף אחרון גובר
  if (name.startsWith("tag-")) { own(); shared() } else { shared(); own() }
  return map
}

function toRef(value, map) {
  const m = value.match(/^(oklch\(.*?)(?: \/ ([\d.]+)%)?\)$/)
  const ref = m && map.get(`${m[1]})`)
  if (!ref) throw new Error(`ערך שלא נמצא בפלטה: ${value}`)
  return m[2] ? { ref, alpha: Number(m[2]) } : { ref }
}

/** מעבר צבע: שתי נקודות. בסגנון בלי מעבר, שתיהן הצבע האחיד של אותו מצב */
const GRADIENTS = { "primary-gradient": "primary", "primary-gradient-hover": "primary-hover", "primary-gradient-active": "primary-active" }
const gradientStops = (css) => css.match(/oklch\([^)]*\)/g)
function tokensOf(style) {
  const find = (name) => style.semantic.find((t) => t.name === name)
  const stops = (name, solid) => (mode) => (find(name) ? gradientStops(find(name)[mode]) : [find(solid)[mode], find(solid)[mode]])
  return [
    ...style.semantic.filter((t) => !GRADIENTS[t.name]),
    ...Object.entries(GRADIENTS).flatMap(([name, solid]) => ["start", "end"].map((side, i) => ({ name: `${name}-${side}`, light: stops(name, solid)("light")[i], dark: stops(name, solid)("dark")[i] }))),
    ...style.figma,
  ]
}

/**
 * theme – לכל שם, על מה הוא מצביע בבהיר ובכהה. ההפניה זהה בכל הסגנונות.
 * perStyle – שם שמצביע על מדרגה אחרת בכל סגנון (למשל primary בכהה). הוא עובר דרך משתנה ביניים
 *   באוסף "מערכת", שיש לו ערך לכל סגנון. בלעדיו אי אפשר להפריד בין "מערכת" ל"ערכת נושא".
 */
const theme = {}
const perStyle = {}
const refs = Object.fromEntries(styles.map((s) => [s.id, Object.fromEntries(tokensOf(s).map((t) => { const map = references(s, t.name); return [t.name, { light: toRef(t.light, map), dark: toRef(t.dark, map) }] }))]))
for (const name of Object.keys(refs[styles[0].id])) {
  theme[name] = {}
  for (const mode of ["light", "dark"]) {
    const values = styles.map((s) => refs[s.id][name][mode])
    if (values.every((v) => JSON.stringify(v) === JSON.stringify(values[0]))) theme[name][mode] = values[0]
    else {
      const key = `per-style/${name}-${mode}`
      perStyle[key] = Object.fromEntries(styles.map((s, i) => [s.id, values[i]]))
      theme[name][mode] = { ref: key }
    }
  }
}

/* ---------- OKLCH ל-sRGB, לפיגמה ---------- */

function toHex(css) {
  const [l, c, h] = css.match(/oklch\((.*?)\)/)[1].split(" ").map((v) => (v === "none" ? 0 : v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v)))
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin = [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S]
  const to8 = (x) => Math.round(Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)) * 255)
  return "#" + lin.map((x) => to8(x).toString(16).padStart(2, "0")).join("")
}
const hexScale = (scale) => Object.fromEntries(SHADES.map((s) => [s, toHex(scale[s])]))

const json = {
  styles: styles.map((s) => ({
    id: s.id,
    name: s.name,
    palettes: Object.fromEntries(ownPalettes(s).map((p) => [paletteRole[p.he], { source: p.id, scale: hexScale(p.scale) }])),
  })),
  shared: { white: "#ffffff", ...Object.fromEntries(sharedPalettes.map((p) => [p.id, hexScale(p.scale)])) },
  perStyle,
  theme,
  figmaOnly: Object.fromEntries(styles[0].figma.map((t) => [t.name, { role: t.role, code: t.code }])),
  gradientAngle: 135,
  dimensions: {
    fontFamily: dim.fontFamily,
    fontWeights: Object.fromEntries(dim.fontWeights),
    text: Object.fromEntries(dim.textSizes.map(([n, size, line]) => [n, { size, line }])),
    radius: { ...Object.fromEntries(dim.radii), "rounded-full": dim.radiusFull },
    spacing: Object.fromEntries([...dim.spacingSteps, ...dim.innerSpacingSteps].sort((a, b) => a - b).map((n) => [n, n * 4])),
    controlHeight: Object.fromEntries(dim.controlHeights),
    shadow: dim.shadows,
    focusRing: dim.focusRing,
  },
}

/* ---------- קובץ ה-CSS ---------- */

const block = (selector, style, mode) => {
  const lines = style.semantic.map((t) => `  --${t.name}: ${mode === "dark" ? t.dark : t.light};`)
  return `${selector} {\n${lines.join("\n")}\n}`
}
const selectors = (id) => (id === "base" ? [":root", ".dark"] : [`[data-style="${id}"]`, `[data-style="${id}"].dark`])
const base = dim.radii.find(([n]) => n === "rounded-lg")[1]
const names = [...new Set(styles.flatMap((s) => s.semantic.map((t) => t.name)))].filter((n) => !GRADIENTS[n])

const css = `/*
 * המשתנים של מערכת העיצוב, בפורמט של שאדסיאן.
 * נוצר אוטומטית מ-src/tokens (npm run tokens). לא לערוך ביד.
 *
 * הסגנון הבסיסי הוא ברירת המחדל. סגנון אחר: data-style על <html>, באותו אלמנט שעליו dark.
${styles.map((s) => ` *   ${s.name}: ${s.id === "base" ? "בלי data-style" : `data-style="${s.id}"`}`).join("\n")}
 * גדלי טקסט, ריווח וצללים: ברירת המחדל של Tailwind, ולכן הם לא מוגדרים כאן.
 */

:root {
  --radius: ${base / 16}rem;
}

${styles.flatMap((s) => { const [l, d] = selectors(s.id); return [`/* ${s.name}, בהיר */\n${block(l, s, "light")}`, `/* ${s.name}, כהה */\n${block(d, s, "dark")}`] }).join("\n\n")}

@theme inline {
  --font-sans: "${dim.fontFamily}", system-ui, sans-serif;
${names.map((n) => `  --color-${n}: var(--${n});`).join("\n")}
${dim.radii.map(([n, px]) => `  --radius-${n.replace("rounded-", "")}: ${px === base ? "var(--radius)" : `calc(var(--radius) ${px > base ? "+" : "-"} ${Math.abs(px - base)}px)`};`).join("\n")}
}

/* הרקע של הכפתור הראשי: הצבע הראשי, ומעליו מעבר צבע בסגנון שהגדיר אותו */
${["", "-hover", "-active"].map((s) => `@utility bg-primary-gradient${s} {
  background-color: var(--primary${s});
  background-image: var(--primary-gradient${s}, none);
  background-origin: border-box;
}`).join("\n")}
`

/* ---------- כתיבה או בדיקה ---------- */

const files = { "tokens/theme.css": css, "tokens/tokens.json": JSON.stringify(json, null, 2) + "\n" }
const root = new URL("../", import.meta.url)
let stale = false
for (const [file, content] of Object.entries(files)) {
  if (process.argv.includes("--check")) {
    let current = ""
    try { current = readFileSync(new URL(file, root), "utf8") } catch { /* הקובץ עוד לא נוצר */ }
    if (current !== content) { stale = true; console.error(`${file} לא מעודכן. להריץ npm run tokens`) }
  } else writeFileSync(new URL(file, root), content)
}
if (stale) process.exit(1)
console.log(`${styles.length} סגנונות, ${names.length} שמות לפי תפקיד${process.argv.includes("--check") ? ", הקבצים מעודכנים" : ""}`)
