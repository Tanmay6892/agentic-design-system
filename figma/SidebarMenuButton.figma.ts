// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-78
// source=src/components/ui/sidebar.tsx
// component=SidebarMenuButton
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example
const active = instance.getEnum('State', { "default": "", "hover": "", "active": " isActive", "disabled": "", "focus": "" })
const disabled = instance.getEnum('State', { "default": "", "hover": "", "active": "", "disabled": " disabled", "focus": "" })

export default {
  example: figma.code`<SidebarMenuButton${active}${disabled} tooltip="${label}">
  ${glyph}
  <span>${label}</span>
</SidebarMenuButton>`,
  imports: ['import { SidebarMenuButton } from "@/components/ui/sidebar"'],
  id: 'sidebar-menu-button',
  metadata: { nestable: true },
}
