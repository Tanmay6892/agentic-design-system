// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-149
// source=src/components/ui/combobox.tsx
// component=ComboboxChip
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')

export default {
  example: figma.code`<ComboboxChip>${label}</ComboboxChip>`,
  imports: ['import { ComboboxChip } from "@/components/ui/combobox"'],
  id: 'combobox-chip',
  metadata: { nestable: true },
}
