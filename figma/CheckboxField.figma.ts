// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=29-236
// source=src/components/ui/checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "default", "disabled": "disabled", "invalid": "invalid" })
const label = instance.getString(state === 'default' ? 'Label' : 'Label ' + state)
const attrs = state === 'disabled' ? ' disabled' : state === 'invalid' ? ' aria-invalid' : ''
const error = state === 'invalid' ? '<FieldError>' + instance.getString('Error') + '</FieldError>' : ''

export default {
  example: figma.code`<Field orientation="horizontal">
  <Checkbox id="choice"${attrs} />
  <FieldLabel htmlFor="choice">${label}</FieldLabel>
</Field>
${error}`,
  imports: ['import { Field, FieldLabel, FieldError } from "@/components/ui/field"', 'import { Checkbox } from "@/components/ui/checkbox"'],
  id: 'checkbox-field',
  metadata: { nestable: true },
}
