import type { ComponentType } from "react"
import { BehaviorsPage } from "./BehaviorsPage"
import { ColorsPage } from "./ColorsPage"
import { IconsPage } from "./IconsPage"
import { HeightsPage, RadiusPage, ShadowsPage, SpacingPage, TypographyPage } from "./ScalePages"

/**
 * עמודי היסודות, לפי ה-id שב-src/content/foundations.ts.
 * עמוד מוצג רק אם הוא מחובר כאן וגם status: "final".
 */
export const foundationPages: Record<string, ComponentType> = {
  colors: () => <ColorsPage />,
  typography: TypographyPage,
  spacing: SpacingPage,
  heights: HeightsPage,
  radius: RadiusPage,
  shadows: ShadowsPage,
  behaviors: BehaviorsPage,
  icons: IconsPage,
}
