import { Input } from "@/components/ui/input"

export default function BasicDemo() {
  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        שם המשימה
        <Input placeholder="שם המשימה" className="font-normal" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        אחראי
        <Input defaultValue="נועה לוי" className="font-normal" />
      </label>
    </div>
  )
}
