// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-602
// source=src/components/ui/hover-card.tsx
// component=HoverCardContent
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')

export default {
  example: figma.code`<HoverCardContent>
  <p className="type-label">${title}</p>
  <p>${description}</p>
</HoverCardContent>`,
  imports: ['import { HoverCardContent } from "@/components/ui/hover-card"'],
  id: 'hover-card-content',
  metadata: { nestable: true },
}
