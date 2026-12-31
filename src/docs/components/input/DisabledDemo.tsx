import { IconSearch } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"

export default function DisabledDemo() {
  return (
    <div className="grid max-w-3xl items-start gap-4 sm:grid-cols-3">
      <Input disabled aria-label="שם המשימה" defaultValue="עדכון יומן" />
      <InputGroup>
        <InputGroupAddon>
          <IconSearch />
        </InputGroupAddon>
        <InputGroupInput disabled aria-label="חיפוש משימה" placeholder="חיפוש משימה" />
      </InputGroup>
      <Textarea disabled aria-label="הערות" defaultValue="לעדכן לפני סוף היום" />
    </div>
  )
}
