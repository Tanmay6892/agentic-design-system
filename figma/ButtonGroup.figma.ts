// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-708
// source=src/components/ui/button-group.tsx
// component=ButtonGroup
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "outline": "outline", "split": "split", "with-text": "with-text", "vertical": "vertical" })
const orientation = type === 'vertical' ? 'vertical' : 'horizontal'
const text = instance.getString('Group text')

export default {
  example: figma.code`<ButtonGroup orientation="${orientation}" aria-label="Describe the group">
  ${type === 'with-text' ? '<ButtonGroupText>' + text + '</ButtonGroupText>' : ''}
  <Button variant="outline">First action</Button>
  ${type === 'split' ? '<ButtonGroupSeparator />' : ''}
  <Button variant="outline">Second action</Button>
</ButtonGroup>`,
  imports: ['import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from "@/components/ui/button-group"', 'import { Button } from "@/components/ui/button"'],
  id: 'buttongroup',
  metadata: { nestable: true },
}
