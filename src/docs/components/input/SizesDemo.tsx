import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SizesDemo() {
  return (
    <div className="flex max-w-md flex-col gap-3">
      <div className="flex gap-2">
        <Input size="lg" placeholder="גדול, 40" aria-label="שדה גדול" />
        <Button size="lg">הוספה</Button>
      </div>
      <div className="flex gap-2">
        <Input placeholder="רגיל, 36" aria-label="שדה רגיל" />
        <Button>הוספה</Button>
      </div>
      <div className="flex gap-2">
        <Input size="sm" placeholder="קטן, 32" aria-label="שדה קטן" />
        <Button size="sm">הוספה</Button>
      </div>
      <div className="flex gap-2">
        <Input size="xs" placeholder="קטן מאוד, 24" aria-label="שדה קטן מאוד" />
        <Button size="xs">הוספה</Button>
      </div>
    </div>
  )
}
