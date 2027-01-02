// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-394
// source=src/components/ui/native-select.tsx
// component=NativeSelect
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "sm": "sm", "default": "default", "lg": "lg" })
const value = instance.getString('Value')
const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<NativeSelect size="${size}" aria-label="Describe the choice"${state}>
  <NativeSelectOption>${value}</NativeSelectOption>
</NativeSelect>`,
  imports: ['import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"'],
  id: 'native-select',
  metadata: { nestable: true },
}
