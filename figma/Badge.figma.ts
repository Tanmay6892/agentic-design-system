// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-473
// source=src/components/ui/badge.tsx
// component=Badge
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { default: 'default', secondary: 'secondary', outline: 'outline', ghost: 'ghost', link: 'link', destructive: 'destructive', success: 'success', warning: 'warning', info: 'info', agent: 'agent' })
const label = instance.getString('Label')
const showIcon = instance.getBoolean('Icon')

let glyph
const glyphNode = instance.getInstanceSwap('Icon swap')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Badge variant="${variant}">
  ${showIcon ? glyph : ''}
  ${label}
</Badge>`,
  imports: ['import { Badge } from "@/components/ui/badge"'],
  id: 'badge',
  metadata: { nestable: true },
}
