import type { ComponentType } from "react"
import { ColorsPage } from "./ColorsPage"

/**
 * עמודי היסודות, לפי ה-id שב-src/content/foundations.ts.
 * עמוד מוצג רק אם הוא מחובר כאן וגם status: "final".
 */
export const foundationPages: Record<string, ComponentType> = {
  colors: () => <ColorsPage />,
}
