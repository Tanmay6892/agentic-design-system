// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-646
// source=src/components/ui/menubar.tsx
// component=MenubarContent
import figma from 'figma'
const instance = figma.selectedInstance

const menu = instance.getEnum('Menu', { "file": "File", "view": "View" })

export default {
  example: figma.code`<MenubarContent>
  <MenubarItem>${menu} action</MenubarItem>
</MenubarContent>`,
  imports: ['import { MenubarContent, MenubarItem } from "@/components/ui/menubar"'],
  id: 'menubar-content',
  metadata: { nestable: true },
}
