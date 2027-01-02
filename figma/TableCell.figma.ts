// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-378
// source=src/components/ui/table.tsx
// component=TableCell
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "head": "head", "cell": "cell", "footer": "footer", "badge": "badge" })
const align = instance.getEnum('Align', { "left": "left", "right": "right" })
const text = instance.getString(type === 'head' ? 'Head text' : type === 'footer' ? 'Footer text' : 'Text')
const cls = align === 'right' ? ' className="text-right"' : ''
const snippet = type === 'head' ? figma.code`<TableHead${cls}>${text}</TableHead>` : type === 'badge' ? figma.code`<TableCell${cls}><Badge variant="outline">${text}</Badge></TableCell>` : figma.code`<TableCell${cls}>${text}</TableCell>`

export default {
  example: figma.code`${snippet}`,
  imports: ['import { TableHead, TableCell } from "@/components/ui/table"', 'import { Badge } from "@/components/ui/badge"'],
  id: 'table-cell',
  metadata: { nestable: true },
}
