import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function StatesDemo() {
  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <Select>
        <SelectTrigger isLoading aria-label="פרויקט" className="w-full">
          <SelectValue placeholder="בחירת פרויקט" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="a">פרויקט ראשון</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select disabled defaultValue="open">
        <SelectTrigger aria-label="סטטוס" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="open">בתהליך</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
