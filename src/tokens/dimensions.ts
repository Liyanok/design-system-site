/**
 * היסודות שאינם צבע (design-pdm, החלטות 32, 33, 57). מקור אחד לעמודים באתר ולקובצי המשתנים ב-tokens/.
 * הערכים בפיקסלים.
 */
export const fontFamily = "Rubik"

/** שם, גודל, גובה שורה */
export const textSizes = [
  ["text-xs", 12, 16], ["text-sm", 14, 20], ["text-base", 16, 24], ["text-lg", 18, 28],
  ["text-xl", 20, 28], ["text-2xl", 24, 32], ["text-3xl", 30, 36], ["text-4xl", 36, 40],
] as const

export const fontWeights = [["font-normal", 400], ["font-medium", 500]] as const

export const radii = [["rounded-sm", 6], ["rounded-md", 8], ["rounded-lg", 10], ["rounded-xl", 14]] as const

/** צורה עגולה, בכפתור ובתגית (החלטה 54). הערך הקבוע של Tailwind */
export const radiusFull = 9999

/** מספר הצעדים. כל צעד הוא 4 פיקסלים */
export const spacingSteps = [1, 2, 3, 4, 5, 6, 8, 10, 12] as const

/** ריווחי ביניים, בתוך כפתור ושדה. 2, 6 ו-10 פיקסלים */
export const innerSpacingSteps = [0.5, 1.5, 2.5] as const

/** גובה של כפתור, שדה ותיבת בחירה */
export const controlHeights: [string, number][] = [["xs", 24], ["sm", 32], ["default", 36], ["lg", 40]]

/** x, y, טשטוש, התפשטות, שקיפות השחור באחוזים. מ-tailwindcss/theme.css */
export const shadows = {
  "shadow-xs": [[0, 1, 2, 0, 5]],
  "shadow-md": [[0, 4, 6, -1, 10], [0, 2, 4, -2, 10]],
} as const

/** טבעת הפוקוס סביב המסגרת, בצבע ring (החלטה 47). עובי בפיקסלים, עוצמה באחוזים */
export const focusRing = { width: 2, alpha: 30 }
