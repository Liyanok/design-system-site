import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const statuses = ["טרם החל", "בתהליך", "בוצע", "בוטל"]

export default function BasicDemo() {
  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      {[undefined, "בתהליך"].map((value) => (
        <Select key={value ?? "empty"} defaultValue={value}>
          <SelectTrigger aria-label="סטטוס" className="w-full">
            <SelectValue placeholder="בחירת סטטוס" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ))}
    </div>
  )
}
