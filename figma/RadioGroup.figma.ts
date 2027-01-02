// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-163
// source=src/components/ui/radio-group.tsx
// component=RadioGroup
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<RadioGroup aria-label="Describe the choice"${state}>
  <RadioGroupItem value="a" aria-label="First option" />
  <RadioGroupItem value="b" aria-label="Second option" />
</RadioGroup>`,
  imports: ['import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"'],
  id: 'radio-group',
  metadata: { nestable: true },
}
