// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-10
// source=src/components/ui/progress.tsx
// component=Progress
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getEnum('Value', { "0": " value={0}", "50": " value={50}", "100": " value={100}", "unknown": "" })

export default {
  example: figma.code`<Progress${value} aria-label="Describe the task" />`,
  imports: ['import { Progress } from "@/components/ui/progress"'],
  id: 'progress',
  metadata: { nestable: true },
}
