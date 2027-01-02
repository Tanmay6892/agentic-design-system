// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-1046
// source=src/components/ui/drawer.tsx
// component=Drawer
import figma from 'figma'
const instance = figma.selectedInstance

const direction = instance.getEnum('Direction', { "bottom": "bottom", "top": "top", "right": "right", "left": "left" })
const title = instance.getString('Title')
const description = instance.getString('Description')

export default {
  example: figma.code`<Drawer direction="${direction}">
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>${title}</DrawerTitle>
      <DrawerDescription>${description}</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>`,
  imports: ['import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"'],
  id: 'drawer',
  metadata: { nestable: true },
}
