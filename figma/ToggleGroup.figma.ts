// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-811
// source=src/components/ui/toggle-group.tsx
// component=ToggleGroup
import figma from 'figma'
const instance = figma.selectedInstance

const orientation = instance.getEnum('Orientation', { "horizontal": "horizontal", "vertical": "vertical" })
const joined = instance.getEnum('Joined', { "true": " joined", "false": "" })

export default {
  example: figma.code`<ToggleGroup type="single" orientation="${orientation}"${joined} aria-label="Describe the group">
  <ToggleGroupItem value="a">First</ToggleGroupItem>
  <ToggleGroupItem value="b">Second</ToggleGroupItem>
</ToggleGroup>`,
  imports: ['import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"'],
  id: 'toggle-group',
  metadata: { nestable: true },
}
