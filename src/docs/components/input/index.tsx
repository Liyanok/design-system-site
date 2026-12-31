import type { ReactNode } from "react"
import type { ComponentDoc } from "../../types"
import BasicDemo from "./BasicDemo"
import basicCode from "./BasicDemo?raw"
import SizesDemo from "./SizesDemo"
import sizesCode from "./SizesDemo?raw"
import SearchDemo from "./SearchDemo"
import searchCode from "./SearchDemo?raw"
import AddonsDemo from "./AddonsDemo"
import addonsCode from "./AddonsDemo?raw"
import TextareaDemo from "./TextareaDemo"
import textareaCode from "./TextareaDemo?raw"
import InvalidDemo from "./InvalidDemo"
import invalidCode from "./InvalidDemo?raw"
import DisabledDemo from "./DisabledDemo"
import disabledCode from "./DisabledDemo?raw"

const Code = ({ children }: { children: ReactNode }) => (
  <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] whitespace-nowrap">
    {children}
  </code>
)

/** קומפוננטה, ומתי. הניסוח לפי ההחלטות ולפי התיאור בפיגמה */
const parts: [string, string][] = [
  ["Input", "שורה אחת. ערך קצר שהמשתמש מקליד."],
  ["InputGroup", "שדה עם תוספת בתוך המסגרת: אייקון, מונה תווים, יחידה או כפתור ניקוי."],
  ["Textarea", "כמה שורות."],
]

const input: ComponentDoc = {
  intro: <p>שדה להקלדת טקסט.</p>,
  devDoc: "input",
  whenLabel: "איזו קומפוננטה לבחור",
  whenToUse: parts.map(([name, text]) => (
    <>
      <Code>{name}</Code> {text}
    </>
  )),
  demos: [
    { id: "basic", title: "שדה", description: "ריק עם שומר מקום, ועם ערך. מעבר עכבר ופוקוס אפשר לנסות על השדות.", Component: BasicDemo, code: basicCode },
    { id: "sizes", title: "גדלים", description: "ארבעה גבהים, אותם גבהים כמו בכפתור. הטקסט 14, ובקטן מאוד 12.", Component: SizesDemo, code: sizesCode },
    { id: "search", title: "חיפוש", description: "האייקון בתחילת השדה. כשיש טקסט, מופיע כפתור ניקוי בסוף.", Component: SearchDemo, code: searchCode },
    { id: "addons", title: "אייקון, מונה ויחידה", description: "התוספת נמצאת בתוך המסגרת, לפני הערך או אחריו. לחיצה עליה מעבירה את הפוקוס לשדה.", Component: AddonsDemo, code: addonsCode },
    { id: "textarea", title: "תיבת טקסט", description: "לכמה שורות. הגובה גדל עם הטקסט. מונה התווים בתחתית.", Component: TextareaDemo, code: textareaCode },
    { id: "invalid", title: "שגיאה", description: "מסגרת אדומה ורקע אדום חלש. בשדה חובה ריק, שומר המקום אומר מה חסר. תיקון הערך מעלים את השגיאה.", Component: InvalidDemo, code: invalidCode },
    { id: "disabled", title: "מושבת", description: "דהוי ולא לחיץ, כמו הכפתור המושבת. ערך שצריך לקרוא מציגים כטקסט, ולא כשדה מושבת.", Component: DisabledDemo, code: disabledCode },
  ],
  api: [
    { name: "size", description: "הגודל, ב-Input וב-InputGroup. הגבהים: 24, 32, 36 ו-40", type: '"xs" | "sm" | "default" | "lg"', default: '"default"' },
    { name: "aria-invalid", description: "מצב שגיאה. ב-InputGroup שמים על InputGroupInput או על InputGroupTextarea", type: "boolean", default: "false" },
    { name: "disabled", description: "מושבת. ב-InputGroup שמים על InputGroupInput או על InputGroupTextarea", type: "boolean", default: "false" },
    { name: "align", description: "המקום של InputGroupAddon: לפני הערך, אחריו, או בתחתית של תיבת טקסט", type: '"inline-start" | "inline-end" | "block-end"', default: '"inline-start"' },
  ],
}

export default input
