import { IconChevronDown, IconDownload, IconPlus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function IconsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <IconPlus data-icon="inline-start" />
        הוספה
      </Button>
      <Button variant="outline">
        <IconDownload data-icon="inline-start" />
        הורדה
      </Button>
      <Button variant="outline">
        פעולות
        <IconChevronDown data-icon="inline-end" />
      </Button>
    </div>
  )
}
