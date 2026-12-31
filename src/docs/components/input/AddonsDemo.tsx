import { useState } from "react"
import { IconClock } from "@tabler/icons-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const MAX = 40

export default function AddonsDemo() {
  const [title, setTitle] = useState("עדכון יומן")

  return (
    <div className="grid max-w-3xl gap-4 sm:grid-cols-3">
      <InputGroup>
        <InputGroupInput aria-label="כותרת" maxLength={MAX} value={title} onChange={(e) => setTitle(e.target.value)} />
        <InputGroupAddon align="inline-end">
          {title.length}/{MAX}
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="מספר חזרות" inputMode="numeric" defaultValue="12" />
        <InputGroupAddon align="inline-end">פעמים</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <IconClock />
        </InputGroupAddon>
        <InputGroupInput aria-label="שעת התחלה" defaultValue="08:30" />
      </InputGroup>
    </div>
  )
}
