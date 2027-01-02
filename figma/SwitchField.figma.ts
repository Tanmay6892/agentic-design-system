// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-328
// source=src/components/ui/switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const on = instance.getEnum('Checked', { true: true, false: false })
const state = instance.getEnum('State', { "default": "default", "disabled": "disabled", "loading": "loading" })
const label = instance.getString('Label ' + state + ' ' + on)
const checked = on ? ' defaultChecked' : ''
const attrs = state === 'default' ? '' : ' ' + state

export default {
  example: figma.code`<Field orientation="horizontal">
  <FieldLabel htmlFor="setting">${label}</FieldLabel>
  <Switch id="setting"${checked}${attrs} />
</Field>`,
  imports: ['import { Field, FieldLabel } from "@/components/ui/field"', 'import { Switch } from "@/components/ui/switch"'],
  id: 'switch-field',
  metadata: { nestable: true },
}
