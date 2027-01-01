import type { ComponentDoc } from "../types"
import button from "./button"
import input from "./input"
import select from "./select"

/**
 * עמודי התיעוד של הקומפוננטות, לפי ה-id שב-src/content/components.ts.
 * קומפוננטה מוצגת רק אם יש לה כאן עמוד וגם status: "final".
 */
export const componentDocs: Record<string, ComponentDoc> = { button, input, select }
