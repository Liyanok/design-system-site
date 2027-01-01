import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxChipsValue,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  useComboboxAnchor,
} from "@/components/ui/combobox"

const people = ["נועה לוי", "איתי כהן", "מאיה פרץ", "יונתן גל", "תמר אלון", "עומר שחר", "רוני ברק", "דנה מור"]

function People({ overflow }: { overflow?: "count" | "wrap" }) {
  const anchor = useComboboxAnchor()

  return (
    <Combobox items={people} multiple defaultValue={people.slice(0, 5)}>
      <ComboboxChips ref={anchor} overflow={overflow}>
        <ComboboxChipsValue>
          {(person) => <ComboboxChip aria-label={person}>{person}</ComboboxChip>}
        </ComboboxChipsValue>
        <ComboboxChipsInput aria-label="משתתפים" />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>לא נמצאו תוצאות</ComboboxEmpty>
        <ComboboxList>
          {(person: string) => (
            <ComboboxItem key={person} value={person}>
              {person}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export default function MultipleDemo() {
  return (
    <div className="grid max-w-2xl items-start gap-4 text-sm sm:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-medium">שורה אחת, ברירת המחדל</span>
        <People />
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-medium">השדה גדל</span>
        <People overflow="wrap" />
      </div>
    </div>
  )
}
