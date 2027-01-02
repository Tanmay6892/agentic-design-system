// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-828
// source=src/components/ui/select.tsx
// component=Select
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "empty": "empty", "filled": "filled", "invalid": "invalid", "disabled": "disabled" })
const label = instance.getString('Label ' + state)
const disabled = state === 'disabled' ? ' disabled' : ''
const invalid = state === 'invalid' ? ' aria-invalid' : ''

export default {
  example: figma.code`<Field>
  <FieldLabel htmlFor="select">${label}</FieldLabel>
  <Select${disabled}>
    <SelectTrigger id="select"${invalid}><SelectValue placeholder="Select an option" /></SelectTrigger>
    <SelectContent><SelectItem value="a">First option</SelectItem></SelectContent>
  </Select>
</Field>`,
  imports: ['import { Field, FieldLabel } from "@/components/ui/field"', 'import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"'],
  id: 'select-field',
  metadata: { nestable: true },
}
