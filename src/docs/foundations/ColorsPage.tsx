import { useState } from "react"
import { Check } from "lucide-react"
import { DocLayout, SectionTitle, type AnchorItem } from "@/site/DocLayout"
import { roleGroups } from "@/tokens/roles"
import { SHADES, finalStyles, statusPalettes, tagPalettes, type DsStyle, type Palette } from "@/tokens/styles"

function Swatch({ shade, value, dark }: { shade: string; value: string; dark: boolean }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      title={`העתקת ${value}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
          setTimeout(() => setCopied(false), 1200)
        } catch {
          /* הדפדפן חסם העתקה */
        }
      }}
      className="flex h-11 w-full items-center justify-between px-4 text-[13px] transition-transform hover:scale-x-[1.03]"
      style={{ background: value, color: dark ? "#fff" : "rgb(0 0 0 / 0.85)" }}
    >
      <span>{shade}</span>
      <span dir="ltr" className="font-mono text-xs opacity-80">
        {copied ? <Check className="size-4" /> : value}
      </span>
    </button>
  )
}

function PaletteColumn({ palette }: { palette: Palette }) {
  return (
    <div className="overflow-hidden rounded-lg border border-site-border">
      <p className="px-4 py-3 font-medium">
        {palette.he}{" "}
        <span dir="ltr" className="text-xs text-site-muted">
          {palette.id}
        </span>
      </p>
      {SHADES.map((shade, i) => {
        const value = palette.scale[shade]
        return value ? <Swatch key={shade} shade={shade} value={value} dark={i >= 5} /> : null
      })}
    </div>
  )
}

function Chip({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="size-5 shrink-0 rounded border border-site-border-strong" style={{ background: value }} />
      <span dir="ltr" className="max-w-64 min-w-0 font-mono text-xs wrap-anywhere">
        {value}
      </span>
    </span>
  )
}

function StyleColors({ style }: { style: DsStyle }) {
  return (
    <section>
      <SectionTitle id={`${style.id}-palettes`}>
        {style.name} – פלטות
        {style.usedBy.length > 0 && <span className="ms-3 text-sm font-normal text-site-muted">משמש את: {style.usedBy.join(", ")}</span>}
      </SectionTitle>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
        {style.palettes.map((p) => (
          <PaletteColumn key={p.id} palette={p} />
        ))}
      </div>

      {style.semantic.length > 0 && (
        <>
          <SectionTitle id={`${style.id}-semantic`}>{style.name} – שמות לפי תפקיד</SectionTitle>
          <div className="overflow-x-auto rounded-lg border border-site-border">
            <table className="w-full border-collapse">
              <thead className="bg-site-subtle">
                <tr>
                  {["שם", "תפקיד", "בהיר", "כהה"].map((h) => (
                    <th key={h} className="border-b border-site-border px-4 py-3 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {style.semantic.map((t) => (
                  <tr key={t.name} className="border-b border-site-border last:border-0">
                    <td dir="ltr" className="px-4 py-3 text-right font-mono text-[13px]">
                      {t.name}
                    </td>
                    <td className="px-4 py-3">{t.role}</td>
                    <td className="px-4 py-3">
                      <Chip value={t.light} />
                    </td>
                    <td className="px-4 py-3">
                      <Chip value={t.dark} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

function RoleNames() {
  return (
    <section>
      <SectionTitle id="roles">שמות לפי תפקיד</SectionTitle>
      <p className="mb-4 max-w-3xl">
        הקוד והקומפוננטות משתמשים רק בשמות האלה, ולא בגוונים עצמם. השמות זהים בכל הסגנונות, ובבהיר ובכהה. הערכים של כל סגנון מופיעים בהמשך העמוד.
      </p>
      <div className="overflow-x-auto rounded-lg border border-site-border">
        <table className="w-full border-collapse">
          <thead className="bg-site-subtle">
            <tr>
              <th className="border-b border-site-border px-4 py-3 text-start font-medium">שם</th>
              <th className="border-b border-site-border px-4 py-3 text-start font-medium">תפקיד</th>
              <th className="hidden border-b border-site-border px-4 py-3 text-start font-medium sm:table-cell">באנט</th>
            </tr>
          </thead>
          {roleGroups.map((g) => (
            <tbody key={g.id} id={g.id} className="scroll-mt-24">
              <tr>
                <th colSpan={3} className="border-b border-site-border bg-site-subtle/60 px-4 py-2 text-start text-xs font-medium text-site-muted">
                  {g.title}
                </th>
              </tr>
              {g.tokens.map((t) => (
                <tr key={t.name} className="border-b border-site-border">
                  <td className="px-3 py-3 align-top sm:px-4 sm:whitespace-nowrap">
                    <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-xs whitespace-nowrap sm:text-[13px]">
                      {t.name}
                    </code>
                    {t.isNew && (
                      <span title="לא קיים בשאדסיאן. הוספנו" className="mt-1 inline-block rounded-full bg-site-accent-soft px-2 text-[11px] leading-5 text-site-accent sm:ms-2 sm:mt-0">
                        חדש
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 align-top sm:px-4">
                    {t.role}
                    <span dir="ltr" className="mt-1 block text-right font-mono text-[11px] break-all text-site-muted sm:hidden">
                      {t.ant.join(" · ")}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 align-top sm:table-cell">
                    <span dir="ltr" className="flex flex-wrap justify-end gap-x-3 gap-y-1 font-mono text-xs text-site-muted">
                      {t.ant.map((a) => (
                        <span key={a}>{a}</span>
                      ))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 text-xs text-site-muted">"חדש" – שם שאין בשאדסיאן, והוספנו.</p>
    </section>
  )
}

/** עמוד הצבעים: השמות לפי תפקיד, והצבעים של הסגנונות שנסגרו. בעמוד הדוגמה מקבל נתוני דוגמה */
export function ColorsPage({ styles = finalStyles(), showRoles = true }: { styles?: DsStyle[]; showRoles?: boolean }) {
  const anchors: AnchorItem[] = [
    ...(showRoles
      ? [{ id: "roles", label: "שמות לפי תפקיד" }, ...roleGroups.map((g) => ({ id: g.id, label: g.title, level: 2 as const })), { id: "status-palettes", label: "צבעי סטטוס – פלטות" }, { id: "tag-palettes", label: "צבעי תגיות – פלטות" }]
      : []),
    ...styles.flatMap((s) => [
    { id: `${s.id}-palettes`, label: `${s.name} – פלטות` },
    ...(s.semantic.length ? [{ id: `${s.id}-semantic`, label: `${s.name} – לפי תפקיד` }] : []),
    ]),
  ]
  return (
    <DocLayout anchors={anchors}>
      {showRoles && <RoleNames />}
      {showRoles && (
        <section>
          <SectionTitle id="status-palettes">צבעי סטטוס – פלטות</SectionTitle>
          <p className="mb-4 max-w-3xl">זהים בכל הסגנונות: מדרגה 600 בבהיר, 400 בכהה. מידע מקבל את צבע הקישור של הסגנון.</p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
            {statusPalettes.map((p) => (
              <PaletteColumn key={p.id} palette={p} />
            ))}
          </div>
        </section>
      )}
      {showRoles && (
        <section>
          <SectionTitle id="tag-palettes">צבעי תגיות – פלטות</SectionTitle>
          <p className="mb-4 max-w-3xl">
            זהים בכל הסגנונות, בנוסף לצבעי הסטטוס. בבהיר: רקע 100 וטקסט 700. בכהה: רקע 500 בשקיפות 20% וטקסט 300. התגית האפורה משתמשת בניטרלי של הסגנון.
          </p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
            {tagPalettes.map((p) => (
              <PaletteColumn key={p.id} palette={p} />
            ))}
          </div>
        </section>
      )}
      {styles.map((s) => (
        <StyleColors key={s.id} style={s} />
      ))}
    </DocLayout>
  )
}
