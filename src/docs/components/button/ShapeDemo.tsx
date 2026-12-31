import { IconPlus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function ShapeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button shape="round">
        <IconPlus data-icon="inline-start" />
        הוספה
      </Button>
      <Button shape="round" variant="outline">
        ביטול
      </Button>
      <Button shape="round" size="icon" variant="outline" aria-label="הוספה">
        <IconPlus />
      </Button>
    </div>
  )
}
