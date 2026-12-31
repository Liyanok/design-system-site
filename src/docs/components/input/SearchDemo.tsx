import { useRef, useState } from "react"
import { IconSearch, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export default function SearchDemo() {
  const [query, setQuery] = useState("יומן")
  const inputRef = useRef<HTMLInputElement>(null)

  const clear = () => {
    setQuery("")
    inputRef.current?.focus()
  }

  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <IconSearch />
      </InputGroupAddon>
      <InputGroupInput ref={inputRef} placeholder="חיפוש משימה" aria-label="חיפוש משימה" value={query} onChange={(e) => setQuery(e.target.value)} />
      {query && (
        <InputGroupAddon align="inline-end">
          <Button variant="ghost-muted" size="icon-xs" aria-label="ניקוי" onClick={clear}>
            <IconX />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}
