// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-687
// source=src/components/ui/menubar.tsx
// component=Menubar
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getEnum('Open', { "closed": "", "file": " defaultValue=\"file\"", "view": " defaultValue=\"view\"" })

export default {
  example: figma.code`<Menubar${value}>
  <MenubarMenu value="file">
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent><MenubarItem>Action name</MenubarItem></MenubarContent>
  </MenubarMenu>
  <MenubarMenu value="view">
    <MenubarTrigger>View</MenubarTrigger>
    <MenubarContent><MenubarItem>Action name</MenubarItem></MenubarContent>
  </MenubarMenu>
</Menubar>`,
  imports: ['import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"'],
  id: 'menubar',
  metadata: { nestable: true },
}
