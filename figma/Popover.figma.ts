// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-749
// source=src/components/ui/popover.tsx
// component=Popover
import figma from 'figma'
const instance = figma.selectedInstance

const open = instance.getEnum('State', { "closed": "", "open": " open" })

export default {
  example: figma.code`<Popover${open}>
  <PopoverTrigger asChild><Button variant="outline">Open</Button></PopoverTrigger>
  <PopoverContent>Panel content</PopoverContent>
</Popover>`,
  imports: ['import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"', 'import { Button } from "@/components/ui/button"'],
  id: 'popover',
  metadata: { nestable: true },
}
