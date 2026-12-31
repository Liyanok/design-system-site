import { Button } from "@/components/ui/button"

export default function LinkDemo() {
  return (
    <Button asChild variant="outline">
      <a href="https://ui.shadcn.com/docs/components/button" target="_blank" rel="noreferrer">
        התיעוד של שאדסיאן
      </a>
    </Button>
  )
}
