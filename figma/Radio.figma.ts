// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-56
// source=src/components/ui/radio-group.tsx
// component=RadioGroupItem
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<RadioGroupItem value="option" aria-label="Describe the option"${state} />`,
  imports: ['import { RadioGroupItem } from "@/components/ui/radio-group"'],
  id: 'radio',
  metadata: { nestable: true },
}
