// דוגמה בלבד: איך מציגים כמה מצבים זה לצד זה
export default function StatesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm text-primary-foreground">רגיל</span>
      <span className="inline-flex h-9 items-center rounded-md bg-primary/90 px-4 text-sm text-primary-foreground ring-3 ring-ring/50">פוקוס</span>
      <span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm text-primary-foreground opacity-50">מושבת</span>
      <span className="inline-flex h-9 items-center rounded-md bg-destructive px-4 text-sm text-white">הרסני</span>
    </div>
  )
}
