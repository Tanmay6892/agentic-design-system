// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-616
// source=src/components/ui/hover-card.tsx
// component=HoverCard
import figma from 'figma'
const instance = figma.selectedInstance

const trigger = instance.getString('Trigger text')
const open = instance.getEnum('State', { "closed": "", "open": " open" })

export default {
  example: figma.code`<HoverCard${open}>
  <HoverCardTrigger href="#">${trigger}</HoverCardTrigger>
  <HoverCardContent>Preview content</HoverCardContent>
</HoverCard>`,
  imports: ['import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"'],
  id: 'hover-card',
  metadata: { nestable: true },
}
