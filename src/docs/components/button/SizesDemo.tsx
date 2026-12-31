import { Button } from "@/components/ui/button"

export default function SizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="lg">גדול, 40</Button>
      <Button>רגיל, 36</Button>
      <Button size="sm">קטן, 32</Button>
      <Button size="xs">קטן מאוד, 24</Button>
    </div>
  )
}
