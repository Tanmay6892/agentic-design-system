// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-612
// source=src/components/ui/textarea.tsx
// component=Textarea
import figma from 'figma'
const instance = figma.selectedInstance

const filled = instance.getEnum('Value', { placeholder: false, filled: true })
const state = instance.getEnum('State', { default: '', hover: '', focus: '', invalid: 'aria-invalid', disabled: 'disabled', 'read-only': 'readOnly' })
const text = instance.getString(filled ? 'Value text' : 'Placeholder')

export default {
  example: figma.code`<Textarea ${filled ? 'defaultValue' : 'placeholder'}={${JSON.stringify(text)}}${state ? ' ' + state : ''} />`,
  imports: ['import { Textarea } from "@/components/ui/textarea"'],
  id: 'textarea',
  metadata: { nestable: true },
}
