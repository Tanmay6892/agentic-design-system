// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-655
// source=src/components/ui/context-menu.tsx
// component=ContextMenuContent
import figma from 'figma'

export default {
  example: figma.code`<ContextMenuContent>
  <ContextMenuItem>Action name</ContextMenuItem>
  <ContextMenuSeparator />
  <ContextMenuItem variant="destructive">Delete item</ContextMenuItem>
</ContextMenuContent>`,
  imports: ['import { ContextMenuContent, ContextMenuItem, ContextMenuSeparator } from "@/components/ui/context-menu"'],
  id: 'context-menu',
  metadata: { nestable: true },
}
