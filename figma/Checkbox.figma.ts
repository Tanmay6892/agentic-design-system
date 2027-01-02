// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=29-222
// source=src/components/ui/checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('Checked', { "unchecked": "", "checked": " defaultChecked", "indeterminate": " checked=\"indeterminate\"" })
const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "disabled": " disabled", "invalid": " aria-invalid" })

export default {
  example: figma.code`<Checkbox aria-label="Describe the choice"${checked}${state} />`,
  imports: ['import { Checkbox } from "@/components/ui/checkbox"'],
  id: 'checkbox',
  metadata: { nestable: true },
}
