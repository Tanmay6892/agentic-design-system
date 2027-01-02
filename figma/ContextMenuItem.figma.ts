// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-647
// source=src/components/ui/context-menu.tsx
// component=ContextMenuItem
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "default": "default", "destructive": "destructive", "inset": "inset", "checkbox-checked": "checkbox-checked", "checkbox-unchecked": "checkbox-unchecked", "radio-checked": "radio-checked", "radio-unchecked": "radio-unchecked", "sub-trigger": "sub-trigger" })
const state = instance.getEnum('State', { "default": "", "highlighted": "", "disabled": " disabled" })
const label = instance.getString(type === 'default' ? 'Label' : 'Label ' + type)
const showIcon = instance.getBoolean('Show icon')
const showShortcut = instance.getBoolean('Show shortcut')
const shortcut = instance.getString('Shortcut')
const short = showShortcut ? '<ContextMenuShortcut>' + shortcut + '</ContextMenuShortcut>' : ''
let snippet
if (type.startsWith('checkbox')) snippet = figma.code`<ContextMenuCheckboxItem checked={${type === 'checkbox-checked'}}${state}>${label}</ContextMenuCheckboxItem>`
else if (type.startsWith('radio')) snippet = figma.code`<ContextMenuRadioItem value="${label}"${state}>${label}</ContextMenuRadioItem>`
else if (type === 'sub-trigger') snippet = figma.code`<ContextMenuSubTrigger${state}>${label}</ContextMenuSubTrigger>`
else {
  const glyphNode = instance.getInstanceSwap('Icon')
  const glyph = showIcon && glyphNode && glyphNode.type === 'INSTANCE' ? glyphNode.executeTemplate().example : ''
  const extra = type === 'destructive' ? ' variant="destructive"' : type === 'inset' ? ' inset' : ''
  snippet = figma.code`<ContextMenuItem${extra}${state}>${glyph}${label}${short}</ContextMenuItem>`
}

export default {
  example: figma.code`${snippet}`,
  imports: ['import { ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuSubTrigger, ContextMenuShortcut } from "@/components/ui/context-menu"'],
  id: 'context-menu-item',
  metadata: { nestable: true },
}
