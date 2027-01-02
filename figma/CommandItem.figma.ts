// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-365
// source=src/components/ui/command.tsx
// component=CommandItem
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const shortcut = instance.getString('Shortcut')
const showShortcut = instance.getBoolean('Show shortcut')
const showIcon = instance.getBoolean('Show icon')
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example
const state = instance.getEnum('State', { "default": "", "selected": "", "disabled": " disabled" })

export default {
  example: figma.code`<CommandItem${state}>
  ${showIcon ? glyph : ''}
  ${label}
  ${showShortcut ? '<CommandShortcut>' + shortcut + '</CommandShortcut>' : ''}
</CommandItem>`,
  imports: ['import { CommandItem, CommandShortcut } from "@/components/ui/command"'],
  id: 'command-item',
  metadata: { nestable: true },
}
