import { useState } from "react"
import { InputGroup, InputGroupAddon, InputGroupTextarea } from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"

const MAX = 200

export default function TextareaDemo() {
  const [note, setNote] = useState("לעדכן לפני סוף היום")

  return (
    <div className="grid max-w-2xl items-start gap-4 sm:grid-cols-2">
      <Textarea aria-label="הערות" placeholder="הערות" />
      <InputGroup>
        <InputGroupTextarea aria-label="הערות עם מונה" maxLength={MAX} value={note} onChange={(e) => setNote(e.target.value)} />
        <InputGroupAddon align="block-end">
          {note.length}/{MAX}
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
