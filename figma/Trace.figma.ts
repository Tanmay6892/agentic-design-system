// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-969
// source=src/components/ui/trace.tsx
// component=Trace
import figma from 'figma'
const instance = figma.selectedInstance

const example = instance.getEnum('Example', { "statuses": "statuses", "expandable": "expandable", "sources": "sources" })
const body = example === 'expandable' ? '<TraceCollapsible><TraceCollapsibleTrigger><TraceLine><TraceTitle>Step</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent>Details</TraceCollapsibleContent></TraceCollapsible>' : '<TraceLine><TraceTitle>' + (example === 'sources' ? 'Source read' : 'Step') + '</TraceTitle></TraceLine>'

export default {
  example: figma.code`<Trace>
  ${body}
</Trace>`,
  imports: ['import { Trace, TraceCollapsible, TraceCollapsibleTrigger, TraceLine, TraceTitle, TraceCollapsibleContent } from "@/components/ui/trace"'],
  id: 'trace',
  metadata: { nestable: true },
}
