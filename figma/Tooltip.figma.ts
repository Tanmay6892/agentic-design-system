// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-828
// source=src/components/ui/tooltip.tsx
// component=Tooltip
import figma from 'figma'
const instance = figma.selectedInstance

const side = instance.getEnum('Side', { "top": "top", "bottom": "bottom", "left": "left", "right": "right" })
const text = instance.getString('Text')

export default {
  example: figma.code`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button variant="outline">Trigger</Button></TooltipTrigger>
    <TooltipContent side="${side}">${text}</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
  imports: ['import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"', 'import { Button } from "@/components/ui/button"'],
  id: 'tooltip',
  metadata: { nestable: true },
}
