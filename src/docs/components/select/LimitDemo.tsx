import { useState } from "react"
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

const people = ["נועה לוי", "איתי כהן", "מאיה פרץ", "יונתן גל", "תמר אלון", "עומר שחר"]
const limit = 3

export default function LimitDemo() {
  const anchor = useComboboxAnchor()
  const [selected, setSelected] = useState(people.slice(0, 2))
  const isFull = selected.length >= limit

  return (
    <div className="max-w-xs">
      <Combobox items={people} multiple value={selected} onValueChange={setSelected}>
        <ComboboxChips ref={anchor} counter={`${selected.length}/${limit}`}>
          <ComboboxChipsValue>
            {(person) => <ComboboxChip aria-label={person}>{person}</ComboboxChip>}
          </ComboboxChipsValue>
          <ComboboxChipsInput aria-label="משתתפים, עד שלושה" placeholder={selected.length ? "" : "עד שלושה משתתפים"} />
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>לא נמצאו תוצאות</ComboboxEmpty>
          <ComboboxList>
            {(person: string) => (
              <ComboboxItem key={person} value={person} disabled={isFull && !selected.includes(person)}>
                {person}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
