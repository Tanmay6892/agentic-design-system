// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-676
// source=src/components/ui/context-menu.tsx
// component=ContextMenu
import figma from 'figma'

export default {
  example: figma.code`<ContextMenu>
  <ContextMenuTrigger>Right-click target</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Action name</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  imports: ['import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"'],
  id: 'context-menu-trigger-row',
  metadata: { nestable: true },
}
