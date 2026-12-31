/**
 * השמות לפי תפקיד (המשתנים שהקוד והקומפוננטות קוראים).
 * רק שמות שהוחלטו. הערכים מוגדרים לכל סגנון ב-styles.ts, כשהם נסגרים.
 *
 * המקור: design-pdm/design-system/README.md, החלטות 13, 14, 16, 17, 18, 19, 39, 41, 47, 51, 60, 63, 64, 69, 70 (הוחלט).
 * ant – השמות המקבילים בקוד של אנט (ant-design 6), כדי שיהיה קל לעבור.
 * isNew – שם שאין בשאדסיאן, והוספנו.
 */
export interface RoleToken {
  name: string
  role: string
  ant: string[]
  isNew?: boolean
}

export interface RoleGroup {
  id: string
  title: string
  tokens: RoleToken[]
}

export const roleGroups: RoleGroup[] = [
  {
    id: "roles-background",
    title: "רקע",
    tokens: [
      // החלטה 14: רקע העמוד ורקע הקונטיינר מתאחדים
      { name: "background", role: "רקע העמוד והקונטיינרים. רקע אחד", ant: ["colorBgLayout", "colorBgContainer"] },
    ],
  },
  {
    id: "roles-text",
    title: "טקסט",
    tokens: [
      // החלטות 13, 16: ארבע רמות הטקסט של אנט נשמרות
      { name: "foreground", role: "טקסט, כותרת, אייקון בריחוף", ant: ["colorText", "colorTextHeading", "colorIconHover"] },
      { name: "muted-foreground", role: "טקסט משני, תווית", ant: ["colorTextSecondary", "colorTextLabel"] },
      { name: "subtle-foreground", role: "טקסט שלישי, תיאור, אייקון", ant: ["colorTextTertiary", "colorTextDescription", "colorIcon"], isNew: true },
      { name: "faint-foreground", role: "טקסט רביעי, מושבת, שומר מקום", ant: ["colorTextQuaternary", "colorTextDisabled", "colorTextPlaceholder"], isNew: true },
    ],
  },
  {
    id: "roles-border",
    title: "מסגרות",
    tokens: [
      // החלטה 17: שלוש מסגרות, שלושה שמות
      { name: "input", role: "מסגרת ראשית: שדות ותיבות בחירה", ant: ["colorBorder"] },
      { name: "border", role: "מסגרת משנית", ant: ["colorBorderSecondary"] },
      // החלטה 47: צבע המערכת, ולא האפור של שאדסיאן
      { name: "ring", role: "טבעת פוקוס: מסגרת בצבע הזה, וסביבה טבעת של 2 פיקסלים בעוצמה 30%", ant: [] },
      { name: "divider", role: "קו מפריד", ant: ["colorSplit"], isNew: true },
    ],
  },
  {
    id: "roles-fill",
    title: "מילויים",
    tokens: [
      // החלטה 19: ארבע רמות המילוי
      { name: "muted-strong", role: "מילוי חזק", ant: ["colorFill"], isNew: true },
      { name: "secondary", role: "מילוי", ant: ["colorFillSecondary"] },
      { name: "muted", role: "מילוי חלש", ant: ["colorFillTertiary"] },
      { name: "muted-subtle", role: "מילוי חלש מאוד", ant: ["colorFillQuaternary"], isNew: true },
    ],
  },
  {
    id: "roles-primary",
    title: "צבע ראשי",
    tokens: [
      { name: "primary", role: "צבע ראשי", ant: ["colorPrimary"] },
      // החלטות 69, 70: כהה יותר בבהיר ובהיר יותר בכהה. בלחיצה תמיד כהה יותר
      { name: "primary-hover", role: "כפתור ראשי במעבר עכבר", ant: ["colorPrimaryHover"], isNew: true },
      { name: "primary-active", role: "כפתור ראשי בלחיצה", ant: ["colorPrimaryActive"], isNew: true },
      { name: "primary-gradient", role: "מעבר צבע בכפתור ראשי. רק בסגנון הסגול", ant: [], isNew: true },
      { name: "primary-gradient-hover", role: "מעבר הצבע, במעבר עכבר", ant: [], isNew: true },
      { name: "primary-gradient-active", role: "מעבר הצבע, בלחיצה", ant: [], isNew: true },
      // החלטה 51: רקע בהיר בצבע המערכת לפריט נבחר
      { name: "primary-soft", role: "רקע של פריט נבחר, ברשימה ובטבלה", ant: ["controlItemBgActive"], isNew: true },
      { name: "primary-soft-hover", role: "רקע של פריט נבחר, במעבר עכבר", ant: ["controlItemBgActiveHover"], isNew: true },
      // החלטה 39: לקישור משתנה משלו, כי בכהה אין גוון אחד שקריא גם ככפתור וגם כקישור
      { name: "link", role: "קישור. בבהיר זהה לצבע הראשי, ובכהה בהיר ממנו", ant: ["colorLink"], isNew: true },
      { name: "link-active", role: "קישור בלחיצה, וכפתור עם מסגרת בצבע הראשי בלחיצה", ant: ["colorLinkActive"], isNew: true },
    ],
  },
  {
    id: "roles-status",
    title: "סטטוס",
    tokens: [
      // החלטה 41: info מצביע על link
      { name: "info", role: "מידע. זהה לצבע הקישור", ant: ["colorInfo"], isNew: true },
      { name: "success", role: "הצלחה", ant: ["colorSuccess"], isNew: true },
      { name: "warning", role: "אזהרה", ant: ["colorWarning"], isNew: true },
      { name: "destructive", role: "שגיאה ופעולה מסוכנת", ant: ["colorError"] },
      // החלטות 60, 69, 70
      { name: "destructive-solid", role: "כפתור מסוכן מלא", ant: ["colorError"], isNew: true },
      { name: "destructive-solid-hover", role: "כפתור מסוכן מלא, במעבר עכבר", ant: ["colorErrorHover"], isNew: true },
      { name: "destructive-solid-active", role: "כפתור מסוכן מלא, בלחיצה", ant: ["colorErrorActive"], isNew: true },
    ],
  },
  {
    id: "roles-tags",
    title: "תגיות",
    tokens: [
      // החלטות 63, 64: זוג לכל צבע, רקע וטקסט
      { name: "tag-gray", role: "רקע של תגית אפורה. סטטוס", ant: [], isNew: true },
      { name: "tag-gray-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-blue", role: "רקע של תגית כחולה. סטטוס", ant: [], isNew: true },
      { name: "tag-blue-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-green", role: "רקע של תגית ירוקה. סטטוס", ant: [], isNew: true },
      { name: "tag-green-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-amber", role: "רקע של תגית כתומה. סטטוס", ant: [], isNew: true },
      { name: "tag-amber-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-red", role: "רקע של תגית אדומה. סטטוס", ant: [], isNew: true },
      { name: "tag-red-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-indigo", role: "רקע של תגית אינדיגו. קטגוריה", ant: [], isNew: true },
      { name: "tag-indigo-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-purple", role: "רקע של תגית סגולה. קטגוריה", ant: [], isNew: true },
      { name: "tag-purple-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-cyan", role: "רקע של תגית טורקיז. קטגוריה", ant: [], isNew: true },
      { name: "tag-cyan-foreground", role: "הטקסט עליה", ant: [], isNew: true },
      { name: "tag-pink", role: "רקע של תגית ורודה. קטגוריה", ant: [], isNew: true },
      { name: "tag-pink-foreground", role: "הטקסט עליה", ant: [], isNew: true },
    ],
  },
]
