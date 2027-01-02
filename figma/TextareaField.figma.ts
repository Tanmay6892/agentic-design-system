// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-631
// source=src/components/ui/textarea.tsx
// component=Textarea
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "default", "invalid": "invalid", "read-only": "read-only", "disabled": "disabled" })
const label = instance.getString('Label ' + state)
const attrs = { default: '', invalid: ' aria-invalid', 'read-only': ' readOnly', disabled: ' disabled' }[state]

export default {
  example: figma.code`<Field>
  <FieldLabel htmlFor="notes">${label}</FieldLabel>
  <Textarea id="notes"${attrs} />
</Field>`,
  imports: ['import { Field, FieldLabel } from "@/components/ui/field"', 'import { Textarea } from "@/components/ui/textarea"'],
  id: 'textarea-field',
  metadata: { nestable: true },
}
