// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-756
// source=src/components/ui/select.tsx
// component=SelectTrigger
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "sm": "sm", "default": "default", "lg": "lg" })
const value = instance.getEnum('Value', { "placeholder": "placeholder", "filled": "filled" })
const placeholder = instance.getString(value === 'filled' ? 'Value text' : 'Placeholder')
const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<SelectTrigger size="${size}" aria-label="Describe the choice"${state}>
  <SelectValue placeholder="${placeholder}" />
</SelectTrigger>`,
  imports: ['import { SelectTrigger, SelectValue } from "@/components/ui/select"'],
  id: 'select-trigger',
  metadata: { nestable: true },
}
