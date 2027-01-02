// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-782
// source=src/components/ui/select.tsx
// component=SelectContent
import figma from 'figma'

export default {
  example: figma.code`<SelectContent>
  <SelectItem value="a">First option</SelectItem>
  <SelectItem value="b">Second option</SelectItem>
</SelectContent>`,
  imports: ['import { SelectContent, SelectItem } from "@/components/ui/select"'],
  id: 'select-content',
  metadata: { nestable: true },
}
