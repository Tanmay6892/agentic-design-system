// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-121
// source=src/components/ui/combobox.tsx
// component=ComboboxLabel
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')

export default {
  example: figma.code`<ComboboxLabel>${label}</ComboboxLabel>`,
  imports: ['import { ComboboxLabel } from "@/components/ui/combobox"'],
  id: 'combobox-label',
  metadata: { nestable: true },
}
