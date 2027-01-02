// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-299
// source=src/components/ui/switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('Checked', { true: true, false: false })
const state = instance.getEnum('State', { default: '', hover: '', focus: '', disabled: 'disabled', loading: 'loading' })

export default {
  example: figma.code`<Switch aria-label="Describe the setting"${checked ? ' defaultChecked' : ''}${state ? ' ' + state : ''} />`,
  imports: ['import { Switch } from "@/components/ui/switch"'],
  id: 'switch',
  metadata: { nestable: true },
}
