// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=21-860
// source=src/components/ui/button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { default: 'default', outline: 'outline', secondary: 'secondary', ghost: 'ghost', destructive: 'destructive', link: 'link' })
const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', default: 'default', lg: 'lg' })
const state = instance.getEnum('State', { default: '', hover: '', pressed: '', focus: '', disabled: 'disabled', loading: 'loading' })
// xs has its own text property, because Figma syncs text style across variants that share one
const label = instance.getString(size === 'xs' ? 'Label xs' : 'Label')
const showLeft = instance.getBoolean('Icon left') && state !== 'loading'
const showRight = instance.getBoolean('Icon right') && state !== 'loading'

let left
const leftNode = instance.getInstanceSwap('Left icon')
if (leftNode && leftNode.type === 'INSTANCE') left = leftNode.executeTemplate().example

let right
const rightNode = instance.getInstanceSwap('Right icon')
if (rightNode && rightNode.type === 'INSTANCE') right = rightNode.executeTemplate().example

export default {
  example: figma.code`<Button variant="${variant}" size="${size}"${state ? ' ' + state : ''}>
  ${showLeft ? left : ''}
  ${label}
  ${showRight ? right : ''}
</Button>`,
  imports: ['import { Button } from "@/components/ui/button"'],
  id: 'button',
  metadata: { nestable: true },
}
