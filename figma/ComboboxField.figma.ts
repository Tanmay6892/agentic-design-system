// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-101
// source=src/components/ui/combobox.tsx
// component=ComboboxInput
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getEnum('Value', { "empty": "", "filled": " showClear" })
const state = instance.getEnum('State', { "default": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<ComboboxInput placeholder="Search…"${value}${state} />`,
  imports: ['import { ComboboxInput } from "@/components/ui/combobox"'],
  id: 'combobox-field',
  metadata: { nestable: true },
}
