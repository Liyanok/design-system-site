import { IconDotsVertical, IconPencil, IconPlus, IconSearch } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function IconOnlyDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="icon-lg" aria-label="הוספה">
        <IconPlus />
      </Button>
      <Button size="icon" variant="outline" aria-label="חיפוש">
        <IconSearch />
      </Button>
      <Button size="icon-sm" variant="ghost-muted" aria-label="עריכה">
        <IconPencil />
      </Button>
      <Button size="icon-xs" variant="ghost-muted" aria-label="פעולות נוספות">
        <IconDotsVertical />
      </Button>
    </div>
  )
}
