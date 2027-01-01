import { useState } from "react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function InvalidDemo() {
  const [status, setStatus] = useState("")

  return (
    <div className="max-w-xs">
      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger aria-label="סטטוס" aria-invalid={!status} className="w-full">
          <SelectValue placeholder="חסר סטטוס" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="open">בתהליך</SelectItem>
            <SelectItem value="done">בוצע</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
