// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-884
// source=src/components/ui/trace.tsx
// component=TraceCollapsibleTrigger
import figma from 'figma'
const instance = figma.selectedInstance

const error = instance.getEnum('Status', { "default": "", "error": " status=\"error\"" })
instance.getEnum('Expanded', { true: true, false: false })

export default {
  example: figma.code`<TraceCollapsibleTrigger>
  <TraceLine${error}><TraceTitle>Step details</TraceTitle></TraceLine>
</TraceCollapsibleTrigger>`,
  imports: ['import { TraceCollapsibleTrigger, TraceLine, TraceTitle } from "@/components/ui/trace"'],
  id: 'trace-trigger',
  metadata: { nestable: true },
}
