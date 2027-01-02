// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-35
// source=src/components/ui/progress.tsx
// component=Progress
import figma from 'figma'
const instance = figma.selectedInstance

const v = instance.getEnum('Value', { "0": "0", "50": "50", "100": "100", "unknown": "unknown" })
const label = instance.getString('Label ' + v)
const amount = instance.getString('Amount ' + v)
const bar = v === 'unknown' ? '' : ' value={' + v + '}'

export default {
  example: figma.code`<div>
  <span>${label}</span> <span>${amount}</span>
  <Progress${bar} aria-label="${label}" />
</div>`,
  imports: ['import { Progress } from "@/components/ui/progress"'],
  id: 'progress-row',
  metadata: { nestable: true },
}
