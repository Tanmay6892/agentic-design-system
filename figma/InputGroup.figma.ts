// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-789
// source=src/components/ui/input-group.tsx
// component=InputGroup
import figma from 'figma'
const instance = figma.selectedInstance

const lead = instance.getBoolean('Show leading icon')
const prefix = instance.getBoolean('Show prefix')
const prefixText = instance.getString('Prefix')
const one = instance.getBoolean('Show action 1')
const two = instance.getBoolean('Show action 2')
const value = instance.getEnum('Value', { "placeholder": "placeholder", "filled": "filled" })
const prop = value === 'filled' ? 'defaultValue' : 'placeholder'
const text = instance.getString(value === 'filled' ? 'Value text' : 'Placeholder')
const state = instance.getEnum('State', { "default": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled", "read-only": " readOnly" })

export default {
  example: figma.code`<InputGroup>
  ${lead ? '<InputGroupAddon><Search /></InputGroupAddon>' : ''}
  ${prefix ? '<InputGroupAddon><InputGroupText>' + prefixText + '</InputGroupText></InputGroupAddon>' : ''}
  <InputGroupInput aria-label="Describe the field" ${prop}="${text}"${state} />
  ${one || two ? '<InputGroupAddon align="inline-end"><InputGroupButton>Action</InputGroupButton></InputGroupAddon>' : ''}
</InputGroup>`,
  imports: ['import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput, InputGroupButton } from "@/components/ui/input-group"', 'import { Search } from "lucide-react"'],
  id: 'input-group',
  metadata: { nestable: true },
}
