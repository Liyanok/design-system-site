import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const people = ["נועה לוי", "איתי כהן", "מאיה פרץ", "יונתן גל", "תמר אלון", "עומר שחר", "רוני ברק", "דנה מור"]

export default function SearchDemo() {
  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      {[null, "נועה לוי"].map((value) => (
        <Combobox key={value ?? "empty"} items={people} defaultValue={value}>
          <ComboboxInput placeholder="בחירת אחראי" aria-label="אחראי" showClear />
          <ComboboxContent>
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
      ))}
    </div>
  )
}
