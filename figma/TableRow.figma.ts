// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-429
// source=src/components/ui/table.tsx
// component=TableRow
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "header": "header", "default": "default", "hover": "hover", "selected": "selected", "footer": "footer" })
const cell = type === 'header' ? 'TableHead' : 'TableCell'
const selected = type === 'selected' ? ' data-state="selected"' : ''

export default {
  example: figma.code`<TableRow${selected}>
  <${cell}>Value</${cell}>
</TableRow>`,
  imports: ['import { TableRow } from "@/components/ui/table"'],
  id: 'table-row',
  metadata: { nestable: true },
}
