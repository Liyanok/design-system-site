import { Button } from "@/components/ui/button"

export default function TypesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>ראשי</Button>
      <Button variant="outline">עם מסגרת</Button>
      <Button variant="outline-primary">מסגרת בצבע הראשי</Button>
      <Button variant="secondary">מילוי אפור</Button>
      <Button variant="ghost">טקסט</Button>
      <Button variant="ghost-muted">טקסט אפור</Button>
      <Button variant="dashed">מקווקו</Button>
      <Button variant="link">קישור</Button>
    </div>
  )
}
