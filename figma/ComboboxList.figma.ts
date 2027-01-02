// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-148
// source=src/components/ui/combobox.tsx
// component=ComboboxContent
import figma from 'figma'
const instance = figma.selectedInstance

const content = instance.getEnum('Content', { "items": "items", "empty": "empty" })

export default {
  example: figma.code`<ComboboxContent>
  ${content === 'empty' ? '<ComboboxEmpty>No results</ComboboxEmpty>' : ''}
  <ComboboxList>{(item) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
</ComboboxContent>`,
  imports: ['import { ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem } from "@/components/ui/combobox"'],
  id: 'combobox-list',
  metadata: { nestable: true },
}
