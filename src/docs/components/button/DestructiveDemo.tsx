import { IconTrash } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function DestructiveDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="destructive-solid">מחיקה</Button>
      <Button variant="destructive">
        <IconTrash data-icon="inline-start" />
        מחיקה
      </Button>
      <Button variant="destructive-ghost">
        <IconTrash data-icon="inline-start" />
        מחיקה
      </Button>
    </div>
  )
}
