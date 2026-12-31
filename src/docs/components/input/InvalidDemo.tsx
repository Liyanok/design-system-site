import { useState } from "react"
import { Input } from "@/components/ui/input"

const isTime = (value: string) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(value)

export default function InvalidDemo() {
  const [name, setName] = useState("")
  const [time, setTime] = useState("25:00")
  const isTimeInvalid = !isTime(time)

  return (
    <div className="grid max-w-2xl items-start gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        שם המשימה
        <Input aria-invalid={!name} placeholder="חסר שם משימה" value={name} onChange={(e) => setName(e.target.value)} className="font-normal" />
      </label>
      <div className="flex flex-col gap-1.5 text-sm">
        <label htmlFor="end-hour" className="font-medium">
          שעת סיום
        </label>
        <Input id="end-hour" aria-invalid={isTimeInvalid} aria-describedby={isTimeInvalid ? "end-hour-error" : undefined} value={time} onChange={(e) => setTime(e.target.value)} />
        {isTimeInvalid && (
          <p id="end-hour-error" className="text-destructive">
            השעה לא תקינה
          </p>
        )}
      </div>
    </div>
  )
}
