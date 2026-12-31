import type { ReactNode } from "react"
import type { ComponentDoc } from "../../types"
import TypesDemo from "./TypesDemo"
import typesCode from "./TypesDemo?raw"
import DestructiveDemo from "./DestructiveDemo"
import destructiveCode from "./DestructiveDemo?raw"
import SizesDemo from "./SizesDemo"
import sizesCode from "./SizesDemo?raw"
import IconsDemo from "./IconsDemo"
import iconsCode from "./IconsDemo?raw"
import IconOnlyDemo from "./IconOnlyDemo"
import iconOnlyCode from "./IconOnlyDemo?raw"
import ShapeDemo from "./ShapeDemo"
import shapeCode from "./ShapeDemo?raw"
import StatesDemo from "./StatesDemo"
import statesCode from "./StatesDemo?raw"
import LinkDemo from "./LinkDemo"
import linkCode from "./LinkDemo?raw"

const Code = ({ children }: { children: ReactNode }) => (
  <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] whitespace-nowrap">
    {children}
  </code>
)

/** סוג, ומה הוא. הניסוח לפי ההחלטות ולפי התיאור בפיגמה */
const types: [string, string][] = [
  ["default", "הכפתור הראשי. בסגנון הסגול עם מעבר צבע."],
  ["outline", "עם מסגרת."],
  ["outline-primary", "מסגרת וטקסט בצבע הראשי. לפעולה מרכזית שחוזרת בכל שורה."],
  ["secondary", "מילוי אפור."],
  ["ghost", "בלי מסגרת ובלי מילוי."],
  ["ghost-muted", "כמו הקודם, באפור. לאייקונים שחוזרים הרבה."],
  ["dashed", "מקווקו. רק להוספת פריט לרשימה."],
  ["link", "נראה כמו קישור."],
  ["destructive-solid", "אדום מלא. לאישור מחיקה."],
  ["destructive", "אדום בהיר."],
  ["destructive-ghost", "טקסט אדום. לפעולה במסך."],
]

const button: ComponentDoc = {
  intro: <p>כפתור לביצוע פעולה.</p>,
  devDoc: "button",
  whenLabel: "איזה סוג לבחור",
  whenToUse: types.map(([name, text]) => (
    <>
      <Code>{name}</Code> {text}
    </>
  )),
  demos: [
    { id: "types", title: "סוגים", description: "שמונה סוגים. מעבר עכבר, לחיצה ופוקוס אפשר לנסות על הכפתורים.", Component: TypesDemo, code: typesCode },
    { id: "destructive", title: "מסוכן", description: "שלושה סוגים, לפעולות כמו מחיקה.", Component: DestructiveDemo, code: destructiveCode },
    { id: "sizes", title: "גדלים", description: "ארבעה גדלים. הגובה בפיקסלים כתוב על הכפתור.", Component: SizesDemo, code: sizesCode },
    { id: "icons", title: "עם אייקון", description: "לפני הטקסט או אחריו. הריווח בצד של האייקון קטן יותר.", Component: IconsDemo, code: iconsCode },
    { id: "icon-only", title: "אייקון בלבד", description: "באותם ארבעה גבהים. אין טקסט, ולכן חייבים לתת שם לקוראי מסך.", Component: IconOnlyDemo, code: iconOnlyCode },
    { id: "shape", title: "צורה עגולה", description: "לכל הסוגים והגדלים, גם לאייקון בלבד.", Component: ShapeDemo, code: shapeCode },
    { id: "states", title: "טעינה ומושבת", description: "בטעינה מופיע ספינר לפני הטקסט, במקום האייקון אם יש. הכפתור דהוי ולא לחיץ. לחיצה על כפתור השמירה מראה את המעבר.", Component: StatesDemo, code: statesCode },
    { id: "link", title: "כפתור שהוא קישור", description: "כשהלחיצה מובילה לכתובת אחרת, הכפתור עוטף קישור רגיל.", Component: LinkDemo, code: linkCode },
  ],
  api: [
    {
      name: "variant",
      description: "הסוג",
      type: types.map(([name]) => `"${name}"`).join(" | "),
      default: '"default"',
    },
    {
      name: "size",
      description: "הגודל. הגבהים: 24, 32, 36 ו-40. השמות עם icon הם לכפתור עם אייקון בלבד",
      type: '"xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"',
      default: '"default"',
    },
    { name: "shape", description: "הצורה: רגילה או עגולה", type: '"default" | "round"', default: '"default"' },
    { name: "isLoading", description: "מצב טעינה: ספינר, דהוי ולא לחיץ. לא עובד יחד עם asChild", type: "boolean", default: "false" },
    { name: "disabled", description: "מושבת", type: "boolean", default: "false" },
    { name: "asChild", description: "העיצוב עובר לרכיב שבפנים, למשל קישור", type: "boolean", default: "false" },
    { name: "data-icon", description: "על האייקון שבפנים: לפני הטקסט או אחריו. מצמצם את הריווח בצד שלו", type: '"inline-start" | "inline-end"' },
  ],
}

export default button
