import type { ComponentDoc } from "../types"

/**
 * עמודי התיעוד של הקומפוננטות, לפי ה-id שב-src/content/components.ts.
 * קומפוננטה מוצגת רק אם יש לה כאן עמוד וגם status: "final".
 *
 * דוגמה:
 *   import button from "./button"
 *   export const componentDocs = { button }
 */
export const componentDocs: Record<string, ComponentDoc> = {}
