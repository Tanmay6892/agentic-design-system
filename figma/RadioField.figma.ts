// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-96
// source=src/components/ui/radio-group.tsx
// component=RadioGroupItem
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const showDescription = instance.getBoolean('Show description')
const description = instance.getString('Description')
const attrs = instance.getEnum('State', { "default": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<Field orientation="horizontal">
  <RadioGroupItem value="option" id="option"${attrs} />
  <FieldLabel htmlFor="option">${label}</FieldLabel>
  ${showDescription ? '<FieldDescription>' + description + '</FieldDescription>' : ''}
</Field>`,
  imports: ['import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"', 'import { RadioGroupItem } from "@/components/ui/radio-group"'],
  id: 'radio-field',
  metadata: { nestable: true },
}
