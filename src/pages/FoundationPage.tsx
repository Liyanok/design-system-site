import { useParams } from "react-router"
import { findFoundation } from "@/content/foundations"
import { foundationPages } from "@/docs/foundations"
import { ComingSoon } from "@/site/ComingSoon"
import { PageTitle } from "@/site/PageTitle"
import { NotFound } from "./NotFound"

export function FoundationPage() {
  const { id } = useParams()
  const entry = findFoundation(id)
  if (!entry) return <NotFound />

  const Page = foundationPages[entry.id]
  const ready = entry.status === "final" && Page
  return (
    <>
      <PageTitle he={entry.he} en={entry.en} status={ready ? undefined : "soon"} />
      {ready ? <Page /> : <ComingSoon />}
    </>
  )
}
