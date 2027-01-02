// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-654
// source=src/components/ui/context-menu.tsx
// component=ContextMenuLabel
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.getString('Label')
const inset = instance.getEnum('Inset', { "false": "", "true": " inset" })

export default {
  example: figma.code`<ContextMenuLabel${inset}>${text}</ContextMenuLabel>`,
  imports: ['import { ContextMenuLabel } from "@/components/ui/context-menu"'],
  id: 'context-menu-label',
  metadata: { nestable: true },
}
