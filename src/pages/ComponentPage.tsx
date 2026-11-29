import { useParams } from "react-router"
import { findComponent } from "@/content/components"
import { componentDocs } from "@/docs/components"
import { ComingSoon } from "@/site/ComingSoon"
import { PageTitle } from "@/site/PageTitle"
import { ComponentDocView } from "./ComponentDocView"
import { NotFound } from "./NotFound"

export function ComponentPage() {
  const { id } = useParams()
  const entry = findComponent(id)
  if (!entry) return <NotFound />

  const doc = componentDocs[entry.id]
  if (entry.status !== "final" || !doc) {
    return (
      <>
        <PageTitle he={entry.he} en={entry.en} status="soon" />
        <ComingSoon />
      </>
    )
  }
  return <ComponentDocView entry={entry} doc={doc} />
}
