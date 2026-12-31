import { useState } from "react"
import { IconDeviceFloppy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function StatesDemo() {
  const [isSaving, setIsSaving] = useState(false)

  const save = () => {
    setIsSaving(true)
    setTimeout(() => setIsSaving(false), 2000)
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button isLoading={isSaving} onClick={save}>
        <IconDeviceFloppy data-icon="inline-start" />
        שמירה
      </Button>
      <Button isLoading>בטעינה</Button>
      <Button variant="outline" isLoading>
        בטעינה
      </Button>
      <Button disabled>מושבת</Button>
      <Button variant="outline" disabled>
        מושבת
      </Button>
    </div>
  )
}
