// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=30-26
// source=src/components/ui/code-block.tsx
// component=CodeBlockLine
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "default": "default", "highlighted": "highlighted", "added": "added", "removed": "removed" })
const code = instance.getString('Code')

export default {
  example: figma.code`<CodeBlockLine variant="${type}">${code}</CodeBlockLine>`,
  imports: ['import { CodeBlockLine } from "@/components/ui/code-block"'],
  id: 'code-block-line',
  metadata: { nestable: true },
}
