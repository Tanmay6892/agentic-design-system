// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-217
// source=src/components/ui/skeleton.tsx
// component=Skeleton
import figma from 'figma'

export default {
  example: figma.code`<div aria-busy="true">
  <Skeleton className="size-10 rounded-full" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-2/3" />
</div>`,
  imports: ['import { Skeleton } from "@/components/ui/skeleton"'],
  id: 'skeleton-record',
  metadata: { nestable: true },
}
