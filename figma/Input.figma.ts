// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-415
// source=src/components/ui/input.tsx
// component=Input
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "sm": "sm", "default": "default", "lg": "lg" })
const value = instance.getEnum('Value', { "placeholder": "placeholder", "filled": "filled" })
const prop = value === 'filled' ? 'defaultValue' : 'placeholder'
const text = instance.getString(value === 'filled' ? 'Value text' : 'Placeholder')
const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled", "read-only": " readOnly" })

export default {
  example: figma.code`<Input size="${size}" ${prop}="${text}"${state} />`,
  imports: ['import { Input } from "@/components/ui/input"'],
  id: 'input',
  metadata: { nestable: true },
}
