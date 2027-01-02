// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-548
// source=src/components/ui/accordion.tsx
// component=AccordionItem
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const content = instance.getString('Content')
const d = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "disabled": " disabled" })

export default {
  example: figma.code`<AccordionItem value="item-1">
  <AccordionTrigger${d}>${title}</AccordionTrigger>
  <AccordionContent>${content}</AccordionContent>
</AccordionItem>`,
  imports: ['import { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"'],
  id: 'accordion-item',
  metadata: { nestable: true },
}
