// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-460
// source=src/components/ui/input.tsx
// component=Input
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "default", "invalid": "invalid", "disabled": "disabled", "read-only": "read-only", "required": "required", "checking": "checking", "file": "file" })
const key = state === 'required' ? 'Label required' : 'Label ' + state
const label = instance.getString(key)
const required = state === 'required' ? ' required' : ''
const attrs = { default: '', invalid: ' aria-invalid', disabled: ' disabled', 'read-only': ' readOnly', required: ' required', checking: ' aria-busy', file: ' type="file"' }[state]
const help = state === 'invalid' ? '<FieldError>' + instance.getString('Help invalid') + '</FieldError>' : state === 'default' || state === 'checking' ? '<FieldDescription>' + instance.getString('Help ' + state) + '</FieldDescription>' : ''

export default {
  example: figma.code`<Field>
  <FieldLabel htmlFor="field"${required}>${label}</FieldLabel>
  <Input id="field"${attrs} />
  ${help}
</Field>`,
  imports: ['import { Field, FieldLabel, FieldError, FieldDescription } from "@/components/ui/field"', 'import { Input } from "@/components/ui/input"'],
  id: 'input-field',
  metadata: { nestable: true },
}
