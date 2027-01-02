// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=21-1325
// source=src/components/ui/button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "outline": "outline", "secondary": "secondary", "ghost": "ghost", "destructive": "destructive", "link": "link" })
const size = instance.getEnum('Size', { "icon-xs": "icon-xs", "icon-sm": "icon-sm", "icon": "icon", "icon-lg": "icon-lg" })
const state = instance.getEnum('State', { "default": "", "hover": "", "pressed": "", "focus": "", "disabled": " disabled", "loading": " loading" })
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Button variant="${variant}" size="${size}"${state} aria-label="Describe the action">
  ${glyph}
</Button>`,
  imports: ['import { Button } from "@/components/ui/button"'],
  id: 'icon-button',
  metadata: { nestable: true },
}
