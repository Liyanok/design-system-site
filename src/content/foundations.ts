import type { Status } from "./types"

/**
 * עמודי היסודות (כמו "Design" באתר של אנט).
 * כשנושא נסגר: משנים status ל-"final" ומחברים לו עמוד ב-src/docs/foundations/index.ts.
 */
export interface FoundationEntry {
  id: string
  he: string
  en: string
  status: Status
}

export const foundations: FoundationEntry[] = [
  { id: "colors", he: "צבעים", en: "Colors", status: "final" },
  { id: "typography", he: "טיפוגרפיה", en: "Typography", status: "final" },
  { id: "spacing", he: "ריווח", en: "Spacing", status: "final" },
  { id: "heights", he: "גבהים", en: "Heights", status: "final" },
  { id: "radius", he: "פינות", en: "Radius", status: "final" },
  { id: "shadows", he: "צללים", en: "Shadows", status: "final" },
  { id: "behaviors", he: "התנהגויות", en: "Behaviors", status: "final" },
  { id: "icons", he: "אייקונים", en: "Icons", status: "final" },
  { id: "styles", he: "סגנונות", en: "Styles", status: "soon" },
  { id: "dark-mode", he: "מצב כהה", en: "Dark mode", status: "soon" },
  { id: "rtl", he: "ימין לשמאל", en: "RTL", status: "soon" },
]

export function findFoundation(id: string | undefined) {
  return foundations.find((f) => f.id === id)
}
