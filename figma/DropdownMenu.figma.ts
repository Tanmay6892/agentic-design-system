// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-828
// source=src/components/ui/dropdown-menu.tsx
// component=DropdownMenu
import figma from 'figma'
const instance = figma.selectedInstance

const content = instance.getEnum('Content', { "actions": "actions", "view-options": "view-options", "submenu": "submenu" })
const body = content === 'view-options' ? '<DropdownMenuCheckboxItem checked>Option name</DropdownMenuCheckboxItem>' : content === 'submenu' ? '<DropdownMenuSub><DropdownMenuSubTrigger>More</DropdownMenuSubTrigger><DropdownMenuSubContent><DropdownMenuItem>Action name</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub>' : '<DropdownMenuItem>Action name</DropdownMenuItem>'

export default {
  example: figma.code`<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Open menu</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    ${body}
  </DropdownMenuContent>
</DropdownMenu>`,
  imports: ['import { DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSubTrigger, DropdownMenuShortcut } from "@/components/ui/dropdown-menu"'],
  id: 'dropdown-menu',
  metadata: { nestable: true },
}
