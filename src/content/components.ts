import type { Status } from "./types"

/**
 * רשימת הקומפוננטות של האתר. מכאן נבנים התפריט ועמוד הסקירה.
 *
 * כשקומפוננטה נסגרת:
 * 1. משנים כאן את status ל-"final".
 * 2. מוסיפים לה עמוד תיעוד ב-src/docs/components/ (ראו README).
 *
 * en – השם באנט. shadcn – שם הקומפוננטה המקבילה בשאדסיאן, אם יש.
 * הרשימה והשמות בעברית הם נקודת התחלה, לפי האתר של אנט. אפשר להוסיף, למחוק ולשנות.
 */
export interface ComponentEntry {
  id: string
  he: string
  en: string
  shadcn?: string
  status: Status
}

export interface ComponentGroup {
  id: string
  title: string
  items: ComponentEntry[]
}

const final = (id: string, he: string, en: string, shadcn?: string): ComponentEntry => ({ id, he, en, shadcn, status: "final" })

const soon = (id: string, he: string, en: string, shadcn?: string): ComponentEntry => ({
  id,
  he,
  en,
  shadcn,
  status: "soon",
})

export const componentGroups: ComponentGroup[] = [
  {
    id: "general",
    title: "כללי",
    items: [
      final("button", "כפתור", "Button", "Button"),
      soon("float-button", "כפתור צף", "FloatButton"),
      soon("icon", "אייקון", "Icon"),
      soon("typography", "טקסט", "Typography", "Typography"),
    ],
  },
  {
    id: "layout",
    title: "פריסה",
    items: [
      soon("divider", "קו מפריד", "Divider", "Separator"),
      soon("flex", "פלקס", "Flex"),
      soon("grid", "רשת", "Grid"),
      soon("layout", "מבנה עמוד", "Layout", "Sidebar"),
      soon("space", "מרווח", "Space"),
      soon("splitter", "מפצל", "Splitter", "Resizable"),
    ],
  },
  {
    id: "navigation",
    title: "ניווט",
    items: [
      soon("anchor", "עוגן", "Anchor"),
      soon("breadcrumb", "פירורי לחם", "Breadcrumb", "Breadcrumb"),
      soon("dropdown", "תפריט נפתח", "Dropdown", "Dropdown Menu"),
      soon("menu", "תפריט", "Menu", "Navigation Menu"),
      soon("pagination", "עימוד", "Pagination", "Pagination"),
      soon("steps", "שלבים", "Steps"),
    ],
  },
  {
    id: "data-entry",
    title: "הזנת נתונים",
    items: [
      soon("auto-complete", "השלמה אוטומטית", "AutoComplete", "Combobox"),
      soon("cascader", "בחירה מדורגת", "Cascader"),
      soon("checkbox", "תיבת סימון", "Checkbox", "Checkbox"),
      soon("color-picker", "בורר צבע", "ColorPicker"),
      soon("date-picker", "בורר תאריך", "DatePicker", "Date Picker"),
      soon("form", "טופס", "Form", "Field"),
      final("input", "שדה טקסט", "Input", "Input, InputGroup, Textarea"),
      soon("input-number", "שדה מספר", "InputNumber"),
      soon("mentions", "אזכורים", "Mentions"),
      soon("radio", "כפתור רדיו", "Radio", "Radio Group"),
      soon("rate", "דירוג", "Rate"),
      final("select", "תיבת בחירה", "Select", "Select, Combobox"),
      soon("slider", "מחוון", "Slider", "Slider"),
      soon("switch", "מתג", "Switch", "Switch"),
      soon("time-picker", "בורר שעה", "TimePicker"),
      soon("transfer", "העברה בין רשימות", "Transfer"),
      soon("tree-select", "בחירה מעץ", "TreeSelect"),
      soon("upload", "העלאת קבצים", "Upload"),
    ],
  },
  {
    id: "data-display",
    title: "הצגת נתונים",
    items: [
      soon("avatar", "אווטאר", "Avatar", "Avatar"),
      soon("badge", "תג מונה", "Badge"),
      soon("calendar", "לוח שנה", "Calendar", "Calendar"),
      soon("card", "כרטיס", "Card", "Card"),
      soon("carousel", "קרוסלה", "Carousel", "Carousel"),
      soon("collapse", "אקורדיון", "Collapse", "Accordion"),
      soon("descriptions", "פירוט", "Descriptions"),
      soon("empty", "מצב ריק", "Empty", "Empty"),
      soon("image", "תמונה", "Image"),
      soon("list", "רשימה", "List", "Item"),
      soon("popover", "חלונית צפה", "Popover", "Popover"),
      soon("qr-code", "קוד QR", "QRCode"),
      soon("segmented", "בורר מקטעים", "Segmented", "Toggle Group"),
      soon("statistic", "נתון", "Statistic"),
      soon("table", "טבלה", "Table", "Data Table"),
      soon("tabs", "לשוניות", "Tabs", "Tabs"),
      soon("tag", "תגית", "Tag", "Badge"),
      soon("timeline", "ציר זמן", "Timeline"),
      soon("tooltip", "טולטיפ", "Tooltip", "Tooltip"),
      soon("tour", "סיור מודרך", "Tour"),
      soon("tree", "עץ", "Tree"),
    ],
  },
  {
    id: "feedback",
    title: "משוב",
    items: [
      soon("alert", "התראה", "Alert", "Alert"),
      soon("drawer", "מגירה", "Drawer", "Sheet"),
      soon("message", "הודעה (טוסט)", "Message", "Sonner"),
      soon("modal", "חלון (מודאל)", "Modal", "Dialog"),
      soon("notification", "התראה צפה", "Notification", "Sonner"),
      soon("popconfirm", "אישור צף", "Popconfirm", "Alert Dialog"),
      soon("progress", "פס התקדמות", "Progress", "Progress"),
      soon("result", "תוצאה", "Result"),
      soon("skeleton", "שלד טעינה", "Skeleton", "Skeleton"),
      soon("spin", "טעינה", "Spin", "Spinner"),
      soon("watermark", "סימן מים", "Watermark"),
    ],
  },
]

export const allComponents = componentGroups.flatMap((g) => g.items)

export function findComponent(id: string | undefined) {
  return allComponents.find((c) => c.id === id)
}
