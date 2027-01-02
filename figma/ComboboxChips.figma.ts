// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=31-208
// source=src/components/ui/combobox.tsx
// component=ComboboxChips
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "default": "", "focus": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<ComboboxChips>
  <ComboboxChip>Selected value</ComboboxChip>
  <ComboboxChipsInput aria-label="Add a value"${state} />
</ComboboxChips>`,
  imports: ['import { ComboboxChips, ComboboxChip, ComboboxChipsInput } from "@/components/ui/combobox"'],
  id: 'combobox-chips',
  metadata: { nestable: true },
}
