// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-216
// source=src/components/ui/skeleton.tsx
// component=Skeleton
import figma from 'figma'
const instance = figma.selectedInstance

const shape = instance.getEnum('Shape', { "line": "h-4 w-full", "circle": "size-10 rounded-full" })

export default {
  example: figma.code`<Skeleton className="${shape}" />`,
  imports: ['import { Skeleton } from "@/components/ui/skeleton"'],
  id: 'skeleton',
  metadata: { nestable: true },
}
