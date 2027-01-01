import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const sizes = [
  { size: "lg", label: "גדול, 40" },
  { size: "default", label: "רגיל, 36" },
  { size: "sm", label: "קטן, 32" },
  { size: "xs", label: "קטן מאוד, 24" },
] as const

export default function SizesDemo() {
  return (
    <div className="flex max-w-md flex-col gap-3">
      {sizes.map(({ size, label }) => (
        <div key={size} className="flex gap-2">
          <Select>
            <SelectTrigger size={size} aria-label={label} className="w-full">
              <SelectValue placeholder={label} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="open">פתוח</SelectItem>
                <SelectItem value="done">בוצע</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button size={size}>סינון</Button>
        </div>
      ))}
    </div>
  )
}
