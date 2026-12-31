import type { ComponentEntry } from "@/content/components"
import type { ComponentDoc } from "@/docs/types"
import { ApiTable } from "@/site/ApiTable"
import { DemoBox } from "@/site/DemoBox"
import { DocLayout, SectionTitle, type AnchorItem } from "@/site/DocLayout"
import { PageTitle } from "@/site/PageTitle"

export function ComponentDocView({ entry, doc }: { entry: Pick<ComponentEntry, "he" | "en" | "shadcn">; doc: ComponentDoc }) {
  const anchors: AnchorItem[] = [
    ...(doc.whenToUse?.length ? [{ id: "when", label: doc.whenLabel ?? "מתי להשתמש" }] : []),
    { id: "examples", label: "דוגמאות" },
    ...doc.demos.map((d) => ({ id: d.id, label: d.title, level: 2 as const })),
    ...(doc.api?.length ? [{ id: "api", label: "מאפיינים" }] : []),
  ]

  return (
    <DocLayout anchors={anchors}>
      <PageTitle he={entry.he} en={entry.en}>
        {doc.intro}
        {entry.shadcn && (
          <p className="mt-2 text-sm">
            בקוד:{" "}
            <code dir="ltr" className="rounded bg-site-code px-1.5 py-0.5 font-mono text-[13px] text-site-fg">
              {entry.shadcn}
            </code>{" "}
            (שאדסיאן)
          </p>
        )}
        {doc.devDoc && (
          <p className="mt-2 text-sm">
            <a href={`https://github.com/Liyanok/design-system-site/blob/main/docs/components/${doc.devDoc}.md`} target="_blank" rel="noreferrer" className="text-site-accent hover:underline">
              הקובץ לפיתוח
            </a>
            : הקוד, המשתנים והשינויים משאדסיאן
          </p>
        )}
      </PageTitle>

      {doc.whenToUse?.length ? (
        <>
          <SectionTitle id="when">{doc.whenLabel ?? "מתי להשתמש"}</SectionTitle>
          <ul className="list-disc space-y-1 ps-6">
            {doc.whenToUse.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </>
      ) : null}

      <SectionTitle id="examples">דוגמאות</SectionTitle>
      <div className="space-y-8">
        {doc.demos.map((d) => (
          <DemoBox key={d.id} demo={d} />
        ))}
      </div>

      {doc.api?.length ? (
        <>
          <SectionTitle id="api">מאפיינים</SectionTitle>
          <ApiTable rows={doc.api} />
        </>
      ) : null}
    </DocLayout>
  )
}
