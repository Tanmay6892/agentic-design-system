// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-120
// source=src/components/ui/combobox.tsx
// component=ComboboxItem
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const state = instance.getEnum('State', { "default": "", "highlighted": "", "disabled": " disabled" })

export default {
  example: figma.code`<ComboboxItem value="${label}"${state}>${label}</ComboboxItem>`,
  imports: ['import { ComboboxItem } from "@/components/ui/combobox"'],
  id: 'combobox-item',
  metadata: { nestable: true },
}
