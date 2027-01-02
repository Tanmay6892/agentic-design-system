// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-808
// source=src/components/ui/input-group.tsx
// component=InputGroup
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getEnum('Value', { "placeholder": "placeholder", "filled": "filled" })
const prop = value === 'filled' ? 'defaultValue' : 'placeholder'
const text = instance.getString(value === 'filled' ? 'Value text' : 'Placeholder')

export default {
  example: figma.code`<InputGroup>
  <InputGroupTextarea aria-label="Prompt" ${prop}="${text}" />
  <InputGroupAddon align="block-end">
    <InputGroupButton variant="default">Send</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
  imports: ['import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupButton } from "@/components/ui/input-group"'],
  id: 'input-group-prompt',
  metadata: { nestable: true },
}
