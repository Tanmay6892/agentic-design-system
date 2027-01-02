// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=29-183
// source=src/components/ui/card.tsx
// component=Card
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "loading": "loading", "empty": "empty", "error": "error" })
const busy = state === 'loading' ? ' aria-busy' : ''

export default {
  example: figma.code`<Card${busy}>
  <CardContent>
    {/* ${state} state: use Skeleton, Empty or Alert here */}
  </CardContent>
</Card>`,
  imports: ['import { Card, CardContent } from "@/components/ui/card"'],
  id: 'card-state',
  metadata: { nestable: true },
}
