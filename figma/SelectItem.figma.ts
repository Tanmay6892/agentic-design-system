// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-781
// source=src/components/ui/select.tsx
// component=SelectItem
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const state = instance.getEnum('State', { "default": "", "highlighted": "", "disabled": " disabled" })

export default {
  example: figma.code`<SelectItem value="${label}"${state}>${label}</SelectItem>`,
  imports: ['import { SelectItem } from "@/components/ui/select"'],
  id: 'select-item',
  metadata: { nestable: true },
}
