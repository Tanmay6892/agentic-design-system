// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-769
// source=src/components/ui/dropdown-menu.tsx
// component=DropdownMenuLabel
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.getString('Label')
const inset = instance.getEnum('Inset', { "false": "", "true": " inset" })

export default {
  example: figma.code`<DropdownMenuLabel${inset}>${text}</DropdownMenuLabel>`,
  imports: ['import { DropdownMenuLabel } from "@/components/ui/dropdown-menu"'],
  id: 'dropdown-menu-label',
  metadata: { nestable: true },
}
