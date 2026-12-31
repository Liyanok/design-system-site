import { ColorsPage } from "@/docs/foundations/ColorsPage"
import { ComponentDocView } from "@/pages/ComponentDocView"
import { PageTitle } from "@/site/PageTitle"
import type { DsStyle } from "@/tokens/styles"
import BasicDemo from "./demos/BasicDemo"
import basicCode from "./demos/BasicDemo?raw"
import StatesDemo from "./demos/StatesDemo"
import statesCode from "./demos/StatesDemo?raw"

/*
 * עמודי דוגמה. מוצגים רק בהרצה מקומית (npm run dev), ולא נכנסים לאתר המפורסם.
 * כל הנתונים כאן מומצאים, ורק מראים איך ייראו העמודים כשיתמלאו.
 */

function Banner() {
  return (
    <div className="mb-8 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
      <strong>עמוד דוגמה.</strong> מוצג רק בהרצה מקומית, ולא נכנס לאתר המפורסם. הנתונים מומצאים ואינם חלק ממערכת העיצוב.
    </div>
  )
}

export function ExampleComponentPage() {
  return (
    <>
      <Banner />
      <ComponentDocView
        entry={{ he: "קומפוננטה לדוגמה", en: "Example", shadcn: "Example" }}
        doc={{
          intro: <p>כאן יופיע תיאור קצר של הקומפוננטה: מה היא ולמה משתמשים בה.</p>,
          whenToUse: ["מקרה שימוש ראשון.", "מקרה שימוש שני."],
          demos: [
            { id: "basic", title: "בסיסי", description: "הסוגים העיקריים.", Component: BasicDemo, code: basicCode },
            { id: "states", title: "מצבים", description: "רגיל, פוקוס, מושבת והרסני.", Component: StatesDemo, code: statesCode },
          ],
          api: [
            { name: "variant", description: "הסוג", type: '"default" | "outline" | "ghost"', default: '"default"' },
            { name: "size", description: "הגודל", type: '"sm" | "default" | "lg"', default: '"default"' },
            { name: "disabled", description: "מושבת", type: "boolean", default: "false" },
          ],
        }}
      />
    </>
  )
}

// הפלטות של טיילווינד, רק כדי להראות את התצוגה
const sampleStyle: DsStyle = {
  id: "sample",
  name: "סגנון לדוגמה",
  status: "final",
  usedBy: ["מערכת לדוגמה"],
  palettes: [
    {
      id: "blue",
      he: "כחול",
      scale: {
        "50": "oklch(0.97 0.014 254.6)",
        "100": "oklch(0.932 0.032 255.6)",
        "200": "oklch(0.882 0.059 254.1)",
        "300": "oklch(0.809 0.105 251.8)",
        "400": "oklch(0.707 0.165 254.6)",
        "500": "oklch(0.623 0.214 259.8)",
        "600": "oklch(0.546 0.245 262.9)",
        "700": "oklch(0.488 0.243 264.4)",
        "800": "oklch(0.424 0.199 265.6)",
        "900": "oklch(0.379 0.146 265.5)",
        "950": "oklch(0.282 0.091 267.9)",
      },
    },
    {
      id: "neutral",
      he: "ניטרלי",
      scale: {
        "50": "oklch(0.985 0 0)",
        "100": "oklch(0.97 0 0)",
        "200": "oklch(0.922 0 0)",
        "300": "oklch(0.87 0 0)",
        "400": "oklch(0.708 0 0)",
        "500": "oklch(0.556 0 0)",
        "600": "oklch(0.439 0 0)",
        "700": "oklch(0.371 0 0)",
        "800": "oklch(0.269 0 0)",
        "900": "oklch(0.205 0 0)",
        "950": "oklch(0.145 0 0)",
      },
    },
  ],
  figma: [],
  semantic: [
    { name: "background", role: "רקע", light: "oklch(1 0 0)", dark: "oklch(0.145 0 0)" },
    { name: "foreground", role: "טקסט", light: "oklch(0.145 0 0)", dark: "oklch(0.985 0 0)" },
    { name: "primary", role: "צבע ראשי", light: "oklch(0.546 0.245 262.9)", dark: "oklch(0.623 0.214 259.8)" },
    { name: "border", role: "מסגרת", light: "oklch(0.922 0 0)", dark: "oklch(1 0 0 / 10%)" },
  ],
}

export function ExampleColorsPage() {
  return (
    <>
      <Banner />
      <PageTitle he="צבעים" en="Colors" />
      <ColorsPage styles={[sampleStyle]} showRoles={false} />
    </>
  )
}
