// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-549
// source=src/components/ui/accordion.tsx
// component=Accordion
import figma from 'figma'

export default {
  example: figma.code`<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section title</AccordionTrigger>
    <AccordionContent>Section content</AccordionContent>
  </AccordionItem>
</Accordion>`,
  imports: ['import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"'],
  id: 'accordion',
  metadata: { nestable: true },
}
