export interface ApiRow {
  name: string
  description: string
  type: string
  default?: string
}

export function ApiTable({ rows }: { rows: ApiRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-site-border">
      <table className="w-full min-w-[720px] border-collapse text-start">
        <thead className="bg-site-subtle">
          <tr>
            {["מאפיין", "תיאור", "סוג", "ברירת מחדל"].map((h) => (
              <th key={h} className="border-b border-site-border px-4 py-3 text-start font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-site-border last:border-0">
              <td dir="ltr" className="px-4 py-3 text-right font-mono text-[13px]">
                {r.name}
              </td>
              <td className="min-w-48 px-4 py-3">{r.description}</td>
              <td dir="ltr" className="px-4 py-3 text-right font-mono text-[13px] text-site-accent">
                {r.type}
              </td>
              <td dir="ltr" className="px-4 py-3 text-right font-mono text-[13px]">
                {r.default ?? "–"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
