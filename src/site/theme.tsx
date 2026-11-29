import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { dsStyles, finalStyles, type DsStyle, type Mode } from "@/tokens/styles"

interface ThemeState {
  mode: Mode
  setMode: (m: Mode) => void
  styleId: string | undefined
  setStyleId: (id: string) => void
  style: DsStyle | undefined
}

const ThemeContext = createContext<ThemeState | null>(null)

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* אין גישה לאחסון – ממשיכים בלי לשמור */
  }
}

function initialMode(): Mode {
  const saved = read("ds-site:mode")
  if (saved === "light" || saved === "dark") return saved
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  } catch {
    return "light"
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(initialMode)
  const [styleId, setStyleIdState] = useState<string | undefined>(() => {
    const saved = read("ds-site:style")
    const available = finalStyles()
    return available.find((s) => s.id === saved)?.id ?? available[0]?.id
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark")
  }, [mode])

  const value = useMemo<ThemeState>(
    () => ({
      mode,
      setMode: (m) => {
        setModeState(m)
        write("ds-site:mode", m)
      },
      styleId,
      setStyleId: (id) => {
        setStyleIdState(id)
        write("ds-site:style", id)
      },
      style: dsStyles.find((s) => s.id === styleId && s.status === "final"),
    }),
    [mode, styleId],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider")
  return ctx
}
