// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-762
// source=src/components/ui/dropdown-menu.tsx
// component=DropdownMenuItem
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "default": "default", "destructive": "destructive", "inset": "inset", "checkbox-checked": "checkbox-checked", "checkbox-unchecked": "checkbox-unchecked", "radio-checked": "radio-checked", "radio-unchecked": "radio-unchecked", "sub-trigger": "sub-trigger" })
const state = instance.getEnum('State', { "default": "", "highlighted": "", "disabled": " disabled" })
const label = instance.getString(type === 'default' ? 'Label' : 'Label ' + type)
const showIcon = instance.getBoolean('Show icon')
const showShortcut = instance.getBoolean('Show shortcut')
const shortcut = instance.getString('Shortcut')
const short = showShortcut ? '<DropdownMenuShortcut>' + shortcut + '</DropdownMenuShortcut>' : ''
let snippet
if (type.startsWith('checkbox')) snippet = figma.code`<DropdownMenuCheckboxItem checked={${type === 'checkbox-checked'}}${state}>${label}</DropdownMenuCheckboxItem>`
else if (type.startsWith('radio')) snippet = figma.code`<DropdownMenuRadioItem value="${label}"${state}>${label}</DropdownMenuRadioItem>`
else if (type === 'sub-trigger') snippet = figma.code`<DropdownMenuSubTrigger${state}>${label}</DropdownMenuSubTrigger>`
else {
  const glyphNode = instance.getInstanceSwap('Icon')
  const glyph = showIcon && glyphNode && glyphNode.type === 'INSTANCE' ? glyphNode.executeTemplate().example : ''
  const extra = type === 'destructive' ? ' variant="destructive"' : type === 'inset' ? ' inset' : ''
  snippet = figma.code`<DropdownMenuItem${extra}${state}>${glyph}${label}${short}</DropdownMenuItem>`
}

export default {
  example: figma.code`${snippet}`,
  imports: ['import { DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSubTrigger, DropdownMenuShortcut } from "@/components/ui/dropdown-menu"'],
  id: 'dropdown-menu-item',
  metadata: { nestable: true },
}
