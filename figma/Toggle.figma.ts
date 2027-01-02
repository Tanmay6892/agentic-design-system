// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-758
// source=src/components/ui/toggle.tsx
// component=Toggle
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { default: 'default', outline: 'outline' })
const size = instance.getEnum('Size', { sm: 'sm', default: 'default', lg: 'lg' })
const state = instance.getEnum('State', { off: '', hover: '', on: 'defaultPressed', focus: '', disabled: 'disabled' })
const label = instance.getString('Label')
const showLabel = instance.getBoolean('Show label')
const showIcon = instance.getBoolean('Show icon')

let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Toggle variant="${variant}" size="${size}"${state ? ' ' + state : ''}${showLabel ? '' : ' aria-label={' + JSON.stringify(label) + '}'}>
  ${showIcon ? glyph : ''}
  ${showLabel ? label : ''}
</Toggle>`,
  imports: ['import { Toggle } from "@/components/ui/toggle"'],
  id: 'toggle',
  metadata: { nestable: true },
}
