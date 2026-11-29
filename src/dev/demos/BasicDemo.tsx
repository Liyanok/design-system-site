// דוגמה בלבד. כאן תופיע הקומפוננטה האמיתית, למשל: import { Button } from "@/components/ui/button"
export default function BasicDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm text-primary-foreground">ראשי</span>
      <span className="inline-flex h-9 items-center rounded-md border border-input bg-background px-4 text-sm">משני</span>
      <span className="inline-flex h-9 items-center rounded-md px-4 text-sm text-muted-foreground">טקסט</span>
    </div>
  )
}
