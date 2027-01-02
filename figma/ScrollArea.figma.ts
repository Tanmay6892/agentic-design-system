// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-629
// source=src/components/ui/scroll-area.tsx
// component=ScrollArea
import figma from 'figma'
const instance = figma.selectedInstance

const orientation = instance.getEnum('Orientation', { "vertical": "vertical", "horizontal": "horizontal" })

export default {
  example: figma.code`<ScrollArea label="Describe the content" orientation="${orientation}">
  {children}
</ScrollArea>`,
  imports: ['import { ScrollArea } from "@/components/ui/scroll-area"'],
  id: 'scroll-area',
  metadata: { nestable: true },
}
