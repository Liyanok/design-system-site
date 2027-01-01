# תיבת בחירה (Select, Combobox)

הבסיס: `select.tsx` ו-`combobox.tsx` של שאדסיאן, בסגנון וגה (`radix-vega`). כאן כתוב מה הוספנו ושינינו, ולמה.
הדוגמאות החיות: https://liyanok.github.io/design-system-site/#/components/select

## מה לוקחים
| מה | איפה |
|---|---|
| בחירה | [`src/components/ui/select.tsx`](../../src/components/ui/select.tsx) |
| חיפוש ובחירה מרובה | [`src/components/ui/combobox.tsx`](../../src/components/ui/combobox.tsx) |
| איפה הרשימה נפתחת | [`src/components/ui/portal-container-context.tsx`](../../src/components/ui/portal-container-context.tsx) |
| גם | [`button.tsx`](../../src/components/ui/button.tsx), [`input-group.tsx`](../../src/components/ui/input-group.tsx) |
| המשתנים | [`tokens/theme.css`](../../tokens/theme.css) |
| ספריות | `radix-ui`, `@base-ui/react`, `class-variance-authority`. לאייקונים: `@tabler/icons-react` |

- **ספרייה נוספת:** `Combobox` של שאדסיאן בנוי על Base UI, גם כשהסגנון הוא `radix-vega`. `Select` נשאר על Radix.
- המשתנים שצריך ואין בשאדסיאן: `faint-foreground`, `subtle-foreground`, `primary-soft`, `primary-soft-hover` ו-`link`. כולם ב-`theme.css`.
- `data-open` ו-`data-closed` מגיעים מ-`shadcn/tailwind.css`. אם הקובץ לא מיובא, ההגדרות נמצאות ב-[`src/index.css`](../../src/index.css).
- בלי `PortalContainerProvider` הרשימה נפתחת ב-`body`.

## הקומפוננטות
| שם | מתי | באנט |
|---|---|---|
| `Select` | ערך אחד, רשימה קצרה | Select |
| `Combobox` עם `ComboboxInput` | ערך אחד, רשימה ארוכה | Select עם `showSearch` |
| `Combobox multiple` עם `ComboboxChips` | כמה ערכים | Select עם `mode="multiple"` |

## גדלים (`size`)
| שם | גובה | טקסט | אייקון | תגית |
|---|---|---|---|---|
| `xs` | 24 | 12 | 12 | 20 |
| `sm` | 32 | 14 | 16 | 22 |
| `default` | 36 | 14 | 16 | 22 |
| `lg` | 40 | 14 | 16 | 22 |

- הגודל נקבע על `SelectTrigger`, על `ComboboxInput` או על `ComboboxChips`. הפריטים ברשימה תמיד 32.
- ב-`ComboboxChips` זה גובה מינימלי. כל שורת תגיות נוספת מגדילה את השדה.
- במסך צר מ-768 הטקסט בשדות שמקלידים בהם הוא 16, כדי שאייפון לא יעשה זום.

## הרשימה
- נפתחת מתחת לשדה, במרווח 4, ברוחב השדה ולא פחות מ-144. אם אין מקום למטה, היא נפתחת מעל.
- ב-`Combobox` הגובה עד 288, ואז גלילה. ב-`Select` הגובה עד קצה החלון.
- פריט שנבחר: וי בצבע `link` ורקע `primary-soft`. במעבר עכבר `primary-soft-hover`.
- לפני הטקסט אפשר לשים אייקון או משבצת צבע, והם מופיעים גם בשדה. קבוצות: `SelectGroup` ו-`SelectLabel`, וביניהן `SelectSeparator`.

## בחירה מרובה
| `overflow` | מה קורה |
|---|---|
| `count`, ברירת המחדל | שורה אחת. מציגים כמה תגיות שנכנסות ברוחב, והשאר במספר, למשל "+2". כשהפוקוס בשדה הוא גדל ורואים את כולן |
| `wrap` | תמיד כל התגיות, והשדה גדל בשורות |

- המספר נמדד בדפדפן לפי רוחב השדה (`ComboboxChipsValue`), ומתעדכן כשהרוחב משתנה. תמיד רואים לפחות תגית אחת, ואם היא ארוכה היא מתקצרת.
- לרשימה ברוחב השדה מעבירים `ref` מ-`useComboboxAnchor` ל-`ComboboxChips`, ואותו `anchor` ל-`ComboboxContent`.
- מגבלת בחירה: `counter` מציג את המונה, והפריטים שלא נבחרו מקבלים `disabled`. הקומפוננטה לא סופרת לבד.

## מצבים
| מצב | מה קורה |
|---|---|
| מעבר עכבר | מסגרת בצבע `subtle-foreground` |
| פוקוס, או רשימה פתוחה | מסגרת בצבע `ring`, וטבעת של 2 פיקסלים בעוצמה 30% |
| שגיאה, `aria-invalid` | מסגרת אדומה, רקע אדום חלש ושומר מקום אדום. הטבעת האדומה רק בפוקוס או כשהרשימה פתוחה |
| טעינה, `isLoading` | ספינר במקום החץ. השדה לא דהוי, ואפשר לפתוח אותו |
| מושבת | 50%, לא לחיץ. בבחירה מרובה התגיות בלי כפתור הסרה: `showRemove={false}` |

## מה שונה מוגה, ולמה
| שינוי | למה |
|---|---|
| ארבעה גדלים. בוגה שניים, 32 ו-36 | שדה וכפתור באותה שורה באותו גובה |
| הרשימה מתחת לשדה, `position="popper"`. בוגה היא נפתחת על השדה | השדה והתווית נשארים גלויים, והמקום קבוע |
| השדה מודגש כשהרשימה פתוחה. בוגה רק בפוקוס מהמקלדת | רואים לאיזה שדה הרשימה שייכת |
| רקע לפריט שנבחר. בוגה רק וי | אותו סימון של פריט נבחר בכל הרכיבים |
| `isLoading`. אין בוגה | האפשרויות מגיעות מהשרת |
| `overflow="count"`, ברירת המחדל. בוגה השדה תמיד גדל | גובה קבוע, והטופס לא זז |
| חץ ב-`ComboboxChips`. בוגה אין | בלעדיו זה נראה כמו שדה טקסט |
| `counter` ב-`ComboboxChips`. אין בוגה | מגבלת בחירה |
| מסגרת, פוקוס ושגיאה כמו ב-`Input` | כל השדות בטופס נראים אותו דבר |

## כיוון מימין לשמאל
- עוטפים את האפליקציה בשני ספקי כיוון: `Direction.Provider` של Radix ו-`DirectionProvider` של Base UI. בלעדיהם הרשימה מיושרת לשמאל.

## נגישות
- לכל שדה צריך תווית: `aria-label`, או `label` שמחובר עם `htmlFor`. שומר מקום הוא לא תווית.
- לכל `ComboboxChip` מוסיפים `aria-label` עם הערך.
- מקלדת: חצים ו-Enter לבחירה, Esc לסגירה. בבחירה מרובה Backspace בשדה ריק מסיר את התגית האחרונה.
