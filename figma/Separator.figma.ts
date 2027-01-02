// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-38
// source=src/components/ui/separator.tsx
// component=Separator
import figma from 'figma'
const instance = figma.selectedInstance

const orientation = instance.getEnum('Orientation', { "horizontal": "horizontal", "vertical": "vertical" })

export default {
  example: figma.code`<Separator orientation="${orientation}" />`,
  imports: ['import { Separator } from "@/components/ui/separator"'],
  id: 'separator',
  metadata: { nestable: true },
}
