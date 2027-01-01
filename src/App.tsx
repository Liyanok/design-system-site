import { DirectionProvider } from "@base-ui/react/direction-provider"
import { Direction } from "radix-ui"
import { HashRouter, Navigate, Route, Routes } from "react-router"
import { ExampleColorsPage, ExampleComponentPage } from "@/dev/ExamplePages"
import { foundations } from "@/content/foundations"
import { ComponentPage } from "@/pages/ComponentPage"
import { ComponentsOverview } from "@/pages/ComponentsOverview"
import { FoundationPage } from "@/pages/FoundationPage"
import { Home } from "@/pages/Home"
import { NotFound } from "@/pages/NotFound"
import { Layout } from "@/site/Layout"
import { ThemeProvider } from "@/site/theme"

// ניתוב עם # בכתובת: האתר עובד בכל אחסון סטטי בלי הגדרות שרת
export function App() {
  return (
    <Direction.Provider dir="rtl">
      <DirectionProvider direction="rtl">
        <ThemeProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="foundations" element={<Navigate to={`/foundations/${foundations[0].id}`} replace />} />
                <Route path="foundations/:id" element={<FoundationPage />} />
                <Route path="components" element={<Navigate to="/components/overview" replace />} />
                <Route path="components/overview" element={<ComponentsOverview />} />
                <Route path="components/:id" element={<ComponentPage />} />
                {import.meta.env.DEV && (
                  <>
                    <Route path="example/component" element={<ExampleComponentPage />} />
                    <Route path="example/colors" element={<ExampleColorsPage />} />
                  </>
                )}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ThemeProvider>
      </DirectionProvider>
    </Direction.Provider>
  )
}
