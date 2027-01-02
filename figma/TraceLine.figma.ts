// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-849
// source=src/components/ui/trace.tsx
// component=TraceLine
import figma from 'figma'
const instance = figma.selectedInstance

const status = instance.getEnum('Status', { "default": "default", "running": "running", "error": "error", "pending": "pending" })
const attr = status === 'default' ? '' : ' status="' + status + '"'
const title = instance.getString('Title ' + status)
const note = instance.getBoolean('Show note ' + status) ? '<TraceDescription>' + instance.getString('Note ' + status) + '</TraceDescription>' : ''
const showIcon = instance.getBoolean('Show icon')
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<TraceLine${attr}>
  ${showIcon ? figma.code`<TraceIcon>${glyph}</TraceIcon>` : ''}
  <TraceTitle>${title}</TraceTitle>
  ${note}
</TraceLine>`,
  imports: ['import { TraceLine, TraceIcon, TraceTitle, TraceDescription } from "@/components/ui/trace"'],
  id: 'trace-line',
  metadata: { nestable: true },
}
