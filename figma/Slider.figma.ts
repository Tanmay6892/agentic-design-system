// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-264
// source=src/components/ui/slider.tsx
// component=Slider
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "single": "single", "range": "range", "vertical": "vertical" })
const values = type === 'range' ? "defaultValue={[25, 75]} thumbLabels={['Minimum', 'Maximum']}" : "defaultValue={[50]} thumbLabels={['Value']}"
const vertical = type === 'vertical' ? ' orientation="vertical"' : ''
const disabled = instance.getEnum('State', { "default": "", "focus": "", "disabled": " disabled" })

export default {
  example: figma.code`<Slider ${values}${vertical}${disabled} />`,
  imports: ['import { Slider } from "@/components/ui/slider"'],
  id: 'slider',
  metadata: { nestable: true },
}
