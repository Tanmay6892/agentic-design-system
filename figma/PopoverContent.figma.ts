// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-726
// source=src/components/ui/popover.tsx
// component=PopoverContent
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')

export default {
  example: figma.code`<PopoverContent>
  <PopoverHeader>
    <PopoverTitle>${title}</PopoverTitle>
    <PopoverDescription>${description}</PopoverDescription>
  </PopoverHeader>
</PopoverContent>`,
  imports: ['import { PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription } from "@/components/ui/popover"'],
  id: 'popover-content',
  metadata: { nestable: true },
}
