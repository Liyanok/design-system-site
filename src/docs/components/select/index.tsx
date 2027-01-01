import type { ReactNode } from "react"
import type { ComponentDoc } from "../../types"
import BasicDemo from "./BasicDemo"
import basicCode from "./BasicDemo?raw"
import SizesDemo from "./SizesDemo"
import sizesCode from "./SizesDemo?raw"
import SearchDemo from "./SearchDemo"
import searchCode from "./SearchDemo?raw"
import MultipleDemo from "./MultipleDemo"
import multipleCode from "./MultipleDemo?raw"
import LimitDemo from "./LimitDemo"
import limitCode from "./LimitDemo?raw"
import ContentDemo from "./ContentDemo"
import contentCode from "./ContentDemo?raw"
import InvalidDemo from "./InvalidDemo"
import invalidCode from "./InvalidDemo?raw"
import StatesDemo from "./StatesDemo"
import statesCode from "./StatesDemo?raw"

const Code = ({ children }: { children: ReactNode }) => (
  <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] whitespace-nowrap">
    {children}
  </code>
)

/** קומפוננטה, ומתי. הניסוח לפי ההחלטות ולפי התיאור בפיגמה */
const parts: [string, string][] = [
  ["Select", "ערך אחד, מרשימה קצרה."],
  ["Combobox", "ערך אחד, מרשימה ארוכה. מקלידים בשדה, והרשימה מסתננת."],
  ["Combobox multiple", "כמה ערכים. כל ערך הוא תגית בשדה."],
]

const select: ComponentDoc = {
  intro: <p>בחירה של ערך אחד או כמה ערכים מתוך רשימה.</p>,
  devDoc: "select",
  whenLabel: "איזו קומפוננטה לבחור",
  whenToUse: parts.map(([name, text]) => (
    <>
      <Code>{name}</Code> {text}
    </>
  )),
  demos: [
    { id: "basic", title: "בחירה", description: "הרשימה נפתחת מתחת לשדה, ברוחב שלו. כל עוד היא פתוחה, השדה מודגש כמו בפוקוס. הערך שנבחר מסומן בווי וברקע בהיר.", Component: BasicDemo, code: basicCode },
    { id: "sizes", title: "גדלים", description: "ארבעה גבהים, אותם גבהים כמו בכפתור ובשדה טקסט. הטקסט 14, ובקטן מאוד 12.", Component: SizesDemo, code: sizesCode },
    { id: "search", title: "חיפוש", description: "לרשימה ארוכה. מקלידים בתוך השדה. כשיש ערך, אפשר להוסיף כפתור ניקוי.", Component: SearchDemo, code: searchCode },
    { id: "multiple", title: "בחירה מרובה", description: "ברירת המחדל היא שורה אחת: כמה תגיות שנכנסות ברוחב, והשאר במספר. כשנכנסים לשדה הוא נפתח ורואים את כולן. באפשרות השנייה תמיד רואים את כולן, והשדה גדל.", Component: MultipleDemo, code: multipleCode },
    { id: "limit", title: "מגבלת בחירה", description: "מונה ליד החץ. כשמגיעים למגבלה, שאר הפריטים ברשימה מושבתים.", Component: LimitDemo, code: limitCode },
    { id: "content", title: "תוכן הרשימה", description: "משבצת צבע או אייקון לפני הטקסט, כותרת קבוצה, קו מפריד ופריט מושבת.", Component: ContentDemo, code: contentCode },
    { id: "invalid", title: "שגיאה", description: "כמו בשדה טקסט: מסגרת אדומה ורקע אדום חלש. בשדה חובה ריק, שומר המקום אומר מה חסר. בחירה מעלימה את השגיאה.", Component: InvalidDemo, code: invalidCode },
    { id: "states", title: "טעינה ומושבת", description: "בטעינה יש ספינר במקום החץ, והשדה לא דהוי. שדה מושבת דהוי ולא לחיץ.", Component: StatesDemo, code: statesCode },
  ],
  api: [
    { name: "size", description: "הגודל, ב-SelectTrigger, ב-ComboboxInput וב-ComboboxChips. הגבהים: 24, 32, 36 ו-40", type: '"xs" | "sm" | "default" | "lg"', default: '"default"' },
    { name: "isLoading", description: "האפשרויות נטענות: ספינר במקום החץ. ב-SelectTrigger, ב-ComboboxInput וב-ComboboxChips", type: "boolean", default: "false" },
    { name: "overflow", description: "התגיות ב-ComboboxChips: שורה אחת עם מספר, או שדה שגדל", type: '"count" | "wrap"', default: '"count"' },
    { name: "counter", description: "מונה ליד החץ, ב-ComboboxChips", type: "ReactNode" },
    { name: "showClear", description: "כפתור ניקוי, ב-ComboboxInput", type: "boolean", default: "false" },
    { name: "aria-invalid", description: "מצב שגיאה. ב-SelectTrigger, ב-ComboboxInput או ב-ComboboxChipsInput", type: "boolean", default: "false" },
    { name: "disabled", description: "מושבת. ב-Select וב-Combobox", type: "boolean", default: "false" },
  ],
}

export default select
