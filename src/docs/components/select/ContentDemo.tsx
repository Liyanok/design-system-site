import { IconFlag } from "@tabler/icons-react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"

const categories = [
  { value: "meeting", label: "פגישה", color: "bg-tag-blue-foreground" },
  { value: "training", label: "הדרכה", color: "bg-tag-amber-foreground" },
  { value: "summary", label: "סיכום", color: "bg-tag-green-foreground" },
]

export default function ContentDemo() {
  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <Select defaultValue="meeting">
        <SelectTrigger aria-label="קטגוריה" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {categories.map(({ value, label, color }) => (
              <SelectItem key={value} value={value}>
                <span aria-hidden className={`size-3 shrink-0 rounded-[3px] ${color}`} />
                {label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select defaultValue="high">
        <SelectTrigger aria-label="עדיפות" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>דחוף</SelectLabel>
            <SelectItem value="high">
              <IconFlag />
              גבוהה
            </SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>רגיל</SelectLabel>
            <SelectItem value="medium">בינונית</SelectItem>
            <SelectItem value="low">נמוכה</SelectItem>
            <SelectItem value="none" disabled>
              ללא עדיפות
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
